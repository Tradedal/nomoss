import { makeKinesisClient } from "@nomoss/aws-sdk/kinesis";
import * as Api from "@nomoss/aws-sdk/kinesis/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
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
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSStreamRequestSchema } from "../../generated/resources/kinesis/stream.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { kinesisResourceTags, kinesisTags } from "./resourceTags.js";

const identity = Schema.Struct({
  Name: Api.StreamName.pipe(Schema.brand("AwsKinesisStreamName")),
  Arn: Schema.optionalKey(AwsArn),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    summary: Schema.optionalKey(Api.StreamDescriptionSummary),
    Tags: Schema.optionalKey(kinesisTags),
  }),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

const metricNames = (metrics: readonly Api.MetricsName[]) =>
  Match.value(metrics.includes("ALL")).pipe(
    Match.when(true, () =>
      Api.MetricsName.members
        .map((member) => member.literal)
        .filter((name) => name !== "ALL"),
    ),
    Match.orElse(() => metrics),
  );

/**
 * CreateStream returns no ARN. A dependent consumer can register once the
 * named stream is active and Kinesis reports its ARN. Changes to capacity
 * and encryption must wait for the previous operation to finish.
 *
 * @see ../../../../refs/aws-api-models/models/kinesis/service/2013-12-02/kinesis-2013-12-02.json (CreateStream, DescribeStreamSummary, UpdateShardCount, StartStreamEncryption)
 */
