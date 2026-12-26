import { assert, it } from "@effect/vitest";
import { AWSUserResourceSchema } from "@nomoss/aws-provider/resources/iam/user";
import { Effect, Option, Schema } from "effect";
import { displayPropertyDiff } from "../../../../src/core/stack/resourceDisplay.js";
import {
  type ResourceState,
  ResourceStateSchema,
} from "../../../../src/core/state/resourceState.js";
import {
  StateSecretService,
  StateSecretServiceDefaultLayer,
} from "../../../../src/core/state/stateSecretService.js";
import { keychainFixture } from "../../../support/keychainFixture.js";

it.effect(
  "Restoring an interrupted IAM update recovers both passwords while saved state and the stack diff hide them",
  () =>
    Effect.gen(function* () {
      const store = yield* keychainFixture();

      const user = (Path: string, Password: string) => ({
        schema: AWSUserResourceSchema,
        key: { logicalId: "Operator" },
        props: { Path, LoginProfile: { Password } },
        outputs: {},
      });

      const previous = user("/staff/", "previous-value");
      const node = user("/operations/", "pending-value");
      const states: ResourceState[] = [
        { _tag: "Updating", node, previous, startedAt: "2026-01-01T00:00:00Z" },
      ];
      const persist = StateSecretService.use((service) =>
        service.persistStateSecrets("profiles", states),
      );

      const rejected = yield* persist.pipe(
        Effect.provide(StateSecretServiceDefaultLayer),
        Effect.flip,
      );
      assert.strictEqual(rejected.operation, "persist");

      const saved = yield* persist.pipe(Effect.provide(store));
      const diff = yield* Effect.fromOption(
        displayPropertyDiff(Option.some(previous), node, false),
      );
      assert.include(diff, "/operations/");
      assert.notMatch(diff, /previous-value|pending-value/);

      const serialized = yield* Schema.encodeEffect(
        Schema.fromJsonString(Schema.Array(ResourceStateSchema)),
      )(saved);
      assert.notMatch(serialized, /previous-value|pending-value/);

      const reopened = yield* StateSecretService.use((service) =>
        service.restoreStateSecrets(saved),
      ).pipe(Effect.provide(store));
      assert.deepStrictEqual(reopened, states);
    }),
);
