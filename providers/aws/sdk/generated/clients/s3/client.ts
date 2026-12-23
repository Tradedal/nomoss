import {
  awsRestXmlDocument,
  awsRestXmlPayload,
  awsRestXmlRequest,
  awsRestXmlStructuredEvent,
  readRestXmlErrorDocument,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
  awsSessionOperationClient as AwsSessionClient,
  awsPrefixHeaders,
} from "@nomoss/aws-sdk-core/http-client";
import { all, gen, map } from "effect/Effect";
import { flow } from "effect/Function";
import {
  asText,
  asUint8Array,
  Empty,
  encodeToWithHeaders,
  StreamUint8Array,
  WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  decodeTo,
  encodeKeys,
  encodeTo,
  String as FxSchema_String,
  Uint8Array as FxSchema_Uint8Array,
  Literal,
  optionalKey,
  Struct,
  toCodecStringTree,
  toTaggedUnion,
  toType,
  Union,
} from "effect/Schema";
import {
  transform as FxSchemaGetter_transform,
  forbidden,
  forbiddenEncoding,
} from "effect/SchemaGetter";
import { transform } from "effect/SchemaTransformation";
import { assign, pick, renameKeys } from "effect/Struct";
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
  GetBucketDefaultStorageClassOutput,
  GetBucketDefaultStorageClassRequest,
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
  GetPartOutput,
  GetPartRequest,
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
  NoSuchPart,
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
  PutBucketDefaultStorageClassRequest,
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
  RecordsEvent,
  RenameObjectRequest,
  RestoreObjectOutput,
  RestoreObjectRequest,
  ProgressEvent as Schemas_ProgressEvent,
  SelectObjectContentRequest,
  StatsEvent,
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
import {
  s3Service,
  s3ServiceRoute1,
  s3ServiceRoute2,
  s3ServiceRoute3,
  s3ServiceRoute4,
  s3ServiceRoute5,
  s3ServiceRoute6,
  s3ServiceRoute7,
} from "./service.js";

const s3ErrorNoSuchUpload = {
  name: "NoSuchUpload",
  retryable: null,
  schema: NoSuchUpload,
};

const s3ErrorObjectNotInActiveTierError = {
  name: "ObjectNotInActiveTierError",
  retryable: null,
  schema: ObjectNotInActiveTierError,
};

const s3ErrorBucketAlreadyExists = {
  name: "BucketAlreadyExists",
  retryable: null,
  schema: BucketAlreadyExists,
};

const s3ErrorBucketAlreadyOwnedByYou = {
  name: "BucketAlreadyOwnedByYou",
  retryable: null,
  schema: BucketAlreadyOwnedByYou,
};

const s3ErrorNoSuchBucket = {
  name: "NoSuchBucket",
  retryable: null,
  schema: NoSuchBucket,
};

const s3ErrorNoSuchKey = {
  name: "NoSuchKey",
  retryable: null,
  schema: NoSuchKey,
};

const s3ErrorInvalidObjectState = {
  name: "InvalidObjectState",
  retryable: null,
  schema: InvalidObjectState,
};

const s3ErrorNoSuchAnnotation = {
  name: "NoSuchAnnotation",
  retryable: null,
  schema: NoSuchAnnotation,
};

const s3ErrorNoSuchPart = {
  name: "NoSuchPart",
  retryable: null,
  schema: NoSuchPart,
};

const s3ErrorNotFound = {
  name: "NotFound",
  retryable: null,
  schema: NotFound,
};

const s3ErrorInvalidPrefix = {
  name: "InvalidPrefix",
  retryable: null,
  schema: InvalidPrefix,
};

const s3ErrorEncryptionTypeMismatch = {
  name: "EncryptionTypeMismatch",
  retryable: null,
  schema: EncryptionTypeMismatch,
};

const s3ErrorInvalidRequest = {
  name: "InvalidRequest",
  retryable: null,
  schema: InvalidRequest,
};

const s3ErrorInvalidWriteOffset = {
  name: "InvalidWriteOffset",
  retryable: null,
  schema: InvalidWriteOffset,
};

const s3ErrorTooManyParts = {
  name: "TooManyParts",
  retryable: null,
  schema: TooManyParts,
};

const s3ErrorAnnotationLimitExceeded = {
  name: "AnnotationLimitExceeded",
  retryable: null,
  schema: AnnotationLimitExceeded,
};

const s3ErrorAnnotationNameTooLong = {
  name: "AnnotationNameTooLong",
  retryable: null,
  schema: AnnotationNameTooLong,
};

const s3ErrorInvalidAnnotationName = {
  name: "InvalidAnnotationName",
  retryable: null,
  schema: InvalidAnnotationName,
};

const s3ErrorUnsupportedMediaType = {
  name: "UnsupportedMediaType",
  retryable: null,
  schema: UnsupportedMediaType,
};

const s3ErrorIdempotencyParameterMismatch = {
  name: "IdempotencyParameterMismatch",
  retryable: null,
  schema: IdempotencyParameterMismatch,
};

const s3ErrorObjectAlreadyInActiveTierError = {
  name: "ObjectAlreadyInActiveTierError",
  retryable: null,
  schema: ObjectAlreadyInActiveTierError,
};

const s3ErrorAccessDenied = {
  name: "AccessDenied",
  retryable: null,
  schema: AccessDenied,
};

