import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { makeSQSClient } from "@nomoss/aws-sdk/sqs";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Option } from "effect";
import { AWSCodeSigningConfig } from "../../providers/aws/generated/resources/lambda/codesigningconfig.js";
import { AWSEventSourceMapping } from "../../providers/aws/generated/resources/lambda/eventsourcemapping.js";
import { AWSFunction } from "../../providers/aws/generated/resources/lambda/function.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import {
  AwsResponseFixture,
  advanceAwsFixtureClock,
  awsLambdaResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

const queueArn = "arn:aws:sqs:us-east-1:123456789012:report-jobs";

const runtime = {
  Role: "arn:aws:iam::123456789012:role/report-worker",
  Runtime: "nodejs24.x",
  Handler: "index.handler",
  Code: { ZipFile: 'exports.handler = async () => "report";' },
} as const;

const queueWorker = Effect.fnUntraced(function* (
  enabled: Option.Option<boolean>,
) {
  const worker = yield* AWSFunction({
    logicalId: "Worker",
    props: { ...runtime, FunctionName: "report-worker" },
  });
  const mapping = yield* Effect.transposeOption(
    Option.map(enabled, (Enabled) =>
      AWSEventSourceMapping({
        logicalId: "PollReports",
        props: { EventSourceArn: queueArn, FunctionName: worker, Enabled },
      }),
    ),
  );

  return () => ({
    workerArn: worker.Arn,
    mappingId: Option.map(mapping, ({ Id }) => Id),
  });
});

it.effect(
  "Pausing and disconnecting the queue worker preserves the queue and function",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const lambda = yield* makeLambdaClient;
      const sqs = yield* makeSQSClient;
      const fixture = yield* AwsResponseFixture;
      yield* fixture.seedQueue("report-jobs", { QueueArn: queueArn });
      const queue = sqs.getQueueUrl({ QueueName: "report-jobs" });
      const { QueueUrl } = yield* queue;
      const name = "report-queue-worker";
      const active = yield* stacks.Stack(name, queueWorker(Option.some(true)));
      const { outputs: original } = yield* stacks.apply(active);
      const UUID = yield* Effect.fromOption(original.mappingId);
      const read = lambda.getEventSourceMapping({ UUID });

      assert.strictEqual((yield* read).State, "Enabled");

      const paused = yield* stacks.Stack(name, queueWorker(Option.some(false)));
      const { outputs: pausedWorker } = yield* stacks.apply(paused);
      assert.strictEqual(
        yield* Effect.fromOption(pausedWorker.mappingId),
        UUID,
      );
      assert.strictEqual((yield* read).State, "Disabled");

      const detached = yield* stacks.Stack(name, queueWorker(Option.none()));
      yield* stacks.apply(detached);
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(
          yield* Effect.flip(read),
        ),
      );
      assert.strictEqual(
        (yield* lambda.getFunctionConfiguration({
          FunctionName: original.workerArn,
        })).FunctionArn,
        original.workerArn,
      );
      assert.strictEqual((yield* queue).QueueUrl, QueueUrl);

      yield* stacks.destroy(detached);
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);

const signingWorker = Effect.fnUntraced(function* (policy: "Warn" | "Enforce") {
  const signing = yield* AWSCodeSigningConfig({
    logicalId: "ApprovedReportsPublisher",
    props: {
      AllowedPublishers: {
        SigningProfileVersionArns: [
          "arn:aws:signer:us-east-1:123456789012:/signing-profiles/Reports/0123456789",
        ],
      },
      CodeSigningPolicies: { UntrustedArtifactOnDeployment: policy },
    },
  });
  const worker = yield* AWSFunction({
    logicalId: "Worker",
    props: {
      ...runtime,
      FunctionName: "signed-report-worker",
      CodeSigningConfigArn: signing,
    },
  });

  return () => ({
    configArn: signing.CodeSigningConfigArn,
    workerArn: worker.Arn,
  });
});

it.effect(
  "A function keeps its signing configuration when the stack requires trusted packages",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const lambda = yield* makeLambdaClient;
      const name = "signed-report-worker";
      const warning = yield* stacks.Stack(name, signingWorker("Warn"));
      const { outputs: original } = yield* stacks.apply(warning);
      const attachment = lambda.getFunctionCodeSigningConfig({
        FunctionName: original.workerArn,
      });
      const configuration = lambda.getCodeSigningConfig({
        CodeSigningConfigArn: original.configArn,
      });

      assert.strictEqual(
        (yield* attachment).CodeSigningConfigArn,
        original.configArn,
      );
      assert.strictEqual(
        (yield* configuration).CodeSigningConfig.CodeSigningPolicies
          .UntrustedArtifactOnDeployment,
        "Warn",
      );

      const enforced = yield* stacks.Stack(name, signingWorker("Enforce"));
      const { outputs: updated } = yield* stacks.apply(enforced);
      assert.strictEqual(updated.workerArn, original.workerArn);
      assert.strictEqual(
        (yield* attachment).CodeSigningConfigArn,
        original.configArn,
      );
      assert.strictEqual(
        (yield* configuration).CodeSigningConfig.CodeSigningPolicies
          .UntrustedArtifactOnDeployment,
        "Enforce",
      );

      yield* stacks.destroy(enforced);
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(
          yield* Effect.flip(configuration),
        ),
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);
