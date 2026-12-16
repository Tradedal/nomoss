import { assert, it } from "@effect/vitest";
import { Effect, Layer, Schema, Stream } from "effect";
import {
  amplifyTagPlan,
  hostingTags,
} from "../../../../providers/aws/management/amplify/applications.js";
import { AwsResourceEntries } from "../../../../providers/aws/management/resourceEntries.js";
import { AwsResourceTags } from "../../../../providers/aws/management/resourceTags.js";

const tags = AwsResourceTags.layer.pipe(
  Layer.provide(AwsResourceEntries.layer),
);

it.effect(
  "Amplify rejects conflicting values before a map can discard one",
  () =>
    Effect.gen(function* () {
      const reconcile = yield* amplifyTagPlan;

      const failure = yield* reconcile(
        [
          { Key: "stage", Value: "preview" },
          { Key: "stage", Value: "production" },
        ],
        undefined,
      ).pipe(Effect.flip);

      assert.propertyVal(failure, "_tag", "ResourceEntryConflict");
      assert.propertyVal(failure, "key", "stage");
    }).pipe(Effect.provide(tags)),
);

it.effect(
  "An Amplify tag retry preserves external keys and skips a completed removal",
  () =>
    Effect.gen(function* () {
      const reconcile = yield* amplifyTagPlan;
      const read = Schema.decodeEffect(hostingTags);

      const { Tags, plan } = yield* reconcile(
        [{ Key: "stage", Value: "production" }],
        [{ Key: "obsolete", Value: "old" }],
      );
      assert.deepStrictEqual(Tags, { stage: "production" });

      const initial = yield* read({ obsolete: "old", owner: "external" });
      const writes = yield* Effect.succeed(initial).pipe(
        plan.planWrites.incremental,
        Stream.runCollect,
      );
      assert.deepStrictEqual(writes, [
        { _tag: "RemoveTags", tags: [{ Key: "obsolete", Value: "old" }] },
        { _tag: "UpsertTags", tags: [{ Key: "stage", Value: "production" }] },
      ]);

      const partial = yield* read({ owner: "external" });
      assert.isFalse(plan.matches(partial));

      const remaining = yield* Effect.succeed(partial).pipe(
        plan.planWrites.incremental,
        Stream.runCollect,
      );
      assert.deepStrictEqual(remaining, [
        { _tag: "UpsertTags", tags: [{ Key: "stage", Value: "production" }] },
      ]);

      const confirmed = yield* read({ stage: "production", owner: "external" });
      assert.isTrue(plan.matches(confirmed));
    }).pipe(Effect.provide(tags)),
);
