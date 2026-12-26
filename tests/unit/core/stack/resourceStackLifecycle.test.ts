import { assert, describe, it } from "@effect/vitest";
import { AWSRecordSet } from "@nomoss/aws-provider/resources/route53/recordset";
import {
  AWSQueue,
  AWSQueueOutputsSchema,
  AWSQueueResourceSchema,
} from "@nomoss/aws-provider/resources/sqs/queue";
import {
  ConfigProvider,
  Context,
  Deferred,
  Effect,
  Exit,
  Fiber,
  Layer,
  Match,
  Option,
  Scope,
  Stream,
} from "effect";
import { TestClock } from "effect/testing";
import {
  type ResourceCommand,
  ResourceCommandResult,
  ResourceCommandUnsupported,
} from "../../../../src/core/resource/lifecycle.js";
import {
  ResourceCommandExecutionFailed,
  ResourceCommandPolicy,
} from "../../../../src/core/resource/resourceCommandPolicy.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStackProgress } from "../../../../src/core/stack/resourceStackProgress.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  queueDeploymentRuntime,
  queueStackRuntime,
} from "../../../support/queueStackFixture.js";

it.effect(
  "Replacing an adopted Route 53 record saves the new record ID",
  () => {
    const recordProvider = Layer.succeed(ResourceCommandPolicy, {
      execute: (command) =>
        Match.value(command).pipe(
          Match.tag("Adopt", ({ node }) =>
            Effect.succeed(
              ResourceCommandResult.Created({
                node: { ...node, outputs: { Id: "retained-record" } },
              }),
            ),
          ),
          Match.when(
            { _tag: "Apply", decision: { _tag: "Create" } },
            ({ decision: { node } }) =>
              Effect.succeed(
                ResourceCommandResult.Created({
                  node: { ...node, outputs: { Id: "replacement-record" } },
                }),
              ),
          ),
          Match.when(
            { _tag: "Apply", decision: { _tag: "Destroy" } },
            ({ decision: { node } }) =>
              Effect.succeed(ResourceCommandResult.Destroyed({ node })),
          ),
          Match.orElse((command) =>
            Effect.fail(
              new ResourceCommandExecutionFailed({
                command,
                cause: new ResourceCommandUnsupported({ command }),
              }),
            ),
          ),
        ),
    });
    const runtime = queueStackRuntime.pipe(
      Layer.provide(recordProvider),
      Layer.provide(ConfigProvider.layer(ConfigProvider.fromUnknown({}))),
    );

    return Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const stackName = "mail-routing";
      const hostedZoneId = "Z1234567890";
      const name = "mail.example.test.";
      const declare = (SetIdentifier: string) =>
        stacks.Stack(
          stackName,
          Effect.gen(function* () {
            const mail = yield* AWSRecordSet({
              logicalId: "Mail",
              props: {
                HostedZoneId: hostedZoneId,
                Name: name,
                Type: "MX",
                SetIdentifier,
                Weight: 1,
                TTL: "60",
                ResourceRecords: ["10 exchanger.example.test."],
              },
            });

            yield* stacks.requireAdoption(mail.key, {
              account: "111122223333",
              hostedZoneId,
              name,
              type: "MX",
              setIdentifier: "primary",
            });

            return () => mail.Id;
          }),
        );

      const initial = yield* stacks.apply(yield* declare("primary"));
      const replacement = yield* stacks.apply(yield* declare("blue"));
      const saved = yield* ResourceStateStore.use((store) =>
        store.loadResources(stackName),
      );
      const next = yield* stacks.planPrepared(yield* declare("blue"));

      assert.strictEqual(initial.outputs, "retained-record");
      assert.strictEqual(replacement.outputs, "replacement-record");
      assert.deepStrictEqual(
        saved.map(({ outputs }) => outputs),
        [{ Id: "replacement-record" }],
      );
      assert.deepStrictEqual(next.plan.createOrUpdate, []);
    }).pipe(Effect.provide(runtime));
  },
);

it.effect("Closing the stack runtime stops a declaration in progress", () =>
  Effect.gen(function* () {
    const scope = yield* Effect.acquireRelease(Scope.make(), (scope) =>
      Scope.close(scope, Exit.void),
    );
    const services = yield* Layer.buildWithScope(queueDeploymentRuntime, scope);
    const stacks = Context.get(services, ResourceStackOperations);

    const declared = yield* Deferred.make<void>();
    const finish = yield* Deferred.make<void>();

    const work = yield* stacks
      .Stack(
        "shutdown-while-declaring",
        AWSQueue({
          logicalId: "Orders",
          props: { QueueName: "orders" },
        }).pipe(
          Effect.tap(() => Deferred.succeed(declared, undefined)),
          Effect.tap(() => Deferred.await(finish)),
          Effect.map((queue) => () => queue.QueueUrl),
        ),
      )
      .pipe(Effect.provideContext(services), Effect.forkScoped);
    yield* Deferred.await(declared);

    yield* Scope.close(scope, Exit.void);
    yield* Deferred.succeed(finish, undefined);
    const result = yield* Fiber.await(work);

    assert.isTrue(Exit.hasInterrupts(result));
  }),
);

