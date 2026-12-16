import { makeSchemasClient } from "@nomoss/aws-sdk/schemas";
import { Tags } from "@nomoss/aws-sdk/schemas/schemas";
import { Effect, Match, Option, Record, Schema, Stream } from "effect";
import { AWSRegistryRequestSchema } from "../../generated/resources/eventschemas/registry.js";
import { AwsResourceTags } from "../resourceTags.js";

const declared = AWSRegistryRequestSchema.fields.Tags.schema;

type Tagged = Pick<typeof AWSRegistryRequestSchema.Type, "Tags">;

export const observedTags = Schema.Struct({
  tags: Tags.pipe(Schema.withDecodingDefaultKey(Effect.succeed({}))),
});

const pairs = (tags: Tags) =>
  Record.toEntries(tags).map(([Key, Value]) => ({ Key, Value }));

const toMap = (tags: typeof declared.Type) =>
  Record.fromIterableWith(tags, ({ Key, Value }) => [Key, Value]);

/**
 * EventSchemas writes individual tag keys. A tag omitted from an update
 * can be removed only when the preceding declaration owned that key.
 *
 * @see ../../../../refs/aws-api-models/models/schemas/service/2019-12-02/schemas-2019-12-02.json (TagResource and UntagResource)
 */
export const makeEventSchemaTags = Effect.fnUntraced(function* () {
  const sdk = yield* makeSchemasClient;
  const shared = yield* AwsResourceTags;

  const tags = shared.forResource({
    declared,
    observed: declared,
    key: ({ Key }) => Key,
  });

  const prepare = Effect.fnUntraced(function* (
    desired: Tagged,
    previous: Option.Option<Tagged>,
  ) {
    const owned = yield* tags.prepare(desired.Tags ?? []);

    const prior = yield* tags.prepare(
      Option.flatMap(previous, ({ Tags }) => Option.fromUndefinedOr(Tags)).pipe(
        Option.getOrElse(() => []),
      ),
    );

    const comparison = tags.reconcile(owned, prior);

    const apply = (ResourceArn: string, live: Tags) =>
      Effect.succeed(pairs(live)).pipe(
        comparison.planWrites.incremental,
        Stream.runForEach((write) =>
          Match.value(write).pipe(
            Match.tagsExhaustive({
              RemoveTags: ({ tags }) =>
                sdk.untagResource({
                  ResourceArn,
                  TagKeys: tags.map(({ Key }) => Key),
                }),

              UpsertTags: ({ tags }) =>
                sdk.tagResource({ ResourceArn, tags: toMap(tags) }),
            }),
          ),
        ),
      );

    const request = Match.value(desired.Tags).pipe(
      Match.when(undefined, () => ({})),
      Match.orElse(() => ({ tags: toMap(Record.values(owned)) })),
    );

    return {
      request,
      apply,
      matches: (live: Tags) => comparison.matches(pairs(live)),
    };
  });

  return { prepare };
});
