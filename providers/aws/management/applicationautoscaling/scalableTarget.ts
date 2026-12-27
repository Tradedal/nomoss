import { makeApplicationAutoScalingClient } from "@nomoss/aws-sdk/application-auto-scaling";
import {
  DeregisterScalableTargetRequest,
  PutScheduledActionRequest,
  RegisterScalableTargetRequest,
  type RegisterScalableTargetResponse,
  type ScalableTarget,
} from "@nomoss/aws-sdk/application-auto-scaling/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  DateTime,
  Effect,
  Equal,
  Layer,
  Option,
  Record,
  Schema,
  SchemaTransformation,
  Stream,
  Struct,
} from "effect";
import {
  AWSScalableTargetOutputsSchema,
  type AWSScalableTargetRequest,
  AWSScalableTargetRequestSchema,
} from "../../generated/resources/applicationautoscaling/scalabletarget.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import { containsSettings } from "../resourceRequest.js";
import { awsUpsert } from "../upsert.js";
import { targetId } from "./targetId.js";

const identity = AWSScalableTargetOutputsSchema.pipe(
  Schema.fieldsAssign({
    ScalableTargetARN: AwsArn,
    Id: Schema.requiredKey(AWSScalableTargetOutputsSchema.fields.Id),
    ...DeregisterScalableTargetRequest.fields,
  }),
);
const outputs = Effect.fnUntraced(function* (
  key: DeregisterScalableTargetRequest,
  result: RegisterScalableTargetResponse,
) {
  const Id = yield* Schema.encodeEffect(targetId)(key);

  return yield* Schema.decodeUnknownEffect(identity)({
    ...key,
    Id,
    ScalableTargetARN: result.ScalableTargetARN,
  });
});

class TargetInUse extends Data.TaggedError("TargetInUse")<{
  readonly message: string;
}> {}

class ScalableTargetRoleResetUnsupported extends Data.TaggedError(
  "ScalableTargetRoleResetUnsupported",
) {
  override get message() {
    return "Application Auto Scaling keeps the current role when an update omits RoleARN. Specify the current role ARN or a replacement.";
  }
}

// The SDK sends Unix seconds for a scheduled action. CloudFormation
// accepts UTC strings for both dates. An omitted date clears the old one.
// See refs/effect/packages/effect/src/DateTime.ts (toEpochSeconds) and
// refs/aws-api-models/models/application-auto-scaling/service/2016-02-06/application-auto-scaling-2016-02-06.json (PutScheduledAction).
const instant = Schema.optionalKey(
  Schema.DateTimeUtcFromString.pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: DateTime.toEpochSeconds,
        encode: (seconds) => DateTime.makeUnsafe(seconds * 1000),
      }),
    ),
  ),
);
const action = PutScheduledActionRequest.mapFields(
  Struct.assign({ StartTime: instant, EndTime: instant }),
);

type Observation = ScalableTarget & {
  readonly Tags: Readonly<Record<string, string>>;
  readonly ScheduledActions: readonly PutScheduledActionRequest[];
};

/**
 * The ScalableTargetManagement service treats tag keys and scheduled
 * action names as separate entries owned by the stack. Deregistration
 * deletes every policy and action on a target, so a policy that still
 * exists or an action outside the declaration blocks removal.
 *
 * @see ../../../../refs/aws-api-models/models/application-auto-scaling/service/2016-02-06/application-auto-scaling-2016-02-06.json (DeregisterScalableTarget, RegisterScalableTarget and TagResource)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runCollect and runForEach)
 */
