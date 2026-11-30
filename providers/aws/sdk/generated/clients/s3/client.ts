import { AwsClient } from "@nomoss/aws";
import {
  awsRestXmlEventPayload,
  awsRestXmlOutput,
} from "@nomoss/aws/http-operation";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";
import { XMLBuilder } from "fast-xml-parser";
import {
  AbortMultipartUploadOutput,
  AbortMultipartUploadRequest,
  AccessDenied,
  AnnotationLimitExceeded,
  AnnotationNameTooLong,
  BucketAlreadyExists,
  BucketAlreadyOwnedByYou,
  CompleteMultipartUploadOutput,
  CompleteMultipartUploadRequest,
  CopyObjectOutput,
  CopyObjectRequest,
  CreateBucketMetadataConfigurationRequest,
  CreateBucketMetadataTableConfigurationRequest,
  CreateBucketOutput,
  CreateBucketRequest,
  CreateMultipartUploadOutput,
  CreateMultipartUploadRequest,
  CreateSessionOutput,
  CreateSessionRequest,
  DeleteBucketAnalyticsConfigurationRequest,
  DeleteBucketCorsRequest,
  DeleteBucketEncryptionRequest,
  DeleteBucketIntelligentTieringConfigurationRequest,
  DeleteBucketInventoryConfigurationRequest,
  DeleteBucketLifecycleRequest,
  DeleteBucketMetadataConfigurationRequest,
  DeleteBucketMetadataTableConfigurationRequest,
  DeleteBucketMetricsConfigurationRequest,
  DeleteBucketOwnershipControlsRequest,
  DeleteBucketPolicyRequest,
  DeleteBucketReplicationRequest,
  DeleteBucketRequest,
  DeleteBucketTaggingRequest,
  DeleteBucketWebsiteRequest,
  DeleteObjectAnnotationOutput,
  DeleteObjectAnnotationRequest,
  DeleteObjectOutput,
  DeleteObjectRequest,
  DeleteObjectsOutput,
  DeleteObjectsRequest,
  DeleteObjectTaggingOutput,
  DeleteObjectTaggingRequest,
  DeletePublicAccessBlockRequest,
  EncryptionTypeMismatch,
  GetBucketAbacOutput,
  GetBucketAbacRequest,
  GetBucketAccelerateConfigurationOutput,
  GetBucketAccelerateConfigurationRequest,
  GetBucketAclOutput,
  GetBucketAclRequest,
  GetBucketAnalyticsConfigurationOutput,
  GetBucketAnalyticsConfigurationRequest,
  GetBucketCorsOutput,
  GetBucketCorsRequest,
  GetBucketEncryptionOutput,
  GetBucketEncryptionRequest,
  GetBucketIntelligentTieringConfigurationOutput,
  GetBucketIntelligentTieringConfigurationRequest,
  GetBucketInventoryConfigurationOutput,
  GetBucketInventoryConfigurationRequest,
  GetBucketLifecycleConfigurationOutput,
  GetBucketLifecycleConfigurationRequest,
  GetBucketLocationOutput,
  GetBucketLocationRequest,
  GetBucketLoggingOutput,
  GetBucketLoggingRequest,
  GetBucketMetadataConfigurationOutput,
  GetBucketMetadataConfigurationRequest,
  GetBucketMetadataTableConfigurationOutput,
  GetBucketMetadataTableConfigurationRequest,
  GetBucketMetricsConfigurationOutput,
  GetBucketMetricsConfigurationRequest,
  GetBucketNotificationConfigurationRequest,
  GetBucketOwnershipControlsOutput,
  GetBucketOwnershipControlsRequest,
  GetBucketPolicyOutput,
  GetBucketPolicyRequest,
  GetBucketPolicyStatusOutput,
  GetBucketPolicyStatusRequest,
  GetBucketReplicationOutput,
  GetBucketReplicationRequest,
  GetBucketRequestPaymentOutput,
  GetBucketRequestPaymentRequest,
  GetBucketTaggingOutput,
  GetBucketTaggingRequest,
  GetBucketVersioningOutput,
  GetBucketVersioningRequest,
  GetBucketWebsiteOutput,
  GetBucketWebsiteRequest,
  GetObjectAclOutput,
  GetObjectAclRequest,
  GetObjectAnnotationOutput,
  GetObjectAnnotationRequest,
  GetObjectAttributesOutput,
  GetObjectAttributesRequest,
  GetObjectLegalHoldOutput,
  GetObjectLegalHoldRequest,
  GetObjectLockConfigurationOutput,
  GetObjectLockConfigurationRequest,
  GetObjectOutput,
  GetObjectRequest,
  GetObjectRetentionOutput,
  GetObjectRetentionRequest,
  GetObjectTaggingOutput,
  GetObjectTaggingRequest,
  GetObjectTorrentOutput,
  GetObjectTorrentRequest,
  GetPublicAccessBlockOutput,
  GetPublicAccessBlockRequest,
  HeadBucketOutput,
  HeadBucketRequest,
  HeadObjectOutput,
  HeadObjectRequest,
  IdempotencyParameterMismatch,
  InvalidAnnotationName,
  InvalidObjectState,
  InvalidPrefix,
  InvalidRequest,
  InvalidWriteOffset,
  ListBucketAnalyticsConfigurationsOutput,
  ListBucketAnalyticsConfigurationsRequest,
  ListBucketIntelligentTieringConfigurationsOutput,
  ListBucketIntelligentTieringConfigurationsRequest,
  ListBucketInventoryConfigurationsOutput,
  ListBucketInventoryConfigurationsRequest,
  ListBucketMetricsConfigurationsOutput,
  ListBucketMetricsConfigurationsRequest,
  ListBucketsOutput,
  ListBucketsRequest,
  ListDirectoryBucketsOutput,
  ListDirectoryBucketsRequest,
  ListMultipartUploadsOutput,
  ListMultipartUploadsRequest,
  ListObjectAnnotationsOutput,
  ListObjectAnnotationsRequest,
  ListObjectsOutput,
  ListObjectsRequest,
  ListObjectsV2Output,
  ListObjectsV2Request,
  ListObjectVersionsOutput,
  ListObjectVersionsRequest,
  ListPartsOutput,
  ListPartsRequest,
  NoSuchAnnotation,
  NoSuchBucket,
  NoSuchKey,
  NoSuchUpload,
  NotFound,
  NotificationConfiguration1,
  ObjectAlreadyInActiveTierError,
  ObjectNotInActiveTierError,
  PutBucketAbacRequest,
  PutBucketAccelerateConfigurationRequest,
  PutBucketAclRequest,
  PutBucketAnalyticsConfigurationRequest,
  PutBucketCorsRequest,
  PutBucketEncryptionRequest,
  PutBucketIntelligentTieringConfigurationRequest,
  PutBucketInventoryConfigurationRequest,
  PutBucketLifecycleConfigurationOutput,
  PutBucketLifecycleConfigurationRequest,
  PutBucketLoggingRequest,
  PutBucketMetricsConfigurationRequest,
  PutBucketNotificationConfigurationRequest,
  PutBucketOwnershipControlsRequest,
  PutBucketPolicyRequest,
  PutBucketReplicationRequest,
  PutBucketRequestPaymentRequest,
  PutBucketTaggingRequest,
  PutBucketVersioningRequest,
  PutBucketWebsiteRequest,
  PutObjectAclOutput,
  PutObjectAclRequest,
  PutObjectAnnotationOutput,
  PutObjectAnnotationRequest,
  PutObjectLegalHoldOutput,
  PutObjectLegalHoldRequest,
  PutObjectLockConfigurationOutput,
  PutObjectLockConfigurationRequest,
  PutObjectOutput,
  PutObjectRequest,
  PutObjectRetentionOutput,
  PutObjectRetentionRequest,
  PutObjectTaggingOutput,
  PutObjectTaggingRequest,
  PutPublicAccessBlockRequest,
  RenameObjectRequest,
  RestoreObjectOutput,
  RestoreObjectRequest,
  SelectObjectContentOutput,
  SelectObjectContentRequest,
  TooManyParts,
  UnsupportedMediaType,
  UpdateBucketMetadataAnnotationTableConfigurationRequest,
  UpdateBucketMetadataInventoryTableConfigurationRequest,
  UpdateBucketMetadataJournalTableConfigurationRequest,
  UpdateObjectEncryptionRequest,
  UpdateObjectEncryptionResponse,
  UploadPartCopyOutput,
  UploadPartCopyRequest,
  UploadPartOutput,
  UploadPartRequest,
  WriteGetObjectResponseRequest,
} from "./schemas.js";
import { s3Service } from "./service.js";

const s3Errors = {
  NoSuchUpload: {
    name: "NoSuchUpload",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchUpload,
  },
  ObjectNotInActiveTierError: {
    name: "ObjectNotInActiveTierError",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: ObjectNotInActiveTierError,
  },
  BucketAlreadyExists: {
    name: "BucketAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: BucketAlreadyExists,
  },
  BucketAlreadyOwnedByYou: {
    name: "BucketAlreadyOwnedByYou",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: BucketAlreadyOwnedByYou,
  },
  NoSuchBucket: {
    name: "NoSuchBucket",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchBucket,
  },
  NoSuchKey: {
    name: "NoSuchKey",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchKey,
  },
  InvalidObjectState: {
    name: "InvalidObjectState",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: InvalidObjectState,
  },
  NoSuchAnnotation: {
    name: "NoSuchAnnotation",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchAnnotation,
  },
  NotFound: {
    name: "NotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotFound,
  },
  InvalidPrefix: {
    name: "InvalidPrefix",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidPrefix,
  },
  EncryptionTypeMismatch: {
    name: "EncryptionTypeMismatch",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EncryptionTypeMismatch,
  },
  InvalidRequest: {
    name: "InvalidRequest",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRequest,
  },
  InvalidWriteOffset: {
    name: "InvalidWriteOffset",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidWriteOffset,
  },
  TooManyParts: {
    name: "TooManyParts",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyParts,
  },
  AnnotationLimitExceeded: {
    name: "AnnotationLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AnnotationLimitExceeded,
  },
  AnnotationNameTooLong: {
    name: "AnnotationNameTooLong",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AnnotationNameTooLong,
  },
  InvalidAnnotationName: {
    name: "InvalidAnnotationName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidAnnotationName,
  },
  UnsupportedMediaType: {
    name: "UnsupportedMediaType",
    fault: "client",
    httpStatus: 415,
    retryable: null,
    schema: UnsupportedMediaType,
  },
  IdempotencyParameterMismatch: {
    name: "IdempotencyParameterMismatch",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IdempotencyParameterMismatch,
  },
  ObjectAlreadyInActiveTierError: {
    name: "ObjectAlreadyInActiveTierError",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: ObjectAlreadyInActiveTierError,
  },
  AccessDenied: {
    name: "AccessDenied",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessDenied,
  },
};

const xmlRequestWriter = new XMLBuilder({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

const abortMultipartUploadOperation = {
  name: "AbortMultipartUpload",
  greedyLabelIndex: 1,
  method: "DELETE",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: AbortMultipartUploadRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: AbortMultipartUploadRequest.mapFields(
      Fx.Struct.pick(["UploadId"]),
    ).pipe(
      Schema.encodeKeys({
        UploadId: "uploadId",
      }),
    ),
    headers: AbortMultipartUploadRequest.mapFields(
      Fx.Struct.pick([
        "IfMatchInitiatedTime",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        IfMatchInitiatedTime: "x-amz-if-match-initiated-time",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      "x-id": "AbortMultipartUpload",
    },
    successBody: "headers",
    status: 204,
    body: false,
  },
  input: AbortMultipartUploadRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(204),
    headers: Schema.toCodecStringTree(
      AbortMultipartUploadOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(AbortMultipartUploadOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [s3Errors.NoSuchUpload],
} as const;

const completeMultipartUploadOperation = {
  name: "CompleteMultipartUpload",
  greedyLabelIndex: 1,
  method: "POST",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: CompleteMultipartUploadRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: CompleteMultipartUploadRequest.mapFields(
      Fx.Struct.pick(["UploadId"]),
    ).pipe(
      Schema.encodeKeys({
        UploadId: "uploadId",
      }),
    ),
    headers: CompleteMultipartUploadRequest.mapFields(
      Fx.Struct.pick([
        "ChecksumSHA1",
        "ChecksumSHA512",
        "ChecksumXXHASH3",
        "IfMatch",
        "ChecksumType",
        "ChecksumSHA256",
        "SSECustomerAlgorithm",
        "SSECustomerKey",
        "ChecksumXXHASH128",
        "ChecksumCRC64NVME",
        "ChecksumCRC32C",
        "ChecksumCRC32",
        "IfNoneMatch",
        "SSECustomerKeyMD5",
        "ChecksumMD5",
        "RequestPayer",
        "MpuObjectSize",
        "ExpectedBucketOwner",
        "ChecksumXXHASH64",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ChecksumSHA1: "x-amz-checksum-sha1",
        ChecksumSHA512: "x-amz-checksum-sha512",
        ChecksumXXHASH3: "x-amz-checksum-xxhash3",
        IfMatch: "If-Match",
        ChecksumType: "x-amz-checksum-type",
        ChecksumSHA256: "x-amz-checksum-sha256",
        SSECustomerAlgorithm: "x-amz-server-side-encryption-customer-algorithm",
        SSECustomerKey: "x-amz-server-side-encryption-customer-key",
        ChecksumXXHASH128: "x-amz-checksum-xxhash128",
        ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
        ChecksumCRC32C: "x-amz-checksum-crc32c",
        ChecksumCRC32: "x-amz-checksum-crc32",
        IfNoneMatch: "If-None-Match",
        SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
        ChecksumMD5: "x-amz-checksum-md5",
        RequestPayer: "x-amz-request-payer",
        MpuObjectSize: "x-amz-mp-object-size",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        ChecksumXXHASH64: "x-amz-checksum-xxhash64",
      }),
    ),
    payload: CompleteMultipartUploadRequest.mapFields(
      Fx.Struct.pick(["MultipartUpload"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(Fx.Option.fromUndefinedOr(value.MultipartUpload), {
              onNone: () => "",
              onSome: (payload) =>
                xmlRequestWriter.build({
                  CompleteMultipartUpload: {
                    "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                    Part: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.Parts),
                        (_field) =>
                          Fx.Array.map(_field, (item) => ({
                            ETag: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(item.ETag),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumCRC32: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(item.ChecksumCRC32),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumCRC32C: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(item.ChecksumCRC32C),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumCRC64NVME: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  item.ChecksumCRC64NVME,
                                ),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumSHA1: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(item.ChecksumSHA1),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumSHA256: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(item.ChecksumSHA256),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumSHA512: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(item.ChecksumSHA512),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumMD5: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(item.ChecksumMD5),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumXXHASH64: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  item.ChecksumXXHASH64,
                                ),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumXXHASH3: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(item.ChecksumXXHASH3),
                                (_field) => _field,
                              ),
                            ),
                            ChecksumXXHASH128: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  item.ChecksumXXHASH128,
                                ),
                                (_field) => _field,
                              ),
                            ),
                            PartNumber: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(item.PartNumber),
                                (_field) => _field,
                              ),
                            ),
                          })),
                      ),
                    ),
                  },
                }),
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
    query: {},
    successBody: "application/xml",
    status: 200,
    body: true,
  },
  input: CompleteMultipartUploadRequest,
  output: CompleteMultipartUploadOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CompleteMultipartUploadResult: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    CompleteMultipartUploadOutput.mapFields(
                      Fx.Struct.pick([
                        "ChecksumSHA1",
                        "ChecksumSHA512",
                        "ChecksumXXHASH3",
                        "ChecksumType",
                        "ChecksumSHA256",
                        "ChecksumXXHASH128",
                        "ChecksumCRC64NVME",
                        "Bucket",
                        "ETag",
                        "ChecksumCRC32C",
                        "ChecksumCRC32",
                        "ChecksumMD5",
                        "Key",
                        "Location",
                        "ChecksumXXHASH64",
                      ]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              CompleteMultipartUploadOutput.mapFields(
                Fx.Struct.pick([
                  "ChecksumSHA1",
                  "ChecksumSHA512",
                  "ChecksumXXHASH3",
                  "ChecksumType",
                  "ChecksumSHA256",
                  "ChecksumXXHASH128",
                  "ChecksumCRC64NVME",
                  "Bucket",
                  "ETag",
                  "ChecksumCRC32C",
                  "ChecksumCRC32",
                  "ChecksumMD5",
                  "Key",
                  "Location",
                  "ChecksumXXHASH64",
                ]),
              ),
            ]),
          }).pipe(
            Schema.decodeTo(
              CompleteMultipartUploadOutput.mapFields(
                Fx.Struct.pick([
                  "ChecksumSHA1",
                  "ChecksumSHA512",
                  "ChecksumXXHASH3",
                  "ChecksumType",
                  "ChecksumSHA256",
                  "ChecksumXXHASH128",
                  "ChecksumCRC64NVME",
                  "Bucket",
                  "ETag",
                  "ChecksumCRC32C",
                  "ChecksumCRC32",
                  "ChecksumMD5",
                  "Key",
                  "Location",
                  "ChecksumXXHASH64",
                ]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CompleteMultipartUploadResult: content }) => content,
                encode: (content) => ({
                  CompleteMultipartUploadResult: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-version-id": Schema.toCodecStringTree(
            CompleteMultipartUploadOutput.fields.VersionId,
          ),
          "x-amz-expiration": Schema.toCodecStringTree(
            CompleteMultipartUploadOutput.fields.Expiration,
          ),
          "x-amz-server-side-encryption-bucket-key-enabled":
            Schema.toCodecStringTree(
              CompleteMultipartUploadOutput.fields.BucketKeyEnabled,
            ),
          "x-amz-request-charged": Schema.toCodecStringTree(
            CompleteMultipartUploadOutput.fields.RequestCharged,
          ),
          "x-amz-server-side-encryption": Schema.toCodecStringTree(
            CompleteMultipartUploadOutput.fields.ServerSideEncryption,
          ),
          "x-amz-server-side-encryption-aws-kms-key-id":
            Schema.toCodecStringTree(
              CompleteMultipartUploadOutput.fields.SSEKMSKeyId,
            ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-version-id": "VersionId",
              "x-amz-expiration": "Expiration",
              "x-amz-server-side-encryption-bucket-key-enabled":
                "BucketKeyEnabled",
              "x-amz-request-charged": "RequestCharged",
              "x-amz-server-side-encryption": "ServerSideEncryption",
              "x-amz-server-side-encryption-aws-kms-key-id": "SSEKMSKeyId",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, [
            "ChecksumSHA1",
            "ChecksumSHA512",
            "ChecksumXXHASH3",
            "ChecksumType",
            "ChecksumSHA256",
            "ChecksumXXHASH128",
            "ChecksumCRC64NVME",
            "Bucket",
            "ETag",
            "ChecksumCRC32C",
            "ChecksumCRC32",
            "ChecksumMD5",
            "Key",
            "Location",
            "ChecksumXXHASH64",
          ]),
          headers: Fx.Struct.renameKeys(value, {
            VersionId: "x-amz-version-id",
            Expiration: "x-amz-expiration",
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            RequestCharged: "x-amz-request-charged",
            ServerSideEncryption: "x-amz-server-side-encryption",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
          }),
        }),
      },
    ),
  ),
  errors: [],
} as const;

