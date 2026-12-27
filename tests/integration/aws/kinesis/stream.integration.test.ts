import { assert, it } from "@effect/vitest";
import { awsNodeHttp2ClientLayer } from "@nomoss/aws-http-node/http2";
import { makeKinesisClient } from "@nomoss/aws-sdk/kinesis";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Layer, Schema, Stream } from "effect";
import { AWSResourcePolicy } from "../../../../providers/aws/generated/resources/kinesis/resourcepolicy.js";
import { AWSStream } from "../../../../providers/aws/generated/resources/kinesis/stream.js";
import { AWSStreamConsumer } from "../../../../providers/aws/generated/resources/kinesis/streamconsumer.js";
import { AwsEnvironment } from "../../../../providers/aws/runtime.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationConfigLayer,
  makeAwsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const streamingStack = makeAwsIntegrationStackLayer(
  Layer.merge(awsIntegrationConfigLayer, awsNodeHttp2ClientLayer),
);

const orders = Effect.fnUntraced(function* (
  Name: string,
  principal: string,
  RetentionPeriodHours: number,
  action: string,
) {
  const stream = yield* AWSStream({
    logicalId: "Orders",
    props: {
      Name,
      ShardCount: 1,
      RetentionPeriodHours,
      Tags: [{ Key: "Retention", Value: String(RetentionPeriodHours) }],
    },
  });

  const invoices = yield* AWSStreamConsumer({
    logicalId: "Invoices",
    props: { ConsumerName: Name, StreamARN: stream },
  });

  yield* AWSResourcePolicy({
    logicalId: "RequireTls",
    props: {
      ResourceArn: stream,
      ResourcePolicy: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Deny",
            Principal: { AWS: principal },
            Action: action,
            Resource: stream.output("Arn"),
            Condition: { Bool: { "aws:SecureTransport": "false" } },
          },
        ],
      },
    },
  });

  return () => ({ stream: stream.Arn, consumer: invoices.ConsumerARN });
});

it.live(
  "Extending order retention and changing the TLS policy keeps the same invoice consumer delivering records",
  () =>
    Effect.gen(function* () {
      const { aws, name, stacks } =
        yield* openAwsIntegrationStack("orders-stream");
      const environment = yield* AwsEnvironment;
      const state = yield* ResourceStateStore;
      const kinesis = yield* makeKinesisClient;

      const principal = yield* environment.formatArn(aws, {
        service: "iam",
        region: "",
        resource: "root",
      });

      const apply = (hours: number, action: string) =>
        stacks
          .Stack(name, orders(name, principal, hours, action))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: initial } = yield* apply(24, "kinesis:GetRecords");
      const StreamARN = yield* Effect.fromNullishOr(initial.stream);
      const ConsumerARN = yield* Effect.fromNullishOr(initial.consumer);

      const stream = kinesis.describeStreamSummary({ StreamARN });
      const consumer = kinesis.describeStreamConsumer({ ConsumerARN });
      const policy = kinesis.getResourcePolicy({ ResourceARN: StreamARN });

      const verify = Effect.fnUntraced(function* (
        hours: number,
        action: string,
      ) {
        const { StreamDescriptionSummary } = yield* stream;
        const { ConsumerDescription } = yield* consumer;
        const { Policy } = yield* policy;
        const tags = yield* kinesis.listTagsForResource({
          ResourceARN: StreamARN,
        });

        assert.deepInclude(StreamDescriptionSummary, {
          StreamARN,
          OpenShardCount: 1,
          RetentionPeriodHours: hours,
        });
        assert.deepInclude(ConsumerDescription, {
          StreamARN,
          ConsumerARN,
          ConsumerStatus: "ACTIVE",
        });
        assert.deepInclude(
          tags.Tags?.find((tag) => tag.Key === "Retention"),
          {
            Key: "Retention",
            Value: String(hours),
          },
        );
        assert.include(Policy, action);
        assert.include(Policy, principal);
        assert.include(Policy, StreamARN);

        const nodes = yield* state.loadResources(name);

        assert.deepInclude(
          nodes.find((n) => n.key.logicalId === "Orders")?.outputs,
          { Name: name, Arn: StreamARN },
        );
        assert.deepInclude(
          nodes.find((n) => n.key.logicalId === "Invoices")?.outputs,
          { ConsumerARN },
        );
        assert.deepInclude(
          nodes.find((n) => n.key.logicalId === "RequireTls")?.outputs,
          { ResourceArn: StreamARN },
        );

        const Data = yield* Schema.encodeEffect(Schema.StringFromBase64)(
          `order-${hours}`,
        );
        const { ShardId, SequenceNumber } = yield* kinesis.putRecord({
          StreamARN,
          PartitionKey: "invoices",
          Data,
        });

        const received = yield* kinesis
          .subscribeToShard({
            ConsumerARN,
            ShardId,
            StartingPosition: { Type: "AT_SEQUENCE_NUMBER", SequenceNumber },
          })
          .pipe(
            Stream.filter(
              (event) => event.eventType === "SubscribeToShardEvent",
            ),
            Stream.flatMap(({ payload }) =>
              Stream.fromIterable(payload.Records),
            ),
            Stream.runHead,
            Effect.flatMap(Effect.fromOption),
            Effect.timeout("45 seconds"),
          );

        assert.deepInclude(received, { SequenceNumber, Data });
      });

      yield* verify(24, "kinesis:GetRecords");

      const { outputs: updated } = yield* apply(48, "kinesis:PutRecord");

      assert.deepStrictEqual(updated, initial);

      yield* verify(48, "kinesis:PutRecord");

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      const missing = AwsServiceError.hasCode("ResourceNotFoundException");

      assert.isTrue(missing(yield* stream.pipe(Effect.flip)));
      assert.isTrue(missing(yield* consumer.pipe(Effect.flip)));
      assert.isTrue(missing(yield* policy.pipe(Effect.flip)));
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(streamingStack)),
  { tags: ["long"], timeout: 900_000 },
);
