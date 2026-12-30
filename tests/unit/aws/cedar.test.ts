import { assert, it } from "@effect/vitest";
import {
  AWSQueue,
  AWSQueueResourceSchema,
} from "@nomoss/aws-provider/resources/sqs/queue";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { makeDeleteQueue, makeSQSClient } from "@nomoss/aws-sdk/sqs";
import { Effect, Fiber, Layer, Ref } from "effect";
import { TestClock } from "effect/testing";
import { AWSVPC } from "../../../providers/aws/generated/resources/ec2/vpc.js";
import { AWSAccountResourceSchema } from "../../../providers/aws/generated/resources/organizations/account.js";
import {
  cedarPolicyLayer,
  resourcePolicyLayer,
} from "../../../src/core/cedar.js";
import {
  ResourceStackOperations,
  ResourceStateStore,
} from "../../../src/core/index.js";
import { resourceStateStoreBaseLayer } from "../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../../support/awsResourceTestLayer.js";
import { deploymentPolicy } from "../../support/resourcePolicy.js";

const account = "123456789012";
const stack = "orders";
const QueueUrl = `https://sqs.us-east-1.amazonaws.com/${account}/orders`;
const Arn = `arn:aws:sqs:us-east-1:${account}:orders`;
const runtime = deploymentPolicy("prod").pipe(
  Layer.provideMerge(awsResourceTestLayer),
);

const orders = Effect.fnUntraced(function* () {
  const fixture = yield* AwsResponseFixture;
  yield* fixture.seedQueue("orders", { QueueArn: Arn });
  const store = yield* ResourceStateStore;
  yield* store.saveResources(stack, [
    {
      key: { logicalId: "Orders" },
      schema: AWSQueueResourceSchema,
      props: { QueueName: "orders" },
      outputs: { QueueUrl, Arn },
      lifecycle: { protected: false },
    },
  ]);
  return {
    fixture,
    store,
    sqs: yield* makeSQSClient,
    stacks: yield* ResourceStackOperations,
  };
});

it.effect(
  "Production keeps ownership of a locked queue across removal, replacement, teardown and direct SDK calls",
  () =>
    Effect.gen(function* () {
      const { fixture, store, sqs, stacks } = yield* orders();
      const protectedQueue = yield* stacks.Stack(
        stack,
        AWSQueue({
          logicalId: "Orders",
          lifecycle: { protected: true },
          props: { QueueName: "orders" },
        }).pipe(Effect.map((queue) => () => queue.QueueUrl)),
      );
      yield* stacks.apply(protectedQueue);
      const before = yield* store.readSavedStates(stack);
      const removed = yield* stacks.Stack(
        stack,
        Effect.succeed(() => undefined),
      );
      const denial = yield* Effect.flip(stacks.planPrepared(removed));
      assert.match(String(denial), /preventDestroy/);
      yield* Effect.flip(stacks.destroy(removed));

      const replaced = yield* stacks.Stack(
        stack,
        AWSQueue({
          logicalId: "Orders",
          lifecycle: { protected: false },
          props: { QueueName: "new-orders" },
        }).pipe(Effect.map((queue) => () => queue.QueueUrl)),
      );
      assert.match(
        String(yield* Effect.flip(stacks.apply(replaced))),
        /preventDestroy/,
      );

      const unlocked = yield* stacks.Stack(
        stack,
        AWSQueue({
          logicalId: "Orders",
          props: { QueueName: "orders" },
          retainOnDelete: true,
        }).pipe(Effect.map((queue) => () => queue.QueueUrl)),
      );
      assert.match(
        String(yield* Effect.flip(stacks.apply(unlocked))),
        /clear deletion protection/,
      );
      const remove = yield* makeDeleteQueue();
      assert.match(
        String(yield* Effect.flip(remove({ QueueUrl }))),
        /preventDestroy/,
      );
      assert.match(
        String(yield* Effect.flip(sqs.deleteQueue({ QueueUrl }))),
        /preventDestroy/,
      );
      assert.deepStrictEqual(yield* store.readSavedStates(stack), before);
      assert.strictEqual(yield* Ref.get(fixture.queueDeletes), 0);
      assert.strictEqual(
        (yield* sqs.getQueueUrl({ QueueName: "orders" })).QueueUrl,
        QueueUrl,
      );
    }).pipe(Effect.provide(runtime)),
);

