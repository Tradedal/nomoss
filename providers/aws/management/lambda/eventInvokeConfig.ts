import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { PutFunctionEventInvokeConfigRequest } from "@nomoss/aws-sdk/lambda/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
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
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSEventInvokeConfigRequestSchema } from "../../generated/resources/lambda/eventinvokeconfig.js";

const requestSchema = Schema.toType(PutFunctionEventInvokeConfigRequest);
const identity = Schema.Struct({
  FunctionName: AwsArn,
  Qualifier: AWSEventInvokeConfigRequestSchema.fields.Qualifier.pipe(
    Schema.brand("AwsLambdaInvocationQualifier"),
  ),
});
const settingsFields = Struct.pick(PutFunctionEventInvokeConfigRequest.fields, [
  "DestinationConfig",
  "MaximumEventAgeInSeconds",
  "MaximumRetryAttempts",
]);
const settings = Schema.toType(Schema.Struct(settingsFields));
const observation = Schema.toType(
  Schema.Struct(Struct.assign(identity.fields, settingsFields)),
);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const decodeRequest = Schema.decodeUnknownEffect(requestSchema);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const nonEmptyDestination = (arn: string | undefined) =>
  Option.fromUndefinedOr(arn).pipe(
    Option.filter(Str.isNonEmpty),
    Option.getOrUndefined,
  );

class LambdaEventInvokeConfigExists extends Data.TaggedError(
  "LambdaEventInvokeConfigExists",
)<{
  readonly functionArn: AwsArn;
  readonly qualifier: string;
}> {}

class LambdaEventInvokeConfigCreateRejected extends Data.TaggedError(
  "LambdaEventInvokeConfigCreateRejected",
)<{
  readonly cause: unknown;
}> {}

/**
 * Lambda defaults to two retries and six hours of event age. Its reads can
 * return empty destination objects after a write removes the destinations.
 * Compare the effective settings so either representation confirms removal.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (PutFunctionEventInvokeConfig)
 */
const effectiveSettings = ({
  DestinationConfig,
  MaximumEventAgeInSeconds,
  MaximumRetryAttempts,
}: typeof settings.Type) => ({
  onFailure: nonEmptyDestination(DestinationConfig?.OnFailure?.Destination),
  onSuccess: nonEmptyDestination(DestinationConfig?.OnSuccess?.Destination),
  maximumEventAge: Option.getOrElse(
    Option.fromUndefinedOr(MaximumEventAgeInSeconds),
    () => 21600,
  ),
  maximumRetries: Option.getOrElse(
    Option.fromUndefinedOr(MaximumRetryAttempts),
    () => 2,
  ),
});

