import { makeKinesisClient } from "@nomoss/aws-sdk/kinesis";
import { Tag } from "@nomoss/aws-sdk/kinesis/schemas";
import type { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Effect, Match, Option, Record, Schema, Stream } from "effect";
import { AwsResourceTags } from "../resourceTags.js";

export const kinesisTags = Schema.Array(Tag);

const tagValues = (values: readonly Tag[]) =>
  Record.fromEntries(
    values.map(({ Key, Value }) => [Key, Value ?? ""] as const),
  );

/**
 * Stream and consumer creation accept a map, while ListTagsForResource
 * reports individual entries. Only the stack's previous keys can be withdrawn.
 *
 * @see ../../../../refs/aws-api-models/models/kinesis/service/2013-12-02/kinesis-2013-12-02.json (TagMap, ListTagsForResource, TagResource, UntagResource)
 */
export const kinesisResourceTags = Effect.gen(function* () {
  const client = yield* makeKinesisClient;
  const tags = (yield* AwsResourceTags).forResource({
    declared: kinesisTags,
    observed: kinesisTags,
    key: ({ Key }) => Key,
    equivalent: (left, right) => (left.Value ?? "") === (right.Value ?? ""),
  });

  const read = (ResourceARN: AwsArn) =>
    client
      .listTagsForResource({ ResourceARN })
      .pipe(Effect.map(({ Tags }) => Tags ?? []));

  const reconcile = Effect.fnUntraced(function* (
    desired: readonly Tag[] = [],
    previous: readonly Tag[] = [],
  ) {
    const next = yield* tags.prepare(desired);
    const prior = yield* tags.prepare(previous);
    const change = tags.reconcile(next, prior);

    const apply = (ResourceARN: AwsArn, observed: readonly Tag[] = []) =>
      Effect.succeed(observed).pipe(
        change.planWrites.incremental,
        Stream.runForEach((write) =>
          Match.value(write).pipe(
            Match.tagsExhaustive({
              RemoveTags: ({ tags }) =>
                client.untagResource({
                  ResourceARN,
                  TagKeys: tags.map((tag) => tag.Key),
                }),
              UpsertTags: ({ tags }) =>
                client.tagResource({ ResourceARN, Tags: tagValues(tags) }),
            }),
          ),
        ),
      );

    const Tags = Option.liftPredicate(
      desired,
      (values) => values.length > 0,
    ).pipe(Option.map(tagValues), Option.getOrUndefined);

    return { Tags, apply, matches: change.matches };
  });

  return { read, reconcile };
});
