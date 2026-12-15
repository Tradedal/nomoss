import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import {
  GetFunctionConfigurationResponseContent,
  PublishVersionRequest,
  PutFunctionScalingConfigRequest,
  PutRuntimeManagementConfigRequest,
} from "@nomoss/aws-sdk/lambda/schemas";
import {
  AwsArn,
  AwsArnFromString,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSVersionRequestSchema } from "../../generated/resources/lambda/version.js";
import { makeLambdaProvisionedConcurrency } from "./provisionedConcurrency.js";
import { makeLambdaPublication } from "./publication.js";

const version = Schema.String.check(Schema.isPattern(/^[1-9]\d*$/));
const location = Schema.TemplateLiteralParser([AwsArn, ":", version]);
const identity = Schema.Struct({
  FunctionArn: AwsArn,
  Version: version,
});
const observation = Schema.toType(
  Schema.Struct(
    Struct.assign(
      identity.fields,
      Struct.pick(GetFunctionConfigurationResponseContent.fields, [
        "CodeSha256",
        "Description",
        "State",
        "StateReason",
      ]),
    ),
  ),
);
const publication = Schema.toType(PublishVersionRequest);
const runtime = Schema.toType(PutRuntimeManagementConfigRequest);
const scaling = Schema.toType(PutFunctionScalingConfigRequest);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const rejected = AwsServiceError.hasCode(
  "CodeStorageExceededException",
  "FunctionVersionsPerCapacityProviderLimitExceededException",
  "InvalidParameterValueException",
  "PreconditionFailedException",
  "ResourceConflictException",
  "ResourceNotFoundException",
  "TooManyRequestsException",
);

class LambdaVersionScalingLimitRequired extends Data.TaggedError(
  "LambdaVersionScalingLimitRequired",
)<{ readonly message: string }> {}

class LambdaVersionActivationFailed extends Data.TaggedError(
  "LambdaVersionActivationFailed",
)<{ readonly message: string }> {}

/**
 * Lambda's PublishVersion example returns an unqualified ARN beside the
 * version number. Dependent resources need the qualified ARN to invoke that
 * specific version. When AWS also supplies a qualifier, it must match.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (PublishVersion and FunctionConfiguration)
 */
const readVersion = Effect.fn("LambdaVersion.readVersion")(function* (
  response: GetFunctionConfigurationResponseContent,
) {
  const Version = yield* Schema.decodeUnknownEffect(version)(response.Version);
  const arn = yield* Schema.decodeUnknownEffect(AwsArnFromString)(
    response.FunctionArn,
  );
  const resource = Str.split(arn.resource, ":");
  const qualifier = Arr.get(resource, 2);
  const expected = Option.match(qualifier, {
    onNone: () => `${response.FunctionArn}:${Version}`,
    onSome: () => response.FunctionArn,
  });
  yield* Effect.fail(
    new ResourceIdentityMismatch({
      property: "FunctionArn",
      expected: `Lambda function ARN for version ${Version}`,
      actual: response.FunctionArn ?? null,
    }),
  ).pipe(
    Effect.when(
      Effect.succeed(
        arn.service !== "lambda" ||
          resource[0] !== "function" ||
          Option.exists(qualifier, (actual) => actual !== Version) ||
          resource.length > 3,
      ),
    ),
  );

  return yield* Schema.decodeUnknownEffect(observation)({
    ...response,
    FunctionArn: expected,
    Version,
  });
});

/**
 * DeleteFunction removes every version and alias when the request omits its
 * qualifier. Reads and removal use the saved version number from the ARN.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (DeleteFunction and GetFunctionConfiguration)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (TemplateLiteralParser)
 */
const target = (arn: typeof identity.Type.FunctionArn) =>
  Schema.decodeUnknownEffect(location)(arn).pipe(
    Effect.map(([FunctionName, , Qualifier]) => ({ FunctionName, Qualifier })),
  );

/**
 * A published version keeps a snapshot of a function's code and configuration.
 * To keep the snapshot available for rollback, give each release its own
 * logical ID and keep the versions that an alias may need.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-lambda/README.md (Versions and Aliases)
 */
