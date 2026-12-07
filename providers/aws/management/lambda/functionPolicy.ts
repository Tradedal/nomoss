import { makeLambdaClient } from "@nomoss/aws/lambda";
import * as Lambda from "@nomoss/aws/lambda/schemas";
import { AwsServiceError } from "@nomoss/aws/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import {
  AWSFunctionOutputsSchema,
  type AWSFunctionRequest,
  AWSFunctionRequestSchema,
} from "../../generated/resources/lambda/function.js";
import {
  InvalidLambdaFunctionConfiguration,
  LambdaFunctionCode,
} from "./functionCode.js";
import { LambdaFunctionSettings } from "./functionSettings.js";

const functionIdentity = Schema.Struct({
  Arn: Schema.NonEmptyString,
  FunctionName: Schema.NonEmptyString,
});

const functionOutputs = Schema.Struct({
  ...functionIdentity.fields,
  SnapStartResponse: AWSFunctionOutputsSchema.fields.SnapStartResponse,
});

const functionObservation = Schema.Struct({
  ...functionOutputs.fields,
  ...Struct.pick(Lambda.GetFunctionConfigurationResponseContent.fields, [
    "CodeSha256",
    "Environment",
    "LoggingConfig",
    "RevisionId",
    "State",
    "StateReason",
    "LastUpdateStatus",
    "LastUpdateStatusReason",
  ]),
});
type FunctionObservation = typeof functionObservation.Type;
type ExpectedFunctionConfiguration = Pick<
  Lambda.UpdateFunctionConfigurationRequest,
  "Environment" | "LoggingConfig"
>;
type ExpectedFunctionSettings = ExpectedFunctionConfiguration & {
  readonly hash?: string;
};

const functionMissing = AwsServiceError.hasCode("ResourceNotFoundException");
const roleNotReady = (failure: unknown) =>
  failure instanceof AwsServiceError &&
  failure.code === "InvalidParameterValueException" &&
  failure.message.includes(
    "The role defined for the function cannot be assumed by Lambda",
  );
const timeout = "2 minutes";
const publishLatest = { Publish: true, PublishTo: "LATEST_PUBLISHED" } as const;
const decodeObservation = Schema.decodeUnknownEffect(
  Schema.toType(functionObservation),
);
const decodeCreate = Schema.decodeUnknownEffect(
  Schema.toType(Lambda.CreateFunctionRequest),
);
const decodeConfigurationUpdate = Schema.decodeUnknownEffect(
  Schema.toType(Lambda.UpdateFunctionConfigurationRequest),
);
const decodeCodeUpdate = Schema.decodeUnknownEffect(
  Schema.toType(Lambda.UpdateFunctionCodeRequest),
);
const functionNameSeed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);

/** The LambdaFunctionMutationFailed error carries the provider explanation when Lambda cannot make the requested revision ready. */
class LambdaFunctionMutationFailed extends Data.TaggedError(
  "LambdaFunctionMutationFailed",
)<{
  readonly arn: string;
  readonly message: string;
}> {}

/**
 * The configurationReset values clear a setting that Lambda otherwise keeps
 * when an update omits it. The policy requires an explicit value when AWS has
 * no reset represented here.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (UpdateFunctionConfigurationRequest and CreateFunctionRequest)
 */
const configurationReset = (functionName: string) =>
  ({
    Description: "",
    Environment: { Variables: {} },
    VpcConfig: {
      SubnetIds: [],
      SecurityGroupIds: [],
      Ipv6AllowedForDualStack: false,
    },
    DeadLetterConfig: { TargetArn: "" },
    KMSKeyArn: "",
    Layers: [],
    FileSystemConfigs: [],
    MemorySize: 128,
    Timeout: 3,
    EphemeralStorage: { Size: 512 },
    TracingConfig: { Mode: "PassThrough" },
    SnapStart: { ApplyOn: "None" },
    ImageConfig: { EntryPoint: [], Command: [], WorkingDirectory: "" },
    LoggingConfig: {
      LogFormat: "Text",
      LogGroup: `/aws/lambda/${functionName}`,
    },
  }) satisfies Partial<Lambda.UpdateFunctionConfigurationRequest>;

const requestFields = (properties: AWSFunctionRequest) =>
  Struct.renameKeys(properties, { KmsKeyArn: "KMSKeyArn" });

/**
 * The LambdaFunctionPolicy service addresses a function by its saved ARN.
 * The returned name and ARN must match the stack's saved identity
 * before a read can refresh its outputs or teardown can remove it.
 *
 * @see ../../../../refs/effect/migration/services.md (Context.Service with make)
 * @see ../../../../docs/application/resource-operations.md (Read a saved resource and Remove a resource)
 */
