import { makeLambdaWebClient } from "@nomoss/aws-sdk/lambda-web";
import {
  GetWebFunctionEndpointResponseContent,
  UpdateWebFunctionEndpointRequest,
} from "@nomoss/aws-sdk/lambda-web/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  HashMap,
  Layer,
  Option,
  Predicate,
  Record,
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
import {
  AWSWebFunctionEndpointOutputsSchema,
  AWSWebFunctionEndpointRequestSchema,
} from "../../generated/resources/lambda/webfunctionendpoint.js";
import { resourceResponse } from "../resourceRequest.js";
import { webFunctionRequests } from "./webFunctionRequests.js";

const identity = Schema.Struct({ FunctionArn: AwsArn, EndpointArn: AwsArn });
const observation = AWSWebFunctionEndpointOutputsSchema.mapFields((fields) =>
  Struct.assign(
    fields,
    Struct.assign(identity.fields, {
      Settings: Schema.optionalKey(
        Schema.toType(GetWebFunctionEndpointResponseContent),
      ),
    }),
  ),
);
const decode = resourceResponse(
  GetWebFunctionEndpointResponseContent,
  observation,
);
const updateRequest = Schema.toType(UpdateWebFunctionEndpointRequest);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class LambdaWebFunctionRouteFailed extends Data.TaggedError(
  "LambdaWebFunctionRouteFailed",
)<{ readonly message: string }> {}
class LambdaWebFunctionRevisionWeightsRequired extends Data.TaggedError(
  "LambdaWebFunctionRevisionWeightsRequired",
)<{ readonly message: string }> {}

const weights = (
  values: NonNullable<typeof updateRequest.Type.revisionWeights>,
) =>
  HashMap.fromIterable(
    values.map(({ revisionId, weight }) => [revisionId, weight] as const),
  );

const matches = (
  request: typeof updateRequest.Type,
  seen: typeof observation.Type,
) =>
  seen.State === "ACTIVE" &&
  seen.UpdateStatus !== "IN_PROGRESS" &&
  seen.UpdateStatus !== "FAILED" &&
  (request.authType === undefined ||
    request.authType === seen.Settings?.authType) &&
  (request.description === undefined ||
    request.description === (seen.Settings?.description ?? "")) &&
  (request.autoDeploymentMode === undefined ||
    request.autoDeploymentMode === seen.Settings?.autoDeploymentMode) &&
  (request.revisionWeights === undefined ||
    Equal.equals(
      weights(request.revisionWeights),
      weights(seen.Settings?.revisionWeights ?? []),
    )) &&
  (request.scalingConfig === undefined ||
    Equal.equals(request.scalingConfig, seen.Settings?.scalingConfig ?? {})) &&
  (request.throttleConfig === undefined ||
    Equal.equals(request.throttleConfig, seen.Settings?.throttleConfig ?? {}));

/**
 * A traffic route has its own ARN and domain. Lambda can change the revision
 * weights and authorization rules without assigning a new domain.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-web/service/2025-03-07/lambda-web-2025-03-07.json (CreateWebFunctionEndpoint and UpdateWebFunctionEndpoint)
 */
