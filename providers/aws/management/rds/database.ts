import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import { Tag } from "@nomoss/aws-sdk/rds/schemas";
import {
  Array as Arr,
  Data,
  Effect,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
} from "effect";
import { planResourceEntries } from "nomoss/core/resource/resourceEntries";
import { AwsResourceTags } from "../resourceTags.js";

const tag = Schema.Struct({
  ...Tag.fields,
  Key: Schema.requiredKey(Tag.fields.Key),
});

export const databaseTags = Schema.Array(tag);

export const defined = Record.filter<
  string,
  Schema.Json | undefined,
  Schema.Json
>(Predicate.isNotUndefined);

/**
 * The TagList in a database observation includes tags set outside the stack.
 * RDS accepts separate writes for removals and additions.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (RemoveTagsFromResource and AddTagsToResource)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runForEach)
 */
export const makeDatabaseTags = Effect.fnUntraced(function* () {
  const sdk = yield* makeRDSClient;
  const service = yield* AwsResourceTags;

  const tags = service.forResource({
    declared: databaseTags,
    observed: databaseTags,
    key: ({ Key }) => Key,
    equivalent: ({ Value: expected = "" }, { Value: actual = "" }) =>
      expected === actual,
  });

  return Effect.fnUntraced(function* (
    desired: ReadonlyArray<Tag> = [],
    previous: ReadonlyArray<Tag> = [],
  ) {
    const next = yield* tags.prepare(desired);
    const prior = yield* tags.prepare(previous);

    const changes = tags.reconcile(next, prior);

    const apply = (ResourceName: string, live: typeof databaseTags.Type) =>
      changes.planWrites.incremental(Effect.succeed(live)).pipe(
        Stream.runForEach((write) =>
          Match.value(write).pipe(
            Match.tagsExhaustive({
              RemoveTags: ({ tags }) =>
                sdk.removeTagsFromResource({
                  ResourceName,
                  TagKeys: tags.map(({ Key }) => Key),
                }),
              UpsertTags: ({ tags }) =>
                sdk.addTagsToResource({ ResourceName, Tags: tags }),
            }),
          ),
        ),
      );

    return { apply, matches: changes.matches };
  });
});

class DatabaseSettingRequiresValue extends Data.TaggedError(
  "DatabaseSettingRequiresValue",
)<{
  readonly property: string;
}> {
  override get message() {
    return `RDS retains ${this.property} when omitted. Supply a replacement value.`;
  }
}

const sameValue = Schema.toEquivalence(Schema.Json);
const property = ([key]: readonly [string, Schema.Json]) => key;

/**
 * RDS retains omitted settings. A modification sends only changed values,
 * keeping credentials and creation parameters out of unrelated updates.
 * Log exports use separate lists to enable and disable individual types.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (ModifyDBClusterMessage, ModifyDBInstanceMessage and CloudwatchLogsExportConfiguration)
 * @see ../../../../refs/effect/packages/effect/src/Record.ts (fromIterableBy and fromEntries)
 */
export const databaseChanges = Effect.fnUntraced(function* (
  desired: Schema.JsonObject,
  previous: Schema.JsonObject,
  logs: ReadonlyArray<string> = [],
  previousLogs: ReadonlyArray<string> = [],
) {
  const prior = Record.toEntries(previous);

  const plan = planResourceEntries(
    Record.fromIterableBy(Record.toEntries(desired), property),
    Record.fromIterableBy(prior, property),
    property,
    ([, expected], [, actual]) => sameValue(expected, actual),
  );

  yield* Option.match(Arr.head(plan.withdrawn), {
    onNone: () => Effect.void,
    onSome: ([property]) =>
      Effect.fail(new DatabaseSettingRequiresValue({ property })),
  });

  const settings = Option.match(plan.changes(prior), {
    onNone: () => ({}),
    onSome: ({ changed }) => Record.fromEntries(changed),
  });

  const EnableLogTypes = Arr.difference(logs, previousLogs);
  const DisableLogTypes = Arr.difference(previousLogs, logs);

  return Match.value(EnableLogTypes.length + DisableLogTypes.length).pipe(
    Match.when(0, () => settings),
    Match.orElse(() => ({
      ...settings,
      CloudwatchLogsExportConfiguration: { EnableLogTypes, DisableLogTypes },
    })),
  );
});
