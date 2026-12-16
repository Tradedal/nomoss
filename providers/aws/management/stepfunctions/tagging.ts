import { makeStepFunctionsClient } from "@nomoss/aws-sdk/sfn";
import { Tag } from "@nomoss/aws-sdk/sfn/schemas";
import type { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Data, Effect, Match, Schema, Stream } from "effect";
import type { ResourceNode } from "nomoss/core/resource/model";
import { makeAwsResourceName } from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";

const tag = Tag.pipe(
  Schema.fieldsAssign({ key: Schema.requiredKey(Tag.fields.key) }),
);

export const stepFunctionsTagList = Schema.Array(tag);
const decodeObserved = Schema.decodeUnknownEffect(stepFunctionsTagList);

const inputTags = Schema.Array(
  Tag.pipe(Schema.encodeKeys({ key: "Key", value: "Value" })),
);

const decodeTags = Schema.decodeUnknownEffect(inputTags);

const ownershipTag = "nomoss:creation-id";

class StepFunctionsOwnershipConflict extends Data.TaggedError(
  "StepFunctionsOwnershipConflict",
)<{ readonly Arn: string }> {}

/**
 * Updating Step Functions tags uses the resource ARN returned at creation.
 * Reconciliation withdraws tags the stack previously declared and preserves
 * tags added through other operations.
 *
 * @see ../../../../refs/aws-api-models/models/sfn/service/2016-11-23/sfn-2016-11-23.json (ListTagsForResource, TagResource, and UntagResource)
 */
export const stepFunctionsTagging = Effect.gen(function* () {
  const states = yield* makeStepFunctionsClient;
  const nameFor = yield* makeAwsResourceName;

  const tags = (yield* AwsResourceTags).forResource({
    declared: stepFunctionsTagList,
    observed: stepFunctionsTagList,
    key: ({ key }) => key,
  });

  const read = (resourceArn: AwsArn) =>
    states
      .listTagsForResource({ resourceArn })
      .pipe(Effect.flatMap(({ tags }) => decodeObserved(tags ?? [])));

  const prepare = (node: ResourceNode, declared: unknown) =>
    decodeTags(declared).pipe(
      Effect.filterOrFail(
        (tags) => tags.every(({ key }) => key !== ownershipTag),
        () => new StepFunctionsOwnershipConflict({ Arn: ownershipTag }),
      ),
      Effect.flatMap((declared) =>
        nameFor(node).pipe(
          Effect.flatMap((value) =>
            tags.prepare([...declared, { key: ownershipTag, value }]),
          ),
        ),
      ),
    );

  const verifyOwner = (
    node: ResourceNode,
    Arn: AwsArn,
    live: ReadonlyArray<Tag>,
  ) =>
    nameFor(node).pipe(
      Effect.filterOrFail(
        (expected) =>
          live.some(
            ({ key, value }) => key === ownershipTag && value === expected,
          ),
        () => new StepFunctionsOwnershipConflict({ Arn }),
      ),
      Effect.asVoid,
    );

  const write = (
    resourceArn: AwsArn,
    observed: ReadonlyArray<Tag>,
    changes: ReturnType<typeof tags.reconcile>,
  ) =>
    Effect.succeed(observed).pipe(
      changes.planWrites.incremental,
      Stream.runForEach((change) =>
        Match.value(change).pipe(
          Match.tagsExhaustive({
            UpsertTags: ({ tags }) => states.tagResource({ resourceArn, tags }),

            RemoveTags: ({ tags }) =>
              states.untagResource({
                resourceArn,
                tagKeys: tags.map(({ key }) => key),
              }),
          }),
        ),
      ),
    );

  return { prepare, reconcile: tags.reconcile, read, write, verifyOwner };
});
