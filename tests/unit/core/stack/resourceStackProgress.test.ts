import { assert, describe, it } from "@effect/vitest";
import {
  Array as Arr,
  Context,
  Deferred,
  Effect,
  Fiber,
  Match,
  Ref,
  Terminal,
} from "effect";
import { TerminalCapabilities } from "effect/cli";
import { TestClock, TestConsole } from "effect/testing";
import { ResourceCommandExecutionFailed } from "../../../../src/core/resource/resourceCommandPolicy.js";
import { ResourceGraphStore } from "../../../../src/core/resource/resourceGraphStore.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import {
  QueueResponses,
  queueDeploymentRuntime,
  queueResources,
} from "../../../support/queueStackFixture.js";

const dependentQueueResources = Effect.fnUntraced(function* (
  ordersVisibilityTimeout = 45,
) {
  const outputs = yield* queueResources(45, ordersVisibilityTimeout);

  const operations = yield* ResourceStackOperations;
  const graph = yield* ResourceGraphStore;

  yield* operations.requireBefore(
    { logicalId: "Receipts" },
    { logicalId: "Orders" },
    "Orders uses Receipts",
  );

  yield* Effect.forEach(
    [
      ["Orders", "Invoices"],
      ["Invoices", "Dispatch"],
    ],
    ([source, target]) =>
      graph.addDependency(
        { logicalId: source },
        { logicalId: target },
        {
          kind: "property",
          property: ["Tags", "0", "Value"],
          sourceProperty: "Arn",
        },
      ),
    { discard: true },
  );

  return outputs;
});

const queueTerminal = Effect.fnUntraced(function* () {
  const frames = yield* Ref.make<ReadonlyArray<string>>([]);
  const firstFrame = yield* Deferred.make<string>();

  const terminal = Terminal.make({
    columns: Effect.succeed(80),
    rows: Effect.succeed(24),
    size: Effect.die("Unused terminal resize input"),
    readInput: Effect.die("Unused terminal key input"),
    readLine: Effect.die("Unused terminal line input"),
    display: (frame) =>
      Ref.update(frames, (lines) => [...lines, frame]).pipe(
        Effect.andThen(() => Deferred.succeed(firstFrame, frame)),
        Effect.asVoid,
      ),
  });

  const terminalContext = Context.make(Terminal.Terminal, terminal).pipe(
    Context.add(TerminalCapabilities.TerminalCapabilities, {
      canAnimate: true,
      canColor: false,
      canPrompt: false,
    }),
  );

  return { frames, firstFrame, terminalContext };
});

