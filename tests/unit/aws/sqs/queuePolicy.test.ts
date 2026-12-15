import { assert, it } from "@effect/vitest";
import { Effect } from "effect";
import { AWSQueuePolicy } from "../../../../providers/aws/generated/resources/sqs/queuepolicy.js";
import { ResourceCommandExecutionFailed } from "../../../../src/core/resource/resourceCommandPolicy.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { awsResourceTestLayer } from "../../../support/awsResourceTestLayer.js";

it.effect(
  "Applying an SQS QueuePolicy reports that native management is unsupported",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const stack = yield* stacks.Stack(
        "unsupported-aws-queue-policy",
        AWSQueuePolicy({
          logicalId: "QueuePolicy",
          props: {
            Queues: [
              "https://sqs.us-east-1.amazonaws.com/111122223333/reports",
            ],
            PolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                {
                  Effect: "Allow",
                  Principal: {
                    AWS: "arn:aws:iam::111122223333:role/report-writer",
                  },
                  Action: "sqs:SendMessage",
                  Resource: "arn:aws:sqs:us-east-1:111122223333:reports",
                },
              ],
            },
          },
        }).pipe(Effect.map((policy) => () => policy.Id)),
      );

      const failure = yield* stacks.apply(stack).pipe(
        Effect.flip,
        Effect.filterOrFail(
          (failure) => failure instanceof ResourceCommandExecutionFailed,
          (failure) => failure,
        ),
      );

      assert.propertyVal(failure.cause, "_tag", "ResourceCommandUnsupported");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