export class LambdaWebFunctionEndpointPolicy extends Context.Service<LambdaWebFunctionEndpointPolicy>()(
  "@nomoss/aws-provider/management/lambda/webFunctionEndpoint/LambdaWebFunctionEndpointPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaWebClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ FunctionArn, EndpointArn }) =>
            lambda
              .getWebFunctionEndpoint({
                functionName: FunctionArn,
                endpointName: EndpointArn,
              })
              .pipe(
                Effect.flatMap((reply) => decode(reply, { Settings: reply })),
                Effect.asSome,
                Effect.catchIf(missing, () => Effect.succeedNone),
              ),
          ownership: {
            matches: (saved, seen) =>
              saved.FunctionArn === seen.FunctionArn &&
              saved.EndpointArn === seen.EndpointArn,
            onMismatch: ({ EndpointArn }) =>
              new ResourceIdentityMismatch({
                property: "EndpointArn",
                expected: EndpointArn,
                actual: null,
              }),
          },
          confirmationFailure: (seen) =>
            Option.liftPredicate(
              seen,
              ({ State, UpdateStatus }) =>
                State === "FAILED" || UpdateStatus === "FAILED",
            ).pipe(
              Option.map(
                ({ StateReason, UpdateStatusReason, EndpointArn }) =>
                  new LambdaWebFunctionRouteFailed({
                    message:
                      UpdateStatusReason ??
                      StateReason ??
                      `Lambda did not activate the route at ${EndpointArn}.`,
                  }),
              ),
            ),
          projectOutputs: Struct.omit(["Settings"]),
        },
        "20 minutes",
      );

      const create = Effect.fn("LambdaWebFunctionEndpointPolicy.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const props = yield* model.decodeProps(
            node,
            AWSWebFunctionEndpointRequestSchema,
          );
          const request = yield* Schema.decodeEffect(
            webFunctionRequests.endpoint,
          )(props);
          const { observed } = yield* lifecycle.create(
            node,
            lambda
              .createWebFunctionEndpoint(request)
              .pipe(
                Effect.flatMap((reply) => decode(reply, { Settings: reply })),
              ),
            {
              checkpoint: observation,
              matches: (_, seen) => matches(request, seen),
              definitiveRejection: AwsServiceError.hasCode(
                "ValidationException",
                "ConflictException",
                "ResourceNotFoundException",
              ),
            },
          );

          return lifecycle.created(observed);
        },
      );

      /**
       * Lambda preserves omitted scaling and throttling settings. An empty
       * object clears the corresponding limit when the stack withdraws it.
       *
       * @see ../../../../refs/aws-api-models/models/lambda-web/service/2025-03-07/lambda-web-2025-03-07.json (UpdateWebFunctionEndpointRequest.scalingConfig and throttleConfig)
       */
      const update = Effect.fn("LambdaWebFunctionEndpointPolicy.update")(
        function* ({ node, current }: ResourceUpdate) {
          const { request, saved } = yield* Effect.gen(function* () {
            const { props, prior, saved } = yield* Effect.all({
              props: model.decodeProps(
                node,
                AWSWebFunctionEndpointRequestSchema,
              ),
              prior: model.decodeProps(
                current,
                AWSWebFunctionEndpointRequestSchema,
              ),
              saved: lifecycle.readForUpdate(current),
            });
            const desired = yield* Schema.decodeEffect(
              webFunctionRequests.endpoint,
            )(props);
            const previous = yield* Schema.decodeEffect(
              webFunctionRequests.endpoint,
            )(prior);
            yield* Effect.fail(
              new LambdaWebFunctionRevisionWeightsRequired({
                message:
                  "Supply new revision weights for the web function route.",
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(
                  previous.revisionWeights !== undefined &&
                    desired.revisionWeights === undefined &&
                    desired.autoDeploymentMode !== "LatestRevision",
                ),
              ),
            );
            const request = yield* Schema.decodeUnknownEffect(updateRequest)(
              Record.filter(
                {
                  functionName: saved.FunctionArn,
                  endpointName: saved.EndpointArn,
                  authType: desired.authType,
                  revisionWeights: desired.revisionWeights,
                  description:
                    desired.description ??
                    Option.map(
                      Option.fromUndefinedOr(previous.description),
                      () => "",
                    ).pipe(Option.getOrUndefined),
                  autoDeploymentMode:
                    desired.autoDeploymentMode ??
                    Option.map(
                      Option.fromUndefinedOr(previous.autoDeploymentMode),
                      () => "Disabled",
                    ).pipe(Option.getOrUndefined),
                  scalingConfig:
                    desired.scalingConfig ??
                    Option.map(
                      Option.fromUndefinedOr(previous.scalingConfig),
                      () => ({}),
                    ).pipe(Option.getOrUndefined),
                  throttleConfig:
                    desired.throttleConfig ??
                    Option.map(
                      Option.fromUndefinedOr(previous.throttleConfig),
                      () => ({}),
                    ).pipe(Option.getOrUndefined),
                },
                Predicate.isNotUndefined,
              ),
            );

            return { request, saved };
          }).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );

          yield* lambda
            .updateWebFunctionEndpoint(request)
            .pipe(Effect.when(Effect.succeed(!matches(request, saved))));
          const changes = yield* lifecycle.observeUpdate(node, current.outputs);

          return yield* changes.pipe(
            Stream.filter(({ outputs }) => matches(request, outputs)),
            lifecycle.confirmUpdate,
          );
        },
      );

      const destroy = lifecycle.remove(({ identity }) =>
        lambda
          .deleteWebFunctionEndpoint({
            functionName: identity.FunctionArn,
            endpointName: identity.EndpointArn,
          })
          .pipe(
            Effect.asVoid,
            Effect.catchIf(missing, () => Effect.void),
          ),
      );
      const execute = Effect.fn("LambdaWebFunctionEndpointPolicy.execute")(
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
    LambdaWebFunctionEndpointPolicy,
    LambdaWebFunctionEndpointPolicy.make,
  );
}