describe("Queue progress", () => {
  it.effect(
    "Queue creation reports elapsed deployment time and returns the created queue URLs",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const responses = yield* QueueResponses;
        const { frames, firstFrame, terminalContext } = yield* queueTerminal();

        const prepared = yield* operations.Stack(
          "queue-create-progress",
          queueResources(30),
        );

        yield* responses.close;
        const deployment = yield* operations
          .renderCreate(prepared)
          .pipe(Effect.provideContext(terminalContext), Effect.forkScoped);

        const running = yield* Deferred.await(firstFrame);

        assert.include(running, "create running");

        // The renderCreate summary must include the two seconds that elapse
        // between the first progress message and the provider's reply.
        // See refs/effect/packages/effect/src/testing/TestClock.ts (adjust).
        yield* TestClock.adjust("2 seconds");
        yield* responses.open;

        const applied = yield* Fiber.join(deployment);

        const displayed = yield* Ref.get(frames);

        assert.include(displayed.join(""), "✓ aws:sqs:queue/Orders  created");
        assert.include(displayed.join(""), "id=orders-id");

        assert.deepStrictEqual(applied.outputs, [
          "https://sqs.example/Orders",
          "https://sqs.example/Invoices",
          "https://sqs.example/Dispatch",
          "https://sqs.example/Exports",
          "https://sqs.example/Receipts",
        ]);

        const createdSummary = Arr.join(
          Arr.map(yield* TestConsole.logLines, String),
          "\n",
        );

        assert.include(
          createdSummary,
          'Stack "queue-create-progress" deployed in 2.0s.',
        );
        assert.include(
          createdSummary,
          "Resources: 5 created, 0 updated, 0 replaced, 0 deleted, 0 unchanged.",
        );
      }).pipe(
        Effect.provide(queueDeploymentRuntime),
        Effect.timeout("3 seconds"),
      ),
  );

  it.effect(
    "Queue updates report dependent queues as unchanged when their source ARN stays the same",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const { frames, terminalContext } = yield* queueTerminal();
        const stackName = "queue-update-progress";

        const initial = yield* operations.Stack(stackName, queueResources(30));
        yield* operations.apply(initial);

        const next = yield* operations.Stack(
          stackName,
          dependentQueueResources(),
        );

        yield* operations
          .renderUpdate(next, true)
          .pipe(Effect.provideContext(terminalContext));

        const plan = yield* TestConsole.logLines;
        const updated = yield* Ref.get(frames);

        assert.include(plan.join("\n"), "-   VisibilityTimeout: 30");
        assert.include(plan.join("\n"), "+   VisibilityTimeout: 45");
        assert.include(updated.join(""), "✓ aws:sqs:queue/Orders  updated");
        assert.include(
          Arr.join(Arr.map(plan, String), "\n"),
          "Resources: 0 created, 5 updated, 0 replaced, 0 deleted, 0 unchanged.",
        );

        yield* operations
          .renderUpdate(next)
          .pipe(Effect.provideContext(terminalContext));

        const unchangedSummary = Arr.join(
          Arr.map(yield* TestConsole.logLines, String),
          "\n",
        );

        assert.include(
          unchangedSummary,
          "Resources: 0 created, 0 updated, 0 replaced, 0 deleted, 5 unchanged.",
        );

        yield* Effect.forEach(
          [
            { canAnimate: true, visibilityTimeout: 60 },
            { canAnimate: false, visibilityTimeout: 75 },
          ],
          Effect.fnUntraced(function* ({ canAnimate, visibilityTimeout }) {
            yield* Ref.set(frames, []);

            const before = yield* TestConsole.logLines;
            const changed = yield* operations.Stack(
              stackName,
              dependentQueueResources(visibilityTimeout),
            );

            yield* operations
              .renderUpdate(changed)
              .pipe(
                Effect.provideContext(
                  Context.add(
                    terminalContext,
                    TerminalCapabilities.TerminalCapabilities,
                    { canAnimate, canColor: false, canPrompt: false },
                  ),
                ),
              );

            const logs = Arr.join(
              Arr.map(
                Arr.drop(yield* TestConsole.logLines, before.length),
                String,
              ),
              "\n",
            );
            const displayed = Arr.join(yield* Ref.get(frames), "");
            const progress = Match.value(canAnimate).pipe(
              Match.when(true, () => displayed),
              Match.orElse(() => logs),
            );

            assert.include(progress, "✓ aws:sqs:queue/Invoices  unchanged");
            assert.include(progress, "✓ aws:sqs:queue/Dispatch  unchanged");
            assert.notInclude(progress, "✓ aws:sqs:queue/Invoices  updated");
            assert.notInclude(progress, "✓ aws:sqs:queue/Dispatch  updated");
            assert.include(
              logs,
              "Resources: 0 created, 1 updated, 0 replaced, 0 deleted, 4 unchanged.",
            );
          }),
          { discard: true },
        );
      }).pipe(
        Effect.provide(queueDeploymentRuntime),
        Effect.timeout("3 seconds"),
      ),
  );

  it.effect(
    "Queue teardown retries only the remaining resources after all declarations are removed",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const { frames, terminalContext } = yield* queueTerminal();
        const stackName = "queue-removal-progress";

        const initial = yield* operations.Stack(stackName, queueResources(45));
        yield* operations.apply(initial);

        const dependent = yield* operations.Stack(
          stackName,
          dependentQueueResources(),
        );
        yield* operations.apply(dependent);

        const empty = yield* operations.Stack(
          stackName,
          Effect.succeed(() => undefined),
        );

        const error = yield* operations
          .renderDestroy(empty)
          .pipe(Effect.provideContext(terminalContext), Effect.flip);

        assert.instanceOf(error, ResourceCommandExecutionFailed);

        const retry = yield* operations.planDestroyPrepared(empty);
        const remaining = retry.plan.destroy
          .flat()
          .map(({ node }) => node.key.logicalId);

        assert.include(remaining, "Receipts");
        assert.notInclude(remaining, "Orders");

        const removed = yield* operations
          .renderDestroy(empty)
          .pipe(Effect.provideContext(terminalContext));

        const teardown = yield* Ref.get(frames);

        assert.isTrue(removed.destroyed);
        assert.sameMembers(
          removed.resources.map(({ key }) => key.logicalId),
          remaining,
        );
        assert.include(teardown.join(""), "✓ aws:sqs:queue/Orders  destroyed");

        const removedSummary = Arr.join(
          Arr.map(yield* TestConsole.logLines, String),
          "\n",
        );

        assert.include(
          removedSummary,
          `Resources: 0 created, 0 updated, 0 replaced, ${removed.resources.length} deleted, 0 unchanged.`,
        );

        const finished = yield* operations.planDestroyPrepared(empty);

        assert.isEmpty(finished.plan.destroy);
      }).pipe(
        Effect.provide(queueDeploymentRuntime),
        Effect.timeout("3 seconds"),
      ),
  );
});
