import { Array as Arr, Data, Effect, Option, Record } from "effect";

class ResourceEntryConflict extends Data.TaggedError("ResourceEntryConflict")<{
  readonly collection: string;
  readonly key: string;
}> {
  override get message() {
    return `${this.collection} declares conflicting values for ${this.key}`;
  }
}

class ResourceEntryIdentityMismatch extends Data.TaggedError(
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
export const prepareResourceEntries = <Entry>(
  collection: string,
  entries: ReadonlyArray<Entry>,
  key: (entry: Entry) => string,
  equivalent: (desired: Entry, observed: Entry) => boolean,
) => {
  const indexed = Record.fromIterableBy(entries, key);
  const conflict = Arr.findFirst(entries, (entry) => {
    const name = key(entry);

    return !Option.exists(Record.get(indexed, name), (other) =>
      equivalent(entry, other),
    );
  });

  return Option.match(conflict, {
    onNone: () => Effect.succeed(indexed),
    onSome: (entry) =>
      Effect.fail(new ResourceEntryConflict({ collection, key: key(entry) })),
  });
};

/**
 * Named provider entries may belong to other declarations. Run
 * reconcileResourceEntries with the desired and previously declared entries
 * so it removes only keys the stack dropped. Its confirmation function reads
 * the provider again and reports whether the desired values and removals are
 * visible.
 *
 * @see ../../../docs/application/resource-operations.md (Remove a resource)
 * @see ../../../refs/effect/packages/effect/src/Record.ts (filter and get)
 */
export const reconcileResourceEntries = <
  Entry,
  ReadFailure,
  WriteFailure,
  Services,
>(
  desired: Readonly<Record<string, Entry>>,
  previous: Readonly<Record<string, Entry>>,
  collection: {
    readonly key: (entry: Entry) => string;
    readonly equivalent: (desired: Entry, observed: Entry) => boolean;
    readonly read: Effect.Effect<ReadonlyArray<Entry>, ReadFailure, Services>;
    readonly write: (
      changed: ReadonlyArray<Entry>,
      removed: ReadonlyArray<Entry>,
    ) => Effect.Effect<unknown, WriteFailure, Services>;
  },
) =>
  Effect.gen(function* () {
    const { key, equivalent, read, write } = collection;
    const index = (entries: ReadonlyArray<Entry>) =>
      Record.fromIterableBy(entries, key);

    const dropped = Record.filter(
      previous,
      (_, key) => !Record.has(desired, key),
    );
    const managed = Record.size(desired) > 0 || Record.size(dropped) > 0;
    const changed = (observed: Readonly<Record<string, Entry>>) =>
      Record.values(
        Record.filter(
          desired,
          (entry, key) =>
            !Option.exists(Record.get(observed, key), (actual) =>
              equivalent(entry, actual),
            ),
        ),
      );
    const removed = (observed: Readonly<Record<string, Entry>>) =>
      Record.values(
        Record.filter(observed, (_, key) => Record.has(dropped, key)),
      );

    yield* read.pipe(
      Effect.map(index),
      Effect.flatMap((observed) => {
        const updates = changed(observed);
        const deletions = removed(observed);

        return write(updates, deletions).pipe(
          Effect.when(
            Effect.succeed(
              Arr.isReadonlyArrayNonEmpty(updates) ||
                Arr.isReadonlyArrayNonEmpty(deletions),
            ),
          ),
        );
      }),
      Effect.when(Effect.succeed(managed)),
    );

    return () =>
      read.pipe(
        Effect.map(index),
        Effect.map(
          (observed) =>
            Arr.isReadonlyArrayEmpty(changed(observed)) &&
            Arr.isReadonlyArrayEmpty(removed(observed)),
        ),
        Effect.when(Effect.succeed(managed)),
        Effect.map(Option.getOrElse(() => true)),
      );
  });

/**
 * A provider that reads one entry by key can confirm the desired and withdrawn
 * entries without listing all entries on the resource. The caller's read
 * reports confirmed absence explicitly. A different returned key fails
 * before the lifecycle can accept a change.
 *
 * @see ../../../docs/application/resource-operations.md (Update and remove a resource)
 * @see ../../../refs/effect/packages/effect/src/Array.ts (union and getSomes)
 */
export const reconcileNamedResourceEntries = <
  Entry,
  ReadFailure,
  PutFailure,
  RemoveFailure,
  Services,
>(
  desired: Readonly<Record<string, Entry>>,
  previous: Readonly<Record<string, Entry>>,
  collection: {
    readonly key: (entry: Entry) => string;
    readonly equivalent: (desired: Entry, observed: Entry) => boolean;
    readonly get: (
      key: string,
    ) => Effect.Effect<Option.Option<Entry>, ReadFailure, Services>;
    readonly put: (
      entry: Entry,
    ) => Effect.Effect<unknown, PutFailure, Services>;
    readonly remove: (
      entry: Entry,
    ) => Effect.Effect<unknown, RemoveFailure, Services>;
  },
) => {
  const { key, equivalent, get, put, remove } = collection;
  const names = Arr.union(Record.keys(desired), Record.keys(previous));

  return reconcileResourceEntries(desired, previous, {
    key,
    equivalent,
    read: Effect.forEach(names, (expected) =>
      get(expected).pipe(
        Effect.flatMap((actual) =>
          actual.pipe(
            Option.map(key),
            Option.filter((observed) => observed !== expected),
            Option.match({
              onNone: () => Effect.succeed(actual),
              onSome: (observed) =>
                Effect.fail(
                  new ResourceEntryIdentityMismatch({ expected, observed }),
                ),
            }),
          ),
        ),
      ),
    ).pipe(Effect.map(Arr.getSomes)),
    write: (changed, removed) =>
      Effect.forEach(removed, remove, { discard: true }).pipe(
        Effect.flatMap(() => Effect.forEach(changed, put, { discard: true })),
      ),
  });
};
