// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schema from "effect/Schema";
import { XMLBuilder } from "fast-xml-parser";
import { s3Service } from "./service.js";

export type ChecksumAlgorithm =
  | "CRC32"
  | "CRC32C"
  | "SHA1"
  | "SHA256"
  | "CRC64NVME"
  | "SHA512"
  | "MD5"
  | "XXHASH64"
  | "XXHASH3"
  | "XXHASH128";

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

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

export type Tagging = { readonly TagSet: globalThis.ReadonlyArray<Tag> };

export const Tagging = Schema.Struct({ TagSet: Schema.Array(Tag) }).annotate({
  identifier: "Tagging",
});

export type PutBucketTaggingRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly Tagging: Tagging;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketTaggingRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  Tagging: Tagging,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export { s3Service } from "./service.js";

const xmlRequestWriter = new XMLBuilder({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

const putBucketTaggingOperation = {
  name: "PutBucketTagging",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketTaggingRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketTaggingRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketTaggingRequest.mapFields(Fx.Struct.pick(["Tagging"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              Tagging: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                TagSet: {
                  Tag: Fx.Array.map(value.Tagging.TagSet, (item) => ({
                    Key: item.Key,
                    Value: item.Value,
                  })),
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {
      tagging: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketTaggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

/** The makeS3Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3Service);
  return {
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketTagging: bindOperation(putBucketTaggingOperation),
  };
});