const createBucketOperation = {
  name: "CreateBucket",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: CreateBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: CreateBucketRequest.mapFields(
      Fx.Struct.pick([
        "BucketNamespace",
        "GrantReadACP",
        "GrantFullControl",
        "GrantRead",
        "ObjectOwnership",
        "ACL",
        "ObjectLockEnabledForBucket",
        "GrantWrite",
        "GrantWriteACP",
      ]),
    ).pipe(
      Schema.encodeKeys({
        BucketNamespace: "x-amz-bucket-namespace",
        GrantReadACP: "x-amz-grant-read-acp",
        GrantFullControl: "x-amz-grant-full-control",
        GrantRead: "x-amz-grant-read",
        ObjectOwnership: "x-amz-object-ownership",
        ACL: "x-amz-acl",
        ObjectLockEnabledForBucket: "x-amz-bucket-object-lock-enabled",
        GrantWrite: "x-amz-grant-write",
        GrantWriteACP: "x-amz-grant-write-acp",
      }),
    ),
    payload: CreateBucketRequest.mapFields(
      Fx.Struct.pick(["CreateBucketConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(
              Fx.Option.fromUndefinedOr(value.CreateBucketConfiguration),
              {
                onNone: () => "",
                onSome: (payload) =>
                  xmlRequestWriter.build({
                    CreateBucketConfiguration: {
                      "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                      LocationConstraint: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.LocationConstraint),
                          (_field) => _field,
                        ),
                      ),
                      Location: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.Location),
                          (_field) => ({
                            Type: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.Type),
                                (_field) => _field,
                              ),
                            ),
                            Name: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.Name),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                      Bucket: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.Bucket),
                          (_field) => ({
                            DataRedundancy: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.DataRedundancy,
                                ),
                                (_field) => _field,
                              ),
                            ),
                            Type: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.Type),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                      Tags: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.Tags),
                          (_field) => ({
                            Tag: Fx.Array.map(_field, (item) => ({
                              Key: item.Key,
                              Value: item.Value,
                            })),
                          }),
                        ),
                      ),
                    },
                  }),
              },
            ),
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
    query: {},
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: CreateBucketRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      CreateBucketOutput.mapFields(
        Fx.Struct.pick(["BucketArn", "Location"]),
      ).pipe(
        Schema.encodeKeys({
          BucketArn: "x-amz-bucket-arn",
          Location: "location",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(CreateBucketOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [s3Errors.BucketAlreadyExists, s3Errors.BucketAlreadyOwnedByYou],
} as const;

const createBucketMetadataConfigurationOperation = {
  name: "CreateBucketMetadataConfiguration",
  method: "POST",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: CreateBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: CreateBucketMetadataConfigurationRequest.mapFields(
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
    payload: CreateBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["MetadataConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              MetadataConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                JournalTableConfiguration: {
                  RecordExpiration: {
                    Expiration:
                      value.MetadataConfiguration.JournalTableConfiguration
                        .RecordExpiration.Expiration,
                    Days: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.MetadataConfiguration.JournalTableConfiguration
                            .RecordExpiration.Days,
                        ),
                        (_field) => _field,
                      ),
                    ),
                  },
                  EncryptionConfiguration: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.MetadataConfiguration.JournalTableConfiguration
                          .EncryptionConfiguration,
                      ),
                      (_field) => ({
                        SseAlgorithm: _field.SseAlgorithm,
                        KmsKeyArn: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.KmsKeyArn),
                            (_field) => _field,
                          ),
                        ),
                      }),
                    ),
                  ),
                },
                InventoryTableConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.MetadataConfiguration.InventoryTableConfiguration,
                    ),
                    (_field) => ({
                      ConfigurationState: _field.ConfigurationState,
                      EncryptionConfiguration: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            _field.EncryptionConfiguration,
                          ),
                          (_field) => ({
                            SseAlgorithm: _field.SseAlgorithm,
                            KmsKeyArn: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.KmsKeyArn),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                AnnotationTableConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.MetadataConfiguration.AnnotationTableConfiguration,
                    ),
                    (_field) => ({
                      ConfigurationState: _field.ConfigurationState,
                      EncryptionConfiguration: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            _field.EncryptionConfiguration,
                          ),
                          (_field) => ({
                            SseAlgorithm: _field.SseAlgorithm,
                            KmsKeyArn: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.KmsKeyArn),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                      Role: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.Role),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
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
      metadataConfiguration: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: CreateBucketMetadataConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const createBucketMetadataTableConfigurationOperation = {
  name: "CreateBucketMetadataTableConfiguration",
  method: "POST",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: CreateBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: CreateBucketMetadataTableConfigurationRequest.mapFields(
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
    payload: CreateBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["MetadataTableConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              MetadataTableConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                S3TablesDestination: {
                  TableBucketArn:
                    value.MetadataTableConfiguration.S3TablesDestination
                      .TableBucketArn,
                  TableName:
                    value.MetadataTableConfiguration.S3TablesDestination
                      .TableName,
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
      metadataTable: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: CreateBucketMetadataTableConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const createSessionOperation = {
  name: "CreateSession",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: CreateSessionRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: CreateSessionRequest.mapFields(
      Fx.Struct.pick([
        "BucketKeyEnabled",
        "SessionMode",
        "SSEKMSEncryptionContext",
        "ServerSideEncryption",
        "SSEKMSKeyId",
      ]),
    ).pipe(
      Schema.encodeKeys({
        BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
        SessionMode: "x-amz-create-session-mode",
        SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
        ServerSideEncryption: "x-amz-server-side-encryption",
        SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
      }),
    ),
  },
  restXml: {
    query: {
      session: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: CreateSessionRequest,
  output: CreateSessionOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateSessionResult: CreateSessionOutput.mapFields(
              Fx.Struct.pick(["Credentials"]),
            ),
          }).pipe(
            Schema.decodeTo(
              CreateSessionOutput.mapFields(Fx.Struct.pick(["Credentials"])),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateSessionResult: content }) => content,
                encode: (content) => ({
                  CreateSessionResult: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-server-side-encryption-bucket-key-enabled":
            Schema.toCodecStringTree(
              CreateSessionOutput.fields.BucketKeyEnabled,
            ),
          "x-amz-server-side-encryption-context": Schema.toCodecStringTree(
            CreateSessionOutput.fields.SSEKMSEncryptionContext,
          ),
          "x-amz-server-side-encryption": Schema.toCodecStringTree(
            CreateSessionOutput.fields.ServerSideEncryption,
          ),
          "x-amz-server-side-encryption-aws-kms-key-id":
            Schema.toCodecStringTree(CreateSessionOutput.fields.SSEKMSKeyId),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-server-side-encryption-bucket-key-enabled":
                "BucketKeyEnabled",
              "x-amz-server-side-encryption-context": "SSEKMSEncryptionContext",
              "x-amz-server-side-encryption": "ServerSideEncryption",
              "x-amz-server-side-encryption-aws-kms-key-id": "SSEKMSKeyId",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Credentials"]),
          headers: Fx.Struct.renameKeys(value, {
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
            ServerSideEncryption: "x-amz-server-side-encryption",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
          }),
        }),
      },
    ),
  ),
  errors: [s3Errors.NoSuchBucket],
} as const;

const deleteBucketOperation = {
  name: "DeleteBucket",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketAnalyticsConfigurationOperation = {
  name: "DeleteBucketAnalyticsConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: DeleteBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: DeleteBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      analytics: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketAnalyticsConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketCorsOperation = {
  name: "DeleteBucketCors",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketCorsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketCorsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      cors: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketCorsRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketEncryptionOperation = {
  name: "DeleteBucketEncryption",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketEncryptionRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketEncryptionRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      encryption: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketEncryptionRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketIntelligentTieringConfigurationOperation = {
  name: "DeleteBucketIntelligentTieringConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: DeleteBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: DeleteBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      "intelligent-tiering": "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketIntelligentTieringConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketInventoryConfigurationOperation = {
  name: "DeleteBucketInventoryConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: DeleteBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: DeleteBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      inventory: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketInventoryConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketLifecycleOperation = {
  name: "DeleteBucketLifecycle",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketLifecycleRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketLifecycleRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      lifecycle: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketLifecycleRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketMetadataConfigurationOperation = {
  name: "DeleteBucketMetadataConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: DeleteBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      metadataConfiguration: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketMetadataConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketMetadataTableConfigurationOperation = {
  name: "DeleteBucketMetadataTableConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: DeleteBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      metadataTable: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketMetadataTableConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketMetricsConfigurationOperation = {
  name: "DeleteBucketMetricsConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: DeleteBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: DeleteBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      metrics: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketMetricsConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketOwnershipControlsOperation = {
  name: "DeleteBucketOwnershipControls",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: DeleteBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      ownershipControls: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketOwnershipControlsRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketPolicyOperation = {
  name: "DeleteBucketPolicy",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketPolicyRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      policy: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketPolicyRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketReplicationOperation = {
  name: "DeleteBucketReplication",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: DeleteBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      replication: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketReplicationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketTaggingOperation = {
  name: "DeleteBucketTagging",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketTaggingRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketTaggingRequest.mapFields(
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
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketTaggingRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketWebsiteOperation = {
  name: "DeleteBucketWebsite",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteBucketWebsiteRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketWebsiteRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      website: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeleteBucketWebsiteRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteObjectOperation = {
  name: "DeleteObject",
  greedyLabelIndex: 1,
  method: "DELETE",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteObjectRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
    query: DeleteObjectRequest.mapFields(Fx.Struct.pick(["VersionId"])).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: DeleteObjectRequest.mapFields(
      Fx.Struct.pick([
        "IfMatchLastModifiedTime",
        "IfMatch",
        "MFA",
        "BypassGovernanceRetention",
        "RequestPayer",
        "IfMatchSize",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        IfMatchLastModifiedTime: "x-amz-if-match-last-modified-time",
        IfMatch: "If-Match",
        MFA: "x-amz-mfa",
        BypassGovernanceRetention: "x-amz-bypass-governance-retention",
        RequestPayer: "x-amz-request-payer",
        IfMatchSize: "x-amz-if-match-size",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      "x-id": "DeleteObject",
    },
    successBody: "headers",
    status: 204,
    body: false,
  },
  input: DeleteObjectRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(204),
    headers: Schema.toCodecStringTree(
      DeleteObjectOutput.mapFields(
        Fx.Struct.pick(["DeleteMarker", "VersionId", "RequestCharged"]),
      ).pipe(
        Schema.encodeKeys({
          DeleteMarker: "x-amz-delete-marker",
          VersionId: "x-amz-version-id",
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(DeleteObjectOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [],
} as const;

const deleteObjectAnnotationOperation = {
  name: "DeleteObjectAnnotation",
  greedyLabelIndex: 1,
  method: "DELETE",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: DeleteObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["VersionId", "AnnotationName"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
        AnnotationName: "annotationName",
      }),
    ),
    headers: DeleteObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["ObjectIfMatch", "RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ObjectIfMatch: "x-amz-object-if-match",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      annotation: "",
    },
    successBody: "headers",
    status: 204,
    body: false,
  },
  input: DeleteObjectAnnotationRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(204),
    headers: Schema.toCodecStringTree(
      DeleteObjectAnnotationOutput.mapFields(
        Fx.Struct.pick(["RequestCharged", "ObjectVersionId"]),
      ).pipe(
        Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
          ObjectVersionId: "x-amz-object-version-id",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(DeleteObjectAnnotationOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [s3Errors.NoSuchBucket, s3Errors.NoSuchKey],
} as const;

const deleteObjectTaggingOperation = {
  name: "DeleteObjectTagging",
  greedyLabelIndex: 1,
  method: "DELETE",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: DeleteObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: DeleteObjectTaggingRequest.mapFields(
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
    successBody: "headers",
    status: 204,
    body: false,
  },
  input: DeleteObjectTaggingRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(204),
    headers: Schema.toCodecStringTree(
      DeleteObjectTaggingOutput.mapFields(Fx.Struct.pick(["VersionId"])).pipe(
        Schema.encodeKeys({
          VersionId: "x-amz-version-id",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(DeleteObjectTaggingOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [],
} as const;

const deleteObjectsOperation = {
  name: "DeleteObjects",
  method: "POST",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteObjectsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteObjectsRequest.mapFields(
      Fx.Struct.pick([
        "ChecksumAlgorithm",
        "MFA",
        "BypassGovernanceRetention",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        MFA: "x-amz-mfa",
        BypassGovernanceRetention: "x-amz-bypass-governance-retention",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: DeleteObjectsRequest.mapFields(Fx.Struct.pick(["Delete"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              Delete: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Object: Fx.Array.map(value.Delete.Objects, (item) => ({
                  Key: item.Key,
                  VersionId: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(item.VersionId),
                      (_field) => _field,
                    ),
                  ),
                  ETag: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(item.ETag),
                      (_field) => _field,
                    ),
                  ),
                  LastModifiedTime: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(item.LastModifiedTime),
                      (_field) => _field,
                    ),
                  ),
                  Size: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(item.Size),
                      (_field) => _field,
                    ),
                  ),
                })),
                Quiet: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Delete.Quiet),
                    (_field) => _field,
                  ),
                ),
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
      delete: "",
    },
    successBody: "application/xml",
    status: 200,
    body: true,
  },
  input: DeleteObjectsRequest,
  output: DeleteObjectsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            DeleteResult: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    DeleteObjectsOutput.mapFields(
                      Fx.Struct.pick(["Errors", "Deleted"]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              DeleteObjectsOutput.mapFields(
                Fx.Struct.pick(["Errors", "Deleted"]),
              )
                .mapFields(
                  Fx.Struct.evolve({
                    Deleted: (field) =>
                      Schema.optionalKey(
                        Schema.ArrayEnsure(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema.value),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.value.mapFields(
                              Fx.Struct.evolve({
                                DeleteMarker: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      ),
                    Errors: (field) =>
                      Schema.optionalKey(
                        Schema.ArrayEnsure(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema.value),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.value,
                          ]),
                        ),
                      ),
                  }),
                )
                .pipe(
                  Schema.encodeKeys({
                    Errors: "Error",
                  }),
                ),
            ]),
          }).pipe(
            Schema.decodeTo(
              DeleteObjectsOutput.mapFields(
                Fx.Struct.pick(["Errors", "Deleted"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ DeleteResult: content }) => content,
                encode: (content) => ({
                  DeleteResult: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            DeleteObjectsOutput.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-request-charged": "RequestCharged",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Errors", "Deleted"]),
          headers: Fx.Struct.renameKeys(value, {
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [],
} as const;

const deletePublicAccessBlockOperation = {
  name: "DeletePublicAccessBlock",
  method: "DELETE",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeletePublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: DeletePublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      publicAccessBlock: "",
    },
    successBody: "empty",
    status: 204,
    body: false,
  },
  input: DeletePublicAccessBlockRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const getBucketAbacOperation = {
  name: "GetBucketAbac",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketAbacRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketAbacRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      abac: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketAbacRequest,
  output: awsRestXmlOutput(
    GetBucketAbacOutput.mapFields(
      Fx.Struct.evolve({
        AbacStatus: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              field.schema,
            ]),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketAccelerateConfigurationOperation = {
  name: "GetBucketAccelerateConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketAccelerateConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: GetBucketAccelerateConfigurationRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      accelerate: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketAccelerateConfigurationRequest,
  output: GetBucketAccelerateConfigurationOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            AccelerateConfiguration: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    GetBucketAccelerateConfigurationOutput.mapFields(
                      Fx.Struct.pick(["Status"]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              GetBucketAccelerateConfigurationOutput.mapFields(
                Fx.Struct.pick(["Status"]),
              ),
            ]),
          }).pipe(
            Schema.decodeTo(
              GetBucketAccelerateConfigurationOutput.mapFields(
                Fx.Struct.pick(["Status"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ AccelerateConfiguration: content }) => content,
                encode: (content) => ({
                  AccelerateConfiguration: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            GetBucketAccelerateConfigurationOutput.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-request-charged": "RequestCharged",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Status"]),
          headers: Fx.Struct.renameKeys(value, {
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [],
} as const;

const getBucketAclOperation = {
  name: "GetBucketAcl",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketAclRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketAclRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      acl: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketAclRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      AccessControlPolicy: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketAclOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketAclOutput.mapFields(
          Fx.Struct.evolve({
            Owner: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
            Grants: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    Grant: Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.value.mapFields(
                          Fx.Struct.evolve({
                            Grantee: (field) =>
                              Schema.optionalKey(
                                field.schema.pipe(
                                  Schema.encodeKeys({
                                    Type: "@_type",
                                  }),
                                ),
                              ),
                          }),
                        ),
                      ]),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ Grant: content }) => content,
                        encode: (content) => ({
                          Grant: content,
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
              ),
          }),
        ).pipe(
          Schema.encodeKeys({
            Grants: "AccessControlList",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketAclOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ AccessControlPolicy: content }) => content,
          encode: (content) => ({
            AccessControlPolicy: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketAnalyticsConfigurationOperation = {
  name: "GetBucketAnalyticsConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: GetBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: GetBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      analytics: "",
      "x-id": "GetBucketAnalyticsConfiguration",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketAnalyticsConfigurationRequest,
  output: awsRestXmlOutput(
    GetBucketAnalyticsConfigurationOutput.mapFields(
      Fx.Struct.evolve({
        AnalyticsConfiguration: (field) =>
          Schema.optionalKey(
            field.schema.mapFields(
              Fx.Struct.evolve({
                Filter: (field) =>
                  Schema.optionalKey(
                    field.schema.mapMembers((members) => [
                      members[0],
                      members[1],
                      members[2].mapFields(
                        Fx.Struct.evolve({
                          And: (field) =>
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field
                                .mapFields(
                                  Fx.Struct.evolve({
                                    Tags: (field) =>
                                      Schema.optionalKey(
                                        Schema.ArrayEnsure(field.schema.value),
                                      ),
                                  }),
                                )
                                .pipe(
                                  Schema.encodeKeys({
                                    Tags: "Tag",
                                  }),
                                ),
                            ]),
                        }),
                      ),
                    ]),
                  ),
                StorageClassAnalysis: (field) =>
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field,
                  ]),
              }),
            ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketCorsOperation = {
  name: "GetBucketCors",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketCorsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketCorsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      cors: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketCorsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      CORSConfiguration: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketCorsOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketCorsOutput.mapFields(
          Fx.Struct.evolve({
            CORSRules: (field) =>
              Schema.optionalKey(
                Schema.ArrayEnsure(
                  field.schema.value
                    .mapFields(
                      Fx.Struct.evolve({
                        AllowedHeaders: (field) =>
                          Schema.optionalKey(
                            Schema.ArrayEnsure(field.schema.value),
                          ),
                        AllowedMethods: (field) =>
                          Schema.ArrayEnsure(field.value),
                        AllowedOrigins: (field) =>
                          Schema.ArrayEnsure(field.value),
                        ExposeHeaders: (field) =>
                          Schema.optionalKey(
                            Schema.ArrayEnsure(field.schema.value),
                          ),
                        MaxAgeSeconds: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                      }),
                    )
                    .pipe(
                      Schema.encodeKeys({
                        AllowedHeaders: "AllowedHeader",
                        AllowedMethods: "AllowedMethod",
                        AllowedOrigins: "AllowedOrigin",
                        ExposeHeaders: "ExposeHeader",
                      }),
                    ),
                ),
              ),
          }),
        ).pipe(
          Schema.encodeKeys({
            CORSRules: "CORSRule",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketCorsOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ CORSConfiguration: content }) => content,
          encode: (content) => ({
            CORSConfiguration: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketEncryptionOperation = {
  name: "GetBucketEncryption",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketEncryptionRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketEncryptionRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      encryption: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketEncryptionRequest,
  output: awsRestXmlOutput(
    GetBucketEncryptionOutput.mapFields(
      Fx.Struct.evolve({
        ServerSideEncryptionConfiguration: (field) =>
          Schema.optionalKey(
            field.schema
              .mapFields(
                Fx.Struct.evolve({
                  Rules: (field) =>
                    Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.value.mapFields(
                          Fx.Struct.evolve({
                            BucketKeyEnabled: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            BlockedEncryptionTypes: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema.mapFields(
                                    Fx.Struct.evolve({
                                      EncryptionType: (field) =>
                                        Schema.optionalKey(
                                          Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        ),
                                    }),
                                  ),
                                ]),
                              ),
                          }),
                        ),
                      ]),
                    ),
                }),
              )
              .pipe(
                Schema.encodeKeys({
                  Rules: "Rule",
                }),
              ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketIntelligentTieringConfigurationOperation = {
  name: "GetBucketIntelligentTieringConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: GetBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: GetBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      "intelligent-tiering": "",
      "x-id": "GetBucketIntelligentTieringConfiguration",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketIntelligentTieringConfigurationRequest,
  output: awsRestXmlOutput(
    GetBucketIntelligentTieringConfigurationOutput.mapFields(
      Fx.Struct.evolve({
        IntelligentTieringConfiguration: (field) =>
          Schema.optionalKey(
            field.schema
              .mapFields(
                Fx.Struct.evolve({
                  Filter: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.mapFields(
                          Fx.Struct.evolve({
                            And: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema
                                    .mapFields(
                                      Fx.Struct.evolve({
                                        Tags: (field) =>
                                          Schema.optionalKey(
                                            Schema.ArrayEnsure(
                                              field.schema.value,
                                            ),
                                          ),
                                      }),
                                    )
                                    .pipe(
                                      Schema.encodeKeys({
                                        Tags: "Tag",
                                      }),
                                    ),
                                ]),
                              ),
                          }),
                        ),
                      ]),
                    ),
                  Tierings: (field) =>
                    Schema.ArrayEnsure(
                      field.value.mapFields(
                        Fx.Struct.evolve({
                          Days: (field) => Schema.toCodecStringTree(field),
                        }),
                      ),
                    ),
                }),
              )
              .pipe(
                Schema.encodeKeys({
                  Tierings: "Tiering",
                }),
              ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketInventoryConfigurationOperation = {
  name: "GetBucketInventoryConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: GetBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: GetBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      inventory: "",
      "x-id": "GetBucketInventoryConfiguration",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketInventoryConfigurationRequest,
  output: awsRestXmlOutput(
    GetBucketInventoryConfigurationOutput.mapFields(
      Fx.Struct.evolve({
        InventoryConfiguration: (field) =>
          Schema.optionalKey(
            field.schema.mapFields(
              Fx.Struct.evolve({
                Destination: (field) =>
                  field.mapFields(
                    Fx.Struct.evolve({
                      S3BucketDestination: (field) =>
                        field.mapFields(
                          Fx.Struct.evolve({
                            Encryption: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema
                                    .mapFields(
                                      Fx.Struct.evolve({
                                        SSES3: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema,
                                            ]),
                                          ),
                                      }),
                                    )
                                    .pipe(
                                      Schema.encodeKeys({
                                        SSES3: "SSE-S3",
                                        SSEKMS: "SSE-KMS",
                                      }),
                                    ),
                                ]),
                              ),
                          }),
                        ),
                    }),
                  ),
                IsEnabled: (field) => Schema.toCodecStringTree(field),
                OptionalFields: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        Field: Schema.ArrayEnsure(field.schema.value),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: ({ Field: content }) => content,
                            encode: (content) => ({
                              Field: content,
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
                  ),
              }),
            ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketLifecycleConfigurationOperation = {
  name: "GetBucketLifecycleConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: GetBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      lifecycle: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketLifecycleConfigurationRequest,
  output: GetBucketLifecycleConfigurationOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            LifecycleConfiguration: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    GetBucketLifecycleConfigurationOutput.mapFields(
                      Fx.Struct.pick(["Rules"]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              GetBucketLifecycleConfigurationOutput.mapFields(
                Fx.Struct.pick(["Rules"]),
              )
                .mapFields(
                  Fx.Struct.evolve({
                    Rules: (field) =>
                      Schema.optionalKey(
                        Schema.ArrayEnsure(
                          field.schema.value
                            .mapFields(
                              Fx.Struct.evolve({
                                Expiration: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          Days: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                          ExpiredObjectDeleteMarker: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                Filter: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          ObjectSizeGreaterThan: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                          ObjectSizeLessThan: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                          And: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema
                                                  .mapFields(
                                                    Fx.Struct.evolve({
                                                      Tags: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.ArrayEnsure(
                                                            field.schema.value,
                                                          ),
                                                        ),
                                                      ObjectSizeGreaterThan: (
                                                        field,
                                                      ) =>
                                                        Schema.optionalKey(
                                                          Schema.toCodecStringTree(
                                                            field.schema,
                                                          ),
                                                        ),
                                                      ObjectSizeLessThan: (
                                                        field,
                                                      ) =>
                                                        Schema.optionalKey(
                                                          Schema.toCodecStringTree(
                                                            field.schema,
                                                          ),
                                                        ),
                                                    }),
                                                  )
                                                  .pipe(
                                                    Schema.encodeKeys({
                                                      Tags: "Tag",
                                                    }),
                                                  ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                Transitions: (field) =>
                                  Schema.optionalKey(
                                    Schema.ArrayEnsure(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema.value),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema.value.mapFields(
                                          Fx.Struct.evolve({
                                            Days: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                  ),
                                NoncurrentVersionTransitions: (field) =>
                                  Schema.optionalKey(
                                    Schema.ArrayEnsure(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema.value),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema.value.mapFields(
                                          Fx.Struct.evolve({
                                            NoncurrentDays: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                            NewerNoncurrentVersions: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                  ),
                                NoncurrentVersionExpiration: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          NoncurrentDays: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                          NewerNoncurrentVersions: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                AbortIncompleteMultipartUpload: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          DaysAfterInitiation: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                              }),
                            )
                            .pipe(
                              Schema.encodeKeys({
                                Transitions: "Transition",
                                NoncurrentVersionTransitions:
                                  "NoncurrentVersionTransition",
                              }),
                            ),
                        ),
                      ),
                  }),
                )
                .pipe(
                  Schema.encodeKeys({
                    Rules: "Rule",
                  }),
                ),
            ]),
          }).pipe(
            Schema.decodeTo(
              GetBucketLifecycleConfigurationOutput.mapFields(
                Fx.Struct.pick(["Rules"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ LifecycleConfiguration: content }) => content,
                encode: (content) => ({
                  LifecycleConfiguration: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-transition-default-minimum-object-size":
            Schema.toCodecStringTree(
              GetBucketLifecycleConfigurationOutput.fields
                .TransitionDefaultMinimumObjectSize,
            ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-transition-default-minimum-object-size":
                "TransitionDefaultMinimumObjectSize",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Rules"]),
          headers: Fx.Struct.renameKeys(value, {
            TransitionDefaultMinimumObjectSize:
              "x-amz-transition-default-minimum-object-size",
          }),
        }),
      },
    ),
  ),
  errors: [],
} as const;

const getBucketLocationOperation = {
  name: "GetBucketLocation",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketLocationRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketLocationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      location: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketLocationRequest,
  output: awsRestXmlOutput(
    Schema.Union([
      Schema.Struct({ LocationConstraint: Schema.Literal("") }).pipe(
        Schema.decodeTo(
          Schema.toType(GetBucketLocationOutput),
          Fx.SchemaTransformation.transform({
            decode: () => ({}),
            encode: () => ({ LocationConstraint: "" }),
          }),
        ),
      ),
      GetBucketLocationOutput,
    ]),
  ),
  errors: [],
} as const;

const getBucketLoggingOperation = {
  name: "GetBucketLogging",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketLoggingRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketLoggingRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      logging: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketLoggingRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      BucketLoggingStatus: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketLoggingOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketLoggingOutput.mapFields(
          Fx.Struct.evolve({
            LoggingEnabled: (field) =>
              Schema.optionalKey(
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    TargetGrants: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            Grant: Schema.ArrayEnsure(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema.value),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.value.mapFields(
                                  Fx.Struct.evolve({
                                    Grantee: (field) =>
                                      Schema.optionalKey(
                                        field.schema.pipe(
                                          Schema.encodeKeys({
                                            Type: "@_type",
                                          }),
                                        ),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ Grant: content }) => content,
                                encode: (content) => ({
                                  Grant: content,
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
                      ),
                    TargetObjectKeyFormat: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              SimplePrefix: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema,
                                  ]),
                                ),
                              PartitionedPrefix: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema,
                                  ]),
                                ),
                            }),
                          ),
                        ]),
                      ),
                  }),
                ),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketLoggingOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ BucketLoggingStatus: content }) => content,
          encode: (content) => ({
            BucketLoggingStatus: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketMetadataConfigurationOperation = {
  name: "GetBucketMetadataConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: GetBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      metadataConfiguration: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketMetadataConfigurationRequest,
  output: awsRestXmlOutput(
    GetBucketMetadataConfigurationOutput.mapFields(
      Fx.Struct.evolve({
        GetBucketMetadataConfigurationResult: (field) =>
          Schema.optionalKey(
            field.schema.mapFields(
              Fx.Struct.evolve({
                MetadataConfigurationResult: (field) =>
                  field.mapFields(
                    Fx.Struct.evolve({
                      DestinationResult: (field) =>
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field,
                        ]),
                      JournalTableConfigurationResult: (field) =>
                        Schema.optionalKey(
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Error: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema,
                                  ]),
                                ),
                              RecordExpiration: (field) =>
                                field.mapFields(
                                  Fx.Struct.evolve({
                                    Days: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                            }),
                          ),
                        ),
                      InventoryTableConfigurationResult: (field) =>
                        Schema.optionalKey(
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Error: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema,
                                  ]),
                                ),
                            }),
                          ),
                        ),
                      AnnotationTableConfigurationResult: (field) =>
                        Schema.optionalKey(
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Error: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema,
                                  ]),
                                ),
                            }),
                          ),
                        ),
                    }),
                  ),
              }),
            ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketMetadataTableConfigurationOperation = {
  name: "GetBucketMetadataTableConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: GetBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      metadataTable: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketMetadataTableConfigurationRequest,
  output: awsRestXmlOutput(
    GetBucketMetadataTableConfigurationOutput.mapFields(
      Fx.Struct.evolve({
        GetBucketMetadataTableConfigurationResult: (field) =>
          Schema.optionalKey(
            field.schema.mapFields(
              Fx.Struct.evolve({
                Error: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema,
                    ]),
                  ),
              }),
            ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketMetricsConfigurationOperation = {
  name: "GetBucketMetricsConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: GetBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: GetBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      metrics: "",
      "x-id": "GetBucketMetricsConfiguration",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketMetricsConfigurationRequest,
  output: awsRestXmlOutput(
    GetBucketMetricsConfigurationOutput.mapFields(
      Fx.Struct.evolve({
        MetricsConfiguration: (field) =>
          Schema.optionalKey(
            field.schema.mapFields(
              Fx.Struct.evolve({
                Filter: (field) =>
                  Schema.optionalKey(
                    field.schema.mapMembers((members) => [
                      members[0],
                      members[1],
                      members[2],
                      members[3].mapFields(
                        Fx.Struct.evolve({
                          And: (field) =>
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field
                                .mapFields(
                                  Fx.Struct.evolve({
                                    Tags: (field) =>
                                      Schema.optionalKey(
                                        Schema.ArrayEnsure(field.schema.value),
                                      ),
                                  }),
                                )
                                .pipe(
                                  Schema.encodeKeys({
                                    Tags: "Tag",
                                  }),
                                ),
                            ]),
                        }),
                      ),
                    ]),
                  ),
              }),
            ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketNotificationConfigurationOperation = {
  name: "GetBucketNotificationConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketNotificationConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: GetBucketNotificationConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      notification: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketNotificationConfigurationRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      NotificationConfiguration: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(NotificationConfiguration1),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        NotificationConfiguration1.mapFields(
          Fx.Struct.evolve({
            TopicConfigurations: (field) =>
              Schema.optionalKey(
                Schema.ArrayEnsure(
                  field.schema.value
                    .mapFields(
                      Fx.Struct.evolve({
                        Events: (field) => Schema.ArrayEnsure(field.value),
                        Filter: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema
                                .mapFields(
                                  Fx.Struct.evolve({
                                    Key: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.schema
                                            .mapFields(
                                              Fx.Struct.evolve({
                                                FilterRules: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.ArrayEnsure(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema
                                                                .value,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.value,
                                                      ]),
                                                    ),
                                                  ),
                                              }),
                                            )
                                            .pipe(
                                              Schema.encodeKeys({
                                                FilterRules: "FilterRule",
                                              }),
                                            ),
                                        ]),
                                      ),
                                  }),
                                )
                                .pipe(
                                  Schema.encodeKeys({
                                    Key: "S3Key",
                                  }),
                                ),
                            ]),
                          ),
                      }),
                    )
                    .pipe(
                      Schema.encodeKeys({
                        TopicArn: "Topic",
                        Events: "Event",
                      }),
                    ),
                ),
              ),
            QueueConfigurations: (field) =>
              Schema.optionalKey(
                Schema.ArrayEnsure(
                  field.schema.value
                    .mapFields(
                      Fx.Struct.evolve({
                        Events: (field) => Schema.ArrayEnsure(field.value),
                        Filter: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema
                                .mapFields(
                                  Fx.Struct.evolve({
                                    Key: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.schema
                                            .mapFields(
                                              Fx.Struct.evolve({
                                                FilterRules: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.ArrayEnsure(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema
                                                                .value,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.value,
                                                      ]),
                                                    ),
                                                  ),
                                              }),
                                            )
                                            .pipe(
                                              Schema.encodeKeys({
                                                FilterRules: "FilterRule",
                                              }),
                                            ),
                                        ]),
                                      ),
                                  }),
                                )
                                .pipe(
                                  Schema.encodeKeys({
                                    Key: "S3Key",
                                  }),
                                ),
                            ]),
                          ),
                      }),
                    )
                    .pipe(
                      Schema.encodeKeys({
                        QueueArn: "Queue",
                        Events: "Event",
                      }),
                    ),
                ),
              ),
            LambdaFunctionConfigurations: (field) =>
              Schema.optionalKey(
                Schema.ArrayEnsure(
                  field.schema.value
                    .mapFields(
                      Fx.Struct.evolve({
                        Events: (field) => Schema.ArrayEnsure(field.value),
                        Filter: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema
                                .mapFields(
                                  Fx.Struct.evolve({
                                    Key: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.schema
                                            .mapFields(
                                              Fx.Struct.evolve({
                                                FilterRules: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.ArrayEnsure(
                                                      Schema.Union([
                                                        Schema.Literal("").pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema
                                                                .value,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode:
                                                                  () => ({}),
                                                                encode: () =>
                                                                  "",
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                        field.schema.value,
                                                      ]),
                                                    ),
                                                  ),
                                              }),
                                            )
                                            .pipe(
                                              Schema.encodeKeys({
                                                FilterRules: "FilterRule",
                                              }),
                                            ),
                                        ]),
                                      ),
                                  }),
                                )
                                .pipe(
                                  Schema.encodeKeys({
                                    Key: "S3Key",
                                  }),
                                ),
                            ]),
                          ),
                      }),
                    )
                    .pipe(
                      Schema.encodeKeys({
                        LambdaFunctionArn: "CloudFunction",
                        Events: "Event",
                      }),
                    ),
                ),
              ),
            EventBridgeConfiguration: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
          }),
        ).pipe(
          Schema.encodeKeys({
            TopicConfigurations: "TopicConfiguration",
            QueueConfigurations: "QueueConfiguration",
            LambdaFunctionConfigurations: "CloudFunctionConfiguration",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        NotificationConfiguration1,
        Fx.SchemaTransformation.transform({
          decode: ({ NotificationConfiguration: content }) => content,
          encode: (content) => ({
            NotificationConfiguration: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketOwnershipControlsOperation = {
  name: "GetBucketOwnershipControls",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: GetBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      ownershipControls: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketOwnershipControlsRequest,
  output: awsRestXmlOutput(
    GetBucketOwnershipControlsOutput.mapFields(
      Fx.Struct.evolve({
        OwnershipControls: (field) =>
          Schema.optionalKey(
            field.schema
              .mapFields(
                Fx.Struct.evolve({
                  Rules: (field) => Schema.ArrayEnsure(field.value),
                }),
              )
              .pipe(
                Schema.encodeKeys({
                  Rules: "Rule",
                }),
              ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketPolicyOperation = {
  name: "GetBucketPolicy",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketPolicyRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      policy: "",
    },
    successBody: "text/plain",
    status: 200,
    body: false,
  },
  input: GetBucketPolicyRequest,
  output: Schema.String.pipe(
    Schema.decodeTo(
      GetBucketPolicyOutput.mapFields(Fx.Struct.pick(["Policy"])),
      {
        decode: Fx.SchemaGetter.transform((text) => ({ Policy: text })),
        encode: Fx.SchemaGetter.forbiddenEncoding,
      },
    ),
    HttpApiSchema.asText(),
  ),
  errors: [],
} as const;

const getBucketPolicyStatusOperation = {
  name: "GetBucketPolicyStatus",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketPolicyStatusRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      policyStatus: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketPolicyStatusRequest,
  output: awsRestXmlOutput(
    GetBucketPolicyStatusOutput.mapFields(
      Fx.Struct.evolve({
        PolicyStatus: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              field.schema.mapFields(
                Fx.Struct.evolve({
                  IsPublic: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                }),
              ),
            ]),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketReplicationOperation = {
  name: "GetBucketReplication",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketReplicationRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      replication: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketReplicationRequest,
  output: awsRestXmlOutput(
    GetBucketReplicationOutput.mapFields(
      Fx.Struct.evolve({
        ReplicationConfiguration: (field) =>
          Schema.optionalKey(
            field.schema
              .mapFields(
                Fx.Struct.evolve({
                  Rules: (field) =>
                    Schema.ArrayEnsure(
                      field.value.mapFields(
                        Fx.Struct.evolve({
                          Priority: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                          Filter: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    And: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.schema
                                            .mapFields(
                                              Fx.Struct.evolve({
                                                Tags: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.ArrayEnsure(
                                                      field.schema.value,
                                                    ),
                                                  ),
                                              }),
                                            )
                                            .pipe(
                                              Schema.encodeKeys({
                                                Tags: "Tag",
                                              }),
                                            ),
                                        ]),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          SourceSelectionCriteria: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Destination: (field) =>
                            field.mapFields(
                              Fx.Struct.evolve({
                                EncryptionConfiguration: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                ReplicationTime: (field) =>
                                  Schema.optionalKey(
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        Time: (field) =>
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.mapFields(
                                              Fx.Struct.evolve({
                                                Minutes: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ]),
                                      }),
                                    ),
                                  ),
                                Metrics: (field) =>
                                  Schema.optionalKey(
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        EventThreshold: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  Minutes: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                      }),
                                    ),
                                  ),
                              }),
                            ),
                          DeleteMarkerReplication: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ),
                }),
              )
              .pipe(
                Schema.encodeKeys({
                  Rules: "Rule",
                }),
              ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getBucketRequestPaymentOperation = {
  name: "GetBucketRequestPayment",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketRequestPaymentRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: GetBucketRequestPaymentRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      requestPayment: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketRequestPaymentRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      RequestPaymentConfiguration: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketRequestPaymentOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketRequestPaymentOutput,
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketRequestPaymentOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ RequestPaymentConfiguration: content }) => content,
          encode: (content) => ({
            RequestPaymentConfiguration: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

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

const getBucketVersioningOperation = {
  name: "GetBucketVersioning",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketVersioningRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      versioning: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketVersioningRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      VersioningConfiguration: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketVersioningOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketVersioningOutput.pipe(
          Schema.encodeKeys({
            MFADelete: "MfaDelete",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketVersioningOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ VersioningConfiguration: content }) => content,
          encode: (content) => ({
            VersioningConfiguration: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketWebsiteOperation = {
  name: "GetBucketWebsite",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetBucketWebsiteRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketWebsiteRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      website: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetBucketWebsiteRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      WebsiteConfiguration: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketWebsiteOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketWebsiteOutput.mapFields(
          Fx.Struct.evolve({
            RoutingRules: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    RoutingRule: Schema.ArrayEnsure(
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Condition: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                          Redirect: (field) =>
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field,
                            ]),
                        }),
                      ),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ RoutingRule: content }) => content,
                        encode: (content) => ({
                          RoutingRule: content,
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
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketWebsiteOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ WebsiteConfiguration: content }) => content,
          encode: (content) => ({
            WebsiteConfiguration: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getObjectAclOperation = {
  name: "GetObjectAcl",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetObjectAclRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
    query: GetObjectAclRequest.mapFields(Fx.Struct.pick(["VersionId"])).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: GetObjectAclRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      acl: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetObjectAclRequest,
  output: GetObjectAclOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            AccessControlPolicy: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    GetObjectAclOutput.mapFields(
                      Fx.Struct.pick(["Owner", "Grants"]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              GetObjectAclOutput.mapFields(Fx.Struct.pick(["Owner", "Grants"]))
                .mapFields(
                  Fx.Struct.evolve({
                    Owner: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    Grants: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            Grant: Schema.ArrayEnsure(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema.value),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.value.mapFields(
                                  Fx.Struct.evolve({
                                    Grantee: (field) =>
                                      Schema.optionalKey(
                                        field.schema.pipe(
                                          Schema.encodeKeys({
                                            Type: "@_type",
                                          }),
                                        ),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ Grant: content }) => content,
                                encode: (content) => ({
                                  Grant: content,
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
                      ),
                  }),
                )
                .pipe(
                  Schema.encodeKeys({
                    Grants: "AccessControlList",
                  }),
                ),
            ]),
          }).pipe(
            Schema.decodeTo(
              GetObjectAclOutput.mapFields(Fx.Struct.pick(["Owner", "Grants"])),
              Fx.SchemaTransformation.transform({
                decode: ({ AccessControlPolicy: content }) => content,
                encode: (content) => ({
                  AccessControlPolicy: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            GetObjectAclOutput.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-request-charged": "RequestCharged",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Owner", "Grants"]),
          headers: Fx.Struct.renameKeys(value, {
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [s3Errors.NoSuchKey],
} as const;

const getObjectAnnotationOperation = {
  name: "GetObjectAnnotation",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: GetObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["VersionId", "AnnotationName"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
        AnnotationName: "annotationName",
      }),
    ),
    headers: GetObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ChecksumMode", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        RequestPayer: "x-amz-request-payer",
        ChecksumMode: "x-amz-checksum-mode",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      annotation: "",
      "x-id": "GetObjectAnnotation",
    },
    successBody: "stream",
    status: 200,
    body: false,
  },
  input: GetObjectAnnotationRequest,
  output: HttpApiSchema.WithHeaders(
    HttpApiSchema.StreamUint8Array(),
    Schema.toCodecStringTree(
      GetObjectAnnotationOutput.mapFields(
        Fx.Struct.pick([
          "ReplicationStatus",
          "ChecksumSHA1",
          "ChecksumSHA512",
          "ChecksumXXHASH3",
          "ObjectVersionId",
          "ChecksumType",
          "ChecksumSHA256",
          "LastModified",
          "RequestCharged",
          "ChecksumXXHASH128",
          "ChecksumCRC64NVME",
          "ETag",
          "ChecksumCRC32C",
          "ChecksumCRC32",
          "ServerSideEncryption",
          "ContentLength",
          "ChecksumMD5",
          "ChecksumXXHASH64",
        ]),
      ).pipe(
        Schema.encodeKeys({
          ReplicationStatus: "x-amz-replication-status",
          ChecksumSHA1: "x-amz-checksum-sha1",
          ChecksumSHA512: "x-amz-checksum-sha512",
          ChecksumXXHASH3: "x-amz-checksum-xxhash3",
          ObjectVersionId: "x-amz-object-version-id",
          ChecksumType: "x-amz-checksum-type",
          ChecksumSHA256: "x-amz-checksum-sha256",
          LastModified: "last-modified",
          RequestCharged: "x-amz-request-charged",
          ChecksumXXHASH128: "x-amz-checksum-xxhash128",
          ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
          ETag: "etag",
          ChecksumCRC32C: "x-amz-checksum-crc32c",
          ChecksumCRC32: "x-amz-checksum-crc32",
          ServerSideEncryption: "x-amz-server-side-encryption",
          ContentLength: "content-length",
          ChecksumMD5: "x-amz-checksum-md5",
          ChecksumXXHASH64: "x-amz-checksum-xxhash64",
        }),
      ),
    ),
  ),
  errors: [
    s3Errors.NoSuchAnnotation,
    s3Errors.NoSuchBucket,
    s3Errors.NoSuchKey,
  ],
} as const;

const getObjectAttributesOperation = {
  name: "GetObjectAttributes",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetObjectAttributesRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: GetObjectAttributesRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: GetObjectAttributesRequest.mapFields(
      Fx.Struct.pick([
        "SSECustomerAlgorithm",
        "PartNumberMarker",
        "SSECustomerKey",
        "SSECustomerKeyMD5",
        "ObjectAttributes",
        "RequestPayer",
        "MaxParts",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        SSECustomerAlgorithm: "x-amz-server-side-encryption-customer-algorithm",
        PartNumberMarker: "x-amz-part-number-marker",
        SSECustomerKey: "x-amz-server-side-encryption-customer-key",
        SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
        ObjectAttributes: "x-amz-object-attributes",
        RequestPayer: "x-amz-request-payer",
        MaxParts: "x-amz-max-parts",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      attributes: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetObjectAttributesRequest,
  output: GetObjectAttributesOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            GetObjectAttributesResponse: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    GetObjectAttributesOutput.mapFields(
                      Fx.Struct.pick([
                        "ETag",
                        "Checksum",
                        "StorageClass",
                        "ObjectSize",
                        "ObjectParts",
                      ]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              GetObjectAttributesOutput.mapFields(
                Fx.Struct.pick([
                  "ETag",
                  "Checksum",
                  "StorageClass",
                  "ObjectSize",
                  "ObjectParts",
                ]),
              ).mapFields(
                Fx.Struct.evolve({
                  Checksum: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema,
                      ]),
                    ),
                  ObjectParts: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema
                          .mapFields(
                            Fx.Struct.evolve({
                              TotalPartsCount: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              MaxParts: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              IsTruncated: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              Parts: (field) =>
                                Schema.optionalKey(
                                  Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          PartNumber: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                          Size: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                ),
                            }),
                          )
                          .pipe(
                            Schema.encodeKeys({
                              TotalPartsCount: "PartsCount",
                              Parts: "Part",
                            }),
                          ),
                      ]),
                    ),
                  ObjectSize: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                }),
              ),
            ]),
          }).pipe(
            Schema.decodeTo(
              GetObjectAttributesOutput.mapFields(
                Fx.Struct.pick([
                  "ETag",
                  "Checksum",
                  "StorageClass",
                  "ObjectSize",
                  "ObjectParts",
                ]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ GetObjectAttributesResponse: content }) => content,
                encode: (content) => ({
                  GetObjectAttributesResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-delete-marker": Schema.toCodecStringTree(
            GetObjectAttributesOutput.fields.DeleteMarker,
          ),
          "last-modified": Schema.toCodecStringTree(
            GetObjectAttributesOutput.fields.LastModified,
          ),
          "x-amz-version-id": Schema.toCodecStringTree(
            GetObjectAttributesOutput.fields.VersionId,
          ),
          "x-amz-request-charged": Schema.toCodecStringTree(
            GetObjectAttributesOutput.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-delete-marker": "DeleteMarker",
              "last-modified": "LastModified",
              "x-amz-version-id": "VersionId",
              "x-amz-request-charged": "RequestCharged",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, [
            "ETag",
            "Checksum",
            "StorageClass",
            "ObjectSize",
            "ObjectParts",
          ]),
          headers: Fx.Struct.renameKeys(value, {
            DeleteMarker: "x-amz-delete-marker",
            LastModified: "last-modified",
            VersionId: "x-amz-version-id",
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [s3Errors.NoSuchKey],
} as const;

const getObjectLegalHoldOperation = {
  name: "GetObjectLegalHold",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: GetObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: GetObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      "legal-hold": "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetObjectLegalHoldRequest,
  output: awsRestXmlOutput(
    GetObjectLegalHoldOutput.mapFields(
      Fx.Struct.evolve({
        LegalHold: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              field.schema,
            ]),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getObjectLockConfigurationOperation = {
  name: "GetObjectLockConfiguration",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetObjectLockConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: GetObjectLockConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      "object-lock": "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetObjectLockConfigurationRequest,
  output: awsRestXmlOutput(
    GetObjectLockConfigurationOutput.mapFields(
      Fx.Struct.evolve({
        ObjectLockConfiguration: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              field.schema.mapFields(
                Fx.Struct.evolve({
                  Rule: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.mapFields(
                          Fx.Struct.evolve({
                            DefaultRetention: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema.mapFields(
                                    Fx.Struct.evolve({
                                      Days: (field) =>
                                        Schema.optionalKey(
                                          Schema.toCodecStringTree(
                                            field.schema,
                                          ),
                                        ),
                                      Years: (field) =>
                                        Schema.optionalKey(
                                          Schema.toCodecStringTree(
                                            field.schema,
                                          ),
                                        ),
                                      DefaultEventHold: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                Days: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                Years: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ]),
                                        ),
                                    }),
                                  ),
                                ]),
                              ),
                          }),
                        ),
                      ]),
                    ),
                }),
              ),
            ]),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getObjectRetentionOperation = {
  name: "GetObjectRetention",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: GetObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: GetObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      retention: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetObjectRetentionRequest,
  output: awsRestXmlOutput(
    GetObjectRetentionOutput.mapFields(
      Fx.Struct.evolve({
        Retention: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              field.schema.mapFields(
                Fx.Struct.evolve({
                  EventHoldDuration: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.mapFields(
                          Fx.Struct.evolve({
                            Days: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            Years: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                          }),
                        ),
                      ]),
                    ),
                }),
              ),
            ]),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getObjectTaggingOperation = {
  name: "GetObjectTagging",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: GetObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: GetObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        RequestPayer: "x-amz-request-payer",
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
  input: GetObjectTaggingRequest,
  output: GetObjectTaggingOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            Tagging: GetObjectTaggingOutput.mapFields(
              Fx.Struct.pick(["TagSet"]),
            ).mapFields(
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
              GetObjectTaggingOutput.mapFields(Fx.Struct.pick(["TagSet"])),
              Fx.SchemaTransformation.transform({
                decode: ({ Tagging: content }) => content,
                encode: (content) => ({
                  Tagging: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-version-id": Schema.toCodecStringTree(
            GetObjectTaggingOutput.fields.VersionId,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-version-id": "VersionId",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["TagSet"]),
          headers: Fx.Struct.renameKeys(value, {
            VersionId: "x-amz-version-id",
          }),
        }),
      },
    ),
  ),
  errors: [],
} as const;

const getObjectTorrentOperation = {
  name: "GetObjectTorrent",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetObjectTorrentRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    headers: GetObjectTorrentRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      torrent: "",
    },
    successBody: "stream",
    status: 200,
    body: false,
  },
  input: GetObjectTorrentRequest,
  output: HttpApiSchema.WithHeaders(
    HttpApiSchema.StreamUint8Array(),
    Schema.toCodecStringTree(
      GetObjectTorrentOutput.mapFields(Fx.Struct.pick(["RequestCharged"])).pipe(
        Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getPublicAccessBlockOperation = {
  name: "GetPublicAccessBlock",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetPublicAccessBlockRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      publicAccessBlock: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetPublicAccessBlockRequest,
  output: awsRestXmlOutput(
    GetPublicAccessBlockOutput.mapFields(
      Fx.Struct.evolve({
        PublicAccessBlockConfiguration: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              field.schema.mapFields(
                Fx.Struct.evolve({
                  BlockPublicAcls: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  IgnorePublicAcls: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  BlockPublicPolicy: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  RestrictPublicBuckets: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                }),
              ),
            ]),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const headBucketOperation = {
  name: "HeadBucket",
  method: "HEAD",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: HeadBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: HeadBucketRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "headers",
    status: 200,
    body: false,
  },
  input: HeadBucketRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      HeadBucketOutput.mapFields(
        Fx.Struct.pick([
          "AccessPointAlias",
          "BucketArn",
          "BucketLocationName",
          "BucketRegion",
          "BucketLocationType",
        ]),
      ).pipe(
        Schema.encodeKeys({
          AccessPointAlias: "x-amz-access-point-alias",
          BucketArn: "x-amz-bucket-arn",
          BucketLocationName: "x-amz-bucket-location-name",
          BucketRegion: "x-amz-bucket-region",
          BucketLocationType: "x-amz-bucket-location-type",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(HeadBucketOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [s3Errors.NotFound],
} as const;

const listBucketAnalyticsConfigurationsOperation = {
  name: "ListBucketAnalyticsConfigurations",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListBucketAnalyticsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: ListBucketAnalyticsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken"]),
    ).pipe(
      Schema.encodeKeys({
        ContinuationToken: "continuation-token",
      }),
    ),
    headers: ListBucketAnalyticsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      analytics: "",
      "x-id": "ListBucketAnalyticsConfigurations",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListBucketAnalyticsConfigurationsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListBucketAnalyticsConfigurationResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListBucketAnalyticsConfigurationsOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListBucketAnalyticsConfigurationsOutput.mapFields(
          Fx.Struct.evolve({
            IsTruncated: (field) =>
              Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
            AnalyticsConfigurationList: (field) =>
              Schema.optionalKey(
                Schema.ArrayEnsure(
                  field.schema.value.mapFields(
                    Fx.Struct.evolve({
                      Filter: (field) =>
                        Schema.optionalKey(
                          field.schema.mapMembers((members) => [
                            members[0],
                            members[1],
                            members[2].mapFields(
                              Fx.Struct.evolve({
                                And: (field) =>
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field
                                      .mapFields(
                                        Fx.Struct.evolve({
                                          Tags: (field) =>
                                            Schema.optionalKey(
                                              Schema.ArrayEnsure(
                                                field.schema.value,
                                              ),
                                            ),
                                        }),
                                      )
                                      .pipe(
                                        Schema.encodeKeys({
                                          Tags: "Tag",
                                        }),
                                      ),
                                  ]),
                              }),
                            ),
                          ]),
                        ),
                      StorageClassAnalysis: (field) =>
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field,
                        ]),
                    }),
                  ),
                ),
              ),
          }),
        ).pipe(
          Schema.encodeKeys({
            AnalyticsConfigurationList: "AnalyticsConfiguration",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListBucketAnalyticsConfigurationsOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ ListBucketAnalyticsConfigurationResult: content }) =>
            content,
          encode: (content) => ({
            ListBucketAnalyticsConfigurationResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const listBucketIntelligentTieringConfigurationsOperation = {
  name: "ListBucketIntelligentTieringConfigurations",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListBucketIntelligentTieringConfigurationsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: ListBucketIntelligentTieringConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken"]),
    ).pipe(
      Schema.encodeKeys({
        ContinuationToken: "continuation-token",
      }),
    ),
    headers: ListBucketIntelligentTieringConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      "intelligent-tiering": "",
      "x-id": "ListBucketIntelligentTieringConfigurations",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListBucketIntelligentTieringConfigurationsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListBucketIntelligentTieringConfigurationsOutput: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListBucketIntelligentTieringConfigurationsOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListBucketIntelligentTieringConfigurationsOutput.mapFields(
          Fx.Struct.evolve({
            IsTruncated: (field) =>
              Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
            IntelligentTieringConfigurationList: (field) =>
              Schema.optionalKey(
                Schema.ArrayEnsure(
                  field.schema.value
                    .mapFields(
                      Fx.Struct.evolve({
                        Filter: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  And: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema
                                          .mapFields(
                                            Fx.Struct.evolve({
                                              Tags: (field) =>
                                                Schema.optionalKey(
                                                  Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                ),
                                            }),
                                          )
                                          .pipe(
                                            Schema.encodeKeys({
                                              Tags: "Tag",
                                            }),
                                          ),
                                      ]),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        Tierings: (field) =>
                          Schema.ArrayEnsure(
                            field.value.mapFields(
                              Fx.Struct.evolve({
                                Days: (field) =>
                                  Schema.toCodecStringTree(field),
                              }),
                            ),
                          ),
                      }),
                    )
                    .pipe(
                      Schema.encodeKeys({
                        Tierings: "Tiering",
                      }),
                    ),
                ),
              ),
          }),
        ).pipe(
          Schema.encodeKeys({
            IntelligentTieringConfigurationList:
              "IntelligentTieringConfiguration",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListBucketIntelligentTieringConfigurationsOutput,
        Fx.SchemaTransformation.transform({
          decode: ({
            ListBucketIntelligentTieringConfigurationsOutput: content,
          }) => content,
          encode: (content) => ({
            ListBucketIntelligentTieringConfigurationsOutput: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const listBucketInventoryConfigurationsOperation = {
  name: "ListBucketInventoryConfigurations",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListBucketInventoryConfigurationsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: ListBucketInventoryConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken"]),
    ).pipe(
      Schema.encodeKeys({
        ContinuationToken: "continuation-token",
      }),
    ),
    headers: ListBucketInventoryConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      inventory: "",
      "x-id": "ListBucketInventoryConfigurations",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListBucketInventoryConfigurationsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListInventoryConfigurationsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListBucketInventoryConfigurationsOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListBucketInventoryConfigurationsOutput.mapFields(
          Fx.Struct.evolve({
            InventoryConfigurationList: (field) =>
              Schema.optionalKey(
                Schema.ArrayEnsure(
                  field.schema.value.mapFields(
                    Fx.Struct.evolve({
                      Destination: (field) =>
                        field.mapFields(
                          Fx.Struct.evolve({
                            S3BucketDestination: (field) =>
                              field.mapFields(
                                Fx.Struct.evolve({
                                  Encryption: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema
                                          .mapFields(
                                            Fx.Struct.evolve({
                                              SSES3: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Literal("").pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () => ({}),
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    field.schema,
                                                  ]),
                                                ),
                                            }),
                                          )
                                          .pipe(
                                            Schema.encodeKeys({
                                              SSES3: "SSE-S3",
                                              SSEKMS: "SSE-KMS",
                                            }),
                                          ),
                                      ]),
                                    ),
                                }),
                              ),
                          }),
                        ),
                      IsEnabled: (field) => Schema.toCodecStringTree(field),
                      OptionalFields: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              Field: Schema.ArrayEnsure(field.schema.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ Field: content }) => content,
                                  encode: (content) => ({
                                    Field: content,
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
                        ),
                    }),
                  ),
                ),
              ),
            IsTruncated: (field) =>
              Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          }),
        ).pipe(
          Schema.encodeKeys({
            InventoryConfigurationList: "InventoryConfiguration",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListBucketInventoryConfigurationsOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ ListInventoryConfigurationsResult: content }) => content,
          encode: (content) => ({
            ListInventoryConfigurationsResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const listBucketMetricsConfigurationsOperation = {
  name: "ListBucketMetricsConfigurations",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListBucketMetricsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: ListBucketMetricsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken"]),
    ).pipe(
      Schema.encodeKeys({
        ContinuationToken: "continuation-token",
      }),
    ),
    headers: ListBucketMetricsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      metrics: "",
      "x-id": "ListBucketMetricsConfigurations",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListBucketMetricsConfigurationsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListMetricsConfigurationsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListBucketMetricsConfigurationsOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListBucketMetricsConfigurationsOutput.mapFields(
          Fx.Struct.evolve({
            IsTruncated: (field) =>
              Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
            MetricsConfigurationList: (field) =>
              Schema.optionalKey(
                Schema.ArrayEnsure(
                  field.schema.value.mapFields(
                    Fx.Struct.evolve({
                      Filter: (field) =>
                        Schema.optionalKey(
                          field.schema.mapMembers((members) => [
                            members[0],
                            members[1],
                            members[2],
                            members[3].mapFields(
                              Fx.Struct.evolve({
                                And: (field) =>
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field
                                      .mapFields(
                                        Fx.Struct.evolve({
                                          Tags: (field) =>
                                            Schema.optionalKey(
                                              Schema.ArrayEnsure(
                                                field.schema.value,
                                              ),
                                            ),
                                        }),
                                      )
                                      .pipe(
                                        Schema.encodeKeys({
                                          Tags: "Tag",
                                        }),
                                      ),
                                  ]),
                              }),
                            ),
                          ]),
                        ),
                    }),
                  ),
                ),
              ),
          }),
        ).pipe(
          Schema.encodeKeys({
            MetricsConfigurationList: "MetricsConfiguration",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListBucketMetricsConfigurationsOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ ListMetricsConfigurationsResult: content }) => content,
          encode: (content) => ({
            ListMetricsConfigurationsResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const listBucketsOperation = {
  name: "ListBuckets",
  method: "GET",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "ContinuationToken",
    outputToken: "ContinuationToken",
    items: "Buckets",
    pageSize: "MaxBuckets",
  },
  requestFields: {
    query: ListBucketsRequest.mapFields(
      Fx.Struct.pick([
        "ContinuationToken",
        "BucketRegion",
        "Prefix",
        "MaxBuckets",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContinuationToken: "continuation-token",
        BucketRegion: "bucket-region",
        Prefix: "prefix",
        MaxBuckets: "max-buckets",
      }),
    ),
  },
  restXml: {
    query: {
      "x-id": "ListBuckets",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListBucketsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListAllMyBucketsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListBucketsOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListBucketsOutput.mapFields(
          Fx.Struct.evolve({
            Buckets: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    Bucket: Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.value,
                      ]),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ Bucket: content }) => content,
                        encode: (content) => ({
                          Bucket: content,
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
              ),
            Owner: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListBucketsOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ ListAllMyBucketsResult: content }) => content,
          encode: (content) => ({
            ListAllMyBucketsResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const listDirectoryBucketsOperation = {
  name: "ListDirectoryBuckets",
  method: "GET",
  path: "/",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "ContinuationToken",
    outputToken: "ContinuationToken",
    items: "Buckets",
    pageSize: "MaxDirectoryBuckets",
  },
  requestFields: {
    query: ListDirectoryBucketsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken", "MaxDirectoryBuckets"]),
    ).pipe(
      Schema.encodeKeys({
        ContinuationToken: "continuation-token",
        MaxDirectoryBuckets: "max-directory-buckets",
      }),
    ),
  },
  restXml: {
    query: {
      "x-id": "ListDirectoryBuckets",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListDirectoryBucketsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListAllMyDirectoryBucketsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListDirectoryBucketsOutput),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListDirectoryBucketsOutput.mapFields(
          Fx.Struct.evolve({
            Buckets: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    Bucket: Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.value,
                      ]),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ Bucket: content }) => content,
                        encode: (content) => ({
                          Bucket: content,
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
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListDirectoryBucketsOutput,
        Fx.SchemaTransformation.transform({
          decode: ({ ListAllMyDirectoryBucketsResult: content }) => content,
          encode: (content) => ({
            ListAllMyDirectoryBucketsResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const listMultipartUploadsOperation = {
  name: "ListMultipartUploads",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListMultipartUploadsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    query: ListMultipartUploadsRequest.mapFields(
      Fx.Struct.pick([
        "UploadIdMarker",
        "Delimiter",
        "MaxUploads",
        "EncodingType",
        "Prefix",
        "KeyMarker",
      ]),
    ).pipe(
      Schema.encodeKeys({
        UploadIdMarker: "upload-id-marker",
        Delimiter: "delimiter",
        MaxUploads: "max-uploads",
        EncodingType: "encoding-type",
        Prefix: "prefix",
        KeyMarker: "key-marker",
      }),
    ),
    headers: ListMultipartUploadsRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      uploads: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListMultipartUploadsRequest,
  output: ListMultipartUploadsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            ListMultipartUploadsResult: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    ListMultipartUploadsOutput.mapFields(
                      Fx.Struct.pick([
                        "CommonPrefixes",
                        "UploadIdMarker",
                        "NextKeyMarker",
                        "Delimiter",
                        "Uploads",
                        "MaxUploads",
                        "EncodingType",
                        "IsTruncated",
                        "Prefix",
                        "NextUploadIdMarker",
                        "Bucket",
                        "KeyMarker",
                      ]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              ListMultipartUploadsOutput.mapFields(
                Fx.Struct.pick([
                  "CommonPrefixes",
                  "UploadIdMarker",
                  "NextKeyMarker",
                  "Delimiter",
                  "Uploads",
                  "MaxUploads",
                  "EncodingType",
                  "IsTruncated",
                  "Prefix",
                  "NextUploadIdMarker",
                  "Bucket",
                  "KeyMarker",
                ]),
              )
                .mapFields(
                  Fx.Struct.evolve({
                    MaxUploads: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    IsTruncated: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    Uploads: (field) =>
                      Schema.optionalKey(
                        Schema.ArrayEnsure(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema.value),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.value.mapFields(
                              Fx.Struct.evolve({
                                Owner: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                Initiator: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      ),
                    CommonPrefixes: (field) =>
                      Schema.optionalKey(
                        Schema.ArrayEnsure(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema.value),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.value,
                          ]),
                        ),
                      ),
                  }),
                )
                .pipe(
                  Schema.encodeKeys({
                    Uploads: "Upload",
                  }),
                ),
            ]),
          }).pipe(
            Schema.decodeTo(
              ListMultipartUploadsOutput.mapFields(
                Fx.Struct.pick([
                  "CommonPrefixes",
                  "UploadIdMarker",
                  "NextKeyMarker",
                  "Delimiter",
                  "Uploads",
                  "MaxUploads",
                  "EncodingType",
                  "IsTruncated",
                  "Prefix",
                  "NextUploadIdMarker",
                  "Bucket",
                  "KeyMarker",
                ]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ ListMultipartUploadsResult: content }) => content,
                encode: (content) => ({
                  ListMultipartUploadsResult: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            ListMultipartUploadsOutput.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-request-charged": "RequestCharged",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, [
            "CommonPrefixes",
            "UploadIdMarker",
            "NextKeyMarker",
            "Delimiter",
            "Uploads",
            "MaxUploads",
            "EncodingType",
            "IsTruncated",
            "Prefix",
            "NextUploadIdMarker",
            "Bucket",
            "KeyMarker",
          ]),
          headers: Fx.Struct.renameKeys(value, {
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [],
} as const;

const listObjectAnnotationsOperation = {
  name: "ListObjectAnnotations",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "ContinuationToken",
    outputToken: "NextContinuationToken",
    items: "Annotations",
    pageSize: "MaxAnnotationResults",
  },
  requestFields: {
    params: ListObjectAnnotationsRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: ListObjectAnnotationsRequest.mapFields(
      Fx.Struct.pick([
        "VersionId",
        "ContinuationToken",
        "AnnotationPrefix",
        "MaxAnnotationResults",
      ]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
        ContinuationToken: "continuation-token",
        AnnotationPrefix: "annotation-prefix",
        MaxAnnotationResults: "max-annotation-results",
      }),
    ),
    headers: ListObjectAnnotationsRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      annotation: "",
      "x-id": "ListObjectAnnotations",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListObjectAnnotationsRequest,
  output: ListObjectAnnotationsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            ListObjectAnnotationsOutput: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    ListObjectAnnotationsOutput.mapFields(
                      Fx.Struct.pick([
                        "NextContinuationToken",
                        "Annotations",
                        "ContinuationToken",
                        "Bucket",
                        "AnnotationCount",
                        "AnnotationPrefix",
                        "MaxAnnotationResults",
                        "Key",
                      ]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              ListObjectAnnotationsOutput.mapFields(
                Fx.Struct.pick([
                  "NextContinuationToken",
                  "Annotations",
                  "ContinuationToken",
                  "Bucket",
                  "AnnotationCount",
                  "AnnotationPrefix",
                  "MaxAnnotationResults",
                  "Key",
                ]),
              ).mapFields(
                Fx.Struct.evolve({
                  Annotations: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          AnnotationEntry: Schema.ArrayEnsure(
                            field.schema.value.mapFields(
                              Fx.Struct.evolve({
                                ChecksumAlgorithm: (field) =>
                                  Schema.optionalKey(
                                    Schema.ArrayEnsure(field.schema.value),
                                  ),
                                Size: (field) =>
                                  Schema.toCodecStringTree(field),
                              }),
                            ),
                          ),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema),
                            Fx.SchemaTransformation.transform({
                              decode: ({ AnnotationEntry: content }) => content,
                              encode: (content) => ({
                                AnnotationEntry: content,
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
                    ),
                  MaxAnnotationResults: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  AnnotationCount: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                }),
              ),
            ]),
          }).pipe(
            Schema.decodeTo(
              ListObjectAnnotationsOutput.mapFields(
                Fx.Struct.pick([
                  "NextContinuationToken",
                  "Annotations",
                  "ContinuationToken",
                  "Bucket",
                  "AnnotationCount",
                  "AnnotationPrefix",
                  "MaxAnnotationResults",
                  "Key",
                ]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ ListObjectAnnotationsOutput: content }) => content,
                encode: (content) => ({
                  ListObjectAnnotationsOutput: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            ListObjectAnnotationsOutput.fields.RequestCharged,
          ),
          "x-amz-object-version-id": Schema.toCodecStringTree(
            ListObjectAnnotationsOutput.fields.ObjectVersionId,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-request-charged": "RequestCharged",
              "x-amz-object-version-id": "ObjectVersionId",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, [
            "NextContinuationToken",
            "Annotations",
            "ContinuationToken",
            "Bucket",
            "AnnotationCount",
            "AnnotationPrefix",
            "MaxAnnotationResults",
            "Key",
          ]),
          headers: Fx.Struct.renameKeys(value, {
            RequestCharged: "x-amz-request-charged",
            ObjectVersionId: "x-amz-object-version-id",
          }),
        }),
      },
    ),
  ),
  errors: [s3Errors.InvalidPrefix, s3Errors.NoSuchBucket, s3Errors.NoSuchKey],
} as const;

const listObjectVersionsOperation = {
  name: "ListObjectVersions",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListObjectVersionsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    query: ListObjectVersionsRequest.mapFields(
      Fx.Struct.pick([
        "VersionIdMarker",
        "Delimiter",
        "EncodingType",
        "Prefix",
        "MaxKeys",
        "KeyMarker",
      ]),
    ).pipe(
      Schema.encodeKeys({
        VersionIdMarker: "version-id-marker",
        Delimiter: "delimiter",
        EncodingType: "encoding-type",
        Prefix: "prefix",
        MaxKeys: "max-keys",
        KeyMarker: "key-marker",
      }),
    ),
    headers: ListObjectVersionsRequest.mapFields(
      Fx.Struct.pick([
        "OptionalObjectAttributes",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        OptionalObjectAttributes: "x-amz-optional-object-attributes",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      versions: "",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListObjectVersionsRequest,
  output: ListObjectVersionsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            ListVersionsResult: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    ListObjectVersionsOutput.mapFields(
                      Fx.Struct.pick([
                        "CommonPrefixes",
                        "NextKeyMarker",
                        "Delimiter",
                        "EncodingType",
                        "IsTruncated",
                        "NextVersionIdMarker",
                        "Prefix",
                        "Name",
                        "VersionIdMarker",
                        "Versions",
                        "MaxKeys",
                        "DeleteMarkers",
                        "KeyMarker",
                      ]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              ListObjectVersionsOutput.mapFields(
                Fx.Struct.pick([
                  "CommonPrefixes",
                  "NextKeyMarker",
                  "Delimiter",
                  "EncodingType",
                  "IsTruncated",
                  "NextVersionIdMarker",
                  "Prefix",
                  "Name",
                  "VersionIdMarker",
                  "Versions",
                  "MaxKeys",
                  "DeleteMarkers",
                  "KeyMarker",
                ]),
              )
                .mapFields(
                  Fx.Struct.evolve({
                    IsTruncated: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    Versions: (field) =>
                      Schema.optionalKey(
                        Schema.ArrayEnsure(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema.value),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.value.mapFields(
                              Fx.Struct.evolve({
                                ChecksumAlgorithm: (field) =>
                                  Schema.optionalKey(
                                    Schema.ArrayEnsure(field.schema.value),
                                  ),
                                Size: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                IsLatest: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                Owner: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                RestoreStatus: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          IsRestoreInProgress: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      ),
                    DeleteMarkers: (field) =>
                      Schema.optionalKey(
                        Schema.ArrayEnsure(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema.value),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.value.mapFields(
                              Fx.Struct.evolve({
                                Owner: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                IsLatest: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      ),
                    MaxKeys: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    CommonPrefixes: (field) =>
                      Schema.optionalKey(
                        Schema.ArrayEnsure(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema.value),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.value,
                          ]),
                        ),
                      ),
                  }),
                )
                .pipe(
                  Schema.encodeKeys({
                    Versions: "Version",
                    DeleteMarkers: "DeleteMarker",
                  }),
                ),
            ]),
          }).pipe(
            Schema.decodeTo(
              ListObjectVersionsOutput.mapFields(
                Fx.Struct.pick([
                  "CommonPrefixes",
                  "NextKeyMarker",
                  "Delimiter",
                  "EncodingType",
                  "IsTruncated",
                  "NextVersionIdMarker",
                  "Prefix",
                  "Name",
                  "VersionIdMarker",
                  "Versions",
                  "MaxKeys",
                  "DeleteMarkers",
                  "KeyMarker",
                ]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ ListVersionsResult: content }) => content,
                encode: (content) => ({
                  ListVersionsResult: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            ListObjectVersionsOutput.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-request-charged": "RequestCharged",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, [
            "CommonPrefixes",
            "NextKeyMarker",
            "Delimiter",
            "EncodingType",
            "IsTruncated",
            "NextVersionIdMarker",
            "Prefix",
            "Name",
            "VersionIdMarker",
            "Versions",
            "MaxKeys",
            "DeleteMarkers",
            "KeyMarker",
          ]),
          headers: Fx.Struct.renameKeys(value, {
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [],
} as const;

const listObjectsOperation = {
  name: "ListObjects",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListObjectsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    query: ListObjectsRequest.mapFields(
      Fx.Struct.pick([
        "Delimiter",
        "EncodingType",
        "Marker",
        "Prefix",
        "MaxKeys",
      ]),
    ).pipe(
      Schema.encodeKeys({
        Delimiter: "delimiter",
        EncodingType: "encoding-type",
        Marker: "marker",
        Prefix: "prefix",
        MaxKeys: "max-keys",
      }),
    ),
    headers: ListObjectsRequest.mapFields(
      Fx.Struct.pick([
        "OptionalObjectAttributes",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        OptionalObjectAttributes: "x-amz-optional-object-attributes",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListObjectsRequest,
  output: ListObjectsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            ListBucketResult: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    ListObjectsOutput.mapFields(
                      Fx.Struct.pick([
                        "CommonPrefixes",
                        "Contents",
                        "Delimiter",
                        "EncodingType",
                        "IsTruncated",
                        "Marker",
                        "Prefix",
                        "NextMarker",
                        "MaxKeys",
                        "Name",
                      ]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              ListObjectsOutput.mapFields(
                Fx.Struct.pick([
                  "CommonPrefixes",
                  "Contents",
                  "Delimiter",
                  "EncodingType",
                  "IsTruncated",
                  "Marker",
                  "Prefix",
                  "NextMarker",
                  "MaxKeys",
                  "Name",
                ]),
              ).mapFields(
                Fx.Struct.evolve({
                  IsTruncated: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  Contents: (field) =>
                    Schema.optionalKey(
                      Schema.ArrayEnsure(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema.value),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.value.mapFields(
                            Fx.Struct.evolve({
                              ChecksumAlgorithm: (field) =>
                                Schema.optionalKey(
                                  Schema.ArrayEnsure(field.schema.value),
                                ),
                              Size: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              Owner: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema,
                                  ]),
                                ),
                              RestoreStatus: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        IsRestoreInProgress: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    ),
                  MaxKeys: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  CommonPrefixes: (field) =>
                    Schema.optionalKey(
                      Schema.ArrayEnsure(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema.value),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.value,
                        ]),
                      ),
                    ),
                }),
              ),
            ]),
          }).pipe(
            Schema.decodeTo(
              ListObjectsOutput.mapFields(
                Fx.Struct.pick([
                  "CommonPrefixes",
                  "Contents",
                  "Delimiter",
                  "EncodingType",
                  "IsTruncated",
                  "Marker",
                  "Prefix",
                  "NextMarker",
                  "MaxKeys",
                  "Name",
                ]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ ListBucketResult: content }) => content,
                encode: (content) => ({
                  ListBucketResult: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            ListObjectsOutput.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-request-charged": "RequestCharged",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, [
            "CommonPrefixes",
            "Contents",
            "Delimiter",
            "EncodingType",
            "IsTruncated",
            "Marker",
            "Prefix",
            "NextMarker",
            "MaxKeys",
            "Name",
          ]),
          headers: Fx.Struct.renameKeys(value, {
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [s3Errors.NoSuchBucket],
} as const;

const listObjectsV2Operation = {
  name: "ListObjectsV2",
  method: "GET",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "ContinuationToken",
    outputToken: "NextContinuationToken",
    pageSize: "MaxKeys",
  },
  requestFields: {
    params: ListObjectsV2Request.mapFields(Fx.Struct.pick(["Bucket"])),
    query: ListObjectsV2Request.mapFields(
      Fx.Struct.pick([
        "ContinuationToken",
        "Delimiter",
        "FetchOwner",
        "EncodingType",
        "StartAfter",
        "Prefix",
        "MaxKeys",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContinuationToken: "continuation-token",
        Delimiter: "delimiter",
        FetchOwner: "fetch-owner",
        EncodingType: "encoding-type",
        StartAfter: "start-after",
        Prefix: "prefix",
        MaxKeys: "max-keys",
      }),
    ),
    headers: ListObjectsV2Request.mapFields(
      Fx.Struct.pick([
        "OptionalObjectAttributes",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        OptionalObjectAttributes: "x-amz-optional-object-attributes",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      "list-type": "2",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListObjectsV2Request,
  output: ListObjectsV2Output.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            ListBucketResult: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    ListObjectsV2Output.mapFields(
                      Fx.Struct.pick([
                        "CommonPrefixes",
                        "NextContinuationToken",
                        "ContinuationToken",
                        "Delimiter",
                        "EncodingType",
                        "IsTruncated",
                        "Prefix",
                        "Name",
                        "Contents",
                        "StartAfter",
                        "MaxKeys",
                        "KeyCount",
                      ]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              ListObjectsV2Output.mapFields(
                Fx.Struct.pick([
                  "CommonPrefixes",
                  "NextContinuationToken",
                  "ContinuationToken",
                  "Delimiter",
                  "EncodingType",
                  "IsTruncated",
                  "Prefix",
                  "Name",
                  "Contents",
                  "StartAfter",
                  "MaxKeys",
                  "KeyCount",
                ]),
              ).mapFields(
                Fx.Struct.evolve({
                  IsTruncated: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  Contents: (field) =>
                    Schema.optionalKey(
                      Schema.ArrayEnsure(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema.value),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.value.mapFields(
                            Fx.Struct.evolve({
                              ChecksumAlgorithm: (field) =>
                                Schema.optionalKey(
                                  Schema.ArrayEnsure(field.schema.value),
                                ),
                              Size: (field) =>
                                Schema.optionalKey(
                                  Schema.toCodecStringTree(field.schema),
                                ),
                              Owner: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema,
                                  ]),
                                ),
                              RestoreStatus: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        IsRestoreInProgress: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                            }),
                          ),
                        ]),
                      ),
                    ),
                  MaxKeys: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  CommonPrefixes: (field) =>
                    Schema.optionalKey(
                      Schema.ArrayEnsure(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema.value),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema.value,
                        ]),
                      ),
                    ),
                  KeyCount: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                }),
              ),
            ]),
          }).pipe(
            Schema.decodeTo(
              ListObjectsV2Output.mapFields(
                Fx.Struct.pick([
                  "CommonPrefixes",
                  "NextContinuationToken",
                  "ContinuationToken",
                  "Delimiter",
                  "EncodingType",
                  "IsTruncated",
                  "Prefix",
                  "Name",
                  "Contents",
                  "StartAfter",
                  "MaxKeys",
                  "KeyCount",
                ]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ ListBucketResult: content }) => content,
                encode: (content) => ({
                  ListBucketResult: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            ListObjectsV2Output.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-request-charged": "RequestCharged",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, [
            "CommonPrefixes",
            "NextContinuationToken",
            "ContinuationToken",
            "Delimiter",
            "EncodingType",
            "IsTruncated",
            "Prefix",
            "Name",
            "Contents",
            "StartAfter",
            "MaxKeys",
            "KeyCount",
          ]),
          headers: Fx.Struct.renameKeys(value, {
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [s3Errors.NoSuchBucket],
} as const;

const listPartsOperation = {
  name: "ListParts",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "PartNumberMarker",
    outputToken: "NextPartNumberMarker",
    items: "Parts",
    pageSize: "MaxParts",
  },
  requestFields: {
    params: ListPartsRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
    query: ListPartsRequest.mapFields(
      Fx.Struct.pick(["PartNumberMarker", "MaxParts", "UploadId"]),
    ).pipe(
      Schema.encodeKeys({
        PartNumberMarker: "part-number-marker",
        MaxParts: "max-parts",
        UploadId: "uploadId",
      }),
    ),
    headers: ListPartsRequest.mapFields(
      Fx.Struct.pick([
        "SSECustomerAlgorithm",
        "SSECustomerKey",
        "SSECustomerKeyMD5",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        SSECustomerAlgorithm: "x-amz-server-side-encryption-customer-algorithm",
        SSECustomerKey: "x-amz-server-side-encryption-customer-key",
        SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {
      "x-id": "ListParts",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListPartsRequest,
  output: ListPartsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            ListPartsResult: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    ListPartsOutput.mapFields(
                      Fx.Struct.pick([
                        "Owner",
                        "NextPartNumberMarker",
                        "StorageClass",
                        "ChecksumAlgorithm",
                        "IsTruncated",
                        "MaxParts",
                        "ChecksumType",
                        "UploadId",
                        "PartNumberMarker",
                        "Bucket",
                        "Parts",
                        "Initiator",
                        "Key",
                      ]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              ListPartsOutput.mapFields(
                Fx.Struct.pick([
                  "Owner",
                  "NextPartNumberMarker",
                  "StorageClass",
                  "ChecksumAlgorithm",
                  "IsTruncated",
                  "MaxParts",
                  "ChecksumType",
                  "UploadId",
                  "PartNumberMarker",
                  "Bucket",
                  "Parts",
                  "Initiator",
                  "Key",
                ]),
              )
                .mapFields(
                  Fx.Struct.evolve({
                    MaxParts: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    IsTruncated: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    Parts: (field) =>
                      Schema.optionalKey(
                        Schema.ArrayEnsure(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema.value),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.value.mapFields(
                              Fx.Struct.evolve({
                                PartNumber: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                Size: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      ),
                    Initiator: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                    Owner: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.schema,
                        ]),
                      ),
                  }),
                )
                .pipe(
                  Schema.encodeKeys({
                    Parts: "Part",
                  }),
                ),
            ]),
          }).pipe(
            Schema.decodeTo(
              ListPartsOutput.mapFields(
                Fx.Struct.pick([
                  "Owner",
                  "NextPartNumberMarker",
                  "StorageClass",
                  "ChecksumAlgorithm",
                  "IsTruncated",
                  "MaxParts",
                  "ChecksumType",
                  "UploadId",
                  "PartNumberMarker",
                  "Bucket",
                  "Parts",
                  "Initiator",
                  "Key",
                ]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ ListPartsResult: content }) => content,
                encode: (content) => ({
                  ListPartsResult: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-abort-rule-id": Schema.toCodecStringTree(
            ListPartsOutput.fields.AbortRuleId,
          ),
          "x-amz-abort-date": Schema.toCodecStringTree(
            ListPartsOutput.fields.AbortDate,
          ),
          "x-amz-request-charged": Schema.toCodecStringTree(
            ListPartsOutput.fields.RequestCharged,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-abort-rule-id": "AbortRuleId",
              "x-amz-abort-date": "AbortDate",
              "x-amz-request-charged": "RequestCharged",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, [
            "Owner",
            "NextPartNumberMarker",
            "StorageClass",
            "ChecksumAlgorithm",
            "IsTruncated",
            "MaxParts",
            "ChecksumType",
            "UploadId",
            "PartNumberMarker",
            "Bucket",
            "Parts",
            "Initiator",
            "Key",
          ]),
          headers: Fx.Struct.renameKeys(value, {
            AbortRuleId: "x-amz-abort-rule-id",
            AbortDate: "x-amz-abort-date",
            RequestCharged: "x-amz-request-charged",
          }),
        }),
      },
    ),
  ),
  errors: [],
} as const;

const putBucketAbacOperation = {
  name: "PutBucketAbac",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketAbacRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketAbacRequest.mapFields(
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
    payload: PutBucketAbacRequest.mapFields(Fx.Struct.pick(["AbacStatus"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              AbacStatus: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Status: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.AbacStatus.Status),
                    (_field) => _field,
                  ),
                ),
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
      abac: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketAbacRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketAccelerateConfigurationOperation = {
  name: "PutBucketAccelerateConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketAccelerateConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: PutBucketAccelerateConfigurationRequest.mapFields(
      Fx.Struct.pick(["ChecksumAlgorithm", "ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketAccelerateConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccelerateConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              AccelerateConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Status: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.AccelerateConfiguration.Status,
                    ),
                    (_field) => _field,
                  ),
                ),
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
      accelerate: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketAccelerateConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketAclOperation = {
  name: "PutBucketAcl",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketAclRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketAclRequest.mapFields(
      Fx.Struct.pick([
        "GrantReadACP",
        "ContentMD5",
        "GrantFullControl",
        "ChecksumAlgorithm",
        "GrantRead",
        "ACL",
        "GrantWrite",
        "GrantWriteACP",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        GrantReadACP: "x-amz-grant-read-acp",
        ContentMD5: "Content-MD5",
        GrantFullControl: "x-amz-grant-full-control",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        GrantRead: "x-amz-grant-read",
        ACL: "x-amz-acl",
        GrantWrite: "x-amz-grant-write",
        GrantWriteACP: "x-amz-grant-write-acp",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketAclRequest.mapFields(
      Fx.Struct.pick(["AccessControlPolicy"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(
              Fx.Option.fromUndefinedOr(value.AccessControlPolicy),
              {
                onNone: () => "",
                onSome: (payload) =>
                  xmlRequestWriter.build({
                    AccessControlPolicy: {
                      "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                      AccessControlList: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.Grants),
                          (_field) => ({
                            Grant: Fx.Array.map(_field, (item) => ({
                              Grantee: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.Grantee),
                                  (_field) => ({
                                    "@_xmlns:xsi":
                                      "http://www.w3.org/2001/XMLSchema-instance",
                                    DisplayName: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.DisplayName,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    EmailAddress: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.EmailAddress,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    ID: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.ID),
                                        (_field) => _field,
                                      ),
                                    ),
                                    URI: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.URI),
                                        (_field) => _field,
                                      ),
                                    ),
                                    "@_xsi:type": _field.Type,
                                  }),
                                ),
                              ),
                              Permission: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.Permission),
                                  (_field) => _field,
                                ),
                              ),
                            })),
                          }),
                        ),
                      ),
                      Owner: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.Owner),
                          (_field) => ({
                            DisplayName: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.DisplayName),
                                (_field) => _field,
                              ),
                            ),
                            ID: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.ID),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                    },
                  }),
              },
            ),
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
      acl: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketAclRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketAnalyticsConfigurationOperation = {
  name: "PutBucketAnalyticsConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: PutBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: PutBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["AnalyticsConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              AnalyticsConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Id: value.AnalyticsConfiguration.Id,
                Filter: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.AnalyticsConfiguration.Filter,
                    ),
                    (_field) =>
                      Fx.Match.value(_field).pipe(
                        Fx.Match.when({ Prefix: Fx.Match.any }, (variant) => ({
                          Prefix: variant.Prefix,
                        })),
                        Fx.Match.when({ Tag: Fx.Match.any }, (variant) => ({
                          Tag: {
                            Key: variant.Tag.Key,
                            Value: variant.Tag.Value,
                          },
                        })),
                        Fx.Match.when({ And: Fx.Match.any }, (variant) => ({
                          And: {
                            Prefix: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(variant.And.Prefix),
                                (_field) => _field,
                              ),
                            ),
                            Tag: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(variant.And.Tags),
                                (_field) =>
                                  Fx.Array.map(_field, (item) => ({
                                    Key: item.Key,
                                    Value: item.Value,
                                  })),
                              ),
                            ),
                          },
                        })),
                        Fx.Match.exhaustive,
                      ),
                  ),
                ),
                StorageClassAnalysis: {
                  DataExport: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.AnalyticsConfiguration.StorageClassAnalysis
                          .DataExport,
                      ),
                      (_field) => ({
                        OutputSchemaVersion: _field.OutputSchemaVersion,
                        Destination: {
                          S3BucketDestination: {
                            Format:
                              _field.Destination.S3BucketDestination.Format,
                            BucketAccountId: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.Destination.S3BucketDestination
                                    .BucketAccountId,
                                ),
                                (_field) => _field,
                              ),
                            ),
                            Bucket:
                              _field.Destination.S3BucketDestination.Bucket,
                            Prefix: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.Destination.S3BucketDestination.Prefix,
                                ),
                                (_field) => _field,
                              ),
                            ),
                          },
                        },
                      }),
                    ),
                  ),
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
      analytics: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketAnalyticsConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketCorsOperation = {
  name: "PutBucketCors",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketCorsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketCorsRequest.mapFields(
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
    payload: PutBucketCorsRequest.mapFields(
      Fx.Struct.pick(["CORSConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CORSConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                CORSRule: Fx.Array.map(
                  value.CORSConfiguration.CORSRules,
                  (item) => ({
                    ID: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.ID),
                        (_field) => _field,
                      ),
                    ),
                    AllowedHeader: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.AllowedHeaders),
                        (_field) => Fx.Array.map(_field, (item) => item),
                      ),
                    ),
                    AllowedMethod: Fx.Array.map(
                      item.AllowedMethods,
                      (item) => item,
                    ),
                    AllowedOrigin: Fx.Array.map(
                      item.AllowedOrigins,
                      (item) => item,
                    ),
                    ExposeHeader: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.ExposeHeaders),
                        (_field) => Fx.Array.map(_field, (item) => item),
                      ),
                    ),
                    MaxAgeSeconds: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.MaxAgeSeconds),
                        (_field) => _field,
                      ),
                    ),
                  }),
                ),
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
      cors: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketCorsRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketEncryptionOperation = {
  name: "PutBucketEncryption",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketEncryptionRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketEncryptionRequest.mapFields(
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
    payload: PutBucketEncryptionRequest.mapFields(
      Fx.Struct.pick(["ServerSideEncryptionConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              ServerSideEncryptionConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Rule: Fx.Array.map(
                  value.ServerSideEncryptionConfiguration.Rules,
                  (item) => ({
                    ApplyServerSideEncryptionByDefault:
                      Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            item.ApplyServerSideEncryptionByDefault,
                          ),
                          (_field) => ({
                            SSEAlgorithm: _field.SSEAlgorithm,
                            KMSMasterKeyID: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.KMSMasterKeyID,
                                ),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                    BucketKeyEnabled: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.BucketKeyEnabled),
                        (_field) => _field,
                      ),
                    ),
                    BlockedEncryptionTypes: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.BlockedEncryptionTypes),
                        (_field) => ({
                          EncryptionType: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.EncryptionType),
                              (_field) => Fx.Array.map(_field, (item) => item),
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
      encryption: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketEncryptionRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketIntelligentTieringConfigurationOperation = {
  name: "PutBucketIntelligentTieringConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: PutBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: PutBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["IntelligentTieringConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              IntelligentTieringConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Id: value.IntelligentTieringConfiguration.Id,
                Filter: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.IntelligentTieringConfiguration.Filter,
                    ),
                    (_field) => ({
                      Prefix: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.Prefix),
                          (_field) => _field,
                        ),
                      ),
                      Tag: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.Tag),
                          (_field) => ({
                            Key: _field.Key,
                            Value: _field.Value,
                          }),
                        ),
                      ),
                      And: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.And),
                          (_field) => ({
                            Prefix: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.Prefix),
                                (_field) => _field,
                              ),
                            ),
                            Tag: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.Tags),
                                (_field) =>
                                  Fx.Array.map(_field, (item) => ({
                                    Key: item.Key,
                                    Value: item.Value,
                                  })),
                              ),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                Status: value.IntelligentTieringConfiguration.Status,
                Tiering: Fx.Array.map(
                  value.IntelligentTieringConfiguration.Tierings,
                  (item) => ({
                    Days: item.Days,
                    AccessTier: item.AccessTier,
                  }),
                ),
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
      "intelligent-tiering": "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketIntelligentTieringConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketInventoryConfigurationOperation = {
  name: "PutBucketInventoryConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: PutBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: PutBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["InventoryConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              InventoryConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Destination: {
                  S3BucketDestination: {
                    AccountId: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.InventoryConfiguration.Destination
                            .S3BucketDestination.AccountId,
                        ),
                        (_field) => _field,
                      ),
                    ),
                    Bucket:
                      value.InventoryConfiguration.Destination
                        .S3BucketDestination.Bucket,
                    Format:
                      value.InventoryConfiguration.Destination
                        .S3BucketDestination.Format,
                    Prefix: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.InventoryConfiguration.Destination
                            .S3BucketDestination.Prefix,
                        ),
                        (_field) => _field,
                      ),
                    ),
                    Encryption: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.InventoryConfiguration.Destination
                            .S3BucketDestination.Encryption,
                        ),
                        (_field) => ({
                          "SSE-S3": Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.SSES3),
                              (_field) => ({}),
                            ),
                          ),
                          "SSE-KMS": Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.SSEKMS),
                              (_field) => ({
                                KeyId: _field.KeyId,
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  },
                },
                IsEnabled: value.InventoryConfiguration.IsEnabled,
                Filter: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.InventoryConfiguration.Filter,
                    ),
                    (_field) => ({
                      Prefix: _field.Prefix,
                    }),
                  ),
                ),
                Id: value.InventoryConfiguration.Id,
                IncludedObjectVersions:
                  value.InventoryConfiguration.IncludedObjectVersions,
                OptionalFields: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.InventoryConfiguration.OptionalFields,
                    ),
                    (_field) => ({
                      Field: Fx.Array.map(_field, (item) => item),
                    }),
                  ),
                ),
                Schedule: {
                  Frequency: value.InventoryConfiguration.Schedule.Frequency,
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
      inventory: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketInventoryConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketLifecycleConfigurationOperation = {
  name: "PutBucketLifecycleConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick([
        "ChecksumAlgorithm",
        "TransitionDefaultMinimumObjectSize",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        TransitionDefaultMinimumObjectSize:
          "x-amz-transition-default-minimum-object-size",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["LifecycleConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(
              Fx.Option.fromUndefinedOr(value.LifecycleConfiguration),
              {
                onNone: () => "",
                onSome: (payload) =>
                  xmlRequestWriter.build({
                    LifecycleConfiguration: {
                      "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                      Rule: Fx.Array.map(payload.Rules, (item) => ({
                        Expiration: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Expiration),
                            (_field) => ({
                              Date: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Date),
                                  (_field) => _field,
                                ),
                              ),
                              Days: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Days),
                                  (_field) => _field,
                                ),
                              ),
                              ExpiredObjectDeleteMarker:
                                Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.ExpiredObjectDeleteMarker,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                            }),
                          ),
                        ),
                        ID: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.ID),
                            (_field) => _field,
                          ),
                        ),
                        Prefix: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Prefix),
                            (_field) => _field,
                          ),
                        ),
                        Filter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Filter),
                            (_field) => ({
                              Prefix: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Prefix),
                                  (_field) => _field,
                                ),
                              ),
                              Tag: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Tag),
                                  (_field) => ({
                                    Key: _field.Key,
                                    Value: _field.Value,
                                  }),
                                ),
                              ),
                              ObjectSizeGreaterThan: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.ObjectSizeGreaterThan,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              ObjectSizeLessThan: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.ObjectSizeLessThan,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              And: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.And),
                                  (_field) => ({
                                    Prefix: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.Prefix,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    Tag: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.Tags),
                                        (_field) =>
                                          Fx.Array.map(_field, (item) => ({
                                            Key: item.Key,
                                            Value: item.Value,
                                          })),
                                      ),
                                    ),
                                    ObjectSizeGreaterThan:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ObjectSizeGreaterThan,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                    ObjectSizeLessThan:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ObjectSizeLessThan,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                        Status: item.Status,
                        Transition: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Transitions),
                            (_field) =>
                              Fx.Array.map(_field, (item) => ({
                                Date: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(item.Date),
                                    (_field) => _field,
                                  ),
                                ),
                                Days: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(item.Days),
                                    (_field) => _field,
                                  ),
                                ),
                                StorageClass: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      item.StorageClass,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              })),
                          ),
                        ),
                        NoncurrentVersionTransition: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.NoncurrentVersionTransitions,
                            ),
                            (_field) =>
                              Fx.Array.map(_field, (item) => ({
                                NoncurrentDays: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      item.NoncurrentDays,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                StorageClass: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      item.StorageClass,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                NewerNoncurrentVersions:
                                  Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        item.NewerNoncurrentVersions,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                              })),
                          ),
                        ),
                        NoncurrentVersionExpiration: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.NoncurrentVersionExpiration,
                            ),
                            (_field) => ({
                              NoncurrentDays: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.NoncurrentDays,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              NewerNoncurrentVersions: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.NewerNoncurrentVersions,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                            }),
                          ),
                        ),
                        AbortIncompleteMultipartUpload:
                          Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                item.AbortIncompleteMultipartUpload,
                              ),
                              (_field) => ({
                                DaysAfterInitiation: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.DaysAfterInitiation,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                      })),
                    },
                  }),
              },
            ),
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
      lifecycle: "",
    },
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: PutBucketLifecycleConfigurationRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      PutBucketLifecycleConfigurationOutput.mapFields(
        Fx.Struct.pick(["TransitionDefaultMinimumObjectSize"]),
      ).pipe(
        Schema.encodeKeys({
          TransitionDefaultMinimumObjectSize:
            "x-amz-transition-default-minimum-object-size",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(PutBucketLifecycleConfigurationOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [],
} as const;

const putBucketLoggingOperation = {
  name: "PutBucketLogging",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketLoggingRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketLoggingRequest.mapFields(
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
    payload: PutBucketLoggingRequest.mapFields(
      Fx.Struct.pick(["BucketLoggingStatus"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              BucketLoggingStatus: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                LoggingEnabled: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.BucketLoggingStatus.LoggingEnabled,
                    ),
                    (_field) => ({
                      TargetBucket: _field.TargetBucket,
                      TargetGrants: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.TargetGrants),
                          (_field) => ({
                            Grant: Fx.Array.map(_field, (item) => ({
                              Grantee: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.Grantee),
                                  (_field) => ({
                                    "@_xmlns:xsi":
                                      "http://www.w3.org/2001/XMLSchema-instance",
                                    DisplayName: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.DisplayName,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    EmailAddress: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.EmailAddress,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    ID: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.ID),
                                        (_field) => _field,
                                      ),
                                    ),
                                    URI: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.URI),
                                        (_field) => _field,
                                      ),
                                    ),
                                    "@_xsi:type": _field.Type,
                                  }),
                                ),
                              ),
                              Permission: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.Permission),
                                  (_field) => _field,
                                ),
                              ),
                            })),
                          }),
                        ),
                      ),
                      TargetPrefix: _field.TargetPrefix,
                      TargetObjectKeyFormat: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            _field.TargetObjectKeyFormat,
                          ),
                          (_field) => ({
                            SimplePrefix: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.SimplePrefix),
                                (_field) => ({}),
                              ),
                            ),
                            PartitionedPrefix: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.PartitionedPrefix,
                                ),
                                (_field) => ({
                                  PartitionDateSource: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.PartitionDateSource,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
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
      logging: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketLoggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketMetricsConfigurationOperation = {
  name: "PutBucketMetricsConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: PutBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: PutBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["MetricsConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              MetricsConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Id: value.MetricsConfiguration.Id,
                Filter: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.MetricsConfiguration.Filter,
                    ),
                    (_field) =>
                      Fx.Match.value(_field).pipe(
                        Fx.Match.when({ Prefix: Fx.Match.any }, (variant) => ({
                          Prefix: variant.Prefix,
                        })),
                        Fx.Match.when({ Tag: Fx.Match.any }, (variant) => ({
                          Tag: {
                            Key: variant.Tag.Key,
                            Value: variant.Tag.Value,
                          },
                        })),
                        Fx.Match.when(
                          { AccessPointArn: Fx.Match.any },
                          (variant) => ({
                            AccessPointArn: variant.AccessPointArn,
                          }),
                        ),
                        Fx.Match.when({ And: Fx.Match.any }, (variant) => ({
                          And: {
                            Prefix: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(variant.And.Prefix),
                                (_field) => _field,
                              ),
                            ),
                            Tag: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(variant.And.Tags),
                                (_field) =>
                                  Fx.Array.map(_field, (item) => ({
                                    Key: item.Key,
                                    Value: item.Value,
                                  })),
                              ),
                            ),
                            AccessPointArn: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  variant.And.AccessPointArn,
                                ),
                                (_field) => _field,
                              ),
                            ),
                          },
                        })),
                        Fx.Match.exhaustive,
                      ),
                  ),
                ),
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
      metrics: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketMetricsConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketNotificationConfigurationOperation = {
  name: "PutBucketNotificationConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketNotificationConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: PutBucketNotificationConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner", "SkipDestinationValidation"]),
    ).pipe(
      Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        SkipDestinationValidation: "x-amz-skip-destination-validation",
      }),
    ),
    payload: PutBucketNotificationConfigurationRequest.mapFields(
      Fx.Struct.pick(["NotificationConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              NotificationConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                TopicConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.NotificationConfiguration.TopicConfigurations,
                    ),
                    (_field) =>
                      Fx.Array.map(_field, (item) => ({
                        Id: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Id),
                            (_field) => _field,
                          ),
                        ),
                        Topic: item.TopicArn,
                        Event: Fx.Array.map(item.Events, (item) => item),
                        Filter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Filter),
                            (_field) => ({
                              S3Key: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Key),
                                  (_field) => ({
                                    FilterRule: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.FilterRules,
                                        ),
                                        (_field) =>
                                          Fx.Array.map(_field, (item) => ({
                                            Name: Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  item.Name,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                            Value: Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  item.Value,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                          })),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      })),
                  ),
                ),
                QueueConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.NotificationConfiguration.QueueConfigurations,
                    ),
                    (_field) =>
                      Fx.Array.map(_field, (item) => ({
                        Id: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Id),
                            (_field) => _field,
                          ),
                        ),
                        Queue: item.QueueArn,
                        Event: Fx.Array.map(item.Events, (item) => item),
                        Filter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Filter),
                            (_field) => ({
                              S3Key: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Key),
                                  (_field) => ({
                                    FilterRule: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.FilterRules,
                                        ),
                                        (_field) =>
                                          Fx.Array.map(_field, (item) => ({
                                            Name: Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  item.Name,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                            Value: Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  item.Value,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                          })),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      })),
                  ),
                ),
                CloudFunctionConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.NotificationConfiguration
                        .LambdaFunctionConfigurations,
                    ),
                    (_field) =>
                      Fx.Array.map(_field, (item) => ({
                        Id: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Id),
                            (_field) => _field,
                          ),
                        ),
                        CloudFunction: item.LambdaFunctionArn,
                        Event: Fx.Array.map(item.Events, (item) => item),
                        Filter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Filter),
                            (_field) => ({
                              S3Key: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Key),
                                  (_field) => ({
                                    FilterRule: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.FilterRules,
                                        ),
                                        (_field) =>
                                          Fx.Array.map(_field, (item) => ({
                                            Name: Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  item.Name,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                            Value: Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  item.Value,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                          })),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      })),
                  ),
                ),
                EventBridgeConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.NotificationConfiguration.EventBridgeConfiguration,
                    ),
                    (_field) => ({}),
                  ),
                ),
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
      notification: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketNotificationConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketOwnershipControlsOperation = {
  name: "PutBucketOwnershipControls",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: PutBucketOwnershipControlsRequest.mapFields(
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
    payload: PutBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["OwnershipControls"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              OwnershipControls: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Rule: Fx.Array.map(value.OwnershipControls.Rules, (item) => ({
                  ObjectOwnership: item.ObjectOwnership,
                })),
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
      ownershipControls: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketOwnershipControlsRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketPolicyOperation = {
  name: "PutBucketPolicy",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketPolicyRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketPolicyRequest.mapFields(
      Fx.Struct.pick([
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
    payload: PutBucketPolicyRequest.mapFields(Fx.Struct.pick(["Policy"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) => value.Policy),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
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
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketReplicationOperation = {
  name: "PutBucketReplication",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketReplicationRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketReplicationRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "Token",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        Token: "x-amz-bucket-object-lock-token",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["ReplicationConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              ReplicationConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Role: value.ReplicationConfiguration.Role,
                Rule: Fx.Array.map(
                  value.ReplicationConfiguration.Rules,
                  (item) => ({
                    ID: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.ID),
                        (_field) => _field,
                      ),
                    ),
                    Priority: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.Priority),
                        (_field) => _field,
                      ),
                    ),
                    Prefix: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.Prefix),
                        (_field) => _field,
                      ),
                    ),
                    Filter: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.Filter),
                        (_field) => ({
                          Prefix: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Prefix),
                              (_field) => _field,
                            ),
                          ),
                          Tag: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Tag),
                              (_field) => ({
                                Key: _field.Key,
                                Value: _field.Value,
                              }),
                            ),
                          ),
                          And: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.And),
                              (_field) => ({
                                Prefix: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Prefix),
                                    (_field) => _field,
                                  ),
                                ),
                                Tag: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Tags),
                                    (_field) =>
                                      Fx.Array.map(_field, (item) => ({
                                        Key: item.Key,
                                        Value: item.Value,
                                      })),
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    Status: item.Status,
                    SourceSelectionCriteria: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.SourceSelectionCriteria),
                        (_field) => ({
                          SseKmsEncryptedObjects: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.SseKmsEncryptedObjects,
                              ),
                              (_field) => ({
                                Status: _field.Status,
                              }),
                            ),
                          ),
                          ReplicaModifications: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.ReplicaModifications,
                              ),
                              (_field) => ({
                                Status: _field.Status,
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    ExistingObjectReplication: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          item.ExistingObjectReplication,
                        ),
                        (_field) => ({
                          Status: _field.Status,
                        }),
                      ),
                    ),
                    Destination: {
                      Bucket: item.Destination.Bucket,
                      Account: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(item.Destination.Account),
                          (_field) => _field,
                        ),
                      ),
                      StorageClass: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            item.Destination.StorageClass,
                          ),
                          (_field) => _field,
                        ),
                      ),
                      AccessControlTranslation: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            item.Destination.AccessControlTranslation,
                          ),
                          (_field) => ({
                            Owner: _field.Owner,
                          }),
                        ),
                      ),
                      EncryptionConfiguration: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            item.Destination.EncryptionConfiguration,
                          ),
                          (_field) => ({
                            ReplicaKmsKeyID: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.ReplicaKmsKeyID,
                                ),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                      ReplicationTime: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            item.Destination.ReplicationTime,
                          ),
                          (_field) => ({
                            Status: _field.Status,
                            Time: {
                              Minutes: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.Time.Minutes,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                            },
                          }),
                        ),
                      ),
                      Metrics: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(item.Destination.Metrics),
                          (_field) => ({
                            Status: _field.Status,
                            EventThreshold: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.EventThreshold,
                                ),
                                (_field) => ({
                                  Minutes: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(_field.Minutes),
                                      (_field) => _field,
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                      ),
                    },
                    DeleteMarkerReplication: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.DeleteMarkerReplication),
                        (_field) => ({
                          Status: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Status),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
      replication: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketReplicationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketRequestPaymentOperation = {
  name: "PutBucketRequestPayment",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketRequestPaymentRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: PutBucketRequestPaymentRequest.mapFields(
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
    payload: PutBucketRequestPaymentRequest.mapFields(
      Fx.Struct.pick(["RequestPaymentConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              RequestPaymentConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Payer: value.RequestPaymentConfiguration.Payer,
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
      requestPayment: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketRequestPaymentRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketTaggingOperation = {
  name: "PutBucketTagging",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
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

const putBucketVersioningOperation = {
  name: "PutBucketVersioning",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketVersioningRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketVersioningRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "MFA",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        MFA: "x-amz-mfa",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["VersioningConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              VersioningConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                MfaDelete: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.VersioningConfiguration.MFADelete,
                    ),
                    (_field) => _field,
                  ),
                ),
                Status: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.VersioningConfiguration.Status,
                    ),
                    (_field) => _field,
                  ),
                ),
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
      versioning: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketVersioningRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketWebsiteOperation = {
  name: "PutBucketWebsite",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutBucketWebsiteRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketWebsiteRequest.mapFields(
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
    payload: PutBucketWebsiteRequest.mapFields(
      Fx.Struct.pick(["WebsiteConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              WebsiteConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                ErrorDocument: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.WebsiteConfiguration.ErrorDocument,
                    ),
                    (_field) => ({
                      Key: _field.Key,
                    }),
                  ),
                ),
                IndexDocument: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.WebsiteConfiguration.IndexDocument,
                    ),
                    (_field) => ({
                      Suffix: _field.Suffix,
                    }),
                  ),
                ),
                RedirectAllRequestsTo: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.WebsiteConfiguration.RedirectAllRequestsTo,
                    ),
                    (_field) => ({
                      HostName: _field.HostName,
                      Protocol: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.Protocol),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
                RoutingRules: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.WebsiteConfiguration.RoutingRules,
                    ),
                    (_field) => ({
                      RoutingRule: Fx.Array.map(_field, (item) => ({
                        Condition: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Condition),
                            (_field) => ({
                              HttpErrorCodeReturnedEquals:
                                Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.HttpErrorCodeReturnedEquals,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              KeyPrefixEquals: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.KeyPrefixEquals,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                            }),
                          ),
                        ),
                        Redirect: {
                          HostName: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(item.Redirect.HostName),
                              (_field) => _field,
                            ),
                          ),
                          HttpRedirectCode: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                item.Redirect.HttpRedirectCode,
                              ),
                              (_field) => _field,
                            ),
                          ),
                          Protocol: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(item.Redirect.Protocol),
                              (_field) => _field,
                            ),
                          ),
                          ReplaceKeyPrefixWith: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                item.Redirect.ReplaceKeyPrefixWith,
                              ),
                              (_field) => _field,
                            ),
                          ),
                          ReplaceKeyWith: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                item.Redirect.ReplaceKeyWith,
                              ),
                              (_field) => _field,
                            ),
                          ),
                        },
                      })),
                    }),
                  ),
                ),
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
      website: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutBucketWebsiteRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putObjectAclOperation = {
  name: "PutObjectAcl",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutObjectAclRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
    query: PutObjectAclRequest.mapFields(Fx.Struct.pick(["VersionId"])).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: PutObjectAclRequest.mapFields(
      Fx.Struct.pick([
        "GrantReadACP",
        "ChecksumAlgorithm",
        "GrantRead",
        "ACL",
        "GrantWrite",
        "ContentMD5",
        "GrantFullControl",
        "RequestPayer",
        "GrantWriteACP",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        GrantReadACP: "x-amz-grant-read-acp",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        GrantRead: "x-amz-grant-read",
        ACL: "x-amz-acl",
        GrantWrite: "x-amz-grant-write",
        ContentMD5: "Content-MD5",
        GrantFullControl: "x-amz-grant-full-control",
        RequestPayer: "x-amz-request-payer",
        GrantWriteACP: "x-amz-grant-write-acp",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutObjectAclRequest.mapFields(
      Fx.Struct.pick(["AccessControlPolicy"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(
              Fx.Option.fromUndefinedOr(value.AccessControlPolicy),
              {
                onNone: () => "",
                onSome: (payload) =>
                  xmlRequestWriter.build({
                    AccessControlPolicy: {
                      "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                      AccessControlList: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.Grants),
                          (_field) => ({
                            Grant: Fx.Array.map(_field, (item) => ({
                              Grantee: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.Grantee),
                                  (_field) => ({
                                    "@_xmlns:xsi":
                                      "http://www.w3.org/2001/XMLSchema-instance",
                                    DisplayName: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.DisplayName,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    EmailAddress: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.EmailAddress,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    ID: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.ID),
                                        (_field) => _field,
                                      ),
                                    ),
                                    URI: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.URI),
                                        (_field) => _field,
                                      ),
                                    ),
                                    "@_xsi:type": _field.Type,
                                  }),
                                ),
                              ),
                              Permission: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.Permission),
                                  (_field) => _field,
                                ),
                              ),
                            })),
                          }),
                        ),
                      ),
                      Owner: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.Owner),
                          (_field) => ({
                            DisplayName: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.DisplayName),
                                (_field) => _field,
                              ),
                            ),
                            ID: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.ID),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                    },
                  }),
              },
            ),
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
      acl: "",
    },
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: PutObjectAclRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      PutObjectAclOutput.mapFields(Fx.Struct.pick(["RequestCharged"])).pipe(
        Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(PutObjectAclOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [s3Errors.NoSuchKey],
} as const;

const putObjectAnnotationOperation = {
  name: "PutObjectAnnotation",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: PutObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["VersionId", "AnnotationName"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
        AnnotationName: "annotationName",
      }),
    ),
    headers: PutObjectAnnotationRequest.mapFields(
      Fx.Struct.pick([
        "ChecksumAlgorithm",
        "ChecksumSHA1",
        "ChecksumSHA512",
        "ChecksumXXHASH3",
        "ChecksumSHA256",
        "ObjectIfMatch",
        "ChecksumXXHASH128",
        "ContentMD5",
        "ChecksumCRC64NVME",
        "ChecksumCRC32C",
        "ChecksumCRC32",
        "ChecksumMD5",
        "RequestPayer",
        "ExpectedBucketOwner",
        "ChecksumXXHASH64",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ChecksumSHA1: "x-amz-checksum-sha1",
        ChecksumSHA512: "x-amz-checksum-sha512",
        ChecksumXXHASH3: "x-amz-checksum-xxhash3",
        ChecksumSHA256: "x-amz-checksum-sha256",
        ObjectIfMatch: "x-amz-object-if-match",
        ChecksumXXHASH128: "x-amz-checksum-xxhash128",
        ContentMD5: "Content-MD5",
        ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
        ChecksumCRC32C: "x-amz-checksum-crc32c",
        ChecksumCRC32: "x-amz-checksum-crc32",
        ChecksumMD5: "x-amz-checksum-md5",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        ChecksumXXHASH64: "x-amz-checksum-xxhash64",
      }),
    ),
    payload: PutObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["AnnotationPayload"]),
    )
      .mapFields(Fx.Struct.assign({ AnnotationPayload: Schema.Uint8Array }))
      .pipe(
        Schema.encodeTo(Schema.Uint8Array, {
          encode: Fx.SchemaGetter.transform(
            (value) => value.AnnotationPayload ?? new Uint8Array(),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asUint8Array({
          contentType: "application/octet-stream",
        }),
      ),
    streamPayload: {
      member: "AnnotationPayload",
      input: PutObjectAnnotationRequest.mapFields(
        Fx.Struct.pick(["AnnotationPayload"]),
      ),
      schema: HttpApiSchema.StreamUint8Array({
        contentType: "application/octet-stream",
      }),
    },
  },
  restXml: {
    query: {
      annotation: "",
    },
    successBody: "application/xml",
    status: 200,
    body: true,
  },
  input: PutObjectAnnotationRequest,
  output: PutObjectAnnotationOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            PutObjectAnnotationOutput: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    PutObjectAnnotationOutput.mapFields(
                      Fx.Struct.pick(["Key", "AnnotationName"]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              PutObjectAnnotationOutput.mapFields(
                Fx.Struct.pick(["Key", "AnnotationName"]),
              ),
            ]),
          }).pipe(
            Schema.decodeTo(
              PutObjectAnnotationOutput.mapFields(
                Fx.Struct.pick(["Key", "AnnotationName"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ PutObjectAnnotationOutput: content }) => content,
                encode: (content) => ({
                  PutObjectAnnotationOutput: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          "x-amz-checksum-sha1": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumSHA1,
          ),
          "x-amz-checksum-sha512": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumSHA512,
          ),
          "x-amz-checksum-xxhash3": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumXXHASH3,
          ),
          "x-amz-object-version-id": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ObjectVersionId,
          ),
          "x-amz-checksum-type": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumType,
          ),
          "x-amz-checksum-sha256": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumSHA256,
          ),
          "x-amz-request-charged": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.RequestCharged,
          ),
          "x-amz-checksum-xxhash128": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumXXHASH128,
          ),
          "x-amz-checksum-crc64nvme": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumCRC64NVME,
          ),
          etag: Schema.toCodecStringTree(PutObjectAnnotationOutput.fields.ETag),
          "x-amz-checksum-crc32c": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumCRC32C,
          ),
          "x-amz-checksum-crc32": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumCRC32,
          ),
          "x-amz-server-side-encryption": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ServerSideEncryption,
          ),
          "x-amz-checksum-md5": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumMD5,
          ),
          "x-amz-checksum-xxhash64": Schema.toCodecStringTree(
            PutObjectAnnotationOutput.fields.ChecksumXXHASH64,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-checksum-sha1": "ChecksumSHA1",
              "x-amz-checksum-sha512": "ChecksumSHA512",
              "x-amz-checksum-xxhash3": "ChecksumXXHASH3",
              "x-amz-object-version-id": "ObjectVersionId",
              "x-amz-checksum-type": "ChecksumType",
              "x-amz-checksum-sha256": "ChecksumSHA256",
              "x-amz-request-charged": "RequestCharged",
              "x-amz-checksum-xxhash128": "ChecksumXXHASH128",
              "x-amz-checksum-crc64nvme": "ChecksumCRC64NVME",
              etag: "ETag",
              "x-amz-checksum-crc32c": "ChecksumCRC32C",
              "x-amz-checksum-crc32": "ChecksumCRC32",
              "x-amz-server-side-encryption": "ServerSideEncryption",
              "x-amz-checksum-md5": "ChecksumMD5",
              "x-amz-checksum-xxhash64": "ChecksumXXHASH64",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["Key", "AnnotationName"]),
          headers: Fx.Struct.renameKeys(value, {
            ChecksumSHA1: "x-amz-checksum-sha1",
            ChecksumSHA512: "x-amz-checksum-sha512",
            ChecksumXXHASH3: "x-amz-checksum-xxhash3",
            ObjectVersionId: "x-amz-object-version-id",
            ChecksumType: "x-amz-checksum-type",
            ChecksumSHA256: "x-amz-checksum-sha256",
            RequestCharged: "x-amz-request-charged",
            ChecksumXXHASH128: "x-amz-checksum-xxhash128",
            ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
            ETag: "etag",
            ChecksumCRC32C: "x-amz-checksum-crc32c",
            ChecksumCRC32: "x-amz-checksum-crc32",
            ServerSideEncryption: "x-amz-server-side-encryption",
            ChecksumMD5: "x-amz-checksum-md5",
            ChecksumXXHASH64: "x-amz-checksum-xxhash64",
          }),
        }),
      },
    ),
  ),
  errors: [
    s3Errors.AnnotationLimitExceeded,
    s3Errors.AnnotationNameTooLong,
    s3Errors.InvalidAnnotationName,
    s3Errors.InvalidRequest,
    s3Errors.NoSuchBucket,
    s3Errors.NoSuchKey,
    s3Errors.UnsupportedMediaType,
  ],
} as const;

