import * as Lambda from "@nomoss/aws-sdk/lambda/schemas";
import {
  Array as Arr,
  Boolean as Bool,
  Effect,
  HashMap,
  HashSet,
  Match,
  Option,
  Record,
  Ref,
  Schema,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import { Base64 } from "effect/encoding";
import type { HttpClientRequest } from "effect/http";
import type { makeAwsBootstrapAssetFixture } from "./awsBootstrapAssetFixture.js";
import { makeAwsLambdaInfrastructureResponseFixture } from "./awsLambdaInfrastructureResponseFixture.js";
import { makeAwsLambdaWebResponseFixture } from "./awsLambdaWebResponseFixture.js";

const account = "123456789012";

const lambdaFailure = (code: string, status: number, Message: string) =>
  Response.json({ Message }, { status, headers: { "x-amzn-errortype": code } });

const notFound = () =>
  lambdaFailure("ResourceNotFoundException", 404, "Function not found");

type LambdaReadiness = Pick<
  Lambda.GetFunctionConfigurationResponseContent,
  | "State"
  | "StateReasonCode"
  | "LastUpdateStatus"
  | "LastUpdateStatusReasonCode"
>;

/**
 * The makeAwsLambdaResponseFixture operation lets a stack exercise a code
 * deployment and a configuration update against the same function. AWS rejects
 * a competing code write while the fixture still has a pending configuration.
 *
 * @see ../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (CreateFunction, GetFunctionConfiguration, and UpdateFunctionConfiguration)
 */
export const makeAwsLambdaResponseFixture = Effect.fn(
  "makeAwsLambdaResponseFixture",
)(function* (
  region: string,
  assets: Effect.Success<ReturnType<typeof makeAwsBootstrapAssetFixture>>,
) {
  const configurations = yield* Ref.make(
    HashMap.empty<string, Lambda.GetFunctionConfigurationResponseContent>(),
  );
  const published = yield* Ref.make(
    HashMap.empty<string, Lambda.PublishVersionResponseContent>(),
  );
  const aliases = yield* Ref.make(
    HashMap.empty<string, Lambda.GetAliasResponseContent>(),
  );
  const signingConfigs = yield* Ref.make(
    HashMap.empty<string, Lambda.CodeSigningConfig>(),
  );
  const signingAttachments = yield* Ref.make(HashMap.empty<string, string>());
  const mappings = yield* Ref.make(
    HashMap.empty<string, Lambda.GetEventSourceMappingResponseContent>(),
  );
  const identifiers = yield* Ref.make(0);
  const tags = yield* Ref.make(
    HashMap.empty<string, Readonly<Record<string, string>>>(),
  );
  const tagWriteConflicts = yield* Ref.make(HashSet.empty<string>());
  const createFailures = yield* Ref.make(
    HashMap.empty<
      string,
      { readonly message: string; readonly persistent: boolean }
    >(),
  );
  const readinessReads = yield* Ref.make(
    HashMap.empty<string, ReadonlyArray<LambdaReadiness>>(),
  );

  const digest = yield* Digest.Digest;
  const web = yield* makeAwsLambdaWebResponseFixture(region, account);
  const infrastructure = yield* makeAwsLambdaInfrastructureResponseFixture(
    region,
    account,
  );

  /**
   * The rejectNextTagWrite fixture method makes one request to add or update
   * tags fail for the selected function. Tag removals remain available so
   * the stack can observe partial progress when it retries.
   *
   * @see ../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (TagResource)
   */
  const rejectNextTagWrite = (arn: string) =>
    Ref.update(tagWriteConflicts, HashSet.add(arn));

  const rejectCreate = (name: string, message: string, persistent = false) =>
    Ref.update(createFailures, HashMap.set(name, { message, persistent }));

  const setReadinessReads = (
    arn: string,
    reads: ReadonlyArray<LambdaReadiness>,
  ) => Ref.update(readinessReads, HashMap.set(arn, reads));

  /** The setConfiguration fixture method makes the next read return the supplied identity or report that the function has gone. */
  const setConfiguration = (
    arn: string,
    value: Lambda.GetFunctionConfigurationResponseContent | null,
  ) =>
    Ref.update(
      configurations,
      Option.match(Option.fromNullishOr(value), {
        onNone: () => HashMap.remove(arn),
        onSome: (configuration) => HashMap.set(arn, configuration),
      }),
    );

  const archiveHash = Effect.fn("AwsLambdaResponseFixture.archiveHash")(
    (archive: string | undefined) =>
      Effect.fromNullishOr(archive).pipe(
        Effect.flatMap((source) => Effect.fromResult(Base64.decode(source))),
        Effect.flatMap((bytes) => digest.digest(Digest.sha256, bytes)),
        Effect.map(Base64.encode),
      ),
  );

  const decodeBody = <S extends Schema.Constraint>(
    schema: S,
    body: Uint8Array,
  ) =>
    Schema.decodeUnknownEffect(Schema.fromJsonString(Schema.toType(schema)))(
      new TextDecoder().decode(body),
    ).pipe(Effect.orDie);

  const publishVersion = Effect.fnUntraced(
    function* (arn: string, body: Uint8Array) {
      const request = yield* decodeBody(
        Lambda.PublishVersionRequest.mapFields(Struct.omit(["FunctionName"])),
        body,
      );
      const current = yield* Ref.get(configurations).pipe(
        Effect.map(HashMap.get(arn)),
      );
      const configuration = yield* Effect.fromOption(current);
      const stored = yield* Ref.modify(published, (versions) => {
        const functionVersions = Array.from(HashMap.entries(versions)).filter(
          ([key]) => key.startsWith(`${arn}:`),
        );
        const Version = String(
          1 +
            Math.max(
              0,
              ...functionVersions.map(([, seen]) => Number(seen.Version)),
            ),
        );
        const FunctionArn = `${arn}:${Version}`;
        const snapshot = {
          ...configuration,
          ...Struct.pick(request, ["Description"]),
          FunctionArn,
          Version,
        };

        return [snapshot, HashMap.set(versions, FunctionArn, snapshot)];
      });

      return Response.json(stored, { status: 201 });
    },
    Effect.catchTag("NoSuchElementError", () => Effect.sync(notFound)),
  );

  const versionResponse = (arn: string, qualifier: string) =>
    Ref.get(published).pipe(
      Effect.map((versions) =>
        Option.match(HashMap.get(versions, `${arn}:${qualifier}`), {
          onNone: notFound,
          onSome: (version) => Response.json(version),
        }),
      ),
    );

  const deleteVersion = Effect.fnUntraced(function* (
    arn: string,
    qualifier: string,
  ) {
    const current = yield* Ref.get(aliases);
    const aliased = Array.from(HashMap.entries(current)).some(
      ([key, alias]) =>
        key.startsWith(`${arn}:`) && alias.FunctionVersion === qualifier,
    );

    return yield* Bool.match(aliased, {
      onTrue: () =>
        Effect.succeed(
          lambdaFailure(
            "ResourceConflictException",
            409,
            "An alias still refers to this version",
          ),
        ),
      onFalse: () =>
        Ref.update(published, HashMap.remove(`${arn}:${qualifier}`)).pipe(
          Effect.map(() => new Response(null, { status: 204 })),
        ),
    });
  });

  const requirePublished = (arn: string, version: string | undefined) =>
    Ref.get(published).pipe(
      Effect.map(HashMap.get(`${arn}:${version}`)),
      Effect.flatMap(Effect.fromOption),
    );

  const putAlias = Effect.fnUntraced(
    function* (arn: string, name: string, body: Uint8Array) {
      const request = yield* decodeBody(
        Lambda.UpdateAliasRequest.mapFields(
          Struct.omit(["FunctionName", "Name"]),
        ),
        body,
      );
      const AliasArn = `${arn}:${name}`;
      yield* requirePublished(arn, request.FunctionVersion);

      return yield* Ref.modify(aliases, (current) =>
        Option.match(HashMap.get(current, AliasArn), {
          onNone: () => [notFound(), current],
          onSome: (saved) =>
            Bool.match(request.RevisionId === saved.RevisionId, {
              onFalse: () => [
                lambdaFailure(
                  "PreconditionFailedException",
                  412,
                  "Alias has changed",
                ),
                current,
              ],
              onTrue: () => {
                const alias = {
                  ...saved,
                  ...request,
                  RevisionId: `${saved.RevisionId}-next`,
                };

                return [
                  Response.json(alias),
                  HashMap.set(current, AliasArn, alias),
                ];
              },
            }),
        }),
      );
    },
    Effect.catchTag("NoSuchElementError", () => Effect.sync(notFound)),
  );

  const createAlias = Effect.fnUntraced(
    function* (arn: string, body: Uint8Array) {
      const request = yield* decodeBody(
        Lambda.CreateAliasRequest.mapFields(Struct.omit(["FunctionName"])),
        body,
      );
      yield* requirePublished(arn, request.FunctionVersion);

      const AliasArn = `${arn}:${request.Name}`;
      const alias = { ...request, AliasArn, RevisionId: "initial" };
      return yield* Ref.modify(aliases, (current) =>
        Bool.match(HashMap.has(current, AliasArn), {
          onTrue: () => [
            lambdaFailure(
              "ResourceConflictException",
              409,
              "Alias already exists",
            ),
            current,
          ],
          onFalse: () => [
            Response.json(alias, { status: 201 }),
            HashMap.set(current, AliasArn, alias),
          ],
        }),
      );
    },
    Effect.catchTag("NoSuchElementError", () => Effect.sync(notFound)),
  );

  const readAlias = (arn: string) =>
    Ref.get(aliases).pipe(
      Effect.map((current) =>
        Option.match(HashMap.get(current, arn), {
          onNone: notFound,
          onSome: (alias) => Response.json(alias),
        }),
      ),
    );

  const deleteAlias = (arn: string) =>
    Ref.update(aliases, HashMap.remove(arn)).pipe(
      Effect.map(() => new Response(null, { status: 204 })),
    );

  const invokeAlias = (arn: string) =>
    Ref.get(aliases).pipe(
      Effect.map((current) =>
        Option.match(HashMap.get(current, arn), {
          onNone: notFound,
          onSome: (alias) =>
            Response.json(
              {},
              {
                headers: {
                  "x-amz-executed-version": alias.FunctionVersion ?? "",
                },
              },
            ),
        }),
      ),
    );

  const functionArn = (identifier: string) =>
    Bool.match(identifier.startsWith("arn:"), {
      onTrue: () => identifier,
      onFalse: () =>
        `arn:aws:lambda:${region}:${account}:function:${identifier}`,
    });

  const createMapping = Effect.fnUntraced(function* (body: Uint8Array) {
    const request = yield* decodeBody(
      Lambda.CreateEventSourceMappingRequest,
      body,
    );
    const id = yield* Ref.updateAndGet(identifiers, (value) => value + 1);
    const UUID = `00000000-0000-0000-0000-${String(id).padStart(12, "0")}`;
    const EventSourceMappingArn = `arn:aws:lambda:${region}:${account}:event-source-mapping:${UUID}`;
    const State = Bool.match(request.Enabled ?? true, {
      onTrue: () => "Enabled",
      onFalse: () => "Disabled",
    });
    const mapping: Lambda.GetEventSourceMappingResponseContent = {
      ...request,
      BatchSize: request.BatchSize ?? 10,
      UUID,
      EventSourceMappingArn,
      State,
      FunctionArn: functionArn(request.FunctionName),
    };

    yield* Ref.update(mappings, HashMap.set(UUID, mapping));
    yield* Ref.update(
      tags,
      HashMap.set(EventSourceMappingArn, request.Tags ?? {}),
    );
    return Response.json(mapping, { status: 202 });
  });

  const updateMapping = Effect.fnUntraced(function* (
    UUID: string,
    body: Uint8Array,
  ) {
    const request = yield* decodeBody(
      Lambda.UpdateEventSourceMappingRequest.mapFields(Struct.omit(["UUID"])),
      body,
    );

    return yield* Ref.modify(mappings, (current) =>
      Option.match(HashMap.get(current, UUID), {
        onNone: () => [notFound(), current],
        onSome: (previous) => {
          const State = Bool.match(
            request.Enabled ?? previous.State === "Enabled",
            { onTrue: () => "Enabled", onFalse: () => "Disabled" },
          );
          const FunctionArn = Option.fromUndefinedOr(request.FunctionName).pipe(
            Option.map(functionArn),
            Option.getOrElse(() => previous.FunctionArn),
          );
          const mapping = { ...previous, ...request, State, FunctionArn };

          return [
            Response.json(mapping, { status: 202 }),
            HashMap.set(current, UUID, mapping),
          ];
        },
      }),
    );
  });

  const deleteMapping = (UUID: string) =>
    Ref.modify(mappings, (current) =>
      Option.match(HashMap.get(current, UUID), {
        onNone: () => [notFound(), current],
        onSome: (mapping) => [
          Response.json({ ...mapping, State: "Deleting" }, { status: 202 }),
          HashMap.remove(current, UUID),
        ],
      }),
    );

  const readMapping = (UUID: string) =>
    Ref.get(mappings).pipe(
      Effect.map((current) =>
        Option.match(HashMap.get(current, UUID), {
          onNone: notFound,
          onSome: (value) => Response.json(value),
        }),
      ),
    );

  const mappingRequest = (
    UUID: string,
    request: HttpClientRequest.HttpClientRequest,
  ) =>
    Match.value(request).pipe(
      Match.when({ method: "POST", body: { _tag: "Uint8Array" } }, ({ body }) =>
        createMapping(body.body),
      ),
      Match.when({ method: "PUT", body: { _tag: "Uint8Array" } }, ({ body }) =>
        updateMapping(UUID, body.body),
      ),
      Match.when({ method: "DELETE" }, () => deleteMapping(UUID)),
      Match.when({ method: "GET" }, () => readMapping(UUID)),
      Match.orElse(() =>
        Effect.die(
          new Error(
            `Unexpected Lambda mapping request: ${request.method} ${request.url}`,
          ),
        ),
      ),
    );

  const createSigningConfig = Effect.fnUntraced(function* (body: Uint8Array) {
    const request = yield* decodeBody(
      Lambda.CreateCodeSigningConfigRequest,
      body,
    );
    const id = yield* Ref.updateAndGet(identifiers, (value) => value + 1);
    const CodeSigningConfigId = `csc-${String(id).padStart(17, "0")}`;
    const CodeSigningConfigArn = `arn:aws:lambda:${region}:${account}:code-signing-config:${CodeSigningConfigId}`;
    const CodeSigningConfig: Lambda.CodeSigningConfig = {
      CodeSigningConfigArn,
      CodeSigningConfigId,
      Description: request.Description,
      AllowedPublishers: request.AllowedPublishers,
      LastModified: "2026-12-01T00:00:00.000+0000",
      CodeSigningPolicies: request.CodeSigningPolicies ?? {
        UntrustedArtifactOnDeployment: "Warn",
      },
    };

    yield* Ref.update(
      signingConfigs,
      HashMap.set(CodeSigningConfigArn, CodeSigningConfig),
    );
    yield* Ref.update(
      tags,
      HashMap.set(CodeSigningConfigArn, request.Tags ?? {}),
    );
    return Response.json({ CodeSigningConfig }, { status: 201 });
  });

  const updateSigningConfig = Effect.fnUntraced(function* (
    arn: string,
    body: Uint8Array,
  ) {
    const request = yield* decodeBody(
      Lambda.UpdateCodeSigningConfigRequest.mapFields(
        Struct.omit(["CodeSigningConfigArn"]),
      ),
      body,
    );

    return yield* Ref.modify(signingConfigs, (current) =>
      Option.match(HashMap.get(current, arn), {
        onNone: () => [notFound(), current],
        onSome: (previous) => {
          const CodeSigningConfig = { ...previous, ...request };

          return [
            Response.json({ CodeSigningConfig }),
            HashMap.set(current, arn, CodeSigningConfig),
          ];
        },
      }),
    );
  });

  const deleteSigningConfig = Effect.fnUntraced(function* (arn: string) {
    const attached = yield* Ref.get(signingAttachments);
    const allowed = !Arr.fromIterable(HashMap.values(attached)).includes(arn);

    return yield* Bool.match(allowed, {
      onTrue: () =>
        Ref.update(signingConfigs, HashMap.remove(arn)).pipe(
          Effect.map(() => new Response(null, { status: 204 })),
        ),
      onFalse: () =>
        Effect.succeed(
          lambdaFailure(
            "ResourceConflictException",
            409,
            "Signing configuration is attached",
          ),
        ),
    });
  });

  const readSigningConfig = (arn: string) =>
    Ref.get(signingConfigs).pipe(
      Effect.map((current) =>
        Option.match(HashMap.get(current, arn), {
          onNone: notFound,
          onSome: (CodeSigningConfig) => Response.json({ CodeSigningConfig }),
        }),
      ),
    );

  const signingConfigRequest = (
    arn: string,
    request: HttpClientRequest.HttpClientRequest,
  ) =>
    Match.value(request).pipe(
      Match.when({ method: "POST", body: { _tag: "Uint8Array" } }, ({ body }) =>
        createSigningConfig(body.body),
      ),
      Match.when({ method: "PUT", body: { _tag: "Uint8Array" } }, ({ body }) =>
        updateSigningConfig(arn, body.body),
      ),
      Match.when({ method: "DELETE" }, () => deleteSigningConfig(arn)),
      Match.when({ method: "GET" }, () => readSigningConfig(arn)),
      Match.orElse(() =>
        Effect.die(
          new Error(
            `Unexpected Lambda signing configuration request: ${request.method} ${request.url}`,
          ),
        ),
      ),
    );

  const getSigningAttachment = (arn: string) =>
    Ref.get(signingAttachments).pipe(
      Effect.map((current) =>
        Option.match(HashMap.get(current, arn), {
          onNone: notFound,
          onSome: (CodeSigningConfigArn) =>
            Response.json({ CodeSigningConfigArn, FunctionName: arn }),
        }),
      ),
    );

  const createConfiguration = Effect.fn(
    "AwsLambdaResponseFixture.createConfiguration",
  )(function* (request: Lambda.CreateFunctionRequest) {
    const Arn = `arn:aws:lambda:${region}:${account}:function:${request.FunctionName}`;
    const CodeSha256 = yield* Match.value(request.Code).pipe(
      Match.when({ S3Key: Match.defined }, assets.lookup),
      Match.orElse(({ ZipFile }) => archiveHash(ZipFile)),
    );

    const configuration = {
      FunctionName: request.FunctionName,
      FunctionArn: Arn,
      CodeSha256,
      State: "Active",
      LastUpdateStatus: "Successful",
      RevisionId: "initial",
      VpcConfig: request.VpcConfig,
      Environment: request.Environment,
      SnapStart: request.SnapStart,
      CapacityProviderConfig: request.CapacityProviderConfig,
    };

    yield* setConfiguration(Arn, configuration);
    yield* Effect.transposeOption(
      Option.map(Option.fromUndefinedOr(request.CodeSigningConfigArn), (arn) =>
        Ref.update(signingAttachments, HashMap.set(Arn, arn)),
      ),
    );

    yield* Ref.update(tags, HashMap.set(Arn, request.Tags ?? {}));

    return Response.json(configuration, { status: 201 });
  });

  const create = Effect.fn("AwsLambdaResponseFixture.create")(function* (
    body: Uint8Array,
  ) {
    const request = yield* decodeBody(Lambda.CreateFunctionRequest, body);
    const rejection = yield* Ref.modify(createFailures, (failures) => {
      const pending = HashMap.get(failures, request.FunctionName);
      const remaining = Bool.match(
        Option.exists(pending, ({ persistent }) => persistent),
        {
          onTrue: () => failures,
          onFalse: () => HashMap.remove(failures, request.FunctionName),
        },
      );

      return [pending, remaining] as const;
    });

    return yield* Option.match(rejection, {
      onNone: () => createConfiguration(request),
      onSome: ({ message }) =>
        Effect.succeed(
          Response.json(
            { Type: null, message },
            {
              status: 400,
              headers: { "x-amzn-errortype": "InvalidParameterValueException" },
            },
          ),
        ),
    });
  });

  const readWithProviderState = (
    arn: string,
    configuration: Lambda.GetFunctionConfigurationResponseContent,
  ) =>
    Ref.modify(readinessReads, (reads) => {
      const pending = Option.getOrElse(HashMap.get(reads, arn), () => []);
      const remaining = Arr.drop(pending, 1);

      return [
        pending[0],
        Bool.match(Arr.isReadonlyArrayNonEmpty(remaining), {
          onTrue: () => HashMap.set(reads, arn, remaining),
          onFalse: () => HashMap.remove(reads, arn),
        }),
      ] as const;
    }).pipe(
      Effect.map((override) =>
        Response.json(Struct.assign(configuration, override ?? {})),
      ),
    );

  const read = (arn: string) =>
    Ref.modify(configurations, (current) =>
      Option.match(HashMap.get(current, arn), {
        onNone: () => [Option.none(), current] as const,
        onSome: (prior) => {
          const configuration = Match.value(prior.LastUpdateStatus).pipe(
            Match.when("InProgress", () => ({
              ...prior,
              LastUpdateStatus: "Successful",
            })),
            Match.orElse(() => prior),
          );

          return [
            Option.some(configuration),
            HashMap.set(current, arn, configuration),
          ] as const;
        },
      }),
    ).pipe(
      Effect.flatMap(
        Option.match({
          onNone: () => Effect.sync(notFound),
          onSome: (configuration) => readWithProviderState(arn, configuration),
        }),
      ),
    );

  const updateConfiguration = Effect.fn(
    "AwsLambdaResponseFixture.updateConfiguration",
  )(function* (arn: string, body: Uint8Array) {
    const fields = yield* decodeBody(
      Schema.Struct({
        Environment:
          Lambda.UpdateFunctionConfigurationRequest.fields.Environment,
      }),
      body,
    );
    const current = yield* Ref.get(configurations).pipe(
      Effect.map(HashMap.get(arn)),
      Effect.flatMap(Effect.fromOption),
    );

    const configuration = {
      ...current,
      ...fields,
      LastUpdateStatus: "InProgress",
      RevisionId: "configuration",
    };

    yield* setConfiguration(arn, configuration);

    return Response.json(configuration);
  });

  const updateCode = Effect.fn("AwsLambdaResponseFixture.updateCode")(
    function* (arn: string, body: Uint8Array) {
      const fields = yield* decodeBody(
        Schema.Struct({
          ZipFile: Lambda.UpdateFunctionCodeRequest.fields.ZipFile,
        }),
        body,
      );
      const current = yield* Ref.get(configurations).pipe(
        Effect.map(HashMap.get(arn)),
        Effect.flatMap(Effect.fromOption),
      );
      const CodeSha256 = yield* archiveHash(fields.ZipFile);

      const configuration = {
        ...current,
        CodeSha256,
        RevisionId: "code",
        LastUpdateStatus: "Successful",
      };

      return yield* Match.value(current.LastUpdateStatus).pipe(
        Match.when("InProgress", () =>
          Effect.succeed(
            lambdaFailure(
              "ResourceConflictException",
              409,
              "Configuration update is in progress",
            ),
          ),
        ),
        Match.orElse(() =>
          setConfiguration(arn, configuration).pipe(
            Effect.map(() => Response.json(configuration)),
          ),
        ),
      );
    },
  );

  const changeTags = Effect.fn("AwsLambdaResponseFixture.changeTags")(
    function* (arn: string, body: Uint8Array) {
      const { Tags } = yield* decodeBody(
        Lambda.TagResourceRequest.mapFields((fields) => ({
          Tags: fields.Tags,
        })),
        body,
      );

      const conflict = yield* Ref.modify(tagWriteConflicts, (pending) => [
        HashSet.has(pending, arn),
        HashSet.remove(pending, arn),
      ]);

      return yield* Bool.match(conflict, {
        onTrue: () =>
          Effect.succeed(
            lambdaFailure(
              "ResourceConflictException",
              409,
              "Tag write conflicted with another update",
            ),
          ),
        onFalse: () =>
          Ref.update(
            tags,
            HashMap.modifyAt(arn, (previous) =>
              Option.some(
                Record.union(
                  Option.getOrElse(previous, () => ({})),
                  Tags,
                  (_, newValue) => newValue,
                ),
              ),
            ),
          ).pipe(Effect.map(() => new Response(null, { status: 204 }))),
      });
    },
  );

  const deleteFunction = Effect.fn("AwsLambdaResponseFixture.deleteFunction")(
    function* (arn: string) {
      yield* setConfiguration(arn, null);
      yield* Ref.update(signingAttachments, HashMap.remove(arn));
      yield* Ref.update(tags, HashMap.remove(arn));

      return new Response(null, { status: 204 });
    },
  );

  const listTags = Effect.fn("AwsLambdaResponseFixture.listTags")(
    (arn: string) =>
      Ref.get(tags).pipe(
        Effect.map((values) =>
          Response.json({
            Tags: Option.getOrElse(HashMap.get(values, arn), () => ({})),
          }),
        ),
      ),
  );

  const removeTags = Effect.fn("AwsLambdaResponseFixture.removeTags")(
    (arn: string, keys: ReadonlyArray<string>) =>
      Ref.update(
        tags,
        HashMap.modify(
          arn,
          Record.filter((_, name) => !keys.includes(name)),
        ),
      ).pipe(Effect.map(() => new Response(null, { status: 204 }))),
  );

  /**
   * The respondToTags operation accepts a tag request for a known function.
   * An existing function may have no tags; a missing function returns 404
   * for both reads and mutations.
   *
   * @see ../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (ListTags, TagResource, and UntagResource)
   */
  const respondToTags = Effect.fn("AwsLambdaResponseFixture.respondToTags")(
    function* (
      arn: string,
      request: HttpClientRequest.HttpClientRequest,
      url: URL,
    ) {
      const functions = yield* Ref.get(configurations);

      return yield* Bool.match(HashMap.has(functions, arn), {
        onFalse: () => Effect.succeed(notFound()),
        onTrue: () =>
          Match.value(request).pipe(
            Match.when({ method: "GET" }, () => listTags(arn)),
            Match.when(
              { method: "POST", body: { _tag: "Uint8Array" } },
              ({ body }) => changeTags(arn, body.body),
            ),
            Match.when({ method: "DELETE" }, () =>
              removeTags(arn, url.searchParams.getAll("tagKeys")),
            ),
            Match.orElse(() =>
              Effect.die(
                new Error(
                  `Unexpected Lambda tag request: ${request.method} ${url.href}`,
                ),
              ),
            ),
          ),
      });
    },
  );

  const listFunctions = () =>
    Ref.get(configurations).pipe(
      Effect.map((functions) =>
        Response.json({
          Functions: Arr.fromIterable(HashMap.values(functions)),
        }),
      ),
    );

  const urlSequence = yield* Ref.make(0);
  const urls = yield* Ref.make(
    HashMap.empty<string, Lambda.GetFunctionUrlConfigResponseContent>(),
  );

  const createFunctionUrl = Effect.fn(
    "AwsLambdaResponseFixture.createFunctionUrl",
  )(function* (target: string, body: Uint8Array) {
    const fields = yield* decodeBody(
      Lambda.CreateFunctionUrlConfigRequest.mapFields(
        Struct.omit(["FunctionName", "Qualifier"]),
      ),
      body,
    );

    const id = yield* Ref.updateAndGet(urlSequence, (n) => n + 1);

    const configuration = {
      ...fields,
      FunctionArn: target,
      FunctionUrl: `https://example${id}.lambda-url.${region}.on.aws/`,
      CreationTime: "2026-01-01T00:00:00.000Z",
      LastModifiedTime: "2026-01-01T00:00:00.000Z",
    };

    yield* Ref.update(urls, HashMap.set(target, configuration));

    return Response.json(configuration, { status: 201 });
  });

  const updateFunctionUrl = Effect.fn(
    "AwsLambdaResponseFixture.updateFunctionUrl",
  )(function* (
    prior: Lambda.GetFunctionUrlConfigResponseContent,
    body: Uint8Array,
  ) {
    const fields = yield* decodeBody(
      Lambda.UpdateFunctionUrlConfigRequest.mapFields(
        Struct.omit(["FunctionName", "Qualifier"]),
      ),
      body,
    );

    const updated = yield* Schema.decodeUnknownEffect(
      Schema.toType(Lambda.GetFunctionUrlConfigResponseContent),
    )(Struct.assign(prior, fields)).pipe(Effect.orDie);

    yield* Ref.update(urls, HashMap.set(prior.FunctionArn, updated));

    return Response.json(updated);
  });

  /**
   * A qualified ARN and a function ARN with a separate alias address the
   * same URL. A partial update retains settings that the caller omits.
   *
   * @see ../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (UpdateFunctionUrlConfig and GetFunctionUrlConfig)
   */
  const functionUrl = Effect.fn("AwsLambdaResponseFixture.functionUrl")(
    function* (
      arn: string,
      request: HttpClientRequest.HttpClientRequest,
      url: URL,
    ) {
      const target = [arn, ...url.searchParams.getAll("Qualifier")].join(":");
      const current = HashMap.get(yield* Ref.get(urls), target);

      return yield* Match.value(request).pipe(
        Match.when({ method: "GET" }, () =>
          Effect.succeed(
            Option.match(current, {
              onSome: (value) => Response.json(value),
              onNone: notFound,
            }),
          ),
        ),
        Match.when(
          { method: "POST", body: { _tag: "Uint8Array" } },
          ({ body }) => createFunctionUrl(target, body.body),
        ),
        Match.when(
          { method: "PUT", body: { _tag: "Uint8Array" } },
          ({ body }) =>
            Option.match(current, {
              onNone: () => Effect.succeed(notFound()),
              onSome: (prior) => updateFunctionUrl(prior, body.body),
            }),
        ),
        Match.when({ method: "DELETE" }, () =>
          Ref.modify(urls, (entries) => [
            new Response(null, { status: 204 }),
            HashMap.remove(entries, target),
          ]),
        ),
        Match.orElse(() =>
          Effect.die(new Error("Unexpected function URL request")),
        ),
      );
    },
  );

  const versions = yield* Ref.make(HashSet.empty<string>());
  const grants = yield* Ref.make(
    HashMap.empty<string, { Sid: string; Policy: string }>(),
  );
  const grantBody = Lambda.AddPermissionRequest.mapFields(
    Struct.pick(["StatementId", "Principal", "Action"]),
  );

  const encodeGrant = Schema.encodeEffect(
    Schema.fromJsonString(Schema.JsonObject),
  );

  const grant = Effect.fnUntraced(function* (
    Resource: string,
    request: HttpClientRequest.HttpClientRequest,
    url: URL,
  ) {
    const saved = yield* Ref.get(grants).pipe(
      Effect.map(HashMap.get(Resource)),
    );

    return yield* Match.value(request).pipe(
      Match.when({ method: "POST", body: { _tag: "Uint8Array" } }, ({ body }) =>
        Effect.gen(function* () {
          const { StatementId, Principal, Action } = yield* decodeBody(
            grantBody,
            body.body,
          );
          const statement = {
            Sid: StatementId,
            Resource,
            Principal,
            Action,
            Effect: "Allow",
          };
          const Statement = yield* encodeGrant(statement);
          const Policy = yield* encodeGrant({ Statement: [statement] });

          yield* Ref.update(
            grants,
            HashMap.set(Resource, { Sid: StatementId, Policy }),
          );

          return Response.json({ Statement }, { status: 201 });
        }),
      ),
      Match.when({ method: "GET" }, () =>
        Effect.succeed(
          Option.match(saved, {
            onNone: notFound,
            onSome: ({ Policy }) =>
              Response.json({ Policy, RevisionId: "current" }),
          }),
        ),
      ),
      Match.when({ method: "DELETE" }, () =>
        Option.match(saved, {
          onNone: () => Effect.succeed(notFound()),
          onSome: ({ Sid }) =>
            Bool.match(
              url.searchParams.get("RevisionId") === "current" &&
                url.pathname.endsWith(`/${Sid}`),
              {
                onTrue: () =>
                  Ref.update(grants, HashMap.remove(Resource)).pipe(
                    Effect.map(() => new Response(null, { status: 204 })),
                  ),
                onFalse: () =>
                  Effect.succeed(
                    lambdaFailure(
                      "PreconditionFailedException",
                      412,
                      "Grant changed",
                    ),
                  ),
              },
            ),
        }),
      ),
      Match.orElse(() => Effect.die(new Error("Unexpected grant request"))),
    );
  });

  const readLayer = Effect.fnUntraced(function* (url: URL) {
    const current = yield* Ref.get(versions);

    return Option.fromNullishOr(url.searchParams.get("Arn")).pipe(
      Option.filter((key) => HashSet.has(current, key)),
      Option.match({
        onNone: notFound,
        onSome: (LayerVersionArn) => Response.json({ LayerVersionArn }),
      }),
    );
  });

  const releaseRequest = (
    arn: string,
    name: string,
    operation: string,
    request: HttpClientRequest.HttpClientRequest,
  ) =>
    Match.value({ operation, method: request.method, body: request.body }).pipe(
      Match.when(
        { operation: "versions", method: "POST", body: { _tag: "Uint8Array" } },
        ({ body }) => publishVersion(functionArn(arn), body.body),
      ),
      Match.when(
        { operation: "aliases", method: "POST", body: { _tag: "Uint8Array" } },
        ({ body }) => createAlias(functionArn(arn), body.body),
      ),
      Match.when(
        { operation: "aliases", method: "PUT", body: { _tag: "Uint8Array" } },
        ({ body }) => putAlias(functionArn(arn), name, body.body),
      ),
      Match.when({ operation: "aliases", method: "GET" }, () =>
        readAlias(`${functionArn(arn)}:${name}`),
      ),
      Match.when({ operation: "aliases", method: "DELETE" }, () =>
        deleteAlias(`${functionArn(arn)}:${name}`),
      ),
      Match.when({ operation: "invocations", method: "POST" }, () =>
        invokeAlias(arn),
      ),
      Match.orElse(() =>
        Effect.die(
          new Error(
            `Unexpected Lambda release request: ${request.method} ${request.url}`,
          ),
        ),
      ),
    );

  /** The respond fixture method handles Lambda requests against the fixture's provider state. */
  const respond = Effect.fn("AwsLambdaResponseFixture.respond")(
    (request: HttpClientRequest.HttpClientRequest, url: URL) => {
      const [, date, collection, identity = "", operation, version, policy] =
        url.pathname.split("/");
      const arn = decodeURIComponent(identity);
      const qualifier = url.searchParams.get("Qualifier");

      return Match.value({
        date,
        collection,
        identity,
        operation,
        policy,
        method: request.method,
        body: request.body,
      })
        .pipe(
          Match.when(
            {
              collection: Match.is(
                "capacity-providers",
                "network-connectors",
                "microvm-images",
                "microvms",
              ),
            },
            ({ collection }) =>
              infrastructure.respond(request, collection, arn, version),
          ),
          Match.when({ collection: "web-functions" }, () =>
            web.respond(
              request,
              arn,
              operation,
              Option.map(
                Option.fromUndefinedOr(version),
                decodeURIComponent,
              ).pipe(Option.getOrUndefined),
            ),
          ),
        )
        .pipe(
          Match.when({ collection: "event-source-mappings" }, () =>
            mappingRequest(arn, request),
          ),
          Match.when({ collection: "code-signing-configs" }, () =>
            signingConfigRequest(arn, request),
          ),
          Match.when(
            {
              collection: "functions",
              operation: "code-signing-config",
              method: "GET",
            },
            () => getSigningAttachment(arn),
          ),
          Match.when({ collection: "functions", operation: "policy" }, () =>
            grant(arn, request, url),
          ),
          Match.when({ collection: "layers", policy: "policy" }, () =>
            grant(`${arn}:${version}`, request, url),
          ),
          Match.when({ collection: "layers", method: "POST" }, () => {
            const LayerVersionArn = `arn:aws:lambda:${region}:${account}:layer:${arn}:1`;

            return Ref.modify(versions, (current) => [
              Response.json({ LayerVersionArn }, { status: 201 }),
              HashSet.add(current, LayerVersionArn),
            ]);
          }),
          Match.when({ collection: "layers", method: "GET" }, () =>
            readLayer(url),
          ),
          Match.when({ collection: "layers", method: "DELETE" }, () =>
            Ref.modify(versions, (current) => [
              new Response(null, { status: 204 }),
              HashSet.remove(current, `${arn}:${version}`),
            ]),
          ),
          Match.when(
            { date: "2021-10-31", collection: "functions", operation: "url" },
            () => functionUrl(arn, request, url),
          ),
          Match.when(
            {
              collection: "functions",
              operation: Match.is("versions", "aliases", "invocations"),
            },
            ({ operation }) => releaseRequest(arn, version, operation, request),
          ),
          Match.when(
            {
              date: "2015-03-31",
              collection: "functions",
              identity: "",
              method: "GET",
            },
            listFunctions,
          ),
          Match.when(
            {
              date: "2015-03-31",
              collection: "functions",
              method: "POST",
              body: { _tag: "Uint8Array" },
            },
            ({ body }) => create(body.body),
          ),
          Match.when(
            {
              date: "2015-03-31",
              collection: "functions",
              operation: "configuration",
              method: "GET",
            },
            () =>
              Option.match(Option.fromNullishOr(qualifier), {
                onNone: () => read(arn),
                onSome: (version) => versionResponse(arn, version),
              }),
          ),
          Match.when(
            {
              date: "2015-03-31",
              collection: "functions",
              operation: "configuration",
              method: "PUT",
              body: { _tag: "Uint8Array" },
            },
            ({ body }) => updateConfiguration(arn, body.body),
          ),
          Match.when(
            {
              date: "2015-03-31",
              collection: "functions",
              operation: "code",
              method: "PUT",
              body: { _tag: "Uint8Array" },
            },
            ({ body }) => updateCode(arn, body.body),
          ),
          Match.when(
            {
              date: "2015-03-31",
              collection: "functions",
              operation: undefined,
              method: "DELETE",
            },
            () =>
              Option.match(Option.fromNullishOr(qualifier), {
                onNone: () => deleteFunction(arn),
                onSome: (version) => deleteVersion(arn, version),
              }),
          ),
          Match.when({ date: "2017-03-31", collection: "tags" }, () =>
            respondToTags(arn, request, url),
          ),
          Match.when(
            { date: "2025-03-07", collection: "tags", method: "GET" },
            () => Effect.succeed(Response.json({ Tags: {} })),
          ),
          Match.orElse(() =>
            Effect.die(
              new Error(
                `Unexpected Lambda fixture request: ${request.method} ${url.href}`,
              ),
            ),
          ),
          Effect.orDie,
        );
    },
  );

  return {
    setConfiguration,
    setReadinessReads,
    rejectCreate,
    rejectNextTagWrite,
    respond,
  };
});
