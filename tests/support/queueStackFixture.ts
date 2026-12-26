import { NodeFileSystem, NodePath } from "@effect/platform-node";
import { AWSQueue } from "@nomoss/aws-provider/resources/sqs/queue";
import {
  ConfigProvider,
  Context,
  Deferred,
  Effect,
  Latch,
  Layer,
  Match,
  Option,
  Ref,
} from "effect";
import { KeyValueStore } from "effect/persistence";
import { TestConsole } from "effect/testing";
import {
  type ResourceCommand,
  ResourceCommandResult,
  ResourceCommandUnsupported,
} from "../../src/core/resource/lifecycle.js";
import {
  ResourceCommandExecutionFailed,
  ResourceCommandPolicy,
} from "../../src/core/resource/resourceCommandPolicy.js";
import { resourceStackRuntimeLayer } from "../../src/core/runtime/stackRuntimeLayer.js";
import { resourceStackOperationsLayer } from "../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../src/core/state/stateSecretService.js";

const queues = ["Orders", "Invoices", "Dispatch", "Exports", "Receipts"];

/**
 * The QueueResponses service lets the progress test delay all five queue
 * requests while the terminal displays "create running". The latch starts
 * open so tests that need an existing stack can deploy it immediately.
 *
 * @see ../../refs/effect/packages/effect/src/Latch.ts (make, close and open)
 */
export const QueueResponses = Context.Service<Latch.Latch>(
  "nomoss/tests/QueueResponses",
);

const queueProvider = Layer.effect(
  ResourceCommandPolicy,
  Effect.gen(function* () {
    const started = yield* Ref.make(0);
    const allStarted = yield* Deferred.make<void>();
    const responses = yield* QueueResponses;
    const receiptsRemovalFailed = yield* Ref.make(false);

    const createQueue = Effect.fnUntraced(function* ({
      decision: { node },
    }: Extract<ResourceCommand, { _tag: "Apply" }>) {
      // The createQueue helper requires all five independent requests to reach
      // the provider before any can finish. A limit below five would prevent
      // the last request from ever starting.
      const requests = yield* Ref.updateAndGet(started, (count) => count + 1);

      yield* Deferred.succeed(allStarted, undefined).pipe(
        Effect.when(Effect.succeed(requests === queues.length)),
      );

      yield* Deferred.await(allStarted);
      yield* responses.await;

      return ResourceCommandResult.Created({
        node: {
          ...node,
          cloudControlIdentifier: `${node.key.logicalId.toLowerCase()}-id`,
          outputs: {
            QueueUrl: `https://sqs.example/${node.key.logicalId}`,
            Arn: `arn:aws:sqs:us-east-1:111122223333:${node.key.logicalId}`,
          },
        },
      });
    });

    return {
      execute: (command) =>
        Match.value(command).pipe(
          Match.when(
            {
              _tag: "Apply",
              decision: {
                _tag: "Update",
                node: {
                  key: { logicalId: "Orders" },
                  props: { VisibilityTimeout: 61 },
                },
              },
            },
            ({ decision: { node } }) =>
              Effect.succeed(ResourceCommandResult.Deleted({ node })),
          ),

          Match.when(
            {
              _tag: "Apply",
              decision: {
                _tag: "Create",
                node: { key: { logicalId: "Failing" } },
              },
            },
            (command) =>
              Effect.fail(
                new ResourceCommandExecutionFailed({
                  command,
                  cause: {
                    _tag: "QueueCreationUnavailable",
                    message: "Temporary queue creation failure",
                  },
                }),
              ),
          ),

          Match.when(
            { _tag: "Apply", decision: { _tag: "Update" } },
            ({ decision: { node, current } }) =>
              Effect.succeed(
                ResourceCommandResult.Updated({
                  node: { ...current, props: node.props },
                }),
              ),
          ),

          Match.when(
            { _tag: "Apply", decision: { _tag: "Destroy" } },
            (command) =>
              Effect.gen(function* () {
                const { node } = command.decision;
                const shouldFail = node.key.logicalId === "Receipts";

                const failedBefore = yield* Ref.getAndSet(
                  receiptsRemovalFailed,
                  true,
                ).pipe(Effect.when(Effect.succeed(shouldFail)));

                yield* Effect.fail(
                  new ResourceCommandExecutionFailed({
                    command,
                    cause: {
                      _tag: "QueueRemovalUnavailable",
                      message: "Temporary queue removal failure",
                    },
                  }),
                ).pipe(
                  Effect.when(
                    Effect.succeed(Option.contains(failedBefore, false)),
                  ),
                );

                return ResourceCommandResult.Destroyed({ node });
              }),
          ),

          Match.tag("Apply", createQueue),
          Match.orElse(() =>
            Effect.fail(
              new ResourceCommandExecutionFailed({
                command,
                cause: new ResourceCommandUnsupported({ command }),
              }),
            ),
          ),
        ),
    };
  }),
);

/**
 * The queueResources function declares five independent queues. A separate
 * timeout for Orders lets the test change that queue without changing the
 * declared timeout of any queue that depends on it.
 */
export const queueResources = Effect.fnUntraced(function* (
  visibilityTimeout: number,
  ordersVisibilityTimeout = visibilityTimeout,
) {
  const resources = yield* Effect.forEach(queues, (logicalId) => {
    const timeout = Match.value(logicalId).pipe(
      Match.when("Orders", () => ordersVisibilityTimeout),
      Match.orElse(() => visibilityTimeout),
    );

    return AWSQueue({
      logicalId,
      props: {
        QueueName: logicalId.toLowerCase(),
        VisibilityTimeout: timeout,
        Tags: [{ Key: "source", Value: "pending" }],
      },
    });
  });

  return () => resources.map((resource) => resource.QueueUrl);
});

/**
 * The queueStackRuntime layer gives each test its own in-memory stack state.
 * A retry must use the same instance to see the resources that the first
 * attempt saved. Each test supplies its own ResourceCommandPolicy.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const queueStackRuntime = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(resourceStackRuntimeLayer),
  Layer.provide([
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
    NodeFileSystem.layer,
    NodePath.layer,
  ]),
  Layer.provideMerge(TestConsole.layer),
);

/**
 * The queueDeploymentRuntime layer lets a test retry a partial teardown.
 * The provider refuses to delete Receipts on the first attempt. The next
 * destroy can finish if the stack still owns that queue.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (effect and provideMerge)
 */
export const queueDeploymentRuntime = queueStackRuntime.pipe(
  Layer.provide(queueProvider),
  Layer.provideMerge(Layer.effect(QueueResponses, Latch.make(true))),
  Layer.provideMerge(ConfigProvider.layer(ConfigProvider.fromUnknown({}))),
);