const putObjectLegalHoldOperation = {
  name: "PutObjectLegalHold",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: PutObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: PutObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutObjectLegalHoldRequest.mapFields(Fx.Struct.pick(["LegalHold"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(Fx.Option.fromUndefinedOr(value.LegalHold), {
              onNone: () => "",
              onSome: (payload) =>
                xmlRequestWriter.build({
                  LegalHold: {
                    "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                    Status: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.Status),
                        (_field) => _field,
                      ),
                    ),
                  },
                }),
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
      "legal-hold": "",
    },
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: PutObjectLegalHoldRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      PutObjectLegalHoldOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(PutObjectLegalHoldOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [],
} as const;

const putObjectLockConfigurationOperation = {
  name: "PutObjectLockConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutObjectLockConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: PutObjectLockConfigurationRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "Token",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        Token: "x-amz-bucket-object-lock-token",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutObjectLockConfigurationRequest.mapFields(
      Fx.Struct.pick(["ObjectLockConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(
              Fx.Option.fromUndefinedOr(value.ObjectLockConfiguration),
              {
                onNone: () => "",
                onSome: (payload) =>
                  xmlRequestWriter.build({
                    ObjectLockConfiguration: {
                      "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                      ObjectLockEnabled: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.ObjectLockEnabled),
                          (_field) => _field,
                        ),
                      ),
                      Rule: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.Rule),
                          (_field) => ({
                            DefaultRetention: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.DefaultRetention,
                                ),
                                (_field) => ({
                                  Mode: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(_field.Mode),
                                      (_field) => _field,
                                    ),
                                  ),
                                  Days: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(_field.Days),
                                      (_field) => _field,
                                    ),
                                  ),
                                  Years: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(_field.Years),
                                      (_field) => _field,
                                    ),
                                  ),
                                  DefaultEventHold: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.DefaultEventHold,
                                      ),
                                      (_field) => ({
                                        Days: Fx.Option.getOrUndefined(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _field.Days,
                                            ),
                                            (_field) => _field,
                                          ),
                                        ),
                                        Years: Fx.Option.getOrUndefined(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _field.Years,
                                            ),
                                            (_field) => _field,
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                      ),
                    },
                  }),
              },
            ),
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
      "object-lock": "",
    },
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: PutObjectLockConfigurationRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      PutObjectLockConfigurationOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(PutObjectLockConfigurationOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [],
} as const;

