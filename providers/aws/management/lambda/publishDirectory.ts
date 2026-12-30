import type { FunctionCode } from "@nomoss/aws-sdk/lambda/schemas";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Data, Effect, Match, Option, Schema } from "effect";
import { Asset, AssetError, Assets } from "nomoss/core";
import {
  AwsTarget,
  awsBootstrap,
  resolveAwsAssetBucket,
} from "../../awsBootstrap.js";

class AwsAssetChecksumMismatch extends Data.TaggedError(
  "AwsAssetChecksumMismatch",
)<{ readonly message: string }> {}

/**
 * The publishAwsLambdaAsset operation sends the ZIP bytes selected by a plan
 * to the target's bootstrap bucket. Pass the descriptor from the same Assets
 * service that prepared it. If S3 already has the key, the operation checks the
 * stored checksum and returns its version. Lambda can use that version even
 * if a subsequent write changes the current object.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutObject.IfNoneMatch and HeadObject.ChecksumMode)
 */
export const publishAwsLambdaAsset = Effect.fn("publishAwsLambdaAsset")(
  function* (asset: Asset, input: typeof AwsTarget.Encoded, web = false) {
    const target = yield* Schema.decodeEffect(AwsTarget)(input);
    const bootstrap = awsBootstrap(target);
    const assets = yield* Assets;
    const s3 = yield* makeS3Client;

    const digest = yield* Effect.fromOption(
      Option.fromUndefinedOr(asset.digest),
      () =>
        new AssetError({
          path: asset.source.path,
          message: `Prepare a plan before uploading ${asset.source.path}.`,
        }),
    );
    const bytes = yield* assets.bytes(asset);
    const bucket = yield* resolveAwsAssetBucket(bootstrap);
    const prefix = Match.value(web).pipe(
      Match.when(true, () => bootstrap.webAssetKeyPrefix),
      Match.orElse(() => bootstrap.assetKeyPrefix),
    );
    const key = `${prefix}${encodeURIComponent(digest)}.zip`;
    const object = {
      Bucket: bucket,
      Key: key,
      ExpectedBucketOwner: target.account,
    };

    const version = yield* s3
      .putObject({
        ...object,
        Body: bytes,
        ContentType: "application/zip",
        ChecksumSHA256: digest,
        IfNoneMatch: "*",
      })
      .pipe(
        Effect.catchIf(AwsServiceError.hasCode("PreconditionFailed"), () =>
          s3.headObject({ ...object, ChecksumMode: "ENABLED" }).pipe(
            Effect.filterOrFail(
              ({ ChecksumSHA256 }) => ChecksumSHA256 === digest,
              () =>
                new AwsAssetChecksumMismatch({
                  message: `S3 already has ${key} in ${bucket}, but its SHA-256 checksum differs from the planned ZIP.`,
                }),
            ),
          ),
        ),
        Effect.map(({ VersionId }) => Option.fromUndefinedOr(VersionId)),
      );

    const location = Option.match(version, {
      onNone: () => ({ S3Bucket: bucket, S3Key: key }),
      onSome: (S3ObjectVersion) => ({
        S3Bucket: bucket,
        S3Key: key,
        S3ObjectVersion,
      }),
    }) satisfies Required<Pick<FunctionCode, "S3Bucket" | "S3Key">>;

    return location;
  },
);

/**
 * The publishLambdaDirectory operation returns an S3 location for
 * AWSFunction.Code after S3 accepts the archive. The archive's SHA-256 digest
 * determines its key, so a change to the ZIP gives Lambda a new code location.
 * S3 rejects the upload if the owner or checksum differs from the request.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutObject)
 */
export const publishLambdaDirectory = Effect.fn("publishLambdaDirectory")(
  function* (
    directory: string,
    bucket: string,
    owner: string,
    options?: Parameters<typeof Asset.fromPath>[1],
  ) {
    const assets = yield* Assets;
    const s3 = yield* makeS3Client;

    const prepared = yield* assets.prepareAsset(
      Asset.fromPath(directory, options),
    );

    const bytes = yield* assets.bytes(prepared);
    const digest = yield* Effect.fromNullishOr(prepared.digest);

    const key = `lambda/${encodeURIComponent(digest)}.zip`;

    yield* s3.putObject({
      Bucket: bucket,
      Key: key,
      ExpectedBucketOwner: owner,
      Body: bytes,
      ContentType: "application/zip",
      ChecksumSHA256: digest,
    });

    const code = {
      S3Bucket: bucket,
      S3Key: key,
    } satisfies Required<Pick<FunctionCode, "S3Bucket" | "S3Key">>;

    return code;
  },
);
