import { makeSNSClient } from "@nomoss/aws-sdk/sns";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Match, Option, Schema } from "effect";
import { AWSTopicInlinePolicyRequestSchema } from "../../generated/resources/sns/topicinlinepolicy.js";
import { AWSTopicPolicyRequestSchema } from "../../generated/resources/sns/topicpolicy.js";
import { attributePolicy } from "../attributePolicy.js";
import { policyDocument } from "../iam/policyDocument.js";

/**
 * SNS uses the same Policy attribute for a single topic and for each
 * member of a topic list. A detached topic regains its prior policy.
 *
 * @see ../../../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (GetTopicAttributes and SetTopicAttributes)
 */
export class SnsTopicPolicy extends Context.Service<SnsTopicPolicy>()(
  "@nomoss/aws-provider/management/sns/topicPolicy/SnsTopicPolicy",
  {
    make: Effect.gen(function* () {
      const sns = yield* makeSNSClient;

      return yield* attributePolicy({
        declaration: Schema.Union([
          AWSTopicPolicyRequestSchema,
          AWSTopicInlinePolicyRequestSchema,
        ]),
        canAttach: (current) =>
          Option.exists(
            Schema.decodeOption(policyDocument)(current),
            (policy) => policy.Id === "__default_policy_ID",
          ),
        targets: (props) =>
          Match.value(props).pipe(
            Match.when({ Topics: Match.defined }, ({ Topics }) => Topics),
            Match.orElse(({ TopicArn }) => [TopicArn]),
          ),
        read: Effect.fnUntraced(function* (target: string) {
          const TopicArn = yield* Schema.decodeUnknownEffect(AwsArn)(target);
          const { Attributes } = yield* sns.getTopicAttributes({ TopicArn });

          return yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
            Attributes?.Policy,
          );
        }),
        write: (TopicArn, AttributeValue) =>
          sns.setTopicAttributes({
            TopicArn,
            AttributeName: "Policy",
            AttributeValue,
          }),
        missing: AwsServiceError.hasCode("NotFound", "NotFoundException"),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(SnsTopicPolicy, SnsTopicPolicy.make);
}