export class KinesisStreamPolicy extends Context.Service<KinesisStreamPolicy>()(
  "@nomoss/aws-provider/management/kinesis/stream/KinesisStreamPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeKinesisClient;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const generate = yield* makeAwsResourceName;
      const tags = yield* kinesisResourceTags;
      const stabilization = yield* ResourceStabilization;

      const describe = (StreamName: string) =>
        client
          .describeStreamSummary({ StreamName })
          .pipe(
            Effect.map(
              ({ StreamDescriptionSummary }) => StreamDescriptionSummary,
            ),
          );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Name }) =>
            describe(Name).pipe(
              Effect.flatMap(
                Effect.fnUntraced(function* (summary) {
                  const Arn = yield* Schema.decodeUnknownEffect(AwsArn)(
                    summary.StreamARN,
                  );
                  const Tags = yield* tags
                    .read(Arn)
                    .pipe(
                      Effect.when(
                        Effect.succeed(summary.StreamStatus === "ACTIVE"),
                      ),
                      Effect.map(Option.getOrElse(() => [])),
                    );

                  return yield* Schema.decodeEffect(observation)({
                    Name: summary.StreamName,
                    Arn,
                    summary,
                    Tags,
                  });
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (key, seen) =>
              key.Name === seen.Name &&
              (key.Arn === undefined || key.Arn === seen.Arn),
            onMismatch: ({ Name }) =>
              new ResourceIdentityMismatch({
                property: "Name",
                expected: Name,
                actual: null,
              }),
          },
          projectOutputs: ({ Name, Arn, summary }) =>
            Record.filter(
              { Name, Arn, WarmThroughputObject: summary?.WarmThroughput },
              Predicate.isNotUndefined,
            ),
        },
        "15 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model.decodeProps(node, AWSStreamRequestSchema);
        const Name = yield* resolveAwsResourceName(generate, node, props.Name);

        const prior = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSStreamRequestSchema),
          ),
          Effect.transposeOption,
        );
        const previous = Option.getOrUndefined(prior);
        const change = yield* tags.reconcile(props.Tags, previous?.Tags);

        const { Tags: _, ...settings } = props;
        const request = yield* Schema.decodeEffect(Api.CreateStreamInput)({
          ...settings,
          StreamName: Name,
          ...Record.filter({ Tags: change.Tags }, Predicate.isNotUndefined),
        });

        const StreamModeDetails =
          request.StreamModeDetails ??
          Api.StreamModeDetails.make({ StreamMode: "PROVISIONED" });
        const RetentionPeriodHours = props.RetentionPeriodHours ?? 24;
        const MaxRecordSizeInKiB = props.MaxRecordSizeInKiB ?? 1024;
        const desiredMetrics = metricNames(
          props.DesiredShardLevelMetrics ?? [],
        );

        const metricChanges = (summary: Api.StreamDescriptionSummary) => {
          const observed = metricNames(
            Arr.flatMap(
              summary.EnhancedMonitoring,
              (entry) => entry.ShardLevelMetrics ?? [],
            ),
          );

          return {
            enable: Arr.difference(desiredMetrics, observed),
            disable: Arr.difference(observed, desiredMetrics),
          };
        };

        const matchesEncryption = (summary: Api.StreamDescriptionSummary) =>
          (summary.EncryptionType ?? "NONE") ===
            (props.StreamEncryption?.EncryptionType ?? "NONE") &&
          (props.StreamEncryption === undefined ||
            props.StreamEncryption.KeyId === summary.KeyId);

        const matchesMode = (summary: Api.StreamDescriptionSummary) =>
          (summary.StreamModeDetails?.StreamMode ?? "PROVISIONED") ===
          StreamModeDetails.StreamMode;

        const matchesShards = (summary: Api.StreamDescriptionSummary) =>
          request.ShardCount === undefined ||
          summary.OpenShardCount === request.ShardCount;

        const matchesWarm = (summary: Api.StreamDescriptionSummary) =>
          request.WarmThroughputMiBps === undefined ||
          summary.WarmThroughput?.TargetMiBps === request.WarmThroughputMiBps;

        const matches = (summary: Api.StreamDescriptionSummary) => {
          const { enable, disable } = metricChanges(summary);

          return (
            summary.StreamStatus === "ACTIVE" &&
            matchesMode(summary) &&
            matchesShards(summary) &&
            matchesWarm(summary) &&
            matchesEncryption(summary) &&
            summary.RetentionPeriodHours === RetentionPeriodHours &&
            (summary.MaxRecordSizeInKiB ?? 1024) === MaxRecordSizeInKiB &&
            enable.length === 0 &&
            disable.length === 0
          );
        };

        return {
          Name,
          request,
          change,
          StreamModeDetails,
          RetentionPeriodHours,
          MaxRecordSizeInKiB,
          metricChanges,
          matchesEncryption,
          matchesMode,
          matchesWarm,
          matches,
          encryption: props.StreamEncryption,
        };
      });

      const configure = Effect.fnUntraced(function* (
        desired: Effect.Success<ReturnType<typeof prepare>>,
        seen: typeof observation.Type,
      ) {
        const {
          Name,
          request,
          change,
          StreamModeDetails,
          RetentionPeriodHours,
          MaxRecordSizeInKiB,
          encryption,
        } = desired;
        const StreamARN = yield* Effect.fromNullishOr(seen.Arn);

        const ready = describe(Name).pipe(
          stabilization.waitFor(
            (summary: Api.StreamDescriptionSummary) =>
              summary.StreamStatus === "ACTIVE",
            "15 minutes",
          ),
        );
        const current = yield* ready;

        const mode = yield* client
          .updateStreamMode({ StreamARN, StreamModeDetails })
          .pipe(
            Effect.andThen(ready),
            Effect.when(Effect.succeed(!desired.matchesMode(current))),
          );
        const active = Option.getOrElse(mode, () => current);

        yield* Option.fromUndefinedOr(request.ShardCount).pipe(
          Option.filter((count) => count !== active.OpenShardCount),
          Option.map((TargetShardCount) =>
            client
              .updateShardCount({
                StreamARN,
                TargetShardCount,
                ScalingType: "UNIFORM_SCALING",
              })
              .pipe(Effect.andThen(ready)),
          ),
          Effect.transposeOption,
        );

        yield* Option.fromUndefinedOr(request.WarmThroughputMiBps).pipe(
          Option.filter(() => !desired.matchesWarm(active)),
          Option.map((WarmThroughputMiBps) =>
            client
              .updateStreamWarmThroughput({ StreamARN, WarmThroughputMiBps })
              .pipe(Effect.andThen(ready)),
          ),
          Effect.transposeOption,
        );

        yield* client
          .updateMaxRecordSize({ StreamARN, MaxRecordSizeInKiB })
          .pipe(
            Effect.andThen(ready),
            Effect.when(
              Effect.succeed(
                MaxRecordSizeInKiB !== (active.MaxRecordSizeInKiB ?? 1024),
              ),
            ),
          );

        yield* Match.value(
          RetentionPeriodHours > active.RetentionPeriodHours,
        ).pipe(
          Match.when(true, () =>
            client.increaseStreamRetentionPeriod({
              StreamARN,
              RetentionPeriodHours,
            }),
          ),
          Match.orElse(() =>
            client.decreaseStreamRetentionPeriod({
              StreamARN,
              RetentionPeriodHours,
            }),
          ),
          Effect.andThen(ready),
          Effect.when(
            Effect.succeed(
              RetentionPeriodHours !== active.RetentionPeriodHours,
            ),
          ),
        );

        const { enable, disable } = desired.metricChanges(active);

        yield* client
          .disableEnhancedMonitoring({ StreamARN, ShardLevelMetrics: disable })
          .pipe(
            Effect.andThen(ready),
            Effect.when(Effect.succeed(disable.length > 0)),
          );

        yield* client
          .enableEnhancedMonitoring({ StreamARN, ShardLevelMetrics: enable })
          .pipe(
            Effect.andThen(ready),
            Effect.when(Effect.succeed(enable.length > 0)),
          );

        const stopEncryption = Effect.fnUntraced(function* () {
          const KeyId = yield* Effect.fromNullishOr(active.KeyId);

          yield* client.stopStreamEncryption({
            StreamARN,
            KeyId,
            EncryptionType: "KMS",
          });
        });

        yield* Option.match(Option.fromUndefinedOr(encryption), {
          onSome: (settings) =>
            client.startStreamEncryption({ StreamARN, ...settings }),
          onNone: stopEncryption,
        }).pipe(
          Effect.andThen(ready),
          Effect.when(Effect.succeed(!desired.matchesEncryption(active))),
        );

        yield* change.apply(StreamARN, seen.Tags);
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ Name, request }) =>
          Schema.decodeEffect(identity)({ Name }).pipe(
            Effect.tap(() => client.createStream(request)),
          ),
        configureAfterCreate: configure,
        update: configure,
        matches: ({ matches, change }, { summary, Tags }) =>
          summary !== undefined &&
          matches(summary) &&
          change.matches(Tags ?? []),
        destroy: ({ Name }, { summary }) =>
          client.deleteStream({ StreamName: Name }).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(Effect.succeed(summary?.StreamStatus !== "DELETING")),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    KinesisStreamPolicy,
    KinesisStreamPolicy.make,
  );
}