it.effect(
  "Production protects both queues when a deployment reopens an interrupted replacement",
  () =>
    Effect.gen(function* () {
      const fixture = yield* AwsResponseFixture;
      const sqs = yield* makeSQSClient;
      const stacks = yield* ResourceStackOperations;
      const original = {
        key: { logicalId: "Orders" },
        schema: AWSQueueResourceSchema,
        props: { QueueName: "orders" },
        outputs: { QueueUrl, Arn },
        lifecycle: { protected: true },
      };
      const replacement = {
        ...original,
        generation: 1,
        props: { QueueName: "orders-next" },
        outputs: { QueueUrl: `${QueueUrl}-next`, Arn: `${Arn}-next` },
      };

      yield* fixture.seedQueue("orders", { QueueArn: Arn });
      yield* fixture.seedQueue("orders-next", {
        QueueArn: replacement.outputs.Arn,
      });
      yield* ResourceStateStore.use((store) =>
        store.saveResourceStates(stack, [
          {
            _tag: "Deleting",
            node: original,
            startedAt: "2026-01-01T00:01:00Z",
          },
          {
            _tag: "Created",
            node: replacement,
            completedAt: "2026-01-01T00:00:00Z",
          },
        ]),
      ).pipe(Effect.provide(resourceStateStoreBaseLayer, { local: true }));

      const removal = yield* stacks.Stack(
        stack,
        Effect.succeed(() => undefined),
      );
      assert.match(
        String(yield* Effect.flip(stacks.destroy(removal))),
        /preventDestroy/,
      );

      yield* Effect.forEach(
        [original, replacement],
        Effect.fnUntraced(function* ({ outputs, props }) {
          const denial = yield* Effect.flip(
            sqs.deleteQueue({ QueueUrl: outputs.QueueUrl }),
          );
          assert.match(String(denial), /preventDestroy/);
          assert.strictEqual(
            (yield* sqs.getQueueUrl(props)).QueueUrl,
            outputs.QueueUrl,
          );
        }),
      );
      assert.strictEqual(yield* Ref.get(fixture.queueDeletes), 0);
    }).pipe(Effect.provide(runtime)),
);

it.effect(
  "A direct delete needs a known identity and permits an unprotected resource",
  () =>
    Effect.gen(function* () {
      const { fixture, sqs } = yield* orders();
      yield* Effect.flip(sqs.deleteQueue({ QueueUrl: QueueUrl + "-unknown" }));
      assert.strictEqual(yield* Ref.get(fixture.queueDeletes), 0);
      yield* sqs.deleteQueue({ QueueUrl });
      assert.strictEqual(yield* Ref.get(fixture.queueDeletes), 1);
      yield* Effect.flip(sqs.getQueueUrl({ QueueName: "orders" }));
    }).pipe(Effect.provide(runtime)),
);

it.effect(
  "A lock saved during retry backoff prevents a second delete request",
  () =>
    Effect.gen(function* () {
      const { fixture, store, sqs } = yield* orders();
      yield* fixture.failNextDelete;
      const pending = yield* sqs
        .deleteQueue({ QueueUrl })
        .pipe(Effect.flip, Effect.forkChild);
      yield* fixture.rejectedDelete;

      const [queue] = store.ownedResources(yield* store.readSavedStates(stack));
      yield* store.saveResources(stack, [
        { ...queue, lifecycle: { protected: true } },
      ]);
      yield* TestClock.adjust("5 seconds");

      assert.match(String(yield* Fiber.join(pending)), /preventDestroy/);
      assert.strictEqual(yield* Ref.get(fixture.queueDeletes), 1);
      assert.strictEqual(
        (yield* sqs.getQueueUrl({ QueueName: "orders" })).QueueUrl,
        QueueUrl,
      );
    }).pipe(Effect.provide(runtime)),
);

const networkDeclaration = (isProtected: boolean) =>
  AWSVPC({
    logicalId: "Network",
    lifecycle: { protected: isProtected },
    props: { CidrBlock: "10.78.0.0/16" },
  }).pipe(Effect.map((vpc) => () => ({ VpcId: vpc.VpcId })));

