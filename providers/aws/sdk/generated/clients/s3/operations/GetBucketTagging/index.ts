// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { awsRestXmlOutput } from "@nomoss/aws/http-operation";
import * as Fx from "effect";
import * as Schema from "effect/Schema";
import { s3Service } from "./service.js";

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

export type GetBucketTaggingRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketTaggingRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketTaggingOutput = {
  readonly TagSet: globalThis.ReadonlyArray<Tag>;
};

export const GetBucketTaggingOutput = Schema.Struct({
  TagSet: Schema.Array(Tag),
});

export { s3Service } from "./service.js";

const getBucketTaggingOperation = {
  name: "GetBucketTagging",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketTaggingRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      tagging: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketTaggingRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      Tagging: GetBucketTaggingOutput.mapFields(
        Fx.Struct.evolve({
          TagSet: (field) =>
            Schema.Union([
              Schema.Struct({
                Tag: Schema.ArrayEnsure(field.value),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ Tag: content }) => content,
                    encode: (content) => ({
                      Tag: content,
                    }),
                  }),
                ),
              ),
              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                Schema.decodeTo(
                  Schema.Tuple([]),
                  Fx.SchemaTransformation.transform({
                    decode: () => [] as const,
                    encode: () => "",
                  }),
                ),
              ),
            ]),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        GetBucketTaggingOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ Tagging: content }) => content,
          encode: (content) => ({
            Tagging: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

/** The makeS3Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3Service);
  return {
    /** This operation is not supported for directory buckets. */
    getBucketTagging: bindOperation(getBucketTaggingOperation),
  };
});