export class LambdaVersionPolicy extends Context.Service<LambdaVersionPolicy>()(
  "@nomoss/aws-provider/management/lambda/version/LambdaVersionPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const concurrency = yield* makeLambdaProvisionedConcurrency;
      const publish = yield* makeLambdaPublication;
      const encodePublication = Schema.encodeEffect(
        Schema.fromJsonString(publication),
      );

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup: ({ FunctionArn }) =>
            target(FunctionArn).pipe(
              Effect.flatMap(lambda.getFunctionConfiguration),
              Effect.flatMap(readVersion),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, seen) =>
              saved.FunctionArn === seen.FunctionArn &&
              saved.Version === seen.Version,
            onMismatch: ({ FunctionArn }) =>
              new ResourceIdentityMismatch({
                property: "FunctionArn",
                expected: FunctionArn,
                actual: null,
              }),
          },
          projectOutputs: Struct.pick(["FunctionArn", "Version"]),
          confirmationFailure: (seen) =>
            Option.liftPredicate(seen, ({ State }) => State === "Failed").pipe(
              Option.map(
                ({ FunctionArn, StateReason }) =>
                  new LambdaVersionActivationFailed({
                    message:
                      StateReason ??
                      `Lambda version ${FunctionArn} failed to activate.`,
                  }),
              ),
            ),
        },
        "45 minutes",
      );

      /**
       * The requested limits can take effect after AWS accepts the scaling
       * change. Compare the limits in effect for the published version.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (GetFunctionScalingConfigResponse)
       */
      const scalingReady = (request: typeof scaling.Type) =>
        lambda
          .getFunctionScalingConfig(
            Struct.pick(request, ["FunctionName", "Qualifier"]),
          )
          .pipe(
            Effect.map(
              ({ AppliedFunctionScalingConfig: applied }) =>
                (request.FunctionScalingConfig?.MinExecutionEnvironments ===
                  undefined ||
                  request.FunctionScalingConfig.MinExecutionEnvironments ===
                    applied?.MinExecutionEnvironments) &&
                (request.FunctionScalingConfig?.MaxExecutionEnvironments ===
                  undefined ||
                  request.FunctionScalingConfig.MaxExecutionEnvironments ===
                    applied?.MaxExecutionEnvironments),
            ),
          );

      const runtimeReady = (request: typeof runtime.Type) =>
        lambda
          .getRuntimeManagementConfig(
            Struct.pick(request, ["FunctionName", "Qualifier"]),
          )
          .pipe(
            Effect.map(
              (seen) =>
                seen.UpdateRuntimeOn === request.UpdateRuntimeOn &&
                (request.RuntimeVersionArn === undefined ||
                  seen.RuntimeVersionArn === request.RuntimeVersionArn),
            ),
          );

      /**
       * The first read confirms the version after the stack saves its ARN. A
       * retry can finish concurrency, runtime management, or scaling without
       * publishing another snapshot.
       *
       * @see ../../../../src/core/resource/resourceLifecycle.ts (create and confirmCreated)
       * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-lambda-version.json (create handler)
       */
      const create = Effect.fn("LambdaVersionPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* model.decodeProps(node, AWSVersionRequestSchema);
        const request = yield* Schema.decodeEffect(publication)(
          Struct.pick(desired, ["FunctionName", "CodeSha256", "Description"]),
        );

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          publish(
            request.FunctionName,
            encodePublication(request),
            lambda.publishVersion(request),
          ).pipe(Effect.flatMap(readVersion)),
          {
            checkpoint: observation,
            definitiveRejection: rejected,
            // GetFunctionConfiguration's PublishedVersionActive waiter waits
            // for the version before a caller can direct traffic to it.
            // See refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (PublishedVersionActive).
            matches: (_, seen) =>
              seen.State === "Active" &&
              (request.CodeSha256 === undefined ||
                request.CodeSha256 === seen.CodeSha256) &&
              (request.Description === undefined ||
                request.Description === (seen.Description ?? "")),
          },
        );

        const location = yield* target(observed.outputs.FunctionArn);
        const capacity = yield* Option.fromUndefinedOr(
          desired.ProvisionedConcurrencyConfig,
        ).pipe(
          Option.map((settings) => concurrency.prepare(location, settings)),
          Effect.transposeOption,
        );
        const runtimeRequest = yield* Option.fromUndefinedOr(
          desired.RuntimePolicy,
        ).pipe(
          Option.map((settings) =>
            Schema.decodeEffect(runtime)(Struct.assign(location, settings)),
          ),
          Effect.transposeOption,
        );
        const scalingRequest = yield* Option.fromUndefinedOr(
          desired.FunctionScalingConfig,
        ).pipe(
          Option.map((FunctionScalingConfig) =>
            Schema.decodeEffect(scaling)({
              ...location,
              FunctionScalingConfig,
            }),
          ),
          Effect.transposeOption,
        );

        yield* Effect.transposeOption(
          Option.map(runtimeRequest, (settings) =>
            runtimeReady(settings).pipe(
              Effect.flatMap((ready) =>
                lambda
                  .putRuntimeManagementConfig(settings)
                  .pipe(Effect.when(Effect.succeed(!ready))),
              ),
            ),
          ),
        );
        yield* Effect.transposeOption(
          Option.map(scalingRequest, (settings) =>
            scalingReady(settings).pipe(
              Effect.flatMap((ready) =>
                lambda
                  .putFunctionScalingConfig(settings)
                  .pipe(Effect.when(Effect.succeed(!ready))),
              ),
            ),
          ),
        );
        yield* Effect.transposeOption(Option.map(capacity, concurrency.set));

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(() =>
            Effect.all([
              Effect.transposeOption(Option.map(runtimeRequest, runtimeReady)),
              Effect.transposeOption(Option.map(scalingRequest, scalingReady)),
              Effect.transposeOption(Option.map(capacity, concurrency.ready)),
            ]).pipe(
              Effect.map(
                Arr.every((ready) => Option.getOrElse(ready, () => true)),
              ),
            ),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("LambdaVersionPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const request = yield* Effect.gen(function* () {
          const { saved, desired, prior } = yield* Effect.all({
            saved: lifecycle.readForUpdate(current),
            desired: model.decodeProps(node, AWSVersionRequestSchema),
            prior: model.decodeProps(current, AWSVersionRequestSchema),
          });
          const requested = desired.FunctionScalingConfig;
          const previous = prior.FunctionScalingConfig;

          // The provider model describes setting limits. The existing Function
          // policy also requires a replacement value for an owned limit.
          // See refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (PutFunctionScalingConfigRequest).
          yield* Effect.fail(
            new LambdaVersionScalingLimitRequired({
              message:
                "Specify a value for each scaling limit the stack previously set on the Lambda version.",
            }),
          ).pipe(
            Effect.when(
              Effect.succeed(
                (previous?.MinExecutionEnvironments !== undefined &&
                  requested?.MinExecutionEnvironments === undefined) ||
                  (previous?.MaxExecutionEnvironments !== undefined &&
                    requested?.MaxExecutionEnvironments === undefined),
              ),
            ),
          );

          const location = yield* target(saved.FunctionArn);
          return yield* Effect.transposeOption(
            Option.map(
              Option.fromUndefinedOr(requested),
              (FunctionScalingConfig) =>
                Schema.decodeEffect(scaling)({
                  ...location,
                  FunctionScalingConfig,
                }),
            ),
          );
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        yield* Effect.transposeOption(
          Option.map(request, (desired) =>
            scalingReady(desired).pipe(
              Effect.flatMap((ready) =>
                lambda
                  .putFunctionScalingConfig(desired)
                  .pipe(Effect.when(Effect.succeed(!ready))),
              ),
            ),
          ),
        );
        const changes = yield* lifecycle.observeUpdate(node, current.outputs);
        return yield* changes.pipe(
          Stream.filterEffect(() =>
            Option.match(request, {
              onNone: () => Effect.succeed(true),
              onSome: scalingReady,
            }),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        target(identity.FunctionArn).pipe(
          Effect.flatMap(lambda.deleteFunction),
          Effect.asVoid,
          Effect.catchIf(missing, () => Effect.void),
        ),
      );

      const execute = Effect.fn("LambdaVersionPolicy.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaVersionPolicy,
    LambdaVersionPolicy.make,
  );
}