const network = Effect.fnUntraced(function* () {
  const stacks = yield* ResourceStackOperations;
  const deployment = yield* stacks.Stack("network", networkDeclaration(true));
  const { outputs } = yield* stacks.apply(deployment);
  return { deployment, stacks, outputs };
});

it.effect(
  "Production blocks deletion of a protected network through the stack and the EC2 client",
  () =>
    Effect.gen(function* () {
      const { deployment, stacks, outputs } = yield* network();
      const ec2 = yield* makeEC2Client;
      assert.match(
        String(yield* Effect.flip(stacks.destroy(deployment))),
        /preventDestroy/,
      );
      const reviewed = yield* stacks
        .planDestroyPrepared(deployment)
        .pipe(Effect.provide(deploymentPolicy("dev")));
      assert.match(
        String(yield* Effect.flip(stacks.destroyPrepared(reviewed))),
        /preventDestroy/,
      );
      assert.match(
        String(yield* Effect.flip(ec2.deleteVpc(outputs))),
        /preventDestroy/,
      );
      const { Vpcs } = yield* ec2.describeVpcs({ VpcIds: [outputs.VpcId] });
      assert.strictEqual(Vpcs?.[0]?.VpcId, outputs.VpcId);
    }).pipe(Effect.provide(runtime)),
);

it.effect(
  "Production permits deletion only after an update saves the change in protection",
  () =>
    Effect.gen(function* () {
      const { stacks, outputs } = yield* network();
      const ec2 = yield* makeEC2Client;
      const edited = yield* stacks.Stack("network", networkDeclaration(false));
      yield* stacks.planPrepared(edited);
      assert.match(
        String(yield* Effect.flip(stacks.destroy(edited))),
        /preventDestroy/,
      );
      assert.match(
        String(yield* Effect.flip(ec2.deleteVpc(outputs))),
        /preventDestroy/,
      );

      const updated = yield* stacks.apply(edited);
      assert.strictEqual(updated.outputs.VpcId, outputs.VpcId);
      assert.isTrue((yield* stacks.destroy(edited)).destroyed);
    }).pipe(Effect.provide(runtime)),
);

it.effect("The same marked network can be destroyed in dev", () =>
  Effect.gen(function* () {
    const { deployment, stacks } = yield* network();
    const result = yield* stacks.destroy(deployment);
    assert.isTrue(result.destroyed);
  }).pipe(
    Effect.provide(
      deploymentPolicy("dev").pipe(Layer.provideMerge(awsResourceTestLayer)),
    ),
  ),
);

it.effect(
  "Production blocks closing a protected member account while allowing an account status check",
  () =>
    Effect.gen(function* () {
      const store = yield* ResourceStateStore;
      const aws = yield* makeOrganizationsClient;
      const AccountId = "111122223333";

      yield* store.saveResources("organization", [
        {
          key: { logicalId: "Reports" },
          schema: AWSAccountResourceSchema,
          props: { AccountName: "Reports", Email: "reports@example.com" },
          outputs: { AccountId },
          lifecycle: { protected: true },
        },
      ]);

      const denial = yield* Effect.flip(aws.closeAccount({ AccountId }));
      assert.match(
        String(denial),
        /Policy "preventDestroy" blocks deletion of resource "Reports" in the "prod" environment\./,
      );
      const { Account } = yield* aws.describeAccount({ AccountId });
      assert.strictEqual(Account?.State, "ACTIVE");
    }).pipe(Effect.provide(runtime)),
);

it.effect(
  "The application can prohibit deletion of an unmarked resource by changing only its policy files",
  () =>
    Effect.gen(function* () {
      const { sqs, fixture } = yield* orders();
      const freeze = resourcePolicyLayer("prod").pipe(
        Layer.provide(
          cedarPolicyLayer({
            schema: "policies/resource.cedarschema",
            policies: {
              allowDelete: "policies/allow-delete.cedar",
              freeze: "tests/support/freeze.cedar",
            },
          }),
        ),
      );

      const remove = sqs.deleteQueue({ QueueUrl });
      assert.match(
        String(yield* Effect.flip(remove.pipe(Effect.provide(freeze)))),
        /freeze/,
      );
      assert.strictEqual(yield* Ref.get(fixture.queueDeletes), 0);
      yield* remove;
      yield* Effect.flip(sqs.getQueueUrl({ QueueName: "orders" }));
    }).pipe(Effect.provide(runtime)),
);
