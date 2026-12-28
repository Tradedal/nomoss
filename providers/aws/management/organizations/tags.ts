import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { Tag } from "@nomoss/aws-sdk/organizations/schemas";
import { Effect, Match, Schema, Stream } from "effect";
import { AwsResourceTags } from "../resourceTags.js";

/**
 * The organizationTags operation compares the declared tags with those on the
 * saved Organizations resource. A withdrawn key is removed only when the
 * stack previously owned it.
 *
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (ListTagsForResource, TagResource, UntagResource)
 */
export const organizationTags = Effect.fnUntraced(function* () {
  const client = yield* makeOrganizationsClient;

  const tags = (yield* AwsResourceTags).forResource({
    declared: Schema.Array(Tag),
    observed: Schema.Array(Tag),
    key: ({ Key }) => Key,
  });

  const list = (ResourceId: string) =>
    client.listTagsForResourcePages({ ResourceId }).pipe(
      Stream.flatMap(({ Tags }) => Stream.fromIterable(Tags ?? [])),
      Stream.runCollect,
    );

  const reconcile = Effect.fnUntraced(function* (
    desired: ReadonlyArray<Tag> = [],
    previous: ReadonlyArray<Tag> = [],
  ) {
    const next = yield* tags.prepare(desired);
    const prior = yield* tags.prepare(previous);
    const change = tags.reconcile(next, prior);

    const apply = (ResourceId: string, observed: ReadonlyArray<Tag>) =>
      Effect.succeed(observed).pipe(
        change.planWrites.incremental,
        Stream.runForEach((write) =>
          Match.value(write).pipe(
            Match.tagsExhaustive({
              UpsertTags: ({ tags: Tags }) =>
                client.tagResource({ ResourceId, Tags }),
              RemoveTags: ({ tags }) =>
                client.untagResource({
                  ResourceId,
                  TagKeys: tags.map(({ Key }) => Key),
                }),
            }),
          ),
        ),
      );

    return { apply, matches: change.matches };
  });

  return { list, reconcile };
});
