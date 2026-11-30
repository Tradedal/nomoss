// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import type { AwsRestXmlOperation } from "@nomoss/aws/model";
import { Effect, Schema, SchemaGetter, Struct } from "effect";
import { HttpApiSchema } from "effect/http-api";
import { s3Service } from "./service.js";

export const ChecksumAlgorithm = Schema.Literals([
  "CRC32",
  "CRC32C",
  "SHA1",
  "SHA256",
  "CRC64NVME",
  "SHA512",
  "MD5",
  "XXHASH64",
  "XXHASH3",
  "XXHASH128",
]).annotate({ identifier: "ChecksumAlgorithm" });

export type ChecksumAlgorithm = typeof ChecksumAlgorithm.Type;

export const PutBucketPolicyRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ConfirmRemoveSelfBucketAccess: Schema.optionalKey(Schema.Boolean),
  Policy: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutBucketPolicyRequest = typeof PutBucketPolicyRequest.Type;

export const s3Errors = {};

export const putBucketPolicyErrors = [];

export const putBucketPolicyResponse = HttpApiSchema.Empty(200);

export const PutBucketPolicyOutput = Schema.Void;

export const putBucketPolicyOperation = {
  name: "PutBucketPolicy",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketPolicyRequest.mapFields(Struct.pick(["Bucket"])),
    headers: PutBucketPolicyRequest.mapFields(
      Struct.pick([
        "ConfirmRemoveSelfBucketAccess",
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ConfirmRemoveSelfBucketAccess:
          "x-amz-confirm-remove-self-bucket-access",
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    query: Schema.Struct({}).pipe(
      Schema.encodeTo(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.String,
            Schema.Number,
            Schema.Boolean,
            Schema.Array(
              Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
            ),
          ]),
        ),
        {
          encode: SchemaGetter.transform((value) =>
            Struct.assign(Struct.pick(value, []), {
              policy: "",
            }),
          ),
          decode: SchemaGetter.forbidden(() => "Request encoder only"),
        },
      ),
    ),
    payload: PutBucketPolicyRequest.mapFields(Struct.pick(["Policy"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: SchemaGetter.transform((value) => value.Policy),
          decode: SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "text/plain",
        }),
      ),
  },
  restXml: {
    query: {
      policy: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketPolicyRequest,
  output: putBucketPolicyResponse,
  errors: putBucketPolicyErrors,
} satisfies AwsRestXmlOperation & {
  readonly input: typeof PutBucketPolicyRequest;
  readonly output: typeof putBucketPolicyResponse;
};

export const s3Operations = {
  PutBucketPolicy: putBucketPolicyOperation,
};

export { s3Service } from "./service.js";

/** The makeS3Client Effect gives callers access to S3 with the region and credentials configured in their AWS runtime. */
export const makeS3Client = Effect.gen(function* () {
  const aws = yield* AwsClient;

  const bindOperation = aws.bindOperation(s3Service);

  return {
    /** Applies an Amazon S3 bucket policy to an Amazon S3 bucket. Success means AWS accepted the request. */
    putBucketPolicy: bindOperation(putBucketPolicyOperation),
  };
});
