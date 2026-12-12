import { makeCloudWatchClient } from "@nomoss/aws-sdk/cloudwatch";
import {
  type MetricAlarm,
  PutMetricAlarmInput,
  Tag,
} from "@nomoss/aws-sdk/cloudwatch/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSAlarmRequestSchema } from "../../generated/resources/cloudwatch/alarm.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  AlarmName: PutMetricAlarmInput.fields.AlarmName.pipe(
    Schema.brand("AwsCloudWatchAlarmName"),
  ),
  Arn: AwsArn,
});
const observation = identity.mapFields(
  Struct.assign({ Configuration: Schema.optionalKey(Schema.JsonObject) }),
);
const configurationKeys = Struct.keys(
  Struct.omit(AWSAlarmRequestSchema.fields, ["AlarmName", "Tags"]),
);
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const decodeRequest = Schema.decodeUnknownEffect(PutMetricAlarmInput);
const seed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);

class CloudWatchAlarmAlreadyExists extends Data.TaggedError(
  "CloudWatchAlarmAlreadyExists",
)<{ readonly name: string }> {}
class CloudWatchAlarmCreateRejected extends Data.TaggedError(
  "CloudWatchAlarmCreateRejected",
)<{ readonly cause: unknown }> {}

const sortedActions = (actions: ReadonlyArray<string> | undefined) =>
  Arr.sort(
    Option.getOrElse(Option.fromUndefinedOr(actions), () => []),
    Str.Order,
  );

const normalize = (input: PutMetricAlarmInput | MetricAlarm) => {
  const configured = Record.fromEntries(
    Arr.map(configurationKeys, (key) => [key, input[key]] as const),
  );
  const Dimensions = Arr.sortWith(
    Option.getOrElse(Option.fromUndefinedOr(input.Dimensions), () => []),
    ({ Name }) => Name,
    Str.Order,
  );

  return Record.filter(
    Struct.assign(configured, {
      Dimensions,
      AlarmActions: sortedActions(input.AlarmActions),
      OKActions: sortedActions(input.OKActions),
      InsufficientDataActions: sortedActions(input.InsufficientDataActions),
      ActionsEnabled: Option.getOrElse(
        Option.fromUndefinedOr(input.ActionsEnabled),
        () => true,
      ),
      DatapointsToAlarm: Option.getOrElse(
        Option.fromUndefinedOr(input.DatapointsToAlarm),
        () => input.EvaluationPeriods,
      ),
      TreatMissingData: Option.getOrElse(
        Option.fromUndefinedOr(input.TreatMissingData),
        () => "missing",
      ),
    }),
    (value) => value !== undefined,
  );
};

/**
 * CloudWatch replaces the alarm settings on a successful write and manages
 * tag changes separately. Save the alarm ARN before checking which settings
 * became visible so a retry can continue against that alarm.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch/service/2010-08-01/cloudwatch-2010-08-01.json (PutMetricAlarm and DescribeAlarms)
 */
