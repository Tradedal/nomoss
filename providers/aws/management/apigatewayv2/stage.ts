import { makeApiGatewayV2Client } from "@nomoss/aws/apigatewayv2";
import {
  CreateStageRequest,
  GetStageResponseContent,
  UpdateStageRequest,
} from "@nomoss/aws/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws/model";
import { Context, Effect, Layer, Option, Schema, Stream, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSStageRequestSchema } from "../../generated/resources/apigatewayv2/stage.js";

const identity = Schema.Struct({
  ApiId: Schema.NonEmptyString,
  StageName: Schema.NonEmptyString,
});
const observation = identity.mapFields(
  Struct.assign({ Stage: GetStageResponseContent }),
);
const absent = AwsServiceError.hasCode("NotFoundException");

export class GatewayStagePolicy extends Context.Service<GatewayStagePolicy>()(
  "@nomoss/aws/management/apigatewayv2/stage/GatewayStagePolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const decode = Schema.decodeUnknownEffect(observation);

      const lookup = (key: typeof identity.Type) =>
        gateway.getStage(key).pipe(
          Effect.flatMap((Stage) => decode({ ...key, Stage })),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        { identity, lookup, projectOutputs: Struct.omit(["Stage"]) },
        "3 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSStageRequestSchema).pipe(
          Effect.map(({ AccessLogSettings, ...props }) => {
            const fields = Struct.renameKeys(props, {
              AutoDeploy: "autoDeploy",
              ClientCertificateId: "clientCertificateId",
              DefaultRouteSettings: "defaultRouteSettings",
              DeploymentId: "deploymentId",
              Description: "description",
              RouteSettings: "routeSettings",
              StageName: "stageName",
              StageVariables: "stageVariables",
              Tags: "tags",
            });

            return Option.match(Option.fromUndefinedOr(AccessLogSettings), {
              onNone: () => fields,
              onSome: (settings) => ({
                ...fields,
                accessLogSettings: Struct.renameKeys(settings, {
                  DestinationArn: "destinationArn",
                  Format: "format",
                }),
              }),
            });
          }),
          Effect.flatMap(Schema.decodeUnknownEffect(CreateStageRequest)),
        );

      const matches = (
        desired: CreateStageRequest,
        { Stage }: typeof observation.Type,
      ) => {
        const autoDeploy = desired.autoDeploy ?? false;
        const deploymentReady =
          (!autoDeploy && desired.deploymentId === undefined) ||
          (Stage.deploymentId !== undefined &&
            (desired.deploymentId === undefined ||
              Stage.deploymentId === desired.deploymentId));

        return (Stage.autoDeploy ?? false) === autoDeploy && deploymentReady;
      };

      const create = Effect.fn("GatewayStage.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const key = { ApiId: desired.ApiId, StageName: desired.stageName };
        const { observed } = yield* lifecycle.create(
          node,
          gateway
            .createStage(desired)
            .pipe(Effect.flatMap((Stage) => decode({ ...key, Stage }))),
          {
            checkpoint: observation,
            matches: (_, actual) => matches(desired, actual),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("GatewayStage.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node);
        const key = yield* lifecycle.readForUpdate(current);
        const request = yield* Schema.decodeUnknownEffect(UpdateStageRequest)({
          ...desired,
          ...key,
        });

        yield* gateway.updateStage(request);

        const observations = yield* lifecycle.observeUpdate(node, key);

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => matches(desired, outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: lifecycle.remove(({ identity }) =>
              gateway
                .deleteStage(identity)
                .pipe(Effect.catchIf(absent, () => Effect.void)),
            ),
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayStagePolicy,
    GatewayStagePolicy.make,
  );
}
