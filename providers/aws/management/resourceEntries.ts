import { Context, Effect, flow, Layer, Option, Stream } from "effect";
import {
  planResourceEntries,
  prepareResourceEntries,
  verifyResourceEntryKey,
} from "nomoss/core/resource/resourceEntries";

/**
 * The AwsResourceEntries service derives withdrawals from the last confirmed
 * declaration. Policies can change individual entries or replace a collection
 * while preserving unrelated entries from the provider observation.
 *
 * @see ../../../docs/application/resource-operations.md (Update a resource)
 * @see ../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class AwsResourceEntries extends Context.Service<AwsResourceEntries>()(
  "@nomoss/aws-provider/management/resourceEntries/AwsResourceEntries",
  {
    make: Effect.sync(() => {
      /**
       * The forEntries service method uses the provider's key and equivalence
       * rules to decide which entries the stack owns and which values need
       * to change. Each provider collection uses the same rules during
       * preparation and comparison.
       *
       * @see ../../../src/core/resource/resourceEntries.ts (prepareResourceEntries and planResourceEntries)
       */
      const forEntries = <Entry>(
        collection: string,
        key: (entry: Entry) => string,
        equivalent: (expected: Entry, actual: Entry) => boolean,
      ) => {
        const prepare = (entries: ReadonlyArray<Entry>) =>
          prepareResourceEntries(collection, entries, key, equivalent);

        const compare = (
          desired: Readonly<Record<string, Entry>>,
          previous: Readonly<Record<string, Entry>>,
        ) => {
          const plan = planResourceEntries(desired, previous, key, equivalent);

          const pending = flow(
            Effect.map(plan.changes),
            Effect.when(Effect.succeed(plan.managed)),
            Effect.map(Option.flatten),
          );

          /**
           * The planChanges operation emits changes only when the provider
           * still needs to update an entry. An API that replaces the
           * collection can use the full replacement from the observation,
           * including unrelated entries.
           *
           * @see ../../../refs/effect/packages/effect/src/Stream.ts (fromIterableEffect and runForEach)
           */
          const planChanges = flow(
            pending,
            Effect.map(Option.toArray),
            Stream.fromIterableEffect,
          );

          /**
           * The confirmed method compares a fresh provider read with the declared
           * entries and the keys the stack withdrew. A failed read leaves the
           * collection unconfirmed. A collection with no owned keys needs no read.
           *
           * @see ../../../refs/effect/packages/effect/src/Effect.ts (when and map)
           */
          const confirmed = flow(pending, Effect.map(Option.isNone));

          return {
            managed: plan.managed,
            /**
             * The matches predicate lets a policy confirm a change from
             * entries it already read. Entries outside the current and
             * previous declarations have no bearing on confirmation.
             *
             * @see ../../../src/core/resource/resourceEntries.ts (planResourceEntries)
             */
            matches: (observed: ReadonlyArray<Entry>) =>
              Option.isNone(plan.changes(observed)),
            planChanges,
            confirmed,
            withdrawn: plan.withdrawn,
          };
        };

        return {
          prepare,
          compare,
          verifyKey: (expected: string) =>
            verifyResourceEntryKey(expected, key),
        };
      };

      return { forEntries };
    }),
  },
) {
  static readonly layer = Layer.effect(
    AwsResourceEntries,
    AwsResourceEntries.make,
  );
}
