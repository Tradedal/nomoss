import { makeCloudWatchClient } from "@nomoss/aws-sdk/cloudwatch";
import * as Api from "@nomoss/aws-sdk/cloudwatch/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  DateTime,
  Effect,
  Equal,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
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
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSAnomalyDetectorRequestSchema } from "../../generated/resources/cloudwatch/anomalydetector.js";

const identity = Schema.Struct({
  Id: Api.AnomalyDetectorId.pipe(Schema.brand("AwsAnomalyDetectorId")),
});

const observation = identity.pipe(
  Schema.fieldsAssign({ detector: Schema.optionalKey(Api.AnomalyDetector) }),
);

const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class AnomalyDetectorAlreadyExists extends Data.TaggedError(
  "AnomalyDetectorAlreadyExists",
) {
  override get message() {
    return "CloudWatch already has a detector for this metric or expression.";
  }
}

class AnomalyDetectorTimeZoneRequired extends Data.TaggedError(
  "AnomalyDetectorTimeZoneRequired",
) {
  override get message() {
    return "Specify MetricTimeZone to replace the existing training time zone.";
  }
}

const seconds = (timestamp: string) =>
  Schema.decodeEffect(Schema.DateTimeUtcFromString)(timestamp).pipe(
    Effect.map((instant) => DateTime.toEpochMillis(instant) / 1_000),
  );

/**
 * The metricKey function compares the legacy and nested forms of a metric
 * before a put can change a model that another stack owns. CloudWatch uses
 * the caller's account when the metric omits its account ID.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch/service/2010-08-01/cloudwatch-2010-08-01.json (SingleMetricAnomalyDetector and DeleteAnomalyDetectorInput)
 * @see ../../../../refs/effect/packages/effect/src/Array.ts (sortWith)
 */
const metricKey = (input: Api.PutAnomalyDetectorInput, account: string) =>
  Option.match(Option.fromUndefinedOr(input.MetricMathAnomalyDetector), {
    onSome: ({ MetricDataQueries }) => ({
      queries: Arr.sortWith(MetricDataQueries ?? [], ({ Id }) => Id, Str.Order),
    }),
    onNone: () => {
      const metric = input.SingleMetricAnomalyDetector ?? input;

      return {
        AccountId: input.SingleMetricAnomalyDetector?.AccountId ?? account,
        Namespace: metric.Namespace,
        MetricName: metric.MetricName,
        Stat: metric.Stat,
        Dimensions: Arr.sortWith(
          metric.Dimensions ?? [],
          ({ Name }) => Name,
          Str.Order,
        ),
      };
    },
  });

/**
 * The AnomalyDetectorPolicy service saves the ID CloudWatch returns for
 * the selected metric or expression. A change to the training settings
 * must keep that ID. Removal targets the saved ID even when other models
 * use the same metric with different statistics.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch/service/2010-08-01/cloudwatch-2010-08-01.json (PutAnomalyDetectorOutput, DescribeAnomalyDetectorsInput and DeleteAnomalyDetectorInput)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (filter and runHead)
 */