const putObjectRetentionOperation = {
  name: "PutObjectRetention",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: PutObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: PutObjectRetentionRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "BypassGovernanceRetention",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        BypassGovernanceRetention: "x-amz-bypass-governance-retention",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutObjectRetentionRequest.mapFields(Fx.Struct.pick(["Retention"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(Fx.Option.fromUndefinedOr(value.Retention), {
              onNone: () => "",
              onSome: (payload) =>
                xmlRequestWriter.build({
                  Retention: {
                    "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                    Mode: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.Mode),
                        (_field) => _field,
                      ),
                    ),
                    RetainUntilDate: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.RetainUntilDate),
                        (_field) => _field,
                      ),
                    ),
                    EventHold: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.EventHold),
                        (_field) => _field,
                      ),
                    ),
                    EventHoldDuration: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.EventHoldDuration),
                        (_field) => ({
                          Days: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Days),
                              (_field) => _field,
                            ),
                          ),
                          Years: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Years),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                  },
                }),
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
      retention: "",
    },
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: PutObjectRetentionRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      PutObjectRetentionOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(PutObjectRetentionOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [],
} as const;

const putObjectTaggingOperation = {
  name: "PutObjectTagging",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: PutObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: PutObjectTaggingRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: PutObjectTaggingRequest.mapFields(Fx.Struct.pick(["Tagging"]))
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
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: PutObjectTaggingRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      PutObjectTaggingOutput.mapFields(Fx.Struct.pick(["VersionId"])).pipe(
        Schema.encodeKeys({
          VersionId: "x-amz-version-id",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(PutObjectTaggingOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [],
} as const;

const putPublicAccessBlockOperation = {
  name: "PutPublicAccessBlock",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: PutPublicAccessBlockRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutPublicAccessBlockRequest.mapFields(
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
    payload: PutPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["PublicAccessBlockConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PublicAccessBlockConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                BlockPublicAcls: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.PublicAccessBlockConfiguration.BlockPublicAcls,
                    ),
                    (_field) => _field,
                  ),
                ),
                IgnorePublicAcls: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.PublicAccessBlockConfiguration.IgnorePublicAcls,
                    ),
                    (_field) => _field,
                  ),
                ),
                BlockPublicPolicy: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.PublicAccessBlockConfiguration.BlockPublicPolicy,
                    ),
                    (_field) => _field,
                  ),
                ),
                RestrictPublicBuckets: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.PublicAccessBlockConfiguration
                        .RestrictPublicBuckets,
                    ),
                    (_field) => _field,
                  ),
                ),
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
      publicAccessBlock: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: PutPublicAccessBlockRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const renameObjectOperation = {
  name: "RenameObject",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: ["ClientToken"],
  pagination: {},
  requestFields: {
    params: RenameObjectRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
    headers: RenameObjectRequest.mapFields(
      Fx.Struct.pick([
        "RenameSource",
        "SourceIfNoneMatch",
        "DestinationIfMatch",
        "SourceIfMatch",
        "SourceIfUnmodifiedSince",
        "DestinationIfUnmodifiedSince",
        "DestinationIfModifiedSince",
        "ClientToken",
        "DestinationIfNoneMatch",
        "SourceIfModifiedSince",
      ]),
    ).pipe(
      Schema.encodeKeys({
        RenameSource: "x-amz-rename-source",
        SourceIfNoneMatch: "x-amz-rename-source-if-none-match",
        DestinationIfMatch: "If-Match",
        SourceIfMatch: "x-amz-rename-source-if-match",
        SourceIfUnmodifiedSince: "x-amz-rename-source-if-unmodified-since",
        DestinationIfUnmodifiedSince: "If-Unmodified-Since",
        DestinationIfModifiedSince: "If-Modified-Since",
        ClientToken: "x-amz-client-token",
        DestinationIfNoneMatch: "If-None-Match",
        SourceIfModifiedSince: "x-amz-rename-source-if-modified-since",
      }),
    ),
  },
  restXml: {
    query: {
      renameObject: "",
    },
    successBody: "empty",
    status: 200,
    body: false,
  },
  input: RenameObjectRequest,
  output: HttpApiSchema.Empty(200),
  errors: [s3Errors.IdempotencyParameterMismatch],
} as const;

