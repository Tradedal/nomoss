import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import { Tag } from "@nomoss/aws-sdk/rds/schemas";
import type { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Effect, Match, Schema, Stream } from "effect";
import { AwsResourceTags } from "../resourceTags.js";

const tag = Schema.Struct({
  Key: Schema.requiredKey(Tag.fields.Key),
  Value: Schema.requiredKey(Tag.fields.Value).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed("")),
  ),
});

export const rdsTags = Schema.Array(tag);

/**
 * The rdsResourceTags helper uses the resource ARN for tag changes because
 * several kinds of RDS resource can have the same name. It removes only the
 * keys the stack previously declared.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (ListTagsForResource, AddTagsToResource and RemoveTagsFromResource)
 */
export const rdsResourceTags = Effect.gen(function* () {
  const client = yield* makeRDSClient;

  const tags = (yield* AwsResourceTags).forResource({
    declared: rdsTags,
    observed: rdsTags,
    key: ({ Key }) => Key,
  });

  const read = (ResourceName: AwsArn) =>
    client
      .listTagsForResource({ ResourceName })
      .pipe(
        Effect.flatMap(({ TagList }) =>
          Schema.decodeUnknownEffect(rdsTags)(TagList ?? []),
        ),
      );

  const reconcile = Effect.fnUntraced(function* (
    next: ReadonlyArray<Tag> | undefined,
    previous: ReadonlyArray<Tag> | undefined,
  ) {
    const owned = yield* tags.prepare(next ?? []);
    const prior = yield* tags.prepare(previous ?? []);

    const change = tags.reconcile(owned, prior);

    const apply = (
      ResourceName: AwsArn,
      observed: typeof rdsTags.Type | undefined,
    ) =>
      Effect.succeed(observed ?? []).pipe(
        change.planWrites.incremental,
        Stream.runForEach((write) =>
          Match.value(write).pipe(
            Match.tagsExhaustive({
              UpsertTags: ({ tags: Tags }) =>
                client.addTagsToResource({ ResourceName, Tags }),
              RemoveTags: ({ tags }) =>
                client.removeTagsFromResource({
                  ResourceName,
                  TagKeys: tags.map(({ Key }) => Key),
                }),
            }),
          ),
        ),
      );

    return { apply, matches: change.matches };
  });

  return { read, reconcile };
});
