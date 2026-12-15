import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import {
  CapacityProvider,
  CreateCapacityProviderRequest,
  UpdateCapacityProviderRequest,
} from "@nomoss/aws-sdk/lambda/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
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
import { AWSCapacityProviderRequestSchema } from "../../generated/resources/lambda/capacityprovider.js";
import { makeLambdaResourceName } from "./identifiers.js";
import { makeLambdaTags } from "./tags.js";

const createRequest = Schema.toType(CreateCapacityProviderRequest);
const updateRequest = Schema.toType(UpdateCapacityProviderRequest);
const identity = Schema.Struct({
  CapacityProviderName:
    CreateCapacityProviderRequest.fields.CapacityProviderName.pipe(
      Schema.brand("AwsLambdaCapacityProviderName"),
    ),
  Arn: AwsArn,
});
const observation = Schema.toType(
  CapacityProvider.mapFields((fields) =>
    Struct.assign(
      Struct.omit(fields, ["CapacityProviderArn"]),
      identity.fields,
    ),
  ),
);
const read = (CapacityProviderName: string, response: CapacityProvider) =>
  Schema.decodeUnknownEffect(observation)({
    ...response,
    CapacityProviderName,
    Arn: response.CapacityProviderArn,
  });
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class LambdaCapacityProviderFailed extends Data.TaggedError(
  "LambdaCapacityProviderFailed",
)<{ readonly message: string }> {}
class LambdaCapacityProviderSettingRequired extends Data.TaggedError(
  "LambdaCapacityProviderSettingRequired",
)<{ readonly message: string }> {}

const matches = (
  desired: typeof createRequest.Type | typeof updateRequest.Type,
  seen: typeof observation.Type,
) =>
  seen.State === "Active" &&
  (desired.CapacityProviderScalingConfig === undefined ||
    Equal.equals(
      desired.CapacityProviderScalingConfig,
      seen.CapacityProviderScalingConfig,
    )) &&
  (desired.TelemetryConfig === undefined ||
    Equal.equals(desired.TelemetryConfig, seen.TelemetryConfig)) &&
  (desired.PropagateTags === undefined ||
    Equal.equals(
      desired.PropagateTags,
      seen.PropagateTags ?? { Mode: "None" },
    ));

/**
 * Functions can use the provider's compute capacity after Lambda reports it
 * active. Changes to scaling and tag propagation keep the ARN that functions
 * use to select their capacity provider.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-lambda/README.md (Using a Capacity Provider with Lambda Functions)
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (GetCapacityProvider and UpdateCapacityProvider)
 */
