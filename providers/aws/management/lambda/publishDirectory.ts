import { makeS3Client } from "@nomoss/aws/s3";
import { Effect } from "effect";
import { Asset, Assets } from "nomoss/core";

/**
 * The publishLambdaDirectory operation supplies the S3 code location for
 * AWSFunction. Provide Assets and the deployment target's S3 client. A
 * checksum mismatch or a different bucket owner fails the upload before
 * the caller can select the package. Directory links require explicit opt-in.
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

    return { S3Bucket: bucket, S3Key: key };
  },
);
