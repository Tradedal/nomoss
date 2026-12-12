import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  type Tag as ObservedTag,
  type ResourceType,
  Tag1,
  type TagSpecification,
} from "@nomoss/aws-sdk/ec2/schemas";
import {
  Array as Arr,
  Effect,
  Match,
  Record,
  Schema,
  String as Str,
  Stream,
} from "effect";
import { AwsResourceTags } from "../resourceTags.js";

const tagKey = Tag1.fields.Key.schema.check(
  Schema.isMinCodePoints(1),
  Schema.isMaxCodePoints(127),
);
const tagValue = Tag1.fields.Value.schema.check(Schema.isMaxCodePoints(256));

/**
 * The declaredTag schema rejects the prefix reserved for EC2 tags. The
 * observedTag schema still accepts those tags in a resource snapshot.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (Tag and DeleteTagsRequest.Tags)
 */
const declaredTag = Schema.Struct({
  Key: tagKey.check(
    Schema.makeFilter((key) => !Str.startsWith("aws:")(key), {
      expected: "a tag key without the aws: prefix",
    }),
  ),
  Value: tagValue,
});
const observedTag = Schema.Struct({
  Key: tagKey,
  Value: tagValue.pipe(Schema.withDecodingDefaultKey(Effect.succeed(""))),
});

type OwnedTags = Readonly<Record<string, typeof declaredTag.Type>>;
type TagSnapshot = { readonly Tags?: ReadonlyArray<ObservedTag> };

/**
 * The ec2ResourceTags operation supplies the tag specification for create
 * and accepts the existing resource from a lifecycle read for apply or
 * confirmation. A resource that exists and omits Tags has an empty tag set.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (TagSpecification, CreateTags, and DeleteTags)
 */
export const ec2ResourceTags = Effect.fn("ec2ResourceTags")(function* (
  ResourceType: ResourceType,
) {
  const ec2 = yield* makeEC2Client;
  const tagService = yield* AwsResourceTags;
  const tags = tagService.forResource({
    declared: Schema.Array(declaredTag),
    observed: Schema.Array(observedTag),
    key: ({ Key }) => Key,
  });

  const specifications = (
    tags: OwnedTags,
  ): { readonly TagSpecifications?: ReadonlyArray<TagSpecification> } =>
    Arr.match(Record.values(tags), {
      onEmpty: () => ({}),
      onNonEmpty: (Tags) => ({
        TagSpecifications: [{ ResourceType, Tags }],
      }),
    });

  const reconcile = (id: string, desired: OwnedTags, previous?: OwnedTags) => {
    const change = tags.reconcile(desired, previous);

    return {
      apply: ({ Tags }: TagSnapshot) =>
        Effect.succeed(Tags ?? []).pipe(
          change.planWrites.incremental,
          Stream.runForEach((write) =>
            Match.value(write).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  ec2.deleteTags({ Resources: [id], Tags: tags }),
                UpsertTags: ({ tags }) =>
                  ec2.createTags({ Resources: [id], Tags: tags }),
              }),
            ),
          ),
        ),
      confirmed: ({ Tags }: TagSnapshot) =>
        change.confirm(Effect.succeed(Tags ?? [])),
    };
  };

  return { prepare: tags.prepare, specifications, reconcile };
});
