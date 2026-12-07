import { makeS3Client } from "@nomoss/aws/s3";
import * as S3 from "@nomoss/aws/s3/schemas";
import { makeS3ControlClient } from "@nomoss/aws/s3-control";
import {
  Array as Arr,
  Boolean as Bool,
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Record,
  Schema,
} from "effect";
import {
  prepareResourceEntries,
  reconcileResourceEntries,
} from "nomoss/core/resource/resourceEntries";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import {
  type BucketTarget,
  checksumAlgorithm,
  errorCode,
} from "./bucketRequests.js";

/**
 * The application's tag ownership stays the same when ABAC changes which
 * AWS operation can update tags.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class S3BucketTags extends Context.Service<S3BucketTags>()(
  "@nomoss/aws/management/s3/bucketTags/S3BucketTags",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;
      const control = yield* makeS3ControlClient;

      /** The reconcile method reads live ABAC before it chooses the API that can write tags. */
      const reconcile = Effect.fn("S3BucketTags.reconcile")(function* (
        target: BucketTarget,
        ResourceArn: string,
        desired: Readonly<Record<string, S3.Tag>>,
        previous: Readonly<Record<string, S3.Tag>>,
      ) {
        const { AbacStatus } = yield* s3.getBucketAbac(target);
        const enabled = AbacStatus?.Status === "Enabled";

        const tagged = { AccountId: target.ExpectedBucketOwner, ResourceArn };
        const read = Bool.match(enabled, {
          onTrue: () =>
            control
              .listTagsForResource(tagged)
              .pipe(Effect.map(({ Tags }) => Tags ?? [])),
          onFalse: () =>
            s3.getBucketTagging(target).pipe(
              Effect.map(({ TagSet }) => TagSet),
              Effect.catchIf(errorCode("NoSuchTagSet"), () =>
                Effect.succeed([]),
              ),
            ),
        });

        return yield* reconcileResourceEntries(desired, previous, {
          key: (tag) => tag.Key,
          equivalent: Equal.equals,
          read,
          write: (changed, removed) =>
            Bool.match(enabled, {
              onTrue: () =>
                Effect.all(
                  [
                    control
                      .tagResource({
                        AccountId: tagged.AccountId,
                        ResourceArn,
                        Tags: changed,
                      })
                      .pipe(Effect.when(Effect.succeed(changed.length > 0))),
                    control
                      .untagResource({
                        AccountId: tagged.AccountId,
                        ResourceArn,
                        TagKeys: removed.map(({ Key }) => Key),
                      })
                      .pipe(Effect.when(Effect.succeed(removed.length > 0))),
                  ],
                  { discard: true },
                ),
              onFalse: () =>
                read.pipe(
                  Effect.flatMap((existing) => {
                    const dropped = Record.fromIterableBy(
                      removed,
                      ({ Key }) => Key,
                    );

                    const updated = Record.fromIterableBy(
                      Arr.appendAll(
                        existing.filter(({ Key }) => !Record.has(dropped, Key)),
                        changed,
                      ),
                      ({ Key }) => Key,
                    );
                    const TagSet = Record.values(updated);

                    return Bool.match(Arr.isReadonlyArrayEmpty(TagSet), {
                      onTrue: () => s3.deleteBucketTagging(target),
                      onFalse: () =>
                        s3.putBucketTagging({
                          Bucket: target.Bucket,
                          ExpectedBucketOwner: target.ExpectedBucketOwner,
                          ChecksumAlgorithm: checksumAlgorithm,
                          Tagging: { TagSet },
                        }),
                    });
                  }),
                ),
            }),
        });
      });

      /**
       * The prepare service method validates the tags the application owns
       * and the ABAC setting that determines which AWS tagging API is available.
       * Dropping a previously declared ABAC setting disables it.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketAbac)
       * @see ../../../../src/core/resource/resourceEntries.ts (prepareResourceEntries)
       */
      const prepare = Effect.fn("S3BucketTags.prepare")(function* (
        target: BucketTarget,
        desired: AWSBucketRequest,
        previous: AWSBucketRequest,
      ) {
        const { Bucket, ExpectedBucketOwner } = target;

        const abac = Match.value(desired.AbacStatus).pipe(
          Match.when(Match.defined, (status) => Option.some(status)),
          Match.orElse(() =>
            Option.liftPredicate(
              "Disabled" as const,
              () => previous.AbacStatus !== undefined,
            ),
          ),
        );

        const abacRequest = yield* abac.pipe(
          Option.map((Status) =>
            Schema.decodeEffect(Schema.toType(S3.PutBucketAbacRequest))({
              Bucket,
              ExpectedBucketOwner,
              ChecksumAlgorithm: checksumAlgorithm,
              AbacStatus: { Status },
            }),
          ),
          Effect.transposeOption,
        );

        const tags = yield* prepareResourceEntries(
          "Tags",
          desired.Tags ?? [],
          (tag) => tag.Key,
          Equal.equals,
        );
        const oldTags = yield* prepareResourceEntries(
          "Tags",
          previous.Tags ?? [],
          (tag) => tag.Key,
          Equal.equals,
        );

        return { abac, abacRequest, tags, oldTags };
      });

      type BucketTags = Effect.Success<ReturnType<typeof prepare>>;

      /**
       * The apply service method preserves tags the application never
       * declared. S3 Control changes individual tags when ABAC is enabled. The
       * bucket tagging API replaces the list, so the policy keeps the other entries
       * in that request. The returned check reads the resulting tags.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketTagging and GetBucketAbac)
       * @see ../../../../src/core/resource/resourceEntries.ts (reconcileResourceEntries)
       */
      const apply = Effect.fn("S3BucketTags.apply")(function* (
        target: BucketTarget,
        Arn: string,
        { abac, abacRequest, tags, oldTags }: BucketTags,
      ) {
        yield* abacRequest.pipe(
          Option.map(s3.putBucketAbac),
          Effect.transposeOption,
        );

        const managed =
          !Record.isEmptyRecord(tags) || !Record.isEmptyRecord(oldTags);

        const tagsMatch = yield* reconcile(target, Arn, tags, oldTags).pipe(
          Effect.when(Effect.succeed(managed)),
        );

        return () =>
          Effect.all([
            abac.pipe(
              Option.map((expected) =>
                s3
                  .getBucketAbac(target)
                  .pipe(
                    Effect.map(
                      ({ AbacStatus }) => AbacStatus?.Status === expected,
                    ),
                  ),
              ),
              Effect.transposeOption,
              Effect.map(Option.getOrElse(() => true)),
            ),

            Option.match(tagsMatch, {
              onNone: () => Effect.succeed(true),
              onSome: (confirm) => confirm(),
            }),
          ]).pipe(
            Effect.map(([abacMatches, tagsMatch]) => abacMatches && tagsMatch),
          );
      });

      return { prepare, apply };
    }),
  },
) {}

export const s3BucketTagsLayer = Layer.effect(S3BucketTags, S3BucketTags.make);