export class LambdaFunctionPolicy extends Context.Service<LambdaFunctionPolicy>()(
  "@nomoss/aws/management/lambda/functionPolicy/LambdaFunctionPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const code = yield* LambdaFunctionCode;
      const settings = yield* LambdaFunctionSettings;
      const digest = yield* Digest.Digest;

      /**
       * GetFunctionConfiguration accepts the saved ARN in FunctionName. Its
       * FunctionArn and SnapStart fields supply the declaration's Arn and
       * SnapStartResponse outputs. ResourceNotFoundException confirms absence.
       * Authorization and response validation failures leave ownership intact.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (GetFunctionConfiguration and ResourceNotFoundException)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (catchIf)
       * @see ../../../../refs/effect/packages/effect/src/Struct.ts (renameKeys)
       */
      const lookup = Effect.fn("LambdaFunctionPolicy.lookup")(function* (
        saved: typeof functionIdentity.Type,
        node: ResourceNode,
      ) {
        return yield* lambda
          .getFunctionConfiguration({ FunctionName: saved.Arn })
          .pipe(
            Effect.map(
              Struct.renameKeys({
                FunctionArn: "Arn",
                SnapStart: "SnapStartResponse",
              }),
            ),
            Effect.flatMap(decodeObservation),
            Effect.tap((observed) =>
              Effect.forEach(
                ["Arn", "FunctionName"] as const,
                (property) =>
                  Effect.fail(
                    new ResourceIdentityMismatch({
                      logicalId: node.key.logicalId,
                      property,
                      expected: saved[property],
                      actual: observed[property],
                    }),
                  ).pipe(
                    Effect.when(
                      Effect.succeed(saved[property] !== observed[property]),
                    ),
                  ),
                { discard: true },
              ),
            ),
            Effect.asSome,
            Effect.catchIf(functionMissing, () => Effect.succeedNone),
          );
      });

      const lifecycle = resourceLifecycle.forResource(
        {
          identity: functionIdentity,
          lookup,
          projectOutputs: Struct.pick(Struct.keys(functionOutputs.fields)),
        },
        timeout,
      );

      const ready = (
        observed: FunctionObservation,
        expected: ExpectedFunctionSettings,
      ) => {
        const failed =
          observed.State === "Failed" || observed.LastUpdateStatus === "Failed";
        return Effect.fail(
          new LambdaFunctionMutationFailed({
            arn: observed.Arn,
            message:
              observed.LastUpdateStatusReason ??
              observed.StateReason ??
              "Lambda could not make the function ready.",
          }),
        ).pipe(
          Effect.when(Effect.succeed(failed)),
          Effect.map(
            () =>
              observed.State === "Active" &&
              observed.LastUpdateStatus === "Successful" &&
              (expected.hash === undefined ||
                expected.hash === observed.CodeSha256) &&
              (expected.Environment === undefined ||
                (observed.Environment?.Error === undefined &&
                  Equal.equals(
                    expected.Environment.Variables ?? {},
                    observed.Environment?.Variables ?? {},
                  ))) &&
              (expected.LoggingConfig === undefined ||
                Struct.keys(expected.LoggingConfig).every(
                  (key) =>
                    observed.LoggingConfig?.[key] ===
                    expected.LoggingConfig?.[key],
                )),
          ),
        );
      };

      /**
       * The waitUntilReady operation follows Lambda's FunctionUpdated waiter:
       * GetFunctionConfiguration reports success once the update takes effect.
       * Lambda can issue another revision after the write response, so callers
       * confirm the requested settings or code hash with that fresh read.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (GetFunctionConfiguration / FunctionUpdated)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (flatMap)
       * @see ../../../../src/core/resource/resourceStabilization.ts (waitForPresence)
       */
      const waitUntilReady = Effect.fn("LambdaFunctionPolicy.waitUntilReady")(
        (
          identity: typeof functionIdentity.Type,
          node: ResourceNode,
          expected: ExpectedFunctionSettings,
        ) =>
          lookup(identity, node).pipe(
            Effect.flatMap(
              Option.match({
                onNone: () => Effect.succeedNone,
                onSome: (value: FunctionObservation) =>
                  Effect.succeed(value).pipe(
                    Effect.when(ready(value, expected)),
                  ),
              }),
            ),
            stabilization.waitForPresence<FunctionObservation>(timeout),
          ),
      );

      const generatedName = Effect.fn("LambdaFunctionPolicy.generatedName")(
        function* (node: ResourceNode) {
          const stackName = yield* ResourceCommandStackName.pipe(
            Effect.flatMap(Effect.fromOption),
          );
          const seed = yield* Schema.encodeEffect(functionNameSeed)([
            stackName,
            node.key.logicalId,
            resourceGeneration(node),
          ]);
          const name = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(seed),
          );

          return `nomoss-${Str.takeLeft(48)(name)}`;
        },
      );

      const changeConfiguration = Effect.fn(
        "LambdaFunctionPolicy.changeConfiguration",
      )(function* (
        identity: typeof functionIdentity.Type,
        desired: AWSFunctionRequest,
        previous: AWSFunctionRequest,
      ) {
        const FunctionName = identity.Arn;
        const { next, before } = yield* Effect.all({
          next: decodeConfigurationUpdate(
            Struct.assign(requestFields(desired), { FunctionName }),
          ),
          before: decodeConfigurationUpdate(
            Struct.assign(requestFields(previous), { FunctionName }),
          ),
        });

        const withdrawn = Arr.difference(
          Struct.keys(before),
          Struct.keys(next),
        );
        const defaults = configurationReset(identity.FunctionName);
        const unresolved = Arr.difference(withdrawn, Struct.keys(defaults));

        yield* Effect.fail(
          new InvalidLambdaFunctionConfiguration({
            message: `Supply an explicit value for Lambda configuration: ${Arr.join(unresolved, ", ")}.`,
          }),
        ).pipe(
          Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(unresolved))),
        );

        const resets = Record.filter(defaults, (_, key) =>
          Arr.contains(withdrawn, key),
        );

        return yield* decodeConfigurationUpdate({ ...resets, ...next }).pipe(
          Effect.when(Effect.succeed(!Equal.equals(next, before))),
        );
      });

      /**
       * The create service method waits for Lambda to make the code available.
       * It also checks that AWS returns the settings the stack declared. If
       * confirmation is interrupted after AWS issues an ARN, the stack keeps
       * the ARN for the next attempt.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (CreateFunction)
       * @see ../../../../src/core/resource/resourceLifecycle.ts (create and confirmCreated)
       */
      const create = Effect.fn("LambdaFunctionPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* model.decodeProps(
          node,
          AWSFunctionRequestSchema,
        );

        const { deployment, configuration, FunctionName } = yield* Effect.all({
          deployment: code.prepare(desired),
          configuration: settings.prepare(desired),
          FunctionName: Option.fromUndefinedOr(desired.FunctionName).pipe(
            Option.match({
              onNone: () => generatedName(node),
              onSome: Effect.succeed,
            }),
          ),
        });

        const publication = Match.value(desired.PublishToLatestPublished).pipe(
          Match.when(true, () => publishLatest),
          Match.orElse(() => ({})),
        );

        const request = yield* decodeCreate(
          Struct.assign(requestFields(desired), {
            FunctionName,
            Code: deployment.code,
            Tags: configuration.createTags,
            ...publication,
          }),
        );

        const { identified, observed, afterConfiguration } =
          yield* lifecycle.create(
            node,
            lambda.createFunction(request).pipe(
              Effect.retry({
                while: roleNotReady,
                schedule: stabilization.retrySchedule(timeout),
              }),
              Effect.map(
                Struct.renameKeys({
                  FunctionArn: "Arn",
                  SnapStart: "SnapStartResponse",
                }),
              ),
              Effect.flatMap(decodeObservation),
            ),
            { checkpoint: functionObservation },
          );

        const active = yield* waitUntilReady(observed.outputs, identified, {
          hash: deployment.hash ?? observed.outputs.CodeSha256,
        });

        const confirmed = yield* configuration.apply(active.Arn);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) =>
            confirmed.verify.pipe(
              Effect.when(ready(outputs, { hash: active.CodeSha256 })),
              Effect.map(Option.contains(true)),
            ),
          ),
          lifecycle.confirmCreated,
        );
      });

      /**
       * The update service method sends Lambda the last observed revision
       * with each write so a competing change cannot be overwritten by a
       * stale request. A code update waits for Lambda to return the requested
       * environment and logging settings from the configuration write.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (UpdateFunctionConfiguration and UpdateFunctionCode)
       * @see ../../../../src/core/resource/resourceLifecycle.ts (readForUpdate and confirmUpdate)
       */
      const update = Effect.fn("LambdaFunctionPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: model.decodeProps(node, AWSFunctionRequestSchema),
          previous: model.decodeProps(current, AWSFunctionRequestSchema),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const saved = yield* lifecycle.readForUpdate(current);

        const architectures = Option.fromUndefinedOr(
          desired.Architectures ?? previous.Architectures?.map(() => "x86_64"),
        ).pipe(
          Option.map((Architectures) => ({ Architectures })),
          Option.getOrElse(() => ({})),
        );

        const { configuration, configRequest, codeRequest } = yield* Effect.all(
          {
            configuration: settings.prepare(desired, previous),
            configRequest: changeConfiguration(saved, desired, previous),
            codeRequest: code.prepare(desired).pipe(
              Effect.flatMap(({ code, hash }) =>
                decodeCodeUpdate({
                  FunctionName: saved.Arn,
                  ...code,
                  ...architectures,
                }).pipe(Effect.map((request) => ({ request, hash }))),
              ),
              Effect.when(
                Effect.succeed(
                  !Equal.equals(desired.Code, previous.Code) ||
                    !Equal.equals(
                      desired.Architectures,
                      previous.Architectures,
                    ),
                ),
              ),
            ),
          },
        ).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const confirmation = configRequest.pipe(
          Option.map(Struct.pick(["Environment", "LoggingConfig"])),
          Option.getOrElse(() => ({})),
        );

        const observed = yield* configRequest.pipe(
          Option.map((request) =>
            lambda
              .updateFunctionConfiguration({
                ...request,
                RevisionId: saved.RevisionId,
              })
              .pipe(
                Effect.retry({
                  while: roleNotReady,
                  schedule: stabilization.retrySchedule(timeout),
                }),
                Effect.andThen(waitUntilReady(saved, current, confirmation)),
              ),
          ),
          Effect.transposeOption,
        );

        const configured = Option.getOrElse(observed, () => saved);

        yield* configuration.applySigning(configured.Arn);

        const updated = yield* codeRequest.pipe(
          Option.map(({ request, hash }) =>
            lambda
              .updateFunctionCode({
                ...request,
                RevisionId: configured.RevisionId,
              })
              .pipe(
                Effect.flatMap(({ CodeSha256 }) =>
                  waitUntilReady(configured, current, {
                    hash: hash ?? CodeSha256,
                  }),
                ),
              ),
          ),
          Effect.transposeOption,
        );

        const expected = Option.getOrElse(updated, () => configured);

        // PublishVersion snapshots the confirmed configuration without loading
        // the deployment package again. Its revision and digest checks tie the
        // snapshot to that observation. See the Lambda Smithy model in
        // refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json
        // (PublishVersionRequest) and refs/effect/packages/effect/src/Effect.ts (when).
        yield* lambda
          .publishVersion({
            FunctionName: expected.Arn,
            CodeSha256: expected.CodeSha256,
            RevisionId: expected.RevisionId,
            PublishTo: publishLatest.PublishTo,
          })
          .pipe(
            Effect.when(
              Effect.succeed(
                desired.PublishToLatestPublished === true &&
                  (Option.isSome(configRequest) ||
                    Option.isSome(codeRequest) ||
                    previous.PublishToLatestPublished !== true),
              ),
            ),
          );

        const confirmed = yield* configuration.apply(expected.Arn);

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) =>
            confirmed.verify.pipe(
              Effect.when(
                ready(outputs, {
                  ...confirmation,
                  hash: expected.CodeSha256,
                }),
              ),
              Effect.map(Option.contains(true)),
            ),
          ),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * The read service method refreshes outputs for the saved function or
       * reports confirmed absence to stack reconciliation.
       *
       * @see ../../../../src/core/resource/resourceLifecycle.ts (observe)
       */
      const read = Effect.fn("LambdaFunctionPolicy.read")(lifecycle.observe);

      /**
       * The destroy service method deletes the verified function by ARN and
       * completes when a new read confirms that Lambda has removed it. An
       * absence reported during the delete lets the stack finish a retry.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (DeleteFunction)
       * @see ../../../../src/core/resource/resourceLifecycle.ts (remove)
       */
      const destroy = Effect.fn("LambdaFunctionPolicy.destroy")(
        lifecycle.remove(({ identity }) =>
          lambda.deleteFunction({ FunctionName: identity.Arn }).pipe(
            Effect.asVoid,
            Effect.catchIf(functionMissing, () => Effect.void),
          ),
        ),
      );

      /**
       * The execute service method accepts commands for saved Function nodes
       * after the application has removed their declarations.
       *
       * @see ../../../../src/core/resource/resourceLifecycle.ts (ResourceLifecycle.execute)
       */
      const commands = ResourceLifecycle.execute(
        ResourceLifecycle.commands({
          Read: read,
          Destroy: destroy,
          Create: create,
          Update: update,
        }),
      );
      const execute = Effect.fn("LambdaFunctionPolicy.execute")(
        commands.execute,
      );

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaFunctionPolicy,
    LambdaFunctionPolicy.make,
  ).pipe(
    Layer.provide([LambdaFunctionCode.layer, LambdaFunctionSettings.layer]),
  );
}
