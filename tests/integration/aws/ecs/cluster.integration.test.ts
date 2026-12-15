import { assert, it } from "@effect/vitest";
import { makeECSClient } from "@nomoss/aws-sdk/ecs";
import { Effect, Match } from "effect";
import { AWSCluster } from "../../../../providers/aws/generated/resources/ecs/cluster.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const capacity = (provider: "FARGATE" | "FARGATE_SPOT" | "none") =>
  Match.value(provider).pipe(
    Match.when("none", () => ({})),
    Match.orElse((CapacityProvider) => ({
      CapacityProviders: ["FARGATE", "FARGATE_SPOT"],
      DefaultCapacityProviderStrategy: [{ CapacityProvider, Weight: 1 }],
    })),
  );

/**
 * Operators can change the capacity used by new tasks that rely on the
 * cluster default while existing services keep their cluster ARN.
 *
 * @see ../../../../refs/aws-api-models/models/ecs/service/2014-11-13/ecs-2014-11-13.json (PutClusterCapacityProviders)
 */
it.live(
  "An ECS cluster keeps its ARN when the stack changes and clears its default capacity provider",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("ecs-capacity");
      const ecs = yield* makeECSClient;
      const apply = (provider: "FARGATE" | "FARGATE_SPOT" | "none") =>
        stacks
          .Stack(
            name,
            AWSCluster({
              logicalId: "Workers",
              props: capacity(provider),
            }).pipe(Effect.map((cluster) => () => cluster.Arn)),
          )
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: arn } = yield* apply("FARGATE");
      const read = () => ecs.describeClusters({ clusters: [arn] });
      const original = yield* read();
      assert.strictEqual(
        original.clusters?.[0]?.defaultCapacityProviderStrategy?.[0]
          ?.capacityProvider,
        "FARGATE",
      );

      const { outputs: updated } = yield* apply("FARGATE_SPOT");
      assert.strictEqual(updated, arn);
      const moved = yield* read();
      assert.strictEqual(
        moved.clusters?.[0]?.defaultCapacityProviderStrategy?.[0]
          ?.capacityProvider,
        "FARGATE_SPOT",
      );

      const { outputs: cleared } = yield* apply("none");
      assert.strictEqual(cleared, arn);
      const current = yield* read();
      const cluster = yield* Effect.fromNullishOr(current.clusters?.[0]);
      assert.isEmpty(cluster.defaultCapacityProviderStrategy ?? []);
      assert.isEmpty(cluster.capacityProviders ?? []);

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);
      const removed = yield* read();
      assert.isFalse(
        removed.clusters?.some(({ status }) => status === "ACTIVE") ?? false,
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