export class ScalableTargetManagement extends Context.Service<ScalableTargetManagement>()(
  "@nomoss/aws-provider/management/applicationautoscaling/scalableTarget/ScalableTargetManagement",
  {
    make: Effect.gen(function* () {
      const client = yield* makeApplicationAutoScalingClient;
      const entries = yield* AwsResourceEntries;
      const tags = entries.forEntries(
        "Tags",
        ([name]: readonly [string, string]) => name,
        Equal.equals,
      );
      const schedules = entries.forEntries(
        "ScheduledActions",
        (entry: PutScheduledActionRequest) => entry.ScheduledActionName,
        (expected, actual) =>
          containsSettings(expected, actual) &&
          expected.StartTime === actual.StartTime &&
          expected.EndTime === actual.EndTime &&
          Equal.equals(
            expected.ScalableTargetAction,
            actual.ScalableTargetAction,
          ) &&
          (expected.Timezone ?? "UTC") === (actual.Timezone ?? "UTC"),
      );
      const read = (key: DeregisterScalableTargetRequest) =>
        client
          .describeScalableTargetsPages({
            ServiceNamespace: key.ServiceNamespace,
            ScalableDimension: key.ScalableDimension,
            ResourceIds: [key.ResourceId],
          })
          .pipe(
            Stream.flatMap(({ ScalableTargets }) =>
              Stream.fromIterable(ScalableTargets ?? []),
            ),
            Stream.filter((target) => containsSettings(key, target)),
            Stream.mapEffect(
              Effect.fnUntraced(function* (target) {
                const ResourceARN = yield* Effect.fromNullishOr(
                  target.ScalableTargetARN,
                );
                const { Tags } = yield* client.listTagsForResource({
                  ResourceARN,
                });
                const ScheduledActions = yield* client
                  .describeScheduledActionsPages(key)
                  .pipe(
                    Stream.flatMap((page) =>
                      Stream.fromIterable(page.ScheduledActions ?? []),
                    ),
                    Stream.mapEffect((entry) =>
                      Schema.decodeEffect(PutScheduledActionRequest)({
                        ...entry,
                        ...key,
                      }),
                    ),
                    Stream.runCollect,
                  );

                return { ...target, Tags: Tags ?? {}, ScheduledActions };
              }),
            ),
            Stream.runHead,
          );

      return yield* awsUpsert({
        declaration: AWSScalableTargetRequestSchema,
        request: RegisterScalableTargetRequest,
        key: DeregisterScalableTargetRequest,
        identity,
        read,
        outputs,
        prepare: Effect.fnUntraced(function* (
          { ScheduledActions, Tags, SuspendedState, ...props },
          previous,
        ) {
          // RegisterScalableTarget preserves an omitted RoleARN. A target
          // that has always used the service default can keep omitting it.
          // See refs/aws-api-models/models/application-auto-scaling/service/2016-02-06/application-auto-scaling-2016-02-06.json (RegisterScalableTarget)
          // and refs/effect/packages/effect/src/Effect.ts (when).
          const removedRole =
            previous?.RoleARN !== undefined && props.RoleARN === undefined;
          yield* Effect.fail(new ScalableTargetRoleResetUnsupported()).pipe(
            Effect.when(Effect.succeed(removedRole)),
          );

          const key = yield* Schema.decodeUnknownEffect(
            DeregisterScalableTargetRequest,
          )(props);

          const prepareActions = (
            list: AWSScalableTargetRequest["ScheduledActions"],
          ) =>
            Effect.forEach(list ?? [], (item) =>
              Schema.decodeEffect(action, { onExcessProperty: "error" })({
                ...key,
                ...item,
              }),
            ).pipe(Effect.flatMap(schedules.prepare));
          const declared = yield* prepareActions(ScheduledActions);
          const prior = yield* prepareActions(previous?.ScheduledActions);
          const changes = schedules.compare(declared, prior);
          const tagChanges = tags.compare(
            yield* tags.prepare(Record.toEntries(Tags ?? {})),
            yield* tags.prepare(Record.toEntries(previous?.Tags ?? {})),
          );

          const resumed = Record.map<string, boolean, boolean>(
            previous?.SuspendedState ?? {},
            () => false,
          );
          const input = {
            ...props,
            SuspendedState: { ...resumed, ...SuspendedState },
            ...Option.match(
              Option.fromUndefinedOr(Tags).pipe(
                Option.filter(() => previous === undefined),
              ),
              {
                onSome: (Tags) => ({ Tags }),
                onNone: () => ({}),
              },
            ),
          };
          const configure = Effect.fnUntraced(function* (seen: Observation) {
            const ResourceARN = yield* Effect.fromNullishOr(
              seen.ScalableTargetARN,
            );
            yield* Effect.succeed(Record.toEntries(seen.Tags)).pipe(
              tagChanges.planChanges,
              Stream.runForEach(
                Effect.fnUntraced(function* ({ removed, changed }) {
                  yield* client
                    .untagResource({
                      ResourceARN,
                      TagKeys: Arr.map(removed, ([name]) => name),
                    })
                    .pipe(Effect.when(Effect.succeed(removed.length > 0)));
                  yield* client
                    .tagResource({
                      ResourceARN,
                      Tags: Record.fromEntries(changed),
                    })
                    .pipe(Effect.when(Effect.succeed(changed.length > 0)));
                }),
              ),
            );

            yield* Effect.succeed(seen.ScheduledActions).pipe(
              changes.planChanges,
              Stream.runForEach(
                Effect.fnUntraced(function* ({ removed, changed }) {
                  yield* Effect.forEach(removed, ({ ScheduledActionName }) =>
                    client.deleteScheduledAction({
                      ...key,
                      ScheduledActionName,
                    }),
                  );
                  yield* Effect.forEach(changed, (action) =>
                    client.putScheduledAction(action),
                  );
                }),
              ),
            );
          });

          return {
            input,
            configure,
            matches: (
              request: RegisterScalableTargetRequest,
              seen: Observation,
            ) =>
              containsSettings(Struct.omit(request, ["Tags"]), seen) &&
              tagChanges.matches(Record.toEntries(seen.Tags)) &&
              changes.matches(seen.ScheduledActions),
          };
        }),
        write: client.registerScalableTarget,
        remove: Effect.fnUntraced(function* (key, seen, props) {
          const external = Arr.some(
            seen.ScheduledActions,
            (entry) =>
              !Arr.some(
                props.ScheduledActions ?? [],
                (owned) =>
                  owned.ScheduledActionName === entry.ScheduledActionName,
              ),
          );
          yield* Effect.fail(
            new TargetInUse({
              message:
                "Remove external scheduled actions before deregistering the target.",
            }),
          ).pipe(Effect.when(Effect.succeed(external)));
          const policies = yield* client.describeScalingPoliciesPages(key).pipe(
            Stream.flatMap(({ ScalingPolicies }) =>
              Stream.fromIterable(ScalingPolicies ?? []),
            ),
            Stream.runHead,
          );
          yield* Effect.fail(
            new TargetInUse({
              message:
                "Remove scaling policies before deregistering the target.",
            }),
          ).pipe(Effect.when(Effect.succeed(Option.isSome(policies))));
          yield* client.deregisterScalableTarget(key);
        }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    ScalableTargetManagement,
    ScalableTargetManagement.make,
  );
}