export class LambdaEventInvokeConfigPolicy extends Context.Service<LambdaEventInvokeConfigPolicy>()(
  "@nomoss/aws-provider/management/lambda/eventInvokeConfig/LambdaEventInvokeConfigPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const environment = yield* AwsEnvironment;

      const resolve = yield* Effect.cached(environment.resolve());

      const qualifiedArn = ({
        FunctionName,
        Qualifier,
      }: typeof identity.Type) => `${FunctionName}:${Qualifier}`;

      const decodeResponse = Effect.fn(
        "LambdaEventInvokeConfigPolicy.decodeResponse",
      )(function* (
        target: typeof identity.Type,
        response: typeof settings.Type & { readonly FunctionArn?: string },
      ) {
        const expected = qualifiedArn(target);
        yield* Effect.fail(
          new ResourceIdentityMismatch({
            property: "FunctionArn",
            expected,
            actual: Option.getOrNull(
              Option.fromUndefinedOr(response.FunctionArn),
            ),
          }),
        ).pipe(Effect.when(Effect.succeed(response.FunctionArn !== expected)));

        return yield* decodeObservation(Struct.assign(response, target));
      });

      const lookup = (target: typeof identity.Type) =>
        lambda.getFunctionEventInvokeConfig(target).pipe(
          Effect.flatMap((response) => decodeResponse(target, response)),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["FunctionName", "Qualifier"]),
        },
        "2 minutes",
      );

      const prepareCreate = Effect.fn(
        "LambdaEventInvokeConfigPolicy.prepareCreate",
      )(function* (props: typeof AWSEventInvokeConfigRequestSchema.Type) {
        const { FunctionArn, FunctionName } =
          yield* lambda.getFunctionConfiguration({
            FunctionName: props.FunctionName,
            Qualifier: props.Qualifier,
          });
        const Name = yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
          FunctionName,
        );
        const aws = yield* resolve;
        const arn = yield* environment.formatArn(aws, {
          service: "lambda",
          resource: `function:${Name}`,
        });
        const target = yield* Schema.decodeEffect(identity)({
          FunctionName: arn,
          Qualifier: props.Qualifier,
        });

        yield* Effect.fail(
          new ResourceIdentityMismatch({
            property: "FunctionArn",
            expected: qualifiedArn(target),
            actual: Option.getOrNull(Option.fromUndefinedOr(FunctionArn)),
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              FunctionArn !== arn && FunctionArn !== qualifiedArn(target),
            ),
          ),
        );

        const request = yield* decodeRequest(Struct.assign(props, target));
        return { target, request };
      });

      const create = Effect.fn("LambdaEventInvokeConfigPolicy.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const props = yield* model.decodeProps(
            node,
            AWSEventInvokeConfigRequestSchema,
          );

          // PutFunctionEventInvokeConfig overwrites an existing configuration. Check the
          // qualified function first so create refuses a configuration owned elsewhere.
          // See refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (PutFunctionEventInvokeConfig).
          const { observed } = yield* lifecycle.create(
            node,
            prepareCreate(props).pipe(
              Effect.tap(({ target }) =>
                lookup(target).pipe(
                  Effect.flatMap((found) =>
                    Effect.fail(
                      new LambdaEventInvokeConfigExists({
                        functionArn: target.FunctionName,
                        qualifier: target.Qualifier,
                      }),
                    ).pipe(Effect.when(Effect.succeed(Option.isSome(found)))),
                  ),
                ),
              ),
              Effect.mapError(
                (cause) => new LambdaEventInvokeConfigCreateRejected({ cause }),
              ),
              Effect.flatMap(({ target, request }) =>
                lambda
                  .putFunctionEventInvokeConfig(request)
                  .pipe(
                    Effect.flatMap((response) =>
                      decodeResponse(target, response),
                    ),
                  ),
              ),
            ),
            {
              checkpoint: observation,
              definitiveRejection: (failure) =>
                failure instanceof LambdaEventInvokeConfigCreateRejected,
              matches: (_, current) =>
                Equal.equals(
                  effectiveSettings(props),
                  effectiveSettings(current),
                ),
            },
          );
          return lifecycle.created(observed);
        },
      );

      const update = Effect.fn("LambdaEventInvokeConfigPolicy.update")(
        function* ({ node, current }: ResourceUpdate) {
          const { target, request } = yield* Effect.gen(function* () {
            const saved = yield* lifecycle.readForUpdate(current);
            const target = Struct.pick(saved, ["FunctionName", "Qualifier"]);

            const props = yield* model.decodeProps(
              node,
              AWSEventInvokeConfigRequestSchema,
            );
            const request = yield* decodeRequest(Struct.assign(props, target));

            return { target, request };
          }).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );

          yield* lambda
            .putFunctionEventInvokeConfig(request)
            .pipe(
              Effect.flatMap((response) => decodeResponse(target, response)),
            );

          const observations = yield* lifecycle.observeUpdate(
            node,
            current.outputs,
          );

          return yield* observations.pipe(
            Stream.filter(({ outputs }) =>
              Equal.equals(
                effectiveSettings(request),
                effectiveSettings(outputs),
              ),
            ),
            lifecycle.confirmUpdate,
          );
        },
      );

      const read = lifecycle.observe;
      const destroy = lifecycle.remove(({ identity }) =>
        lambda
          .deleteFunctionEventInvokeConfig(identity)
          .pipe(Effect.catchIf(missing, () => Effect.void)),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaEventInvokeConfigPolicy,
    LambdaEventInvokeConfigPolicy.make,
  );
}