const abortMultipartUploadOperation = () =>
  ({
    name: "AbortMultipartUpload",
    greedyLabelIndex: 1,
    method: "DELETE",
    path: "/:Bucket/:Key",
    requestFields: {
      params: AbortMultipartUploadRequest.mapFields(pick(["Bucket", "Key"])),
      query: AbortMultipartUploadRequest.mapFields(pick(["UploadId"])).pipe(
        encodeKeys({
          UploadId: "uploadId",
        }),
      ),
      headers: AbortMultipartUploadRequest.mapFields(
        pick(["IfMatchInitiatedTime", "RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: AbortMultipartUploadRequest,
    output: Struct({
      body: Empty(204),
      headers: toCodecStringTree(
        AbortMultipartUploadOutput.mapFields(
          pick(["RequestCharged", "VersionId"]),
        ).pipe(
          encodeKeys({
            RequestCharged: "x-amz-request-charged",
            VersionId: "x-amz-version-id",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(AbortMultipartUploadOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [s3ErrorNoSuchUpload],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const completeMultipartUploadOperation = () =>
  ({
    name: "CompleteMultipartUpload",
    greedyLabelIndex: 1,
    method: "POST",
    path: "/:Bucket/:Key",
    requestFields: {
      params: CompleteMultipartUploadRequest.mapFields(pick(["Bucket", "Key"])),
      query: CompleteMultipartUploadRequest.mapFields(pick(["UploadId"])).pipe(
        encodeKeys({
          UploadId: "uploadId",
        }),
      ),
      headers: CompleteMultipartUploadRequest.mapFields(
        pick([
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
        encodeKeys({
          ChecksumSHA1: "x-amz-checksum-sha1",
          ChecksumSHA512: "x-amz-checksum-sha512",
          ChecksumXXHASH3: "x-amz-checksum-xxhash3",
          IfMatch: "If-Match",
          ChecksumType: "x-amz-checksum-type",
          ChecksumSHA256: "x-amz-checksum-sha256",
          SSECustomerAlgorithm:
            "x-amz-server-side-encryption-customer-algorithm",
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
      payload: awsRestXmlRequest(
        CompleteMultipartUploadRequest.mapFields(pick(["MultipartUpload"])),
        CompleteMultipartUploadRequest.fields.MultipartUpload,
        {
          name: "CompleteMultipartUpload",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.MultipartUpload,
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: CompleteMultipartUploadRequest,
    output: CompleteMultipartUploadOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CompleteMultipartUploadResult",
            CompleteMultipartUploadOutput.xmlFields([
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
          headers: {
            "x-amz-version-id": toCodecStringTree(
              CompleteMultipartUploadOutput.fields.VersionId,
            ),
            "x-amz-expiration": toCodecStringTree(
              CompleteMultipartUploadOutput.fields.Expiration,
            ),
            "x-amz-server-side-encryption-bucket-key-enabled":
              toCodecStringTree(
                CompleteMultipartUploadOutput.fields.BucketKeyEnabled,
              ),
            "x-amz-request-charged": toCodecStringTree(
              CompleteMultipartUploadOutput.fields.RequestCharged,
            ),
            "x-amz-server-side-encryption": toCodecStringTree(
              CompleteMultipartUploadOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-aws-kms-key-id": toCodecStringTree(
              CompleteMultipartUploadOutput.fields.SSEKMSKeyId,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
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
            body: pick(value, [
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
            headers: renameKeys(value, {
              VersionId: "x-amz-version-id",
              Expiration: "x-amz-expiration",
              BucketKeyEnabled:
                "x-amz-server-side-encryption-bucket-key-enabled",
              RequestCharged: "x-amz-request-charged",
              ServerSideEncryption: "x-amz-server-side-encryption",
              SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            }),
          }),
        },
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const copyObjectOperation = () =>
  ({
    name: "CopyObject",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestFields: {
      params: CopyObjectRequest.mapFields(pick(["Bucket", "Key"])),
      headers: awsPrefixHeaders(
        CopyObjectRequest,
        {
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
          CopySourceIfUnmodifiedSince: "x-amz-copy-source-if-unmodified-since",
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
          Expires: "Expires",
          RequestPayer: "x-amz-request-payer",
          ObjectLockRetainUntilDate: "x-amz-object-lock-retain-until-date",
          GrantWriteACP: "x-amz-grant-write-acp",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
          CopySource: "x-amz-copy-source",
          WebsiteRedirectLocation: "x-amz-website-redirect-location",
        },
        "Metadata",
        "x-amz-meta-",
      ),
    },
    restXml: {
      query: {
        "x-id": "CopyObject",
      },
      successBody: "application/xml",
      status: 200,
    },
    input: CopyObjectRequest,
    output: CopyObjectOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CopyObjectResult",
            "CopyObjectResult",
            CopyObjectOutput.mapFields(pick(["CopyObjectResult"])),
            false,
          ),
          headers: {
            "x-amz-version-id": toCodecStringTree(
              CopyObjectOutput.fields.VersionId,
            ),
            "x-amz-server-side-encryption-customer-algorithm":
              toCodecStringTree(CopyObjectOutput.fields.SSECustomerAlgorithm),
            "x-amz-server-side-encryption-bucket-key-enabled":
              toCodecStringTree(CopyObjectOutput.fields.BucketKeyEnabled),
            "x-amz-request-charged": toCodecStringTree(
              CopyObjectOutput.fields.RequestCharged,
            ),
            "x-amz-copy-source-version-id": toCodecStringTree(
              CopyObjectOutput.fields.CopySourceVersionId,
            ),
            "x-amz-server-side-encryption-context": toCodecStringTree(
              CopyObjectOutput.fields.SSEKMSEncryptionContext,
            ),
            "x-amz-expiration": toCodecStringTree(
              CopyObjectOutput.fields.Expiration,
            ),
            "x-amz-server-side-encryption": toCodecStringTree(
              CopyObjectOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-customer-key-md5": toCodecStringTree(
              CopyObjectOutput.fields.SSECustomerKeyMD5,
            ),
            "x-amz-server-side-encryption-aws-kms-key-id": toCodecStringTree(
              CopyObjectOutput.fields.SSEKMSKeyId,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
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
            body: pick(value, ["CopyObjectResult"]),
            headers: renameKeys(value, {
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
    errors: [s3ErrorObjectNotInActiveTierError],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const createBucketOperation = () =>
  ({
    name: "CreateBucket",
    method: "PUT",
    path: "/:Bucket",
    requestFields: {
      params: CreateBucketRequest.mapFields(pick(["Bucket"])),
      headers: CreateBucketRequest.mapFields(
        pick([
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
        encodeKeys({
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
      payload: awsRestXmlRequest(
        CreateBucketRequest.mapFields(pick(["CreateBucketConfiguration"])),
        CreateBucketRequest.fields.CreateBucketConfiguration,
        {
          name: "CreateBucketConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.CreateBucketConfiguration,
      ),
    },
    restXml: {
      query: {},
      successBody: "headers",
      status: 200,
    },
    input: CreateBucketRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        CreateBucketOutput.mapFields(pick(["BucketArn", "Location"])).pipe(
          encodeKeys({
            BucketArn: "x-amz-bucket-arn",
            Location: "location",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(CreateBucketOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [s3ErrorBucketAlreadyExists, s3ErrorBucketAlreadyOwnedByYou],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const createBucketMetadataConfigurationOperation = () =>
  ({
    name: "CreateBucketMetadataConfiguration",
    method: "POST",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: CreateBucketMetadataConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: CreateBucketMetadataConfigurationRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateBucketMetadataConfigurationRequest.mapFields(
          pick(["MetadataConfiguration"]),
        ),
        CreateBucketMetadataConfigurationRequest.fields.MetadataConfiguration,
        {
          name: "MetadataConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.MetadataConfiguration,
      ),
    },
    restXml: {
      query: {
        metadataConfiguration: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: CreateBucketMetadataConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const createBucketMetadataTableConfigurationOperation = () =>
  ({
    name: "CreateBucketMetadataTableConfiguration",
    method: "POST",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: CreateBucketMetadataTableConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: CreateBucketMetadataTableConfigurationRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        CreateBucketMetadataTableConfigurationRequest.mapFields(
          pick(["MetadataTableConfiguration"]),
        ),
        CreateBucketMetadataTableConfigurationRequest.fields
          .MetadataTableConfiguration,
        {
          name: "MetadataTableConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.MetadataTableConfiguration,
      ),
    },
    restXml: {
      query: {
        metadataTable: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: CreateBucketMetadataTableConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const createMultipartUploadOperation = () =>
  ({
    name: "CreateMultipartUpload",
    greedyLabelIndex: 1,
    method: "POST",
    path: "/:Bucket/:Key",
    requestFields: {
      params: CreateMultipartUploadRequest.mapFields(pick(["Bucket", "Key"])),
      headers: awsPrefixHeaders(
        CreateMultipartUploadRequest,
        {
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
          Expires: "Expires",
          RequestPayer: "x-amz-request-payer",
          ObjectLockRetainUntilDate: "x-amz-object-lock-retain-until-date",
          GrantWriteACP: "x-amz-grant-write-acp",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
          WebsiteRedirectLocation: "x-amz-website-redirect-location",
        },
        "Metadata",
        "x-amz-meta-",
      ),
    },
    restXml: {
      query: {
        uploads: "",
      },
      successBody: "application/xml",
      status: 200,
    },
    input: CreateMultipartUploadRequest,
    output: CreateMultipartUploadOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "InitiateMultipartUploadResult",
            CreateMultipartUploadOutput.xmlFields([
              "UploadId",
              "Bucket",
              "Key",
            ]),
          ),
          headers: {
            "x-amz-version-id": toCodecStringTree(
              CreateMultipartUploadOutput.fields.VersionId,
            ),
            "x-amz-abort-rule-id": toCodecStringTree(
              CreateMultipartUploadOutput.fields.AbortRuleId,
            ),
            "x-amz-checksum-algorithm": toCodecStringTree(
              CreateMultipartUploadOutput.fields.ChecksumAlgorithm,
            ),
            "x-amz-abort-date": toCodecStringTree(
              CreateMultipartUploadOutput.fields.AbortDate,
            ),
            "x-amz-checksum-type": toCodecStringTree(
              CreateMultipartUploadOutput.fields.ChecksumType,
            ),
            "x-amz-server-side-encryption-customer-algorithm":
              toCodecStringTree(
                CreateMultipartUploadOutput.fields.SSECustomerAlgorithm,
              ),
            "x-amz-server-side-encryption-bucket-key-enabled":
              toCodecStringTree(
                CreateMultipartUploadOutput.fields.BucketKeyEnabled,
              ),
            "x-amz-request-charged": toCodecStringTree(
              CreateMultipartUploadOutput.fields.RequestCharged,
            ),
            "x-amz-server-side-encryption-context": toCodecStringTree(
              CreateMultipartUploadOutput.fields.SSEKMSEncryptionContext,
            ),
            "x-amz-server-side-encryption": toCodecStringTree(
              CreateMultipartUploadOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-customer-key-md5": toCodecStringTree(
              CreateMultipartUploadOutput.fields.SSECustomerKeyMD5,
            ),
            "x-amz-server-side-encryption-aws-kms-key-id": toCodecStringTree(
              CreateMultipartUploadOutput.fields.SSEKMSKeyId,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-version-id": "VersionId",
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
            body: pick(value, ["UploadId", "Bucket", "Key"]),
            headers: renameKeys(value, {
              VersionId: "x-amz-version-id",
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
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const createSessionOperation = () =>
  ({
    name: "CreateSession",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: CreateSessionRequest.mapFields(pick(["Bucket"])),
      headers: CreateSessionRequest.mapFields(
        pick([
          "BucketKeyEnabled",
          "SessionMode",
          "SSEKMSEncryptionContext",
          "ServerSideEncryption",
          "SSEKMSKeyId",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: CreateSessionRequest,
    output: CreateSessionOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateSessionResult",
            CreateSessionOutput.xmlFields(["Credentials"]),
          ),
          headers: {
            "x-amz-server-side-encryption-bucket-key-enabled":
              toCodecStringTree(CreateSessionOutput.fields.BucketKeyEnabled),
            "x-amz-server-side-encryption-context": toCodecStringTree(
              CreateSessionOutput.fields.SSEKMSEncryptionContext,
            ),
            "x-amz-server-side-encryption": toCodecStringTree(
              CreateSessionOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-aws-kms-key-id": toCodecStringTree(
              CreateSessionOutput.fields.SSEKMSKeyId,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-server-side-encryption-bucket-key-enabled":
                  "BucketKeyEnabled",
                "x-amz-server-side-encryption-context":
                  "SSEKMSEncryptionContext",
                "x-amz-server-side-encryption": "ServerSideEncryption",
                "x-amz-server-side-encryption-aws-kms-key-id": "SSEKMSKeyId",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Credentials"]),
            headers: renameKeys(value, {
              BucketKeyEnabled:
                "x-amz-server-side-encryption-bucket-key-enabled",
              SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
              ServerSideEncryption: "x-amz-server-side-encryption",
              SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            }),
          }),
        },
      ),
    ),
    errors: [s3ErrorNoSuchBucket],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketOperation = () =>
  ({
    name: "DeleteBucket",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 204,
    },
    input: DeleteBucketRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketAnalyticsConfigurationOperation = () =>
  ({
    name: "DeleteBucketAnalyticsConfiguration",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketAnalyticsConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: DeleteBucketAnalyticsConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: DeleteBucketAnalyticsConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketAnalyticsConfigurationRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketCorsOperation = () =>
  ({
    name: "DeleteBucketCors",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketCorsRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketCorsRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketCorsRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketEncryptionOperation = () =>
  ({
    name: "DeleteBucketEncryption",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketEncryptionRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketEncryptionRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketEncryptionRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketIntelligentTieringConfigurationOperation = () =>
  ({
    name: "DeleteBucketIntelligentTieringConfiguration",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketIntelligentTieringConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: DeleteBucketIntelligentTieringConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: DeleteBucketIntelligentTieringConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketIntelligentTieringConfigurationRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketInventoryConfigurationOperation = () =>
  ({
    name: "DeleteBucketInventoryConfiguration",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketInventoryConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: DeleteBucketInventoryConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: DeleteBucketInventoryConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketInventoryConfigurationRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketLifecycleOperation = () =>
  ({
    name: "DeleteBucketLifecycle",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketLifecycleRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketLifecycleRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketLifecycleRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketMetadataConfigurationOperation = () =>
  ({
    name: "DeleteBucketMetadataConfiguration",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketMetadataConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: DeleteBucketMetadataConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketMetadataConfigurationRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketMetadataTableConfigurationOperation = () =>
  ({
    name: "DeleteBucketMetadataTableConfiguration",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketMetadataTableConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: DeleteBucketMetadataTableConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketMetadataTableConfigurationRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketMetricsConfigurationOperation = () =>
  ({
    name: "DeleteBucketMetricsConfiguration",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketMetricsConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: DeleteBucketMetricsConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: DeleteBucketMetricsConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketMetricsConfigurationRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketOwnershipControlsOperation = () =>
  ({
    name: "DeleteBucketOwnershipControls",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketOwnershipControlsRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketOwnershipControlsRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketOwnershipControlsRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketPolicyOperation = () =>
  ({
    name: "DeleteBucketPolicy",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketPolicyRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketPolicyRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketPolicyRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketReplicationOperation = () =>
  ({
    name: "DeleteBucketReplication",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketReplicationRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketReplicationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketReplicationRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketTaggingOperation = () =>
  ({
    name: "DeleteBucketTagging",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketTaggingRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketTaggingRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketTaggingRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteBucketWebsiteOperation = () =>
  ({
    name: "DeleteBucketWebsite",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeleteBucketWebsiteRequest.mapFields(pick(["Bucket"])),
      headers: DeleteBucketWebsiteRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteBucketWebsiteRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteObjectOperation = () =>
  ({
    name: "DeleteObject",
    greedyLabelIndex: 1,
    method: "DELETE",
    path: "/:Bucket/:Key",
    requestFields: {
      params: DeleteObjectRequest.mapFields(pick(["Bucket", "Key"])),
      query: DeleteObjectRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: DeleteObjectRequest.mapFields(
        pick([
          "IfMatchLastModifiedTime",
          "IfMatch",
          "MFA",
          "BypassGovernanceRetention",
          "RequestPayer",
          "IfMatchSize",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteObjectRequest,
    output: Struct({
      body: Empty(204),
      headers: toCodecStringTree(
        DeleteObjectOutput.mapFields(
          pick(["DeleteMarker", "VersionId", "RequestCharged"]),
        ).pipe(
          encodeKeys({
            DeleteMarker: "x-amz-delete-marker",
            VersionId: "x-amz-version-id",
            RequestCharged: "x-amz-request-charged",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(DeleteObjectOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteObjectAnnotationOperation = () =>
  ({
    name: "DeleteObjectAnnotation",
    greedyLabelIndex: 1,
    method: "DELETE",
    path: "/:Bucket/:Key",
    requestFields: {
      params: DeleteObjectAnnotationRequest.mapFields(pick(["Bucket", "Key"])),
      query: DeleteObjectAnnotationRequest.mapFields(
        pick(["VersionId", "AnnotationName"]),
      ).pipe(
        encodeKeys({
          VersionId: "versionId",
          AnnotationName: "annotationName",
        }),
      ),
      headers: DeleteObjectAnnotationRequest.mapFields(
        pick(["ObjectIfMatch", "RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteObjectAnnotationRequest,
    output: Struct({
      body: Empty(204),
      headers: toCodecStringTree(
        DeleteObjectAnnotationOutput.mapFields(
          pick(["RequestCharged", "ObjectVersionId"]),
        ).pipe(
          encodeKeys({
            RequestCharged: "x-amz-request-charged",
            ObjectVersionId: "x-amz-object-version-id",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(DeleteObjectAnnotationOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [s3ErrorNoSuchBucket, s3ErrorNoSuchKey],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteObjectTaggingOperation = () =>
  ({
    name: "DeleteObjectTagging",
    greedyLabelIndex: 1,
    method: "DELETE",
    path: "/:Bucket/:Key",
    requestFields: {
      params: DeleteObjectTaggingRequest.mapFields(pick(["Bucket", "Key"])),
      query: DeleteObjectTaggingRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: DeleteObjectTaggingRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeleteObjectTaggingRequest,
    output: Struct({
      body: Empty(204),
      headers: toCodecStringTree(
        DeleteObjectTaggingOutput.mapFields(pick(["VersionId"])).pipe(
          encodeKeys({
            VersionId: "x-amz-version-id",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(DeleteObjectTaggingOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deleteObjectsOperation = () =>
  ({
    name: "DeleteObjects",
    method: "POST",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: DeleteObjectsRequest.mapFields(pick(["Bucket"])),
      headers: DeleteObjectsRequest.mapFields(
        pick([
          "ChecksumAlgorithm",
          "MFA",
          "BypassGovernanceRetention",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          MFA: "x-amz-mfa",
          BypassGovernanceRetention: "x-amz-bypass-governance-retention",
          RequestPayer: "x-amz-request-payer",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        DeleteObjectsRequest.mapFields(pick(["Delete"])),
        DeleteObjectsRequest.fields.Delete,
        {
          name: "Delete",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.Delete,
      ),
    },
    restXml: {
      query: {
        delete: "",
      },
      successBody: "application/xml",
      status: 200,
    },
    input: DeleteObjectsRequest,
    output: DeleteObjectsOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "DeleteResult",
            DeleteObjectsOutput.xmlFields(["Errors", "Deleted"]),
          ),
          headers: {
            "x-amz-request-charged": toCodecStringTree(
              DeleteObjectsOutput.fields.RequestCharged,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-request-charged": "RequestCharged",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Errors", "Deleted"]),
            headers: renameKeys(value, {
              RequestCharged: "x-amz-request-charged",
            }),
          }),
        },
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const deletePublicAccessBlockOperation = () =>
  ({
    name: "DeletePublicAccessBlock",
    method: "DELETE",
    path: "/:Bucket",
    requestFields: {
      params: DeletePublicAccessBlockRequest.mapFields(pick(["Bucket"])),
      headers: DeletePublicAccessBlockRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: DeletePublicAccessBlockRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketAbacOperation = () =>
  ({
    name: "GetBucketAbac",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketAbacRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketAbacRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketAbacRequest,
    output: awsRestXmlPayload(
      "AbacStatus",
      "AbacStatus",
      GetBucketAbacOutput.mapFields(pick(["AbacStatus"])),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketAccelerateConfigurationOperation = () =>
  ({
    name: "GetBucketAccelerateConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketAccelerateConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: GetBucketAccelerateConfigurationRequest.mapFields(
        pick(["RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketAccelerateConfigurationRequest,
    output: GetBucketAccelerateConfigurationOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "AccelerateConfiguration",
            GetBucketAccelerateConfigurationOutput.xmlFields(["Status"]),
          ),
          headers: {
            "x-amz-request-charged": toCodecStringTree(
              GetBucketAccelerateConfigurationOutput.fields.RequestCharged,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-request-charged": "RequestCharged",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Status"]),
            headers: renameKeys(value, {
              RequestCharged: "x-amz-request-charged",
            }),
          }),
        },
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketAclOperation = () =>
  ({
    name: "GetBucketAcl",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketAclRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketAclRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketAclRequest,
    output: awsRestXmlDocument("AccessControlPolicy", GetBucketAclOutput),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketAnalyticsConfigurationOperation = () =>
  ({
    name: "GetBucketAnalyticsConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketAnalyticsConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: GetBucketAnalyticsConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: GetBucketAnalyticsConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketAnalyticsConfigurationRequest,
    output: awsRestXmlPayload(
      "AnalyticsConfiguration",
      "AnalyticsConfiguration",
      GetBucketAnalyticsConfigurationOutput.mapFields(
        pick(["AnalyticsConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketCorsOperation = () =>
  ({
    name: "GetBucketCors",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketCorsRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketCorsRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketCorsRequest,
    output: awsRestXmlDocument("CORSConfiguration", GetBucketCorsOutput),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketDefaultStorageClassOperation = () =>
  ({
    name: "GetBucketDefaultStorageClass",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketDefaultStorageClassRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketDefaultStorageClassRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    },
    restXml: {
      query: {
        "default-storage-class": "",
      },
      successBody: "application/xml",
      status: 200,
    },
    input: GetBucketDefaultStorageClassRequest,
    output: awsRestXmlPayload(
      "DefaultStorageClassConfiguration",
      "DefaultStorageClassConfiguration",
      GetBucketDefaultStorageClassOutput.mapFields(
        pick(["DefaultStorageClassConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketEncryptionOperation = () =>
  ({
    name: "GetBucketEncryption",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketEncryptionRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketEncryptionRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketEncryptionRequest,
    output: awsRestXmlPayload(
      "ServerSideEncryptionConfiguration",
      "ServerSideEncryptionConfiguration",
      GetBucketEncryptionOutput.mapFields(
        pick(["ServerSideEncryptionConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketIntelligentTieringConfigurationOperation = () =>
  ({
    name: "GetBucketIntelligentTieringConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketIntelligentTieringConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: GetBucketIntelligentTieringConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: GetBucketIntelligentTieringConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketIntelligentTieringConfigurationRequest,
    output: awsRestXmlPayload(
      "IntelligentTieringConfiguration",
      "IntelligentTieringConfiguration",
      GetBucketIntelligentTieringConfigurationOutput.mapFields(
        pick(["IntelligentTieringConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketInventoryConfigurationOperation = () =>
  ({
    name: "GetBucketInventoryConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketInventoryConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: GetBucketInventoryConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: GetBucketInventoryConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketInventoryConfigurationRequest,
    output: awsRestXmlPayload(
      "InventoryConfiguration",
      "InventoryConfiguration",
      GetBucketInventoryConfigurationOutput.mapFields(
        pick(["InventoryConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketLifecycleConfigurationOperation = () =>
  ({
    name: "GetBucketLifecycleConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketLifecycleConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: GetBucketLifecycleConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketLifecycleConfigurationRequest,
    output: GetBucketLifecycleConfigurationOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "LifecycleConfiguration",
            GetBucketLifecycleConfigurationOutput.xmlFields(["Rules"]),
          ),
          headers: {
            "x-amz-transition-default-minimum-object-size": toCodecStringTree(
              GetBucketLifecycleConfigurationOutput.fields
                .TransitionDefaultMinimumObjectSize,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-transition-default-minimum-object-size":
                  "TransitionDefaultMinimumObjectSize",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Rules"]),
            headers: renameKeys(value, {
              TransitionDefaultMinimumObjectSize:
                "x-amz-transition-default-minimum-object-size",
            }),
          }),
        },
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketLocationOperation = () =>
  ({
    name: "GetBucketLocation",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketLocationRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketLocationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketLocationRequest,
    output: awsRestXmlPayload(
      "LocationConstraint",
      "LocationConstraint",
      GetBucketLocationOutput.mapFields(pick(["LocationConstraint"])),
      true,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketLoggingOperation = () =>
  ({
    name: "GetBucketLogging",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketLoggingRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketLoggingRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketLoggingRequest,
    output: awsRestXmlDocument("BucketLoggingStatus", GetBucketLoggingOutput),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketMetadataConfigurationOperation = () =>
  ({
    name: "GetBucketMetadataConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketMetadataConfigurationRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketMetadataConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketMetadataConfigurationRequest,
    output: awsRestXmlPayload(
      "GetBucketMetadataConfigurationResult",
      "GetBucketMetadataConfigurationResult",
      GetBucketMetadataConfigurationOutput.mapFields(
        pick(["GetBucketMetadataConfigurationResult"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketMetadataTableConfigurationOperation = () =>
  ({
    name: "GetBucketMetadataTableConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketMetadataTableConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: GetBucketMetadataTableConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketMetadataTableConfigurationRequest,
    output: awsRestXmlPayload(
      "GetBucketMetadataTableConfigurationResult",
      "GetBucketMetadataTableConfigurationResult",
      GetBucketMetadataTableConfigurationOutput.mapFields(
        pick(["GetBucketMetadataTableConfigurationResult"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketMetricsConfigurationOperation = () =>
  ({
    name: "GetBucketMetricsConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketMetricsConfigurationRequest.mapFields(pick(["Bucket"])),
      query: GetBucketMetricsConfigurationRequest.mapFields(pick(["Id"])).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: GetBucketMetricsConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketMetricsConfigurationRequest,
    output: awsRestXmlPayload(
      "MetricsConfiguration",
      "MetricsConfiguration",
      GetBucketMetricsConfigurationOutput.mapFields(
        pick(["MetricsConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketNotificationConfigurationOperation = () =>
  ({
    name: "GetBucketNotificationConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketNotificationConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: GetBucketNotificationConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketNotificationConfigurationRequest,
    output: awsRestXmlDocument(
      "NotificationConfiguration",
      NotificationConfiguration1,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketOwnershipControlsOperation = () =>
  ({
    name: "GetBucketOwnershipControls",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketOwnershipControlsRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketOwnershipControlsRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketOwnershipControlsRequest,
    output: awsRestXmlPayload(
      "OwnershipControls",
      "OwnershipControls",
      GetBucketOwnershipControlsOutput.mapFields(pick(["OwnershipControls"])),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketPolicyOperation = () =>
  ({
    name: "GetBucketPolicy",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketPolicyRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketPolicyRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    },
    restXml: {
      query: {
        policy: "",
      },
      successBody: "payload",
      status: 200,
    },
    input: GetBucketPolicyRequest,
    output: FxSchema_String.pipe(
      decodeTo(GetBucketPolicyOutput.mapFields(pick(["Policy"])), {
        decode: FxSchemaGetter_transform((body) => ({ Policy: body })),
        encode: forbiddenEncoding,
      }),
      asText({
        contentType: "text/plain",
      }),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketPolicyStatusOperation = () =>
  ({
    name: "GetBucketPolicyStatus",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketPolicyStatusRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketPolicyStatusRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketPolicyStatusRequest,
    output: awsRestXmlPayload(
      "PolicyStatus",
      "PolicyStatus",
      GetBucketPolicyStatusOutput.mapFields(pick(["PolicyStatus"])),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketReplicationOperation = () =>
  ({
    name: "GetBucketReplication",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketReplicationRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketReplicationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketReplicationRequest,
    output: awsRestXmlPayload(
      "ReplicationConfiguration",
      "ReplicationConfiguration",
      GetBucketReplicationOutput.mapFields(pick(["ReplicationConfiguration"])),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketRequestPaymentOperation = () =>
  ({
    name: "GetBucketRequestPayment",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketRequestPaymentRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketRequestPaymentRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketRequestPaymentRequest,
    output: awsRestXmlDocument(
      "RequestPaymentConfiguration",
      GetBucketRequestPaymentOutput,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketTaggingOperation = () =>
  ({
    name: "GetBucketTagging",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketTaggingRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketTaggingRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketTaggingRequest,
    output: awsRestXmlDocument("Tagging", GetBucketTaggingOutput),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketVersioningOperation = () =>
  ({
    name: "GetBucketVersioning",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketVersioningRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketVersioningRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketVersioningRequest,
    output: awsRestXmlDocument(
      "VersioningConfiguration",
      GetBucketVersioningOutput,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getBucketWebsiteOperation = () =>
  ({
    name: "GetBucketWebsite",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetBucketWebsiteRequest.mapFields(pick(["Bucket"])),
      headers: GetBucketWebsiteRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetBucketWebsiteRequest,
    output: awsRestXmlDocument("WebsiteConfiguration", GetBucketWebsiteOutput),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getObjectOperation = () =>
  ({
    name: "GetObject",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    requestFields: {
      params: GetObjectRequest.mapFields(pick(["Bucket", "Key"])),
      query: GetObjectRequest.mapFields(
        pick([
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
        encodeKeys({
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
        pick([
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
        encodeKeys({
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
    },
    input: GetObjectRequest,
    output: WithHeaders(
      StreamUint8Array(),
      awsPrefixHeaders(
        GetObjectOutput,
        {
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
        },
        "Metadata",
        "x-amz-meta-",
      ),
    ),
    errors: [s3ErrorInvalidObjectState, s3ErrorNoSuchKey],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getObjectAclOperation = () =>
  ({
    name: "GetObjectAcl",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    requestFields: {
      params: GetObjectAclRequest.mapFields(pick(["Bucket", "Key"])),
      query: GetObjectAclRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: GetObjectAclRequest.mapFields(
        pick(["RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetObjectAclRequest,
    output: GetObjectAclOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "AccessControlPolicy",
            GetObjectAclOutput.xmlFields(["Owner", "Grants"]),
          ),
          headers: {
            "x-amz-request-charged": toCodecStringTree(
              GetObjectAclOutput.fields.RequestCharged,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-request-charged": "RequestCharged",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Owner", "Grants"]),
            headers: renameKeys(value, {
              RequestCharged: "x-amz-request-charged",
            }),
          }),
        },
      ),
    ),
    errors: [s3ErrorNoSuchKey],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getObjectAnnotationOperation = () =>
  ({
    name: "GetObjectAnnotation",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    requestFields: {
      params: GetObjectAnnotationRequest.mapFields(pick(["Bucket", "Key"])),
      query: GetObjectAnnotationRequest.mapFields(
        pick(["VersionId", "AnnotationName"]),
      ).pipe(
        encodeKeys({
          VersionId: "versionId",
          AnnotationName: "annotationName",
        }),
      ),
      headers: GetObjectAnnotationRequest.mapFields(
        pick(["RequestPayer", "ChecksumMode", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetObjectAnnotationRequest,
    output: WithHeaders(
      StreamUint8Array(),
      toCodecStringTree(
        GetObjectAnnotationOutput.mapFields(
          pick([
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
          encodeKeys({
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
    errors: [s3ErrorNoSuchAnnotation, s3ErrorNoSuchBucket, s3ErrorNoSuchKey],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getObjectAttributesOperation = () =>
  ({
    name: "GetObjectAttributes",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    requestFields: {
      params: GetObjectAttributesRequest.mapFields(pick(["Bucket", "Key"])),
      query: GetObjectAttributesRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: GetObjectAttributesRequest.mapFields(
        pick([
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
        encodeKeys({
          SSECustomerAlgorithm:
            "x-amz-server-side-encryption-customer-algorithm",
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
    },
    input: GetObjectAttributesRequest,
    output: GetObjectAttributesOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "GetObjectAttributesResponse",
            GetObjectAttributesOutput.xmlFields([
              "ETag",
              "Checksum",
              "StorageClass",
              "ObjectSize",
              "ObjectParts",
            ]),
          ),
          headers: {
            "x-amz-delete-marker": toCodecStringTree(
              GetObjectAttributesOutput.fields.DeleteMarker,
            ),
            "last-modified": toCodecStringTree(
              GetObjectAttributesOutput.fields.LastModified,
            ),
            "x-amz-version-id": toCodecStringTree(
              GetObjectAttributesOutput.fields.VersionId,
            ),
            "x-amz-request-charged": toCodecStringTree(
              GetObjectAttributesOutput.fields.RequestCharged,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-delete-marker": "DeleteMarker",
                "last-modified": "LastModified",
                "x-amz-version-id": "VersionId",
                "x-amz-request-charged": "RequestCharged",
              }),
            ),
          encode: (value) => ({
            body: pick(value, [
              "ETag",
              "Checksum",
              "StorageClass",
              "ObjectSize",
              "ObjectParts",
            ]),
            headers: renameKeys(value, {
              DeleteMarker: "x-amz-delete-marker",
              LastModified: "last-modified",
              VersionId: "x-amz-version-id",
              RequestCharged: "x-amz-request-charged",
            }),
          }),
        },
      ),
    ),
    errors: [s3ErrorNoSuchKey],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getObjectLegalHoldOperation = () =>
  ({
    name: "GetObjectLegalHold",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    requestFields: {
      params: GetObjectLegalHoldRequest.mapFields(pick(["Bucket", "Key"])),
      query: GetObjectLegalHoldRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: GetObjectLegalHoldRequest.mapFields(
        pick(["RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetObjectLegalHoldRequest,
    output: awsRestXmlPayload(
      "LegalHold",
      "LegalHold",
      GetObjectLegalHoldOutput.mapFields(pick(["LegalHold"])),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getObjectLockConfigurationOperation = () =>
  ({
    name: "GetObjectLockConfiguration",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetObjectLockConfigurationRequest.mapFields(pick(["Bucket"])),
      headers: GetObjectLockConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetObjectLockConfigurationRequest,
    output: awsRestXmlPayload(
      "ObjectLockConfiguration",
      "ObjectLockConfiguration",
      GetObjectLockConfigurationOutput.mapFields(
        pick(["ObjectLockConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getObjectRetentionOperation = () =>
  ({
    name: "GetObjectRetention",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    requestFields: {
      params: GetObjectRetentionRequest.mapFields(pick(["Bucket", "Key"])),
      query: GetObjectRetentionRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: GetObjectRetentionRequest.mapFields(
        pick(["RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetObjectRetentionRequest,
    output: awsRestXmlPayload(
      "Retention",
      "Retention",
      GetObjectRetentionOutput.mapFields(pick(["Retention"])),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getObjectTaggingOperation = () =>
  ({
    name: "GetObjectTagging",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    requestFields: {
      params: GetObjectTaggingRequest.mapFields(pick(["Bucket", "Key"])),
      query: GetObjectTaggingRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: GetObjectTaggingRequest.mapFields(
        pick(["RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetObjectTaggingRequest,
    output: GetObjectTaggingOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "Tagging",
            GetObjectTaggingOutput.xmlFields(["TagSet"]),
          ),
          headers: {
            "x-amz-version-id": toCodecStringTree(
              GetObjectTaggingOutput.fields.VersionId,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-version-id": "VersionId",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["TagSet"]),
            headers: renameKeys(value, {
              VersionId: "x-amz-version-id",
            }),
          }),
        },
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getObjectTorrentOperation = () =>
  ({
    name: "GetObjectTorrent",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    requestFields: {
      params: GetObjectTorrentRequest.mapFields(pick(["Bucket", "Key"])),
      headers: GetObjectTorrentRequest.mapFields(
        pick(["RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetObjectTorrentRequest,
    output: WithHeaders(
      StreamUint8Array(),
      toCodecStringTree(
        GetObjectTorrentOutput.mapFields(pick(["RequestCharged"])).pipe(
          encodeKeys({
            RequestCharged: "x-amz-request-charged",
          }),
        ),
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getPartOperation = () =>
  ({
    name: "GetPart",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    requestFields: {
      params: GetPartRequest.mapFields(pick(["Bucket", "Key"])),
      query: GetPartRequest.mapFields(pick(["PartNumber", "UploadId"])).pipe(
        encodeKeys({
          PartNumber: "partNumber",
          UploadId: "uploadId",
        }),
      ),
      headers: GetPartRequest.mapFields(
        pick(["RequestPayer", "ChecksumMode", "Range", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          RequestPayer: "x-amz-request-payer",
          ChecksumMode: "x-amz-checksum-mode",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    },
    restXml: {
      query: {
        part: "",
      },
      successBody: "stream",
      status: 200,
    },
    input: GetPartRequest,
    output: WithHeaders(
      StreamUint8Array(),
      toCodecStringTree(
        GetPartOutput.mapFields(
          pick([
            "VersionId",
            "MultipartUploadStatus",
            "ContentRange",
            "StorageClass",
            "ChecksumSHA1",
            "ChecksumSHA512",
            "ChecksumXXHASH3",
            "ChecksumSHA256",
            "BucketKeyEnabled",
            "RequestCharged",
            "ChecksumXXHASH128",
            "ChecksumCRC64NVME",
            "ETag",
            "ChecksumCRC32C",
            "ChecksumCRC32",
            "ServerSideEncryption",
            "ContentLength",
            "ChecksumMD5",
            "SSEKMSKeyId",
            "AcceptRanges",
            "ChecksumXXHASH64",
          ]),
        ).pipe(
          encodeKeys({
            VersionId: "x-amz-version-id",
            MultipartUploadStatus: "x-amz-multipart-upload-status",
            ContentRange: "content-range",
            StorageClass: "x-amz-storage-class",
            ChecksumSHA1: "x-amz-checksum-sha1",
            ChecksumSHA512: "x-amz-checksum-sha512",
            ChecksumXXHASH3: "x-amz-checksum-xxhash3",
            ChecksumSHA256: "x-amz-checksum-sha256",
            BucketKeyEnabled: "x-amz-server-side-encryption-bucket-key-enabled",
            RequestCharged: "x-amz-request-charged",
            ChecksumXXHASH128: "x-amz-checksum-xxhash128",
            ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
            ETag: "etag",
            ChecksumCRC32C: "x-amz-checksum-crc32c",
            ChecksumCRC32: "x-amz-checksum-crc32",
            ServerSideEncryption: "x-amz-server-side-encryption",
            ContentLength: "content-length",
            ChecksumMD5: "x-amz-checksum-md5",
            SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
            AcceptRanges: "accept-ranges",
            ChecksumXXHASH64: "x-amz-checksum-xxhash64",
          }),
        ),
      ),
    ),
    errors: [
      s3ErrorInvalidObjectState,
      s3ErrorNoSuchBucket,
      s3ErrorNoSuchPart,
      s3ErrorNoSuchUpload,
    ],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const getPublicAccessBlockOperation = () =>
  ({
    name: "GetPublicAccessBlock",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: GetPublicAccessBlockRequest.mapFields(pick(["Bucket"])),
      headers: GetPublicAccessBlockRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetPublicAccessBlockRequest,
    output: awsRestXmlPayload(
      "PublicAccessBlockConfiguration",
      "PublicAccessBlockConfiguration",
      GetPublicAccessBlockOutput.mapFields(
        pick(["PublicAccessBlockConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const headBucketOperation = () =>
  ({
    name: "HeadBucket",
    method: "HEAD",
    path: "/:Bucket",
    requestFields: {
      params: HeadBucketRequest.mapFields(pick(["Bucket"])),
      headers: HeadBucketRequest.mapFields(pick(["ExpectedBucketOwner"])).pipe(
        encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "headers",
      status: 200,
    },
    input: HeadBucketRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        HeadBucketOutput.mapFields(
          pick([
            "AccessPointAlias",
            "BucketArn",
            "BucketLocationName",
            "BucketRegion",
            "BucketLocationType",
          ]),
        ).pipe(
          encodeKeys({
            AccessPointAlias: "x-amz-access-point-alias",
            BucketArn: "x-amz-bucket-arn",
            BucketLocationName: "x-amz-bucket-location-name",
            BucketRegion: "x-amz-bucket-region",
            BucketLocationType: "x-amz-bucket-location-type",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(HeadBucketOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [s3ErrorNotFound],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const headObjectOperation = () =>
  ({
    name: "HeadObject",
    greedyLabelIndex: 1,
    method: "HEAD",
    path: "/:Bucket/:Key",
    requestFields: {
      params: HeadObjectRequest.mapFields(pick(["Bucket", "Key"])),
      query: HeadObjectRequest.mapFields(
        pick([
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
        encodeKeys({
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
        pick([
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
        encodeKeys({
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
    },
    input: HeadObjectRequest,
    output: Struct({
      body: Empty(200),
      headers: awsPrefixHeaders(
        HeadObjectOutput,
        {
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
        },
        "Metadata",
        "x-amz-meta-",
      ),
    }).pipe(
      decodeTo(
        toType(HeadObjectOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [s3ErrorNotFound],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listBucketAnalyticsConfigurationsOperation = () =>
  ({
    name: "ListBucketAnalyticsConfigurations",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: ListBucketAnalyticsConfigurationsRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: ListBucketAnalyticsConfigurationsRequest.mapFields(
        pick(["ContinuationToken"]),
      ).pipe(
        encodeKeys({
          ContinuationToken: "continuation-token",
        }),
      ),
      headers: ListBucketAnalyticsConfigurationsRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListBucketAnalyticsConfigurationsRequest,
    output: awsRestXmlDocument(
      "ListBucketAnalyticsConfigurationResult",
      ListBucketAnalyticsConfigurationsOutput,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listBucketIntelligentTieringConfigurationsOperation = () =>
  ({
    name: "ListBucketIntelligentTieringConfigurations",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: ListBucketIntelligentTieringConfigurationsRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: ListBucketIntelligentTieringConfigurationsRequest.mapFields(
        pick(["ContinuationToken"]),
      ).pipe(
        encodeKeys({
          ContinuationToken: "continuation-token",
        }),
      ),
      headers: ListBucketIntelligentTieringConfigurationsRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListBucketIntelligentTieringConfigurationsRequest,
    output: awsRestXmlDocument(
      "ListBucketIntelligentTieringConfigurationsOutput",
      ListBucketIntelligentTieringConfigurationsOutput,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listBucketInventoryConfigurationsOperation = () =>
  ({
    name: "ListBucketInventoryConfigurations",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: ListBucketInventoryConfigurationsRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: ListBucketInventoryConfigurationsRequest.mapFields(
        pick(["ContinuationToken"]),
      ).pipe(
        encodeKeys({
          ContinuationToken: "continuation-token",
        }),
      ),
      headers: ListBucketInventoryConfigurationsRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListBucketInventoryConfigurationsRequest,
    output: awsRestXmlDocument(
      "ListInventoryConfigurationsResult",
      ListBucketInventoryConfigurationsOutput,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listBucketMetricsConfigurationsOperation = () =>
  ({
    name: "ListBucketMetricsConfigurations",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: ListBucketMetricsConfigurationsRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: ListBucketMetricsConfigurationsRequest.mapFields(
        pick(["ContinuationToken"]),
      ).pipe(
        encodeKeys({
          ContinuationToken: "continuation-token",
        }),
      ),
      headers: ListBucketMetricsConfigurationsRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListBucketMetricsConfigurationsRequest,
    output: awsRestXmlDocument(
      "ListMetricsConfigurationsResult",
      ListBucketMetricsConfigurationsOutput,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listBucketsOperation = () =>
  ({
    name: "ListBuckets",
    method: "GET",
    path: "/",
    pagination: {
      inputToken: "ContinuationToken",
      outputToken: "ContinuationToken",
    },
    requestFields: {
      query: ListBucketsRequest.mapFields(
        pick(["ContinuationToken", "BucketRegion", "Prefix", "MaxBuckets"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListBucketsRequest,
    output: awsRestXmlDocument("ListAllMyBucketsResult", ListBucketsOutput),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listDirectoryBucketsOperation = () =>
  ({
    name: "ListDirectoryBuckets",
    method: "GET",
    path: "/",
    pagination: {
      inputToken: "ContinuationToken",
      outputToken: "ContinuationToken",
    },
    requestFields: {
      query: ListDirectoryBucketsRequest.mapFields(
        pick(["ContinuationToken", "MaxDirectoryBuckets"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListDirectoryBucketsRequest,
    output: awsRestXmlDocument(
      "ListAllMyDirectoryBucketsResult",
      ListDirectoryBucketsOutput,
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listMultipartUploadsOperation = () =>
  ({
    name: "ListMultipartUploads",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: ListMultipartUploadsRequest.mapFields(pick(["Bucket"])),
      query: ListMultipartUploadsRequest.mapFields(
        pick([
          "UploadIdMarker",
          "Delimiter",
          "MaxUploads",
          "EncodingType",
          "Prefix",
          "KeyMarker",
        ]),
      ).pipe(
        encodeKeys({
          UploadIdMarker: "upload-id-marker",
          Delimiter: "delimiter",
          MaxUploads: "max-uploads",
          EncodingType: "encoding-type",
          Prefix: "prefix",
          KeyMarker: "key-marker",
        }),
      ),
      headers: ListMultipartUploadsRequest.mapFields(
        pick(["RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListMultipartUploadsRequest,
    output: ListMultipartUploadsOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "ListMultipartUploadsResult",
            ListMultipartUploadsOutput.xmlFields([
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
          headers: {
            "x-amz-request-charged": toCodecStringTree(
              ListMultipartUploadsOutput.fields.RequestCharged,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-request-charged": "RequestCharged",
              }),
            ),
          encode: (value) => ({
            body: pick(value, [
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
            headers: renameKeys(value, {
              RequestCharged: "x-amz-request-charged",
            }),
          }),
        },
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listObjectAnnotationsOperation = () =>
  ({
    name: "ListObjectAnnotations",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    pagination: {
      inputToken: "ContinuationToken",
      outputToken: "NextContinuationToken",
    },
    requestFields: {
      params: ListObjectAnnotationsRequest.mapFields(pick(["Bucket", "Key"])),
      query: ListObjectAnnotationsRequest.mapFields(
        pick([
          "VersionId",
          "ContinuationToken",
          "AnnotationPrefix",
          "MaxAnnotationResults",
        ]),
      ).pipe(
        encodeKeys({
          VersionId: "versionId",
          ContinuationToken: "continuation-token",
          AnnotationPrefix: "annotation-prefix",
          MaxAnnotationResults: "max-annotation-results",
        }),
      ),
      headers: ListObjectAnnotationsRequest.mapFields(
        pick(["RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListObjectAnnotationsRequest,
    output: ListObjectAnnotationsOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "ListObjectAnnotationsOutput",
            ListObjectAnnotationsOutput.xmlFields([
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
          headers: {
            "x-amz-request-charged": toCodecStringTree(
              ListObjectAnnotationsOutput.fields.RequestCharged,
            ),
            "x-amz-object-version-id": toCodecStringTree(
              ListObjectAnnotationsOutput.fields.ObjectVersionId,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-request-charged": "RequestCharged",
                "x-amz-object-version-id": "ObjectVersionId",
              }),
            ),
          encode: (value) => ({
            body: pick(value, [
              "NextContinuationToken",
              "Annotations",
              "ContinuationToken",
              "Bucket",
              "AnnotationCount",
              "AnnotationPrefix",
              "MaxAnnotationResults",
              "Key",
            ]),
            headers: renameKeys(value, {
              RequestCharged: "x-amz-request-charged",
              ObjectVersionId: "x-amz-object-version-id",
            }),
          }),
        },
      ),
    ),
    errors: [s3ErrorInvalidPrefix, s3ErrorNoSuchBucket, s3ErrorNoSuchKey],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listObjectVersionsOperation = () =>
  ({
    name: "ListObjectVersions",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: ListObjectVersionsRequest.mapFields(pick(["Bucket"])),
      query: ListObjectVersionsRequest.mapFields(
        pick([
          "VersionIdMarker",
          "Delimiter",
          "EncodingType",
          "Prefix",
          "MaxKeys",
          "KeyMarker",
        ]),
      ).pipe(
        encodeKeys({
          VersionIdMarker: "version-id-marker",
          Delimiter: "delimiter",
          EncodingType: "encoding-type",
          Prefix: "prefix",
          MaxKeys: "max-keys",
          KeyMarker: "key-marker",
        }),
      ),
      headers: ListObjectVersionsRequest.mapFields(
        pick([
          "OptionalObjectAttributes",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListObjectVersionsRequest,
    output: ListObjectVersionsOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "ListVersionsResult",
            ListObjectVersionsOutput.xmlFields([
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
          headers: {
            "x-amz-request-charged": toCodecStringTree(
              ListObjectVersionsOutput.fields.RequestCharged,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-request-charged": "RequestCharged",
              }),
            ),
          encode: (value) => ({
            body: pick(value, [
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
            headers: renameKeys(value, {
              RequestCharged: "x-amz-request-charged",
            }),
          }),
        },
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listObjectsOperation = () =>
  ({
    name: "ListObjects",
    method: "GET",
    path: "/:Bucket",
    requestFields: {
      params: ListObjectsRequest.mapFields(pick(["Bucket"])),
      query: ListObjectsRequest.mapFields(
        pick(["Delimiter", "EncodingType", "Marker", "Prefix", "MaxKeys"]),
      ).pipe(
        encodeKeys({
          Delimiter: "delimiter",
          EncodingType: "encoding-type",
          Marker: "marker",
          Prefix: "prefix",
          MaxKeys: "max-keys",
        }),
      ),
      headers: ListObjectsRequest.mapFields(
        pick([
          "OptionalObjectAttributes",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListObjectsRequest,
    output: ListObjectsOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "ListBucketResult",
            ListObjectsOutput.xmlFields([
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
          headers: {
            "x-amz-request-charged": toCodecStringTree(
              ListObjectsOutput.fields.RequestCharged,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-request-charged": "RequestCharged",
              }),
            ),
          encode: (value) => ({
            body: pick(value, [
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
            headers: renameKeys(value, {
              RequestCharged: "x-amz-request-charged",
            }),
          }),
        },
      ),
    ),
    errors: [s3ErrorNoSuchBucket],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listObjectsV2Operation = () =>
  ({
    name: "ListObjectsV2",
    method: "GET",
    path: "/:Bucket",
    pagination: {
      inputToken: "ContinuationToken",
      outputToken: "NextContinuationToken",
    },
    requestFields: {
      params: ListObjectsV2Request.mapFields(pick(["Bucket"])),
      query: ListObjectsV2Request.mapFields(
        pick([
          "ContinuationToken",
          "Delimiter",
          "FetchOwner",
          "EncodingType",
          "StartAfter",
          "Prefix",
          "MaxKeys",
        ]),
      ).pipe(
        encodeKeys({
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
        pick([
          "OptionalObjectAttributes",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListObjectsV2Request,
    output: ListObjectsV2Output.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "ListBucketResult",
            ListObjectsV2Output.xmlFields([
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
          headers: {
            "x-amz-request-charged": toCodecStringTree(
              ListObjectsV2Output.fields.RequestCharged,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-request-charged": "RequestCharged",
              }),
            ),
          encode: (value) => ({
            body: pick(value, [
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
            headers: renameKeys(value, {
              RequestCharged: "x-amz-request-charged",
            }),
          }),
        },
      ),
    ),
    errors: [s3ErrorNoSuchBucket],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const listPartsOperation = () =>
  ({
    name: "ListParts",
    greedyLabelIndex: 1,
    method: "GET",
    path: "/:Bucket/:Key",
    pagination: {
      inputToken: "PartNumberMarker",
      outputToken: "NextPartNumberMarker",
    },
    requestFields: {
      params: ListPartsRequest.mapFields(pick(["Bucket", "Key"])),
      query: ListPartsRequest.mapFields(
        pick(["PartNumberMarker", "MaxParts", "UploadId"]),
      ).pipe(
        encodeKeys({
          PartNumberMarker: "part-number-marker",
          MaxParts: "max-parts",
          UploadId: "uploadId",
        }),
      ),
      headers: ListPartsRequest.mapFields(
        pick([
          "SSECustomerAlgorithm",
          "SSECustomerKey",
          "SSECustomerKeyMD5",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          SSECustomerAlgorithm:
            "x-amz-server-side-encryption-customer-algorithm",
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
    },
    input: ListPartsRequest,
    output: ListPartsOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "ListPartsResult",
            ListPartsOutput.xmlFields([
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
          headers: {
            "x-amz-version-id": toCodecStringTree(
              ListPartsOutput.fields.VersionId,
            ),
            "x-amz-abort-rule-id": toCodecStringTree(
              ListPartsOutput.fields.AbortRuleId,
            ),
            "x-amz-abort-date": toCodecStringTree(
              ListPartsOutput.fields.AbortDate,
            ),
            "x-amz-request-charged": toCodecStringTree(
              ListPartsOutput.fields.RequestCharged,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-version-id": "VersionId",
                "x-amz-abort-rule-id": "AbortRuleId",
                "x-amz-abort-date": "AbortDate",
                "x-amz-request-charged": "RequestCharged",
              }),
            ),
          encode: (value) => ({
            body: pick(value, [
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
            headers: renameKeys(value, {
              VersionId: "x-amz-version-id",
              AbortRuleId: "x-amz-abort-rule-id",
              AbortDate: "x-amz-abort-date",
              RequestCharged: "x-amz-request-charged",
            }),
          }),
        },
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketAbacOperation = () =>
  ({
    name: "PutBucketAbac",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
      whenSpecified: true,
    },
    requestFields: {
      params: PutBucketAbacRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketAbacRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketAbacRequest.mapFields(pick(["AbacStatus"])),
        PutBucketAbacRequest.fields.AbacStatus,
        {
          name: "AbacStatus",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.AbacStatus,
      ),
    },
    restXml: {
      query: {
        abac: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketAbacRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketAccelerateConfigurationOperation = () =>
  ({
    name: "PutBucketAccelerateConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
      whenSpecified: true,
    },
    requestFields: {
      params: PutBucketAccelerateConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: PutBucketAccelerateConfigurationRequest.mapFields(
        pick(["ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketAccelerateConfigurationRequest.mapFields(
          pick(["AccelerateConfiguration"]),
        ),
        PutBucketAccelerateConfigurationRequest.fields.AccelerateConfiguration,
        {
          name: "AccelerateConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.AccelerateConfiguration,
      ),
    },
    restXml: {
      query: {
        accelerate: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketAccelerateConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketAclOperation = () =>
  ({
    name: "PutBucketAcl",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketAclRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketAclRequest.mapFields(
        pick([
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
        encodeKeys({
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
      payload: awsRestXmlRequest(
        PutBucketAclRequest.mapFields(pick(["AccessControlPolicy"])),
        PutBucketAclRequest.fields.AccessControlPolicy,
        {
          name: "AccessControlPolicy",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.AccessControlPolicy,
      ),
    },
    restXml: {
      query: {
        acl: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketAclRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketAnalyticsConfigurationOperation = () =>
  ({
    name: "PutBucketAnalyticsConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestFields: {
      params: PutBucketAnalyticsConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: PutBucketAnalyticsConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: PutBucketAnalyticsConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketAnalyticsConfigurationRequest.mapFields(
          pick(["AnalyticsConfiguration"]),
        ),
        PutBucketAnalyticsConfigurationRequest.fields.AnalyticsConfiguration,
        {
          name: "AnalyticsConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.AnalyticsConfiguration,
      ),
    },
    restXml: {
      query: {
        analytics: "",
      },
      successBody: "empty",
      status: 204,
    },
    input: PutBucketAnalyticsConfigurationRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketCorsOperation = () =>
  ({
    name: "PutBucketCors",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketCorsRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketCorsRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketCorsRequest.mapFields(pick(["CORSConfiguration"])),
        PutBucketCorsRequest.fields.CORSConfiguration,
        {
          name: "CORSConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.CORSConfiguration,
      ),
    },
    restXml: {
      query: {
        cors: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketCorsRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketDefaultStorageClassOperation = () =>
  ({
    name: "PutBucketDefaultStorageClass",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketDefaultStorageClassRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketDefaultStorageClassRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketDefaultStorageClassRequest.mapFields(
          pick(["DefaultStorageClassConfiguration"]),
        ),
        PutBucketDefaultStorageClassRequest.fields
          .DefaultStorageClassConfiguration,
        {
          name: "DefaultStorageClassConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.DefaultStorageClassConfiguration,
      ),
    },
    restXml: {
      query: {
        "default-storage-class": "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketDefaultStorageClassRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketEncryptionOperation = () =>
  ({
    name: "PutBucketEncryption",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketEncryptionRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketEncryptionRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketEncryptionRequest.mapFields(
          pick(["ServerSideEncryptionConfiguration"]),
        ),
        PutBucketEncryptionRequest.fields.ServerSideEncryptionConfiguration,
        {
          name: "ServerSideEncryptionConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.ServerSideEncryptionConfiguration,
      ),
    },
    restXml: {
      query: {
        encryption: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketEncryptionRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketIntelligentTieringConfigurationOperation = () =>
  ({
    name: "PutBucketIntelligentTieringConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestFields: {
      params: PutBucketIntelligentTieringConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: PutBucketIntelligentTieringConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: PutBucketIntelligentTieringConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketIntelligentTieringConfigurationRequest.mapFields(
          pick(["IntelligentTieringConfiguration"]),
        ),
        PutBucketIntelligentTieringConfigurationRequest.fields
          .IntelligentTieringConfiguration,
        {
          name: "IntelligentTieringConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.IntelligentTieringConfiguration,
      ),
    },
    restXml: {
      query: {
        "intelligent-tiering": "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketIntelligentTieringConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketInventoryConfigurationOperation = () =>
  ({
    name: "PutBucketInventoryConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestFields: {
      params: PutBucketInventoryConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      query: PutBucketInventoryConfigurationRequest.mapFields(
        pick(["Id"]),
      ).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: PutBucketInventoryConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketInventoryConfigurationRequest.mapFields(
          pick(["InventoryConfiguration"]),
        ),
        PutBucketInventoryConfigurationRequest.fields.InventoryConfiguration,
        {
          name: "InventoryConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.InventoryConfiguration,
      ),
    },
    restXml: {
      query: {
        inventory: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketInventoryConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketLifecycleConfigurationOperation = () =>
  ({
    name: "PutBucketLifecycleConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketLifecycleConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: PutBucketLifecycleConfigurationRequest.mapFields(
        pick([
          "ChecksumAlgorithm",
          "TransitionDefaultMinimumObjectSize",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          TransitionDefaultMinimumObjectSize:
            "x-amz-transition-default-minimum-object-size",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketLifecycleConfigurationRequest.mapFields(
          pick(["LifecycleConfiguration"]),
        ),
        PutBucketLifecycleConfigurationRequest.fields.LifecycleConfiguration,
        {
          name: "LifecycleConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.LifecycleConfiguration,
      ),
    },
    restXml: {
      query: {
        lifecycle: "",
      },
      successBody: "headers",
      status: 200,
    },
    input: PutBucketLifecycleConfigurationRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        PutBucketLifecycleConfigurationOutput.mapFields(
          pick(["TransitionDefaultMinimumObjectSize"]),
        ).pipe(
          encodeKeys({
            TransitionDefaultMinimumObjectSize:
              "x-amz-transition-default-minimum-object-size",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(PutBucketLifecycleConfigurationOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketLoggingOperation = () =>
  ({
    name: "PutBucketLogging",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketLoggingRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketLoggingRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketLoggingRequest.mapFields(pick(["BucketLoggingStatus"])),
        PutBucketLoggingRequest.fields.BucketLoggingStatus,
        {
          name: "BucketLoggingStatus",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.BucketLoggingStatus,
      ),
    },
    restXml: {
      query: {
        logging: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketLoggingRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketMetricsConfigurationOperation = () =>
  ({
    name: "PutBucketMetricsConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestFields: {
      params: PutBucketMetricsConfigurationRequest.mapFields(pick(["Bucket"])),
      query: PutBucketMetricsConfigurationRequest.mapFields(pick(["Id"])).pipe(
        encodeKeys({
          Id: "id",
        }),
      ),
      headers: PutBucketMetricsConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketMetricsConfigurationRequest.mapFields(
          pick(["MetricsConfiguration"]),
        ),
        PutBucketMetricsConfigurationRequest.fields.MetricsConfiguration,
        {
          name: "MetricsConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.MetricsConfiguration,
      ),
    },
    restXml: {
      query: {
        metrics: "",
      },
      successBody: "empty",
      status: 204,
    },
    input: PutBucketMetricsConfigurationRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketNotificationConfigurationOperation = () =>
  ({
    name: "PutBucketNotificationConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestFields: {
      params: PutBucketNotificationConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: PutBucketNotificationConfigurationRequest.mapFields(
        pick(["ExpectedBucketOwner", "SkipDestinationValidation"]),
      ).pipe(
        encodeKeys({
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
          SkipDestinationValidation: "x-amz-skip-destination-validation",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketNotificationConfigurationRequest.mapFields(
          pick(["NotificationConfiguration"]),
        ),
        PutBucketNotificationConfigurationRequest.fields
          .NotificationConfiguration,
        {
          name: "NotificationConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.NotificationConfiguration,
      ),
    },
    restXml: {
      query: {
        notification: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketNotificationConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketOwnershipControlsOperation = () =>
  ({
    name: "PutBucketOwnershipControls",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketOwnershipControlsRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketOwnershipControlsRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketOwnershipControlsRequest.mapFields(
          pick(["OwnershipControls"]),
        ),
        PutBucketOwnershipControlsRequest.fields.OwnershipControls,
        {
          name: "OwnershipControls",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.OwnershipControls,
      ),
    },
    restXml: {
      query: {
        ownershipControls: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketOwnershipControlsRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketPolicyOperation = () =>
  ({
    name: "PutBucketPolicy",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketPolicyRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketPolicyRequest.mapFields(
        pick([
          "ConfirmRemoveSelfBucketAccess",
          "ContentMD5",
          "ChecksumAlgorithm",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          ConfirmRemoveSelfBucketAccess:
            "x-amz-confirm-remove-self-bucket-access",
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: PutBucketPolicyRequest.mapFields(pick(["Policy"])).pipe(
        encodeTo(FxSchema_String, {
          encode: FxSchemaGetter_transform((value) => value.Policy ?? ""),
          decode: forbidden(() => "Request encoder only"),
        }),
        asText({
          contentType: "text/plain",
        }),
      ),
    },
    restXml: {
      query: {
        policy: "",
      },
      successBody: "empty",
      status: 204,
    },
    input: PutBucketPolicyRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketReplicationOperation = () =>
  ({
    name: "PutBucketReplication",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketReplicationRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketReplicationRequest.mapFields(
        pick([
          "ContentMD5",
          "ChecksumAlgorithm",
          "Token",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          Token: "x-amz-bucket-object-lock-token",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketReplicationRequest.mapFields(
          pick(["ReplicationConfiguration"]),
        ),
        PutBucketReplicationRequest.fields.ReplicationConfiguration,
        {
          name: "ReplicationConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.ReplicationConfiguration,
      ),
    },
    restXml: {
      query: {
        replication: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketReplicationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketRequestPaymentOperation = () =>
  ({
    name: "PutBucketRequestPayment",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketRequestPaymentRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketRequestPaymentRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketRequestPaymentRequest.mapFields(
          pick(["RequestPaymentConfiguration"]),
        ),
        PutBucketRequestPaymentRequest.fields.RequestPaymentConfiguration,
        {
          name: "RequestPaymentConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.RequestPaymentConfiguration,
      ),
    },
    restXml: {
      query: {
        requestPayment: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketRequestPaymentRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketTaggingOperation = () =>
  ({
    name: "PutBucketTagging",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketTaggingRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketTaggingRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketTaggingRequest.mapFields(pick(["Tagging"])),
        PutBucketTaggingRequest.fields.Tagging,
        {
          name: "Tagging",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.Tagging,
      ),
    },
    restXml: {
      query: {
        tagging: "",
      },
      successBody: "empty",
      status: 204,
    },
    input: PutBucketTaggingRequest,
    output: Empty(204),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketVersioningOperation = () =>
  ({
    name: "PutBucketVersioning",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketVersioningRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketVersioningRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "MFA", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          MFA: "x-amz-mfa",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketVersioningRequest.mapFields(pick(["VersioningConfiguration"])),
        PutBucketVersioningRequest.fields.VersioningConfiguration,
        {
          name: "VersioningConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.VersioningConfiguration,
      ),
    },
    restXml: {
      query: {
        versioning: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketVersioningRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putBucketWebsiteOperation = () =>
  ({
    name: "PutBucketWebsite",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutBucketWebsiteRequest.mapFields(pick(["Bucket"])),
      headers: PutBucketWebsiteRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutBucketWebsiteRequest.mapFields(pick(["WebsiteConfiguration"])),
        PutBucketWebsiteRequest.fields.WebsiteConfiguration,
        {
          name: "WebsiteConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.WebsiteConfiguration,
      ),
    },
    restXml: {
      query: {
        website: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutBucketWebsiteRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putObjectOperation = () =>
  ({
    name: "PutObject",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
      whenSpecified: true,
    },
    requestFields: {
      params: PutObjectRequest.mapFields(pick(["Bucket", "Key"])),
      headers: awsPrefixHeaders(
        PutObjectRequest,
        {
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
          Expires: "Expires",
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
        },
        "Metadata",
        "x-amz-meta-",
      ),
      payload: PutObjectRequest.mapFields(pick(["Body"]))
        .mapFields(assign({ Body: optionalKey(FxSchema_Uint8Array) }))
        .pipe(
          encodeTo(FxSchema_Uint8Array, {
            encode: FxSchemaGetter_transform(
              (value) => value.Body ?? new Uint8Array(),
            ),
            decode: forbidden(() => "Request encoder only"),
          }),
          asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
      streamPayload: {
        member: "Body",
        input: PutObjectRequest.mapFields(pick(["Body"])),
        schema: StreamUint8Array({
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
    },
    input: PutObjectRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        PutObjectOutput.mapFields(
          pick([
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
          encodeKeys({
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
      decodeTo(
        toType(PutObjectOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [
      s3ErrorEncryptionTypeMismatch,
      s3ErrorInvalidRequest,
      s3ErrorInvalidWriteOffset,
      s3ErrorTooManyParts,
    ],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putObjectAclOperation = () =>
  ({
    name: "PutObjectAcl",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutObjectAclRequest.mapFields(pick(["Bucket", "Key"])),
      query: PutObjectAclRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: PutObjectAclRequest.mapFields(
        pick([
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
        encodeKeys({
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
      payload: awsRestXmlRequest(
        PutObjectAclRequest.mapFields(pick(["AccessControlPolicy"])),
        PutObjectAclRequest.fields.AccessControlPolicy,
        {
          name: "AccessControlPolicy",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.AccessControlPolicy,
      ),
    },
    restXml: {
      query: {
        acl: "",
      },
      successBody: "headers",
      status: 200,
    },
    input: PutObjectAclRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        PutObjectAclOutput.mapFields(pick(["RequestCharged"])).pipe(
          encodeKeys({
            RequestCharged: "x-amz-request-charged",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(PutObjectAclOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [s3ErrorNoSuchKey],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putObjectAnnotationOperation = () =>
  ({
    name: "PutObjectAnnotation",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
      whenSpecified: true,
    },
    requestFields: {
      params: PutObjectAnnotationRequest.mapFields(pick(["Bucket", "Key"])),
      query: PutObjectAnnotationRequest.mapFields(
        pick(["VersionId", "AnnotationName"]),
      ).pipe(
        encodeKeys({
          VersionId: "versionId",
          AnnotationName: "annotationName",
        }),
      ),
      headers: PutObjectAnnotationRequest.mapFields(
        pick([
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
        encodeKeys({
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
      payload: PutObjectAnnotationRequest.mapFields(pick(["AnnotationPayload"]))
        .mapFields(assign({ AnnotationPayload: FxSchema_Uint8Array }))
        .pipe(
          encodeTo(FxSchema_Uint8Array, {
            encode: FxSchemaGetter_transform(
              (value) => value.AnnotationPayload ?? new Uint8Array(),
            ),
            decode: forbidden(() => "Request encoder only"),
          }),
          asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
      streamPayload: {
        member: "AnnotationPayload",
        input: PutObjectAnnotationRequest.mapFields(
          pick(["AnnotationPayload"]),
        ),
        schema: StreamUint8Array({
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
    },
    input: PutObjectAnnotationRequest,
    output: PutObjectAnnotationOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "PutObjectAnnotationOutput",
            PutObjectAnnotationOutput.xmlFields(["Key", "AnnotationName"]),
          ),
          headers: {
            "x-amz-checksum-sha1": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumSHA1,
            ),
            "x-amz-checksum-sha512": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumSHA512,
            ),
            "x-amz-checksum-xxhash3": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumXXHASH3,
            ),
            "x-amz-object-version-id": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ObjectVersionId,
            ),
            "x-amz-checksum-type": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumType,
            ),
            "x-amz-checksum-sha256": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumSHA256,
            ),
            "x-amz-request-charged": toCodecStringTree(
              PutObjectAnnotationOutput.fields.RequestCharged,
            ),
            "x-amz-checksum-xxhash128": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumXXHASH128,
            ),
            "x-amz-checksum-crc64nvme": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumCRC64NVME,
            ),
            etag: toCodecStringTree(PutObjectAnnotationOutput.fields.ETag),
            "x-amz-checksum-crc32c": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumCRC32C,
            ),
            "x-amz-checksum-crc32": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumCRC32,
            ),
            "x-amz-server-side-encryption": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ServerSideEncryption,
            ),
            "x-amz-checksum-md5": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumMD5,
            ),
            "x-amz-checksum-xxhash64": toCodecStringTree(
              PutObjectAnnotationOutput.fields.ChecksumXXHASH64,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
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
            body: pick(value, ["Key", "AnnotationName"]),
            headers: renameKeys(value, {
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
      s3ErrorAnnotationLimitExceeded,
      s3ErrorAnnotationNameTooLong,
      s3ErrorInvalidAnnotationName,
      s3ErrorInvalidRequest,
      s3ErrorNoSuchBucket,
      s3ErrorNoSuchKey,
      s3ErrorUnsupportedMediaType,
    ],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putObjectLegalHoldOperation = () =>
  ({
    name: "PutObjectLegalHold",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutObjectLegalHoldRequest.mapFields(pick(["Bucket", "Key"])),
      query: PutObjectLegalHoldRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: PutObjectLegalHoldRequest.mapFields(
        pick([
          "ContentMD5",
          "ChecksumAlgorithm",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          RequestPayer: "x-amz-request-payer",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutObjectLegalHoldRequest.mapFields(pick(["LegalHold"])),
        PutObjectLegalHoldRequest.fields.LegalHold,
        {
          name: "LegalHold",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.LegalHold,
      ),
    },
    restXml: {
      query: {
        "legal-hold": "",
      },
      successBody: "headers",
      status: 200,
    },
    input: PutObjectLegalHoldRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        PutObjectLegalHoldOutput.mapFields(pick(["RequestCharged"])).pipe(
          encodeKeys({
            RequestCharged: "x-amz-request-charged",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(PutObjectLegalHoldOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putObjectLockConfigurationOperation = () =>
  ({
    name: "PutObjectLockConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutObjectLockConfigurationRequest.mapFields(pick(["Bucket"])),
      headers: PutObjectLockConfigurationRequest.mapFields(
        pick([
          "ContentMD5",
          "ChecksumAlgorithm",
          "Token",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          Token: "x-amz-bucket-object-lock-token",
          RequestPayer: "x-amz-request-payer",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutObjectLockConfigurationRequest.mapFields(
          pick(["ObjectLockConfiguration"]),
        ),
        PutObjectLockConfigurationRequest.fields.ObjectLockConfiguration,
        {
          name: "ObjectLockConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.ObjectLockConfiguration,
      ),
    },
    restXml: {
      query: {
        "object-lock": "",
      },
      successBody: "headers",
      status: 200,
    },
    input: PutObjectLockConfigurationRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        PutObjectLockConfigurationOutput.mapFields(
          pick(["RequestCharged"]),
        ).pipe(
          encodeKeys({
            RequestCharged: "x-amz-request-charged",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(PutObjectLockConfigurationOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putObjectRetentionOperation = () =>
  ({
    name: "PutObjectRetention",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutObjectRetentionRequest.mapFields(pick(["Bucket", "Key"])),
      query: PutObjectRetentionRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: PutObjectRetentionRequest.mapFields(
        pick([
          "ContentMD5",
          "ChecksumAlgorithm",
          "BypassGovernanceRetention",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          BypassGovernanceRetention: "x-amz-bypass-governance-retention",
          RequestPayer: "x-amz-request-payer",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutObjectRetentionRequest.mapFields(pick(["Retention"])),
        PutObjectRetentionRequest.fields.Retention,
        {
          name: "Retention",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.Retention,
      ),
    },
    restXml: {
      query: {
        retention: "",
      },
      successBody: "headers",
      status: 200,
    },
    input: PutObjectRetentionRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        PutObjectRetentionOutput.mapFields(pick(["RequestCharged"])).pipe(
          encodeKeys({
            RequestCharged: "x-amz-request-charged",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(PutObjectRetentionOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putObjectTaggingOperation = () =>
  ({
    name: "PutObjectTagging",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutObjectTaggingRequest.mapFields(pick(["Bucket", "Key"])),
      query: PutObjectTaggingRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: PutObjectTaggingRequest.mapFields(
        pick([
          "ContentMD5",
          "ChecksumAlgorithm",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          RequestPayer: "x-amz-request-payer",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutObjectTaggingRequest.mapFields(pick(["Tagging"])),
        PutObjectTaggingRequest.fields.Tagging,
        {
          name: "Tagging",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.Tagging,
      ),
    },
    restXml: {
      query: {
        tagging: "",
      },
      successBody: "headers",
      status: 200,
    },
    input: PutObjectTaggingRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        PutObjectTaggingOutput.mapFields(pick(["VersionId"])).pipe(
          encodeKeys({
            VersionId: "x-amz-version-id",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(PutObjectTaggingOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const putPublicAccessBlockOperation = () =>
  ({
    name: "PutPublicAccessBlock",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: PutPublicAccessBlockRequest.mapFields(pick(["Bucket"])),
      headers: PutPublicAccessBlockRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        PutPublicAccessBlockRequest.mapFields(
          pick(["PublicAccessBlockConfiguration"]),
        ),
        PutPublicAccessBlockRequest.fields.PublicAccessBlockConfiguration,
        {
          name: "PublicAccessBlockConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.PublicAccessBlockConfiguration,
      ),
    },
    restXml: {
      query: {
        publicAccessBlock: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: PutPublicAccessBlockRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const renameObjectOperation = () =>
  ({
    name: "RenameObject",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      params: RenameObjectRequest.mapFields(pick(["Bucket", "Key"])),
      headers: RenameObjectRequest.mapFields(
        pick([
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
        encodeKeys({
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
    },
    input: RenameObjectRequest,
    output: Empty(200),
    errors: [s3ErrorIdempotencyParameterMismatch],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const restoreObjectOperation = () =>
  ({
    name: "RestoreObject",
    greedyLabelIndex: 1,
    method: "POST",
    path: "/:Bucket/:Key",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
      whenSpecified: true,
    },
    requestFields: {
      params: RestoreObjectRequest.mapFields(pick(["Bucket", "Key"])),
      query: RestoreObjectRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: RestoreObjectRequest.mapFields(
        pick(["ChecksumAlgorithm", "RequestPayer", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          RequestPayer: "x-amz-request-payer",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        RestoreObjectRequest.mapFields(pick(["RestoreRequest"])),
        RestoreObjectRequest.fields.RestoreRequest,
        {
          name: "RestoreRequest",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.RestoreRequest,
      ),
    },
    restXml: {
      query: {
        restore: "",
      },
      successBody: "headers",
      status: 200,
    },
    input: RestoreObjectRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        RestoreObjectOutput.mapFields(
          pick(["RequestCharged", "RestoreOutputPath"]),
        ).pipe(
          encodeKeys({
            RequestCharged: "x-amz-request-charged",
            RestoreOutputPath: "x-amz-restore-output-path",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(RestoreObjectOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [s3ErrorObjectAlreadyInActiveTierError],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const selectObjectContentOperation = () =>
  ({
    name: "SelectObjectContent",
    greedyLabelIndex: 1,
    method: "POST",
    path: "/:Bucket/:Key",
    requestFields: {
      params: SelectObjectContentRequest.mapFields(pick(["Bucket", "Key"])),
      headers: SelectObjectContentRequest.mapFields(
        pick([
          "SSECustomerAlgorithm",
          "SSECustomerKey",
          "SSECustomerKeyMD5",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          SSECustomerAlgorithm:
            "x-amz-server-side-encryption-customer-algorithm",
          SSECustomerKey: "x-amz-server-side-encryption-customer-key",
          SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        SelectObjectContentRequest.mapFields(
          pick([
            "RequestProgress",
            "Expression",
            "ScanRange",
            "InputSerialization",
            "ExpressionType",
            "OutputSerialization",
          ]),
        ),
        SelectObjectContentRequest.xmlFields([
          "RequestProgress",
          "Expression",
          "ScanRange",
          "InputSerialization",
          "ExpressionType",
          "OutputSerialization",
        ]),
        {
          name: "SelectObjectContentRequest",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {
        select: "",
        "select-type": "2",
      },
      successBody: "stream",
      status: 200,
    },
    input: SelectObjectContentRequest,
    output: StreamUint8Array({
      contentType: "application/vnd.amazon.eventstream",
    }),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const updateBucketMetadataAnnotationTableConfigurationOperation = () =>
  ({
    name: "UpdateBucketMetadataAnnotationTableConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: UpdateBucketMetadataAnnotationTableConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers:
        UpdateBucketMetadataAnnotationTableConfigurationRequest.mapFields(
          pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
        ).pipe(
          encodeKeys({
            ContentMD5: "Content-MD5",
            ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
            ExpectedBucketOwner: "x-amz-expected-bucket-owner",
          }),
        ),
      payload: awsRestXmlRequest(
        UpdateBucketMetadataAnnotationTableConfigurationRequest.mapFields(
          pick(["AnnotationTableConfiguration"]),
        ),
        UpdateBucketMetadataAnnotationTableConfigurationRequest.fields
          .AnnotationTableConfiguration,
        {
          name: "AnnotationTableConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.AnnotationTableConfiguration,
      ),
    },
    restXml: {
      query: {
        metadataAnnotationTable: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: UpdateBucketMetadataAnnotationTableConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const updateBucketMetadataInventoryTableConfigurationOperation = () =>
  ({
    name: "UpdateBucketMetadataInventoryTableConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: UpdateBucketMetadataInventoryTableConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: UpdateBucketMetadataInventoryTableConfigurationRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateBucketMetadataInventoryTableConfigurationRequest.mapFields(
          pick(["InventoryTableConfiguration"]),
        ),
        UpdateBucketMetadataInventoryTableConfigurationRequest.fields
          .InventoryTableConfiguration,
        {
          name: "InventoryTableConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.InventoryTableConfiguration,
      ),
    },
    restXml: {
      query: {
        metadataInventoryTable: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: UpdateBucketMetadataInventoryTableConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const updateBucketMetadataJournalTableConfigurationOperation = () =>
  ({
    name: "UpdateBucketMetadataJournalTableConfiguration",
    method: "PUT",
    path: "/:Bucket",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: UpdateBucketMetadataJournalTableConfigurationRequest.mapFields(
        pick(["Bucket"]),
      ),
      headers: UpdateBucketMetadataJournalTableConfigurationRequest.mapFields(
        pick(["ContentMD5", "ChecksumAlgorithm", "ExpectedBucketOwner"]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateBucketMetadataJournalTableConfigurationRequest.mapFields(
          pick(["JournalTableConfiguration"]),
        ),
        UpdateBucketMetadataJournalTableConfigurationRequest.fields
          .JournalTableConfiguration,
        {
          name: "JournalTableConfiguration",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.JournalTableConfiguration,
      ),
    },
    restXml: {
      query: {
        metadataJournalTable: "",
      },
      successBody: "empty",
      status: 200,
    },
    input: UpdateBucketMetadataJournalTableConfigurationRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const updateObjectEncryptionOperation = () =>
  ({
    name: "UpdateObjectEncryption",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
    },
    requestFields: {
      params: UpdateObjectEncryptionRequest.mapFields(pick(["Bucket", "Key"])),
      query: UpdateObjectEncryptionRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
      headers: UpdateObjectEncryptionRequest.mapFields(
        pick([
          "ContentMD5",
          "ChecksumAlgorithm",
          "RequestPayer",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          RequestPayer: "x-amz-request-payer",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
      payload: awsRestXmlRequest(
        UpdateObjectEncryptionRequest.mapFields(pick(["ObjectEncryption"])),
        UpdateObjectEncryptionRequest.fields.ObjectEncryption,
        {
          name: "ObjectEncryption",
          namespace: {
            uri: "http://s3.amazonaws.com/doc/2006-03-01/",
          },
        },
        "application/xml",
        (value) => value.ObjectEncryption,
      ),
    },
    restXml: {
      query: {
        encryption: "",
      },
      successBody: "headers",
      status: 200,
    },
    input: UpdateObjectEncryptionRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        UpdateObjectEncryptionResponse.mapFields(pick(["RequestCharged"])).pipe(
          encodeKeys({
            RequestCharged: "x-amz-request-charged",
          }),
        ),
      ),
    }).pipe(
      decodeTo(
        toType(UpdateObjectEncryptionResponse),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [s3ErrorAccessDenied, s3ErrorInvalidRequest, s3ErrorNoSuchKey],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const uploadPartOperation = () =>
  ({
    name: "UploadPart",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestChecksum: {
      algorithmHeader: "x-amz-sdk-checksum-algorithm",
      whenSpecified: true,
    },
    requestFields: {
      params: UploadPartRequest.mapFields(pick(["Bucket", "Key"])),
      query: UploadPartRequest.mapFields(pick(["PartNumber", "UploadId"])).pipe(
        encodeKeys({
          PartNumber: "partNumber",
          UploadId: "uploadId",
        }),
      ),
      headers: UploadPartRequest.mapFields(
        pick([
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
        encodeKeys({
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ChecksumSHA1: "x-amz-checksum-sha1",
          ChecksumSHA512: "x-amz-checksum-sha512",
          ChecksumXXHASH3: "x-amz-checksum-xxhash3",
          ChecksumSHA256: "x-amz-checksum-sha256",
          SSECustomerAlgorithm:
            "x-amz-server-side-encryption-customer-algorithm",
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
      payload: UploadPartRequest.mapFields(pick(["Body"]))
        .mapFields(assign({ Body: optionalKey(FxSchema_Uint8Array) }))
        .pipe(
          encodeTo(FxSchema_Uint8Array, {
            encode: FxSchemaGetter_transform(
              (value) => value.Body ?? new Uint8Array(),
            ),
            decode: forbidden(() => "Request encoder only"),
          }),
          asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
      streamPayload: {
        member: "Body",
        input: UploadPartRequest.mapFields(pick(["Body"])),
        schema: StreamUint8Array({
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
    },
    input: UploadPartRequest,
    output: Struct({
      body: Empty(200),
      headers: toCodecStringTree(
        UploadPartOutput.mapFields(
          pick([
            "VersionId",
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
          encodeKeys({
            VersionId: "x-amz-version-id",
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
      decodeTo(
        toType(UploadPartOutput),
        transform({
          decode: (response) => response.headers,
          encode: (headers) => ({ body: undefined, headers }),
        }),
      ),
    ),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const uploadPartCopyOperation = () =>
  ({
    name: "UploadPartCopy",
    greedyLabelIndex: 1,
    method: "PUT",
    path: "/:Bucket/:Key",
    requestFields: {
      params: UploadPartCopyRequest.mapFields(pick(["Bucket", "Key"])),
      query: UploadPartCopyRequest.mapFields(
        pick(["PartNumber", "UploadId"]),
      ).pipe(
        encodeKeys({
          PartNumber: "partNumber",
          UploadId: "uploadId",
        }),
      ),
      headers: UploadPartCopyRequest.mapFields(
        pick([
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
        encodeKeys({
          CopySourceIfModifiedSince: "x-amz-copy-source-if-modified-since",
          CopySourceSSECustomerAlgorithm:
            "x-amz-copy-source-server-side-encryption-customer-algorithm",
          CopySourceSSECustomerKey:
            "x-amz-copy-source-server-side-encryption-customer-key",
          CopySourceIfMatch: "x-amz-copy-source-if-match",
          CopySourceIfUnmodifiedSince: "x-amz-copy-source-if-unmodified-since",
          ExpectedSourceBucketOwner: "x-amz-source-expected-bucket-owner",
          SSECustomerAlgorithm:
            "x-amz-server-side-encryption-customer-algorithm",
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
    },
    input: UploadPartCopyRequest,
    output: UploadPartCopyOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlPayload(
            "CopyPartResult",
            "CopyPartResult",
            UploadPartCopyOutput.mapFields(pick(["CopyPartResult"])),
            false,
          ),
          headers: {
            "x-amz-server-side-encryption-customer-algorithm":
              toCodecStringTree(
                UploadPartCopyOutput.fields.SSECustomerAlgorithm,
              ),
            "x-amz-server-side-encryption-bucket-key-enabled":
              toCodecStringTree(UploadPartCopyOutput.fields.BucketKeyEnabled),
            "x-amz-request-charged": toCodecStringTree(
              UploadPartCopyOutput.fields.RequestCharged,
            ),
            "x-amz-version-id": toCodecStringTree(
              UploadPartCopyOutput.fields.VersionId,
            ),
            "x-amz-copy-source-version-id": toCodecStringTree(
              UploadPartCopyOutput.fields.CopySourceVersionId,
            ),
            "x-amz-server-side-encryption": toCodecStringTree(
              UploadPartCopyOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-customer-key-md5": toCodecStringTree(
              UploadPartCopyOutput.fields.SSECustomerKeyMD5,
            ),
            "x-amz-server-side-encryption-aws-kms-key-id": toCodecStringTree(
              UploadPartCopyOutput.fields.SSEKMSKeyId,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "x-amz-server-side-encryption-customer-algorithm":
                  "SSECustomerAlgorithm",
                "x-amz-server-side-encryption-bucket-key-enabled":
                  "BucketKeyEnabled",
                "x-amz-request-charged": "RequestCharged",
                "x-amz-version-id": "VersionId",
                "x-amz-copy-source-version-id": "CopySourceVersionId",
                "x-amz-server-side-encryption": "ServerSideEncryption",
                "x-amz-server-side-encryption-customer-key-md5":
                  "SSECustomerKeyMD5",
                "x-amz-server-side-encryption-aws-kms-key-id": "SSEKMSKeyId",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["CopyPartResult"]),
            headers: renameKeys(value, {
              SSECustomerAlgorithm:
                "x-amz-server-side-encryption-customer-algorithm",
              BucketKeyEnabled:
                "x-amz-server-side-encryption-bucket-key-enabled",
              RequestCharged: "x-amz-request-charged",
              VersionId: "x-amz-version-id",
              CopySourceVersionId: "x-amz-copy-source-version-id",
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
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const writeGetObjectResponseOperation = () =>
  ({
    hostPrefix: "{RequestRoute}.",
    name: "WriteGetObjectResponse",
    unsignedPayload: true,
    method: "POST",
    path: "/WriteGetObjectResponse",
    requestFields: {
      headers: awsPrefixHeaders(
        WriteGetObjectResponseRequest,
        {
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
          ServerSideEncryption: "x-amz-fwd-header-x-amz-server-side-encryption",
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
        },
        "Metadata",
        "x-amz-meta-",
      ),
      payload: WriteGetObjectResponseRequest.mapFields(pick(["Body"]))
        .mapFields(assign({ Body: optionalKey(FxSchema_Uint8Array) }))
        .pipe(
          encodeTo(FxSchema_Uint8Array, {
            encode: FxSchemaGetter_transform(
              (value) => value.Body ?? new Uint8Array(),
            ),
            decode: forbidden(() => "Request encoder only"),
          }),
          asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
      streamPayload: {
        member: "Body",
        input: WriteGetObjectResponseRequest.mapFields(pick(["Body"])),
        schema: StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: WriteGetObjectResponseRequest,
    output: Empty(200),
    errors: [],
    readErrorDocument: readRestXmlErrorDocument,
  }) as const;

const sessionContext = /* @__PURE__ */ gen(function* () {
  const aws = yield* AwsSessionClient;
  const createSession = aws.bindOperation(s3ServiceRoute2)(
    createSessionOperation(),
  );
  const sessions = yield* aws.makeS3ExpressSessions(createSession);
  return { sessions, createSession };
});

/** This operation aborts a multipart upload. After a multipart upload is aborted, no additional parts can be uploaded using that upload ID. The storage consumed by any previously uploaded parts will be freed. However, if any part uploads are currently in progress, those part uploads might or might not succeed. As a result, it might be necessary to abort a given multipart upload multiple times in order to completely free all storage consumed by all parts. */
export const makeAbortMultipartUpload = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(abortMultipartUploadOperation()),
  );

/** Completes a multipart upload by assembling previously uploaded parts. */
export const makeCompleteMultipartUpload = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(completeMultipartUploadOperation()),
  );

/** Creates a copy of an object that is already stored in Amazon S3. */
export const makeCopyObject = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute2, sessions)(copyObjectOperation()),
  );

/** This action creates an Amazon S3 bucket. To create an Amazon S3 on Outposts bucket, see CreateBucket . */
export const makeCreateBucket = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute3, sessions)(createBucketOperation()),
  );

/** Creates an S3 Metadata V2 metadata configuration for a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
export const makeCreateBucketMetadataConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(createBucketMetadataConfigurationOperation()),
  );

/** We recommend that you create your S3 Metadata configurations by using the V2 CreateBucketMetadataConfiguration API operation. We no longer recommend using the V1 CreateBucketMetadataTableConfiguration API operation. Success means AWS accepted the request. */
export const makeCreateBucketMetadataTableConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(createBucketMetadataTableConfigurationOperation()),
  );

/** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
export const makeCreateMultipartUpload = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(createMultipartUploadOperation()),
  );

/** Creates a session that establishes temporary security credentials to support fast authentication and authorization for the Zonal endpoint API operations on directory buckets. For more information about Zonal endpoint API operations that include the Availability Zone in the request endpoint, see S3 Express One Zone APIs in the Amazon S3 User Guide. */
export const makeCreateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(s3ServiceRoute2)(createSessionOperation()),
  );

/** Deletes the S3 bucket. All objects (including all object versions and delete markers) in the bucket must be deleted before the bucket itself can be deleted. Success means AWS accepted the request. */
export const makeDeleteBucket = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(deleteBucketOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makeDeleteBucketAnalyticsConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketAnalyticsConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makeDeleteBucketCors = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(deleteBucketCorsOperation()),
  );

/** This implementation of the DELETE action resets the default encryption for the bucket as server-side encryption with Amazon S3 managed keys (SSE-S3). Success means AWS accepted the request. */
export const makeDeleteBucketEncryption = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketEncryptionOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makeDeleteBucketIntelligentTieringConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketIntelligentTieringConfigurationOperation()),
  );

/** Deletes an S3 Inventory configuration (identified by the inventory ID) from the bucket. Success means AWS accepted the request. */
export const makeDeleteBucketInventoryConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketInventoryConfigurationOperation()),
  );

/** Deletes the lifecycle configuration from the specified bucket. Amazon S3 removes all the lifecycle configuration rules in the lifecycle subresource associated with the bucket. Your objects never expire, and Amazon S3 no longer automatically deletes any objects on the basis of rules contained in the deleted lifecycle configuration. Success means AWS accepted the request. */
export const makeDeleteBucketLifecycle = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketLifecycleOperation()),
  );

/** Deletes an S3 Metadata configuration from a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
export const makeDeleteBucketMetadataConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketMetadataConfigurationOperation()),
  );

/** We recommend that you delete your S3 Metadata configurations by using the V2 DeleteBucketMetadataConfiguration API operation. We no longer recommend using the V1 DeleteBucketMetadataTableConfiguration API operation. Success means AWS accepted the request. */
export const makeDeleteBucketMetadataTableConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketMetadataTableConfigurationOperation()),
  );

/** Deletes a metrics configuration for the Amazon CloudWatch request metrics (specified by the metrics configuration ID) from the bucket. Note that this doesn't include the daily storage metrics. Success means AWS accepted the request. */
export const makeDeleteBucketMetricsConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketMetricsConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makeDeleteBucketOwnershipControls = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketOwnershipControlsOperation()),
  );

/** Deletes the policy of a specified bucket. Success means AWS accepted the request. */
export const makeDeleteBucketPolicy = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketPolicyOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makeDeleteBucketReplication = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketReplicationOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makeDeleteBucketTagging = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketTaggingOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makeDeleteBucketWebsite = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deleteBucketWebsiteOperation()),
  );

/** Removes an object from a bucket. The behavior depends on the bucket's versioning state: */
export const makeDeleteObject = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(deleteObjectOperation()),
  );

/** Deletes a specific annotation from an Amazon S3 object. Use the x-amz-object-if-match header to perform a conditional delete that only succeeds if the object's ETag matches the provided value, preventing race conditions during concurrent updates. */
export const makeDeleteObjectAnnotation = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(deleteObjectAnnotationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeDeleteObjectTagging = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(deleteObjectTaggingOperation()),
  );

/** This operation enables you to delete multiple objects from a bucket using a single HTTP request. If you know the object keys that you want to delete, then this operation provides a suitable alternative to sending individual delete requests, reducing per-request overhead. */
export const makeDeleteObjects = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(deleteObjectsOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makeDeletePublicAccessBlock = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(deletePublicAccessBlockOperation()),
  );

/** Returns the attribute-based access control (ABAC) property of the general purpose bucket. If ABAC is enabled on your bucket, you can use tags on the bucket for access control. For more information, see Enabling ABAC in general purpose buckets. */
export const makeGetBucketAbac = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(getBucketAbacOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketAccelerateConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketAccelerateConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketAcl = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(getBucketAclOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketAnalyticsConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketAnalyticsConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketCors = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(getBucketCorsOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketDefaultStorageClass = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketDefaultStorageClassOperation()),
  );

/** Returns the default encryption configuration for an Amazon S3 bucket. By default, all buckets have a default encryption configuration that uses server-side encryption with Amazon S3 managed keys (SSE-S3). This operation also returns the BucketKeyEnabled and BlockedEncryptionTypes statuses. */
export const makeGetBucketEncryption = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketEncryptionOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketIntelligentTieringConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketIntelligentTieringConfigurationOperation()),
  );

/** Returns an S3 Inventory configuration (identified by the inventory configuration ID) from the bucket. */
export const makeGetBucketInventoryConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketInventoryConfigurationOperation()),
  );

/** Returns the lifecycle configuration information set on the bucket. For information about lifecycle configuration, see Object Lifecycle Management. */
export const makeGetBucketLifecycleConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketLifecycleConfigurationOperation()),
  );

/** Using the GetBucketLocation operation is no longer a best practice. To return the Region that a bucket resides in, we recommend that you use the HeadBucket operation instead. For backward compatibility, Amazon S3 continues to support the GetBucketLocation operation. */
export const makeGetBucketLocation = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketLocationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketLogging = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(getBucketLoggingOperation()),
  );

/** Retrieves the S3 Metadata configuration for a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. */
export const makeGetBucketMetadataConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketMetadataConfigurationOperation()),
  );

/** We recommend that you retrieve your S3 Metadata configurations by using the V2 GetBucketMetadataConfiguration API operation. We no longer recommend using the V1 GetBucketMetadataTableConfiguration API operation. */
export const makeGetBucketMetadataTableConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketMetadataTableConfigurationOperation()),
  );

/** Gets a metrics configuration (specified by the metrics configuration ID) from the bucket. Note that this doesn't include the daily storage metrics. */
export const makeGetBucketMetricsConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketMetricsConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketNotificationConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketNotificationConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketOwnershipControls = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketOwnershipControlsOperation()),
  );

/** Returns the policy of a specified bucket. */
export const makeGetBucketPolicy = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(getBucketPolicyOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketPolicyStatus = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketPolicyStatusOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketReplication = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketReplicationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketRequestPayment = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketRequestPaymentOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketTagging = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(getBucketTaggingOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketVersioning = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getBucketVersioningOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetBucketWebsite = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(getBucketWebsiteOperation()),
  );

/** Retrieves an object from Amazon S3. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetObject = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      flow(
        aws.bindStreamingOperation(
          s3ServiceRoute1,
          sessions,
        )(getObjectOperation()),
        map((response) => assign(response.headers, { Body: response.body })),
      ),
  );

/** This operation is not supported for directory buckets. */
export const makeGetObjectAcl = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(getObjectAclOperation()),
  );

/** Retrieves an annotation from an Amazon S3 object. To use this operation, you must have the s3:GetObjectAnnotation permission. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetObjectAnnotation = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      flow(
        aws.bindStreamingOperation(
          s3ServiceRoute1,
          sessions,
        )(getObjectAnnotationOperation()),
        map((response) =>
          assign(response.headers, { AnnotationPayload: response.body }),
        ),
      ),
  );

/** Retrieves all of the metadata from an object without returning the object itself. This operation is useful if you're interested only in an object's metadata. */
export const makeGetObjectAttributes = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(getObjectAttributesOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetObjectLegalHold = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(getObjectLegalHoldOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetObjectLockConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(getObjectLockConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetObjectRetention = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(getObjectRetentionOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeGetObjectTagging = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(getObjectTaggingOperation()),
  );

/** This operation is not supported for directory buckets. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetObjectTorrent = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      flow(
        aws.bindStreamingOperation(
          s3ServiceRoute1,
          sessions,
        )(getObjectTorrentOperation()),
        map((response) => assign(response.headers, { Body: response.body })),
      ),
  );

/** Retrieves a single part of an in-progress or completed multipart upload. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeGetPart = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      flow(
        aws.bindStreamingOperation(
          s3ServiceRoute1,
          sessions,
        )(getPartOperation()),
        map((response) => assign(response.headers, { Body: response.body })),
      ),
  );

/** This operation is not supported for directory buckets. */
export const makeGetPublicAccessBlock = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(getPublicAccessBlockOperation()),
  );

/** You can use this operation to determine if a bucket exists and if you have permission to access it. The action returns a 200 OK HTTP status code if the bucket exists and you have permission to access it. You can make a HeadBucket call on any bucket name to any Region in the partition, and regardless of the permissions on the bucket, you will receive a response header with the correct bucket location so that you can then make a proper, signed request to the appropriate Regional endpoint. */
export const makeHeadBucket = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(headBucketOperation()),
  );

/** The HEAD operation retrieves metadata from an object without returning the object itself. This operation is useful if you're interested only in an object's metadata. */
export const makeHeadObject = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(headObjectOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeListBucketAnalyticsConfigurations = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(listBucketAnalyticsConfigurationsOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeListBucketIntelligentTieringConfigurations = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(listBucketIntelligentTieringConfigurationsOperation()),
  );

/** Returns a list of S3 Inventory configurations for the bucket. You can have up to 1,000 inventory configurations per bucket. */
export const makeListBucketInventoryConfigurations = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(listBucketInventoryConfigurationsOperation()),
  );

/** Lists the metrics configurations for the bucket. The metrics configurations are only for the request metrics of the bucket and do not provide information on daily storage metrics. You can have up to 1,000 configurations per bucket. */
export const makeListBucketMetricsConfigurations = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(listBucketMetricsConfigurationsOperation()),
  );

/** This operation is not supported for directory buckets. This call returns one page. Use listBucketsPages to read subsequent pages. */
export const makeListBuckets = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute5, sessions)(listBucketsOperation()),
  );

/** Returns a list of all Amazon S3 directory buckets owned by the authenticated sender of the request. For more information about directory buckets, see Directory buckets in the Amazon S3 User Guide. This call returns one page. Use listDirectoryBucketsPages to read subsequent pages. */
export const makeListDirectoryBuckets = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute6,
        sessions,
      )(listDirectoryBucketsOperation()),
  );

/** This operation lists in-progress multipart uploads in a bucket. An in-progress multipart upload is a multipart upload that has been initiated by the CreateMultipartUpload request, but has not yet been completed or aborted. */
export const makeListMultipartUploads = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(listMultipartUploadsOperation()),
  );

/** Lists the annotations attached to an Amazon S3 object. Results are paginated, with a maximum of 1,000 annotations per object. Use the AnnotationPrefix parameter to filter the results by name prefix. This call returns one page. Use listObjectAnnotationsPages to read subsequent pages. */
export const makeListObjectAnnotations = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(listObjectAnnotationsOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeListObjectVersions = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(listObjectVersionsOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeListObjects = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(listObjectsOperation()),
  );

/** Returns some or all (up to 1,000) of the objects in a bucket with each request. You can use the request parameters as selection criteria to return a subset of the objects in a bucket. A 200 OK response can contain valid or invalid XML. Make sure to design your application to parse the contents of the response and handle it appropriately. For more information about listing objects, see Listing object keys programmatically in the Amazon S3 User Guide. To get a list of your buckets, see ListBuckets. This call returns one page. Use listObjectsV2Pages to read subsequent pages. */
export const makeListObjectsV2 = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(listObjectsV2Operation()),
  );

/** Lists the parts that have been uploaded for a specific multipart upload. This call returns one page. Use listPartsPages to read subsequent pages. */
export const makeListParts = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(listPartsOperation()),
  );

/** Sets the attribute-based access control (ABAC) property of the general purpose bucket. You must have s3:PutBucketABAC permission to perform this action. When you enable ABAC, you can use tags for access control on your buckets. Additionally, when ABAC is enabled, you must use the TagResource and UntagResource actions to manage tags on your buckets. You can nolonger use the PutBucketTagging and DeleteBucketTagging actions to tag your bucket. For more information, see Enabling ABAC in general purpose buckets. Success means AWS accepted the request. */
export const makePutBucketAbac = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(putBucketAbacOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketAccelerateConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketAccelerateConfigurationOperation()),
  );

/** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. Success means AWS accepted the request. */
export const makePutBucketAcl = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(putBucketAclOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketAnalyticsConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketAnalyticsConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketCors = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(putBucketCorsOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketDefaultStorageClass = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketDefaultStorageClassOperation()),
  );

/** This operation configures default encryption and Amazon S3 Bucket Keys for an existing bucket. You can also block encryption types using this operation. Success means AWS accepted the request. */
export const makePutBucketEncryption = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketEncryptionOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketIntelligentTieringConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketIntelligentTieringConfigurationOperation()),
  );

/** This implementation of the PUT action adds an S3 Inventory configuration (identified by the inventory ID) to the bucket. You can have up to 1,000 inventory configurations per bucket. Success means AWS accepted the request. */
export const makePutBucketInventoryConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketInventoryConfigurationOperation()),
  );

/** Creates a new lifecycle configuration for the bucket or replaces an existing lifecycle configuration. Keep in mind that this will overwrite an existing lifecycle configuration, so if you want to retain any configuration details, they must be included in the new lifecycle configuration. For information about lifecycle configuration, see Managing your storage lifecycle. */
export const makePutBucketLifecycleConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketLifecycleConfigurationOperation()),
  );

/** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. Success means AWS accepted the request. */
export const makePutBucketLogging = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(putBucketLoggingOperation()),
  );

/** Sets a metrics configuration (specified by the metrics configuration ID) for the bucket. You can have up to 1,000 metrics configurations per bucket. If you're updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don't include the elements you want to keep, they are erased. Success means AWS accepted the request. */
export const makePutBucketMetricsConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketMetricsConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketNotificationConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketNotificationConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketOwnershipControls = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketOwnershipControlsOperation()),
  );

/** Applies an Amazon S3 bucket policy to an Amazon S3 bucket. Success means AWS accepted the request. */
export const makePutBucketPolicy = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(putBucketPolicyOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketReplication = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketReplicationOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketRequestPayment = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketRequestPaymentOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketTagging = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(putBucketTaggingOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketVersioning = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putBucketVersioningOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutBucketWebsite = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute4, sessions)(putBucketWebsiteOperation()),
  );

/** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
export const makePutObject = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(putObjectOperation()),
  );

/** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
export const makePutObjectAcl = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(putObjectAclOperation()),
  );

/** Attaches an annotation to an Amazon S3 object. An annotation is a named payload of 1 byte to 1 MiB that you can associate with a specific object or object version. Each object can have up to 1,000 annotations. */
export const makePutObjectAnnotation = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(putObjectAnnotationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makePutObjectLegalHold = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(putObjectLegalHoldOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makePutObjectLockConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(putObjectLockConfigurationOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makePutObjectRetention = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(putObjectRetentionOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makePutObjectTagging = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(putObjectTaggingOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makePutPublicAccessBlock = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(putPublicAccessBlockOperation()),
  );

/** Renames an existing object in a directory bucket that uses the S3 Express One Zone storage class. You can use RenameObject by specifying an existing object’s name as the source and the new name of the object as the destination within the same directory bucket. */
export const makeRenameObject = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(renameObjectOperation()),
  );

/** This operation is not supported for directory buckets. */
export const makeRestoreObject = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(restoreObjectOperation()),
  );

/** This operation is not supported for directory buckets. Reading the stream starts the request. Stop reading to release the response. */
export const makeSelectObjectContent = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindEventStreamOperation(s3ServiceRoute1, sessions)(
        selectObjectContentOperation(),
        Union([
          Struct({ eventType: Literal("Cont"), payload: FxSchema_Uint8Array }),
          Struct({ eventType: Literal("End"), payload: FxSchema_Uint8Array }),
          Struct({
            eventType: Literal("Progress"),
            payload: awsRestXmlStructuredEvent(
              "Progress",
              Schemas_ProgressEvent.fields.Details.schema,
            ),
          }),
          Struct({
            eventType: Literal("Records"),
            payload: RecordsEvent.fields.Payload.schema,
          }),
          Struct({
            eventType: Literal("Stats"),
            payload: awsRestXmlStructuredEvent(
              "Stats",
              StatsEvent.fields.Details.schema,
            ),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
  );

/** Updates the annotation table configuration for an Amazon S3 bucket's metadata configuration. Use this operation to enable or disable the annotation table, or to update its associated IAM role. Success means AWS accepted the request. */
export const makeUpdateBucketMetadataAnnotationTableConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(updateBucketMetadataAnnotationTableConfigurationOperation()),
  );

/** Enables or disables a live inventory table for an S3 Metadata configuration on a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
export const makeUpdateBucketMetadataInventoryTableConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(updateBucketMetadataInventoryTableConfigurationOperation()),
  );

/** Enables or disables journal table record expiration for an S3 Metadata configuration on a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
export const makeUpdateBucketMetadataJournalTableConfiguration = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute4,
        sessions,
      )(updateBucketMetadataJournalTableConfigurationOperation()),
  );

/** This operation is not supported for directory buckets or Amazon S3 on Outposts buckets. */
export const makeUpdateObjectEncryption = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute1,
        sessions,
      )(updateObjectEncryptionOperation()),
  );

/** Uploads a part in a multipart upload. */
export const makeUploadPart = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute1, sessions)(uploadPartOperation()),
  );

/** Uploads a part by copying data from an existing object as data source. To specify the data source, you add the request header x-amz-copy-source in your request. To specify a byte range, you add the request header x-amz-copy-source-range in your request. */
export const makeUploadPartCopy = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(s3ServiceRoute2, sessions)(uploadPartCopyOperation()),
  );

/** This operation is not supported for directory buckets. Success means AWS accepted the request. */
export const makeWriteGetObjectResponse = () =>
  map(
    /* @__PURE__ */ all({ aws: AwsOperationClient, session: sessionContext }),
    ({ aws, session: { sessions } }) =>
      aws.bindOperation(
        s3ServiceRoute7,
        sessions,
      )(writeGetObjectResponseOperation()),
  );

/** The makeS3Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3Client = /* @__PURE__ */ map(
  /* @__PURE__ */ all({ aws: AwsClient, session: sessionContext }),
  ({ aws, session: { sessions, createSession } }) => {
    const bindOperation = aws.bindOperation(s3Service, sessions);
    const bindStreamingOperation = aws.bindStreamingOperation(
      s3Service,
      sessions,
    );
    const bindEventStreamOperation = aws.bindEventStreamOperation(
      s3Service,
      sessions,
    );
    const bindOperationPages = aws.bindOperationPages(s3Service, sessions);
    const listBucketsOperationDefinition = listBucketsOperation();
    const listDirectoryBucketsOperationDefinition =
      listDirectoryBucketsOperation();
    const listObjectAnnotationsOperationDefinition =
      listObjectAnnotationsOperation();
    const listObjectsV2OperationDefinition = listObjectsV2Operation();
    const listPartsOperationDefinition = listPartsOperation();
    return {
      /** This operation aborts a multipart upload. After a multipart upload is aborted, no additional parts can be uploaded using that upload ID. The storage consumed by any previously uploaded parts will be freed. However, if any part uploads are currently in progress, those part uploads might or might not succeed. As a result, it might be necessary to abort a given multipart upload multiple times in order to completely free all storage consumed by all parts. */
      abortMultipartUpload: bindOperation(abortMultipartUploadOperation()),
      /** Completes a multipart upload by assembling previously uploaded parts. */
      completeMultipartUpload: bindOperation(
        completeMultipartUploadOperation(),
      ),
      /** Creates a copy of an object that is already stored in Amazon S3. */
      copyObject: bindOperation(copyObjectOperation()),
      /** This action creates an Amazon S3 bucket. To create an Amazon S3 on Outposts bucket, see CreateBucket . */
      createBucket: bindOperation(createBucketOperation()),
      /** Creates an S3 Metadata V2 metadata configuration for a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
      createBucketMetadataConfiguration: bindOperation(
        createBucketMetadataConfigurationOperation(),
      ),
      /** We recommend that you create your S3 Metadata configurations by using the V2 CreateBucketMetadataConfiguration API operation. We no longer recommend using the V1 CreateBucketMetadataTableConfiguration API operation. Success means AWS accepted the request. */
      createBucketMetadataTableConfiguration: bindOperation(
        createBucketMetadataTableConfigurationOperation(),
      ),
      /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
      createMultipartUpload: bindOperation(createMultipartUploadOperation()),
      /** Creates a session that establishes temporary security credentials to support fast authentication and authorization for the Zonal endpoint API operations on directory buckets. For more information about Zonal endpoint API operations that include the Availability Zone in the request endpoint, see S3 Express One Zone APIs in the Amazon S3 User Guide. */
      createSession,
      /** Deletes the S3 bucket. All objects (including all object versions and delete markers) in the bucket must be deleted before the bucket itself can be deleted. Success means AWS accepted the request. */
      deleteBucket: bindOperation(deleteBucketOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      deleteBucketAnalyticsConfiguration: bindOperation(
        deleteBucketAnalyticsConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      deleteBucketCors: bindOperation(deleteBucketCorsOperation()),
      /** This implementation of the DELETE action resets the default encryption for the bucket as server-side encryption with Amazon S3 managed keys (SSE-S3). Success means AWS accepted the request. */
      deleteBucketEncryption: bindOperation(deleteBucketEncryptionOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      deleteBucketIntelligentTieringConfiguration: bindOperation(
        deleteBucketIntelligentTieringConfigurationOperation(),
      ),
      /** Deletes an S3 Inventory configuration (identified by the inventory ID) from the bucket. Success means AWS accepted the request. */
      deleteBucketInventoryConfiguration: bindOperation(
        deleteBucketInventoryConfigurationOperation(),
      ),
      /** Deletes the lifecycle configuration from the specified bucket. Amazon S3 removes all the lifecycle configuration rules in the lifecycle subresource associated with the bucket. Your objects never expire, and Amazon S3 no longer automatically deletes any objects on the basis of rules contained in the deleted lifecycle configuration. Success means AWS accepted the request. */
      deleteBucketLifecycle: bindOperation(deleteBucketLifecycleOperation()),
      /** Deletes an S3 Metadata configuration from a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
      deleteBucketMetadataConfiguration: bindOperation(
        deleteBucketMetadataConfigurationOperation(),
      ),
      /** We recommend that you delete your S3 Metadata configurations by using the V2 DeleteBucketMetadataConfiguration API operation. We no longer recommend using the V1 DeleteBucketMetadataTableConfiguration API operation. Success means AWS accepted the request. */
      deleteBucketMetadataTableConfiguration: bindOperation(
        deleteBucketMetadataTableConfigurationOperation(),
      ),
      /** Deletes a metrics configuration for the Amazon CloudWatch request metrics (specified by the metrics configuration ID) from the bucket. Note that this doesn't include the daily storage metrics. Success means AWS accepted the request. */
      deleteBucketMetricsConfiguration: bindOperation(
        deleteBucketMetricsConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      deleteBucketOwnershipControls: bindOperation(
        deleteBucketOwnershipControlsOperation(),
      ),
      /** Deletes the policy of a specified bucket. Success means AWS accepted the request. */
      deleteBucketPolicy: bindOperation(deleteBucketPolicyOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      deleteBucketReplication: bindOperation(
        deleteBucketReplicationOperation(),
      ),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      deleteBucketTagging: bindOperation(deleteBucketTaggingOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      deleteBucketWebsite: bindOperation(deleteBucketWebsiteOperation()),
      /** Removes an object from a bucket. The behavior depends on the bucket's versioning state: */
      deleteObject: bindOperation(deleteObjectOperation()),
      /** Deletes a specific annotation from an Amazon S3 object. Use the x-amz-object-if-match header to perform a conditional delete that only succeeds if the object's ETag matches the provided value, preventing race conditions during concurrent updates. */
      deleteObjectAnnotation: bindOperation(deleteObjectAnnotationOperation()),
      /** This operation is not supported for directory buckets. */
      deleteObjectTagging: bindOperation(deleteObjectTaggingOperation()),
      /** This operation enables you to delete multiple objects from a bucket using a single HTTP request. If you know the object keys that you want to delete, then this operation provides a suitable alternative to sending individual delete requests, reducing per-request overhead. */
      deleteObjects: bindOperation(deleteObjectsOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      deletePublicAccessBlock: bindOperation(
        deletePublicAccessBlockOperation(),
      ),
      /** Returns the attribute-based access control (ABAC) property of the general purpose bucket. If ABAC is enabled on your bucket, you can use tags on the bucket for access control. For more information, see Enabling ABAC in general purpose buckets. */
      getBucketAbac: bindOperation(getBucketAbacOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketAccelerateConfiguration: bindOperation(
        getBucketAccelerateConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. */
      getBucketAcl: bindOperation(getBucketAclOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketAnalyticsConfiguration: bindOperation(
        getBucketAnalyticsConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. */
      getBucketCors: bindOperation(getBucketCorsOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketDefaultStorageClass: bindOperation(
        getBucketDefaultStorageClassOperation(),
      ),
      /** Returns the default encryption configuration for an Amazon S3 bucket. By default, all buckets have a default encryption configuration that uses server-side encryption with Amazon S3 managed keys (SSE-S3). This operation also returns the BucketKeyEnabled and BlockedEncryptionTypes statuses. */
      getBucketEncryption: bindOperation(getBucketEncryptionOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketIntelligentTieringConfiguration: bindOperation(
        getBucketIntelligentTieringConfigurationOperation(),
      ),
      /** Returns an S3 Inventory configuration (identified by the inventory configuration ID) from the bucket. */
      getBucketInventoryConfiguration: bindOperation(
        getBucketInventoryConfigurationOperation(),
      ),
      /** Returns the lifecycle configuration information set on the bucket. For information about lifecycle configuration, see Object Lifecycle Management. */
      getBucketLifecycleConfiguration: bindOperation(
        getBucketLifecycleConfigurationOperation(),
      ),
      /** Using the GetBucketLocation operation is no longer a best practice. To return the Region that a bucket resides in, we recommend that you use the HeadBucket operation instead. For backward compatibility, Amazon S3 continues to support the GetBucketLocation operation. */
      getBucketLocation: bindOperation(getBucketLocationOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketLogging: bindOperation(getBucketLoggingOperation()),
      /** Retrieves the S3 Metadata configuration for a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. */
      getBucketMetadataConfiguration: bindOperation(
        getBucketMetadataConfigurationOperation(),
      ),
      /** We recommend that you retrieve your S3 Metadata configurations by using the V2 GetBucketMetadataConfiguration API operation. We no longer recommend using the V1 GetBucketMetadataTableConfiguration API operation. */
      getBucketMetadataTableConfiguration: bindOperation(
        getBucketMetadataTableConfigurationOperation(),
      ),
      /** Gets a metrics configuration (specified by the metrics configuration ID) from the bucket. Note that this doesn't include the daily storage metrics. */
      getBucketMetricsConfiguration: bindOperation(
        getBucketMetricsConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. */
      getBucketNotificationConfiguration: bindOperation(
        getBucketNotificationConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. */
      getBucketOwnershipControls: bindOperation(
        getBucketOwnershipControlsOperation(),
      ),
      /** Returns the policy of a specified bucket. */
      getBucketPolicy: bindOperation(getBucketPolicyOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketPolicyStatus: bindOperation(getBucketPolicyStatusOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketReplication: bindOperation(getBucketReplicationOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketRequestPayment: bindOperation(
        getBucketRequestPaymentOperation(),
      ),
      /** This operation is not supported for directory buckets. */
      getBucketTagging: bindOperation(getBucketTaggingOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketVersioning: bindOperation(getBucketVersioningOperation()),
      /** This operation is not supported for directory buckets. */
      getBucketWebsite: bindOperation(getBucketWebsiteOperation()),
      /** Retrieves an object from Amazon S3. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getObject: flow(
        bindStreamingOperation(getObjectOperation()),
        map((response) => assign(response.headers, { Body: response.body })),
      ),
      /** This operation is not supported for directory buckets. */
      getObjectAcl: bindOperation(getObjectAclOperation()),
      /** Retrieves an annotation from an Amazon S3 object. To use this operation, you must have the s3:GetObjectAnnotation permission. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getObjectAnnotation: flow(
        bindStreamingOperation(getObjectAnnotationOperation()),
        map((response) =>
          assign(response.headers, { AnnotationPayload: response.body }),
        ),
      ),
      /** Retrieves all of the metadata from an object without returning the object itself. This operation is useful if you're interested only in an object's metadata. */
      getObjectAttributes: bindOperation(getObjectAttributesOperation()),
      /** This operation is not supported for directory buckets. */
      getObjectLegalHold: bindOperation(getObjectLegalHoldOperation()),
      /** This operation is not supported for directory buckets. */
      getObjectLockConfiguration: bindOperation(
        getObjectLockConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. */
      getObjectRetention: bindOperation(getObjectRetentionOperation()),
      /** This operation is not supported for directory buckets. */
      getObjectTagging: bindOperation(getObjectTaggingOperation()),
      /** This operation is not supported for directory buckets. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getObjectTorrent: flow(
        bindStreamingOperation(getObjectTorrentOperation()),
        map((response) => assign(response.headers, { Body: response.body })),
      ),
      /** Retrieves a single part of an in-progress or completed multipart upload. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      getPart: flow(
        bindStreamingOperation(getPartOperation()),
        map((response) => assign(response.headers, { Body: response.body })),
      ),
      /** This operation is not supported for directory buckets. */
      getPublicAccessBlock: bindOperation(getPublicAccessBlockOperation()),
      /** You can use this operation to determine if a bucket exists and if you have permission to access it. The action returns a 200 OK HTTP status code if the bucket exists and you have permission to access it. You can make a HeadBucket call on any bucket name to any Region in the partition, and regardless of the permissions on the bucket, you will receive a response header with the correct bucket location so that you can then make a proper, signed request to the appropriate Regional endpoint. */
      headBucket: bindOperation(headBucketOperation()),
      /** The HEAD operation retrieves metadata from an object without returning the object itself. This operation is useful if you're interested only in an object's metadata. */
      headObject: bindOperation(headObjectOperation()),
      /** This operation is not supported for directory buckets. */
      listBucketAnalyticsConfigurations: bindOperation(
        listBucketAnalyticsConfigurationsOperation(),
      ),
      /** This operation is not supported for directory buckets. */
      listBucketIntelligentTieringConfigurations: bindOperation(
        listBucketIntelligentTieringConfigurationsOperation(),
      ),
      /** Returns a list of S3 Inventory configurations for the bucket. You can have up to 1,000 inventory configurations per bucket. */
      listBucketInventoryConfigurations: bindOperation(
        listBucketInventoryConfigurationsOperation(),
      ),
      /** Lists the metrics configurations for the bucket. The metrics configurations are only for the request metrics of the bucket and do not provide information on daily storage metrics. You can have up to 1,000 configurations per bucket. */
      listBucketMetricsConfigurations: bindOperation(
        listBucketMetricsConfigurationsOperation(),
      ),
      /** This operation is not supported for directory buckets. This call returns one page. Use listBucketsPages to read subsequent pages. */
      listBuckets: bindOperation(listBucketsOperationDefinition),
      /** Returns a list of all Amazon S3 directory buckets owned by the authenticated sender of the request. For more information about directory buckets, see Directory buckets in the Amazon S3 User Guide. This call returns one page. Use listDirectoryBucketsPages to read subsequent pages. */
      listDirectoryBuckets: bindOperation(
        listDirectoryBucketsOperationDefinition,
      ),
      /** This operation lists in-progress multipart uploads in a bucket. An in-progress multipart upload is a multipart upload that has been initiated by the CreateMultipartUpload request, but has not yet been completed or aborted. */
      listMultipartUploads: bindOperation(listMultipartUploadsOperation()),
      /** Lists the annotations attached to an Amazon S3 object. Results are paginated, with a maximum of 1,000 annotations per object. Use the AnnotationPrefix parameter to filter the results by name prefix. This call returns one page. Use listObjectAnnotationsPages to read subsequent pages. */
      listObjectAnnotations: bindOperation(
        listObjectAnnotationsOperationDefinition,
      ),
      /** This operation is not supported for directory buckets. */
      listObjectVersions: bindOperation(listObjectVersionsOperation()),
      /** This operation is not supported for directory buckets. */
      listObjects: bindOperation(listObjectsOperation()),
      /** Returns some or all (up to 1,000) of the objects in a bucket with each request. You can use the request parameters as selection criteria to return a subset of the objects in a bucket. A 200 OK response can contain valid or invalid XML. Make sure to design your application to parse the contents of the response and handle it appropriately. For more information about listing objects, see Listing object keys programmatically in the Amazon S3 User Guide. To get a list of your buckets, see ListBuckets. This call returns one page. Use listObjectsV2Pages to read subsequent pages. */
      listObjectsV2: bindOperation(listObjectsV2OperationDefinition),
      /** Lists the parts that have been uploaded for a specific multipart upload. This call returns one page. Use listPartsPages to read subsequent pages. */
      listParts: bindOperation(listPartsOperationDefinition),
      /** Sets the attribute-based access control (ABAC) property of the general purpose bucket. You must have s3:PutBucketABAC permission to perform this action. When you enable ABAC, you can use tags for access control on your buckets. Additionally, when ABAC is enabled, you must use the TagResource and UntagResource actions to manage tags on your buckets. You can nolonger use the PutBucketTagging and DeleteBucketTagging actions to tag your bucket. For more information, see Enabling ABAC in general purpose buckets. Success means AWS accepted the request. */
      putBucketAbac: bindOperation(putBucketAbacOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketAccelerateConfiguration: bindOperation(
        putBucketAccelerateConfigurationOperation(),
      ),
      /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. Success means AWS accepted the request. */
      putBucketAcl: bindOperation(putBucketAclOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketAnalyticsConfiguration: bindOperation(
        putBucketAnalyticsConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketCors: bindOperation(putBucketCorsOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketDefaultStorageClass: bindOperation(
        putBucketDefaultStorageClassOperation(),
      ),
      /** This operation configures default encryption and Amazon S3 Bucket Keys for an existing bucket. You can also block encryption types using this operation. Success means AWS accepted the request. */
      putBucketEncryption: bindOperation(putBucketEncryptionOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketIntelligentTieringConfiguration: bindOperation(
        putBucketIntelligentTieringConfigurationOperation(),
      ),
      /** This implementation of the PUT action adds an S3 Inventory configuration (identified by the inventory ID) to the bucket. You can have up to 1,000 inventory configurations per bucket. Success means AWS accepted the request. */
      putBucketInventoryConfiguration: bindOperation(
        putBucketInventoryConfigurationOperation(),
      ),
      /** Creates a new lifecycle configuration for the bucket or replaces an existing lifecycle configuration. Keep in mind that this will overwrite an existing lifecycle configuration, so if you want to retain any configuration details, they must be included in the new lifecycle configuration. For information about lifecycle configuration, see Managing your storage lifecycle. */
      putBucketLifecycleConfiguration: bindOperation(
        putBucketLifecycleConfigurationOperation(),
      ),
      /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. Success means AWS accepted the request. */
      putBucketLogging: bindOperation(putBucketLoggingOperation()),
      /** Sets a metrics configuration (specified by the metrics configuration ID) for the bucket. You can have up to 1,000 metrics configurations per bucket. If you're updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don't include the elements you want to keep, they are erased. Success means AWS accepted the request. */
      putBucketMetricsConfiguration: bindOperation(
        putBucketMetricsConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketNotificationConfiguration: bindOperation(
        putBucketNotificationConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketOwnershipControls: bindOperation(
        putBucketOwnershipControlsOperation(),
      ),
      /** Applies an Amazon S3 bucket policy to an Amazon S3 bucket. Success means AWS accepted the request. */
      putBucketPolicy: bindOperation(putBucketPolicyOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketReplication: bindOperation(putBucketReplicationOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketRequestPayment: bindOperation(
        putBucketRequestPaymentOperation(),
      ),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketTagging: bindOperation(putBucketTaggingOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketVersioning: bindOperation(putBucketVersioningOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putBucketWebsite: bindOperation(putBucketWebsiteOperation()),
      /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
      putObject: bindOperation(putObjectOperation()),
      /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
      putObjectAcl: bindOperation(putObjectAclOperation()),
      /** Attaches an annotation to an Amazon S3 object. An annotation is a named payload of 1 byte to 1 MiB that you can associate with a specific object or object version. Each object can have up to 1,000 annotations. */
      putObjectAnnotation: bindOperation(putObjectAnnotationOperation()),
      /** This operation is not supported for directory buckets. */
      putObjectLegalHold: bindOperation(putObjectLegalHoldOperation()),
      /** This operation is not supported for directory buckets. */
      putObjectLockConfiguration: bindOperation(
        putObjectLockConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets. */
      putObjectRetention: bindOperation(putObjectRetentionOperation()),
      /** This operation is not supported for directory buckets. */
      putObjectTagging: bindOperation(putObjectTaggingOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      putPublicAccessBlock: bindOperation(putPublicAccessBlockOperation()),
      /** Renames an existing object in a directory bucket that uses the S3 Express One Zone storage class. You can use RenameObject by specifying an existing object’s name as the source and the new name of the object as the destination within the same directory bucket. */
      renameObject: bindOperation(renameObjectOperation()),
      /** This operation is not supported for directory buckets. */
      restoreObject: bindOperation(restoreObjectOperation()),
      /** This operation is not supported for directory buckets. Reading the stream starts the request. Stop reading to release the response. */
      selectObjectContent: bindEventStreamOperation(
        selectObjectContentOperation(),
        Union([
          Struct({ eventType: Literal("Cont"), payload: FxSchema_Uint8Array }),
          Struct({ eventType: Literal("End"), payload: FxSchema_Uint8Array }),
          Struct({
            eventType: Literal("Progress"),
            payload: awsRestXmlStructuredEvent(
              "Progress",
              Schemas_ProgressEvent.fields.Details.schema,
            ),
          }),
          Struct({
            eventType: Literal("Records"),
            payload: RecordsEvent.fields.Payload.schema,
          }),
          Struct({
            eventType: Literal("Stats"),
            payload: awsRestXmlStructuredEvent(
              "Stats",
              StatsEvent.fields.Details.schema,
            ),
          }),
        ]).pipe(toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      /** Updates the annotation table configuration for an Amazon S3 bucket's metadata configuration. Use this operation to enable or disable the annotation table, or to update its associated IAM role. Success means AWS accepted the request. */
      updateBucketMetadataAnnotationTableConfiguration: bindOperation(
        updateBucketMetadataAnnotationTableConfigurationOperation(),
      ),
      /** Enables or disables a live inventory table for an S3 Metadata configuration on a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
      updateBucketMetadataInventoryTableConfiguration: bindOperation(
        updateBucketMetadataInventoryTableConfigurationOperation(),
      ),
      /** Enables or disables journal table record expiration for an S3 Metadata configuration on a general purpose bucket. For more information, see Accelerating data discovery with S3 Metadata in the Amazon S3 User Guide. Success means AWS accepted the request. */
      updateBucketMetadataJournalTableConfiguration: bindOperation(
        updateBucketMetadataJournalTableConfigurationOperation(),
      ),
      /** This operation is not supported for directory buckets or Amazon S3 on Outposts buckets. */
      updateObjectEncryption: bindOperation(updateObjectEncryptionOperation()),
      /** Uploads a part in a multipart upload. */
      uploadPart: bindOperation(uploadPartOperation()),
      /** Uploads a part by copying data from an existing object as data source. To specify the data source, you add the request header x-amz-copy-source in your request. To specify a byte range, you add the request header x-amz-copy-source-range in your request. */
      uploadPartCopy: bindOperation(uploadPartCopyOperation()),
      /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
      writeGetObjectResponse: bindOperation(writeGetObjectResponseOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBucketsPages: bindOperationPages(listBucketsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDirectoryBucketsPages: bindOperationPages(
        listDirectoryBucketsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObjectAnnotationsPages: bindOperationPages(
        listObjectAnnotationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObjectsV2Pages: bindOperationPages(listObjectsV2OperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPartsPages: bindOperationPages(listPartsOperationDefinition),
    };
  },
);
