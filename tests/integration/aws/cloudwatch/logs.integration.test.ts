import { assert, it } from "@effect/vitest";
import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import { Effect, Option } from "effect";
import { AWSLogGroup } from "../../../../providers/aws/generated/resources/logs/loggroup.js";
import { AWSLogStream } from "../../../../providers/aws/generated/resources/logs/logstream.js";
import { AWSMetricFilter } from "../../../../providers/aws/generated/resources/logs/metricfilter.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const declareMetricLogs = Effect.fn("LogsIntegration.declareMetricLogs")(
  function* (
    LogGroupName: string,
    LogStreamName: string,
    filterPattern?: string,
  ) {
    const group = yield* AWSLogGroup({
      logicalId: "ServiceLogs",
      props: { LogGroupName },
    });
    const stream = yield* AWSLogStream({
      logicalId: "Ingress",
      props: { LogGroupName: group, LogStreamName },
    });

    yield* Option.fromUndefinedOr(filterPattern).pipe(
      Option.map((FilterPattern) =>
        AWSMetricFilter({
          logicalId: "CountErrors",
          props: {
            FilterName: "errors",
            LogGroupName: group,
            FilterPattern,
            MetricTransformations: [
              {
                MetricName: "Errors",
                MetricNamespace: LogGroupName,
                MetricValue: "1",
                Unit: "Count",
              },
            ],
          },
        }),
      ),
      Effect.transposeOption,
    );

    return () => ({ group: group.LogGroupName, stream: stream.LogStreamName });
  },
);

it.live(
  "A stack can replace a log stream and remove its metric filter without deleting an external filter",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("log-metric");
      const logs = yield* makeCloudWatchLogsClient;

      const declare = (streamName: string, pattern?: string) =>
        stacks.Stack(name, declareMetricLogs(name, streamName, pattern));
      const readFilters = () =>
        logs.describeMetricFilters({ logGroupName: name });
      const readStreams = () => logs.describeLogStreams({ logGroupName: name });

      const initial = yield* declare("initial", "ERROR");
      const created = yield* stacks.apply(initial);
      const before = yield* readFilters();

      assert.strictEqual(
        before.metricFilters?.find(({ filterName }) => filterName === "errors")
          ?.filterPattern,
        "ERROR",
      );
      assert.sameMembers(
        (yield* readStreams()).logStreams?.map(
          ({ logStreamName }) => logStreamName,
        ) ?? [],
        [created.outputs.stream],
      );

      yield* logs.putMetricFilter({
        logGroupName: created.outputs.group,
        filterName: "errors-external",
        filterPattern: "WARNING",
        metricTransformations: [
          { metricName: "Warnings", metricNamespace: name, metricValue: "1" },
        ],
      });

      const next = yield* declare("published", "FATAL");
      const updated = yield* stacks.apply(next);
      const changed = yield* readFilters();

      assert.strictEqual(updated.outputs.group, created.outputs.group);
      assert.sameMembers(
        (yield* readStreams()).logStreams?.map(
          ({ logStreamName }) => logStreamName,
        ) ?? [],
        [updated.outputs.stream],
      );
      assert.notStrictEqual(updated.outputs.stream, created.outputs.stream);
      assert.deepStrictEqual(
        changed.metricFilters?.map(({ filterName, filterPattern }) => ({
          filterName,
          filterPattern,
        })),
        [
          { filterName: "errors", filterPattern: "FATAL" },
          { filterName: "errors-external", filterPattern: "WARNING" },
        ],
      );

      const withoutFilter = yield* declare("published");
      yield* stacks.apply(withoutFilter);
      const remaining = yield* readFilters();

      assert.deepStrictEqual(
        remaining.metricFilters?.map(({ filterName, filterPattern }) => ({
          filterName,
          filterPattern,
        })),
        [{ filterName: "errors-external", filterPattern: "WARNING" }],
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  180_000,
);
