import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { Tags, UntagResourceRequest } from "@nomoss/aws-sdk/lambda/schemas";
import { Array as Arr, Effect, Match, Record, Schema, Stream } from "effect";
import { AwsResourceTags } from "../resourceTags.js";

const tag = Schema.Struct({
  Key: UntagResourceRequest.fields.TagKeys.value,
  Value: Tags.value,
});
const declaration = tag.mapFields((fields) => ({
  ...fields,
  Value: fields.Value.pipe(Schema.withDecodingDefaultKey(Effect.succeed(""))),
}));
const tagMap = (entries: ReadonlyArray<typeof tag.Type>) =>
  Record.fromIterableWith(entries, ({ Key, Value }) => [Key, Value]);

/**
 * Lambda accepts tags by ARN and represents a declared tag without a value
 * as an empty string. The same ownership rules apply to functions, event
 * source mappings, and signing configurations: removing a declaration
 * withdraws only keys the stack previously set.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (TagResource, ListTags, UntagResource)
 * @see ../resourceTags.ts (forResource)
 */
export const makeLambdaTagsFor = (
  lambda: Pick<
    Effect.Success<typeof makeLambdaClient>,
    "listTags" | "tagResource" | "untagResource"
  >,
) =>
  Effect.gen(function* () {
    const shared = yield* AwsResourceTags;
    const tags = shared.forResource({
      declared: Schema.Array(declaration),
      observed: Schema.Array(tag),
      key: ({ Key }) => Key,
    });

    const plan = Effect.fn("LambdaTags.plan")(function* (
      desired: ReadonlyArray<typeof declaration.Encoded> = [],
      previous: ReadonlyArray<typeof declaration.Encoded> = [],
    ) {
      const { wanted, owned } = yield* Effect.all({
        wanted: tags.prepare(desired),
        owned: tags.prepare(previous),
      });
      const changes = tags.reconcile(wanted, owned);

      const forArn = (Resource: string) => {
        const read = Effect.fn("LambdaTags.read")(() =>
          lambda.listTags({ Resource }).pipe(
            Effect.map(({ Tags = {} }) =>
              Arr.map(Record.toEntries(Tags), ([Key, Value]) => ({
                Key,
                Value,
              })),
            ),
          ),
        );
        const apply = read().pipe(
          changes.planWrites.incremental,
          Stream.runForEach((write) =>
            Match.value(write).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  lambda.untagResource({
                    Resource,
                    TagKeys: Arr.map(tags, ({ Key }) => Key),
                  }),
                UpsertTags: ({ tags }) =>
                  lambda.tagResource({ Resource, Tags: tagMap(tags) }),
              }),
            ),
          ),
        );

        return { apply, confirm: changes.confirm(read()) };
      };

      return { createTags: tagMap(Record.values(wanted)), forArn };
    });

    return { plan };
  });

/**
 * The Lambda client handles tags for functions and supporting resources. A
 * MicroVM image uses the same ownership rules through its own service client,
 * whose ARN schema accepts the image identifier.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-microvms/service/2025-09-09/lambda-microvms-2025-09-09.json (TagResource)
 */
export const makeLambdaTags = Effect.flatMap(
  makeLambdaClient,
  makeLambdaTagsFor,
);
