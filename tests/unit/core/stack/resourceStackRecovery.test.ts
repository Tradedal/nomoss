import { assert, describe, it } from "@effect/vitest";
import { AWSQueue } from "@nomoss/aws-provider/resources/sqs/queue";
import { Effect } from "effect";
import { ResourceCommandExecutionFailed } from "../../../../src/core/resource/resourceCommandPolicy.js";
import { ResourceGraphStore } from "../../../../src/core/resource/resourceGraphStore.js";
import {
  ResourceActionResultExpected,
  ResourceOperationInProgress,
} from "../../../../src/core/stack/resourceStackLifecycle.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import {
  queueDeploymentRuntime,
  queueResources,
} from "../../../support/queueStackFixture.js";

const queueRecoveryResources = Effect.fnUntraced(function* () {
  const operations = yield* ResourceStackOperations;
  const graph = yield* ResourceGraphStore;

  const outputs = yield* queueResources(30);

  yield* AWSQueue({
    logicalId: "Prerequisite",
    props: { QueueName: "prerequisite" },
  });
  yield* AWSQueue({ logicalId: "Failing", props: { QueueName: "failing" } });

  yield* graph.addDependency(
    { logicalId: "Prerequisite" },
    { logicalId: "Orders" },
    {
      kind: "property",
      property: ["Tags", "0", "Value"],
      sourceProperty: "QueueUrl",
    },
  );

  yield* operations.requireBefore(
    { logicalId: "Orders" },
    { logicalId: "Failing" },
    "Orders uses the prerequisite before the final queue is created",
  );

  return outputs;
});

const deployQueues = Effect.fnUntraced(function* (stackName: string) {
  const operations = yield* ResourceStackOperations;

  const declared = yield* operations.Stack(stackName, queueResources(30));
  yield* operations.apply(declared);

  return declared;
});

describe("Queue recovery", () => {
  it.effect(
    "A queue update keeps the last applied settings when the provider reports deletion",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;

        yield* deployQueues("queue-reply");

        const desired = yield* operations.Stack(
          "queue-reply",
          queueResources(30, 61),
        );

        const failure = yield* operations.apply(desired).pipe(Effect.flip);

        assert.instanceOf(failure, ResourceActionResultExpected);

        const retry = yield* operations.planPrepared(desired);

        assert.nestedPropertyVal(
          retry.state.resources.find(({ key }) => key.logicalId === "Orders"),
          "props.VisibilityTimeout",
          30,
        );
        assert.include(
          retry.plan.createOrUpdate
            .flat()
            .map(({ node }) => node.key.logicalId),
          "Orders",
        );
      }).pipe(Effect.provide(queueDeploymentRuntime)),
  );

  it.effect(
    "A failed deploy can retry without recreating a queue that Orders now uses",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;

        yield* deployQueues("queue-recovery");

        const desired = yield* operations.Stack(
          "queue-recovery",
          queueRecoveryResources(),
        );

        const failure = yield* operations.apply(desired).pipe(Effect.flip);

        assert.instanceOf(failure, ResourceCommandExecutionFailed);

        const retry = yield* operations.planPrepared(desired);

        assert.include(
          retry.state.resources.map(({ key }) => key.logicalId),
          "Prerequisite",
        );
        assert.deepStrictEqual(
          retry.plan.createOrUpdate
            .flat()
            .map(({ node }) => node.key.logicalId),
          ["Failing"],
        );
      }).pipe(Effect.provide(queueDeploymentRuntime)),
  );

  it.effect(
    "If destroy fails to remove the Receipts queue, apply reports the unfinished removal and a second destroy removes the queue",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;

        const declared = yield* deployQueues("queue-teardown");

        const failedRemoval = yield* operations
          .destroy(declared)
          .pipe(Effect.flip);

        assert.instanceOf(failedRemoval, ResourceCommandExecutionFailed);

        const rejected = yield* operations.apply(declared).pipe(Effect.flip);

        assert.instanceOf(rejected, ResourceOperationInProgress);
        assert.propertyVal(rejected, "logicalId", "Receipts");

        const removed = yield* operations.destroy(declared);
        const remaining = yield* operations.planDestroyPrepared(declared);

        assert.isTrue(removed.destroyed);
        assert.isEmpty(remaining.plan.destroy);
      }).pipe(Effect.provide(queueDeploymentRuntime)),
  );
});
