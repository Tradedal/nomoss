import { assert, it } from "@effect/vitest";
import { makeSNSClient } from "@nomoss/aws-sdk/sns";
import { makeSQSClient } from "@nomoss/aws-sdk/sqs";
import { Effect, Schema } from "effect";
import { AWSSubscription } from "../../../../providers/aws/generated/resources/sns/subscription.js";
import { AWSTopic } from "../../../../providers/aws/generated/resources/sns/topic.js";
import { AWSQueue } from "../../../../providers/aws/generated/resources/sqs/queue.js";
import { AWSQueuePolicy } from "../../../../providers/aws/generated/resources/sqs/queuepolicy.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const channels = Effect.fn("channels")(function* (name: string) {
  const topic = yield* AWSTopic({
    logicalId: "Topic",
    props: { TopicName: name },
  });
  const primary = yield* AWSQueue({
    logicalId: "Primary",
    props: { QueueName: name },
  });
  const secondary = yield* AWSQueue({
    logicalId: "Secondary",
    props: { QueueName: `${name}-second` },
  });

  return () => ({
    TopicArn: topic.TopicArn,
    QueueUrl: primary.QueueUrl,
    Arn: primary.Arn,
    secondary: secondary.QueueUrl,
    secondaryArn: secondary.Arn,
  });
});

it.live(
  "Removing the SNS subscription from the stack stops delivery to the existing SQS queue",
  () =>
    Effect.gen(function* () {
      const sns = yield* makeSNSClient;
      const sqs = yield* makeSQSClient;
      const { name, stacks } = yield* openAwsIntegrationStack("sns");

      const resources = yield* stacks.Stack(name, channels(name));
      const {
        outputs: { TopicArn, QueueUrl, Arn, secondary, secondaryArn },
      } = yield* stacks.apply(resources);

      const access = yield* openAwsIntegrationStack("delivery");
      const policy = (Queues: readonly string[]) =>
        AWSQueuePolicy({
          logicalId: "Delivery",
          props: {
            Queues,
            PolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                {
                  Effect: "Allow",
                  Principal: { Service: "sns.amazonaws.com" },
                  Action: "sqs:SendMessage",
                  Resource: [Arn, secondaryArn],
                  Condition: { ArnEquals: { "aws:SourceArn": TopicArn } },
                },
              ],
            },
          },
        });

      const subscribe = (RawMessageDelivery: boolean) =>
        stacks.Stack(
          access.name,
          Effect.gen(function* () {
            yield* policy([QueueUrl, secondary]);

            const subscription = yield* AWSSubscription({
              logicalId: "Subscription",
              props: {
                TopicArn,
                Protocol: "sqs",
                Endpoint: Arn,
                RawMessageDelivery,
              },
            });

            return () => subscription.Arn;
          }),
        );

      const publish = Effect.fnUntraced(function* (
        Message: string,
        seconds: number,
      ) {
        yield* sns.publish({ TopicArn, Message });

        const result = yield* sqs.receiveMessage({
          QueueUrl,
          WaitTimeSeconds: seconds,
        });

        return result.Messages?.[0]?.Body;
      });

      const initial = yield* stacks.apply(yield* subscribe(false));
      const envelope = yield* publish("wrapped", 20);
      const received = yield* Schema.decodeUnknownEffect(
        Schema.fromJsonString(Schema.JsonObject),
      )(envelope);
      assert.strictEqual(received.Message, "wrapped");

      const updated = yield* stacks.apply(yield* subscribe(true));
      assert.strictEqual(updated.outputs, initial.outputs);
      assert.strictEqual(yield* publish("raw", 20), "raw");

      const detached = yield* stacks.Stack(
        access.name,
        policy([QueueUrl]).pipe(Effect.map((p) => () => p.Id)),
      );
      yield* stacks.apply(detached);

      const attributes = yield* sqs.getQueueAttributes({
        QueueUrl: secondary,
        AttributeNames: ["Policy"],
      });
      assert.isUndefined(attributes.Attributes?.Policy);
      assert.isUndefined(yield* publish("removed", 3));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  180_000,
);
