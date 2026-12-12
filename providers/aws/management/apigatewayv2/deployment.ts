import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  CreateDeploymentRequest,
  GetDeploymentResponseContent,
  UpdateDeploymentRequest,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Data, Effect, Layer, Option, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSDeploymentOutputsSchema } from "../../generated/resources/apigatewayv2/deployment.js";
import { resourceRequest, resourceResponse } from "../resourceRequest.js";

const missing = AwsServiceError.hasCode("NotFoundException");
const identity = Schema.Struct({
  ApiId: AWSDeploymentOutputsSchema.fields.ApiId.pipe(
    Schema.brand("AwsApiGatewayV2ApiId"),
  ),
  DeploymentId: AWSDeploymentOutputsSchema.fields.DeploymentId.pipe(
    Schema.requiredKey,
    Schema.brand("AwsApiGatewayV2DeploymentId"),
  ),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    DeploymentStatus: GetDeploymentResponseContent.fields.deploymentStatus,
    DeploymentStatusMessage:
      GetDeploymentResponseContent.fields.deploymentStatusMessage,
    Description: GetDeploymentResponseContent.fields.description,
    AssociatedStageDeploymentId: Schema.optionalKey(
      identity.fields.DeploymentId,
    ),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const decodeDeployment = resourceResponse(
  GetDeploymentResponseContent,
  observation,
);
const observe = (ApiId: string) => (deployment: GetDeploymentResponseContent) =>
  decodeDeployment(deployment, { ApiId });
const request = resourceRequest(CreateDeploymentRequest);
const prepare = Schema.decodeUnknownEffect(request);

class GatewayDeploymentFailed extends Data.TaggedError(
  "GatewayDeploymentFailed",
)<{
  readonly message: string;
}> {}

class GatewayDeploymentStageRequired extends Data.TaggedError(
  "GatewayDeploymentStageRequired",
)<{
  readonly message: string;
}> {}

/**
 * A dependent stage can use a deployment once AWS reports DEPLOYED.
 * When a declaration names an existing stage, the stack checks its
 * selected deployment because GetDeployment omits the stage name.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (CreateDeployment, UpdateStage and GetDeployment)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export class GatewayDeploymentPolicy extends Context.Service<GatewayDeploymentPolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/deployment/GatewayDeploymentPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const stageDeployment = (ApiId: string, StageName: string) =>
        gateway.getStage({ ApiId, StageName }).pipe(
          Effect.map(({ deploymentId }) =>
            Option.fromUndefinedOr(deploymentId),
          ),
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const attach = Effect.fn("GatewayDeployment.attach")(function* (
        ApiId: string,
        DeploymentId: string,
        StageName: string,
      ) {
        const current = yield* stageDeployment(ApiId, StageName);
        yield* gateway
          .updateStage({ ApiId, StageName, deploymentId: DeploymentId })
          .pipe(
            Effect.when(
              Effect.succeed(!Option.contains(current, DeploymentId)),
            ),
          );
      });

      // GetDeployment omits the stage selected at creation. Read the stage
      // independently so an absent stage cannot hide a saved deployment.
      // See refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetDeployment and GetStage).
      const stageAssociation = Effect.fn("GatewayDeployment.stageAssociation")(
        (node: ResourceNode, ApiId: string) =>
          prepare(node.props).pipe(
            Effect.flatMap(({ stageName }) =>
              Option.fromUndefinedOr(stageName).pipe(
                Option.map((name) => stageDeployment(ApiId, name)),
                Effect.transposeOption,
              ),
            ),
            Effect.map(Option.flatten),
          ),
      );
      const ensureStageReleased = Effect.fn(
        "GatewayDeployment.ensureStageReleased",
      )(function* (current: ResourceNode) {
        const { ApiId, DeploymentId } = yield* Schema.decodeUnknownEffect(
          identity,
        )(current.outputs);
        const attached = yield* stageAssociation(current, ApiId);

        yield* new GatewayDeploymentStageRequired({
          message:
            "Move the stage to another deployment before removing its association from this declaration.",
        }).pipe(
          Effect.when(Effect.succeed(Option.contains(attached, DeploymentId))),
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved, node) =>
            gateway.getDeployment(saved).pipe(
              Effect.flatMap(observe(saved.ApiId)),
              Effect.flatMap((deployment) =>
                stageAssociation(node, saved.ApiId).pipe(
                  Effect.flatMap(
                    Option.match({
                      onNone: () => Effect.succeed(deployment),
                      onSome: (AssociatedStageDeploymentId) =>
                        decode(
                          Struct.assign(deployment, {
                            AssociatedStageDeploymentId,
                          }),
                        ),
                    }),
                  ),
                ),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.pick(seen, Struct.keys(identity.fields)),
          ownership: {
            matches: (saved, seen) => saved.DeploymentId === seen.DeploymentId,
            onMismatch: ({ DeploymentId }) =>
              new ResourceIdentityMismatch({
                property: "DeploymentId",
                expected: DeploymentId,
                actual: null,
              }),
          },
          confirmationFailure: ({
            DeploymentId,
            DeploymentStatus,
            DeploymentStatusMessage,
          }) =>
            Option.liftPredicate(
              DeploymentStatus,
              (status) => status === "FAILED",
            ).pipe(
              Option.map(
                () =>
                  new GatewayDeploymentFailed({
                    message: `Deployment ${DeploymentId} failed: ${DeploymentStatusMessage ?? "AWS supplied no details"}`,
                  }),
              ),
            ),
        },
        "3 minutes",
      );

      return lifecycle.direct({
        checkpoint: observation,
        prepare: (node, update) =>
          Effect.gen(function* () {
            const desired = yield* prepare(node.props);
            yield* update.pipe(
              Option.map(({ current }) => ensureStageReleased(current)),
              Effect.transposeOption,
              Effect.when(Effect.succeed(desired.stageName === undefined)),
            );

            return desired;
          }),
        create: (desired) =>
          gateway
            .createDeployment(desired)
            .pipe(Effect.flatMap(observe(desired.ApiId))),
        update: (desired, { ApiId, DeploymentId }) =>
          Schema.decodeEffect(UpdateDeploymentRequest)({
            ApiId,
            DeploymentId,
            description: desired.description ?? "",
          }).pipe(
            Effect.flatMap(gateway.updateDeployment),
            Effect.andThen(
              Option.fromUndefinedOr(desired.stageName).pipe(
                Option.map((StageName) =>
                  attach(ApiId, DeploymentId, StageName),
                ),
                Effect.transposeOption,
              ),
            ),
          ),
        matches: ({ description, stageName }, seen) =>
          seen.DeploymentStatus === "DEPLOYED" &&
          (seen.Description ?? "") === (description ?? "") &&
          (stageName === undefined ||
            seen.AssociatedStageDeploymentId === seen.DeploymentId),
        destroy: (saved) =>
          gateway
            .deleteDeployment(saved)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayDeploymentPolicy,
    GatewayDeploymentPolicy.make,
  );
}
