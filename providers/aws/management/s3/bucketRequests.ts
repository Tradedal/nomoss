import type * as S3 from "@nomoss/aws-sdk/s3/schemas";
import {
  Array as Arr,
  Data,
  Effect,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
} from "effect";

/** The InvalidBucketConfiguration error reports an unsupported combination before the policy writes to S3. */
export class InvalidBucketConfiguration extends Data.TaggedError(
  "InvalidBucketConfiguration",
)<{
  readonly message: string;
}> {}

/** The invalidBucketWhen function rejects a combination that its individual fields would accept. */
export const invalidBucketWhen = (condition: boolean, message: string) =>
  Effect.fail(new InvalidBucketConfiguration({ message })).pipe(
    Effect.when(Effect.succeed(condition)),
  );

/** The defined function leaves omitted fields out of the XML request while keeping explicit false and zero values. */
export const defined = <A>(fields: Readonly<Record<string, A>>) =>
  Record.filter(fields, Predicate.isNotUndefined);

/** The bucketMissing predicate treats S3's 404 as absence. An authorization failure must reach the caller. */
export const bucketMissing = Schema.is(
  Schema.TaggedStruct("AwsServiceError", { statusCode: Schema.Literal(404) }),
);

/** The errorCode predicate selects a named S3 response, such as absent ownership controls on an existing bucket. */
export const errorCode = (code: string) =>
  Schema.is(
    Schema.TaggedStruct("AwsServiceError", { code: Schema.Literal(code) }),
  );

/** The present function omits empty optional lists and XML elements from S3 requests. */
export const present = <A extends object>(value: A) =>
  Option.liftPredicate(value, (fields) => Object.keys(fields).length > 0).pipe(
    Option.getOrUndefined,
  );

/**
 * The filterBy function puts combined predicates under S3's And element.
 * A single prefix or tag goes directly into the filter.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (LifecycleRuleFilter and LifecycleRuleAndOperator)
 */
export const filterBy = (
  {
    Prefix,
    AccessPointArn,
    ObjectSizeGreaterThan,
    ObjectSizeLessThan,
  }: {
    readonly Prefix?: string;
    readonly AccessPointArn?: string;
    readonly ObjectSizeGreaterThan?: number;
    readonly ObjectSizeLessThan?: number;
  },
  tags: ReadonlyArray<S3.Tag> = [],
) => {
  const fields = defined({
    Prefix,
    AccessPointArn,
    ObjectSizeGreaterThan,
    ObjectSizeLessThan,
  });

  const count = Record.size(fields) + tags.length;

  return Match.value(count).pipe(
    Match.when(0, () => ({})),
    Match.when(1, () =>
      Option.match(Arr.head(tags), {
        onNone: () => fields,
        onSome: (Tag) => ({ Tag }),
      }),
    ),
    Match.orElse(() => ({
      And: defined({
        Prefix,
        AccessPointArn,
        ObjectSizeGreaterThan,
        ObjectSizeLessThan,
        Tags: present(tags),
      }),
    })),
  );
};

/** The BucketTarget type pairs the name with the owner account so S3 can reject a request aimed at another account's bucket. */
export type BucketTarget = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner: string;
};

export const checksumAlgorithm = "SHA256" satisfies S3.ChecksumAlgorithm;