const restoreObjectOperation = {
  name: "RestoreObject",
  greedyLabelIndex: 1,
  method: "POST",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: RestoreObjectRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
    query: RestoreObjectRequest.mapFields(Fx.Struct.pick(["VersionId"])).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: RestoreObjectRequest.mapFields(
      Fx.Struct.pick([
        "ChecksumAlgorithm",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: RestoreObjectRequest.mapFields(Fx.Struct.pick(["RestoreRequest"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(Fx.Option.fromUndefinedOr(value.RestoreRequest), {
              onNone: () => "",
              onSome: (payload) =>
                xmlRequestWriter.build({
                  RestoreRequest: {
                    "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                    Days: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.Days),
                        (_field) => _field,
                      ),
                    ),
                    GlacierJobParameters: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.GlacierJobParameters),
                        (_field) => ({
                          Tier: _field.Tier,
                        }),
                      ),
                    ),
                    Type: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.Type),
                        (_field) => _field,
                      ),
                    ),
                    Tier: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.Tier),
                        (_field) => _field,
                      ),
                    ),
                    Description: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.Description),
                        (_field) => _field,
                      ),
                    ),
                    SelectParameters: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.SelectParameters),
                        (_field) => ({
                          InputSerialization: {
                            CSV: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.InputSerialization.CSV,
                                ),
                                (_field) => ({
                                  FileHeaderInfo: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.FileHeaderInfo,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                  Comments: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.Comments,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                  QuoteEscapeCharacter:
                                    Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.QuoteEscapeCharacter,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                  RecordDelimiter: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.RecordDelimiter,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                  FieldDelimiter: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.FieldDelimiter,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                  QuoteCharacter: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.QuoteCharacter,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                  AllowQuotedRecordDelimiter:
                                    Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.AllowQuotedRecordDelimiter,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                }),
                              ),
                            ),
                            CompressionType: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.InputSerialization.CompressionType,
                                ),
                                (_field) => _field,
                              ),
                            ),
                            JSON: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.InputSerialization.JSON,
                                ),
                                (_field) => ({
                                  Type: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(_field.Type),
                                      (_field) => _field,
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            Parquet: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.InputSerialization.Parquet,
                                ),
                                (_field) => ({}),
                              ),
                            ),
                          },
                          ExpressionType: _field.ExpressionType,
                          Expression: _field.Expression,
                          OutputSerialization: {
                            CSV: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.OutputSerialization.CSV,
                                ),
                                (_field) => ({
                                  QuoteFields: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.QuoteFields,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                  QuoteEscapeCharacter:
                                    Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.QuoteEscapeCharacter,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                  RecordDelimiter: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.RecordDelimiter,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                  FieldDelimiter: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.FieldDelimiter,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                  QuoteCharacter: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.QuoteCharacter,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            JSON: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.OutputSerialization.JSON,
                                ),
                                (_field) => ({
                                  RecordDelimiter: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(
                                        _field.RecordDelimiter,
                                      ),
                                      (_field) => _field,
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          },
                        }),
                      ),
                    ),
                    OutputLocation: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(payload.OutputLocation),
                        (_field) => ({
                          S3: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.S3),
                              (_field) => ({
                                BucketName: _field.BucketName,
                                Prefix: _field.Prefix,
                                Encryption: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.Encryption,
                                    ),
                                    (_field) => ({
                                      EncryptionType: _field.EncryptionType,
                                      KMSKeyId: Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.KMSKeyId,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                      KMSContext: Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.KMSContext,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                CannedACL: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.CannedACL),
                                    (_field) => _field,
                                  ),
                                ),
                                AccessControlList: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.AccessControlList,
                                    ),
                                    (_field) => ({
                                      Grant: Fx.Array.map(_field, (item) => ({
                                        Grantee: Fx.Option.getOrUndefined(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              item.Grantee,
                                            ),
                                            (_field) => ({
                                              "@_xmlns:xsi":
                                                "http://www.w3.org/2001/XMLSchema-instance",
                                              DisplayName:
                                                Fx.Option.getOrUndefined(
                                                  Fx.Option.map(
                                                    Fx.Option.fromUndefinedOr(
                                                      _field.DisplayName,
                                                    ),
                                                    (_field) => _field,
                                                  ),
                                                ),
                                              EmailAddress:
                                                Fx.Option.getOrUndefined(
                                                  Fx.Option.map(
                                                    Fx.Option.fromUndefinedOr(
                                                      _field.EmailAddress,
                                                    ),
                                                    (_field) => _field,
                                                  ),
                                                ),
                                              ID: Fx.Option.getOrUndefined(
                                                Fx.Option.map(
                                                  Fx.Option.fromUndefinedOr(
                                                    _field.ID,
                                                  ),
                                                  (_field) => _field,
                                                ),
                                              ),
                                              URI: Fx.Option.getOrUndefined(
                                                Fx.Option.map(
                                                  Fx.Option.fromUndefinedOr(
                                                    _field.URI,
                                                  ),
                                                  (_field) => _field,
                                                ),
                                              ),
                                              "@_xsi:type": _field.Type,
                                            }),
                                          ),
                                        ),
                                        Permission: Fx.Option.getOrUndefined(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              item.Permission,
                                            ),
                                            (_field) => _field,
                                          ),
                                        ),
                                      })),
                                    }),
                                  ),
                                ),
                                Tagging: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Tagging),
                                    (_field) => ({
                                      TagSet: {
                                        Tag: Fx.Array.map(
                                          _field.TagSet,
                                          (item) => ({
                                            Key: item.Key,
                                            Value: item.Value,
                                          }),
                                        ),
                                      },
                                    }),
                                  ),
                                ),
                                UserMetadata: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.UserMetadata,
                                    ),
                                    (_field) => ({
                                      MetadataEntry: Fx.Array.map(
                                        _field,
                                        (item) => ({
                                          Name: Fx.Option.getOrUndefined(
                                            Fx.Option.map(
                                              Fx.Option.fromUndefinedOr(
                                                item.Name,
                                              ),
                                              (_field) => _field,
                                            ),
                                          ),
                                          Value: Fx.Option.getOrUndefined(
                                            Fx.Option.map(
                                              Fx.Option.fromUndefinedOr(
                                                item.Value,
                                              ),
                                              (_field) => _field,
                                            ),
                                          ),
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                                StorageClass: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.StorageClass,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  },
                }),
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
      restore: "",
    },
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: RestoreObjectRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      RestoreObjectOutput.mapFields(
        Fx.Struct.pick(["RequestCharged", "RestoreOutputPath"]),
      ).pipe(
        Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
          RestoreOutputPath: "x-amz-restore-output-path",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(RestoreObjectOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [s3Errors.ObjectAlreadyInActiveTierError],
} as const;

const selectObjectContentOperation = {
  name: "SelectObjectContent",
  greedyLabelIndex: 1,
  method: "POST",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: SelectObjectContentRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    headers: SelectObjectContentRequest.mapFields(
      Fx.Struct.pick([
        "SSECustomerAlgorithm",
        "SSECustomerKey",
        "SSECustomerKeyMD5",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        SSECustomerAlgorithm: "x-amz-server-side-encryption-customer-algorithm",
        SSECustomerKey: "x-amz-server-side-encryption-customer-key",
        SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: SelectObjectContentRequest.mapFields(
      Fx.Struct.pick([
        "RequestProgress",
        "Expression",
        "ScanRange",
        "InputSerialization",
        "ExpressionType",
        "OutputSerialization",
      ]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              SelectObjectContentRequest: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                Expression: value.Expression,
                ExpressionType: value.ExpressionType,
                RequestProgress: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.RequestProgress),
                    (_field) => ({
                      Enabled: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.Enabled),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
                InputSerialization: {
                  CSV: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.InputSerialization.CSV),
                      (_field) => ({
                        FileHeaderInfo: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.FileHeaderInfo),
                            (_field) => _field,
                          ),
                        ),
                        Comments: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.Comments),
                            (_field) => _field,
                          ),
                        ),
                        QuoteEscapeCharacter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.QuoteEscapeCharacter,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        RecordDelimiter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.RecordDelimiter),
                            (_field) => _field,
                          ),
                        ),
                        FieldDelimiter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.FieldDelimiter),
                            (_field) => _field,
                          ),
                        ),
                        QuoteCharacter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.QuoteCharacter),
                            (_field) => _field,
                          ),
                        ),
                        AllowQuotedRecordDelimiter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.AllowQuotedRecordDelimiter,
                            ),
                            (_field) => _field,
                          ),
                        ),
                      }),
                    ),
                  ),
                  CompressionType: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.InputSerialization.CompressionType,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  JSON: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.InputSerialization.JSON),
                      (_field) => ({
                        Type: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.Type),
                            (_field) => _field,
                          ),
                        ),
                      }),
                    ),
                  ),
                  Parquet: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.InputSerialization.Parquet,
                      ),
                      (_field) => ({}),
                    ),
                  ),
                },
                OutputSerialization: {
                  CSV: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.OutputSerialization.CSV),
                      (_field) => ({
                        QuoteFields: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.QuoteFields),
                            (_field) => _field,
                          ),
                        ),
                        QuoteEscapeCharacter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.QuoteEscapeCharacter,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        RecordDelimiter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.RecordDelimiter),
                            (_field) => _field,
                          ),
                        ),
                        FieldDelimiter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.FieldDelimiter),
                            (_field) => _field,
                          ),
                        ),
                        QuoteCharacter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.QuoteCharacter),
                            (_field) => _field,
                          ),
                        ),
                      }),
                    ),
                  ),
                  JSON: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.OutputSerialization.JSON),
                      (_field) => ({
                        RecordDelimiter: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.RecordDelimiter),
                            (_field) => _field,
                          ),
                        ),
                      }),
                    ),
                  ),
                },
                ScanRange: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.ScanRange),
                    (_field) => ({
                      Start: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.Start),
                          (_field) => _field,
                        ),
                      ),
                      End: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.End),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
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
      select: "",
      "select-type": "2",
    },
    successBody: "stream",
    status: 200,
    body: true,
  },
  input: SelectObjectContentRequest,
  output: HttpApiSchema.StreamUint8Array({
    contentType: "application/vnd.amazon.eventstream",
  }),
  errors: [],
} as const;