export class CloudWatchAlarmPolicy extends Context.Service<CloudWatchAlarmPolicy>()(
  "@nomoss/aws-provider/management/cloudwatch/alarm/CloudWatchAlarmPolicy",
  {
    make: Effect.gen(function* () {
      const cloudwatch = yield* makeCloudWatchClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const environment = yield* AwsEnvironment;
      const digest = yield* Digest.Digest;

      const resolve = yield* Effect.cached(environment.resolve());
      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(Tag),
        observed: Schema.Array(Tag),
        key: ({ Key }) => Key,
      });

      const lookup = ({ AlarmName }: typeof identity.Type) =>
        cloudwatch
          .describeAlarms({
            AlarmNames: [AlarmName],
            AlarmTypes: ["MetricAlarm"],
          })
          .pipe(
            Effect.flatMap(({ MetricAlarms }) =>
              Option.fromUndefinedOr(MetricAlarms).pipe(
                Option.flatMap((alarms) =>
                  Arr.findFirst(
                    alarms,
                    (alarm) => alarm.AlarmName === AlarmName,
                  ),
                ),
                Option.map((alarm) =>
                  decodeObservation({
                    AlarmName,
                    Arn: alarm.AlarmArn,
                    Configuration: normalize(alarm),
                  }),
                ),
                Effect.transposeOption,
              ),
            ),
          );

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["AlarmName", "Arn"]),
          ownership: {
            matches: (saved, seen) => saved.Arn === seen.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      const generatedName = Effect.fn("CloudWatchAlarmPolicy.generatedName")(
        function* (node: ResourceNode) {
          const stack = yield* ResourceCommandStackName.pipe(
            Effect.flatMap(Effect.fromOption),
          );
          const input = yield* Schema.encodeEffect(seed)([
            stack,
            node.key.logicalId,
            resourceGeneration(node),
          ]);

          const hash = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(input),
          );

          return `nomoss-${Str.takeLeft(48)(hash)}`;
        },
      );

      const prepare = Effect.fn("CloudWatchAlarmPolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, AWSAlarmRequestSchema);

        const AlarmName = yield* Option.match(
          Option.fromUndefinedOr(props.AlarmName),
          { onNone: () => generatedName(node), onSome: Effect.succeed },
        );
        const request = yield* decodeRequest(
          Struct.assign(Struct.omit(props, ["Tags"]), { AlarmName }),
        );
        const ownedTags = yield* tags.prepare(
          Option.getOrElse(Option.fromUndefinedOr(props.Tags), () => []),
        );

        const aws = yield* resolve;
        const Arn = yield* environment.formatArn(aws, {
          service: "cloudwatch",
          resource: `alarm:${AlarmName}`,
        });
        const target = yield* decodeIdentity({ AlarmName, Arn });

        return { target, request, ownedTags };
      });

      const listTags = (ResourceARN: AwsArn) =>
        cloudwatch
          .listTagsForResource({ ResourceARN })
          .pipe(
            Effect.map(({ Tags }) =>
              Option.getOrElse(Option.fromUndefinedOr(Tags), () => []),
            ),
          );

      const create = Effect.fn("CloudWatchAlarmPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { target, request, ownedTags } = yield* prepare(node);
        const expected = normalize(request);

        const { afterConfiguration } = yield* lifecycle.create(
          node,
          cloudwatch
            .describeAlarms({
              AlarmNames: [target.AlarmName],
              AlarmTypes: ["MetricAlarm", "CompositeAlarm", "LogAlarm"],
            })
            .pipe(
              Effect.flatMap(({ MetricAlarms, CompositeAlarms, LogAlarms }) =>
                Effect.fail(
                  new CloudWatchAlarmAlreadyExists({ name: target.AlarmName }),
                ).pipe(
                  Effect.when(
                    Effect.succeed(
                      Arr.some(
                        [MetricAlarms, CompositeAlarms, LogAlarms],
                        (alarms) =>
                          Option.exists(
                            Option.fromUndefinedOr(alarms),
                            (entries) => entries.length > 0,
                          ),
                      ),
                    ),
                  ),
                ),
              ),
              Effect.mapError(
                (cause) => new CloudWatchAlarmCreateRejected({ cause }),
              ),
              Effect.andThen(
                cloudwatch.putMetricAlarm(
                  Struct.assign(request, { Tags: Record.values(ownedTags) }),
                ),
              ),
              Effect.map(() => target),
            ),
          {
            checkpoint: observation,
            definitiveRejection: (failure) =>
              failure instanceof CloudWatchAlarmCreateRejected,
            matches: (_, seen) => Equal.equals(expected, seen.Configuration),
          },
        );

        const tagChanges = tags.reconcile(ownedTags);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(() => tagChanges.confirm(listTags(target.Arn))),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("CloudWatchAlarmPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { saved, desired, previous } = yield* Effect.all({
          saved: lifecycle.readForUpdate(current),
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const { target, request } = desired;
        const expected = normalize(request);

        yield* Effect.fail(
          new ResourceUpdateRejected({
            cause: new ResourceIdentityMismatch({
              property: "Arn",
              expected: saved.Arn,
              actual: target.Arn,
            }),
          }),
        ).pipe(Effect.when(Effect.succeed(saved.Arn !== target.Arn)));

        yield* cloudwatch
          .putMetricAlarm(request)
          .pipe(
            Effect.when(
              Effect.succeed(!Equal.equals(expected, saved.Configuration)),
            ),
          );

        const ResourceARN = saved.Arn;
        const tagChanges = tags.reconcile(
          desired.ownedTags,
          previous.ownedTags,
        );

        yield* listTags(ResourceARN).pipe(
          tagChanges.planWrites.incremental,
          Stream.runForEach((change) =>
            Match.value(change).pipe(
              Match.tagsExhaustive({
                UpsertTags: ({ tags: Tags }) =>
                  cloudwatch.tagResource({ ResourceARN, Tags }),
                RemoveTags: ({ tags }) =>
                  cloudwatch.untagResource({
                    ResourceARN,
                    TagKeys: Arr.map(tags, ({ Key }) => Key),
                  }),
              }),
            ),
          ),
        );

        const observed = yield* lifecycle.observeUpdate(node, current.outputs);

        return yield* observed.pipe(
          Stream.filter(({ outputs }) =>
            Equal.equals(expected, outputs.Configuration),
          ),
          Stream.filterEffect(() => tagChanges.confirm(listTags(ResourceARN))),
          lifecycle.confirmUpdate,
        );
      });

      const read = lifecycle.observe;
      const destroy = lifecycle.remove(({ identity }) =>
        cloudwatch.deleteAlarms({ AlarmNames: [identity.AlarmName] }),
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
    CloudWatchAlarmPolicy,
    CloudWatchAlarmPolicy.make,
  );
}
