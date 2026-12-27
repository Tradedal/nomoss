import { makeEFSClient } from "@nomoss/aws-sdk/efs";
import { Tag } from "@nomoss/aws-sdk/efs/schemas";
import { Data, Effect, Match, Schema, Stream } from "effect";
import { makeAwsCreateAttempt } from "../createAttempt.js";
import { AwsResourceTags } from "../resourceTags.js";

class EfsCreateReplayUnavailable extends Data.TaggedError(
  "EfsCreateReplayUnavailable",
)<{
  readonly logicalId: string;
}> {
  override get message() {
    return `EFS cannot replay creation of "${this.logicalId}" with this request and AWS target.`;
  }
}

const tags = Schema.Array(Tag);

/**
 * The efsResources Effect uses each resource's creation token to recover
 * its ID after a lost response. Both file systems and access points return
 * their tags in the description. A later update can remove only the keys
 * that belonged to the previous declaration.
 *
 * @see ../../../../refs/aws-api-models/models/efs/service/2015-02-01/efs-2015-02-01.json (FileSystemAlreadyExists, AccessPointAlreadyExists, TagResource, UntagResource)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runForEach)
 */
export const efsResources = Effect.gen(function* () {
  const client = yield* makeEFSClient;
  const attempt = yield* makeAwsCreateAttempt(
    (logicalId) => new EfsCreateReplayUnavailable({ logicalId }),
  );

  const entries = (yield* AwsResourceTags).forResource({
    declared: tags,
    observed: tags,
    key: ({ Key }) => Key,
  });

  const reconcile = Effect.fnUntraced(function* (
    desired: typeof tags.Encoded = [],
    previous: typeof tags.Encoded = [],
  ) {
    const declared = yield* entries.prepare(desired);
    const saved = yield* entries.prepare(previous);
    const changes = entries.reconcile(declared, saved);

    const apply = (ResourceId: string, observed: readonly Tag[] = []) =>
      Effect.succeed(observed).pipe(
        changes.planWrites.incremental,
        Stream.runForEach((write) =>
          Match.value(write).pipe(
            Match.tagsExhaustive({
              RemoveTags: ({ tags }) =>
                client.untagResource({
                  ResourceId,
                  TagKeys: tags.map(({ Key }) => Key),
                }),
              UpsertTags: ({ tags }) =>
                client.tagResource({ ResourceId, Tags: tags }),
            }),
          ),
        ),
      );

    return { apply, matches: changes.matches };
  });

  return { client, attempt, reconcile };
});
