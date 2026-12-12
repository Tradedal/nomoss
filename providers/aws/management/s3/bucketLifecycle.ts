import { makeS3Client } from "@nomoss/aws-sdk/s3";
import * as S3 from "@nomoss/aws-sdk/s3/schemas";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Schema,
} from "effect";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import {
  type BucketTarget,
  checksumAlgorithm,
  defined,
  filterBy,
  invalidBucketWhen,
  present,
} from "./bucketRequests.js";

type LifecycleRule = NonNullable<
  AWSBucketRequest["LifecycleConfiguration"]
>["Rules"][number];

const objectSize = Schema.decodeEffect(
  Schema.NumberFromString.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ),
);

const transitionStorageClass = (storageClass: string) =>
  Match.value(storageClass).pipe(
    Match.when("Glacier", () => "GLACIER"),
    Match.orElse((value) => value),
  );

/**
 * Each lifecycle rule uses the generated S3 request schema before it can
 * change object expiration or storage tiers. The policy clears the bucket's
 * lifecycle rules only after the application removes its declared configuration.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (LifecycleRule, DeleteBucketLifecycle)
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class S3BucketLifecycle extends Context.Service<S3BucketLifecycle>()(
  "@nomoss/aws-provider/management/s3/bucketLifecycle/S3BucketLifecycle",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;

      /**
       * The decodeRule method maps a Registry lifecycle rule to S3 fields.
       * The Registry uses strings for object sizes; S3 expects numeric filter
       * limits. The new rule can only reach apply once those limits decode.
       *
       * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-s3-bucket.json (Rule.Transition and Rule.Transitions)
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (LifecycleRuleFilter)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (transposeOption)
       */
      const decodeRule = Effect.fn("S3BucketLifecycle.decodeRule")(function* (
        rule: LifecycleRule,
      ) {
        yield* invalidBucketWhen(
          rule.Transition !== undefined && rule.Transitions !== undefined,
          "Declare Transition or Transitions for an S3 lifecycle rule",
        );

        yield* invalidBucketWhen(
          rule.NoncurrentVersionTransition !== undefined &&
            rule.NoncurrentVersionTransitions !== undefined,
          "Declare NoncurrentVersionTransition or NoncurrentVersionTransitions for an S3 lifecycle rule",
        );

        const filter = yield* Effect.all({
          ObjectSizeGreaterThan: Option.fromUndefinedOr(
            rule.ObjectSizeGreaterThan,
          ).pipe(Option.map(objectSize), Effect.transposeOption),
          ObjectSizeLessThan: Option.fromUndefinedOr(
            rule.ObjectSizeLessThan,
          ).pipe(Option.map(objectSize), Effect.transposeOption),
        });

        const noncurrentExpiration = Match.value(
          rule.NoncurrentVersionExpiration,
        ).pipe(
          Match.when(Match.defined, (expiration) => expiration),
          Match.orElse(() =>
            present(
              defined({
                NoncurrentDays: rule.NoncurrentVersionExpirationInDays,
              }),
            ),
          ),
        );

        return defined({
          ID: rule.Id,
          Status: rule.Status,
          Filter: filterBy(
            {
              Prefix: rule.Prefix,
              ObjectSizeGreaterThan: Option.getOrUndefined(
                filter.ObjectSizeGreaterThan,
              ),
              ObjectSizeLessThan: Option.getOrUndefined(
                filter.ObjectSizeLessThan,
              ),
            },
            rule.TagFilters,
          ),
          Expiration: present(
            defined({
              Date: rule.ExpirationDate,
              Days: rule.ExpirationInDays,
              ExpiredObjectDeleteMarker: rule.ExpiredObjectDeleteMarker,
            }),
          ),
          AbortIncompleteMultipartUpload: rule.AbortIncompleteMultipartUpload,
          Transitions: present(
            Match.value(rule.Transition)
              .pipe(
                Match.when(Match.defined, (transition) => [transition]),
                Match.orElse(() => Arr.fromNullishOr(rule.Transitions).flat()),
              )
              .map(({ StorageClass, TransitionDate, TransitionInDays }) =>
                defined({
                  StorageClass: transitionStorageClass(StorageClass),
                  Date: TransitionDate,
                  Days: TransitionInDays,
                }),
              ),
          ),
          NoncurrentVersionTransitions: present(
            Match.value(rule.NoncurrentVersionTransition)
              .pipe(
                Match.when(Match.defined, (transition) => [transition]),
                Match.orElse(() =>
                  Arr.fromNullishOr(rule.NoncurrentVersionTransitions).flat(),
                ),
              )
              .map(
                ({ StorageClass, TransitionInDays, NewerNoncurrentVersions }) =>
                  defined({
                    StorageClass: transitionStorageClass(StorageClass),
                    NoncurrentDays: TransitionInDays,
                    NewerNoncurrentVersions,
                  }),
              ),
          ),
          NoncurrentVersionExpiration: noncurrentExpiration,
        });
      });

      /**
       * The prepare service method validates a change to the bucket's object
       * expiration and transition rules. Dropping a previously declared
       * configuration requests removal. Omission from both declarations
       * leaves the bucket's rules alone.
       *
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeUnknownEffect and toType)
       */
      const prepare = Effect.fn("S3BucketLifecycle.prepare")(function* (
        { Bucket, ExpectedBucketOwner }: BucketTarget,
        desired: AWSBucketRequest,
        previous: AWSBucketRequest,
      ) {
        const requested = desired.LifecycleConfiguration;
        const changed = !Equal.equals(
          requested,
          previous.LifecycleConfiguration,
        );

        const request = yield* Option.fromUndefinedOr(requested).pipe(
          Option.filter(() => changed),
          Option.map(
            Effect.fn("S3BucketLifecycle.prepareRequest")(function* ({
              Rules,
              TransitionDefaultMinimumObjectSize,
            }) {
              const rules = yield* Effect.forEach(Rules, decodeRule);

              return yield* Schema.decodeUnknownEffect(
                Schema.toType(S3.PutBucketLifecycleConfigurationRequest),
              )(
                defined({
                  Bucket,
                  ExpectedBucketOwner,
                  ChecksumAlgorithm: checksumAlgorithm,
                  TransitionDefaultMinimumObjectSize,
                  LifecycleConfiguration: { Rules: rules },
                }),
              );
            }),
          ),
          Effect.transposeOption,
        );

        return { request, clear: changed && requested === undefined };
      });

      /**
       * The apply service method uses DeleteBucketLifecycle to withdraw the
       * app's rules. Submitting an empty rule set does not express that action.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (DeleteBucketLifecycle)
       */
      const apply = Effect.fn("S3BucketLifecycle.apply")(function* (
        target: BucketTarget,
        plan: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        yield* plan.request.pipe(
          Option.map(s3.putBucketLifecycleConfiguration),
          Effect.transposeOption,
        );

        yield* s3
          .deleteBucketLifecycle(target)
          .pipe(Effect.when(Effect.succeed(plan.clear)));
      });

      return { prepare, apply };
    }),
  },
) {}

export const s3BucketLifecycleLayer = Layer.effect(
  S3BucketLifecycle,
  S3BucketLifecycle.make,
);
