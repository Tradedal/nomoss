import { makeCloudWatchClient } from "@nomoss/aws-sdk/cloudwatch";
import { Tag } from "@nomoss/aws-sdk/cloudwatch/schemas";
import type { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Array as Arr, Effect, Match, Schema, Stream } from "effect";
import { AwsResourceTags } from "../resourceTags.js";

const cloudWatchTags = Schema.Array(Tag);

/**
 * The cloudWatchTagging helper lets alarms and dashboards withdraw tags they
 * own while preserving tags added independently. AWS applies tag operations
 * to the resource ARN separately from changes to its configuration.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch/service/2010-08-01/cloudwatch-2010-08-01.json (ListTagsForResource, TagResource, and UntagResource)
 */
export const cloudWatchTagging = Effect.gen(function* () {
  const cloudwatch = yield* makeCloudWatchClient;
  const tags = (yield* AwsResourceTags).forResource({
    declared: cloudWatchTags,
    observed: cloudWatchTags,
    key: ({ Key }) => Key,
  });

  const read = (ResourceARN: AwsArn) =>
    cloudwatch
      .listTagsForResource({ ResourceARN })
      .pipe(Effect.map(({ Tags }) => Tags ?? []));

  const write = (
    ResourceARN: AwsArn,
    observed: ReadonlyArray<Tag>,
    changes: ReturnType<typeof tags.reconcile>,
  ) =>
    Effect.succeed(observed).pipe(
      changes.planWrites.incremental,
      Stream.runForEach((change) =>
        Match.value(change).pipe(
          Match.tagsExhaustive({
            UpsertTags: ({ tags: Tags }) =>
              cloudwatch.tagResource({ ResourceARN, Tags }),
            RemoveTags: ({ tags }) =>
              cloudwatch.untagResource({
                ResourceARN,
                TagKeys: Arr.map(tags, ({ Key }) => Key),
              }),
          }),
        ),
      ),
    );

  return { ...tags, read, write };
});
