import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { Tag } from "@nomoss/aws-sdk/cloudfront/schemas";
import type { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Array as Arr, Effect, Match, Schema, Stream } from "effect";
import { AwsResourceTags } from "../resourceTags.js";

/**
 * Use the ARN CloudFront returned even when the resource's other operations
 * use its name or ID. Removing tags only withdraws keys from the stack's
 * previous declaration.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (ListTagsForResource, TagResource and UntagResource)
 * @see ../resourceTags.ts (AwsResourceTags.forResource)
 */
export const cloudFrontTags = Effect.fn("cloudFrontTags")(function* () {
  const cloudFront = yield* makeCloudFrontClient;
  const shared = yield* AwsResourceTags;
  const tags = shared.forResource({
    declared: Schema.Array(Tag),
    observed: Schema.Array(Tag),
    key: ({ Key }) => Key,
  });
  const read = (Resource: AwsArn) =>
    cloudFront
      .listTagsForResource({ Resource })
      .pipe(Effect.map(({ Tags }) => Tags.Items ?? []));
  const reconcile = Effect.fnUntraced(function* (
    arn: AwsArn,
    desired: Effect.Success<ReturnType<typeof tags.prepare>>,
    previous?: Effect.Success<ReturnType<typeof tags.prepare>>,
  ) {
    const changes = tags.reconcile(desired, previous);

    yield* read(arn).pipe(
      changes.planWrites.incremental,
      Stream.runForEach((write) =>
        Match.value(write).pipe(
          Match.tagsExhaustive({
            UpsertTags: ({ tags: Items }) =>
              cloudFront.tagResource({ Resource: arn, Tags: { Items } }),
            RemoveTags: ({ tags }) =>
              cloudFront.untagResource({
                Resource: arn,
                TagKeys: { Items: Arr.map(tags, ({ Key }) => Key) },
              }),
          }),
        ),
      ),
    );

    return { confirm: () => changes.confirm(read(arn)) };
  });

  return { prepare: tags.prepare, reconcile };
});