const updateBucketMetadataAnnotationTableConfigurationOperation = {
  name: "UpdateBucketMetadataAnnotationTableConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UpdateBucketMetadataAnnotationTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: UpdateBucketMetadataAnnotationTableConfigurationRequest.mapFields(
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
    payload: UpdateBucketMetadataAnnotationTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["AnnotationTableConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              AnnotationTableConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                ConfigurationState:
                  value.AnnotationTableConfiguration.ConfigurationState,
                EncryptionConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.AnnotationTableConfiguration
                        .EncryptionConfiguration,
                    ),
                    (_field) => ({
                      SseAlgorithm: _field.SseAlgorithm,
                      KmsKeyArn: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.KmsKeyArn),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
                Role: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.AnnotationTableConfiguration.Role,
                    ),
                    (_field) => _field,
                  ),
                ),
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
      metadataAnnotationTable: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: UpdateBucketMetadataAnnotationTableConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const updateBucketMetadataInventoryTableConfigurationOperation = {
  name: "UpdateBucketMetadataInventoryTableConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UpdateBucketMetadataInventoryTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: UpdateBucketMetadataInventoryTableConfigurationRequest.mapFields(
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
    payload: UpdateBucketMetadataInventoryTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["InventoryTableConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              InventoryTableConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                ConfigurationState:
                  value.InventoryTableConfiguration.ConfigurationState,
                EncryptionConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.InventoryTableConfiguration.EncryptionConfiguration,
                    ),
                    (_field) => ({
                      SseAlgorithm: _field.SseAlgorithm,
                      KmsKeyArn: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.KmsKeyArn),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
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
      metadataInventoryTable: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: UpdateBucketMetadataInventoryTableConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const updateBucketMetadataJournalTableConfigurationOperation = {
  name: "UpdateBucketMetadataJournalTableConfiguration",
  method: "PUT",
  path: "/:Bucket",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UpdateBucketMetadataJournalTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: UpdateBucketMetadataJournalTableConfigurationRequest.mapFields(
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
    payload: UpdateBucketMetadataJournalTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["JournalTableConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              JournalTableConfiguration: {
                "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                RecordExpiration: {
                  Expiration:
                    value.JournalTableConfiguration.RecordExpiration.Expiration,
                  Days: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.JournalTableConfiguration.RecordExpiration.Days,
                      ),
                      (_field) => _field,
                    ),
                  ),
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
      metadataJournalTable: "",
    },
    successBody: "empty",
    status: 200,
    body: true,
  },
  input: UpdateBucketMetadataJournalTableConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const updateObjectEncryptionOperation = {
  name: "UpdateObjectEncryption",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  headers: {},
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UpdateObjectEncryptionRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: UpdateObjectEncryptionRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: UpdateObjectEncryptionRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: UpdateObjectEncryptionRequest.mapFields(
      Fx.Struct.pick(["ObjectEncryption"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              ObjectEncryption: Fx.Match.value(value.ObjectEncryption).pipe(
                Fx.Match.when({ SSEKMS: Fx.Match.any }, (variant) => ({
                  "@_xmlns": "http://s3.amazonaws.com/doc/2006-03-01/",
                  "SSE-KMS": {
                    KMSKeyArn: variant.SSEKMS.KMSKeyArn,
                    BucketKeyEnabled: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          variant.SSEKMS.BucketKeyEnabled,
                        ),
                        (_field) => _field,
                      ),
                    ),
                  },
                })),
                Fx.Match.exhaustive,
              ),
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
      encryption: "",
    },
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: UpdateObjectEncryptionRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      UpdateObjectEncryptionResponse.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(UpdateObjectEncryptionResponse),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [s3Errors.AccessDenied, s3Errors.InvalidRequest, s3Errors.NoSuchKey],
} as const;

const uploadPartOperation = {
  name: "UploadPart",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UploadPartRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
    query: UploadPartRequest.mapFields(
      Fx.Struct.pick(["PartNumber", "UploadId"]),
    ).pipe(
      Schema.encodeKeys({
        PartNumber: "partNumber",
        UploadId: "uploadId",
      }),
    ),
    headers: UploadPartRequest.mapFields(
      Fx.Struct.pick([
        "ChecksumAlgorithm",
        "ChecksumSHA1",
        "ChecksumSHA512",
        "ChecksumXXHASH3",
        "ChecksumSHA256",
        "SSECustomerAlgorithm",
        "SSECustomerKey",
        "ContentMD5",
        "ChecksumXXHASH128",
        "ChecksumCRC64NVME",
        "ChecksumCRC32C",
        "ChecksumCRC32",
        "SSECustomerKeyMD5",
        "ContentLength",
        "ChecksumMD5",
        "RequestPayer",
        "ExpectedBucketOwner",
        "ChecksumXXHASH64",
      ]),
    ).pipe(
      Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ChecksumSHA1: "x-amz-checksum-sha1",
        ChecksumSHA512: "x-amz-checksum-sha512",
        ChecksumXXHASH3: "x-amz-checksum-xxhash3",
        ChecksumSHA256: "x-amz-checksum-sha256",
        SSECustomerAlgorithm: "x-amz-server-side-encryption-customer-algorithm",
        SSECustomerKey: "x-amz-server-side-encryption-customer-key",
        ContentMD5: "Content-MD5",
        ChecksumXXHASH128: "x-amz-checksum-xxhash128",
        ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
        ChecksumCRC32C: "x-amz-checksum-crc32c",
        ChecksumCRC32: "x-amz-checksum-crc32",
        SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
        ContentLength: "Content-Length",
        ChecksumMD5: "x-amz-checksum-md5",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        ChecksumXXHASH64: "x-amz-checksum-xxhash64",
      }),
    ),
    payload: UploadPartRequest.mapFields(Fx.Struct.pick(["Body"]))
      .mapFields(
        Fx.Struct.assign({ Body: Schema.optionalKey(Schema.Uint8Array) }),
      )
      .pipe(
        Schema.encodeTo(Schema.Uint8Array, {
          encode: Fx.SchemaGetter.transform(
            (value) => value.Body ?? new Uint8Array(),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asUint8Array({
          contentType: "application/octet-stream",
        }),
      ),
    streamPayload: {
      member: "Body",
      input: UploadPartRequest.mapFields(Fx.Struct.pick(["Body"])),
      schema: HttpApiSchema.StreamUint8Array({
        contentType: "application/octet-stream",
      }),
    },
  },
  restXml: {
    query: {
      "x-id": "UploadPart",
    },
    successBody: "headers",
    status: 200,
    body: true,
  },
  input: UploadPartRequest,
  output: Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Schema.toCodecStringTree(
      UploadPartOutput.mapFields(
        Fx.Struct.pick([
          "ChecksumSHA1",
          "ChecksumSHA512",
          "ChecksumXXHASH3",
          "ChecksumSHA256",
          "SSECustomerAlgorithm",
          "BucketKeyEnabled",
          "RequestCharged",
          "ChecksumXXHASH128",
          "ChecksumCRC64NVME",
          "ETag",
          "ChecksumCRC32C",
          "ChecksumCRC32",
          "ServerSideEncryption",
          "SSECustomerKeyMD5",
          "ChecksumMD5",
          "SSEKMSKeyId",
          "ChecksumXXHASH64",
        ]),
      ).pipe(
        Schema.encodeKeys({
          ChecksumSHA1: "x-amz-checksum-sha1",
          ChecksumSHA512: "x-amz-checksum-sha512",
          ChecksumXXHASH3: "x-amz-checksum-xxhash3",
          ChecksumSHA256: "x-amz-checksum-sha256",
          SSECustomerAlgorithm:
            "x-amz-server-side-encryption-customer-algorithm",
          BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
          RequestCharged: "x-amz-request-charged",
          ChecksumXXHASH128: "x-amz-checksum-xxhash128",
          ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
          ETag: "etag",
          ChecksumCRC32C: "x-amz-checksum-crc32c",
          ChecksumCRC32: "x-amz-checksum-crc32",
          ServerSideEncryption: "x-amz-server-side-encryption",
          SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-md5",
          ChecksumMD5: "x-amz-checksum-md5",
          SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
          ChecksumXXHASH64: "x-amz-checksum-xxhash64",
        }),
      ),
    ),
  }).pipe(
    Schema.decodeTo(
      Schema.toType(UploadPartOutput),
      Fx.SchemaTransformation.transform({
        decode: (response) => response.headers,
        encode: (headers) => ({ body: undefined, headers }),
      }),
    ),
  ),
  errors: [],
} as const;

const uploadPartCopyOperation = {
  name: "UploadPartCopy",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UploadPartCopyRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
    query: UploadPartCopyRequest.mapFields(
      Fx.Struct.pick(["PartNumber", "UploadId"]),
    ).pipe(
      Schema.encodeKeys({
        PartNumber: "partNumber",
        UploadId: "uploadId",
      }),
    ),
    headers: UploadPartCopyRequest.mapFields(
      Fx.Struct.pick([
        "CopySourceIfModifiedSince",
        "CopySourceSSECustomerAlgorithm",
        "CopySourceSSECustomerKey",
        "CopySourceIfMatch",
        "CopySourceIfUnmodifiedSince",
        "ExpectedSourceBucketOwner",
        "SSECustomerAlgorithm",
        "CopySourceRange",
        "SSECustomerKey",
        "CopySourceSSECustomerKeyMD5",
        "CopySourceIfNoneMatch",
        "SSECustomerKeyMD5",
        "RequestPayer",
        "ExpectedBucketOwner",
        "CopySource",
      ]),
    ).pipe(
      Schema.encodeKeys({
        CopySourceIfModifiedSince: "x-amz-copy-source-if-modified-since",
        CopySourceSSECustomerAlgorithm:
          "x-amz-copy-source-server-side-encryption-customer-algorithm",
        CopySourceSSECustomerKey:
          "x-amz-copy-source-server-side-encryption-customer-key",
        CopySourceIfMatch: "x-amz-copy-source-if-match",
        CopySourceIfUnmodifiedSince: "x-amz-copy-source-if-unmodified-since",
        ExpectedSourceBucketOwner: "x-amz-source-expected-bucket-owner",
        SSECustomerAlgorithm: "x-amz-server-side-encryption-customer-algorithm",
        CopySourceRange: "x-amz-copy-source-range",
        SSECustomerKey: "x-amz-server-side-encryption-customer-key",
        CopySourceSSECustomerKeyMD5:
          "x-amz-copy-source-server-side-encryption-customer-key-MD5",
        CopySourceIfNoneMatch: "x-amz-copy-source-if-none-match",
        SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        CopySource: "x-amz-copy-source",
      }),
    ),
  },
  restXml: {
    query: {
      "x-id": "UploadPartCopy",
    },
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: UploadPartCopyRequest,
  output: UploadPartCopyOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          UploadPartCopyOutput.mapFields(
            Fx.Struct.pick(["CopyPartResult"]),
          ).mapFields(
            Fx.Struct.evolve({
              CopyPartResult: (field) =>
                Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.schema),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.schema,
                  ]),
                ),
            }),
          ),
        ),
        headers: {
          "x-amz-server-side-encryption-customer-algorithm":
            Schema.toCodecStringTree(
              UploadPartCopyOutput.fields.SSECustomerAlgorithm,
            ),
          "x-amz-server-side-encryption-bucket-key-enabled":
            Schema.toCodecStringTree(
              UploadPartCopyOutput.fields.BucketKeyEnabled,
            ),
          "x-amz-request-charged": Schema.toCodecStringTree(
            UploadPartCopyOutput.fields.RequestCharged,
          ),
          "x-amz-copy-source-version-id": Schema.toCodecStringTree(
            UploadPartCopyOutput.fields.CopySourceVersionId,
          ),
          "x-amz-server-side-encryption": Schema.toCodecStringTree(
            UploadPartCopyOutput.fields.ServerSideEncryption,
          ),
          "x-amz-server-side-encryption-customer-key-md5":
            Schema.toCodecStringTree(
              UploadPartCopyOutput.fields.SSECustomerKeyMD5,
            ),
          "x-amz-server-side-encryption-aws-kms-key-id":
            Schema.toCodecStringTree(UploadPartCopyOutput.fields.SSEKMSKeyId),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-server-side-encryption-customer-algorithm":
                "SSECustomerAlgorithm",
              "x-amz-server-side-encryption-bucket-key-enabled":
                "BucketKeyEnabled",
              "x-amz-request-charged": "RequestCharged",
              "x-amz-copy-source-version-id": "CopySourceVersionId",
              "x-amz-server-side-encryption": "ServerSideEncryption",
              "x-amz-server-side-encryption-customer-key-md5":
                "SSECustomerKeyMD5",
              "x-amz-server-side-encryption-aws-kms-key-id": "SSEKMSKeyId",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["CopyPartResult"]),
          headers: Fx.Struct.renameKeys(value, {
            SSECustomerAlgorithm:
              "x-amz-server-side-encryption-customer-algorithm",
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            RequestCharged: "x-amz-request-charged",
            CopySourceVersionId: "x-amz-copy-source-version-id",
            ServerSideEncryption: "x-amz-server-side-encryption",
            SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-md5",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
          }),
        }),
      },
    ),
  ),
  errors: [],
} as const;

