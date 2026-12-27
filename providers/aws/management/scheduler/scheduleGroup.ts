import { makeSchedulerClient } from "@nomoss/aws-sdk/scheduler";
import * as Api from "@nomoss/aws-sdk/scheduler/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  DateTime,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSScheduleGroupRequestSchema } from "../../generated/resources/scheduler/schedulegroup.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  Name: Api.GetScheduleGroupInput.fields.Name,
  Arn: AwsArn,
  CreationDate: Schema.optionalKey(Schema.String),
});

const tagList = Schema.Array(Api.Tag);
const observation = identity.pipe(
  Schema.fieldsAssign({
    State: Schema.optionalKey(Api.ScheduleGroupState),
    LastModificationDate: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(tagList),
  }),
);

const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class ScheduleGroupNotEmpty extends Data.TaggedError("ScheduleGroupNotEmpty")<{
  readonly group: string;
}> {
  override get message() {
    return `Schedule group ${this.group} still contains schedules. Move or delete them before removing the group.`;
  }
}

const timestamp = (seconds?: number) =>
  Option.fromUndefinedOr(seconds).pipe(
    Option.map(DateTime.fromEpochSeconds),
    Option.map(DateTime.formatIso),
    Option.getOrUndefined,
  );

/**
 * A group ARN contains its name. A new group can reuse both, so after
 * the first read the saved creation date also identifies the group.
 * The create response supplies only the ARN for the initial checkpoint.
 *
 * @see ../../../../refs/aws-api-models/models/scheduler/service/2021-06-30/scheduler-2021-06-30.json (CreateScheduleGroupOutput and GetScheduleGroupOutput)
 * @see ../../../../refs/effect/packages/effect/src/DateTime.ts (fromEpochSeconds and formatIso)
 */
export class SchedulerScheduleGroupPolicy extends Context.Service<SchedulerScheduleGroupPolicy>()(
  "@nomoss/aws-provider/management/scheduler/scheduleGroup/SchedulerScheduleGroupPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeSchedulerClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;

      const tags = (yield* AwsResourceTags).forResource({
        declared: tagList,
        observed: tagList,
        key: ({ Key }) => Key,
      });

      const observe = Effect.fnUntraced(function* (
        group: Api.GetScheduleGroupResponseContent,
      ) {
        const Arn = yield* Schema.decodeUnknownEffect(AwsArn)(group.Arn);

        const tagged = yield* client
          .listTagsForResource({ ResourceArn: Arn })
          .pipe(Effect.when(Effect.succeed(group.State === "ACTIVE")));

        return yield* Schema.decodeUnknownEffect(observation)(
          Record.filter(
            {
              Arn,
              Name: group.Name,
              CreationDate: timestamp(group.CreationDate),
              State: group.State,
              LastModificationDate: timestamp(group.LastModificationDate),
              Tags: Option.getOrUndefined(tagged)?.Tags,
            },
            Predicate.isNotUndefined,
          ),
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Name }) =>
            client.getScheduleGroup({ Name }).pipe(
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
              Effect.flatMap((found) =>
                found.pipe(Option.map(observe), Effect.transposeOption),
              ),
            ),
          ownership: {
            matches: (saved, live) =>
              saved.Name === live.Name &&
              saved.Arn === live.Arn &&
              (saved.CreationDate === undefined ||
                saved.CreationDate === live.CreationDate),
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
          projectOutputs: ({ Tags: _, ...outputs }) => outputs,
        },
        "5 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSScheduleGroupRequestSchema,
        );
        const Name = yield* resolveAwsResourceName(generate, node, props.Name);
        const request = yield* Schema.decodeEffect(
          Api.CreateScheduleGroupInput,
        )({ ...props, Name });

        const prior = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSScheduleGroupRequestSchema),
          ),
          Effect.transposeOption,
        );

        const desired = yield* tags.prepare(request.Tags ?? []);
        const previous = yield* tags.prepare(
          Option.getOrUndefined(prior)?.Tags ?? [],
        );

        return { request, changes: tags.reconcile(desired, previous) };
      });

      /**
       * AWS deletes every schedule when it deletes a group. Stack teardown
       * removes its schedules first. Any schedule still listed must keep
       * the group alive, even if the first page was empty.
       *
       * @see ../../../../refs/aws-api-models/models/scheduler/service/2021-06-30/scheduler-2021-06-30.json (DeleteScheduleGroup and ListSchedules)
       * @see ../../../../refs/effect/packages/effect/src/Stream.ts (flattenIterable and runHead)
       */
      const removeEmptyGroup = Effect.fnUntraced(function* (Name: string) {
        const remaining = yield* client
          .listSchedulesPages({ GroupName: Name })
          .pipe(
            Stream.map(({ Schedules }) => Schedules),
            Stream.flattenIterable,
            Stream.runHead,
          );

        yield* Effect.fail(new ScheduleGroupNotEmpty({ group: Name })).pipe(
          Effect.when(Effect.succeed(Option.isSome(remaining))),
        );

        yield* client.deleteScheduleGroup({ Name });
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          client.createScheduleGroup(request).pipe(
            Effect.flatMap(({ ScheduleGroupArn }) =>
              Schema.decodeUnknownEffect(identity)({
                Name: request.Name,
                Arn: ScheduleGroupArn,
              }),
            ),
          ),
        matches: ({ changes }, { State, Tags }) =>
          State === "ACTIVE" && changes.matches(Tags ?? []),
        update: ({ changes }, { Arn, Tags }) =>
          Effect.succeed(Tags ?? []).pipe(
            changes.planWrites.incremental,
            Stream.runForEach((write) =>
              Match.value(write).pipe(
                Match.tagsExhaustive({
                  UpsertTags: ({ tags }) =>
                    client.tagResource({ ResourceArn: Arn, Tags: tags }),
                  RemoveTags: ({ tags }) =>
                    client.untagResource({
                      ResourceArn: Arn,
                      TagKeys: tags.map(({ Key }) => Key),
                    }),
                }),
              ),
            ),
          ),
        destroy: ({ Name }, { State }) =>
          removeEmptyGroup(Name).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(Effect.succeed(State !== "DELETING")),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SchedulerScheduleGroupPolicy,
    SchedulerScheduleGroupPolicy.make,
  );
}
