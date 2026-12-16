import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import { CreateLogStreamRequest } from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Option, Schema, Stream } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSLogStreamRequestSchema } from "../../generated/resources/logs/logstream.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";

const identity = Schema.Struct({
  LogGroupName: CreateLogStreamRequest.fields.logGroupName.pipe(
    Schema.brand("AwsCloudWatchLogGroupName"),
  ),
  LogStreamName: CreateLogStreamRequest.fields.logStreamName.pipe(
    Schema.brand("AwsCloudWatchLogStreamName"),
  ),
});
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const request = identity.pipe(
  Schema.encodeKeys({
    LogGroupName: "logGroupName",
    LogStreamName: "logStreamName",
  }),
);
const encode = Schema.encodeEffect(request);
const decodeIdentity = Schema.decodeEffect(identity);

/**
 * The CloudWatchLogStreamPolicy service owns a stream within one log group.
 * The provider searches by prefix, so only an exact name confirms the
 * stream still exists. Changing either name replaces the stream.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (DescribeLogStreams and DeleteLogStream)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export class CloudWatchLogStreamPolicy extends Context.Service<CloudWatchLogStreamPolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/logStream/CloudWatchLogStreamPolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;

      const lookup = (key: typeof identity.Type) =>
        logs
          .describeLogStreamsPages({
            logGroupName: key.LogGroupName,
            logStreamNamePrefix: key.LogStreamName,
          })
          .pipe(
            Stream.flatMap(({ logStreams }) =>
              Stream.fromIterable(logStreams ?? []),
            ),
            Stream.filter(
              ({ logStreamName }) => logStreamName === key.LogStreamName,
            ),
            Stream.runHead,
            Effect.map(Option.map(() => key)),
            Effect.catchIf(missing, () => Effect.succeedNone),
          );

      const lifecycle = resources.forResource(
        { identity, lookup },
        "2 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const { LogGroupName, LogStreamName: configuredName } =
          yield* model.decodeProps(node, AWSLogStreamRequestSchema);
        const LogStreamName = yield* resolveAwsResourceName(
          nameFor,
          node,
          configuredName,
        );

        return yield* decodeIdentity({ LogGroupName, LogStreamName });
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: (key) =>
          encode(key).pipe(
            Effect.flatMap(logs.createLogStream),
            Effect.map(() => key),
          ),
        matches: ({ LogGroupName, LogStreamName }, seen) =>
          seen.LogGroupName === LogGroupName &&
          seen.LogStreamName === LogStreamName,
        destroy: (key) =>
          encode(key).pipe(
            Effect.flatMap(logs.deleteLogStream),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudWatchLogStreamPolicy,
    CloudWatchLogStreamPolicy.make,
  );
}
