import { Array as Arr, Data, Effect, Option, Record } from "effect";

export type ResourceEntryChanges<Entry> = {
  readonly changed: ReadonlyArray<Entry>;
  readonly removed: ReadonlyArray<Entry>;
  readonly replacement: ReadonlyArray<Entry>;
};

export class ResourceEntryConflict extends Data.TaggedError(
  "ResourceEntryConflict",
)<{
  readonly collection: string;
  readonly key: string;
}> {
  override get message() {
    return `${this.collection} declares conflicting values for ${this.key}`;
  }
}

export class ResourceEntryIdentityMismatch extends Data.TaggedError(
  "ResourceEntryIdentityMismatch",
)<{ readonly expected: string; readonly observed: string }> {
  override get message() {
    return `Provider returned entry ${this.observed} when reading ${this.expected}`;
  }
}

/**
 * A provider gives each key one slot. Call prepareResourceEntries before
 * mutation so repeated entries with the same value share a slot and
 * conflicting entries fail with the key that needs correction.
 *
 * @see ../../../refs/effect/packages/effect/src/Record.ts (fromIterableBy)
 */
export const prepareResourceEntries = Effect.fn("prepareResourceEntries")(
  function* <Entry>(
    collection: string,
    entries: ReadonlyArray<Entry>,
    key: (entry: Entry) => string,
    equivalent: (desired: Entry, observed: Entry) => boolean,
  ) {
    const indexed = Record.fromIterableBy(entries, key);
    const conflict = Arr.findFirst(entries, (entry) => {
      const name = key(entry);

      return !Option.exists(Record.get(indexed, name), (other) =>
        equivalent(entry, other),
      );
    });

    yield* conflict.pipe(
      Option.map((entry) =>
        Effect.fail(new ResourceEntryConflict({ collection, key: key(entry) })),
      ),
      Effect.transposeOption,
    );

    return indexed;
  },
);

/**
 * Pass the last applied declaration as `previous`. A provider read can
 * include entries added outside the stack, such as manually added bucket
 * tags. Using that read as `previous` would let the stack delete them.
 *
 * The comparison skips the provider read when the stack owns no entries.
 * An empty result from the same comparison after a write confirms the change.
 *
 * @see ../../../docs/application/resource-operations.md (Remove a resource)
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (when)
 */
export const planResourceEntries = <Entry>(
  desired: Readonly<Record<string, Entry>>,
  previous: Readonly<Record<string, Entry>>,
  key: (entry: Entry) => string,
  equivalent: (desired: Entry, observed: Entry) => boolean,
) => {
  const dropped = Record.filter(
    previous,
    (_, key) => !Record.has(desired, key),
  );
  const managed = Record.size(desired) > 0 || Record.size(dropped) > 0;

  const changes = (entries: ReadonlyArray<Entry>) => {
    const observed = Record.fromIterableBy(entries, key);
    const changed = Record.values(
      Record.filter(
        desired,
        (entry, key) =>
          !Option.exists(Record.get(observed, key), (actual) =>
            equivalent(entry, actual),
          ),
      ),
    );
    const removed = Record.values(
      Record.filter(observed, (_, key) => Record.has(dropped, key)),
    );
    const retained = Record.filter(
      observed,
      (_, key) => !Record.has(dropped, key),
    );
    const replacement = Record.values(
      Record.union(retained, desired, (_, expected) => expected),
    );

    const pending: ResourceEntryChanges<Entry> = {
      changed,
      removed,
      replacement,
    };

    return Option.liftPredicate(
      pending,
      ({ changed, removed }) =>
        Arr.isReadonlyArrayNonEmpty(changed) ||
        Arr.isReadonlyArrayNonEmpty(removed),
    );
  };

  return { managed, changes, withdrawn: Record.values(dropped) };
};

/**
 * A provider can report that a named entry is absent. A response for a
 * different key fails before the caller can confirm or change either entry.
 *
 * @see ../../../docs/application/resource-operations.md (Update and remove a resource)
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (transposeOption)
 */
export const verifyResourceEntryKey = <Entry>(
  expected: string,
  key: (entry: Entry) => string,
) =>
  Effect.flatMap((actual: Option.Option<Entry>) =>
    actual.pipe(
      Option.map(key),
      Option.filter((observed) => observed !== expected),
      Option.map((observed) =>
        Effect.fail(new ResourceEntryIdentityMismatch({ expected, observed })),
      ),
      Effect.transposeOption,
      Effect.map(() => actual),
    ),
  );
