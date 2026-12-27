import { makeSchedulerClient } from "@nomoss/aws-sdk/scheduler";
import * as Api from "@nomoss/aws-sdk/scheduler/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  DateTime,
  Effect,
  Layer,
  Schema,
  SchemaTransformation,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSScheduleRequestSchema } from "../../generated/resources/scheduler/schedule.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { containsSettings, resourceRequest } from "../resourceRequest.js";

const identity = Schema.Struct({
  Name: Api.GetScheduleInput.fields.Name,
  Arn: AwsArn,
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    schedule: Schema.optionalKey(Schema.toType(Api.GetScheduleResponseContent)),
  }),
);

const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

/**
 * A declaration uses UTC date strings. Scheduler sends both limits as
 * seconds since the Unix epoch and returns the same units on a read.
 *
 * @see ../../../../refs/aws-api-models/models/scheduler/service/2021-06-30/scheduler-2021-06-30.json (CreateScheduleInput.StartDate and EndDate)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (DateTimeUtcFromString and decodeTo)
 */
const date = Schema.DateTimeUtcFromString.pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (instant) => DateTime.toEpochMillis(instant) / 1_000,
      encode: DateTime.fromEpochSeconds,
    }),
  ),
);

/**
 * Four nested ECS structures use lower-case initials in the SDK. The
 * declaration uses capitalized keys, including AwsvpcConfiguration.
 *
 * @see ../../../../refs/aws-api-models/models/scheduler/service/2021-06-30/scheduler-2021-06-30.json (NetworkConfiguration, CapacityProviderStrategyItem, PlacementConstraint and PlacementStrategy)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fieldsAssign and encodeKeys)
 */
const ecs = Api.EcsParameters.pipe(
  Schema.fieldsAssign({
    NetworkConfiguration: Schema.optionalKey(
      resourceRequest(Api.NetworkConfiguration),
    ),
    CapacityProviderStrategy: Schema.optionalKey(
      Schema.Array(resourceRequest(Api.CapacityProviderStrategyItem)),
    ),
    PlacementConstraints: Schema.optionalKey(
      Schema.Array(resourceRequest(Api.PlacementConstraint)),
    ),
    PlacementStrategy: Schema.optionalKey(
      Schema.Array(resourceRequest(Api.PlacementStrategy)),
    ),
  }),
);

const scheduleRequest = Api.CreateScheduleInput.pipe(
  Schema.fieldsAssign({
    StartDate: Schema.optionalKey(date),
    EndDate: Schema.optionalKey(date),
    Target: Api.Target.pipe(
      Schema.fieldsAssign({ EcsParameters: Schema.optionalKey(ecs) }),
    ),
  }),
);

/**
 * Scheduler identifies a schedule by its group and name. The ARN includes
 * both, so even a schedule with the same name in another group fails the
 * ownership check. UpdateSchedule replaces the configuration and restores
 * defaults for optional fields omitted from the new declaration.
 *
 * @see ../../../../refs/aws-api-models/models/scheduler/service/2021-06-30/scheduler-2021-06-30.json (GetSchedule, UpdateSchedule and DeleteSchedule)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class SchedulerSchedulePolicy extends Context.Service<SchedulerSchedulePolicy>()(
  "@nomoss/aws-provider/management/scheduler/schedule/SchedulerSchedulePolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeSchedulerClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;

      const declaration = (node: ResourceNode) =>
        model.decodeProps(node, AWSScheduleRequestSchema);

      const lookup = Effect.fnUntraced(function* (
        Name: string,
        node: ResourceNode,
      ) {
        const props = yield* declaration(node);
        const GroupName = props.GroupName ?? "default";

        const schedule = yield* client.getSchedule({ Name, GroupName });

        yield* Effect.fail(
          new ResourceIdentityMismatch({
            property: "GroupName",
            expected: GroupName,
            actual: schedule.GroupName ?? null,
          }),
        ).pipe(Effect.when(Effect.succeed(schedule.GroupName !== GroupName)));

        return yield* decode({ ...schedule, schedule });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Name }, node) =>
            lookup(Name, node).pipe(
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
          projectOutputs: ({ Name, Arn }) => ({ Name, Arn }),
        },
        "5 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* declaration(node);
        const Name = yield* resolveAwsResourceName(generate, node, props.Name);

        return yield* Schema.decodeEffect(scheduleRequest)({
          ...props,
          Name,
          GroupName: props.GroupName ?? "default",
        });
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: (request) =>
          client
            .createSchedule(request)
            .pipe(
              Effect.flatMap(({ ScheduleArn }) =>
                decode({ Name: request.Name, Arn: ScheduleArn }),
              ),
            ),
        matches: (request, { schedule }) =>
          containsSettings(request, schedule) &&
          (schedule?.Description ?? "") === (request.Description ?? "") &&
          schedule?.StartDate === request.StartDate &&
          schedule?.EndDate === request.EndDate &&
          schedule?.KmsKeyArn === request.KmsKeyArn &&
          schedule?.Target?.Input === request.Target.Input &&
          schedule?.State === (request.State ?? "ENABLED") &&
          (schedule.ScheduleExpressionTimezone ?? "UTC") ===
            (request.ScheduleExpressionTimezone ?? "UTC"),
        update: (request) => client.updateSchedule(request),
        destroy: ({ Name }, { schedule }) =>
          Effect.fromNullishOr(schedule?.GroupName).pipe(
            Effect.flatMap((GroupName) =>
              client.deleteSchedule({ Name, GroupName }),
            ),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SchedulerSchedulePolicy,
    SchedulerSchedulePolicy.make,
  );
}