/** The makeS3Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3Service);
  const bindStreamingOperation = aws.bindStreamingOperation(s3Service);
  const bindEventStreamOperation = aws.bindEventStreamOperation(s3Service);
  const bindOperationPages = aws.bindOperationPages(s3Service);
  const copyObjectOperation = {
    name: "CopyObject",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    headers: {},
    idempotencyTokens: [],
    pagination: {},
    requestFields: {
      params: CopyObjectRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
      headers: aws.prefixHeaders(
        CopyObjectRequest.mapFields(
          Fx.Struct.pick([
            "GrantReadACP",
            "ObjectLockLegalHoldStatus",
            "ContentType",
            "CopySourceSSECustomerAlgorithm",
            "ObjectLockEventHoldDurationYears",
            "ChecksumAlgorithm",
            "CopySourceIfMatch",
            "GrantRead",
            "ContentLanguage",
            "ContentEncoding",
            "TaggingDirective",
            "CopySourceIfUnmodifiedSince",
            "BucketKeyEnabled",
            "GrantFullControl",
            "SSEKMSEncryptionContext",
            "IfNoneMatch",
            "ServerSideEncryption",
            "CopySourceIfNoneMatch",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "MetadataDirective",
            "CopySourceIfModifiedSince",
            "StorageClass",
            "CopySourceSSECustomerKey",
            "IfMatch",
            "ACL",
            "AnnotationDirective",
            "ObjectLockEventHold",
            "ExpectedSourceBucketOwner",
            "SSECustomerAlgorithm",
            "SSECustomerKey",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "CopySourceSSECustomerKeyMD5",
            "Tagging",
            "SSECustomerKeyMD5",
            "CacheControl",
            "Expires",
            "RequestPayer",
            "ObjectLockRetainUntilDate",
            "GrantWriteACP",
            "ExpectedBucketOwner",
            "CopySource",
            "WebsiteRedirectLocation",
          ]),
        ).pipe(
          Schema.encodeKeys({
            GrantReadACP: "x-amz-grant-read-acp",
            ObjectLockLegalHoldStatus: "x-amz-object-lock-legal-hold",
            ContentType: "Content-Type",
            CopySourceSSECustomerAlgorithm:
              "x-amz-copy-source-server-side-encryption-customer-algorithm",
            ObjectLockEventHoldDurationYears:
              "x-amz-object-lock-event-hold-duration-years",
            ChecksumAlgorithm: "x-amz-checksum-algorithm",
            CopySourceIfMatch: "x-amz-copy-source-if-match",
            GrantRead: "x-amz-grant-read",
            ContentLanguage: "Content-Language",
            ContentEncoding: "Content-Encoding",
            TaggingDirective: "x-amz-tagging-directive",
            CopySourceIfUnmodifiedSince:
              "x-amz-copy-source-if-unmodified-since",
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            GrantFullControl: "x-amz-grant-full-control",
            SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
            IfNoneMatch: "If-None-Match",
            ServerSideEncryption: "x-amz-server-side-encryption",
            CopySourceIfNoneMatch: "x-amz-copy-source-if-none-match",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            ObjectLockMode: "x-amz-object-lock-mode",
            MetadataDirective: "x-amz-metadata-directive",
            CopySourceIfModifiedSince: "x-amz-copy-source-if-modified-since",
            StorageClass: "x-amz-storage-class",
            CopySourceSSECustomerKey:
              "x-amz-copy-source-server-side-encryption-customer-key",
            IfMatch: "If-Match",
            ACL: "x-amz-acl",
            AnnotationDirective: "x-amz-object-annotation-directive",
            ObjectLockEventHold: "x-amz-object-lock-event-hold",
            ExpectedSourceBucketOwner: "x-amz-source-expected-bucket-owner",
            SSECustomerAlgorithm:
              "x-amz-server-side-encryption-customer-algorithm",
            SSECustomerKey: "x-amz-server-side-encryption-customer-key",
            ObjectLockEventHoldDurationDays:
              "x-amz-object-lock-event-hold-duration-days",
            ContentDisposition: "Content-Disposition",
            CopySourceSSECustomerKeyMD5:
              "x-amz-copy-source-server-side-encryption-customer-key-MD5",
            Tagging: "x-amz-tagging",
            SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
            CacheControl: "Cache-Control",
            RequestPayer: "x-amz-request-payer",
            ObjectLockRetainUntilDate: "x-amz-object-lock-retain-until-date",
            GrantWriteACP: "x-amz-grant-write-acp",
            ExpectedBucketOwner: "x-amz-expected-bucket-owner",
            CopySource: "x-amz-copy-source",
            WebsiteRedirectLocation: "x-amz-website-redirect-location",
          }),
        ),
        "x-amz-meta-",
        CopyObjectRequest.fields.Metadata.schema,
        CopyObjectRequest.mapFields(
          Fx.Struct.pick([
            "GrantReadACP",
            "ObjectLockLegalHoldStatus",
            "ContentType",
            "CopySourceSSECustomerAlgorithm",
            "ObjectLockEventHoldDurationYears",
            "ChecksumAlgorithm",
            "CopySourceIfMatch",
            "GrantRead",
            "ContentLanguage",
            "ContentEncoding",
            "TaggingDirective",
            "CopySourceIfUnmodifiedSince",
            "BucketKeyEnabled",
            "GrantFullControl",
            "SSEKMSEncryptionContext",
            "IfNoneMatch",
            "ServerSideEncryption",
            "CopySourceIfNoneMatch",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "MetadataDirective",
            "CopySourceIfModifiedSince",
            "StorageClass",
            "CopySourceSSECustomerKey",
            "IfMatch",
            "ACL",
            "AnnotationDirective",
            "ObjectLockEventHold",
            "ExpectedSourceBucketOwner",
            "SSECustomerAlgorithm",
            "SSECustomerKey",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "CopySourceSSECustomerKeyMD5",
            "Tagging",
            "SSECustomerKeyMD5",
            "CacheControl",
            "Expires",
            "RequestPayer",
            "ObjectLockRetainUntilDate",
            "GrantWriteACP",
            "ExpectedBucketOwner",
            "CopySource",
            "WebsiteRedirectLocation",
            "Metadata",
          ]),
        ),
        {
          decode: (fields) =>
            Fx.Struct.assign(fields.ordinary, { Metadata: fields.prefixed }),
          encode: (headers) => ({
            ordinary: Fx.Struct.omit(headers, ["Metadata"]),
            prefixed: headers.Metadata ?? {},
          }),
        },
      ),
    },
    restXml: {
      query: {
        "x-id": "CopyObject",
      },
      successBody: "application/xml",
      status: 200,
      body: false,
    },
    input: CopyObjectRequest,
    output: CopyObjectOutput.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: awsRestXmlOutput(
            CopyObjectOutput.mapFields(
              Fx.Struct.pick(["CopyObjectResult"]),
            ).mapFields(
              Fx.Struct.evolve({
                CopyObjectResult: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema,
                    ]),
                  ),
              }),
            ),
          ),
          headers: {
            "x-amz-version-id": Schema.toCodecStringTree(
              CopyObjectOutput.fields.VersionId,
            ),
            "x-amz-server-side-encryption-customer-algorithm":
              Schema.toCodecStringTree(
                CopyObjectOutput.fields.SSECustomerAlgorithm,
              ),
            "x-amz-server-side-encryption-bucket-key-enabled":
              Schema.toCodecStringTree(
                CopyObjectOutput.fields.BucketKeyEnabled,
              ),
            "x-amz-request-charged": Schema.toCodecStringTree(
              CopyObjectOutput.fields.RequestCharged,
            ),
            "x-amz-copy-source-version-id": Schema.toCodecStringTree(
              CopyObjectOutput.fields.CopySourceVersionId,
            ),
            "x-amz-server-side-encryption-context": Schema.toCodecStringTree(
              CopyObjectOutput.fields.SSEKMSEncryptionContext,
            ),
            "x-amz-expiration": Schema.toCodecStringTree(
              CopyObjectOutput.fields.Expiration,
            ),
            "x-amz-server-side-encryption": Schema.toCodecStringTree(
              CopyObjectOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-customer-key-md5":
              Schema.toCodecStringTree(
                CopyObjectOutput.fields.SSECustomerKeyMD5,
              ),
            "x-amz-server-side-encryption-aws-kms-key-id":
              Schema.toCodecStringTree(CopyObjectOutput.fields.SSEKMSKeyId),
          },
        },
        {
          decode: (response) =>
            Fx.Struct.assign(
              response.body,
              Fx.Struct.renameKeys(response.headers, {
                "x-amz-version-id": "VersionId",
                "x-amz-server-side-encryption-customer-algorithm":
                  "SSECustomerAlgorithm",
                "x-amz-server-side-encryption-bucket-key-enabled":
                  "BucketKeyEnabled",
                "x-amz-request-charged": "RequestCharged",
                "x-amz-copy-source-version-id": "CopySourceVersionId",
                "x-amz-server-side-encryption-context":
                  "SSEKMSEncryptionContext",
                "x-amz-expiration": "Expiration",
                "x-amz-server-side-encryption": "ServerSideEncryption",
                "x-amz-server-side-encryption-customer-key-md5":
                  "SSECustomerKeyMD5",
                "x-amz-server-side-encryption-aws-kms-key-id": "SSEKMSKeyId",
              }),
            ),
          encode: (value) => ({
            body: Fx.Struct.pick(value, ["CopyObjectResult"]),
            headers: Fx.Struct.renameKeys(value, {
              VersionId: "x-amz-version-id",
              SSECustomerAlgorithm:
                "x-amz-server-side-encryption-customer-algorithm",
              BucketKeyEnabled:
                "x-amz-server-side-encryption-bucket-key-enabled",
              RequestCharged: "x-amz-request-charged",
              CopySourceVersionId: "x-amz-copy-source-version-id",
              SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
              Expiration: "x-amz-expiration",
              ServerSideEncryption: "x-amz-server-side-encryption",
              SSECustomerKeyMD5:
                "x-amz-server-side-encryption-customer-key-md5",
              SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            }),
          }),
        },
      ),
    ),
    errors: [s3Errors.ObjectNotInActiveTierError],
  } as const;
  const createMultipartUploadOperation = {
    name: "CreateMultipartUpload",
    greedyLabelIndex: 1,
    method: "POST",
    path: "/:Bucket/:Key",
    headers: {},
    idempotencyTokens: [],
    pagination: {},
    requestFields: {
      params: CreateMultipartUploadRequest.mapFields(
        Fx.Struct.pick(["Bucket", "Key"]),
      ),
      headers: aws.prefixHeaders(
        CreateMultipartUploadRequest.mapFields(
          Fx.Struct.pick([
            "GrantReadACP",
            "ObjectLockLegalHoldStatus",
            "ContentType",
            "ObjectLockEventHoldDurationYears",
            "ChecksumAlgorithm",
            "GrantRead",
            "ContentLanguage",
            "ContentEncoding",
            "ChecksumType",
            "BucketKeyEnabled",
            "GrantFullControl",
            "SSEKMSEncryptionContext",
            "ServerSideEncryption",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "StorageClass",
            "ACL",
            "ObjectLockEventHold",
            "SSECustomerAlgorithm",
            "SSECustomerKey",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "Tagging",
            "SSECustomerKeyMD5",
            "CacheControl",
            "Expires",
            "RequestPayer",
            "ObjectLockRetainUntilDate",
            "GrantWriteACP",
            "ExpectedBucketOwner",
            "WebsiteRedirectLocation",
          ]),
        ).pipe(
          Schema.encodeKeys({
            GrantReadACP: "x-amz-grant-read-acp",
            ObjectLockLegalHoldStatus: "x-amz-object-lock-legal-hold",
            ContentType: "Content-Type",
            ObjectLockEventHoldDurationYears:
              "x-amz-object-lock-event-hold-duration-years",
            ChecksumAlgorithm: "x-amz-checksum-algorithm",
            GrantRead: "x-amz-grant-read",
            ContentLanguage: "Content-Language",
            ContentEncoding: "Content-Encoding",
            ChecksumType: "x-amz-checksum-type",
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            GrantFullControl: "x-amz-grant-full-control",
            SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
            ServerSideEncryption: "x-amz-server-side-encryption",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            ObjectLockMode: "x-amz-object-lock-mode",
            StorageClass: "x-amz-storage-class",
            ACL: "x-amz-acl",
            ObjectLockEventHold: "x-amz-object-lock-event-hold",
            SSECustomerAlgorithm:
              "x-amz-server-side-encryption-customer-algorithm",
            SSECustomerKey: "x-amz-server-side-encryption-customer-key",
            ObjectLockEventHoldDurationDays:
              "x-amz-object-lock-event-hold-duration-days",
            ContentDisposition: "Content-Disposition",
            Tagging: "x-amz-tagging",
            SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
            CacheControl: "Cache-Control",
            RequestPayer: "x-amz-request-payer",
            ObjectLockRetainUntilDate: "x-amz-object-lock-retain-until-date",
            GrantWriteACP: "x-amz-grant-write-acp",
            ExpectedBucketOwner: "x-amz-expected-bucket-owner",
            WebsiteRedirectLocation: "x-amz-website-redirect-location",
          }),
        ),
        "x-amz-meta-",
        CreateMultipartUploadRequest.fields.Metadata.schema,
        CreateMultipartUploadRequest.mapFields(
          Fx.Struct.pick([
            "GrantReadACP",
            "ObjectLockLegalHoldStatus",
            "ContentType",
            "ObjectLockEventHoldDurationYears",
            "ChecksumAlgorithm",
            "GrantRead",
            "ContentLanguage",
            "ContentEncoding",
            "ChecksumType",
            "BucketKeyEnabled",
            "GrantFullControl",
            "SSEKMSEncryptionContext",
            "ServerSideEncryption",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "StorageClass",
            "ACL",
            "ObjectLockEventHold",
            "SSECustomerAlgorithm",
            "SSECustomerKey",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "Tagging",
            "SSECustomerKeyMD5",
            "CacheControl",
            "Expires",
            "RequestPayer",
            "ObjectLockRetainUntilDate",
            "GrantWriteACP",
            "ExpectedBucketOwner",
            "WebsiteRedirectLocation",
            "Metadata",
          ]),
        ),
        {
          decode: (fields) =>
            Fx.Struct.assign(fields.ordinary, { Metadata: fields.prefixed }),
          encode: (headers) => ({
            ordinary: Fx.Struct.omit(headers, ["Metadata"]),
            prefixed: headers.Metadata ?? {},
          }),
        },
      ),
    },
    restXml: {
      query: {
        uploads: "",
      },
      successBody: "application/xml",
      status: 200,
      body: false,
    },
    input: CreateMultipartUploadRequest,
    output: CreateMultipartUploadOutput.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: awsRestXmlOutput(
            Schema.Struct({
              InitiateMultipartUploadResult: Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(
                      CreateMultipartUploadOutput.mapFields(
                        Fx.Struct.pick(["UploadId", "Bucket", "Key"]),
                      ),
                    ),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                CreateMultipartUploadOutput.mapFields(
                  Fx.Struct.pick(["UploadId", "Bucket", "Key"]),
                ),
              ]),
            }).pipe(
              Schema.decodeTo(
                CreateMultipartUploadOutput.mapFields(
                  Fx.Struct.pick(["UploadId", "Bucket", "Key"]),
                ),
                Fx.SchemaTransformation.transform({
                  decode: ({ InitiateMultipartUploadResult: content }) =>
                    content,
                  encode: (content) => ({
                    InitiateMultipartUploadResult: content,
                  }),
                }),
              ),
            ),
          ),
          headers: {
            "x-amz-abort-rule-id": Schema.toCodecStringTree(
              CreateMultipartUploadOutput.fields.AbortRuleId,
            ),
            "x-amz-checksum-algorithm": Schema.toCodecStringTree(
              CreateMultipartUploadOutput.fields.ChecksumAlgorithm,
            ),
            "x-amz-abort-date": Schema.toCodecStringTree(
              CreateMultipartUploadOutput.fields.AbortDate,
            ),
            "x-amz-checksum-type": Schema.toCodecStringTree(
              CreateMultipartUploadOutput.fields.ChecksumType,
            ),
            "x-amz-server-side-encryption-customer-algorithm":
              Schema.toCodecStringTree(
                CreateMultipartUploadOutput.fields.SSECustomerAlgorithm,
              ),
            "x-amz-server-side-encryption-bucket-key-enabled":
              Schema.toCodecStringTree(
                CreateMultipartUploadOutput.fields.BucketKeyEnabled,
              ),
            "x-amz-request-charged": Schema.toCodecStringTree(
              CreateMultipartUploadOutput.fields.RequestCharged,
            ),
            "x-amz-server-side-encryption-context": Schema.toCodecStringTree(
              CreateMultipartUploadOutput.fields.SSEKMSEncryptionContext,
            ),
            "x-amz-server-side-encryption": Schema.toCodecStringTree(
              CreateMultipartUploadOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-customer-key-md5":
              Schema.toCodecStringTree(
                CreateMultipartUploadOutput.fields.SSECustomerKeyMD5,
              ),
            "x-amz-server-side-encryption-aws-kms-key-id":
              Schema.toCodecStringTree(
                CreateMultipartUploadOutput.fields.SSEKMSKeyId,
              ),
          },
        },
        {
          decode: (response) =>
            Fx.Struct.assign(
              response.body,
              Fx.Struct.renameKeys(response.headers, {
                "x-amz-abort-rule-id": "AbortRuleId",
                "x-amz-checksum-algorithm": "ChecksumAlgorithm",
                "x-amz-abort-date": "AbortDate",
                "x-amz-checksum-type": "ChecksumType",
                "x-amz-server-side-encryption-customer-algorithm":
                  "SSECustomerAlgorithm",
                "x-amz-server-side-encryption-bucket-key-enabled":
                  "BucketKeyEnabled",
                "x-amz-request-charged": "RequestCharged",
                "x-amz-server-side-encryption-context":
                  "SSEKMSEncryptionContext",
                "x-amz-server-side-encryption": "ServerSideEncryption",
                "x-amz-server-side-encryption-customer-key-md5":
                  "SSECustomerKeyMD5",
                "x-amz-server-side-encryption-aws-kms-key-id": "SSEKMSKeyId",
              }),
            ),
          encode: (value) => ({
            body: Fx.Struct.pick(value, ["UploadId", "Bucket", "Key"]),
            headers: Fx.Struct.renameKeys(value, {
              AbortRuleId: "x-amz-abort-rule-id",
              ChecksumAlgorithm: "x-amz-checksum-algorithm",
              AbortDate: "x-amz-abort-date",
              ChecksumType: "x-amz-checksum-type",
              SSECustomerAlgorithm:
                "x-amz-server-side-encryption-customer-algorithm",
              BucketKeyEnabled:
                "x-amz-server-side-encryption-bucket-key-enabled",
              RequestCharged: "x-amz-request-charged",
              SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
              ServerSideEncryption: "x-amz-server-side-encryption",
              SSECustomerKeyMD5:
                "x-amz-server-side-encryption-customer-key-md5",
              SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            }),
          }),
        },
      ),
    ),
    errors: [],
  } as const;
  const getObjectOperation = {
    name: "GetObject",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    headers: {},
    idempotencyTokens: [],
    pagination: {},
    requestFields: {
      params: GetObjectRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
      query: GetObjectRequest.mapFields(
        Fx.Struct.pick([
          "VersionId",
          "ResponseContentDisposition",
          "PartNumber",
          "ResponseContentType",
          "ResponseExpires",
          "ResponseContentEncoding",
          "ResponseCacheControl",
          "ResponseContentLanguage",
        ]),
      ).pipe(
        Schema.encodeKeys({
          VersionId: "versionId",
          ResponseContentDisposition: "response-content-disposition",
          PartNumber: "partNumber",
          ResponseContentType: "response-content-type",
          ResponseExpires: "response-expires",
          ResponseContentEncoding: "response-content-encoding",
          ResponseCacheControl: "response-cache-control",
          ResponseContentLanguage: "response-content-language",
        }),
      ),
      headers: GetObjectRequest.mapFields(
        Fx.Struct.pick([
          "IfModifiedSince",
          "IfMatch",
          "ChecksumMode",
          "IfUnmodifiedSince",
          "Range",
          "SSECustomerAlgorithm",
          "SSECustomerKey",
          "IfNoneMatch",
          "SSECustomerKeyMD5",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        Schema.encodeKeys({
          IfModifiedSince: "If-Modified-Since",
          IfMatch: "If-Match",
          ChecksumMode: "x-amz-checksum-mode",
          IfUnmodifiedSince: "If-Unmodified-Since",
          SSECustomerAlgorithm:
            "x-amz-server-side-encryption-customer-algorithm",
          SSECustomerKey: "x-amz-server-side-encryption-customer-key",
          IfNoneMatch: "If-None-Match",
          SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
          RequestPayer: "x-amz-request-payer",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    },
    restXml: {
      query: {
        "x-id": "GetObject",
      },
      successBody: "stream",
      status: 200,
      body: false,
    },
    input: GetObjectRequest,
    output: HttpApiSchema.WithHeaders(
      HttpApiSchema.StreamUint8Array(),
      aws.prefixHeaders(
        GetObjectOutput.mapFields(
          Fx.Struct.pick([
            "ObjectLockLegalHoldStatus",
            "ContentRange",
            "ContentType",
            "ObjectLockEventHoldDurationYears",
            "ReplicationStatus",
            "ChecksumSHA512",
            "ContentLanguage",
            "ContentEncoding",
            "Restore",
            "ChecksumType",
            "ChecksumSHA256",
            "DeleteMarker",
            "LastModified",
            "BucketKeyEnabled",
            "ChecksumXXHASH128",
            "ChecksumCRC64NVME",
            "ChecksumCRC32C",
            "ServerSideEncryption",
            "ChecksumMD5",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "AcceptRanges",
            "VersionId",
            "StorageClass",
            "ChecksumSHA1",
            "Expiration",
            "ChecksumXXHASH3",
            "MissingMeta",
            "ObjectLockEventHold",
            "SSECustomerAlgorithm",
            "RequestCharged",
            "TagCount",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "PartsCount",
            "ETag",
            "ChecksumCRC32",
            "SSECustomerKeyMD5",
            "ContentLength",
            "CacheControl",
            "Expires",
            "ObjectLockRetainUntilDate",
            "ChecksumXXHASH64",
            "WebsiteRedirectLocation",
          ]),
        ).pipe(
          Schema.encodeKeys({
            ObjectLockLegalHoldStatus: "x-amz-object-lock-legal-hold",
            ContentRange: "content-range",
            ContentType: "content-type",
            ObjectLockEventHoldDurationYears:
              "x-amz-object-lock-event-hold-duration-years",
            ReplicationStatus: "x-amz-replication-status",
            ChecksumSHA512: "x-amz-checksum-sha512",
            ContentLanguage: "content-language",
            ContentEncoding: "content-encoding",
            Restore: "x-amz-restore",
            ChecksumType: "x-amz-checksum-type",
            ChecksumSHA256: "x-amz-checksum-sha256",
            DeleteMarker: "x-amz-delete-marker",
            LastModified: "last-modified",
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            ChecksumXXHASH128: "x-amz-checksum-xxhash128",
            ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
            ChecksumCRC32C: "x-amz-checksum-crc32c",
            ServerSideEncryption: "x-amz-server-side-encryption",
            ChecksumMD5: "x-amz-checksum-md5",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            ObjectLockMode: "x-amz-object-lock-mode",
            AcceptRanges: "accept-ranges",
            VersionId: "x-amz-version-id",
            StorageClass: "x-amz-storage-class",
            ChecksumSHA1: "x-amz-checksum-sha1",
            Expiration: "x-amz-expiration",
            ChecksumXXHASH3: "x-amz-checksum-xxhash3",
            MissingMeta: "x-amz-missing-meta",
            ObjectLockEventHold: "x-amz-object-lock-event-hold",
            SSECustomerAlgorithm:
              "x-amz-server-side-encryption-customer-algorithm",
            RequestCharged: "x-amz-request-charged",
            TagCount: "x-amz-tagging-count",
            ObjectLockEventHoldDurationDays:
              "x-amz-object-lock-event-hold-duration-days",
            ContentDisposition: "content-disposition",
            PartsCount: "x-amz-mp-parts-count",
            ETag: "etag",
            ChecksumCRC32: "x-amz-checksum-crc32",
            SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-md5",
            ContentLength: "content-length",
            CacheControl: "cache-control",
            Expires: "expires",
            ObjectLockRetainUntilDate: "x-amz-object-lock-retain-until-date",
            ChecksumXXHASH64: "x-amz-checksum-xxhash64",
            WebsiteRedirectLocation: "x-amz-website-redirect-location",
          }),
        ),
        "x-amz-meta-",
        GetObjectOutput.fields.Metadata.schema,
        GetObjectOutput.mapFields(
          Fx.Struct.pick([
            "ObjectLockLegalHoldStatus",
            "ContentRange",
            "ContentType",
            "ObjectLockEventHoldDurationYears",
            "ReplicationStatus",
            "ChecksumSHA512",
            "ContentLanguage",
            "ContentEncoding",
            "Restore",
            "ChecksumType",
            "ChecksumSHA256",
            "DeleteMarker",
            "LastModified",
            "BucketKeyEnabled",
            "ChecksumXXHASH128",
            "ChecksumCRC64NVME",
            "ChecksumCRC32C",
            "ServerSideEncryption",
            "ChecksumMD5",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "AcceptRanges",
            "VersionId",
            "StorageClass",
            "ChecksumSHA1",
            "Expiration",
            "ChecksumXXHASH3",
            "MissingMeta",
            "ObjectLockEventHold",
            "SSECustomerAlgorithm",
            "RequestCharged",
            "TagCount",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "PartsCount",
            "ETag",
            "ChecksumCRC32",
            "SSECustomerKeyMD5",
            "ContentLength",
            "CacheControl",
            "Expires",
            "ObjectLockRetainUntilDate",
            "ChecksumXXHASH64",
            "WebsiteRedirectLocation",
            "Metadata",
          ]),
        ),
        {
          decode: (fields) =>
            Fx.Struct.assign(fields.ordinary, { Metadata: fields.prefixed }),
          encode: (headers) => ({
            ordinary: Fx.Struct.omit(headers, ["Metadata"]),
            prefixed: headers.Metadata ?? {},
          }),
        },
      ),
    ),
    errors: [s3Errors.InvalidObjectState, s3Errors.NoSuchKey],
  } as const;
  const headObjectOperation = {
    name: "HeadObject",
    greedyLabelIndex: 1,
    method: "HEAD",
    path: "/:Bucket/:Key",
    headers: {},
    idempotencyTokens: [],
    pagination: {},
    requestFields: {
      params: HeadObjectRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
      query: HeadObjectRequest.mapFields(
        Fx.Struct.pick([
          "VersionId",
          "ResponseContentDisposition",
          "PartNumber",
          "ResponseContentType",
          "ResponseExpires",
          "ResponseContentEncoding",
          "ResponseCacheControl",
          "ResponseContentLanguage",
        ]),
      ).pipe(
        Schema.encodeKeys({
          VersionId: "versionId",
          ResponseContentDisposition: "response-content-disposition",
          PartNumber: "partNumber",
          ResponseContentType: "response-content-type",
          ResponseExpires: "response-expires",
          ResponseContentEncoding: "response-content-encoding",
          ResponseCacheControl: "response-cache-control",
          ResponseContentLanguage: "response-content-language",
        }),
      ),
      headers: HeadObjectRequest.mapFields(
        Fx.Struct.pick([
          "IfModifiedSince",
          "IfMatch",
          "ChecksumMode",
          "IfUnmodifiedSince",
          "Range",
          "SSECustomerAlgorithm",
          "SSECustomerKey",
          "IfNoneMatch",
          "SSECustomerKeyMD5",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        Schema.encodeKeys({
          IfModifiedSince: "If-Modified-Since",
          IfMatch: "If-Match",
          ChecksumMode: "x-amz-checksum-mode",
          IfUnmodifiedSince: "If-Unmodified-Since",
          SSECustomerAlgorithm:
            "x-amz-server-side-encryption-customer-algorithm",
          SSECustomerKey: "x-amz-server-side-encryption-customer-key",
          IfNoneMatch: "If-None-Match",
          SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
          RequestPayer: "x-amz-request-payer",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "headers",
      status: 200,
      body: false,
    },
    input: HeadObjectRequest,
    output: Schema.Struct({
      body: HttpApiSchema.Empty(200),
      headers: aws.prefixHeaders(
        HeadObjectOutput.mapFields(
          Fx.Struct.pick([
            "ObjectLockLegalHoldStatus",
            "ContentType",
            "ContentRange",
            "ObjectLockEventHoldDurationYears",
            "ReplicationStatus",
            "ChecksumSHA512",
            "ContentLanguage",
            "ContentEncoding",
            "Restore",
            "ChecksumType",
            "ChecksumSHA256",
            "DeleteMarker",
            "LastModified",
            "BucketKeyEnabled",
            "ChecksumXXHASH128",
            "ChecksumCRC64NVME",
            "ChecksumCRC32C",
            "ServerSideEncryption",
            "ChecksumMD5",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "AcceptRanges",
            "VersionId",
            "StorageClass",
            "ChecksumSHA1",
            "Expiration",
            "ChecksumXXHASH3",
            "MissingMeta",
            "ObjectLockEventHold",
            "SSECustomerAlgorithm",
            "RequestCharged",
            "TagCount",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "PartsCount",
            "ETag",
            "ChecksumCRC32",
            "SSECustomerKeyMD5",
            "ContentLength",
            "CacheControl",
            "Expires",
            "ObjectLockRetainUntilDate",
            "ArchiveStatus",
            "ChecksumXXHASH64",
            "WebsiteRedirectLocation",
          ]),
        ).pipe(
          Schema.encodeKeys({
            ObjectLockLegalHoldStatus: "x-amz-object-lock-legal-hold",
            ContentType: "content-type",
            ContentRange: "content-range",
            ObjectLockEventHoldDurationYears:
              "x-amz-object-lock-event-hold-duration-years",
            ReplicationStatus: "x-amz-replication-status",
            ChecksumSHA512: "x-amz-checksum-sha512",
            ContentLanguage: "content-language",
            ContentEncoding: "content-encoding",
            Restore: "x-amz-restore",
            ChecksumType: "x-amz-checksum-type",
            ChecksumSHA256: "x-amz-checksum-sha256",
            DeleteMarker: "x-amz-delete-marker",
            LastModified: "last-modified",
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            ChecksumXXHASH128: "x-amz-checksum-xxhash128",
            ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
            ChecksumCRC32C: "x-amz-checksum-crc32c",
            ServerSideEncryption: "x-amz-server-side-encryption",
            ChecksumMD5: "x-amz-checksum-md5",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            ObjectLockMode: "x-amz-object-lock-mode",
            AcceptRanges: "accept-ranges",
            VersionId: "x-amz-version-id",
            StorageClass: "x-amz-storage-class",
            ChecksumSHA1: "x-amz-checksum-sha1",
            Expiration: "x-amz-expiration",
            ChecksumXXHASH3: "x-amz-checksum-xxhash3",
            MissingMeta: "x-amz-missing-meta",
            ObjectLockEventHold: "x-amz-object-lock-event-hold",
            SSECustomerAlgorithm:
              "x-amz-server-side-encryption-customer-algorithm",
            RequestCharged: "x-amz-request-charged",
            TagCount: "x-amz-tagging-count",
            ObjectLockEventHoldDurationDays:
              "x-amz-object-lock-event-hold-duration-days",
            ContentDisposition: "content-disposition",
            PartsCount: "x-amz-mp-parts-count",
            ETag: "etag",
            ChecksumCRC32: "x-amz-checksum-crc32",
            SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-md5",
            ContentLength: "content-length",
            CacheControl: "cache-control",
            Expires: "expires",
            ObjectLockRetainUntilDate: "x-amz-object-lock-retain-until-date",
            ArchiveStatus: "x-amz-archive-status",
            ChecksumXXHASH64: "x-amz-checksum-xxhash64",
            WebsiteRedirectLocation: "x-amz-website-redirect-location",
          }),
        ),
        "x-amz-meta-",
        HeadObjectOutput.fields.Metadata.schema,
        HeadObjectOutput.mapFields(
          Fx.Struct.pick([
            "ObjectLockLegalHoldStatus",
            "ContentType",
            "ContentRange",
            "ObjectLockEventHoldDurationYears",
            "ReplicationStatus",
            "ChecksumSHA512",
            "ContentLanguage",
            "ContentEncoding",
            "Restore",
            "ChecksumType",
            "ChecksumSHA256",
            "DeleteMarker",
            "LastModified",
            "BucketKeyEnabled",
            "ChecksumXXHASH128",
            "ChecksumCRC64NVME",
            "ChecksumCRC32C",
            "ServerSideEncryption",
            "ChecksumMD5",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "AcceptRanges",
            "VersionId",
            "StorageClass",
            "ChecksumSHA1",
            "Expiration",
            "ChecksumXXHASH3",
            "MissingMeta",
            "ObjectLockEventHold",
            "SSECustomerAlgorithm",
            "RequestCharged",
            "TagCount",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "PartsCount",
            "ETag",
            "ChecksumCRC32",
            "SSECustomerKeyMD5",
            "ContentLength",
            "CacheControl",
            "Expires",
            "ObjectLockRetainUntilDate",
            "ArchiveStatus",
            "ChecksumXXHASH64",
            "WebsiteRedirectLocation",
            "Metadata",
          ]),
        ),
        {
          decode: (fields) =>
            Fx.Struct.assign(fields.ordinary, { Metadata: fields.prefixed }),
          encode: (headers) => ({
            ordinary: Fx.Struct.omit(headers, ["Metadata"]),
            prefixed: headers.Metadata ?? {},
          }),
        },
      ),
    }).pipe(
      Schema.decodeTo(
        Schema.toType(HeadObjectOutput),
        Fx.SchemaTransformation.transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [s3Errors.NotFound],
  } as const;
  const putObjectOperation = {
    name: "PutObject",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    headers: {},
    idempotencyTokens: [],
    pagination: {},
    requestFields: {
      params: PutObjectRequest.mapFields(Fx.Struct.pick(["Bucket", "Key"])),
      headers: aws.prefixHeaders(
        PutObjectRequest.mapFields(
          Fx.Struct.pick([
            "GrantReadACP",
            "ContentType",
            "ObjectLockEventHoldDurationYears",
            "ChecksumAlgorithm",
            "GrantRead",
            "ContentLanguage",
            "ChecksumSHA256",
            "ContentMD5",
            "ChecksumCRC64NVME",
            "ChecksumCRC32C",
            "SSEKMSEncryptionContext",
            "IfNoneMatch",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "ChecksumSHA1",
            "ChecksumXXHASH3",
            "IfMatch",
            "SSECustomerAlgorithm",
            "CacheControl",
            "Expires",
            "RequestPayer",
            "ObjectLockRetainUntilDate",
            "GrantWriteACP",
            "WebsiteRedirectLocation",
            "WriteOffsetBytes",
            "ObjectLockLegalHoldStatus",
            "ChecksumSHA512",
            "ContentEncoding",
            "BucketKeyEnabled",
            "ChecksumXXHASH128",
            "GrantFullControl",
            "ServerSideEncryption",
            "ChecksumMD5",
            "StorageClass",
            "ACL",
            "ObjectLockEventHold",
            "SSECustomerKey",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "ChecksumCRC32",
            "Tagging",
            "SSECustomerKeyMD5",
            "ContentLength",
            "ExpectedBucketOwner",
            "ChecksumXXHASH64",
          ]),
        ).pipe(
          Schema.encodeKeys({
            GrantReadACP: "x-amz-grant-read-acp",
            ContentType: "Content-Type",
            ObjectLockEventHoldDurationYears:
              "x-amz-object-lock-event-hold-duration-years",
            ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
            GrantRead: "x-amz-grant-read",
            ContentLanguage: "Content-Language",
            ChecksumSHA256: "x-amz-checksum-sha256",
            ContentMD5: "Content-MD5",
            ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
            ChecksumCRC32C: "x-amz-checksum-crc32c",
            SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
            IfNoneMatch: "If-None-Match",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            ObjectLockMode: "x-amz-object-lock-mode",
            ChecksumSHA1: "x-amz-checksum-sha1",
            ChecksumXXHASH3: "x-amz-checksum-xxhash3",
            IfMatch: "If-Match",
            SSECustomerAlgorithm:
              "x-amz-server-side-encryption-customer-algorithm",
            CacheControl: "Cache-Control",
            RequestPayer: "x-amz-request-payer",
            ObjectLockRetainUntilDate: "x-amz-object-lock-retain-until-date",
            GrantWriteACP: "x-amz-grant-write-acp",
            WebsiteRedirectLocation: "x-amz-website-redirect-location",
            WriteOffsetBytes: "x-amz-write-offset-bytes",
            ObjectLockLegalHoldStatus: "x-amz-object-lock-legal-hold",
            ChecksumSHA512: "x-amz-checksum-sha512",
            ContentEncoding: "Content-Encoding",
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            ChecksumXXHASH128: "x-amz-checksum-xxhash128",
            GrantFullControl: "x-amz-grant-full-control",
            ServerSideEncryption: "x-amz-server-side-encryption",
            ChecksumMD5: "x-amz-checksum-md5",
            StorageClass: "x-amz-storage-class",
            ACL: "x-amz-acl",
            ObjectLockEventHold: "x-amz-object-lock-event-hold",
            SSECustomerKey: "x-amz-server-side-encryption-customer-key",
            ObjectLockEventHoldDurationDays:
              "x-amz-object-lock-event-hold-duration-days",
            ContentDisposition: "Content-Disposition",
            ChecksumCRC32: "x-amz-checksum-crc32",
            Tagging: "x-amz-tagging",
            SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
            ContentLength: "Content-Length",
            ExpectedBucketOwner: "x-amz-expected-bucket-owner",
            ChecksumXXHASH64: "x-amz-checksum-xxhash64",
          }),
        ),
        "x-amz-meta-",
        PutObjectRequest.fields.Metadata.schema,
        PutObjectRequest.mapFields(
          Fx.Struct.pick([
            "GrantReadACP",
            "ContentType",
            "ObjectLockEventHoldDurationYears",
            "ChecksumAlgorithm",
            "GrantRead",
            "ContentLanguage",
            "ChecksumSHA256",
            "ContentMD5",
            "ChecksumCRC64NVME",
            "ChecksumCRC32C",
            "SSEKMSEncryptionContext",
            "IfNoneMatch",
            "SSEKMSKeyId",
            "ObjectLockMode",
            "ChecksumSHA1",
            "ChecksumXXHASH3",
            "IfMatch",
            "SSECustomerAlgorithm",
            "CacheControl",
            "Expires",
            "RequestPayer",
            "ObjectLockRetainUntilDate",
            "GrantWriteACP",
            "WebsiteRedirectLocation",
            "WriteOffsetBytes",
            "ObjectLockLegalHoldStatus",
            "ChecksumSHA512",
            "ContentEncoding",
            "BucketKeyEnabled",
            "ChecksumXXHASH128",
            "GrantFullControl",
            "ServerSideEncryption",
            "ChecksumMD5",
            "StorageClass",
            "ACL",
            "ObjectLockEventHold",
            "SSECustomerKey",
            "ObjectLockEventHoldDurationDays",
            "ContentDisposition",
            "ChecksumCRC32",
            "Tagging",
            "SSECustomerKeyMD5",
            "ContentLength",
            "ExpectedBucketOwner",
            "ChecksumXXHASH64",
            "Metadata",
          ]),
        ),
        {
          decode: (fields) =>
            Fx.Struct.assign(fields.ordinary, { Metadata: fields.prefixed }),
          encode: (headers) => ({
            ordinary: Fx.Struct.omit(headers, ["Metadata"]),
            prefixed: headers.Metadata ?? {},
          }),
        },
      ),
      payload: PutObjectRequest.mapFields(Fx.Struct.pick(["Body"]))
        .mapFields(
          Fx.Struct.assign({ Body: Schema.optionalKey(Schema.Uint8Array) }),
        )
        .pipe(
          Schema.encodeTo(Schema.Uint8Array, {
            encode: Fx.SchemaGetter.transform(
              (value) => value.Body ?? new Uint8Array(),
            ),
            decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
          }),
        )
        .pipe(
          HttpApiSchema.asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
      streamPayload: {
        member: "Body",
        input: PutObjectRequest.mapFields(Fx.Struct.pick(["Body"])),
        schema: HttpApiSchema.StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    restXml: {
      query: {
        "x-id": "PutObject",
      },
      successBody: "headers",
      status: 200,
      body: true,
    },
    input: PutObjectRequest,
    output: Schema.Struct({
      body: HttpApiSchema.Empty(200),
      headers: Schema.toCodecStringTree(
        PutObjectOutput.mapFields(
          Fx.Struct.pick([
            "VersionId",
            "Size",
            "ChecksumSHA1",
            "Expiration",
            "ChecksumSHA512",
            "ChecksumXXHASH3",
            "ChecksumType",
            "ChecksumSHA256",
            "SSECustomerAlgorithm",
            "BucketKeyEnabled",
            "RequestCharged",
            "ChecksumXXHASH128",
            "ChecksumCRC64NVME",
            "ETag",
            "ChecksumCRC32C",
            "SSEKMSEncryptionContext",
            "ChecksumCRC32",
            "ServerSideEncryption",
            "SSECustomerKeyMD5",
            "ChecksumMD5",
            "SSEKMSKeyId",
            "ChecksumXXHASH64",
          ]),
        ).pipe(
          Schema.encodeKeys({
            VersionId: "x-amz-version-id",
            Size: "x-amz-object-size",
            ChecksumSHA1: "x-amz-checksum-sha1",
            Expiration: "x-amz-expiration",
            ChecksumSHA512: "x-amz-checksum-sha512",
            ChecksumXXHASH3: "x-amz-checksum-xxhash3",
            ChecksumType: "x-amz-checksum-type",
            ChecksumSHA256: "x-amz-checksum-sha256",
            SSECustomerAlgorithm:
              "x-amz-server-side-encryption-customer-algorithm",
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            RequestCharged: "x-amz-request-charged",
            ChecksumXXHASH128: "x-amz-checksum-xxhash128",
            ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
            ETag: "etag",
            ChecksumCRC32C: "x-amz-checksum-crc32c",
            SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
            ChecksumCRC32: "x-amz-checksum-crc32",
            ServerSideEncryption: "x-amz-server-side-encryption",
            SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-md5",
            ChecksumMD5: "x-amz-checksum-md5",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            ChecksumXXHASH64: "x-amz-checksum-xxhash64",
          }),
        ),
      ),
    }).pipe(
      Schema.decodeTo(
        Schema.toType(PutObjectOutput),
        Fx.SchemaTransformation.transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [
      s3Errors.EncryptionTypeMismatch,
      s3Errors.InvalidRequest,
      s3Errors.InvalidWriteOffset,
      s3Errors.TooManyParts,
    ],
  } as const;
  const writeGetObjectResponseOperation = {
    hostPrefix: "{RequestRoute}.",
    name: "WriteGetObjectResponse",
    method: "POST",
    path: "/WriteGetObjectResponse",
    headers: {},
    idempotencyTokens: [],
    pagination: {},
    requestFields: {
      headers: aws.prefixHeaders(
        WriteGetObjectResponseRequest.mapFields(
          Fx.Struct.pick([
            "ObjectLockLegalHoldStatus",
            "ContentRange",
            "ContentType",
            "ReplicationStatus",
            "ChecksumSHA512",
            "ContentLanguage",
            "ContentEncoding",
            "StatusCode",
            "Restore",
            "ChecksumSHA256",
            "DeleteMarker",
            "LastModified",
            "BucketKeyEnabled",
            "ChecksumXXHASH128",
            "ChecksumCRC64NVME",
            "ChecksumCRC32C",
            "RequestToken",
            "ServerSideEncryption",
            "RequestRoute",
            "ChecksumMD5",
            "ObjectLockMode",
            "SSEKMSKeyId",
            "AcceptRanges",
            "VersionId",
            "StorageClass",
            "ChecksumSHA1",
            "ChecksumXXHASH3",
            "Expiration",
            "MissingMeta",
            "RequestCharged",
            "SSECustomerAlgorithm",
            "TagCount",
            "ContentDisposition",
            "PartsCount",
            "ETag",
            "ChecksumCRC32",
            "SSECustomerKeyMD5",
            "ErrorCode",
            "CacheControl",
            "ContentLength",
            "Expires",
            "ObjectLockRetainUntilDate",
            "ErrorMessage",
            "ChecksumXXHASH64",
          ]),
        ).pipe(
          Schema.encodeKeys({
            ObjectLockLegalHoldStatus:
              "x-amz-fwd-header-x-amz-object-lock-legal-hold",
            ContentRange: "x-amz-fwd-header-Content-Range",
            ContentType: "x-amz-fwd-header-Content-Type",
            ReplicationStatus: "x-amz-fwd-header-x-amz-replication-status",
            ChecksumSHA512: "x-amz-fwd-header-x-amz-checksum-sha512",
            ContentLanguage: "x-amz-fwd-header-Content-Language",
            ContentEncoding: "x-amz-fwd-header-Content-Encoding",
            StatusCode: "x-amz-fwd-status",
            Restore: "x-amz-fwd-header-x-amz-restore",
            ChecksumSHA256: "x-amz-fwd-header-x-amz-checksum-sha256",
            DeleteMarker: "x-amz-fwd-header-x-amz-delete-marker",
            LastModified: "x-amz-fwd-header-Last-Modified",
            BucketKeyEnabled:
              "x-amz-fwd-header-x-amz-server-side-encryption-bucket-key-enabled",
            ChecksumXXHASH128: "x-amz-fwd-header-x-amz-checksum-xxhash128",
            ChecksumCRC64NVME: "x-amz-fwd-header-x-amz-checksum-crc64nvme",
            ChecksumCRC32C: "x-amz-fwd-header-x-amz-checksum-crc32c",
            RequestToken: "x-amz-request-token",
            ServerSideEncryption:
              "x-amz-fwd-header-x-amz-server-side-encryption",
            RequestRoute: "x-amz-request-route",
            ChecksumMD5: "x-amz-fwd-header-x-amz-checksum-md5",
            ObjectLockMode: "x-amz-fwd-header-x-amz-object-lock-mode",
            SSEKMSKeyId:
              "x-amz-fwd-header-x-amz-server-side-encryption-aws-kms-key-id",
            AcceptRanges: "x-amz-fwd-header-accept-ranges",
            VersionId: "x-amz-fwd-header-x-amz-version-id",
            StorageClass: "x-amz-fwd-header-x-amz-storage-class",
            ChecksumSHA1: "x-amz-fwd-header-x-amz-checksum-sha1",
            ChecksumXXHASH3: "x-amz-fwd-header-x-amz-checksum-xxhash3",
            Expiration: "x-amz-fwd-header-x-amz-expiration",
            MissingMeta: "x-amz-fwd-header-x-amz-missing-meta",
            RequestCharged: "x-amz-fwd-header-x-amz-request-charged",
            SSECustomerAlgorithm:
              "x-amz-fwd-header-x-amz-server-side-encryption-customer-algorithm",
            TagCount: "x-amz-fwd-header-x-amz-tagging-count",
            ContentDisposition: "x-amz-fwd-header-Content-Disposition",
            PartsCount: "x-amz-fwd-header-x-amz-mp-parts-count",
            ETag: "x-amz-fwd-header-ETag",
            ChecksumCRC32: "x-amz-fwd-header-x-amz-checksum-crc32",
            SSECustomerKeyMD5:
              "x-amz-fwd-header-x-amz-server-side-encryption-customer-key-MD5",
            ErrorCode: "x-amz-fwd-error-code",
            CacheControl: "x-amz-fwd-header-Cache-Control",
            ContentLength: "Content-Length",
            Expires: "x-amz-fwd-header-Expires",
            ObjectLockRetainUntilDate:
              "x-amz-fwd-header-x-amz-object-lock-retain-until-date",
            ErrorMessage: "x-amz-fwd-error-message",
            ChecksumXXHASH64: "x-amz-fwd-header-x-amz-checksum-xxhash64",
          }),
        ),
        "x-amz-meta-",
        WriteGetObjectResponseRequest.fields.Metadata.schema,
        WriteGetObjectResponseRequest.mapFields(
          Fx.Struct.pick([
            "ObjectLockLegalHoldStatus",
            "ContentRange",
            "ContentType",
            "ReplicationStatus",
            "ChecksumSHA512",
            "ContentLanguage",
            "ContentEncoding",
            "StatusCode",
            "Restore",
            "ChecksumSHA256",
            "DeleteMarker",
            "LastModified",
            "BucketKeyEnabled",
            "ChecksumXXHASH128",
            "ChecksumCRC64NVME",
            "ChecksumCRC32C",
            "RequestToken",
            "ServerSideEncryption",
            "RequestRoute",
            "ChecksumMD5",
            "ObjectLockMode",
            "SSEKMSKeyId",
            "AcceptRanges",
            "VersionId",
            "StorageClass",
            "ChecksumSHA1",
            "ChecksumXXHASH3",
            "Expiration",
            "MissingMeta",
            "RequestCharged",
            "SSECustomerAlgorithm",
            "TagCount",
            "ContentDisposition",
            "PartsCount",
            "ETag",
            "ChecksumCRC32",
            "SSECustomerKeyMD5",
            "ErrorCode",
            "CacheControl",
            "ContentLength",
            "Expires",
            "ObjectLockRetainUntilDate",
            "ErrorMessage",
            "ChecksumXXHASH64",
            "Metadata",
          ]),
        ),
        {
          decode: (fields) =>
            Fx.Struct.assign(fields.ordinary, { Metadata: fields.prefixed }),
          encode: (headers) => ({
            ordinary: Fx.Struct.omit(headers, ["Metadata"]),
            prefixed: headers.Metadata ?? {},
          }),
        },
      ),
      payload: WriteGetObjectResponseRequest.mapFields(Fx.Struct.pick(["Body"]))
        .mapFields(
          Fx.Struct.assign({ Body: Schema.optionalKey(Schema.Uint8Array) }),
        )
        .pipe(
          Schema.encodeTo(Schema.Uint8Array, {
            encode: Fx.SchemaGetter.transform(
              (value) => value.Body ?? new Uint8Array(),
            ),
            decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
          }),
        )
        .pipe(
          HttpApiSchema.asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
      streamPayload: {
        member: "Body",
        input: WriteGetObjectResponseRequest.mapFields(
          Fx.Struct.pick(["Body"]),
        ),
        schema: HttpApiSchema.StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
      body: true,
    },
    input: WriteGetObjectResponseRequest,
    output: HttpApiSchema.Empty(200),
    errors: [],
  } as const;
  return {
    /** This operation aborts a multipart upload. After a multipart upload is aborted, no additional parts can be uploaded using that upload ID. The storage consumed by any previously uploaded parts will be freed. However, if any part uploads are currently in progress, those part uploads might or might not succeed. As a result, it might be necessary to abort a given multipart upload multiple times in order to completely free all storage consumed by all parts. */
    abortMultipartUpload: bindOperation(abortMultipartUploadOperation),
    /** Completes a multipart upload by assembling previously uploaded parts. */
    completeMultipartUpload: bindOperation(completeMultipartUploadOperation),
    /** Creates a copy of an object that is already stored in Amazon S3. */
    copyObject: bindOperation(copyObjectOperation),
    /** This action creates an Amazon S3 bucket. To create an Amazon S3 on Outposts bucket, see CreateBucket . */
    createBucket: bindOperation(createBucketOperation),
    /** Creates an S3 Metadata V2 metadata configuration for a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
    createBucketMetadataConfiguration: bindOperation(
      createBucketMetadataConfigurationOperation,
    ),
    /** We recommend that you create your S3 Metadata configurations by using the V2 CreateBucketMetadataConfiguration API operation. We no longer recommend using the V1 CreateBucketMetadataTableConfiguration API operation. Success means AWS accepted the request. */
    createBucketMetadataTableConfiguration: bindOperation(
      createBucketMetadataTableConfigurationOperation,
    ),
    /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
    createMultipartUpload: bindOperation(createMultipartUploadOperation),
    /** Creates a session that establishes temporary security credentials to support fast authentication and authorization for the Zonal endpoint API operations on directory buckets. For more information about Zonal endpoint API operations that include the Availability Zone in the request endpoint, see S3 Express One Zone APIs in the Amazon S3 User Guide. */
    createSession: bindOperation(createSessionOperation),
    /** Deletes the S3 bucket. All objects (including all object versions and delete markers) in the bucket must be deleted before the bucket itself can be deleted. Success means AWS accepted the request. */
    deleteBucket: bindOperation(deleteBucketOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketAnalyticsConfiguration: bindOperation(
      deleteBucketAnalyticsConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketCors: bindOperation(deleteBucketCorsOperation),
    /** This implementation of the DELETE action resets the default encryption for the bucket as server-side encryption with Amazon S3 managed keys (SSE-S3). Success means AWS accepted the request. */
    deleteBucketEncryption: bindOperation(deleteBucketEncryptionOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketIntelligentTieringConfiguration: bindOperation(
      deleteBucketIntelligentTieringConfigurationOperation,
    ),
    /** Deletes an S3 Inventory configuration (identified by the inventory ID) from the bucket. Success means AWS accepted the request. */
    deleteBucketInventoryConfiguration: bindOperation(
      deleteBucketInventoryConfigurationOperation,
    ),
    /** Deletes the lifecycle configuration from the specified bucket. Amazon S3 removes all the lifecycle configuration rules in the lifecycle subresource associated with the bucket. Your objects never expire, and Amazon S3 no longer automatically deletes any objects on the basis of rules contained in the deleted lifecycle configuration. Success means AWS accepted the request. */
    deleteBucketLifecycle: bindOperation(deleteBucketLifecycleOperation),
    /** Deletes an S3 Metadata configuration from a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
    deleteBucketMetadataConfiguration: bindOperation(
      deleteBucketMetadataConfigurationOperation,
    ),
    /** We recommend that you delete your S3 Metadata configurations by using the V2 DeleteBucketMetadataTableConfiguration API operation. We no longer recommend using the V1 DeleteBucketMetadataTableConfiguration API operation. Success means AWS accepted the request. */
    deleteBucketMetadataTableConfiguration: bindOperation(
      deleteBucketMetadataTableConfigurationOperation,
    ),
    /** Deletes a metrics configuration for the Amazon CloudWatch request metrics (specified by the metrics configuration ID) from the bucket. Note that this doesn't include the daily storage metrics. Success means AWS accepted the request. */
    deleteBucketMetricsConfiguration: bindOperation(
      deleteBucketMetricsConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketOwnershipControls: bindOperation(
      deleteBucketOwnershipControlsOperation,
    ),
    /** Deletes the policy of a specified bucket. Success means AWS accepted the request. */
    deleteBucketPolicy: bindOperation(deleteBucketPolicyOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketReplication: bindOperation(deleteBucketReplicationOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketTagging: bindOperation(deleteBucketTaggingOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketWebsite: bindOperation(deleteBucketWebsiteOperation),
    /** Removes an object from a bucket. The behavior depends on the bucket's versioning state: */
    deleteObject: bindOperation(deleteObjectOperation),
    /** Deletes a specific annotation from an Amazon S3 object. Use the x-amz-object-if-match header to perform a conditional delete that only succeeds if the object's ETag matches the provided value, preventing race conditions during concurrent updates. */
    deleteObjectAnnotation: bindOperation(deleteObjectAnnotationOperation),
    /** This operation is not supported for directory buckets. */
    deleteObjectTagging: bindOperation(deleteObjectTaggingOperation),
    /** This operation enables you to delete multiple objects from a bucket using a single HTTP request. If you know the object keys that you want to delete, then this operation provides a suitable alternative to sending individual delete requests, reducing per-request overhead. */
    deleteObjects: bindOperation(deleteObjectsOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deletePublicAccessBlock: bindOperation(deletePublicAccessBlockOperation),
    /** Returns the attribute-based access control (ABAC) property of the general purpose bucket. If ABAC is enabled on your bucket, you can use tags on the bucket for access control. For more information, see Enabling ABAC in general purpose buckets. */
    getBucketAbac: bindOperation(getBucketAbacOperation),
    /** This operation is not supported for directory buckets. */
    getBucketAccelerateConfiguration: bindOperation(
      getBucketAccelerateConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. */
    getBucketAcl: bindOperation(getBucketAclOperation),
    /** This operation is not supported for directory buckets. */
    getBucketAnalyticsConfiguration: bindOperation(
      getBucketAnalyticsConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. */
    getBucketCors: bindOperation(getBucketCorsOperation),
    /** Returns the default encryption configuration for an Amazon S3 bucket. By default, all buckets have a default encryption configuration that uses server-side encryption with Amazon S3 managed keys (SSE-S3). This operation also returns the BucketKeyEnabled and BlockedEncryptionTypes statuses. */
    getBucketEncryption: bindOperation(getBucketEncryptionOperation),
    /** This operation is not supported for directory buckets. */
    getBucketIntelligentTieringConfiguration: bindOperation(
      getBucketIntelligentTieringConfigurationOperation,
    ),
    /** Returns an S3 Inventory configuration (identified by the inventory configuration ID) from the bucket. */
    getBucketInventoryConfiguration: bindOperation(
      getBucketInventoryConfigurationOperation,
    ),
    /** Returns the lifecycle configuration information set on the bucket. For information about lifecycle configuration, see Object Lifecycle Management. */
    getBucketLifecycleConfiguration: bindOperation(
      getBucketLifecycleConfigurationOperation,
    ),
    /** Using the GetBucketLocation operation is no longer a best practice. To return the Region that a bucket resides in, we recommend that you use the HeadBucket operation instead. For backward compatibility, Amazon S3 continues to support the GetBucketLocation operation. */
    getBucketLocation: bindOperation(getBucketLocationOperation),
    /** This operation is not supported for directory buckets. */
    getBucketLogging: bindOperation(getBucketLoggingOperation),
    /** Retrieves the S3 Metadata configuration for a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. */
    getBucketMetadataConfiguration: bindOperation(
      getBucketMetadataConfigurationOperation,
    ),
    /** We recommend that you retrieve your S3 Metadata configurations by using the V2 GetBucketMetadataTableConfiguration API operation. We no longer recommend using the V1 GetBucketMetadataTableConfiguration API operation. */
    getBucketMetadataTableConfiguration: bindOperation(
      getBucketMetadataTableConfigurationOperation,
    ),
    /** Gets a metrics configuration (specified by the metrics configuration ID) from the bucket. Note that this doesn't include the daily storage metrics. */
    getBucketMetricsConfiguration: bindOperation(
      getBucketMetricsConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. */
    getBucketNotificationConfiguration: bindOperation(
      getBucketNotificationConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. */
    getBucketOwnershipControls: bindOperation(
      getBucketOwnershipControlsOperation,
    ),
    /** Returns the policy of a specified bucket. */
    getBucketPolicy: bindOperation(getBucketPolicyOperation),
    /** This operation is not supported for directory buckets. */
    getBucketPolicyStatus: bindOperation(getBucketPolicyStatusOperation),
    /** This operation is not supported for directory buckets. */
    getBucketReplication: bindOperation(getBucketReplicationOperation),
    /** This operation is not supported for directory buckets. */
    getBucketRequestPayment: bindOperation(getBucketRequestPaymentOperation),
    /** This operation is not supported for directory buckets. */
    getBucketTagging: bindOperation(getBucketTaggingOperation),
    /** This operation is not supported for directory buckets. */
    getBucketVersioning: bindOperation(getBucketVersioningOperation),
    /** This operation is not supported for directory buckets. */
    getBucketWebsite: bindOperation(getBucketWebsiteOperation),
    /** Retrieves an object from Amazon S3. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
    getObject: Fx.Function.flow(
      bindStreamingOperation(getObjectOperation),
      Fx.Effect.map((response) =>
        Fx.Struct.assign(response.headers, { Body: response.body }),
      ),
    ),
    /** This operation is not supported for directory buckets. */
    getObjectAcl: bindOperation(getObjectAclOperation),
    /** Retrieves an annotation from an Amazon S3 object. To use this operation, you must have the s3:GetObjectAnnotation permission. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
    getObjectAnnotation: Fx.Function.flow(
      bindStreamingOperation(getObjectAnnotationOperation),
      Fx.Effect.map((response) =>
        Fx.Struct.assign(response.headers, {
          AnnotationPayload: response.body,
        }),
      ),
    ),
    /** Retrieves all of the metadata from an object without returning the object itself. This operation is useful if you're interested only in an object's metadata. */
    getObjectAttributes: bindOperation(getObjectAttributesOperation),
    /** This operation is not supported for directory buckets. */
    getObjectLegalHold: bindOperation(getObjectLegalHoldOperation),
    /** This operation is not supported for directory buckets. */
    getObjectLockConfiguration: bindOperation(
      getObjectLockConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. */
    getObjectRetention: bindOperation(getObjectRetentionOperation),
    /** This operation is not supported for directory buckets. */
    getObjectTagging: bindOperation(getObjectTaggingOperation),
    /** This operation is not supported for directory buckets. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
    getObjectTorrent: Fx.Function.flow(
      bindStreamingOperation(getObjectTorrentOperation),
      Fx.Effect.map((response) =>
        Fx.Struct.assign(response.headers, { Body: response.body }),
      ),
    ),
    /** This operation is not supported for directory buckets. */
    getPublicAccessBlock: bindOperation(getPublicAccessBlockOperation),
    /** You can use this operation to determine if a bucket exists and if you have permission to access it. The action returns a 200 OK HTTP status code if the bucket exists and you have permission to access it. You can make a HeadBucket call on any bucket name to any Region in the partition, and regardless of the permissions on the bucket, you will receive a response header with the correct bucket location so that you can then make a proper, signed request to the appropriate Regional endpoint. */
    headBucket: bindOperation(headBucketOperation),
    /** The HEAD operation retrieves metadata from an object without returning the object itself. This operation is useful if you're interested only in an object's metadata. */
    headObject: bindOperation(headObjectOperation),
    /** This operation is not supported for directory buckets. */
    listBucketAnalyticsConfigurations: bindOperation(
      listBucketAnalyticsConfigurationsOperation,
    ),
    /** This operation is not supported for directory buckets. */
    listBucketIntelligentTieringConfigurations: bindOperation(
      listBucketIntelligentTieringConfigurationsOperation,
    ),
    /** Returns a list of S3 Inventory configurations for the bucket. You can have up to 1,000 inventory configurations per bucket. */
    listBucketInventoryConfigurations: bindOperation(
      listBucketInventoryConfigurationsOperation,
    ),
    /** Lists the metrics configurations for the bucket. The metrics configurations are only for the request metrics of the bucket and do not provide information on daily storage metrics. You can have up to 1,000 configurations per bucket. */
    listBucketMetricsConfigurations: bindOperation(
      listBucketMetricsConfigurationsOperation,
    ),
    /** This operation is not supported for directory buckets. This call returns one page. Use listBucketsPages to read subsequent pages. */
    listBuckets: bindOperation(listBucketsOperation),
    /** Returns a list of all Amazon S3 directory buckets owned by the authenticated sender of the request. For more information about directory buckets, see Directory buckets in the Amazon S3 User Guide. This call returns one page. Use listDirectoryBucketsPages to read subsequent pages. */
    listDirectoryBuckets: bindOperation(listDirectoryBucketsOperation),
    /** This operation lists in-progress multipart uploads in a bucket. An in-progress multipart upload is a multipart upload that has been initiated by the CreateMultipartUpload request, but has not yet been completed or aborted. */
    listMultipartUploads: bindOperation(listMultipartUploadsOperation),
    /** Lists the annotations attached to an Amazon S3 object. Results are paginated, with a maximum of 1,000 annotations per object. Use the AnnotationPrefix parameter to filter the results by name prefix. This call returns one page. Use listObjectAnnotationsPages to read subsequent pages. */
    listObjectAnnotations: bindOperation(listObjectAnnotationsOperation),
    /** This operation is not supported for directory buckets. */
    listObjectVersions: bindOperation(listObjectVersionsOperation),
    /** This operation is not supported for directory buckets. */
    listObjects: bindOperation(listObjectsOperation),
    /** Returns some or all (up to 1,000) of the objects in a bucket with each request. You can use the request parameters as selection criteria to return a subset of the objects in a bucket. A 200 OK response can contain valid or invalid XML. Make sure to design your application to parse the contents of the response and handle it appropriately. For more information about listing objects, see Listing object keys programmatically in the Amazon S3 User Guide. To get a list of your buckets, see ListBuckets. This call returns one page. Use listObjectsV2Pages to read subsequent pages. */
    listObjectsV2: bindOperation(listObjectsV2Operation),
    /** Lists the parts that have been uploaded for a specific multipart upload. This call returns one page. Use listPartsPages to read subsequent pages. */
    listParts: bindOperation(listPartsOperation),
    /** Sets the attribute-based access control (ABAC) property of the general purpose bucket. You must have s3:PutBucketABAC permission to perform this action. When you enable ABAC, you can use tags for access control on your buckets. Additionally, when ABAC is enabled, you must use the TagResource and UntagResource actions to manage tags on your buckets. You can nolonger use the PutBucketTagging and DeleteBucketTagging actions to tag your bucket. For more information, see Enabling ABAC in general purpose buckets. Success means AWS accepted the request. */
    putBucketAbac: bindOperation(putBucketAbacOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketAccelerateConfiguration: bindOperation(
      putBucketAccelerateConfigurationOperation,
    ),
    /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. Success means AWS accepted the request. */
    putBucketAcl: bindOperation(putBucketAclOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketAnalyticsConfiguration: bindOperation(
      putBucketAnalyticsConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketCors: bindOperation(putBucketCorsOperation),
    /** This operation configures default encryption and Amazon S3 Bucket Keys for an existing bucket. You can also block encryption types using this operation. Success means AWS accepted the request. */
    putBucketEncryption: bindOperation(putBucketEncryptionOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketIntelligentTieringConfiguration: bindOperation(
      putBucketIntelligentTieringConfigurationOperation,
    ),
    /** This implementation of the PUT action adds an S3 Inventory configuration (identified by the inventory ID) to the bucket. You can have up to 1,000 inventory configurations per bucket. Success means AWS accepted the request. */
    putBucketInventoryConfiguration: bindOperation(
      putBucketInventoryConfigurationOperation,
    ),
    /** Creates a new lifecycle configuration for the bucket or replaces an existing lifecycle configuration. Keep in mind that this will overwrite an existing lifecycle configuration, so if you want to retain any configuration details, they must be included in the new lifecycle configuration. For information about lifecycle configuration, see Managing your storage lifecycle. */
    putBucketLifecycleConfiguration: bindOperation(
      putBucketLifecycleConfigurationOperation,
    ),
    /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. Success means AWS accepted the request. */
    putBucketLogging: bindOperation(putBucketLoggingOperation),
    /** Sets a metrics configuration (specified by the metrics configuration ID) for the bucket. You can have up to 1,000 metrics configurations per bucket. If you're updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don't include the elements you want to keep, they are erased. Success means AWS accepted the request. */
    putBucketMetricsConfiguration: bindOperation(
      putBucketMetricsConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketNotificationConfiguration: bindOperation(
      putBucketNotificationConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketOwnershipControls: bindOperation(
      putBucketOwnershipControlsOperation,
    ),
    /** Applies an Amazon S3 bucket policy to an Amazon S3 bucket. Success means AWS accepted the request. */
    putBucketPolicy: bindOperation(putBucketPolicyOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketReplication: bindOperation(putBucketReplicationOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketRequestPayment: bindOperation(putBucketRequestPaymentOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketTagging: bindOperation(putBucketTaggingOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketVersioning: bindOperation(putBucketVersioningOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketWebsite: bindOperation(putBucketWebsiteOperation),
    /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
    putObject: bindOperation(putObjectOperation),
    /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
    putObjectAcl: bindOperation(putObjectAclOperation),
    /** Attaches an annotation to an Amazon S3 object. An annotation is a named payload of 1 byte to 1 MiB that you can associate with a specific object or object version. Each object can have up to 1,000 annotations. */
    putObjectAnnotation: bindOperation(putObjectAnnotationOperation),
    /** This operation is not supported for directory buckets. */
    putObjectLegalHold: bindOperation(putObjectLegalHoldOperation),
    /** This operation is not supported for directory buckets. */
    putObjectLockConfiguration: bindOperation(
      putObjectLockConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. */
    putObjectRetention: bindOperation(putObjectRetentionOperation),
    /** This operation is not supported for directory buckets. */
    putObjectTagging: bindOperation(putObjectTaggingOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putPublicAccessBlock: bindOperation(putPublicAccessBlockOperation),
    /** Renames an existing object in a directory bucket that uses the S3 Express One Zone storage class. You can use RenameObject by specifying an existing object’s name as the source and the new name of the object as the destination within the same directory bucket. */
    renameObject: bindOperation(renameObjectOperation),
    /** This operation is not supported for directory buckets. */
    restoreObject: bindOperation(restoreObjectOperation),
    /** This operation is not supported for directory buckets. Reading the stream starts the request. Stop reading to release the response. */
    selectObjectContent: bindEventStreamOperation(
      selectObjectContentOperation,
      Schema.Union([
        Schema.Struct({
          eventType: Schema.Literal("Records"),
          payload:
            SelectObjectContentOutput.fields.Payload.schema.members[0].fields
              .Records.fields.Payload.schema,
        }),
        Schema.Struct({
          eventType: Schema.Literal("Stats"),
          payload: awsRestXmlEventPayload(
            Schema.Struct({
              Stats: Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(
                      SelectObjectContentOutput.fields.Payload.schema.members[1]
                        .fields.Stats.fields.Details.schema,
                    ),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                SelectObjectContentOutput.fields.Payload.schema.members[1].fields.Stats.fields.Details.schema.mapFields(
                  Fx.Struct.evolve({
                    BytesScanned: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    BytesProcessed: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    BytesReturned: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            }).pipe(
              Schema.decodeTo(
                SelectObjectContentOutput.fields.Payload.schema.members[1]
                  .fields.Stats.fields.Details.schema,
                Fx.SchemaTransformation.transform({
                  decode: ({ Stats: content }) => content,
                  encode: (content) => ({
                    Stats: content,
                  }),
                }),
              ),
            ),
          ),
        }),
        Schema.Struct({
          eventType: Schema.Literal("Progress"),
          payload: awsRestXmlEventPayload(
            Schema.Struct({
              Progress: Schema.Union([
                Schema.Literal("").pipe(
                  Schema.decodeTo(
                    Schema.toType(
                      SelectObjectContentOutput.fields.Payload.schema.members[2]
                        .fields.Progress.fields.Details.schema,
                    ),
                    Fx.SchemaTransformation.transform({
                      decode: () => ({}),
                      encode: () => "",
                    }),
                  ),
                ),
                SelectObjectContentOutput.fields.Payload.schema.members[2].fields.Progress.fields.Details.schema.mapFields(
                  Fx.Struct.evolve({
                    BytesScanned: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    BytesProcessed: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    BytesReturned: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                  }),
                ),
              ]),
            }).pipe(
              Schema.decodeTo(
                SelectObjectContentOutput.fields.Payload.schema.members[2]
                  .fields.Progress.fields.Details.schema,
                Fx.SchemaTransformation.transform({
                  decode: ({ Progress: content }) => content,
                  encode: (content) => ({
                    Progress: content,
                  }),
                }),
              ),
            ),
          ),
        }),
        Schema.Struct({
          eventType: Schema.Literal("Cont"),
          payload: Schema.Uint8Array,
        }),
        Schema.Struct({
          eventType: Schema.Literal("End"),
          payload: Schema.Uint8Array,
        }),
      ]).pipe(Schema.toTaggedUnion("eventType")),
    ),
    /** Updates the annotation table configuration for an Amazon S3 bucket's metadata configuration. Use this operation to enable or disable the annotation table, or to update its associated IAM role. Success means AWS accepted the request. */
    updateBucketMetadataAnnotationTableConfiguration: bindOperation(
      updateBucketMetadataAnnotationTableConfigurationOperation,
    ),
    /** Enables or disables a live inventory table for an S3 Metadata configuration on a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
    updateBucketMetadataInventoryTableConfiguration: bindOperation(
      updateBucketMetadataInventoryTableConfigurationOperation,
    ),
    /** Enables or disables journal table record expiration for an S3 Metadata configuration on a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
    updateBucketMetadataJournalTableConfiguration: bindOperation(
      updateBucketMetadataJournalTableConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets or Amazon S3 on Outposts buckets. */
    updateObjectEncryption: bindOperation(updateObjectEncryptionOperation),
    /** Uploads a part in a multipart upload. */
    uploadPart: bindOperation(uploadPartOperation),
    /** Uploads a part by copying data from an existing object as data source. To specify the data source, you add the request header x-amz-copy-source in your request. To specify a byte range, you add the request header x-amz-copy-source-range in your request. */
    uploadPartCopy: bindOperation(uploadPartCopyOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    writeGetObjectResponse: bindOperation(writeGetObjectResponseOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBucketsPages: bindOperationPages(listBucketsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDirectoryBucketsPages: bindOperationPages(
      listDirectoryBucketsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listObjectAnnotationsPages: bindOperationPages(
      listObjectAnnotationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listObjectsV2Pages: bindOperationPages(listObjectsV2Operation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPartsPages: bindOperationPages(listPartsOperation),
  };
});
