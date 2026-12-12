import { makeS3Client } from "@nomoss/aws-sdk/s3";
import * as S3 from "@nomoss/aws-sdk/s3/schemas";
import { Context, Effect, Layer, Match, Option, Schema } from "effect";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import {
  type BucketTarget,
  checksumAlgorithm,
  defined,
  invalidBucketWhen,
} from "./bucketRequests.js";

/**
 * The objectLockEnabled function covers declarations that request retention
 * before they explicitly enable Object Lock. S3 needs versioning for that
 * request and can enable Object Lock when it creates the bucket.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (CreateBucket, PutObjectLockConfiguration)
 */
export const objectLockEnabled = (props: AWSBucketRequest) =>
  props.ObjectLockEnabled === true ||
  props.ObjectLockConfiguration?.ObjectLockEnabled === "Enabled" ||
  props.ObjectLockConfiguration?.Rule !== undefined;

/**
 * S3 requires versioning on buckets with Object Lock. The service keeps
 * that rule consistent at preparation, write, and confirmation.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class S3BucketVersioning extends Context.Service<S3BucketVersioning>()(
  "@nomoss/aws-provider/management/s3/bucketVersioning/S3BucketVersioning",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;

      /**
       * The prepare service method rejects a request to suspend
       * versioning while Object Lock is enabled. Dropping a previously declared
       * versioning setting suspends it on buckets without Object Lock.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketVersioning, PutObjectLockConfiguration)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (transposeOption)
       */
      const prepare = Effect.fn("S3BucketVersioning.prepare")(function* (
        target: BucketTarget,
        desired: AWSBucketRequest,
        previous: AWSBucketRequest,
      ) {
        const { Bucket, ExpectedBucketOwner } = target;

        const enablingLock = objectLockEnabled(desired);
        const wasLocked = objectLockEnabled(previous);

        const version = Match.value(
          desired.VersioningConfiguration?.Status,
        ).pipe(
          Match.when(Match.defined, (status) => Option.some(status)),
          Match.orElse(() =>
            Match.value({
              locked: enablingLock || wasLocked,
              removed: previous.VersioningConfiguration !== undefined,
            }).pipe(
              Match.when({ locked: true }, () =>
                Option.some("Enabled" as const),
              ),
              Match.when({ removed: true }, () =>
                Option.some("Suspended" as const),
              ),
              Match.orElse(() => Option.none()),
            ),
          ),
        );

        yield* invalidBucketWhen(
          (enablingLock || wasLocked) && desired.ObjectLockEnabled === false,
          "S3 requires Object Lock for retention and cannot disable it once enabled",
        );

        yield* invalidBucketWhen(
          (enablingLock || wasLocked) && Option.contains(version, "Suspended"),
          "S3 Object Lock requires bucket versioning to stay enabled",
        );

        const versioningRequest = yield* version.pipe(
          Option.map((Status) =>
            Schema.decodeEffect(Schema.toType(S3.PutBucketVersioningRequest))({
              Bucket,
              ExpectedBucketOwner,
              ChecksumAlgorithm: checksumAlgorithm,
              VersioningConfiguration: { Status },
            }),
          ),
          Effect.transposeOption,
        );

        const withdrawRetention =
          wasLocked && previous.ObjectLockConfiguration?.Rule !== undefined;
        const objectLock = Match.value(enablingLock || withdrawRetention).pipe(
          Match.when(true, () =>
            Option.some(
              defined({
                ObjectLockEnabled: "Enabled",
                Rule: desired.ObjectLockConfiguration?.Rule,
              }),
            ),
          ),
          Match.orElse(() =>
            Option.fromUndefinedOr(desired.ObjectLockConfiguration),
          ),
        );

        const objectLockRequest = yield* objectLock.pipe(
          Option.map((ObjectLockConfiguration) =>
            Schema.decodeUnknownEffect(
              Schema.toType(S3.PutObjectLockConfigurationRequest),
            )({
              Bucket,
              ExpectedBucketOwner,
              ChecksumAlgorithm: checksumAlgorithm,
              ObjectLockConfiguration,
            }),
          ),
          Effect.transposeOption,
        );

        return { version, versioningRequest, objectLockRequest };
      });

      type BucketVersioning = Effect.Success<ReturnType<typeof prepare>>;

      /**
       * The apply service method enables versioning before it submits
       * retention settings. S3 requires that order for buckets using Object Lock.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutObjectLockConfiguration)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (transposeOption)
       */
      const apply = Effect.fn("S3BucketVersioning.apply")(function* (
        versioning: BucketVersioning,
      ) {
        yield* versioning.versioningRequest.pipe(
          Option.map(s3.putBucketVersioning),
          Effect.transposeOption,
        );

        yield* versioning.objectLockRequest.pipe(
          Option.map(s3.putObjectLockConfiguration),
          Effect.transposeOption,
        );
      });

      /**
       * The confirm service method lets the policy wait until S3 reports
       * the versioning status requested by the application. An unowned versioning
       * setting has no expected value to confirm.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketVersioning)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (transposeOption)
       */
      const confirm = Effect.fn("S3BucketVersioning.confirm")(
        (target: BucketTarget, versioning: BucketVersioning) =>
          versioning.version.pipe(
            Option.map((expected) =>
              s3
                .getBucketVersioning(target)
                .pipe(Effect.map(({ Status }) => Status === expected)),
            ),
            Effect.transposeOption,
            Effect.map(Option.getOrElse(() => true)),
          ),
      );

      return { prepare, apply, confirm };
    }),
  },
) {}

export const s3BucketVersioningLayer = Layer.effect(
  S3BucketVersioning,
  S3BucketVersioning.make,
);
