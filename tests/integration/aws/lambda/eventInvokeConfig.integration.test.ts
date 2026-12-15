import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { makeSQSClient } from "@nomoss/aws-sdk/sqs";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Match, Schema } from "effect";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { AWSEventInvokeConfig } from "../../../../providers/aws/generated/resources/lambda/eventinvokeconfig.js";
import { AWSFunction } from "../../../../providers/aws/generated/resources/lambda/function.js";
import { AWSQueue } from "../../../../providers/aws/generated/resources/sqs/queue.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const qualifier = "$LATEST";

const useNotificationQueue = Effect.fn(
  "LambdaIntegration.useNotificationQueue",
)(function* () {
  const { name, stacks } = yield* openAwsIntegrationStack("messages");

  const declared = yield* stacks.Stack(
    name,
    AWSQueue({
      logicalId: "OperatorQueue",
      props: { QueueName: name },
    }).pipe(
      Effect.map((queue) => () => ({
        QueueUrl: queue.QueueUrl,
        Arn: queue.Arn,
      })),
    ),
  );

  const {
    outputs: { QueueUrl, Arn: arn },
  } = yield* stacks.apply(declared);

  const Arn = yield* Schema.decodeUnknownEffect(AwsArn)(arn);

  return { Arn, QueueUrl };
});

const declareWorker = Effect.fn("LambdaIntegration.declareWorker")(function* (
  name: string,
  destination: AwsArn,
  reporting: "failure" | "success" | "off",
) {
  const role = yield* AWSRole({
    logicalId: "WorkerRole",
    props: {
      RoleName: `${name}-exec`,
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "lambda.amazonaws.com" },
            Action: "sts:AssumeRole",
          },
        ],
      },
      Policies: [
        {
          PolicyName: "NotifyOperators",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: "sqs:SendMessage",
                Resource: destination,
              },
            ],
          },
        },
      ],
    },
  });

  const worker = yield* AWSFunction({
    logicalId: "Worker",
    props: {
      FunctionName: name,
      Role: role,
      Runtime: "nodejs24.x",
      Handler: "index.handler",
      Code: {
        ZipFile: 'exports.handler = async () => "complete";',
      },
    },
  });

  const reportTo = (
    DestinationConfig:
      | { readonly OnSuccess: { readonly Destination: AwsArn } }
      | { readonly OnFailure: { readonly Destination: AwsArn } },
  ) =>
    AWSEventInvokeConfig({
      logicalId: "OperatorNotifications",
      props: {
        FunctionName: worker,
        Qualifier: qualifier,
        MaximumRetryAttempts: 0,
        DestinationConfig,
      },
    });

  yield* Match.value(reporting).pipe(
    Match.when("failure", () =>
      reportTo({ OnFailure: { Destination: destination } }),
    ),
    Match.when("success", () =>
      reportTo({ OnSuccess: { Destination: destination } }),
    ),
    Match.when("off", () => Effect.void),
    Match.exhaustive,
  );

  return () => worker.Arn;
});

/**
 * The operator changes which invocation outcomes the worker reports. Removing
 * reporting leaves both the worker and the operator’s queue available.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-lambda-destinations/README.md (Invocation record)
 */
it.live(
  "A stack can change and remove worker notifications while keeping the worker and queue",
  () =>
    Effect.gen(function* () {
      const queue = yield* useNotificationQueue();
      const { name, stacks } = yield* openAwsIntegrationStack("notify");

      const lambda = yield* makeLambdaClient;
      const sqs = yield* makeSQSClient;

      const declare = (reporting: "failure" | "success" | "off") =>
        stacks.Stack(name, declareWorker(name, queue.Arn, reporting));

      const initial = yield* stacks.apply(yield* declare("failure"));
      const FunctionName = initial.outputs;

      const applied = yield* lambda.getFunctionEventInvokeConfig({
        FunctionName,
        Qualifier: qualifier,
      });

      assert.equal(
        applied.DestinationConfig?.OnFailure?.Destination,
        queue.Arn,
      );

      yield* stacks.apply(yield* declare("success"));

      const updated = yield* lambda.getFunctionEventInvokeConfig({
        FunctionName,
        Qualifier: qualifier,
      });

      assert.notOk(updated.DestinationConfig?.OnFailure?.Destination);

      assert.equal(
        updated.DestinationConfig?.OnSuccess?.Destination,
        queue.Arn,
      );

      yield* stacks.apply(yield* declare("off"));

      const removed = yield* lambda
        .getFunctionEventInvokeConfig({ FunctionName, Qualifier: qualifier })
        .pipe(Effect.flip);

      const worker = yield* lambda.getFunctionConfiguration({ FunctionName });

      const notifications = yield* sqs.getQueueAttributes({
        QueueUrl: queue.QueueUrl,
        AttributeNames: ["QueueArn"],
      });

      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(removed),
      );
      assert.equal(worker.FunctionArn, FunctionName);
      assert.equal(notifications.Attributes?.QueueArn, queue.Arn);
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
