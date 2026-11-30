// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schema from "effect/Schema";
import { s3Service } from "./service.js";

export type RequestPayer = "requester";

export const RequestPayer = Schema.Literal("requester").annotate({
  identifier: "RequestPayer",
});

export type RequestCharged = "requester";

export const RequestCharged = Schema.Literal("requester").annotate({
  identifier: "RequestCharged",
});

export type AbortMultipartUploadRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly UploadId: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly IfMatchInitiatedTime?: string;
};

export const AbortMultipartUploadRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  UploadId: Schema.String,
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  IfMatchInitiatedTime: Schema.optionalKey(Schema.String),
});

export type AbortMultipartUploadOutput = {
  readonly RequestCharged?: RequestCharged;
};

export const AbortMultipartUploadOutput = Schema.Struct({
  RequestCharged: Schema.optionalKey(RequestCharged),
});

export type NoSuchUpload = { readonly [x: string]: Schema.Json };

export const NoSuchUpload = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export { s3Service } from "./service.js";

const s3Errors = {
  NoSuchUpload: {
    name: "NoSuchUpload",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchUpload,
  },
};

const abortMultipartUploadOperation = {
  name: "AbortMultipartUpload",
  method: "DELETE",
  path: "/{Bucket}/{Key+}",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  restXml: {
    query: {
      "x-id": "AbortMultipartUpload",
    },
    successBody: "headers",
    status: 204,
    body: false,
    bindings: {
      IfMatchInitiatedTime: {
        location: "HEADER",
        name: "x-amz-if-match-initiated-time",
      },
      Bucket: {
        location: "LABEL",
        name: "Bucket",
      },
      RequestPayer: {
        location: "HEADER",
        name: "x-amz-request-payer",
      },
      Key: {
        location: "LABEL",
        name: "Key",
      },
      UploadId: {
        location: "QUERY",
        name: "uploadId",
      },
      ExpectedBucketOwner: {
        location: "HEADER",
        name: "x-amz-expected-bucket-owner",
      },
    },
  },
  input: AbortMultipartUploadRequest,
  output: AbortMultipartUploadOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: HttpApiSchema.Empty(204),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            AbortMultipartUploadOutput.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.renameKeys(response.headers, {
            "x-amz-request-charged": "RequestCharged",
          }),
        encode: (value) => ({
          body: undefined,
          headers: Fx.Struct.renameKeys(value, {
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [s3Errors.NoSuchUpload],
} as const;

/** The makeS3Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3Service);
  return {
    /** This operation aborts a multipart upload. After a multipart upload is aborted, no additional parts can be uploaded using that upload ID. The storage consumed by any previously uploaded parts will be freed. However, if any part uploads are currently in progress, those part uploads might or might not succeed. As a result, it might be necessary to abort a given multipart upload multiple times in order to completely free all storage consumed by all parts. */
    abortMultipartUpload: bindOperation(abortMultipartUploadOperation),
  };
});
