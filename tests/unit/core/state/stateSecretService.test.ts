import { assert, it } from "@effect/vitest";
import { AWSUserResourceSchema } from "@nomoss/aws-provider/resources/iam/user";
import { Effect, Inspectable, Option, Schema } from "effect";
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
  "An oversized write leaves both IAM passwords recoverable and keeps them out of state and the stack diff",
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
      const node = user(
        "/operations/",
        'pending-value "quoted"\\path\nnext line',
      );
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

      const oversized = user("/operations/", "private-marker".repeat(400));
      const failure = yield* StateSecretService.use((service) =>
        service.persistStateSecrets("profiles", [
          {
            _tag: "Updating",
            node: oversized,
            previous,
            startedAt: "2026-01-01T00:00:00Z",
          },
        ]),
      ).pipe(Effect.provide(store), Effect.flip);
      const diagnostic = Inspectable.toStringUnknown(failure.cause);
      assert.strictEqual(failure.operation, "persist");
      assert.include(diagnostic, "size limit");
      assert.notInclude(diagnostic, "private-marker");

      const reopened = yield* StateSecretService.use((service) =>
        service.restoreStateSecrets(saved),
      ).pipe(Effect.provide(store));
      assert.deepStrictEqual(reopened, states);
    }),
);