export class LambdaCapacityProviderPolicy extends Context.Service<LambdaCapacityProviderPolicy>()(
  "@nomoss/aws-provider/management/lambda/capacityProvider/LambdaCapacityProviderPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const tags = yield* makeLambdaTags;
      const generatedName = yield* makeLambdaResourceName;

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup: ({ CapacityProviderName }) =>
            lambda.getCapacityProvider({ CapacityProviderName }).pipe(
              Effect.flatMap(({ CapacityProvider }) =>
                read(CapacityProviderName, CapacityProvider),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, actual) => saved.Arn === actual.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
          confirmationFailure: ({ State, Arn }) =>
            Option.liftPredicate(State, (state) => state === "Failed").pipe(
              Option.map(
                () =>
                  new LambdaCapacityProviderFailed({
                    message: `Lambda reported a failed capacity provider: ${Arn}.`,
                  }),
              ),
            ),
          projectOutputs: Struct.pick(["CapacityProviderName", "Arn", "State"]),
        },
        "15 minutes",
      );

      const prepare = Effect.fn("LambdaCapacityProviderPolicy.prepare")(
        function* (node: ResourceNode, previous?: ResourceNode) {
          const props = yield* model.decodeProps(
            node,
            AWSCapacityProviderRequestSchema,
          );
          const prior = yield* Effect.transposeOption(
            Option.map(Option.fromUndefinedOr(previous), (saved) =>
              model.decodeProps(saved, AWSCapacityProviderRequestSchema),
            ),
          );
          const old = Option.getOrUndefined(prior);
          const tagging = yield* tags.plan(props.Tags, old?.Tags);
          const propagation = yield* Effect.transposeOption(
            Option.map(
              Option.fromUndefinedOr(props.PropagateTags),
              Effect.fnUntraced(function* (config) {
                const explicit = yield* tags.plan(config.ExplicitTags);

                return Struct.assign(config, {
                  ExplicitTags: explicit.createTags,
                });
              }),
            ),
          );
          const PropagateTags = Option.getOrElse(propagation, () =>
            Option.liftPredicate(
              { Mode: "None" },
              () => old?.PropagateTags !== undefined,
            ).pipe(Option.getOrUndefined),
          );

          yield* Effect.fail(
            new LambdaCapacityProviderSettingRequired({
              message:
                "Supply the new settings for scaling or telemetry when changing a declared Lambda capacity provider configuration.",
            }),
          ).pipe(
            Effect.when(
              Effect.succeed(
                (old?.CapacityProviderScalingConfig !== undefined &&
                  props.CapacityProviderScalingConfig === undefined) ||
                  (old?.TelemetryConfig !== undefined &&
                    props.TelemetryConfig === undefined),
              ),
            ),
          );

          const CapacityProviderName = yield* Option.match(
            Option.fromUndefinedOr(props.CapacityProviderName),
            {
              onNone: () => generatedName(node),
              onSome: Effect.succeed,
            },
          );
          const tagPropagation = Option.fromUndefinedOr(PropagateTags).pipe(
            Option.map((PropagateTags) => ({ PropagateTags })),
            Option.getOrElse(() => ({})),
          );
          const request = yield* Schema.decodeUnknownEffect(createRequest)(
            Struct.assign(
              Struct.omit(props, ["PropagateTags"]),
              Struct.assign(tagPropagation, {
                CapacityProviderName,
                Tags: tagging.createTags,
              }),
            ),
          );

          return { request, tagging };
        },
      );

      const create = Effect.fn("LambdaCapacityProviderPolicy.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const { request, tagging } = yield* prepare(node);
          const { observed, afterConfiguration } = yield* lifecycle.create(
            node,
            lambda
              .createCapacityProvider(request)
              .pipe(
                Effect.flatMap(({ CapacityProvider }) =>
                  read(request.CapacityProviderName, CapacityProvider),
                ),
              ),
            {
              checkpoint: observation,
              matches: (_, seen) => matches(request, seen),
              definitiveRejection: AwsServiceError.hasCode(
                "InvalidParameterValueException",
                "ResourceConflictException",
                "CapacityProviderLimitExceededException",
              ),
            },
          );

          return yield* afterConfiguration.pipe(
            Stream.filterEffect(
              () => tagging.forArn(observed.outputs.Arn).confirm,
            ),
            lifecycle.confirmCreated,
          );
        },
      );

      const update = Effect.fn("LambdaCapacityProviderPolicy.update")(
        function* ({ node, current }: ResourceUpdate) {
          const { request, saved, tagging } = yield* Effect.gen(function* () {
            const { plan, saved } = yield* Effect.all({
              plan: prepare(node, current),
              saved: lifecycle.readForUpdate(current),
            });
            const request = yield* Schema.decodeEffect(updateRequest)(
              Struct.assign(plan.request, {
                CapacityProviderName: saved.CapacityProviderName,
              }),
            );

            return { request, saved, tagging: plan.tagging.forArn(saved.Arn) };
          }).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );

          yield* lambda
            .updateCapacityProvider(request)
            .pipe(Effect.when(Effect.succeed(!matches(request, saved))));
          yield* tagging.apply;

          const changes = yield* lifecycle.observeUpdate(node, current.outputs);
          return yield* changes.pipe(
            Stream.filter(({ outputs }) => matches(request, outputs)),
            Stream.filterEffect(() => tagging.confirm),
            lifecycle.confirmUpdate,
          );
        },
      );

      const destroy = lifecycle.remove(({ identity }) =>
        lambda.deleteCapacityProvider(identity).pipe(
          Effect.asVoid,
          Effect.catchIf(missing, () => Effect.void),
        ),
      );
      const execute = Effect.fn("LambdaCapacityProviderPolicy.execute")(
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
    LambdaCapacityProviderPolicy,
    LambdaCapacityProviderPolicy.make,
  );
}
