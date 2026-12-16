import { assert, it } from "@effect/vitest";
import { makeSNSClient } from "@nomoss/aws-sdk/sns";
import { Effect, Schema } from "effect";
import { AWSTopic } from "../../../../providers/aws/generated/resources/sns/topic.js";
import { AWSTopicInlinePolicy } from "../../../../providers/aws/generated/resources/sns/topicinlinepolicy.js";
import { AWSTopicPolicy } from "../../../../providers/aws/generated/resources/sns/topicpolicy.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const channels = Effect.fnUntraced(function* () {
  const alerts = yield* AWSTopic({ logicalId: "Alerts", props: {} });
  const audit = yield* AWSTopic({ logicalId: "Audit", props: {} });

  return () => ({ alerts: alerts.TopicArn, audit: audit.TopicArn });
});

it.live(
  "Destroying the SNS policy stack restores the original permissions on both topics",
  () =>
    Effect.gen(function* () {
      const sns = yield* makeSNSClient;
      const { name, stacks, aws } = yield* openAwsIntegrationStack("topics");

      const topics = yield* stacks.Stack(name, channels());
      const {
        outputs: { alerts, audit },
      } = yield* stacks.apply(topics);

      const read = (TopicArn: string) =>
        sns
          .getTopicAttributes({ TopicArn })
          .pipe(
            Effect.flatMap(({ Attributes }) =>
              Schema.decodeUnknownEffect(
                Schema.fromJsonString(Schema.JsonObject),
              )(Attributes?.Policy),
            ),
          );
      const original = yield* Effect.all([read(alerts), read(audit)]);

      const access = yield* openAwsIntegrationStack("topic-access");
      const document = (Resource: string) => ({
        Version: "2012-10-17",
        Id: "PublisherAccess",
        Statement: [
          {
            Effect: "Allow",
            Principal: { AWS: `arn:${aws.partition}:iam::${aws.account}:root` },
            Action: "SNS:Publish",
            Resource,
          },
        ],
      });

      const permissions = yield* stacks.Stack(
        access.name,
        Effect.all([
          AWSTopicInlinePolicy({
            logicalId: "AlertsAccess",
            props: { TopicArn: alerts, PolicyDocument: document(alerts) },
          }),
          AWSTopicPolicy({
            logicalId: "AuditAccess",
            props: { Topics: [audit], PolicyDocument: document(audit) },
          }),
        ]).pipe(Effect.map(() => () => undefined)),
      );

      yield* stacks.apply(permissions);
      assert.strictEqual((yield* read(alerts)).Id, "PublisherAccess");
      assert.strictEqual((yield* read(audit)).Id, "PublisherAccess");

      yield* stacks.destroy(permissions);
      assert.deepStrictEqual(
        yield* Effect.all([read(alerts), read(audit)]),
        original,
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  120_000,
);
