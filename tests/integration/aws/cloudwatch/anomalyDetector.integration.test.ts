import { assert, it } from "@effect/vitest";
import { makeCloudWatchClient } from "@nomoss/aws-sdk/cloudwatch";
import { DateTime, Effect } from "effect";
import {
  AWSAnomalyDetector,
  type AWSAnomalyDetectorRequest,
} from "../../../../providers/aws/generated/resources/cloudwatch/anomalydetector.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

it.live(
  "an updated average detector keeps its ID and its removal preserves the peak and expression models",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("detectors");
      const cloudwatch = yield* makeCloudWatchClient;
      const state = yield* ResourceStateStore;
      const metric = { Namespace: `Nomoss/${name}`, MetricName: "Latency" };

      const retained = {
        peak: AWSAnomalyDetector({
          logicalId: "Peak",
          props: { ...metric, Stat: "Maximum" },
        }),

        seconds: AWSAnomalyDetector({
          logicalId: "Seconds",
          props: {
            MetricMathAnomalyDetector: {
              MetricDataQueries: [
                {
                  Id: "latency",
                  MetricStat: { Metric: metric, Period: 300, Stat: "Average" },
                  ReturnData: false,
                },
                {
                  Id: "seconds",
                  Expression: "latency / 1000",
                  ReturnData: true,
                },
              ],
            },
          },
        }),
      };

      const apply = (
        Configuration: NonNullable<AWSAnomalyDetectorRequest["Configuration"]>,
      ) =>
        stacks
          .Stack(
            name,
            Effect.all({
              ...retained,
              average: AWSAnomalyDetector({
                logicalId: "Average",
                props: {
                  SingleMetricAnomalyDetector: { ...metric, Stat: "Average" },
                  Configuration,
                },
              }),
            }).pipe(
              Effect.map(({ average, peak, seconds }) => () => ({
                average: average.Id,
                peak: peak.Id,
                seconds: seconds.Id,
              })),
            ),
          )
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply({ MetricTimeZone: "UTC" });

      const end = DateTime.startOf(yield* DateTime.now, "minute");
      const start = DateTime.subtract(end, { hours: 1 });

      const { outputs: revised } = yield* apply({
        MetricTimeZone: "America/New_York",
        ExcludedTimeRanges: [
          {
            StartTime: DateTime.formatIso(start),
            EndTime: DateTime.formatIso(end),
          },
        ],
      });

      assert.deepStrictEqual(revised, original);

      const saved = yield* state.loadResources(name);

      assert.deepInclude(
        saved.find(({ key }) => key.logicalId === "Average")?.outputs,
        { Id: original.average },
      );

      const changed = yield* cloudwatch.describeAnomalyDetectors({
        AnomalyDetectorIds: [original.average],
      });

      assert.deepInclude(changed.AnomalyDetectors?.[0]?.Configuration, {
        MetricTimezone: "America/New_York",
        ExcludedTimeRanges: [
          {
            StartTime: DateTime.toEpochMillis(start) / 1_000,
            EndTime: DateTime.toEpochMillis(end) / 1_000,
          },
        ],
      });

      const withoutAverage = yield* stacks.Stack(
        name,
        Effect.all(retained).pipe(Effect.map(() => () => undefined)),
      );

      yield* stacks.apply(withoutAverage);

      const readAll = cloudwatch.describeAnomalyDetectors({
        AnomalyDetectorIds: [original.peak, original.seconds, original.average],
      });
      const remaining = yield* readAll;

      assert.sameMembers(
        remaining.AnomalyDetectors?.map(
          ({ AnomalyDetectorId }) => AnomalyDetectorId,
        ) ?? [],
        [original.peak, original.seconds],
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      assert.isEmpty((yield* readAll).AnomalyDetectors ?? []);
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
