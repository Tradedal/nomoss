import * as Lambda from "@nomoss/aws/lambda/schemas";
import {
  Boolean as Bool,
  Effect,
  HashMap,
  HashSet,
  Match,
  Option,
  Record,
  Ref,
  Schema,
} from "effect";
import { Digest } from "effect/crypto";
import { Base64 } from "effect/encoding";
import type { HttpClientRequest } from "effect/http";

const account = "123456789012";

const lambdaFailure = (code: string, status: number, Message: string) =>
  Response.json({ Message }, { status, headers: { "x-amzn-errortype": code } });

const notFound = () =>
  lambdaFailure("ResourceNotFoundException", 404, "Function not found");

/**
 * The makeAwsLambdaResponseFixture operation lets a stack exercise a code
 * deployment and a configuration update against the same function. AWS rejects
 * a competing code write while the fixture still has a pending configuration.
 *
 * @see ../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (CreateFunction, GetFunctionConfiguration, and UpdateFunctionConfiguration)
 */
export const makeAwsLambdaResponseFixture = Effect.fn(
  "makeAwsLambdaResponseFixture",
)(function* (region: string) {
  const configurations = yield* Ref.make(
    HashMap.empty<string, Lambda.GetFunctionConfigurationResponseContent>(),
  );
  const tags = yield* Ref.make(
    HashMap.empty<string, Readonly<Record<string, string>>>(),
  );
  const tagWriteConflicts = yield* Ref.make(HashSet.empty<string>());

  const digest = yield* Digest.Digest;

  /**
   * The rejectNextTagWrite fixture method makes one request to add or update
   * tags fail for the selected function. Tag removals remain available so
   * the stack can observe partial progress when it retries.
   *
   * @see ../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (TagResource)
   */
  const rejectNextTagWrite = (arn: string) =>
    Ref.update(tagWriteConflicts, HashSet.add(arn));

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

  const create = Effect.fn("AwsLambdaResponseFixture.create")(function* (
    body: Uint8Array,
  ) {
    const request = yield* decodeBody(Lambda.CreateFunctionRequest, body);

    const Arn = `arn:aws:lambda:${region}:${account}:function:${request.FunctionName}`;
    const CodeSha256 = yield* archiveHash(request.Code.ZipFile);

    const configuration = {
      FunctionName: request.FunctionName,
      FunctionArn: Arn,
      CodeSha256,
      State: "Active",
      LastUpdateStatus: "Successful",
      RevisionId: "initial",
      Environment: request.Environment,
    };

    yield* setConfiguration(Arn, configuration);

    yield* Ref.update(tags, HashMap.set(Arn, request.Tags ?? {}));

    return Response.json(configuration, { status: 201 });
  });

  const read = (arn: string) =>
    Ref.modify(configurations, (current) =>
      Option.match(HashMap.get(current, arn), {
        onNone: () => [notFound(), current] as const,
        onSome: (prior) => {
          const configuration = Match.value(prior.LastUpdateStatus).pipe(
            Match.when("InProgress", () => ({
              ...prior,
              LastUpdateStatus: "Successful",
            })),
            Match.orElse(() => prior),
          );

          return [
            Response.json(configuration),
            HashMap.set(current, arn, configuration),
          ] as const;
        },
      }),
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

  /** The respond fixture method handles Lambda requests against the fixture's provider state. */
  const respond = Effect.fn("AwsLambdaResponseFixture.respond")(
    (request: HttpClientRequest.HttpClientRequest, url: URL) => {
      const [, date, collection, identity = "", operation] =
        url.pathname.split("/");
      const arn = decodeURIComponent(identity);

      return Match.value({
        date,
        collection,
        operation,
        method: request.method,
        body: request.body,
      }).pipe(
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
          () => read(arn),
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
          () => deleteFunction(arn),
        ),
        Match.when({ date: "2017-03-31", collection: "tags" }, () =>
          respondToTags(arn, request, url),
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

  return { setConfiguration, rejectNextTagWrite, respond };
});
