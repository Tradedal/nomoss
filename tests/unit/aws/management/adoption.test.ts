import { assert, it } from "@effect/vitest";
import {
  adoptQueue,
  adoptRepository,
  adoptTopic,
} from "@nomoss/aws-provider/adoption";
import { AWSVPC } from "@nomoss/aws-provider/resources/ec2/vpc";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { makeECRClient } from "@nomoss/aws-sdk/ecr";
import { makeGetQueueAttributes } from "@nomoss/aws-sdk/sqs";
import { Boolean as Bool, Effect } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const account = "123456789012";
const queueArn = "arn:aws:sqs:us-east-1:123456789012:jobs";
const queueUrl = "https://sqs.us-east-1.amazonaws.com/123456789012/jobs";
const topicArn = "arn:aws:sns:us-east-1:123456789012:alerts";
const repositoryArn = "arn:aws:ecr:us-east-1:123456789012:repository/team/jobs";
const repositoryUri = "123456789012.dkr.ecr.us-east-1.amazonaws.com/team/jobs";

/**
 * The images stack needs both outputs before it can publish its configuration.
 * The SNS topic supplies its own read while ECR supports later policy updates.
 *
 * @see ../../../../docs/design/resource-operations.md (Adopt an existing AWS resource by ARN)
 */
it.effect(
  "A stack adopts a topic and repository, then locks image tags at the adopted URI",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;

      yield* aws.seedRepository(
        account,
        "team/jobs",
        repositoryArn,
        repositoryUri,
      );
      yield* aws.seedTopic(topicArn);

      const images = (locked: boolean) =>
        stacks.Stack(
          "images",
          Effect.gen(function* () {
            const repository = yield* adoptRepository({
              logicalId: "Images",
              arn: repositoryArn,
              props: Bool.match(locked, {
                onTrue: () => ({ ImageTagMutability: "IMMUTABLE" as const }),
                onFalse: () => ({}),
              }),
            });
            const topic = yield* adoptTopic({
              logicalId: "Alerts",
              arn: topicArn,
            });

            return () => ({
              uri: repository.RepositoryUri,
              topic: topic.TopicArn,
            });
          }),
        );

      const stack = yield* images(false);
      const result = yield* stacks.apply(stack);
      assert.deepStrictEqual(result.outputs, {
        uri: repositoryUri,
        topic: topicArn,
      });

      const refreshed = yield* stacks.reconcile(stack);
      assert.lengthOf(refreshed.resources, 2);
      assert.isFalse((yield* stacks.apply(stack)).applied);

      const updated = yield* stacks.apply(yield* images(true));
      const ecr = yield* makeECRClient;
      const live = yield* ecr.describeRepositories({
        repositoryNames: ["team/jobs"],
      });

      assert.strictEqual(updated.outputs.uri, repositoryUri);
      assert.strictEqual(
        live.repositories?.[0]?.imageTagMutability,
        "IMMUTABLE",
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "The stack updates an adopted queue and deletes it when the declaration disappears",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const state = yield* ResourceStateStore;
      const read = yield* makeGetQueueAttributes();

      yield* aws.seedQueue("jobs", {
        QueueArn: queueArn,
        VisibilityTimeout: "30",
      });

      const declare = (VisibilityTimeout: number) =>
        stacks.Stack(
          "jobs",
          Effect.gen(function* () {
            const queue = yield* adoptQueue({
              logicalId: "Jobs",
              arn: queueArn,
              props: { VisibilityTimeout },
            });

            return () => queue.QueueUrl;
          }),
        );

      const adopted = yield* stacks.apply(yield* declare(30));
      assert.strictEqual(adopted.outputs, queueUrl);

      yield* stacks.apply(yield* declare(60));

      const updated = yield* read({
        QueueUrl: queueUrl,
        AttributeNames: ["VisibilityTimeout"],
      });
      assert.strictEqual(updated.Attributes?.VisibilityTimeout, "60");

      const empty = yield* stacks.Stack(
        "jobs",
        Effect.succeed(() => undefined),
      );
      yield* stacks.apply(empty);

      const absent = yield* read({ QueueUrl: queueUrl }).pipe(Effect.flip);
      assert.propertyVal(absent, "code", "QueueDoesNotExist");
      assert.isEmpty(yield* state.loadResources("jobs"));
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "A queue URL that resolves to another ARN leaves the stack without ownership",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const state = yield* ResourceStateStore;

      yield* aws.seedQueue("jobs", { QueueArn: queueArn + "-other" });

      const stack = yield* stacks.Stack(
        "mismatch",
        adoptQueue({ logicalId: "Jobs", arn: queueArn }).pipe(
          Effect.map((queue) => () => queue.QueueUrl),
        ),
      );

      const failure = yield* stacks.apply(stack).pipe(Effect.flip);

      assert.include(failure.message, "different identity");
      assert.isEmpty(yield* state.loadResources("mismatch"));
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "Destroy releases a retained SNS topic for adoption by another stack",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;

      yield* aws.seedTopic(topicArn);

      const declare = (name: string) =>
        stacks.Stack(
          name,
          Effect.gen(function* () {
            const topic = yield* adoptTopic({
              logicalId: "Alerts",
              arn: topicArn,
              retainOnDelete: true,
            });

            return () => topic.TopicArn;
          }),
        );

      const original = yield* declare("alerts");
      yield* stacks.apply(original);
      yield* stacks.destroy(original);

      const next = yield* stacks.apply(yield* declare("notifications"));
      assert.strictEqual(next.outputs, topicArn);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "Enabling retention during VPC replacement keeps the original network available",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const network = (CidrBlock: string, retainOnDelete: boolean) =>
        stacks.Stack(
          "network",
          AWSVPC({
            logicalId: "Network",
            retainOnDelete,
            props: { CidrBlock },
          }).pipe(Effect.map((vpc) => () => vpc.VpcId)),
        );

      const original = yield* stacks.apply(
        yield* network("10.84.0.0/16", false),
      );
      const replacement = yield* stacks.apply(
        yield* network("10.85.0.0/16", true),
      );

      assert.notStrictEqual(replacement.outputs, original.outputs);
      const retained = yield* ec2.describeVpcs({ VpcIds: [original.outputs] });
      assert.strictEqual(retained.Vpcs?.[0]?.CidrBlock, "10.84.0.0/16");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "A stack can enable retention after creating a VPC and release it on removal",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const ec2 = yield* makeEC2Client;

      const network = (retainOnDelete: boolean) =>
        stacks.Stack(
          "network",
          Effect.gen(function* () {
            const vpc = yield* AWSVPC({
              logicalId: "Network",
              retainOnDelete,
              props: { CidrBlock: "10.84.0.0/16" },
            });

            return () => vpc.VpcId;
          }),
        );

      const created = yield* stacks.apply(yield* network(false));
      yield* stacks.apply(yield* network(true));

      const empty = yield* stacks.Stack(
        "network",
        Effect.succeed(() => undefined),
      );
      yield* stacks.apply(empty);

      const remaining = yield* ec2.describeVpcs({ VpcIds: [created.outputs] });
      assert.strictEqual(remaining.Vpcs?.[0]?.VpcId, created.outputs);
      assert.isEmpty(yield* state.loadResources("network"));
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
