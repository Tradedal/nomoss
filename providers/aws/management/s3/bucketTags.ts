import { makeS3Client } from "@nomoss/aws-sdk/s3";
import * as S3 from "@nomoss/aws-sdk/s3/schemas";
import { makeS3ControlClient } from "@nomoss/aws-sdk/s3-control";
import * as S3Control from "@nomoss/aws-sdk/s3-control/schemas";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  Stream,
} from "effect";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import { AwsResourceTags } from "../resourceTags.js";
import {
  type BucketTarget,
  checksumAlgorithm,
  errorCode,
  invalidBucketWhen,
} from "./bucketRequests.js";

const bucketTagArray = Schema.Array(Schema.toType(S3.Tag));

const controlTags = Schema.toType(S3Control.TagResourceRequest.fields.Tags);

/**
 * The S3BucketTags service waits for the bucket's ABAC mode to become visible
 * before using the tagging API for that mode. The same declared keys remain
 * owned when ABAC changes.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketAbac and PutBucketAbac)
 * @see ../../../../refs/effect/migration/services.md (Context.Service with make)
 */
export class S3BucketTags extends Context.Service<S3BucketTags>()(
  "@nomoss/aws-provider/management/s3/bucketTags/S3BucketTags",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;
      const control = yield* makeS3ControlClient;
      const stabilization = yield* ResourceStabilization;
      const bucketVisibilitySchedule = stabilization.retrySchedule(
        errorCode("NoSuchResource"),
        "10 seconds",
      );
      const tags = yield* AwsResourceTags;

      const bucketTags = tags.forResource({
        declared: bucketTagArray,
        observed: bucketTagArray,
        key: ({ Key }) => Key,
      });

      const observeAbac = Effect.fn("S3BucketTags.observeAbac")(
        (target: BucketTarget) =>
          s3
            .getBucketAbac(target)
            .pipe(Effect.map(({ AbacStatus }) => AbacStatus?.Status)),
      );

      const readMode = Effect.fn("S3BucketTags.readMode")(
        (target: BucketTarget) =>
          observeAbac(target).pipe(
            Effect.flatMap(Schema.decodeUnknownEffect(S3.BucketAbacStatus)),
          ),
      );

      /**
       * The readControlTags function gives S3 Control time to expose an
       * existing bucket after its ABAC mode becomes visible. NoSuchResource
       * remains a failure if the read does not recover.
       *
       * @see ../../../../refs/aws-api-models/models/s3-control/service/2018-08-20/s3-control-2018-08-20.json (ListTagsForResource)
       * @see ../../../../src/core/resource/resourceStabilization.ts (retrySchedule)
       */
      const readControlTags = Effect.fn("S3BucketTags.readControlTags")(
        (target: S3Control.ListTagsForResourceRequest) =>
          control.listTagsForResource(target).pipe(
            Effect.retry(bucketVisibilitySchedule),
            Effect.map(({ Tags }) => Tags ?? []),
          ),
      );

      const readBucketTags = Effect.fn("S3BucketTags.readBucketTags")(
        (target: BucketTarget) =>
          s3.getBucketTagging(target).pipe(
            Effect.map(({ TagSet }) => TagSet),
            Effect.catchIf(errorCode("NoSuchTagSet"), () => Effect.succeed([])),
          ),
      );

      /**
       * The applyMode function waits for GetBucketAbac to report a requested
       * change before the caller uses the new mode. The next tag operation
       * depends on what S3 reports rather than on the PUT response.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketAbac)
       * @see ../../../../src/core/resource/resourceStabilization.ts (waitForPresence)
       */
      const applyMode = Effect.fn("S3BucketTags.applyMode")(function* (
        target: BucketTarget,
        requested: Option.Option<S3.PutBucketAbacRequest>,
      ) {
        const current = yield* readMode(target);
        const change = Option.filter(
          requested,
          ({ AbacStatus: { Status } }) => Status !== current,
        );

        yield* change.pipe(
          Option.map(s3.putBucketAbac),
          Effect.transposeOption,
        );

        return yield* change.pipe(
          Option.map((request) =>
            observeAbac(target).pipe(
              Effect.map((status) =>
                Option.fromUndefinedOr(status).pipe(
                  Option.filter((mode) => mode === request.AbacStatus.Status),
                ),
              ),
              stabilization.waitForPresence("2 minutes"),
            ),
          ),
          Effect.transposeOption,
          Effect.map(Option.getOrElse(() => current)),
        );
      });

      /**
       * The prepare service method validates desired tags against the API the
       * bucket will use. When an update leaves ABAC unmanaged, S3 supplies the
       * mode before any changes can run. The last applied keys stay available
       * for removal when validation rules for tag values change.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketAbac)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (transposeOption)
       */
      const prepare = Effect.fn("S3BucketTags.prepare")(function* (
        target: BucketTarget,
        desired: AWSBucketRequest,
        previous: AWSBucketRequest,
        action: "Create" | "Update",
      ) {
        const { Bucket, ExpectedBucketOwner } = target;
        const abac = Option.fromUndefinedOr(desired.AbacStatus).pipe(
          Option.orElse(() =>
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

        const declared = yield* bucketTags.prepare(desired.Tags ?? []);
        const prior = yield* bucketTags.prepare(previous.Tags ?? []);

        // A newly created general purpose bucket starts with ABAC disabled.
        // For an existing bucket with unmanaged ABAC, the observed mode
        // determines which tag request must accept the desired values.
        // See refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json
        // (GetBucketAbac and PutBucketAbac).
        const tagMode = yield* Option.match(abac, {
          onSome: Effect.succeed,
          onNone: () =>
            Match.value(action).pipe(
              Match.when("Create", () => Effect.succeed("Disabled" as const)),
              Match.orElse(() => readMode(target)),
            ),
        }).pipe(Effect.when(Effect.succeed(!Record.isEmptyRecord(declared))));

        yield* Schema.decodeEffect(controlTags)(Record.values(declared)).pipe(
          Effect.when(Effect.succeed(Option.contains(tagMode, "Enabled"))),
        );

        return { abac, abacRequest, declared, prior, tagMode };
      });

      /**
       * The apply service method returns a check that reads the bucket's
       * current ABAC mode and tags. With ABAC disabled, the replacement
       * request preserves unrelated tags from its provider read. A separate
       * writer can still change tags between that read and the replacement.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketAbac and PutBucketTagging)
       * @see ../../../../src/core/resource/resourceStabilization.ts (waitForPresence)
       */
      const apply = Effect.fn("S3BucketTags.apply")(function* (
        target: BucketTarget,
        ResourceArn: string,
        {
          abac,
          abacRequest,
          declared,
          prior,
          tagMode,
        }: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        const change = bucketTags.reconcile(declared, prior);
        const observeMode = change.managed || Option.isSome(abacRequest);

        const observed = yield* applyMode(target, abacRequest).pipe(
          Effect.when(Effect.succeed(observeMode)),
        );

        yield* invalidBucketWhen(
          Option.exists(
            tagMode,
            (expected) => !Option.contains(observed, expected),
          ),
          `The ABAC mode for ${target.Bucket} changed after its tags were validated`,
        );

        const controlTarget = {
          AccountId: target.ExpectedBucketOwner,
          ResourceArn,
        };

        // PutBucketAbac requires S3 Control's tag operations once S3 reports
        // Enabled. PutBucketTagging replaces the complete tag set when ABAC
        // is disabled, so pass the shared comparison's merged result.
        // See refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json
        // (PutBucketAbac and PutBucketTagging).
        yield* observed.pipe(
          Option.filter(() => change.managed),
          Option.map((mode) =>
            Match.value(mode).pipe(
              Match.when("Enabled", () =>
                readControlTags(controlTarget).pipe(
                  change.planWrites.incremental,
                  Stream.runForEach((write) =>
                    Match.value(write).pipe(
                      Match.tagsExhaustive({
                        RemoveTags: ({ tags }) =>
                          control.untagResource({
                            ...controlTarget,
                            TagKeys: Arr.map(tags, ({ Key }) => Key),
                          }),
                        UpsertTags: ({ tags }) =>
                          control.tagResource({ ...controlTarget, Tags: tags }),
                      }),
                    ),
                  ),
                ),
              ),
              Match.orElse(() =>
                readBucketTags(target).pipe(
                  change.planWrites.replacement,
                  Stream.runForEach((TagSet) =>
                    Arr.match(TagSet, {
                      onEmpty: () => s3.deleteBucketTagging(target),
                      onNonEmpty: (TagSet) =>
                        s3.putBucketTagging({
                          ...target,
                          ChecksumAlgorithm: checksumAlgorithm,
                          Tagging: { TagSet },
                        }),
                    }),
                  ),
                ),
              ),
            ),
          ),
          Effect.transposeOption,
        );

        return {
          confirm: observeAbac(target).pipe(
            Effect.flatMap((status) =>
              Match.value({
                status,
                matches: status === Option.getOrElse(abac, () => status),
                managed: change.managed,
              }).pipe(
                Match.when({ status: undefined }, () => Effect.succeed(false)),
                Match.when({ matches: false }, () => Effect.succeed(false)),
                Match.when({ managed: false }, () => Effect.succeed(true)),
                Match.when({ status: "Enabled" }, () =>
                  readControlTags(controlTarget).pipe(change.confirm),
                ),
                Match.orElse(() => readBucketTags(target).pipe(change.confirm)),
              ),
            ),
            Effect.when(Effect.succeed(observeMode)),
            Effect.map(Option.getOrElse(() => true)),
          ),
        };
      });

      return { prepare, apply };
    }),
  },
) {}

export const s3BucketTagsLayer = Layer.effect(S3BucketTags, S3BucketTags.make);
