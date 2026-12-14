import type { FunctionCode } from "@nomoss/aws-sdk/lambda/schemas";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { Effect } from "effect";
import { Asset, Assets } from "nomoss/core";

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