const schedulingResources = Effect.fnUntraced(function* () {
  const operations = yield* ResourceStackOperations;

  const source = yield* AWSQueue({
    logicalId: "Source",
    props: { QueueName: "source" },
  });

  const dependent = yield* AWSQueue({
    logicalId: "Dependent",
    props: { QueueName: "dependent" },
  });

  const independent = yield* AWSQueue({
    logicalId: "Independent",
    props: { QueueName: "independent" },
  });

  const independentDependent = yield* AWSQueue({
    logicalId: "IndependentDependent",
    props: { QueueName: "independent-dependent" },
  });

  yield* operations.requireBefore(source.key, dependent.key, "Source is ready");
  yield* operations.requireBefore(
    independent.key,
    independentDependent.key,
    "Independent is ready",
  );

  return () => dependent.QueueUrl;
});

const IndependentQueueResponse = Context.Service<Deferred.Deferred<void>>(
  "nomoss/tests/IndependentQueueResponse",
);

const schedulingRuntime = (rejectSource: boolean) =>
  queueStackRuntime.pipe(
    Layer.provide(
      Layer.effect(
        ResourceCommandPolicy,
        Effect.gen(function* () {
          const response = yield* IndependentQueueResponse;

          const execute = (command: ResourceCommand) =>
            Match.value(command).pipe(
              Match.when(
                { _tag: "Apply", decision: { _tag: "Create" } },
                Effect.fnUntraced(function* (command) {
                  const { node } = command.decision;
                  const { logicalId } = node.key;

                  yield* Deferred.await(response).pipe(
                    Effect.when(Effect.succeed(logicalId === "Independent")),
                  );

                  yield* new ResourceCommandExecutionFailed({
                    command,
                    cause: new ResourceCommandUnsupported({ command }),
                  }).pipe(
                    Effect.when(
                      Effect.succeed(rejectSource && logicalId === "Source"),
                    ),
                  );

                  return ResourceCommandResult.Created({
                    node: {
                      ...node,
                      cloudControlIdentifier: logicalId,
                      outputs: { QueueUrl: `https://sqs.example/${logicalId}` },
                    },
                  });
                }),
              ),
              Match.orElse((command) =>
                Effect.fail(
                  new ResourceCommandExecutionFailed({
                    command,
                    cause: new ResourceCommandUnsupported({ command }),
                  }),
                ),
              ),
            );

          return { execute };
        }),
      ),
    ),
    Layer.provideMerge(
      Layer.effect(IndependentQueueResponse, Deferred.make<void>()),
    ),
    Layer.provideMerge(
      ConfigProvider.layer(
        ConfigProvider.fromUnknown({ NOMOSS_MAX_CONCURRENT_ACTIONS: 2 }),
      ),
    ),
  );

describe("Resource dependencies during apply", () => {
  it.effect(
    "A dependent queue is available during apply and consumers need a fresh snapshot for queues confirmed later",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const state = yield* ResourceStateStore;
        const progress = yield* ResourceStackProgress;
        const response = yield* IndependentQueueResponse;

        const prepared = yield* operations.Stack(
          "ready-resource",
          schedulingResources(),
        );
        const { updates } = yield* progress.subscribe("ready-resource");
        const deployment = yield* operations
          .apply(prepared)
          .pipe(Effect.forkScoped);

        const completed = yield* updates.pipe(
          Stream.filter(
            ({ status, node }) =>
              status === "completed" && node.key.logicalId === "Dependent",
          ),
          Stream.runHead,
          Effect.timeoutOption("2 seconds"),
          TestClock.withLive,
        );

        const pending = yield* state.loadSnapshot("ready-resource");
        const before = yield* state.loadOutputs("ready-resource");

        yield* Deferred.succeed(response, undefined);
        const applied = yield* Fiber.join(deployment);

        const after = yield* state.loadOutputs("ready-resource");
        const missing = yield* before(
          "Independent",
          AWSQueueResourceSchema,
          AWSQueueOutputsSchema,
          "QueueUrl",
        ).pipe(Effect.flip);
        const available = yield* after(
          "Independent",
          AWSQueueResourceSchema,
          AWSQueueOutputsSchema,
          "QueueUrl",
        );

        assert.strictEqual(missing._tag, "ResourceOutputResolutionMissing");
        assert.strictEqual(available, "https://sqs.example/Independent");

        assert.isTrue(Option.isSome(completed));
        assert.nestedPropertyVal(
          pending.resources.find(({ key }) => key.logicalId === "Dependent"),
          "outputs.QueueUrl",
          "https://sqs.example/Dependent",
        );
        assert.sameMembers(
          pending.resources.map(({ key }) => key.logicalId),
          ["Source", "Dependent"],
        );
        assert.strictEqual(applied.outputs, "https://sqs.example/Dependent");
      }).pipe(Effect.provide(schedulingRuntime(false))),
  );

  it.effect(
    "A prerequisite failure leaves both independent queues in stack state",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const response = yield* IndependentQueueResponse;

        const prepared = yield* operations.Stack(
          "failed-prerequisite",
          schedulingResources(),
        );

        yield* Deferred.succeed(response, undefined);
        const failure = yield* operations.apply(prepared).pipe(Effect.flip);
        const retry = yield* operations.planPrepared(prepared);

        assert.instanceOf(failure, ResourceCommandExecutionFailed);
        assert.notInclude(
          retry.state.states.map(({ node }) => node.key.logicalId),
          "Dependent",
        );
        assert.sameMembers(
          retry.state.resources.map(({ key }) => key.logicalId),
          ["Independent", "IndependentDependent"],
        );
      }).pipe(Effect.provide(schedulingRuntime(true))),
  );
});
