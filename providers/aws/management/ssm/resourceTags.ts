import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import { type ResourceTypeForTagging, Tag } from "@nomoss/aws-sdk/ssm/schemas";
import { Effect, Match, Schema, Stream } from "effect";
import { AwsResourceTags } from "../resourceTags.js";

/**
 * A window, document or association can retain tags that another tool added
 * after the stack last applied its declaration.
 *
 * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (ListTagsForResource, AddTagsToResource, RemoveTagsFromResource)
 */
export const ssmResourceTags = Effect.fnUntraced(function* (
  ResourceType: ResourceTypeForTagging,
) {
  const client = yield* makeSSMClient;

  const tags = (yield* AwsResourceTags).forResource({
    declared: Schema.Array(Tag),
    observed: Schema.Array(Tag),
    key: ({ Key }) => Key,
  });

  /**
   * A failed read must leave the previous ownership record intact.
   *
   * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (ListTagsForResource)
   */
  const list = (ResourceId: string) =>
    client
      .listTagsForResource({ ResourceType, ResourceId })
      .pipe(Effect.map(({ TagList }) => TagList ?? []));

  /**
   * The stack can remove only keys it previously declared.
   *
   * @see ../resourceTags.ts (AwsResourceTags.forResource)
   */
  const reconcile = Effect.fnUntraced(function* (
    desired: ReadonlyArray<Tag> = [],
    previous: ReadonlyArray<Tag> = [],
  ) {
    const next = yield* tags.prepare(desired);
    const prior = yield* tags.prepare(previous);

    const change = tags.reconcile(next, prior);

    const apply = (ResourceId: string, observed: ReadonlyArray<Tag> = []) =>
      Effect.succeed(observed).pipe(
        change.planWrites.incremental,
        Stream.runForEach((write) =>
          Match.value(write).pipe(
            Match.tagsExhaustive({
              UpsertTags: ({ tags: Tags }) =>
                client.addTagsToResource({ ResourceType, ResourceId, Tags }),
              RemoveTags: ({ tags }) =>
                client.removeTagsFromResource({
                  ResourceType,
                  ResourceId,
                  TagKeys: tags.map(({ Key }) => Key),
                }),
            }),
          ),
        ),
      );

    return { matches: change.matches, apply };
  });

  return { list, reconcile };
});
