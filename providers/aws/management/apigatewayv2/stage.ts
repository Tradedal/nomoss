import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  AccessLogSettings,
  CreateStageRequest,
  GetStageResponseContent,
  RouteSettings,
  UpdateStageRequest,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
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
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { resourceRequest } from "../resourceRequest.js";
import { GatewayTags } from "./tags.js";

const identity = Schema.Struct({
  ApiId: Schema.NonEmptyString.pipe(Schema.brand("AwsApiGatewayV2ApiId")),
  StageName: Schema.NonEmptyString.pipe(
    Schema.brand("AwsApiGatewayV2StageName"),
  ),
});
// An interrupted CreateStage saves only the API ID and stage name.
// GetStage supplies the configuration when the stack resumes confirmation.
// See src/core/resource/resourceLifecycle.ts (create).
// See refs/effect/packages/effect/src/Schema.ts (optionalKey).
const observation = identity.mapFields(
  Struct.assign({ Stage: Schema.optionalKey(GetStageResponseContent) }),
);
const absent = AwsServiceError.hasCode("NotFoundException");
const defined = Record.filter(Predicate.isNotUndefined);
const stageSettings = resourceRequest(RouteSettings);
const request = resourceRequest(
  CreateStageRequest.pipe(
    Schema.fieldsAssign({
      accessLogSettings: Schema.optionalKey(resourceRequest(AccessLogSettings)),
      defaultRouteSettings: Schema.optionalKey(stageSettings),
      routeSettings: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([stageSettings, RouteSettings]),
        ),
      ),
    }),
  ),
);
const decodeRequest = Schema.decodeUnknownEffect(request, {
  onExcessProperty: "error",
});
const prepare = (node: ResourceNode) => decodeRequest(node.props);

const matchingSettings = <Settings extends object>(
  wanted: Settings,
  seen: Partial<Settings>,
) => Struct.keys(wanted).every((key) => Equal.equals(wanted[key], seen[key]));

const matches = (
  desired: CreateStageRequest,
  { Stage }: typeof observation.Type,
) =>
  Option.fromUndefinedOr(Stage).pipe(
    Option.exists((seen) => {
      const autoDeploy = desired.autoDeploy ?? false;
      const deployment = seen.deploymentId;
      const ready =
        (!autoDeploy && desired.deploymentId === undefined) ||
        (deployment !== undefined &&
          (desired.deploymentId === undefined ||
            deployment === desired.deploymentId));

      return (
        ready &&
        (seen.autoDeploy ?? false) === autoDeploy &&
        (desired.description === undefined ||
          (seen.description ?? "") === desired.description) &&
        (desired.clientCertificateId === undefined ||
          seen.clientCertificateId === desired.clientCertificateId) &&
        (desired.stageVariables === undefined ||
          Equal.equals(seen.stageVariables ?? {}, desired.stageVariables)) &&
        matchingSettings(
          desired.accessLogSettings ?? {},
          seen.accessLogSettings ?? {},
        ) &&
        matchingSettings(
          desired.defaultRouteSettings ?? {},
          seen.defaultRouteSettings ?? {},
        ) &&
        Record.every(desired.routeSettings ?? {}, (settings, key) =>
          matchingSettings(settings, seen.routeSettings?.[key] ?? {}),
        )
      );
    }),
  );

class GatewayStageSettingRequired extends Data.TaggedError(
  "GatewayStageSettingRequired",
)<{
  readonly message: string;
}> {}

/**
 * A stage keeps its name when a stack changes its settings. API Gateway
 * deletes access logging and per-route settings through separate operations,
 * and confirms tag ownership through the stage's ARN.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (UpdateStage, DeleteAccessLogSettings and DeleteRouteSettings)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */

export class GatewayStagePolicy extends Context.Service<GatewayStagePolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/stage/GatewayStagePolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const tags = yield* GatewayTags;
      const decode = Schema.decodeUnknownEffect(observation);

      const lookup = (key: typeof identity.Type) =>
        gateway.getStage(key).pipe(
          Effect.flatMap((Stage) => decode({ ...key, Stage })),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["Stage"]),
          ownership: {
            matches: (key, seen) => key.StageName === seen.Stage?.stageName,
            onMismatch: ({ StageName }) =>
              new ResourceIdentityMismatch({
                property: "StageName",
                expected: StageName,
                actual: null,
              }),
          },
        },
        "3 minutes",
      );

      const create = Effect.fn("GatewayStage.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const tagging = yield* tags.plan(desired.tags);
        const key = { ApiId: desired.ApiId, StageName: desired.stageName };
        const { observed } = yield* lifecycle.create(
          node,
          gateway
            .createStage(desired)
            .pipe(Effect.flatMap((Stage) => decode({ ...key, Stage }))),
          {
            checkpoint: observation,
            matches: (_, actual) =>
              matches(desired, actual) && tagging.matches(actual.Stage?.tags),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("GatewayStage.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const {
          ApiId,
          StageName,
          Stage: observed,
        } = yield* lifecycle.readForUpdate(current);
        const key = { ApiId, StageName };

        const retainedSettings = [
          "clientCertificateId",
          "defaultRouteSettings",
          "deploymentId",
        ] as const;
        const withdrawn = retainedSettings.filter(
          (field) =>
            previous[field] !== undefined &&
            desired[field] === undefined &&
            (field !== "deploymentId" || desired.autoDeploy !== true),
        );
        yield* new ResourceUpdateRejected({
          cause: new GatewayStageSettingRequired({
            message: `Supply updated values for the stage settings AWS keeps on omission: ${withdrawn.join(", ")}.`,
          }),
        }).pipe(Effect.when(Effect.succeed(withdrawn.length > 0)));

        const description = Option.orElse(
          Option.fromUndefinedOr(desired.description),
          () =>
            Option.map(Option.fromUndefinedOr(previous.description), () => ""),
        );
        const stageVariables = Option.orElse(
          Option.fromUndefinedOr(desired.stageVariables),
          () =>
            Option.map(
              Option.fromUndefinedOr(previous.stageVariables),
              () => ({}),
            ),
        );
        const settings = Struct.assign(desired, {
          autoDeploy: desired.autoDeploy ?? false,
          description: Option.getOrUndefined(description),
          stageVariables: Option.getOrUndefined(stageVariables),
        });
        const patch = yield* Schema.decodeEffect(UpdateStageRequest)(
          Struct.assign(defined(settings), key),
        ).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const removedLogging =
          previous.accessLogSettings !== undefined &&
          desired.accessLogSettings === undefined;
        const removedRoutes = Record.keys(previous.routeSettings ?? {}).filter(
          (route) => !Record.has(desired.routeSettings ?? {}, route),
        );

        yield* gateway
          .updateStage(patch)
          .pipe(
            Effect.when(
              Effect.succeed(!matches(settings, { ...key, Stage: observed })),
            ),
          );
        yield* gateway.deleteAccessLogSettings(key).pipe(
          Effect.catchIf(absent, () => Effect.void),
          Effect.when(Effect.succeed(removedLogging)),
        );
        yield* Effect.forEach(
          removedRoutes,
          (RouteKey) =>
            gateway
              .deleteRouteSettings(Struct.assign(key, { RouteKey }))
              .pipe(Effect.catchIf(absent, () => Effect.void)),
          { discard: true },
        );
        const { confirm } = yield* tags.reconcileRegional(
          `/apis/${ApiId}/stages/${StageName}`,
          desired.tags,
          previous.tags,
        );
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(
            ({ outputs }) =>
              matches(settings, outputs) &&
              (!removedLogging ||
                outputs.Stage?.accessLogSettings === undefined) &&
              removedRoutes.every(
                (route) =>
                  !Record.has(outputs.Stage?.routeSettings ?? {}, route),
              ),
          ),
          Stream.filterEffect(confirm),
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
  ).pipe(Layer.provide(GatewayTags.layer));
}
