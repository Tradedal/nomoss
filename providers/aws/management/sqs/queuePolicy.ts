import { makeSQSClient } from "@nomoss/aws-sdk/sqs";
import { AwsArnFromString, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Schema } from "effect";
import { ResourceIdentityMismatch } from "nomoss/core/resource/model";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSQueuePolicyRequestSchema } from "../../generated/resources/sqs/queuepolicy.js";
import { attributePolicy } from "../attributePolicy.js";

const queueAttributes = Schema.Struct({
  QueueArn: AwsArnFromString,
  Policy: Schema.String.pipe(Schema.withDecodingDefaultKey(Effect.succeed(""))),
});

const missing = AwsServiceError.hasCode(
  "AWS.SimpleQueueService.NonExistentQueue",
  "QueueDoesNotExist",
);

/**
 * A queue URL can refer to another account. The queue ARN returned with
 * its policy must belong to the stack before a write can change access.
 *
 * @see ../../../../refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (GetQueueAttributes and SetQueueAttributes)
 */
export class SqsQueuePolicyAttachment extends Context.Service<SqsQueuePolicyAttachment>()(
  "@nomoss/aws-provider/management/sqs/queuePolicy/SqsQueuePolicyAttachment",
  {
    make: Effect.gen(function* () {
      const sqs = yield* makeSQSClient;
      const environment = yield* AwsEnvironment;
      const resolve = yield* Effect.cached(environment.resolve());

      return yield* attributePolicy({
        declaration: AWSQueuePolicyRequestSchema,
        targets: ({ Queues }) => Queues,
        canAttach: (current) => current === "",
        read: Effect.fnUntraced(function* (QueueUrl: string) {
          const { Attributes } = yield* sqs.getQueueAttributes({
            QueueUrl,
            AttributeNames: ["QueueArn", "Policy"],
          });

          const { QueueArn: arn, Policy } =
            yield* Schema.decodeUnknownEffect(queueAttributes)(Attributes);
          const aws = yield* resolve;
          const expected = yield* environment.formatArn(aws, {
            service: "sqs",
            resource: arn.resource,
          });
          const actual = yield* Schema.encodeEffect(AwsArnFromString)(arn);

          yield* Effect.fail(
            new ResourceIdentityMismatch({
              property: "QueueArn",
              expected,
              actual,
            }),
          ).pipe(Effect.when(Effect.succeed(expected !== actual)));

          return Policy;
        }),
        write: (QueueUrl, Policy) =>
          sqs.setQueueAttributes({ QueueUrl, Attributes: { Policy } }),
        missing,
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SqsQueuePolicyAttachment,
    SqsQueuePolicyAttachment.make,
  );
}