export class AnomalyDetectorPolicy extends Context.Service<AnomalyDetectorPolicy>()(
  "@nomoss/aws-provider/management/cloudwatch/anomalyDetector/AnomalyDetectorPolicy",
  {
    make: Effect.gen(function* () {
      const cloudwatch = yield* makeCloudWatchClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const environment = yield* AwsEnvironment;

      const detectors = (query: Api.DescribeAnomalyDetectorsInput) =>
        cloudwatch
          .describeAnomalyDetectorsPages(query)
          .pipe(
            Stream.flatMap(({ AnomalyDetectors }) =>
              Stream.fromIterable(AnomalyDetectors ?? []),
            ),
          );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Id }) =>
            detectors({ AnomalyDetectorIds: [Id] }).pipe(
              Stream.mapEffect((detector) =>
                decode({ Id: detector.AnomalyDetectorId, detector }),
              ),
              Stream.runHead,
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
          projectOutputs: ({ Id }) => ({ Id }),
        },
        "3 minutes",
      );

      /**
       * The prepare function converts the Registry's training exclusions
       * to epoch seconds. The API has no documented reset for MetricTimezone,
       * so an update must specify a new zone to change an existing one.
       *
       * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-cloudwatch-anomalydetector.json (Configuration)
       * @see ../../../../refs/aws-api-models/models/cloudwatch/service/2010-08-01/cloudwatch-2010-08-01.json (AnomalyDetectorConfiguration and Range)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (DateTimeUtcFromString)
       */
      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { Configuration, ...props } = yield* model.decodeProps(
          node,
          AWSAnomalyDetectorRequestSchema,
        );

        const previous = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSAnomalyDetectorRequestSchema),
          ),
          Effect.transposeOption,
          Effect.map(Option.getOrUndefined),
        );

        const prior = previous?.Configuration;
        const MetricTimezone = Configuration?.MetricTimeZone;

        yield* Effect.fail(new AnomalyDetectorTimeZoneRequired()).pipe(
          Effect.when(
            Effect.succeed(
              prior?.MetricTimeZone !== undefined &&
                MetricTimezone === undefined,
            ),
          ),
        );

        const ranges = yield* Effect.forEach(
          Configuration?.ExcludedTimeRanges ?? [],
          (range) =>
            Effect.all({
              StartTime: seconds(range.StartTime),
              EndTime: seconds(range.EndTime),
            }),
        );

        const settings = Record.filter(
          { MetricTimezone, ExcludedTimeRanges: ranges },
          Predicate.isNotUndefined,
        );

        return yield* Schema.decodeUnknownEffect(Api.PutAnomalyDetectorInput)({
          ...props,
          ...Option.match(Option.fromUndefinedOr(Configuration ?? prior), {
            onNone: () => ({}),
            onSome: () => ({ Configuration: settings }),
          }),
        });
      });

      const put = (request: Api.PutAnomalyDetectorInput) =>
        cloudwatch
          .putAnomalyDetector(request)
          .pipe(
            Effect.flatMap(({ AnomalyDetectorId }) =>
              decode({ Id: AnomalyDetectorId }),
            ),
          );

      const create = Effect.fnUntraced(function* (
        request: Api.PutAnomalyDetectorInput,
      ) {
        const { account } = yield* environment.resolve();
        const target = metricKey(request, account);
        const query = Option.match(
          Option.fromUndefinedOr(request.MetricMathAnomalyDetector),
          {
            onSome: () => ({ AnomalyDetectorTypes: ["METRIC_MATH"] }) as const,
            onNone: () =>
              Struct.pick(request.SingleMetricAnomalyDetector ?? request, [
                "Namespace",
                "MetricName",
                "Dimensions",
              ]),
          },
        );

        yield* detectors(query).pipe(
          Stream.filter((detector) =>
            Equal.equals(target, metricKey(detector, account)),
          ),
          Stream.runHead,
          Effect.filterOrFail(
            Option.isNone,
            () => new AnomalyDetectorAlreadyExists(),
          ),
        );

        return yield* put(request);
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create,
        update: (request, { Id }) =>
          put(request).pipe(
            Effect.filterOrFail(
              (result) => result.Id === Id,
              (result) =>
                new ResourceIdentityMismatch({
                  property: "Id",
                  expected: Id,
                  actual: result.Id,
                }),
            ),
          ),
        matches: (request, { detector }) => {
          const desired = request.Configuration;
          const actual = detector?.Configuration;
          const timeZone = desired?.MetricTimezone;
          const periodicSpikes = request.MetricCharacteristics?.PeriodicSpikes;

          const trainingWindowMatches = Equal.equals(
            desired?.ExcludedTimeRanges ?? [],
            actual?.ExcludedTimeRanges ?? [],
          );

          return (
            trainingWindowMatches &&
            (timeZone === undefined || actual?.MetricTimezone === timeZone) &&
            (periodicSpikes === undefined ||
              detector?.MetricCharacteristics?.PeriodicSpikes ===
                periodicSpikes)
          );
        },
        destroy: ({ Id }) =>
          cloudwatch
            .deleteAnomalyDetector({ AnomalyDetectorId: Id })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AnomalyDetectorPolicy,
    AnomalyDetectorPolicy.make,
  );
}
