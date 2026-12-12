// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { AwsDownloadBody, AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import {
  awsXmlEmptyStructure,
  awsXmlList,
  awsXmlMap,
  awsXmlNamespace,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\/?.+\\/.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^arn:[^:]+:(s3|s3express):", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

export const NoSuchUpload = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
);

export type NoSuchUpload = typeof NoSuchUpload.Type;

export const ObjectNotInActiveTierError = NoSuchUpload;

export type ObjectNotInActiveTierError = typeof ObjectNotInActiveTierError.Type;

export const CreateBucketOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Location: Schema.optionalKey(Schema.String),
      BucketArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    }),
  ),
);

export type CreateBucketOutput = typeof CreateBucketOutput.Type;

export const BucketAlreadyExists = NoSuchUpload;

export type BucketAlreadyExists = typeof BucketAlreadyExists.Type;

export const BucketAlreadyOwnedByYou = NoSuchUpload;

export type BucketAlreadyOwnedByYou = typeof BucketAlreadyOwnedByYou.Type;

export const NoSuchBucket = NoSuchUpload;

export type NoSuchBucket = typeof NoSuchBucket.Type;

export const DeleteBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type DeleteBucketRequest = typeof DeleteBucketRequest.Type;

export const DeleteBucketAnalyticsConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      Id: Schema.String,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type DeleteBucketAnalyticsConfigurationRequest =
  typeof DeleteBucketAnalyticsConfigurationRequest.Type;

export const DeleteBucketCorsRequest = DeleteBucketRequest;

export type DeleteBucketCorsRequest = typeof DeleteBucketCorsRequest.Type;

export const DeleteBucketEncryptionRequest = DeleteBucketRequest;

export type DeleteBucketEncryptionRequest =
  typeof DeleteBucketEncryptionRequest.Type;

export const DeleteBucketIntelligentTieringConfigurationRequest =
  DeleteBucketAnalyticsConfigurationRequest;

export type DeleteBucketIntelligentTieringConfigurationRequest =
  typeof DeleteBucketIntelligentTieringConfigurationRequest.Type;

export const DeleteBucketInventoryConfigurationRequest =
  DeleteBucketAnalyticsConfigurationRequest;

export type DeleteBucketInventoryConfigurationRequest =
  typeof DeleteBucketInventoryConfigurationRequest.Type;

export const DeleteBucketLifecycleRequest = DeleteBucketRequest;

export type DeleteBucketLifecycleRequest =
  typeof DeleteBucketLifecycleRequest.Type;

export const DeleteBucketMetadataConfigurationRequest = DeleteBucketRequest;

export type DeleteBucketMetadataConfigurationRequest =
  typeof DeleteBucketMetadataConfigurationRequest.Type;

export const DeleteBucketMetadataTableConfigurationRequest =
  DeleteBucketRequest;

export type DeleteBucketMetadataTableConfigurationRequest =
  typeof DeleteBucketMetadataTableConfigurationRequest.Type;

export const DeleteBucketMetricsConfigurationRequest =
  DeleteBucketAnalyticsConfigurationRequest;

export type DeleteBucketMetricsConfigurationRequest =
  typeof DeleteBucketMetricsConfigurationRequest.Type;

export const DeleteBucketOwnershipControlsRequest = DeleteBucketRequest;

export type DeleteBucketOwnershipControlsRequest =
  typeof DeleteBucketOwnershipControlsRequest.Type;

export const DeleteBucketPolicyRequest = DeleteBucketRequest;

export type DeleteBucketPolicyRequest = typeof DeleteBucketPolicyRequest.Type;

export const DeleteBucketReplicationRequest = DeleteBucketRequest;

export type DeleteBucketReplicationRequest =
  typeof DeleteBucketReplicationRequest.Type;

export const DeleteBucketTaggingRequest = DeleteBucketRequest;

export type DeleteBucketTaggingRequest = typeof DeleteBucketTaggingRequest.Type;

export const DeleteBucketWebsiteRequest = DeleteBucketRequest;

export type DeleteBucketWebsiteRequest = typeof DeleteBucketWebsiteRequest.Type;

export const NoSuchKey = NoSuchUpload;

export type NoSuchKey = typeof NoSuchKey.Type;

export const DeleteObjectTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    VersionId: Schema.optionalKey(Schema.String),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type DeleteObjectTaggingRequest = typeof DeleteObjectTaggingRequest.Type;

export const DeleteObjectTaggingOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      VersionId: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type DeleteObjectTaggingOutput = typeof DeleteObjectTaggingOutput.Type;

export const DeletePublicAccessBlockRequest = DeleteBucketRequest;

export type DeletePublicAccessBlockRequest =
  typeof DeletePublicAccessBlockRequest.Type;

export const GetBucketAbacRequest = DeleteBucketRequest;

export type GetBucketAbacRequest = typeof GetBucketAbacRequest.Type;

export const GetBucketAclRequest = DeleteBucketRequest;

export type GetBucketAclRequest = typeof GetBucketAclRequest.Type;

export const GetBucketAnalyticsConfigurationRequest =
  DeleteBucketAnalyticsConfigurationRequest;

export type GetBucketAnalyticsConfigurationRequest =
  typeof GetBucketAnalyticsConfigurationRequest.Type;

export const GetBucketCorsRequest = DeleteBucketRequest;

export type GetBucketCorsRequest = typeof GetBucketCorsRequest.Type;

export const GetBucketEncryptionRequest = DeleteBucketRequest;

export type GetBucketEncryptionRequest = typeof GetBucketEncryptionRequest.Type;

export const GetBucketIntelligentTieringConfigurationRequest =
  DeleteBucketAnalyticsConfigurationRequest;

export type GetBucketIntelligentTieringConfigurationRequest =
  typeof GetBucketIntelligentTieringConfigurationRequest.Type;

export const GetBucketInventoryConfigurationRequest =
  DeleteBucketAnalyticsConfigurationRequest;

export type GetBucketInventoryConfigurationRequest =
  typeof GetBucketInventoryConfigurationRequest.Type;

export const GetBucketLifecycleConfigurationRequest = DeleteBucketRequest;

export type GetBucketLifecycleConfigurationRequest =
  typeof GetBucketLifecycleConfigurationRequest.Type;

export const GetBucketLocationRequest = DeleteBucketRequest;

export type GetBucketLocationRequest = typeof GetBucketLocationRequest.Type;

export const GetBucketLoggingRequest = DeleteBucketRequest;

export type GetBucketLoggingRequest = typeof GetBucketLoggingRequest.Type;

export const GetBucketMetadataConfigurationRequest = DeleteBucketRequest;

export type GetBucketMetadataConfigurationRequest =
  typeof GetBucketMetadataConfigurationRequest.Type;

export const GetBucketMetadataTableConfigurationRequest = DeleteBucketRequest;

export type GetBucketMetadataTableConfigurationRequest =
  typeof GetBucketMetadataTableConfigurationRequest.Type;

export const GetBucketMetricsConfigurationRequest =
  DeleteBucketAnalyticsConfigurationRequest;

export type GetBucketMetricsConfigurationRequest =
  typeof GetBucketMetricsConfigurationRequest.Type;

export const GetBucketNotificationConfigurationRequest = DeleteBucketRequest;

export type GetBucketNotificationConfigurationRequest =
  typeof GetBucketNotificationConfigurationRequest.Type;

export const GetBucketOwnershipControlsRequest = DeleteBucketRequest;

export type GetBucketOwnershipControlsRequest =
  typeof GetBucketOwnershipControlsRequest.Type;

export const GetBucketPolicyRequest = DeleteBucketRequest;

export type GetBucketPolicyRequest = typeof GetBucketPolicyRequest.Type;

export const GetBucketPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Policy: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type GetBucketPolicyOutput = typeof GetBucketPolicyOutput.Type;

export const GetBucketPolicyStatusRequest = DeleteBucketRequest;

export type GetBucketPolicyStatusRequest =
  typeof GetBucketPolicyStatusRequest.Type;

export const GetBucketReplicationRequest = DeleteBucketRequest;

export type GetBucketReplicationRequest =
  typeof GetBucketReplicationRequest.Type;

export const GetBucketRequestPaymentRequest = DeleteBucketRequest;

export type GetBucketRequestPaymentRequest =
  typeof GetBucketRequestPaymentRequest.Type;

export const GetBucketTaggingRequest = DeleteBucketRequest;

export type GetBucketTaggingRequest = typeof GetBucketTaggingRequest.Type;

export const GetBucketVersioningRequest = DeleteBucketRequest;

export type GetBucketVersioningRequest = typeof GetBucketVersioningRequest.Type;

export const GetBucketWebsiteRequest = DeleteBucketRequest;

export type GetBucketWebsiteRequest = typeof GetBucketWebsiteRequest.Type;

export const NoSuchAnnotation = NoSuchUpload;

export type NoSuchAnnotation = typeof NoSuchAnnotation.Type;

export const GetObjectLockConfigurationRequest = DeleteBucketRequest;

export type GetObjectLockConfigurationRequest =
  typeof GetObjectLockConfigurationRequest.Type;

export const GetPublicAccessBlockRequest = DeleteBucketRequest;

export type GetPublicAccessBlockRequest =
  typeof GetPublicAccessBlockRequest.Type;

export const HeadBucketRequest = DeleteBucketRequest;

export type HeadBucketRequest = typeof HeadBucketRequest.Type;

export const NotFound = NoSuchUpload;

export type NotFound = typeof NotFound.Type;

export const ListBucketAnalyticsConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ContinuationToken: Schema.optionalKey(Schema.String),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type ListBucketAnalyticsConfigurationsRequest =
  typeof ListBucketAnalyticsConfigurationsRequest.Type;

export const ListBucketIntelligentTieringConfigurationsRequest =
  ListBucketAnalyticsConfigurationsRequest;

export type ListBucketIntelligentTieringConfigurationsRequest =
  typeof ListBucketIntelligentTieringConfigurationsRequest.Type;

export const ListBucketInventoryConfigurationsRequest =
  ListBucketAnalyticsConfigurationsRequest;

export type ListBucketInventoryConfigurationsRequest =
  typeof ListBucketInventoryConfigurationsRequest.Type;

export const ListBucketMetricsConfigurationsRequest =
  ListBucketAnalyticsConfigurationsRequest;

export type ListBucketMetricsConfigurationsRequest =
  typeof ListBucketMetricsConfigurationsRequest.Type;

export const ListBucketsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MaxBuckets: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      ContinuationToken: Schema.optionalKey(Schema.String),
      Prefix: Schema.optionalKey(Schema.String),
      BucketRegion: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListBucketsRequest = typeof ListBucketsRequest.Type;

export const ListDirectoryBucketsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ContinuationToken: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0),
            Schema.isMaxCodePoints(1024),
          ),
        ),
        MaxDirectoryBuckets: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      }),
    ),
);

export type ListDirectoryBucketsRequest =
  typeof ListDirectoryBucketsRequest.Type;

export const InvalidPrefix = NoSuchUpload;

export type InvalidPrefix = typeof InvalidPrefix.Type;

export const EncryptionTypeMismatch = NoSuchUpload;

export type EncryptionTypeMismatch = typeof EncryptionTypeMismatch.Type;

export const InvalidRequest = NoSuchUpload;

export type InvalidRequest = typeof InvalidRequest.Type;

export const InvalidWriteOffset = NoSuchUpload;

export type InvalidWriteOffset = typeof InvalidWriteOffset.Type;

export const TooManyParts = NoSuchUpload;

export type TooManyParts = typeof TooManyParts.Type;

export const AnnotationLimitExceeded = NoSuchUpload;

export type AnnotationLimitExceeded = typeof AnnotationLimitExceeded.Type;

export const AnnotationNameTooLong = NoSuchUpload;

export type AnnotationNameTooLong = typeof AnnotationNameTooLong.Type;

export const InvalidAnnotationName = NoSuchUpload;

export type InvalidAnnotationName = typeof InvalidAnnotationName.Type;

export const UnsupportedMediaType = NoSuchUpload;

export type UnsupportedMediaType = typeof UnsupportedMediaType.Type;

export const PutObjectTaggingOutput = DeleteObjectTaggingOutput;

export type PutObjectTaggingOutput = typeof PutObjectTaggingOutput.Type;

export const RenameObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    RenameSource: Schema.String.check(schemaPattern),
    DestinationIfMatch: Schema.optionalKey(Schema.String),
    DestinationIfNoneMatch: Schema.optionalKey(Schema.String),
    DestinationIfModifiedSince: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    DestinationIfUnmodifiedSince: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    SourceIfMatch: Schema.optionalKey(Schema.String),
    SourceIfNoneMatch: Schema.optionalKey(Schema.String),
    SourceIfModifiedSince: Schema.optionalKey(Schema.String),
    SourceIfUnmodifiedSince: Schema.optionalKey(Schema.String),
    ClientToken: Schema.optionalKey(Schema.String),
  }),
);

export type RenameObjectRequest = typeof RenameObjectRequest.Type;

export const RenameObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(Schema.Record(Schema.String, Schema.Never)),
);

export type RenameObjectOutput = typeof RenameObjectOutput.Type;

export const IdempotencyParameterMismatch = NoSuchUpload;

export type IdempotencyParameterMismatch =
  typeof IdempotencyParameterMismatch.Type;

export const ObjectAlreadyInActiveTierError = NoSuchUpload;

export type ObjectAlreadyInActiveTierError =
  typeof ObjectAlreadyInActiveTierError.Type;

export const AccessDenied = NoSuchUpload;

export type AccessDenied = typeof AccessDenied.Type;

export const RequestPayer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("requester").annotate({ identifier: "RequestPayer" }),
);

export type RequestPayer = typeof RequestPayer.Type;

export const RequestCharged = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("requester").annotate({ identifier: "RequestCharged" }),
);

export type RequestCharged = typeof RequestCharged.Type;

export const ChecksumType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPOSITE"),
    Schema.Literal("FULL_OBJECT"),
  ]).annotate({ identifier: "ChecksumType" }),
);

export type ChecksumType = typeof ChecksumType.Type;

export const ServerSideEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AES256"),
    Schema.Literal("aws:fsx"),
    Schema.Literal("aws:backup"),
    Schema.Literal("aws:kms"),
    Schema.Literal("aws:kms:dsse"),
  ]).annotate({ identifier: "ServerSideEncryption" }),
);

export type ServerSideEncryption = typeof ServerSideEncryption.Type;

export const ObjectCannedACL = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("private"),
    Schema.Literal("public-read"),
    Schema.Literal("public-read-write"),
    Schema.Literal("authenticated-read"),
    Schema.Literal("aws-exec-read"),
    Schema.Literal("bucket-owner-read"),
    Schema.Literal("bucket-owner-full-control"),
  ]).annotate({ identifier: "ObjectCannedACL" }),
);

export type ObjectCannedACL = typeof ObjectCannedACL.Type;

export const ChecksumAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CRC32"),
    Schema.Literal("CRC32C"),
    Schema.Literal("SHA1"),
    Schema.Literal("SHA256"),
    Schema.Literal("CRC64NVME"),
    Schema.Literal("SHA512"),
    Schema.Literal("MD5"),
    Schema.Literal("XXHASH64"),
    Schema.Literal("XXHASH3"),
    Schema.Literal("XXHASH128"),
  ]).annotate({ identifier: "ChecksumAlgorithm" }),
);

export type ChecksumAlgorithm = typeof ChecksumAlgorithm.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "Metadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metadata = typeof Metadata.Type;

export const MetadataDirective = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("COPY"), Schema.Literal("REPLACE")]).annotate({
    identifier: "MetadataDirective",
  }),
);

export type MetadataDirective = typeof MetadataDirective.Type;

export const TaggingDirective = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("COPY"), Schema.Literal("REPLACE")]).annotate({
    identifier: "TaggingDirective",
  }),
);

export type TaggingDirective = typeof TaggingDirective.Type;

export const AnnotationDirective = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("COPY"), Schema.Literal("EXCLUDE")]).annotate({
    identifier: "AnnotationDirective",
  }),
);

export type AnnotationDirective = typeof AnnotationDirective.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("REDUCED_REDUNDANCY"),
    Schema.Literal("STANDARD_IA"),
    Schema.Literal("ONEZONE_IA"),
    Schema.Literal("INTELLIGENT_TIERING"),
    Schema.Literal("GLACIER"),
    Schema.Literal("DEEP_ARCHIVE"),
    Schema.Literal("OUTPOSTS"),
    Schema.Literal("GLACIER_IR"),
    Schema.Literal("SNOW"),
    Schema.Literal("EXPRESS_ONEZONE"),
    Schema.Literal("FSX_OPENZFS"),
    Schema.Literal("FSX_ONTAP"),
    Schema.Literal("AWS_BACKUP_WARM"),
    Schema.Literal("AWS_BACKUP_LOW_COST_WARM"),
  ]).annotate({ identifier: "StorageClass" }),
);

export type StorageClass = typeof StorageClass.Type;

export const ObjectLockMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GOVERNANCE"),
    Schema.Literal("COMPLIANCE"),
  ]).annotate({ identifier: "ObjectLockMode" }),
);

export type ObjectLockMode = typeof ObjectLockMode.Type;

export const ObjectLockLegalHoldStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ON"), Schema.Literal("OFF")]).annotate({
    identifier: "ObjectLockLegalHoldStatus",
  }),
);

export type ObjectLockLegalHoldStatus = typeof ObjectLockLegalHoldStatus.Type;

export const ObjectLockEventHold = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ON"), Schema.Literal("OFF")]).annotate({
    identifier: "ObjectLockEventHold",
  }),
);

export type ObjectLockEventHold = typeof ObjectLockEventHold.Type;

export const BucketCannedACL = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("private"),
    Schema.Literal("public-read"),
    Schema.Literal("public-read-write"),
    Schema.Literal("authenticated-read"),
  ]).annotate({ identifier: "BucketCannedACL" }),
);

export type BucketCannedACL = typeof BucketCannedACL.Type;

export const ObjectOwnership = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("BucketOwnerPreferred"),
    Schema.Literal("ObjectWriter"),
    Schema.Literal("BucketOwnerEnforced"),
  ]).annotate({ identifier: "ObjectOwnership" }),
);

export type ObjectOwnership = typeof ObjectOwnership.Type;

export const BucketNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("account-regional"),
    Schema.Literal("global"),
  ]).annotate({ identifier: "BucketNamespace" }),
);

export type BucketNamespace = typeof BucketNamespace.Type;

export const SessionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ReadOnly"),
    Schema.Literal("ReadWrite"),
  ]).annotate({ identifier: "SessionMode" }),
);

export type SessionMode = typeof SessionMode.Type;

export const SessionCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessKeyId: Schema.String,
    SecretAccessKey: Schema.String.annotate({ format: "password" }),
    SessionToken: Schema.String.annotate({ format: "password" }),
    Expiration: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SessionCredentials" }),
);

export type SessionCredentials = typeof SessionCredentials.Type;

export const DeletedObject = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
      VersionId: Schema.optionalKey(Schema.String),
      DeleteMarker: Schema.optionalKey(Schema.Boolean),
      DeleteMarkerVersionId: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DeletedObject" }),
  ),
);

export type DeletedObject = typeof DeletedObject.Type;

export const ErrorShape = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
      VersionId: Schema.optionalKey(Schema.String),
      Code: Schema.optionalKey(Schema.String),
      Message: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ErrorShape" }),
  ),
);

export type ErrorShape = typeof ErrorShape.Type;

export const BucketAccelerateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Suspended"),
  ]).annotate({ identifier: "BucketAccelerateStatus" }),
);

export type BucketAccelerateStatus = typeof BucketAccelerateStatus.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DisplayName: Schema.optionalKey(Schema.String),
      ID: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Owner" }),
  ),
);

export type Owner = typeof Owner.Type;

export const CORSRule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String),
      AllowedHeaders: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String)),
      ),
      AllowedMethods: awsXmlList(Schema.Array(Schema.String)),
      AllowedOrigins: awsXmlList(Schema.Array(Schema.String)),
      ExposeHeaders: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String)),
      ),
      MaxAgeSeconds: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "CORSRule" }),
    {
      AllowedHeaders: "AllowedHeader",
      AllowedMethods: "AllowedMethod",
      AllowedOrigins: "AllowedOrigin",
      ExposeHeaders: "ExposeHeader",
    },
  ),
);

export type CORSRule = typeof CORSRule.Type;

export const TransitionDefaultMinimumObjectSize =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("varies_by_storage_class"),
      Schema.Literal("all_storage_classes_128K"),
    ]).annotate({ identifier: "TransitionDefaultMinimumObjectSize" }),
  );

export type TransitionDefaultMinimumObjectSize =
  typeof TransitionDefaultMinimumObjectSize.Type;

export const BucketLocationConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("af-south-1"),
    Schema.Literal("ap-east-1"),
    Schema.Literal("ap-east-2"),
    Schema.Literal("ap-northeast-1"),
    Schema.Literal("ap-northeast-2"),
    Schema.Literal("ap-northeast-3"),
    Schema.Literal("ap-south-1"),
    Schema.Literal("ap-south-2"),
    Schema.Literal("ap-southeast-1"),
    Schema.Literal("ap-southeast-2"),
    Schema.Literal("ap-southeast-3"),
    Schema.Literal("ap-southeast-4"),
    Schema.Literal("ap-southeast-5"),
    Schema.Literal("ap-southeast-6"),
    Schema.Literal("ap-southeast-7"),
    Schema.Literal("ca-central-1"),
    Schema.Literal("ca-west-1"),
    Schema.Literal("cn-north-1"),
    Schema.Literal("cn-northwest-1"),
    Schema.Literal("EU"),
    Schema.Literal("eu-central-1"),
    Schema.Literal("eu-central-2"),
    Schema.Literal("eu-north-1"),
    Schema.Literal("eu-south-1"),
    Schema.Literal("eu-south-2"),
    Schema.Literal("eu-west-1"),
    Schema.Literal("eu-west-2"),
    Schema.Literal("eu-west-3"),
    Schema.Literal("il-central-1"),
    Schema.Literal("me-central-1"),
    Schema.Literal("me-south-1"),
    Schema.Literal("mx-central-1"),
    Schema.Literal("sa-east-1"),
    Schema.Literal("us-east-2"),
    Schema.Literal("us-gov-east-1"),
    Schema.Literal("us-gov-west-1"),
    Schema.Literal("us-west-1"),
    Schema.Literal("us-west-2"),
  ]).annotate({ identifier: "BucketLocationConstraint" }),
);

export type BucketLocationConstraint = typeof BucketLocationConstraint.Type;

export const EventBridgeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "EventBridgeConfiguration",
    }),
  ),
);

export type EventBridgeConfiguration = typeof EventBridgeConfiguration.Type;

export const PolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsPublic: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "PolicyStatus" }),
  ),
);

export type PolicyStatus = typeof PolicyStatus.Type;

export const Payer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Requester"),
    Schema.Literal("BucketOwner"),
  ]).annotate({ identifier: "Payer" }),
);

export type Payer = typeof Payer.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(Schema.isMinLength(1)),
    Value: Schema.String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BucketVersioningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Suspended"),
  ]).annotate({ identifier: "BucketVersioningStatus" }),
);

export type BucketVersioningStatus = typeof BucketVersioningStatus.Type;

export const MFADeleteStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "MFADeleteStatus" }),
);

export type MFADeleteStatus = typeof MFADeleteStatus.Type;

export const IndexDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Suffix: Schema.String,
  }).annotate({ identifier: "IndexDocument" }),
);

export type IndexDocument = typeof IndexDocument.Type;

export const ErrorDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(Schema.isMinLength(1)),
  }).annotate({ identifier: "ErrorDocument" }),
);

export type ErrorDocument = typeof ErrorDocument.Type;

export const ChecksumMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("ENABLED").annotate({ identifier: "ChecksumMode" }),
);

export type ChecksumMode = typeof ChecksumMode.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLETE"),
    Schema.Literal("PENDING"),
    Schema.Literal("FAILED"),
    Schema.Literal("REPLICA"),
    Schema.Literal("COMPLETED"),
  ]).annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const IntelligentTieringAccessTier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ARCHIVE_ACCESS"),
      Schema.Literal("DEEP_ARCHIVE_ACCESS"),
    ]).annotate({ identifier: "IntelligentTieringAccessTier" }),
);

export type IntelligentTieringAccessTier =
  typeof IntelligentTieringAccessTier.Type;

export const ObjectAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ETag"),
    Schema.Literal("Checksum"),
    Schema.Literal("ObjectParts"),
    Schema.Literal("StorageClass"),
    Schema.Literal("ObjectSize"),
  ]).annotate({ identifier: "ObjectAttributes" }),
);

export type ObjectAttributes = typeof ObjectAttributes.Type;

export const PublicAccessBlockConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        BlockPublicAcls: Schema.optionalKey(Schema.Boolean),
        IgnorePublicAcls: Schema.optionalKey(Schema.Boolean),
        BlockPublicPolicy: Schema.optionalKey(Schema.Boolean),
        RestrictPublicBuckets: Schema.optionalKey(Schema.Boolean),
      }).annotate({ identifier: "PublicAccessBlockConfiguration" }),
    ),
);

export type PublicAccessBlockConfiguration =
  typeof PublicAccessBlockConfiguration.Type;

export const LocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AvailabilityZone"),
    Schema.Literal("LocalZone"),
  ]).annotate({ identifier: "LocationType" }),
);

export type LocationType = typeof LocationType.Type;

export const ArchiveStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ARCHIVE_ACCESS"),
    Schema.Literal("DEEP_ARCHIVE_ACCESS"),
  ]).annotate({ identifier: "ArchiveStatus" }),
);

export type ArchiveStatus = typeof ArchiveStatus.Type;

export const Bucket = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      CreationDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      BucketRegion: Schema.optionalKey(Schema.String),
      BucketArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    }).annotate({ identifier: "Bucket" }),
  ),
);

export type Bucket = typeof Bucket.Type;

export const EncodingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("url").annotate({ identifier: "EncodingType" }),
);

export type EncodingType = typeof EncodingType.Type;

export const CommonPrefix = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CommonPrefix" }),
  ),
);

export type CommonPrefix = typeof CommonPrefix.Type;

export const OptionalObjectAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("RestoreStatus").annotate({
    identifier: "OptionalObjectAttributes",
  }),
);

export type OptionalObjectAttributes = typeof OptionalObjectAttributes.Type;

export const Part = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PartNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ETag: Schema.optionalKey(Schema.String),
      Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Part" }),
  ),
);

export type Part = typeof Part.Type;

export const Initiator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ID: Schema.optionalKey(Schema.String),
      DisplayName: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Initiator" }),
  ),
);

export type Initiator = typeof Initiator.Type;

export const ExpressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("SQL").annotate({ identifier: "ExpressionType" }),
);

export type ExpressionType = typeof ExpressionType.Type;

export const RequestProgress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Enabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "RequestProgress" }),
  ),
);

export type RequestProgress = typeof RequestProgress.Type;

export const ScanRange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Start: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      End: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "ScanRange" }),
  ),
);

export type ScanRange = typeof ScanRange.Type;

export const CopyPartResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ETag: Schema.optionalKey(Schema.String),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CopyPartResult" }),
  ),
);

export type CopyPartResult = typeof CopyPartResult.Type;

export const ContinuationEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "ContinuationEvent",
    }),
  ),
);

export type ContinuationEvent = typeof ContinuationEvent.Type;

export const EndEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "EndEvent",
    }),
  ),
);

export type EndEvent = typeof EndEvent.Type;

export const RecordsEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Payload: Schema.optionalKey(
        Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }).annotate({ identifier: "RecordsEvent" }),
  ),
);

export type RecordsEvent = typeof RecordsEvent.Type;

export const CompletedPart = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ETag: Schema.optionalKey(Schema.String),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
      PartNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "CompletedPart" }),
  ),
);

export type CompletedPart = typeof CompletedPart.Type;

export const S3TablesDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableBucketArn: Schema.String,
    TableName: Schema.String,
  }).annotate({ identifier: "S3TablesDestination" }),
);

export type S3TablesDestination = typeof S3TablesDestination.Type;

export const ObjectIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(Schema.isMinLength(1)),
    VersionId: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
    LastModifiedTime: Schema.optionalKey(Schema.String),
    Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "ObjectIdentifier" }),
);

export type ObjectIdentifier = typeof ObjectIdentifier.Type;

export const BucketAbacStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "BucketAbacStatus" }),
);

export type BucketAbacStatus = typeof BucketAbacStatus.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FULL_CONTROL"),
    Schema.Literal("WRITE"),
    Schema.Literal("WRITE_ACP"),
    Schema.Literal("READ"),
    Schema.Literal("READ_ACP"),
  ]).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const IntelligentTieringStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "IntelligentTieringStatus" }),
);

export type IntelligentTieringStatus = typeof IntelligentTieringStatus.Type;

export const InventoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Prefix: Schema.String,
  }).annotate({ identifier: "InventoryFilter" }),
);

export type InventoryFilter = typeof InventoryFilter.Type;

export const InventoryIncludedObjectVersions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("All"), Schema.Literal("Current")]).annotate({
      identifier: "InventoryIncludedObjectVersions",
    }),
);

export type InventoryIncludedObjectVersions =
  typeof InventoryIncludedObjectVersions.Type;

export const InventoryOptionalField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Size"),
    Schema.Literal("LastModifiedDate"),
    Schema.Literal("StorageClass"),
    Schema.Literal("ETag"),
    Schema.Literal("IsMultipartUploaded"),
    Schema.Literal("ReplicationStatus"),
    Schema.Literal("EncryptionStatus"),
    Schema.Literal("ObjectLockRetainUntilDate"),
    Schema.Literal("ObjectLockMode"),
    Schema.Literal("ObjectLockLegalHoldStatus"),
    Schema.Literal("ObjectLockEventHoldStatus"),
    Schema.Literal("ObjectLockEventHoldDuration"),
    Schema.Literal("IntelligentTieringAccessTier"),
    Schema.Literal("BucketKeyStatus"),
    Schema.Literal("ChecksumAlgorithm"),
    Schema.Literal("ObjectAccessControlList"),
    Schema.Literal("ObjectOwner"),
    Schema.Literal("LifecycleExpirationDate"),
    Schema.Literal("IntelligentTieringReferenceDate"),
  ]).annotate({ identifier: "InventoryOptionalField" }),
);

export type InventoryOptionalField = typeof InventoryOptionalField.Type;

export const LifecycleExpiration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
      Days: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ExpiredObjectDeleteMarker: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "LifecycleExpiration" }),
  ),
);

export type LifecycleExpiration = typeof LifecycleExpiration.Type;

export const ExpirationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "ExpirationStatus" }),
);

export type ExpirationStatus = typeof ExpirationStatus.Type;

export const NoncurrentVersionExpiration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NoncurrentDays: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        NewerNoncurrentVersions: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
      }).annotate({ identifier: "NoncurrentVersionExpiration" }),
    ),
);

export type NoncurrentVersionExpiration =
  typeof NoncurrentVersionExpiration.Type;

export const AbortIncompleteMultipartUpload = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DaysAfterInitiation: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
      }).annotate({ identifier: "AbortIncompleteMultipartUpload" }),
    ),
);

export type AbortIncompleteMultipartUpload =
  typeof AbortIncompleteMultipartUpload.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ErrorCode: Schema.optionalKey(Schema.String),
      ErrorMessage: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ErrorDetails" }),
  ),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("s3:ReducedRedundancyLostObject"),
    Schema.Literal("s3:ObjectCreated:*"),
    Schema.Literal("s3:ObjectCreated:Put"),
    Schema.Literal("s3:ObjectCreated:Post"),
    Schema.Literal("s3:ObjectCreated:Copy"),
    Schema.Literal("s3:ObjectCreated:CompleteMultipartUpload"),
    Schema.Literal("s3:ObjectRemoved:*"),
    Schema.Literal("s3:ObjectRemoved:Delete"),
    Schema.Literal("s3:ObjectRemoved:DeleteMarkerCreated"),
    Schema.Literal("s3:ObjectRestore:*"),
    Schema.Literal("s3:ObjectRestore:Post"),
    Schema.Literal("s3:ObjectRestore:Completed"),
    Schema.Literal("s3:Replication:*"),
    Schema.Literal("s3:Replication:OperationFailedReplication"),
    Schema.Literal("s3:Replication:OperationNotTracked"),
    Schema.Literal("s3:Replication:OperationMissedThreshold"),
    Schema.Literal("s3:Replication:OperationReplicatedAfterThreshold"),
    Schema.Literal("s3:ObjectRestore:Delete"),
    Schema.Literal("s3:LifecycleTransition"),
    Schema.Literal("s3:IntelligentTiering"),
    Schema.Literal("s3:ObjectAcl:Put"),
    Schema.Literal("s3:LifecycleExpiration:*"),
    Schema.Literal("s3:LifecycleExpiration:Delete"),
    Schema.Literal("s3:LifecycleExpiration:DeleteMarkerCreated"),
    Schema.Literal("s3:ObjectTagging:*"),
    Schema.Literal("s3:ObjectTagging:Put"),
    Schema.Literal("s3:ObjectTagging:Delete"),
    Schema.Literal("s3:ObjectAnnotation:*"),
    Schema.Literal("s3:ObjectAnnotation:Put"),
    Schema.Literal("s3:ObjectAnnotation:Delete"),
    Schema.Literal("s3:ObjectRetention:Put"),
  ]).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("http"), Schema.Literal("https")]).annotate({
    identifier: "Protocol",
  }),
);

export type Protocol = typeof Protocol.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HttpErrorCodeReturnedEquals: Schema.optionalKey(Schema.String),
      KeyPrefixEquals: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Condition" }),
  ),
);

export type Condition = typeof Condition.Type;

export const ObjectPart = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PartNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "ObjectPart" }),
  ),
);

export type ObjectPart = typeof ObjectPart.Type;

export const ObjectLockEnabled = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Enabled").annotate({ identifier: "ObjectLockEnabled" }),
);

export type ObjectLockEnabled = typeof ObjectLockEnabled.Type;

export const ObjectLockRetentionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GOVERNANCE"),
    Schema.Literal("COMPLIANCE"),
  ]).annotate({ identifier: "ObjectLockRetentionMode" }),
);

export type ObjectLockRetentionMode = typeof ObjectLockRetentionMode.Type;

export const EventHoldDuration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Days: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Years: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "EventHoldDuration" }),
  ),
);

export type EventHoldDuration = typeof EventHoldDuration.Type;

export const ObjectVersionStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("STANDARD").annotate({
    identifier: "ObjectVersionStorageClass",
  }),
);

export type ObjectVersionStorageClass = typeof ObjectVersionStorageClass.Type;

export const RestoreStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsRestoreInProgress: Schema.optionalKey(Schema.Boolean),
      RestoreExpiryDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "RestoreStatus" }),
  ),
);

export type RestoreStatus = typeof RestoreStatus.Type;

export const ObjectStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("REDUCED_REDUNDANCY"),
    Schema.Literal("GLACIER"),
    Schema.Literal("STANDARD_IA"),
    Schema.Literal("ONEZONE_IA"),
    Schema.Literal("INTELLIGENT_TIERING"),
    Schema.Literal("DEEP_ARCHIVE"),
    Schema.Literal("OUTPOSTS"),
    Schema.Literal("GLACIER_IR"),
    Schema.Literal("SNOW"),
    Schema.Literal("EXPRESS_ONEZONE"),
    Schema.Literal("FSX_OPENZFS"),
    Schema.Literal("FSX_ONTAP"),
    Schema.Literal("AWS_BACKUP_WARM"),
    Schema.Literal("AWS_BACKUP_LOW_COST_WARM"),
  ]).annotate({ identifier: "ObjectStorageClass" }),
);

export type ObjectStorageClass = typeof ObjectStorageClass.Type;

export const MFADelete = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "MFADelete" }),
);

export type MFADelete = typeof MFADelete.Type;

export const RestoreRequestType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("SELECT").annotate({ identifier: "RestoreRequestType" }),
);

export type RestoreRequestType = typeof RestoreRequestType.Type;

export const Tier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Standard"),
    Schema.Literal("Bulk"),
    Schema.Literal("Expedited"),
  ]).annotate({ identifier: "Tier" }),
);

export type Tier = typeof Tier.Type;

export const CompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("GZIP"),
    Schema.Literal("BZIP2"),
  ]).annotate({ identifier: "CompressionType" }),
);

export type CompressionType = typeof CompressionType.Type;

export const ParquetInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "ParquetInput",
    }),
  ),
);

export type ParquetInput = typeof ParquetInput.Type;

export const JSONOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RecordDelimiter: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "JSONOutput" }),
  ),
);

export type JSONOutput = typeof JSONOutput.Type;

export const AnnotationConfigurationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "AnnotationConfigurationState" }),
);

export type AnnotationConfigurationState =
  typeof AnnotationConfigurationState.Type;

export const InventoryConfigurationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
    ]).annotate({ identifier: "InventoryConfigurationState" }),
);

export type InventoryConfigurationState =
  typeof InventoryConfigurationState.Type;

export const SSEKMSEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KMSKeyArn: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "SSEKMSEncryption" }),
);

export type SSEKMSEncryption = typeof SSEKMSEncryption.Type;

export const Progress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      BytesScanned: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      BytesProcessed: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      BytesReturned: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "Progress" }),
  ),
);

export type Progress = typeof Progress.Type;

export const Stats = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      BytesScanned: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      BytesProcessed: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      BytesReturned: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "Stats" }),
  ),
);

export type Stats = typeof Stats.Type;

export const DataRedundancy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SingleAvailabilityZone"),
    Schema.Literal("SingleLocalZone"),
  ]).annotate({ identifier: "DataRedundancy" }),
);

export type DataRedundancy = typeof DataRedundancy.Type;

export const BucketType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Directory").annotate({ identifier: "BucketType" }),
);

export type BucketType = typeof BucketType.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CanonicalUser"),
    Schema.Literal("AmazonCustomerByEmail"),
    Schema.Literal("Group"),
  ]).annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const InventoryFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Daily"), Schema.Literal("Weekly")]).annotate({
    identifier: "InventoryFrequency",
  }),
);

export type InventoryFrequency = typeof InventoryFrequency.Type;

export const TransitionStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GLACIER"),
    Schema.Literal("STANDARD_IA"),
    Schema.Literal("ONEZONE_IA"),
    Schema.Literal("INTELLIGENT_TIERING"),
    Schema.Literal("DEEP_ARCHIVE"),
    Schema.Literal("GLACIER_IR"),
  ]).annotate({ identifier: "TransitionStorageClass" }),
);

export type TransitionStorageClass = typeof TransitionStorageClass.Type;

export const BucketLogsPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FULL_CONTROL"),
    Schema.Literal("READ"),
    Schema.Literal("WRITE"),
  ]).annotate({ identifier: "BucketLogsPermission" }),
);

export type BucketLogsPermission = typeof BucketLogsPermission.Type;

export const SimplePrefix = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "SimplePrefix",
    }),
  ),
);

export type SimplePrefix = typeof SimplePrefix.Type;

export const S3TablesDestinationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableBucketArn: Schema.String,
    TableName: Schema.String,
    TableArn: Schema.String,
    TableNamespace: Schema.String,
  }).annotate({ identifier: "S3TablesDestinationResult" }),
);

export type S3TablesDestinationResult = typeof S3TablesDestinationResult.Type;

export const ReplicationRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "ReplicationRuleStatus" }),
);

export type ReplicationRuleStatus = typeof ReplicationRuleStatus.Type;

export const FileHeaderInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("USE"),
    Schema.Literal("IGNORE"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "FileHeaderInfo" }),
);

export type FileHeaderInfo = typeof FileHeaderInfo.Type;

export const JSONType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("DOCUMENT"), Schema.Literal("LINES")]).annotate({
    identifier: "JSONType",
  }),
);

export type JSONType = typeof JSONType.Type;

export const QuoteFields = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ALWAYS"), Schema.Literal("ASNEEDED")]).annotate(
    { identifier: "QuoteFields" },
  ),
);

export type QuoteFields = typeof QuoteFields.Type;

export const TableSseAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("aws:kms"), Schema.Literal("AES256")]).annotate({
    identifier: "TableSseAlgorithm",
  }),
);

export type TableSseAlgorithm = typeof TableSseAlgorithm.Type;

export const ExpirationState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "ExpirationState" }),
);

export type ExpirationState = typeof ExpirationState.Type;

export const StorageClassAnalysisSchemaVersion =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("V_1").annotate({
      identifier: "StorageClassAnalysisSchemaVersion",
    }),
  );

export type StorageClassAnalysisSchemaVersion =
  typeof StorageClassAnalysisSchemaVersion.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("SSE-C")]).annotate({
    identifier: "EncryptionType",
  }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const InventoryFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CSV"),
    Schema.Literal("ORC"),
    Schema.Literal("Parquet"),
  ]).annotate({ identifier: "InventoryFormat" }),
);

export type InventoryFormat = typeof InventoryFormat.Type;

export const PartitionDateSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EventTime"),
    Schema.Literal("DeliveryTime"),
  ]).annotate({ identifier: "PartitionDateSource" }),
);

export type PartitionDateSource = typeof PartitionDateSource.Type;

export const S3TablesBucketType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("aws"), Schema.Literal("customer")]).annotate({
    identifier: "S3TablesBucketType",
  }),
);

export type S3TablesBucketType = typeof S3TablesBucketType.Type;

export const ExistingObjectReplicationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Enabled"),
      Schema.Literal("Disabled"),
    ]).annotate({ identifier: "ExistingObjectReplicationStatus" }),
);

export type ExistingObjectReplicationStatus =
  typeof ExistingObjectReplicationStatus.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ReplicaKmsKeyID: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "EncryptionConfiguration" }),
  ),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const DeleteMarkerReplicationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Enabled"),
      Schema.Literal("Disabled"),
    ]).annotate({ identifier: "DeleteMarkerReplicationStatus" }),
);

export type DeleteMarkerReplicationStatus =
  typeof DeleteMarkerReplicationStatus.Type;

export const MetadataEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(Schema.String),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "MetadataEntry" }),
  ),
);

export type MetadataEntry = typeof MetadataEntry.Type;

export const SSES3 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema.Record(Schema.String, Schema.Never).annotate({
      identifier: "SSES3",
    }),
  ),
);

export type SSES3 = typeof SSES3.Type;

export const SSEKMS = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyId: Schema.String.annotate({ format: "password" }),
  }).annotate({ identifier: "SSEKMS" }),
);

export type SSEKMS = typeof SSEKMS.Type;

export const FilterRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("prefix"), Schema.Literal("suffix")]).annotate({
    identifier: "FilterRuleName",
  }),
);

export type FilterRuleName = typeof FilterRuleName.Type;

export const SseKmsEncryptedObjectsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Enabled"),
      Schema.Literal("Disabled"),
    ]).annotate({ identifier: "SseKmsEncryptedObjectsStatus" }),
);

export type SseKmsEncryptedObjectsStatus =
  typeof SseKmsEncryptedObjectsStatus.Type;

export const ReplicaModificationsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "ReplicaModificationsStatus" }),
);

export type ReplicaModificationsStatus = typeof ReplicaModificationsStatus.Type;

export const OwnerOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Destination").annotate({ identifier: "OwnerOverride" }),
);

export type OwnerOverride = typeof OwnerOverride.Type;

export const ReplicationTimeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "ReplicationTimeStatus" }),
);

export type ReplicationTimeStatus = typeof ReplicationTimeStatus.Type;

export const ReplicationTimeValue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Minutes: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }).annotate({ identifier: "ReplicationTimeValue" }),
  ),
);

export type ReplicationTimeValue = typeof ReplicationTimeValue.Type;

export const MetricsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Enabled"),
    Schema.Literal("Disabled"),
  ]).annotate({ identifier: "MetricsStatus" }),
);

export type MetricsStatus = typeof MetricsStatus.Type;

export const AnalyticsS3ExportFileFormat = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("CSV").annotate({
      identifier: "AnalyticsS3ExportFileFormat",
    }),
);

export type AnalyticsS3ExportFileFormat =
  typeof AnalyticsS3ExportFileFormat.Type;

export const AbortMultipartUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.String,
      Key: Schema.String.check(Schema.isMinLength(1)),
      UploadId: Schema.String,
      RequestPayer: Schema.optionalKey(RequestPayer),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      IfMatchInitiatedTime: Schema.optionalKey(Schema.String),
    }),
);

export type AbortMultipartUploadRequest =
  typeof AbortMultipartUploadRequest.Type;

export const DeleteObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    MFA: Schema.optionalKey(Schema.String),
    VersionId: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    BypassGovernanceRetention: Schema.optionalKey(Schema.Boolean),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    IfMatch: Schema.optionalKey(Schema.String),
    IfMatchLastModifiedTime: Schema.optionalKey(Schema.String),
    IfMatchSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }),
);

export type DeleteObjectRequest = typeof DeleteObjectRequest.Type;

export const DeleteObjectAnnotationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.String,
      Key: Schema.String.check(Schema.isMinLength(1)),
      AnnotationName: Schema.String,
      VersionId: Schema.optionalKey(Schema.String),
      RequestPayer: Schema.optionalKey(RequestPayer),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      ObjectIfMatch: Schema.optionalKey(Schema.String),
    }),
);

export type DeleteObjectAnnotationRequest =
  typeof DeleteObjectAnnotationRequest.Type;

export const GetBucketAccelerateConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      RequestPayer: Schema.optionalKey(RequestPayer),
    }),
  );

export type GetBucketAccelerateConfigurationRequest =
  typeof GetBucketAccelerateConfigurationRequest.Type;

export const GetObjectAclRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    VersionId: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type GetObjectAclRequest = typeof GetObjectAclRequest.Type;

export const GetObjectLegalHoldRequest = GetObjectAclRequest;

export type GetObjectLegalHoldRequest = typeof GetObjectLegalHoldRequest.Type;

export const GetObjectRetentionRequest = GetObjectAclRequest;

export type GetObjectRetentionRequest = typeof GetObjectRetentionRequest.Type;

export const GetObjectTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    VersionId: Schema.optionalKey(Schema.String),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
  }),
);

export type GetObjectTaggingRequest = typeof GetObjectTaggingRequest.Type;

export const GetObjectTorrentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type GetObjectTorrentRequest = typeof GetObjectTorrentRequest.Type;

export const ListObjectAnnotationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.String,
      Key: Schema.String.check(Schema.isMinLength(1)),
      VersionId: Schema.optionalKey(Schema.String),
      MaxAnnotationResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite(),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      AnnotationPrefix: Schema.optionalKey(Schema.String),
      ContinuationToken: Schema.optionalKey(Schema.String),
      RequestPayer: Schema.optionalKey(RequestPayer),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
);

export type ListObjectAnnotationsRequest =
  typeof ListObjectAnnotationsRequest.Type;

export const ListPartsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    MaxParts: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    PartNumberMarker: Schema.optionalKey(Schema.String),
    UploadId: Schema.String,
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
    SSECustomerKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
  }),
);

export type ListPartsRequest = typeof ListPartsRequest.Type;

export const UploadPartCopyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    CopySource: Schema.String.check(schemaPattern),
    CopySourceIfMatch: Schema.optionalKey(Schema.String),
    CopySourceIfModifiedSince: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    CopySourceIfNoneMatch: Schema.optionalKey(Schema.String),
    CopySourceIfUnmodifiedSince: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    CopySourceRange: Schema.optionalKey(Schema.String),
    Key: Schema.String.check(Schema.isMinLength(1)),
    PartNumber: Schema.Number.check(Schema.isFinite()),
    UploadId: Schema.String,
    SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
    SSECustomerKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
    CopySourceSSECustomerAlgorithm: Schema.optionalKey(Schema.String),
    CopySourceSSECustomerKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    CopySourceSSECustomerKeyMD5: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    ExpectedSourceBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type UploadPartCopyRequest = typeof UploadPartCopyRequest.Type;

export const AbortMultipartUploadOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type AbortMultipartUploadOutput = typeof AbortMultipartUploadOutput.Type;

export const DeleteObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DeleteMarker: Schema.optionalKey(Schema.Boolean),
      VersionId: Schema.optionalKey(Schema.String),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type DeleteObjectOutput = typeof DeleteObjectOutput.Type;

export const DeleteObjectAnnotationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ObjectVersionId: Schema.optionalKey(Schema.String),
        RequestCharged: Schema.optionalKey(RequestCharged),
      }),
    ),
);

export type DeleteObjectAnnotationOutput =
  typeof DeleteObjectAnnotationOutput.Type;

export const GetObjectTorrentOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Body: Schema.optionalKey(AwsDownloadBody),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type GetObjectTorrentOutput = typeof GetObjectTorrentOutput.Type;

export const PutObjectAclOutput = AbortMultipartUploadOutput;

export type PutObjectAclOutput = typeof PutObjectAclOutput.Type;

export const PutObjectLegalHoldOutput = AbortMultipartUploadOutput;

export type PutObjectLegalHoldOutput = typeof PutObjectLegalHoldOutput.Type;

export const PutObjectLockConfigurationOutput = AbortMultipartUploadOutput;

export type PutObjectLockConfigurationOutput =
  typeof PutObjectLockConfigurationOutput.Type;

export const PutObjectRetentionOutput = AbortMultipartUploadOutput;

export type PutObjectRetentionOutput = typeof PutObjectRetentionOutput.Type;

export const RestoreObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RequestCharged: Schema.optionalKey(RequestCharged),
      RestoreOutputPath: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type RestoreObjectOutput = typeof RestoreObjectOutput.Type;

export const UpdateObjectEncryptionResponse = AbortMultipartUploadOutput;

export type UpdateObjectEncryptionResponse =
  typeof UpdateObjectEncryptionResponse.Type;

export const CopyObjectResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ETag: Schema.optionalKey(Schema.String),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ChecksumType: Schema.optionalKey(ChecksumType),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CopyObjectResult" }),
  ),
);

export type CopyObjectResult = typeof CopyObjectResult.Type;

export const Checksum = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
      ChecksumType: Schema.optionalKey(ChecksumType),
    }).annotate({ identifier: "Checksum" }),
  ),
);

export type Checksum = typeof Checksum.Type;

export const CompleteMultipartUploadOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Location: Schema.optionalKey(Schema.String),
        Bucket: Schema.optionalKey(Schema.String),
        Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
        Expiration: Schema.optionalKey(Schema.String),
        ETag: Schema.optionalKey(Schema.String),
        ChecksumCRC32: Schema.optionalKey(Schema.String),
        ChecksumCRC32C: Schema.optionalKey(Schema.String),
        ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
        ChecksumSHA1: Schema.optionalKey(Schema.String),
        ChecksumSHA256: Schema.optionalKey(Schema.String),
        ChecksumSHA512: Schema.optionalKey(Schema.String),
        ChecksumMD5: Schema.optionalKey(Schema.String),
        ChecksumXXHASH64: Schema.optionalKey(Schema.String),
        ChecksumXXHASH3: Schema.optionalKey(Schema.String),
        ChecksumXXHASH128: Schema.optionalKey(Schema.String),
        ChecksumType: Schema.optionalKey(ChecksumType),
        ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
        VersionId: Schema.optionalKey(Schema.String),
        SSEKMSKeyId: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
        RequestCharged: Schema.optionalKey(RequestCharged),
      }),
    ),
);

export type CompleteMultipartUploadOutput =
  typeof CompleteMultipartUploadOutput.Type;

export const PutObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Expiration: Schema.optionalKey(Schema.String),
      ETag: Schema.optionalKey(Schema.String),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
      ChecksumType: Schema.optionalKey(ChecksumType),
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      VersionId: Schema.optionalKey(Schema.String),
      SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
      SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      SSEKMSKeyId: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      SSEKMSEncryptionContext: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
      Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type PutObjectOutput = typeof PutObjectOutput.Type;

export const PutObjectAnnotationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
      AnnotationName: Schema.optionalKey(Schema.String),
      ObjectVersionId: Schema.optionalKey(Schema.String),
      ETag: Schema.optionalKey(Schema.String),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
      ChecksumType: Schema.optionalKey(ChecksumType),
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type PutObjectAnnotationOutput = typeof PutObjectAnnotationOutput.Type;

export const UploadPartOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      ETag: Schema.optionalKey(Schema.String),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
      SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
      SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      SSEKMSKeyId: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type UploadPartOutput = typeof UploadPartOutput.Type;

export const ServerSideEncryptionByDefault = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SSEAlgorithm: ServerSideEncryption,
      KMSMasterKeyID: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
    }).annotate({ identifier: "ServerSideEncryptionByDefault" }),
);

export type ServerSideEncryptionByDefault =
  typeof ServerSideEncryptionByDefault.Type;

export const Encryption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EncryptionType: ServerSideEncryption,
    KMSKeyId: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    KMSContext: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Encryption" }),
);

export type Encryption = typeof Encryption.Type;

export const CreateMultipartUploadOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AbortDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        AbortRuleId: Schema.optionalKey(Schema.String),
        Bucket: Schema.optionalKey(Schema.String),
        Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
        UploadId: Schema.optionalKey(Schema.String),
        ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
        SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
        SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
        SSEKMSKeyId: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        SSEKMSEncryptionContext: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
        RequestCharged: Schema.optionalKey(RequestCharged),
        ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
        ChecksumType: Schema.optionalKey(ChecksumType),
      }),
    ),
);

export type CreateMultipartUploadOutput =
  typeof CreateMultipartUploadOutput.Type;

export const PutBucketPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ConfirmRemoveSelfBucketAccess: Schema.optionalKey(Schema.Boolean),
    Policy: Schema.String,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutBucketPolicyRequest = typeof PutBucketPolicyRequest.Type;

export const PutObjectAnnotationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    VersionId: Schema.optionalKey(Schema.String),
    AnnotationName: Schema.String,
    AnnotationPayload: AwsUploadBody,
    ObjectIfMatch: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ChecksumCRC32: Schema.optionalKey(Schema.String),
    ChecksumCRC32C: Schema.optionalKey(Schema.String),
    ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
    ChecksumSHA1: Schema.optionalKey(Schema.String),
    ChecksumSHA256: Schema.optionalKey(Schema.String),
    ChecksumSHA512: Schema.optionalKey(Schema.String),
    ChecksumMD5: Schema.optionalKey(Schema.String),
    ChecksumXXHASH64: Schema.optionalKey(Schema.String),
    ChecksumXXHASH3: Schema.optionalKey(Schema.String),
    ChecksumXXHASH128: Schema.optionalKey(Schema.String),
    ContentMD5: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutObjectAnnotationRequest = typeof PutObjectAnnotationRequest.Type;

export const UploadPartRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Body: Schema.optionalKey(AwsUploadBody),
    Bucket: Schema.String,
    ContentLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ChecksumCRC32: Schema.optionalKey(Schema.String),
    ChecksumCRC32C: Schema.optionalKey(Schema.String),
    ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
    ChecksumSHA1: Schema.optionalKey(Schema.String),
    ChecksumSHA256: Schema.optionalKey(Schema.String),
    ChecksumSHA512: Schema.optionalKey(Schema.String),
    ChecksumMD5: Schema.optionalKey(Schema.String),
    ChecksumXXHASH64: Schema.optionalKey(Schema.String),
    ChecksumXXHASH3: Schema.optionalKey(Schema.String),
    ChecksumXXHASH128: Schema.optionalKey(Schema.String),
    Key: Schema.String.check(Schema.isMinLength(1)),
    PartNumber: Schema.Number.check(Schema.isFinite()),
    UploadId: Schema.String,
    SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
    SSECustomerKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type UploadPartRequest = typeof UploadPartRequest.Type;

export const ObjectLockLegalHold = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(ObjectLockLegalHoldStatus),
    }).annotate({ identifier: "ObjectLockLegalHold" }),
  ),
);

export type ObjectLockLegalHold = typeof ObjectLockLegalHold.Type;

export const CopyObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ACL: Schema.optionalKey(ObjectCannedACL),
    Bucket: Schema.String,
    CacheControl: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ContentDisposition: Schema.optionalKey(Schema.String),
    ContentEncoding: Schema.optionalKey(Schema.String),
    ContentLanguage: Schema.optionalKey(Schema.String),
    ContentType: Schema.optionalKey(Schema.String),
    CopySource: Schema.String.check(schemaPattern),
    CopySourceIfMatch: Schema.optionalKey(Schema.String),
    CopySourceIfModifiedSince: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    CopySourceIfNoneMatch: Schema.optionalKey(Schema.String),
    CopySourceIfUnmodifiedSince: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Expires: Schema.optionalKey(Schema.String),
    GrantFullControl: Schema.optionalKey(Schema.String),
    GrantRead: Schema.optionalKey(Schema.String),
    GrantReadACP: Schema.optionalKey(Schema.String),
    GrantWriteACP: Schema.optionalKey(Schema.String),
    IfMatch: Schema.optionalKey(Schema.String),
    IfNoneMatch: Schema.optionalKey(Schema.String),
    Key: Schema.String.check(Schema.isMinLength(1)),
    Metadata: Schema.optionalKey(awsXmlMap(Metadata, "key", "value", false)),
    MetadataDirective: Schema.optionalKey(MetadataDirective),
    TaggingDirective: Schema.optionalKey(TaggingDirective),
    AnnotationDirective: Schema.optionalKey(AnnotationDirective),
    ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
    StorageClass: Schema.optionalKey(StorageClass),
    WebsiteRedirectLocation: Schema.optionalKey(Schema.String),
    SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
    SSECustomerKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
    SSEKMSKeyId: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSEKMSEncryptionContext: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
    CopySourceSSECustomerAlgorithm: Schema.optionalKey(Schema.String),
    CopySourceSSECustomerKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    CopySourceSSECustomerKeyMD5: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    Tagging: Schema.optionalKey(Schema.String),
    ObjectLockMode: Schema.optionalKey(ObjectLockMode),
    ObjectLockRetainUntilDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ObjectLockLegalHoldStatus: Schema.optionalKey(ObjectLockLegalHoldStatus),
    ObjectLockEventHold: Schema.optionalKey(ObjectLockEventHold),
    ObjectLockEventHoldDurationDays: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    ObjectLockEventHoldDurationYears: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    ExpectedSourceBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type CopyObjectRequest = typeof CopyObjectRequest.Type;

export const CreateMultipartUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ACL: Schema.optionalKey(ObjectCannedACL),
      Bucket: Schema.String,
      CacheControl: Schema.optionalKey(Schema.String),
      ContentDisposition: Schema.optionalKey(Schema.String),
      ContentEncoding: Schema.optionalKey(Schema.String),
      ContentLanguage: Schema.optionalKey(Schema.String),
      ContentType: Schema.optionalKey(Schema.String),
      Expires: Schema.optionalKey(Schema.String),
      GrantFullControl: Schema.optionalKey(Schema.String),
      GrantRead: Schema.optionalKey(Schema.String),
      GrantReadACP: Schema.optionalKey(Schema.String),
      GrantWriteACP: Schema.optionalKey(Schema.String),
      Key: Schema.String.check(Schema.isMinLength(1)),
      Metadata: Schema.optionalKey(awsXmlMap(Metadata, "key", "value", false)),
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      StorageClass: Schema.optionalKey(StorageClass),
      WebsiteRedirectLocation: Schema.optionalKey(Schema.String),
      SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
      SSECustomerKey: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      SSEKMSKeyId: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      SSEKMSEncryptionContext: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
      RequestPayer: Schema.optionalKey(RequestPayer),
      Tagging: Schema.optionalKey(Schema.String),
      ObjectLockMode: Schema.optionalKey(ObjectLockMode),
      ObjectLockRetainUntilDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ObjectLockLegalHoldStatus: Schema.optionalKey(ObjectLockLegalHoldStatus),
      ObjectLockEventHold: Schema.optionalKey(ObjectLockEventHold),
      ObjectLockEventHoldDurationDays: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ObjectLockEventHoldDurationYears: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      ChecksumType: Schema.optionalKey(ChecksumType),
    }),
);

export type CreateMultipartUploadRequest =
  typeof CreateMultipartUploadRequest.Type;

export const PutObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ACL: Schema.optionalKey(ObjectCannedACL),
    Body: Schema.optionalKey(AwsUploadBody),
    Bucket: Schema.String,
    CacheControl: Schema.optionalKey(Schema.String),
    ContentDisposition: Schema.optionalKey(Schema.String),
    ContentEncoding: Schema.optionalKey(Schema.String),
    ContentLanguage: Schema.optionalKey(Schema.String),
    ContentLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    ContentMD5: Schema.optionalKey(Schema.String),
    ContentType: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ChecksumCRC32: Schema.optionalKey(Schema.String),
    ChecksumCRC32C: Schema.optionalKey(Schema.String),
    ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
    ChecksumSHA1: Schema.optionalKey(Schema.String),
    ChecksumSHA256: Schema.optionalKey(Schema.String),
    ChecksumSHA512: Schema.optionalKey(Schema.String),
    ChecksumMD5: Schema.optionalKey(Schema.String),
    ChecksumXXHASH64: Schema.optionalKey(Schema.String),
    ChecksumXXHASH3: Schema.optionalKey(Schema.String),
    ChecksumXXHASH128: Schema.optionalKey(Schema.String),
    Expires: Schema.optionalKey(Schema.String),
    IfMatch: Schema.optionalKey(Schema.String),
    IfNoneMatch: Schema.optionalKey(Schema.String),
    GrantFullControl: Schema.optionalKey(Schema.String),
    GrantRead: Schema.optionalKey(Schema.String),
    GrantReadACP: Schema.optionalKey(Schema.String),
    GrantWriteACP: Schema.optionalKey(Schema.String),
    Key: Schema.String.check(Schema.isMinLength(1)),
    WriteOffsetBytes: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    Metadata: Schema.optionalKey(awsXmlMap(Metadata, "key", "value", false)),
    ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
    StorageClass: Schema.optionalKey(StorageClass),
    WebsiteRedirectLocation: Schema.optionalKey(Schema.String),
    SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
    SSECustomerKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
    SSEKMSKeyId: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSEKMSEncryptionContext: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
    RequestPayer: Schema.optionalKey(RequestPayer),
    Tagging: Schema.optionalKey(Schema.String),
    ObjectLockMode: Schema.optionalKey(ObjectLockMode),
    ObjectLockRetainUntilDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ObjectLockLegalHoldStatus: Schema.optionalKey(ObjectLockLegalHoldStatus),
    ObjectLockEventHold: Schema.optionalKey(ObjectLockEventHold),
    ObjectLockEventHoldDurationDays: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    ObjectLockEventHoldDurationYears: Schema.optionalKey(
      Schema.Number.check(Schema.isFinite()),
    ),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutObjectRequest = typeof PutObjectRequest.Type;

export const OwnershipControlsRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ObjectOwnership: ObjectOwnership,
  }).annotate({ identifier: "OwnershipControlsRule" }),
);

export type OwnershipControlsRule = typeof OwnershipControlsRule.Type;

export const CreateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SessionMode: Schema.optionalKey(SessionMode),
    Bucket: Schema.String,
    ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
    SSEKMSKeyId: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSEKMSEncryptionContext: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateSessionRequest = typeof CreateSessionRequest.Type;

export const CreateSessionOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      SSEKMSKeyId: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      SSEKMSEncryptionContext: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
      Credentials: SessionCredentials,
    }),
  ),
);

export type CreateSessionOutput = typeof CreateSessionOutput.Type;

export const DeleteObjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Deleted: Schema.optionalKey(awsXmlList(Schema.Array(DeletedObject))),
      RequestCharged: Schema.optionalKey(RequestCharged),
      Errors: Schema.optionalKey(awsXmlList(Schema.Array(ErrorShape))),
    }),
    {
      Errors: "Error",
    },
  ),
);

export type DeleteObjectsOutput = typeof DeleteObjectsOutput.Type;

export const GetBucketAccelerateConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Status: Schema.optionalKey(BucketAccelerateStatus),
        RequestCharged: Schema.optionalKey(RequestCharged),
      }),
    ),
  );

export type GetBucketAccelerateConfigurationOutput =
  typeof GetBucketAccelerateConfigurationOutput.Type;

export const AccelerateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(BucketAccelerateStatus),
    }).annotate({ identifier: "AccelerateConfiguration" }),
  ),
);

export type AccelerateConfiguration = typeof AccelerateConfiguration.Type;

export const DeleteMarkerEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Owner: Schema.optionalKey(Owner),
      Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
      VersionId: Schema.optionalKey(Schema.String),
      IsLatest: Schema.optionalKey(Schema.Boolean),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "DeleteMarkerEntry" }),
  ),
);

export type DeleteMarkerEntry = typeof DeleteMarkerEntry.Type;

export const GetBucketCorsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CORSRules: Schema.optionalKey(awsXmlList(Schema.Array(CORSRule))),
    }),
    {
      CORSRules: "CORSRule",
    },
  ),
);

export type GetBucketCorsOutput = typeof GetBucketCorsOutput.Type;

export const CORSConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CORSRules: awsXmlList(Schema.Array(CORSRule)),
    }).annotate({ identifier: "CORSConfiguration" }),
    {
      CORSRules: "CORSRule",
    },
  ),
);

export type CORSConfiguration = typeof CORSConfiguration.Type;

export const PutBucketLifecycleConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        TransitionDefaultMinimumObjectSize: Schema.optionalKey(
          TransitionDefaultMinimumObjectSize,
        ),
      }),
    ),
  );

export type PutBucketLifecycleConfigurationOutput =
  typeof PutBucketLifecycleConfigurationOutput.Type;

export const GetBucketLocationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LocationConstraint: Schema.optionalKey(BucketLocationConstraint),
    }),
  ),
);

export type GetBucketLocationOutput = typeof GetBucketLocationOutput.Type;

export const GetBucketPolicyStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        PolicyStatus: Schema.optionalKey(PolicyStatus),
      }),
    ),
);

export type GetBucketPolicyStatusOutput =
  typeof GetBucketPolicyStatusOutput.Type;

export const GetBucketRequestPaymentOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Payer: Schema.optionalKey(Payer),
      }),
    ),
);

export type GetBucketRequestPaymentOutput =
  typeof GetBucketRequestPaymentOutput.Type;

export const RequestPaymentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Payer: Payer,
    }).annotate({ identifier: "RequestPaymentConfiguration" }),
);

export type RequestPaymentConfiguration =
  typeof RequestPaymentConfiguration.Type;

export const GetBucketTaggingOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagSet: awsXmlList(Schema.Array(Tag), "Tag"),
  }),
);

export type GetBucketTaggingOutput = typeof GetBucketTaggingOutput.Type;

export const GetObjectTaggingOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      VersionId: Schema.optionalKey(Schema.String),
      TagSet: awsXmlList(Schema.Array(Tag), "Tag"),
    }),
  ),
);

export type GetObjectTaggingOutput = typeof GetObjectTaggingOutput.Type;

export const Tagging = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagSet: awsXmlList(Schema.Array(Tag), "Tag"),
  }).annotate({ identifier: "Tagging" }),
);

export type Tagging = typeof Tagging.Type;

export const AnalyticsAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
    }).annotate({ identifier: "AnalyticsAndOperator" }),
    {
      Tags: "Tag",
    },
  ),
);

export type AnalyticsAndOperator = typeof AnalyticsAndOperator.Type;

export const IntelligentTieringAndOperator = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Prefix: Schema.optionalKey(Schema.String),
        Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
      }).annotate({ identifier: "IntelligentTieringAndOperator" }),
      {
        Tags: "Tag",
      },
    ),
);

export type IntelligentTieringAndOperator =
  typeof IntelligentTieringAndOperator.Type;

export const LifecycleRuleAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
      ObjectSizeGreaterThan: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ObjectSizeLessThan: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
    }).annotate({ identifier: "LifecycleRuleAndOperator" }),
    {
      Tags: "Tag",
    },
  ),
);

export type LifecycleRuleAndOperator = typeof LifecycleRuleAndOperator.Type;

export const MetricsAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
      AccessPointArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "MetricsAndOperator" }),
    {
      Tags: "Tag",
    },
  ),
);

export type MetricsAndOperator = typeof MetricsAndOperator.Type;

export const ReplicationRuleAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
    }).annotate({ identifier: "ReplicationRuleAndOperator" }),
    {
      Tags: "Tag",
    },
  ),
);

export type ReplicationRuleAndOperator = typeof ReplicationRuleAndOperator.Type;

export const GetBucketVersioningOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(BucketVersioningStatus),
      MFADelete: Schema.optionalKey(MFADeleteStatus),
    }),
    {
      MFADelete: "MfaDelete",
    },
  ),
);

export type GetBucketVersioningOutput = typeof GetBucketVersioningOutput.Type;

export const GetObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    IfMatch: Schema.optionalKey(Schema.String),
    IfModifiedSince: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    IfNoneMatch: Schema.optionalKey(Schema.String),
    IfUnmodifiedSince: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Key: Schema.String.check(Schema.isMinLength(1)),
    Range: Schema.optionalKey(Schema.String),
    ResponseCacheControl: Schema.optionalKey(Schema.String),
    ResponseContentDisposition: Schema.optionalKey(Schema.String),
    ResponseContentEncoding: Schema.optionalKey(Schema.String),
    ResponseContentLanguage: Schema.optionalKey(Schema.String),
    ResponseContentType: Schema.optionalKey(Schema.String),
    ResponseExpires: Schema.optionalKey(Schema.String),
    VersionId: Schema.optionalKey(Schema.String),
    SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
    SSECustomerKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    PartNumber: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    ChecksumMode: Schema.optionalKey(ChecksumMode),
  }),
);

export type GetObjectRequest = typeof GetObjectRequest.Type;

export const GetObjectAnnotationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    AnnotationName: Schema.String,
    VersionId: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    ChecksumMode: Schema.optionalKey(ChecksumMode),
  }),
);

export type GetObjectAnnotationRequest = typeof GetObjectAnnotationRequest.Type;

export const HeadObjectRequest = GetObjectRequest;

export type HeadObjectRequest = typeof HeadObjectRequest.Type;

export const GetObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Body: Schema.optionalKey(AwsDownloadBody),
      DeleteMarker: Schema.optionalKey(Schema.Boolean),
      AcceptRanges: Schema.optionalKey(Schema.String),
      Expiration: Schema.optionalKey(Schema.String),
      Restore: Schema.optionalKey(Schema.String),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ContentLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ETag: Schema.optionalKey(Schema.String),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
      ChecksumType: Schema.optionalKey(ChecksumType),
      MissingMeta: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      VersionId: Schema.optionalKey(Schema.String),
      CacheControl: Schema.optionalKey(Schema.String),
      ContentDisposition: Schema.optionalKey(Schema.String),
      ContentEncoding: Schema.optionalKey(Schema.String),
      ContentLanguage: Schema.optionalKey(Schema.String),
      ContentRange: Schema.optionalKey(Schema.String),
      ContentType: Schema.optionalKey(Schema.String),
      Expires: Schema.optionalKey(Schema.String),
      WebsiteRedirectLocation: Schema.optionalKey(Schema.String),
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      Metadata: Schema.optionalKey(awsXmlMap(Metadata, "key", "value", false)),
      SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
      SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      SSEKMSKeyId: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
      StorageClass: Schema.optionalKey(StorageClass),
      RequestCharged: Schema.optionalKey(RequestCharged),
      ReplicationStatus: Schema.optionalKey(ReplicationStatus),
      PartsCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      TagCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ObjectLockMode: Schema.optionalKey(ObjectLockMode),
      ObjectLockRetainUntilDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ObjectLockLegalHoldStatus: Schema.optionalKey(ObjectLockLegalHoldStatus),
      ObjectLockEventHold: Schema.optionalKey(ObjectLockEventHold),
      ObjectLockEventHoldDurationDays: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ObjectLockEventHoldDurationYears: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
    }),
  ),
);

export type GetObjectOutput = typeof GetObjectOutput.Type;

export const GetObjectAnnotationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AnnotationPayload: Schema.optionalKey(AwsDownloadBody),
      ObjectVersionId: Schema.optionalKey(Schema.String),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ContentLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ETag: Schema.optionalKey(Schema.String),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
      ChecksumType: Schema.optionalKey(ChecksumType),
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      RequestCharged: Schema.optionalKey(RequestCharged),
      ReplicationStatus: Schema.optionalKey(ReplicationStatus),
    }),
  ),
);

export type GetObjectAnnotationOutput = typeof GetObjectAnnotationOutput.Type;

export const WriteGetObjectResponseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RequestRoute: Schema.String,
      RequestToken: Schema.String,
      Body: Schema.optionalKey(AwsUploadBody),
      StatusCode: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ErrorCode: Schema.optionalKey(Schema.String),
      ErrorMessage: Schema.optionalKey(Schema.String),
      AcceptRanges: Schema.optionalKey(Schema.String),
      CacheControl: Schema.optionalKey(Schema.String),
      ContentDisposition: Schema.optionalKey(Schema.String),
      ContentEncoding: Schema.optionalKey(Schema.String),
      ContentLanguage: Schema.optionalKey(Schema.String),
      ContentLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ContentRange: Schema.optionalKey(Schema.String),
      ContentType: Schema.optionalKey(Schema.String),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
      DeleteMarker: Schema.optionalKey(Schema.Boolean),
      ETag: Schema.optionalKey(Schema.String),
      Expires: Schema.optionalKey(Schema.String),
      Expiration: Schema.optionalKey(Schema.String),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      MissingMeta: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Metadata: Schema.optionalKey(awsXmlMap(Metadata, "key", "value", false)),
      ObjectLockMode: Schema.optionalKey(ObjectLockMode),
      ObjectLockLegalHoldStatus: Schema.optionalKey(ObjectLockLegalHoldStatus),
      ObjectLockRetainUntilDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      PartsCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ReplicationStatus: Schema.optionalKey(ReplicationStatus),
      RequestCharged: Schema.optionalKey(RequestCharged),
      Restore: Schema.optionalKey(Schema.String),
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
      SSEKMSKeyId: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      StorageClass: Schema.optionalKey(StorageClass),
      TagCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      VersionId: Schema.optionalKey(Schema.String),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
    }),
);

export type WriteGetObjectResponseRequest =
  typeof WriteGetObjectResponseRequest.Type;

export const AnnotationEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AnnotationName: Schema.String,
    LastModified: Schema.String.annotate({ format: "date-time" }),
    ETag: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(
      awsXmlList(Schema.Array(ChecksumAlgorithm)),
    ),
    Size: Schema.Number.check(Schema.isFinite()),
    ReplicationStatus: Schema.optionalKey(ReplicationStatus),
  }).annotate({ identifier: "AnnotationEntry" }),
);

export type AnnotationEntry = typeof AnnotationEntry.Type;

export const InvalidObjectState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StorageClass: Schema.optionalKey(StorageClass),
      AccessTier: Schema.optionalKey(IntelligentTieringAccessTier),
    }),
  ),
);

export type InvalidObjectState = typeof InvalidObjectState.Type;

export const Tiering = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Days: Schema.Number.check(Schema.isFinite()),
    AccessTier: IntelligentTieringAccessTier,
  }).annotate({ identifier: "Tiering" }),
);

export type Tiering = typeof Tiering.Type;

export const GetObjectAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    VersionId: Schema.optionalKey(Schema.String),
    MaxParts: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    PartNumberMarker: Schema.optionalKey(Schema.String),
    SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
    SSECustomerKey: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    ObjectAttributes: awsXmlList(Schema.Array(ObjectAttributes), "member"),
  }),
);

export type GetObjectAttributesRequest = typeof GetObjectAttributesRequest.Type;

export const GetPublicAccessBlockOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PublicAccessBlockConfiguration: Schema.optionalKey(
        PublicAccessBlockConfiguration,
      ),
    }),
  ),
);

export type GetPublicAccessBlockOutput = typeof GetPublicAccessBlockOutput.Type;

export const PutPublicAccessBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.String,
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      PublicAccessBlockConfiguration: PublicAccessBlockConfiguration,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
);

export type PutPublicAccessBlockRequest =
  typeof PutPublicAccessBlockRequest.Type;

export const HeadBucketOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      BucketArn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
      BucketLocationType: Schema.optionalKey(LocationType),
      BucketLocationName: Schema.optionalKey(Schema.String),
      BucketRegion: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(20),
        ),
      ),
      AccessPointAlias: Schema.optionalKey(Schema.Boolean),
    }),
  ),
);

export type HeadBucketOutput = typeof HeadBucketOutput.Type;

export const LocationInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(LocationType),
      Name: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LocationInfo" }),
  ),
);

export type LocationInfo = typeof LocationInfo.Type;

export const HeadObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DeleteMarker: Schema.optionalKey(Schema.Boolean),
      AcceptRanges: Schema.optionalKey(Schema.String),
      Expiration: Schema.optionalKey(Schema.String),
      Restore: Schema.optionalKey(Schema.String),
      ArchiveStatus: Schema.optionalKey(ArchiveStatus),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ContentLength: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ChecksumCRC32: Schema.optionalKey(Schema.String),
      ChecksumCRC32C: Schema.optionalKey(Schema.String),
      ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
      ChecksumSHA1: Schema.optionalKey(Schema.String),
      ChecksumSHA256: Schema.optionalKey(Schema.String),
      ChecksumSHA512: Schema.optionalKey(Schema.String),
      ChecksumMD5: Schema.optionalKey(Schema.String),
      ChecksumXXHASH64: Schema.optionalKey(Schema.String),
      ChecksumXXHASH3: Schema.optionalKey(Schema.String),
      ChecksumXXHASH128: Schema.optionalKey(Schema.String),
      ChecksumType: Schema.optionalKey(ChecksumType),
      ETag: Schema.optionalKey(Schema.String),
      MissingMeta: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      VersionId: Schema.optionalKey(Schema.String),
      CacheControl: Schema.optionalKey(Schema.String),
      ContentDisposition: Schema.optionalKey(Schema.String),
      ContentEncoding: Schema.optionalKey(Schema.String),
      ContentLanguage: Schema.optionalKey(Schema.String),
      ContentType: Schema.optionalKey(Schema.String),
      ContentRange: Schema.optionalKey(Schema.String),
      Expires: Schema.optionalKey(Schema.String),
      WebsiteRedirectLocation: Schema.optionalKey(Schema.String),
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      Metadata: Schema.optionalKey(awsXmlMap(Metadata, "key", "value", false)),
      SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
      SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      SSEKMSKeyId: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
      StorageClass: Schema.optionalKey(StorageClass),
      RequestCharged: Schema.optionalKey(RequestCharged),
      ReplicationStatus: Schema.optionalKey(ReplicationStatus),
      PartsCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      TagCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ObjectLockMode: Schema.optionalKey(ObjectLockMode),
      ObjectLockRetainUntilDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ObjectLockLegalHoldStatus: Schema.optionalKey(ObjectLockLegalHoldStatus),
      ObjectLockEventHold: Schema.optionalKey(ObjectLockEventHold),
      ObjectLockEventHoldDurationDays: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ObjectLockEventHoldDurationYears: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
    }),
  ),
);

export type HeadObjectOutput = typeof HeadObjectOutput.Type;

export const ListBucketsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Buckets: Schema.optionalKey(awsXmlList(Schema.Array(Bucket), "Bucket")),
      Owner: Schema.optionalKey(Owner),
      ContinuationToken: Schema.optionalKey(Schema.String),
      Prefix: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListBucketsOutput = typeof ListBucketsOutput.Type;

export const ListDirectoryBucketsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Buckets: Schema.optionalKey(awsXmlList(Schema.Array(Bucket), "Bucket")),
      ContinuationToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0),
          Schema.isMaxCodePoints(1024),
        ),
      ),
    }),
  ),
);

export type ListDirectoryBucketsOutput = typeof ListDirectoryBucketsOutput.Type;

export const ListMultipartUploadsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.String,
      Delimiter: Schema.optionalKey(Schema.String),
      EncodingType: Schema.optionalKey(EncodingType),
      KeyMarker: Schema.optionalKey(Schema.String),
      MaxUploads: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Prefix: Schema.optionalKey(Schema.String),
      UploadIdMarker: Schema.optionalKey(Schema.String),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      RequestPayer: Schema.optionalKey(RequestPayer),
    }),
);

export type ListMultipartUploadsRequest =
  typeof ListMultipartUploadsRequest.Type;

export const ListObjectVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Delimiter: Schema.optionalKey(Schema.String),
    EncodingType: Schema.optionalKey(EncodingType),
    KeyMarker: Schema.optionalKey(Schema.String),
    MaxKeys: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Prefix: Schema.optionalKey(Schema.String),
    VersionIdMarker: Schema.optionalKey(Schema.String),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    OptionalObjectAttributes: Schema.optionalKey(
      awsXmlList(Schema.Array(OptionalObjectAttributes), "member"),
    ),
  }),
);

export type ListObjectVersionsRequest = typeof ListObjectVersionsRequest.Type;

export const ListObjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Delimiter: Schema.optionalKey(Schema.String),
    EncodingType: Schema.optionalKey(EncodingType),
    Marker: Schema.optionalKey(Schema.String),
    MaxKeys: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Prefix: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    OptionalObjectAttributes: Schema.optionalKey(
      awsXmlList(Schema.Array(OptionalObjectAttributes), "member"),
    ),
  }),
);

export type ListObjectsRequest = typeof ListObjectsRequest.Type;

export const ListObjectsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Delimiter: Schema.optionalKey(Schema.String),
    EncodingType: Schema.optionalKey(EncodingType),
    MaxKeys: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Prefix: Schema.optionalKey(Schema.String),
    ContinuationToken: Schema.optionalKey(Schema.String),
    FetchOwner: Schema.optionalKey(Schema.Boolean),
    StartAfter: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    OptionalObjectAttributes: Schema.optionalKey(
      awsXmlList(Schema.Array(OptionalObjectAttributes), "member"),
    ),
  }),
);

export type ListObjectsV2Request = typeof ListObjectsV2Request.Type;

export const ListPartsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AbortDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      AbortRuleId: Schema.optionalKey(Schema.String),
      Bucket: Schema.optionalKey(Schema.String),
      Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
      UploadId: Schema.optionalKey(Schema.String),
      PartNumberMarker: Schema.optionalKey(Schema.String),
      NextPartNumberMarker: Schema.optionalKey(Schema.String),
      MaxParts: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      IsTruncated: Schema.optionalKey(Schema.Boolean),
      Parts: Schema.optionalKey(awsXmlList(Schema.Array(Part))),
      Initiator: Schema.optionalKey(Initiator),
      Owner: Schema.optionalKey(Owner),
      StorageClass: Schema.optionalKey(StorageClass),
      RequestCharged: Schema.optionalKey(RequestCharged),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      ChecksumType: Schema.optionalKey(ChecksumType),
    }),
    {
      Parts: "Part",
    },
  ),
);

export type ListPartsOutput = typeof ListPartsOutput.Type;

export const MultipartUpload = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      UploadId: Schema.optionalKey(Schema.String),
      Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
      Initiated: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      StorageClass: Schema.optionalKey(StorageClass),
      Owner: Schema.optionalKey(Owner),
      Initiator: Schema.optionalKey(Initiator),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      ChecksumType: Schema.optionalKey(ChecksumType),
    }).annotate({ identifier: "MultipartUpload" }),
  ),
);

export type MultipartUpload = typeof MultipartUpload.Type;

export const UploadPartCopyOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CopySourceVersionId: Schema.optionalKey(Schema.String),
      CopyPartResult: Schema.optionalKey(CopyPartResult),
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
      SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      SSEKMSKeyId: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type UploadPartCopyOutput = typeof UploadPartCopyOutput.Type;

export const CompletedMultipartUpload = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Parts: Schema.optionalKey(awsXmlList(Schema.Array(CompletedPart))),
    }).annotate({ identifier: "CompletedMultipartUpload" }),
    {
      Parts: "Part",
    },
  ),
);

export type CompletedMultipartUpload = typeof CompletedMultipartUpload.Type;

export const MetadataTableConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3TablesDestination: S3TablesDestination,
  }).annotate({ identifier: "MetadataTableConfiguration" }),
);

export type MetadataTableConfiguration = typeof MetadataTableConfiguration.Type;

export const Delete = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Objects: awsXmlList(Schema.Array(ObjectIdentifier)),
      Quiet: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "Delete" }),
    {
      Objects: "Object",
    },
  ),
);

export type Delete = typeof Delete.Type;

export const AbacStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(BucketAbacStatus),
    }).annotate({ identifier: "AbacStatus" }),
  ),
);

export type AbacStatus = typeof AbacStatus.Type;

export const RedirectAllRequestsTo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HostName: Schema.String,
    Protocol: Schema.optionalKey(Protocol),
  }).annotate({ identifier: "RedirectAllRequestsTo" }),
);

export type RedirectAllRequestsTo = typeof RedirectAllRequestsTo.Type;

export const Redirect = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HostName: Schema.optionalKey(Schema.String),
      HttpRedirectCode: Schema.optionalKey(Schema.String),
      Protocol: Schema.optionalKey(Protocol),
      ReplaceKeyPrefixWith: Schema.optionalKey(Schema.String),
      ReplaceKeyWith: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "Redirect" }),
  ),
);

export type Redirect = typeof Redirect.Type;

export const GetObjectAttributesParts = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TotalPartsCount: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      PartNumberMarker: Schema.optionalKey(Schema.String),
      NextPartNumberMarker: Schema.optionalKey(Schema.String),
      MaxParts: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      IsTruncated: Schema.optionalKey(Schema.Boolean),
      Parts: Schema.optionalKey(awsXmlList(Schema.Array(ObjectPart))),
    }).annotate({ identifier: "GetObjectAttributesParts" }),
    {
      TotalPartsCount: "PartsCount",
      Parts: "Part",
    },
  ),
);

export type GetObjectAttributesParts = typeof GetObjectAttributesParts.Type;

export const ObjectLockRetention = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Mode: Schema.optionalKey(ObjectLockRetentionMode),
      RetainUntilDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      EventHold: Schema.optionalKey(ObjectLockEventHold),
      EventHoldDuration: Schema.optionalKey(EventHoldDuration),
    }).annotate({ identifier: "ObjectLockRetention" }),
  ),
);

export type ObjectLockRetention = typeof ObjectLockRetention.Type;

export const DefaultRetention = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Mode: Schema.optionalKey(ObjectLockRetentionMode),
      Days: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      Years: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      DefaultEventHold: Schema.optionalKey(EventHoldDuration),
    }).annotate({ identifier: "DefaultRetention" }),
  ),
);

export type DefaultRetention = typeof DefaultRetention.Type;

export const ObjectVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ETag: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(
        awsXmlList(Schema.Array(ChecksumAlgorithm)),
      ),
      ChecksumType: Schema.optionalKey(ChecksumType),
      Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      StorageClass: Schema.optionalKey(ObjectVersionStorageClass),
      Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
      VersionId: Schema.optionalKey(Schema.String),
      IsLatest: Schema.optionalKey(Schema.Boolean),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Owner: Schema.optionalKey(Owner),
      RestoreStatus: Schema.optionalKey(RestoreStatus),
    }).annotate({ identifier: "ObjectVersion" }),
  ),
);

export type ObjectVersion = typeof ObjectVersion.Type;

export const ObjectShape = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ETag: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(
        awsXmlList(Schema.Array(ChecksumAlgorithm)),
      ),
      ChecksumType: Schema.optionalKey(ChecksumType),
      Size: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      StorageClass: Schema.optionalKey(ObjectStorageClass),
      Owner: Schema.optionalKey(Owner),
      RestoreStatus: Schema.optionalKey(RestoreStatus),
    }).annotate({ identifier: "ObjectShape" }),
  ),
);

export type ObjectShape = typeof ObjectShape.Type;

export const VersioningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MFADelete: Schema.optionalKey(MFADelete),
      Status: Schema.optionalKey(BucketVersioningStatus),
    }).annotate({ identifier: "VersioningConfiguration" }),
    {
      MFADelete: "MfaDelete",
    },
  ),
);

export type VersioningConfiguration = typeof VersioningConfiguration.Type;

export const GlacierJobParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tier: Tier,
  }).annotate({ identifier: "GlacierJobParameters" }),
);

export type GlacierJobParameters = typeof GlacierJobParameters.Type;

export const AnnotationTableConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationState: AnnotationConfigurationState,
      TableStatus: Schema.optionalKey(Schema.String),
      Error: Schema.optionalKey(ErrorDetails),
      TableName: Schema.optionalKey(Schema.String),
      TableArn: Schema.optionalKey(Schema.String),
      Role: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AnnotationTableConfigurationResult" }),
  );

export type AnnotationTableConfigurationResult =
  typeof AnnotationTableConfigurationResult.Type;

export const InventoryTableConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationState: InventoryConfigurationState,
      TableStatus: Schema.optionalKey(Schema.String),
      Error: Schema.optionalKey(ErrorDetails),
      TableName: Schema.optionalKey(Schema.String),
      TableArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "InventoryTableConfigurationResult" }),
  );

export type InventoryTableConfigurationResult =
  typeof InventoryTableConfigurationResult.Type;

export const ObjectEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      awsXmlStruct(
        Schema.Struct({
          SSEKMS: SSEKMSEncryption,
        }).annotate({ title: "SSEKMS" }),
        {
          SSEKMS: "SSE-KMS",
        },
      ),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ObjectEncryption" }),
);

export type ObjectEncryption = typeof ObjectEncryption.Type;

export const ProgressEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Details: Schema.optionalKey(Progress),
    }).annotate({ identifier: "ProgressEvent" }),
  ),
);

export type ProgressEvent = typeof ProgressEvent.Type;

export const StatsEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Details: Schema.optionalKey(Stats),
    }).annotate({ identifier: "StatsEvent" }),
  ),
);

export type StatsEvent = typeof StatsEvent.Type;

export const BucketInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DataRedundancy: Schema.optionalKey(DataRedundancy),
      Type: Schema.optionalKey(BucketType),
    }).annotate({ identifier: "BucketInfo" }),
  ),
);

export type BucketInfo = typeof BucketInfo.Type;

export const Grantee = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DisplayName: Schema.optionalKey(Schema.String),
      EmailAddress: Schema.optionalKey(Schema.String),
      ID: Schema.optionalKey(Schema.String),
      URI: Schema.optionalKey(Schema.String),
      Type: Type,
    }).annotate({ identifier: "Grantee" }),
    {
      Type: "@_xsi:type",
    },
  ),
);

export type Grantee = typeof Grantee.Type;

export const InventorySchedule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Frequency: InventoryFrequency,
  }).annotate({ identifier: "InventorySchedule" }),
);

export type InventorySchedule = typeof InventorySchedule.Type;

export const Transition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
      Days: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      StorageClass: Schema.optionalKey(TransitionStorageClass),
    }).annotate({ identifier: "Transition" }),
  ),
);

export type Transition = typeof Transition.Type;

export const NoncurrentVersionTransition = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NoncurrentDays: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        StorageClass: Schema.optionalKey(TransitionStorageClass),
        NewerNoncurrentVersions: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
      }).annotate({ identifier: "NoncurrentVersionTransition" }),
    ),
);

export type NoncurrentVersionTransition =
  typeof NoncurrentVersionTransition.Type;

export const MetadataTableConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      S3TablesDestinationResult: S3TablesDestinationResult,
    }).annotate({ identifier: "MetadataTableConfigurationResult" }),
  );

export type MetadataTableConfigurationResult =
  typeof MetadataTableConfigurationResult.Type;

export const CSVInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FileHeaderInfo: Schema.optionalKey(FileHeaderInfo),
      Comments: Schema.optionalKey(Schema.String),
      QuoteEscapeCharacter: Schema.optionalKey(Schema.String),
      RecordDelimiter: Schema.optionalKey(Schema.String),
      FieldDelimiter: Schema.optionalKey(Schema.String),
      QuoteCharacter: Schema.optionalKey(Schema.String),
      AllowQuotedRecordDelimiter: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "CSVInput" }),
  ),
);

export type CSVInput = typeof CSVInput.Type;

export const JSONInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Type: Schema.optionalKey(JSONType),
    }).annotate({ identifier: "JSONInput" }),
  ),
);

export type JSONInput = typeof JSONInput.Type;

export const CSVOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      QuoteFields: Schema.optionalKey(QuoteFields),
      QuoteEscapeCharacter: Schema.optionalKey(Schema.String),
      RecordDelimiter: Schema.optionalKey(Schema.String),
      FieldDelimiter: Schema.optionalKey(Schema.String),
      QuoteCharacter: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "CSVOutput" }),
  ),
);

export type CSVOutput = typeof CSVOutput.Type;

export const MetadataTableEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SseAlgorithm: TableSseAlgorithm,
      KmsKeyArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "MetadataTableEncryptionConfiguration" }),
  );

export type MetadataTableEncryptionConfiguration =
  typeof MetadataTableEncryptionConfiguration.Type;

export const RecordExpiration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Expiration: ExpirationState,
    Days: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
  }).annotate({ identifier: "RecordExpiration" }),
);

export type RecordExpiration = typeof RecordExpiration.Type;

export const BlockedEncryptionTypes = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      EncryptionType: Schema.optionalKey(
        awsXmlList(Schema.Array(EncryptionType)),
      ),
    }).annotate({ identifier: "BlockedEncryptionTypes" }),
  ),
);

export type BlockedEncryptionTypes = typeof BlockedEncryptionTypes.Type;

export const PartitionedPrefix = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PartitionDateSource: Schema.optionalKey(PartitionDateSource),
    }).annotate({ identifier: "PartitionedPrefix" }),
  ),
);

export type PartitionedPrefix = typeof PartitionedPrefix.Type;

export const DestinationResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TableBucketType: Schema.optionalKey(S3TablesBucketType),
      TableBucketArn: Schema.optionalKey(Schema.String),
      TableNamespace: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "DestinationResult" }),
  ),
);

export type DestinationResult = typeof DestinationResult.Type;

export const ExistingObjectReplication = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: ExistingObjectReplicationStatus,
  }).annotate({ identifier: "ExistingObjectReplication" }),
);

export type ExistingObjectReplication = typeof ExistingObjectReplication.Type;

export const DeleteMarkerReplication = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(DeleteMarkerReplicationStatus),
    }).annotate({ identifier: "DeleteMarkerReplication" }),
  ),
);

export type DeleteMarkerReplication = typeof DeleteMarkerReplication.Type;

export const InventoryEncryption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SSES3: Schema.optionalKey(SSES3),
      SSEKMS: Schema.optionalKey(SSEKMS),
    }).annotate({ identifier: "InventoryEncryption" }),
    {
      SSES3: "SSE-S3",
      SSEKMS: "SSE-KMS",
    },
  ),
);

export type InventoryEncryption = typeof InventoryEncryption.Type;

export const FilterRule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(FilterRuleName),
      Value: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "FilterRule" }),
  ),
);

export type FilterRule = typeof FilterRule.Type;

export const SseKmsEncryptedObjects = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: SseKmsEncryptedObjectsStatus,
  }).annotate({ identifier: "SseKmsEncryptedObjects" }),
);

export type SseKmsEncryptedObjects = typeof SseKmsEncryptedObjects.Type;

export const ReplicaModifications = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: ReplicaModificationsStatus,
  }).annotate({ identifier: "ReplicaModifications" }),
);

export type ReplicaModifications = typeof ReplicaModifications.Type;

export const AccessControlTranslation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Owner: OwnerOverride,
  }).annotate({ identifier: "AccessControlTranslation" }),
);

export type AccessControlTranslation = typeof AccessControlTranslation.Type;

export const ReplicationTime = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: ReplicationTimeStatus,
    Time: ReplicationTimeValue,
  }).annotate({ identifier: "ReplicationTime" }),
);

export type ReplicationTime = typeof ReplicationTime.Type;

export const Metrics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: MetricsStatus,
    EventThreshold: Schema.optionalKey(ReplicationTimeValue),
  }).annotate({ identifier: "Metrics" }),
);

export type Metrics = typeof Metrics.Type;

export const AnalyticsS3BucketDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Format: AnalyticsS3ExportFileFormat,
      BucketAccountId: Schema.optionalKey(Schema.String),
      Bucket: Schema.String,
      Prefix: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AnalyticsS3BucketDestination" }),
);

export type AnalyticsS3BucketDestination =
  typeof AnalyticsS3BucketDestination.Type;

export const CopyObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CopyObjectResult: Schema.optionalKey(CopyObjectResult),
      Expiration: Schema.optionalKey(Schema.String),
      CopySourceVersionId: Schema.optionalKey(Schema.String),
      VersionId: Schema.optionalKey(Schema.String),
      ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
      SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
      SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      SSEKMSKeyId: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      SSEKMSEncryptionContext: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type CopyObjectOutput = typeof CopyObjectOutput.Type;

export const GetObjectLegalHoldOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LegalHold: Schema.optionalKey(ObjectLockLegalHold),
    }),
  ),
);

export type GetObjectLegalHoldOutput = typeof GetObjectLegalHoldOutput.Type;

export const PutObjectLegalHoldRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    LegalHold: Schema.optionalKey(ObjectLockLegalHold),
    RequestPayer: Schema.optionalKey(RequestPayer),
    VersionId: Schema.optionalKey(Schema.String),
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutObjectLegalHoldRequest = typeof PutObjectLegalHoldRequest.Type;

export const OwnershipControls = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Rules: awsXmlList(Schema.Array(OwnershipControlsRule)),
    }).annotate({ identifier: "OwnershipControls" }),
    {
      Rules: "Rule",
    },
  ),
);

export type OwnershipControls = typeof OwnershipControls.Type;

export const PutBucketAccelerateConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      AccelerateConfiguration: AccelerateConfiguration,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    }),
  );

export type PutBucketAccelerateConfigurationRequest =
  typeof PutBucketAccelerateConfigurationRequest.Type;

export const PutBucketCorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    CORSConfiguration: CORSConfiguration,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutBucketCorsRequest = typeof PutBucketCorsRequest.Type;

export const PutBucketRequestPaymentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.String,
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      RequestPaymentConfiguration: RequestPaymentConfiguration,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
);

export type PutBucketRequestPaymentRequest =
  typeof PutBucketRequestPaymentRequest.Type;

export const PutBucketTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    Tagging: Tagging,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutBucketTaggingRequest = typeof PutBucketTaggingRequest.Type;

export const PutObjectTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    VersionId: Schema.optionalKey(Schema.String),
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    Tagging: Tagging,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
  }),
);

export type PutObjectTaggingRequest = typeof PutObjectTaggingRequest.Type;

export const AnalyticsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        Prefix: Schema.String,
      }).annotate({ title: "Prefix" }),
      Schema.Struct({
        Tag: Tag,
      }).annotate({ title: "Tag" }),
      Schema.Struct({
        And: AnalyticsAndOperator,
      }).annotate({ title: "And" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AnalyticsFilter" }),
);

export type AnalyticsFilter = typeof AnalyticsFilter.Type;

export const IntelligentTieringFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tag: Schema.optionalKey(Tag),
      And: Schema.optionalKey(IntelligentTieringAndOperator),
    }).annotate({ identifier: "IntelligentTieringFilter" }),
  ),
);

export type IntelligentTieringFilter = typeof IntelligentTieringFilter.Type;

export const LifecycleRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tag: Schema.optionalKey(Tag),
      ObjectSizeGreaterThan: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      ObjectSizeLessThan: Schema.optionalKey(
        Schema.Number.check(Schema.isFinite()),
      ),
      And: Schema.optionalKey(LifecycleRuleAndOperator),
    }).annotate({ identifier: "LifecycleRuleFilter" }),
  ),
);

export type LifecycleRuleFilter = typeof LifecycleRuleFilter.Type;

export const MetricsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        Prefix: Schema.String,
      }).annotate({ title: "Prefix" }),
      Schema.Struct({
        Tag: Tag,
      }).annotate({ title: "Tag" }),
      Schema.Struct({
        AccessPointArn: Schema.String,
      }).annotate({ title: "AccessPointArn" }),
      Schema.Struct({
        And: MetricsAndOperator,
      }).annotate({ title: "And" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MetricsFilter" }),
);

export type MetricsFilter = typeof MetricsFilter.Type;

export const ReplicationRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Prefix: Schema.optionalKey(Schema.String),
      Tag: Schema.optionalKey(Tag),
      And: Schema.optionalKey(ReplicationRuleAndOperator),
    }).annotate({ identifier: "ReplicationRuleFilter" }),
  ),
);

export type ReplicationRuleFilter = typeof ReplicationRuleFilter.Type;

export const ListObjectAnnotationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Annotations: Schema.optionalKey(
          awsXmlList(Schema.Array(AnnotationEntry), "AnnotationEntry"),
        ),
        Bucket: Schema.optionalKey(Schema.String),
        Key: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
        ObjectVersionId: Schema.optionalKey(Schema.String),
        AnnotationPrefix: Schema.optionalKey(Schema.String),
        MaxAnnotationResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite(),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
        AnnotationCount: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        ContinuationToken: Schema.optionalKey(Schema.String),
        NextContinuationToken: Schema.optionalKey(Schema.String),
        RequestCharged: Schema.optionalKey(RequestCharged),
      }),
    ),
);

export type ListObjectAnnotationsOutput =
  typeof ListObjectAnnotationsOutput.Type;

export const ListMultipartUploadsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Bucket: Schema.optionalKey(Schema.String),
      KeyMarker: Schema.optionalKey(Schema.String),
      UploadIdMarker: Schema.optionalKey(Schema.String),
      NextKeyMarker: Schema.optionalKey(Schema.String),
      Prefix: Schema.optionalKey(Schema.String),
      Delimiter: Schema.optionalKey(Schema.String),
      NextUploadIdMarker: Schema.optionalKey(Schema.String),
      MaxUploads: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      IsTruncated: Schema.optionalKey(Schema.Boolean),
      Uploads: Schema.optionalKey(awsXmlList(Schema.Array(MultipartUpload))),
      CommonPrefixes: Schema.optionalKey(
        awsXmlList(Schema.Array(CommonPrefix)),
      ),
      EncodingType: Schema.optionalKey(EncodingType),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
    {
      Uploads: "Upload",
    },
  ),
);

export type ListMultipartUploadsOutput = typeof ListMultipartUploadsOutput.Type;

export const CompleteMultipartUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Bucket: Schema.String,
        Key: Schema.String.check(Schema.isMinLength(1)),
        MultipartUpload: Schema.optionalKey(CompletedMultipartUpload),
        UploadId: Schema.String,
        ChecksumCRC32: Schema.optionalKey(Schema.String),
        ChecksumCRC32C: Schema.optionalKey(Schema.String),
        ChecksumCRC64NVME: Schema.optionalKey(Schema.String),
        ChecksumSHA1: Schema.optionalKey(Schema.String),
        ChecksumSHA256: Schema.optionalKey(Schema.String),
        ChecksumSHA512: Schema.optionalKey(Schema.String),
        ChecksumMD5: Schema.optionalKey(Schema.String),
        ChecksumXXHASH64: Schema.optionalKey(Schema.String),
        ChecksumXXHASH3: Schema.optionalKey(Schema.String),
        ChecksumXXHASH128: Schema.optionalKey(Schema.String),
        ChecksumType: Schema.optionalKey(ChecksumType),
        MpuObjectSize: Schema.optionalKey(
          Schema.Number.check(Schema.isFinite()),
        ),
        RequestPayer: Schema.optionalKey(RequestPayer),
        ExpectedBucketOwner: Schema.optionalKey(Schema.String),
        IfMatch: Schema.optionalKey(Schema.String),
        IfNoneMatch: Schema.optionalKey(Schema.String),
        SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
        SSECustomerKey: Schema.optionalKey(
          Schema.String.annotate({ format: "password" }),
        ),
        SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      }),
      {
        MultipartUpload: "CompleteMultipartUpload",
      },
    ),
);

export type CompleteMultipartUploadRequest =
  typeof CompleteMultipartUploadRequest.Type;

export const CreateBucketMetadataTableConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      MetadataTableConfiguration: MetadataTableConfiguration,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type CreateBucketMetadataTableConfigurationRequest =
  typeof CreateBucketMetadataTableConfigurationRequest.Type;

export const DeleteObjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Delete: Delete,
    MFA: Schema.optionalKey(Schema.String),
    RequestPayer: Schema.optionalKey(RequestPayer),
    BypassGovernanceRetention: Schema.optionalKey(Schema.Boolean),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  }),
);

export type DeleteObjectsRequest = typeof DeleteObjectsRequest.Type;

export const GetBucketAbacOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AbacStatus: Schema.optionalKey(AbacStatus),
    }),
  ),
);

export type GetBucketAbacOutput = typeof GetBucketAbacOutput.Type;

export const PutBucketAbacRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    AbacStatus: AbacStatus,
  }),
);

export type PutBucketAbacRequest = typeof PutBucketAbacRequest.Type;

export const RoutingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Condition: Schema.optionalKey(Condition),
    Redirect: Redirect,
  }).annotate({ identifier: "RoutingRule" }),
);

export type RoutingRule = typeof RoutingRule.Type;

export const GetObjectAttributesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DeleteMarker: Schema.optionalKey(Schema.Boolean),
      LastModified: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      VersionId: Schema.optionalKey(Schema.String),
      RequestCharged: Schema.optionalKey(RequestCharged),
      ETag: Schema.optionalKey(Schema.String),
      Checksum: Schema.optionalKey(Checksum),
      ObjectParts: Schema.optionalKey(GetObjectAttributesParts),
      StorageClass: Schema.optionalKey(StorageClass),
      ObjectSize: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    }),
  ),
);

export type GetObjectAttributesOutput = typeof GetObjectAttributesOutput.Type;

export const GetObjectRetentionOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Retention: Schema.optionalKey(ObjectLockRetention),
    }),
  ),
);

export type GetObjectRetentionOutput = typeof GetObjectRetentionOutput.Type;

export const PutObjectRetentionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    Retention: Schema.optionalKey(ObjectLockRetention),
    RequestPayer: Schema.optionalKey(RequestPayer),
    VersionId: Schema.optionalKey(Schema.String),
    BypassGovernanceRetention: Schema.optionalKey(Schema.Boolean),
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutObjectRetentionRequest = typeof PutObjectRetentionRequest.Type;

export const ObjectLockRule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DefaultRetention: Schema.optionalKey(DefaultRetention),
    }).annotate({ identifier: "ObjectLockRule" }),
  ),
);

export type ObjectLockRule = typeof ObjectLockRule.Type;

export const ListObjectVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsTruncated: Schema.optionalKey(Schema.Boolean),
      KeyMarker: Schema.optionalKey(Schema.String),
      VersionIdMarker: Schema.optionalKey(Schema.String),
      NextKeyMarker: Schema.optionalKey(Schema.String),
      NextVersionIdMarker: Schema.optionalKey(Schema.String),
      Versions: Schema.optionalKey(awsXmlList(Schema.Array(ObjectVersion))),
      DeleteMarkers: Schema.optionalKey(
        awsXmlList(Schema.Array(DeleteMarkerEntry)),
      ),
      Name: Schema.optionalKey(Schema.String),
      Prefix: Schema.optionalKey(Schema.String),
      Delimiter: Schema.optionalKey(Schema.String),
      MaxKeys: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      CommonPrefixes: Schema.optionalKey(
        awsXmlList(Schema.Array(CommonPrefix)),
      ),
      EncodingType: Schema.optionalKey(EncodingType),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
    {
      Versions: "Version",
      DeleteMarkers: "DeleteMarker",
    },
  ),
);

export type ListObjectVersionsOutput = typeof ListObjectVersionsOutput.Type;

export const ListObjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsTruncated: Schema.optionalKey(Schema.Boolean),
      Marker: Schema.optionalKey(Schema.String),
      NextMarker: Schema.optionalKey(Schema.String),
      Contents: Schema.optionalKey(awsXmlList(Schema.Array(ObjectShape))),
      Name: Schema.optionalKey(Schema.String),
      Prefix: Schema.optionalKey(Schema.String),
      Delimiter: Schema.optionalKey(Schema.String),
      MaxKeys: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      CommonPrefixes: Schema.optionalKey(
        awsXmlList(Schema.Array(CommonPrefix)),
      ),
      EncodingType: Schema.optionalKey(EncodingType),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type ListObjectsOutput = typeof ListObjectsOutput.Type;

export const ListObjectsV2Output = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      IsTruncated: Schema.optionalKey(Schema.Boolean),
      Contents: Schema.optionalKey(awsXmlList(Schema.Array(ObjectShape))),
      Name: Schema.optionalKey(Schema.String),
      Prefix: Schema.optionalKey(Schema.String),
      Delimiter: Schema.optionalKey(Schema.String),
      MaxKeys: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      CommonPrefixes: Schema.optionalKey(
        awsXmlList(Schema.Array(CommonPrefix)),
      ),
      EncodingType: Schema.optionalKey(EncodingType),
      KeyCount: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      ContinuationToken: Schema.optionalKey(Schema.String),
      NextContinuationToken: Schema.optionalKey(Schema.String),
      StartAfter: Schema.optionalKey(Schema.String),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
  ),
);

export type ListObjectsV2Output = typeof ListObjectsV2Output.Type;

export const PutBucketVersioningRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    MFA: Schema.optionalKey(Schema.String),
    VersioningConfiguration: VersioningConfiguration,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutBucketVersioningRequest = typeof PutBucketVersioningRequest.Type;

export const UpdateObjectEncryptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.String,
      Key: Schema.String.check(Schema.isMinLength(1)),
      VersionId: Schema.optionalKey(Schema.String),
      ObjectEncryption: ObjectEncryption,
      RequestPayer: Schema.optionalKey(RequestPayer),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    }),
);

export type UpdateObjectEncryptionRequest =
  typeof UpdateObjectEncryptionRequest.Type;

export const SelectObjectContentEventStream = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union(
      [
        Schema.Struct({
          Records: RecordsEvent,
        }).annotate({ title: "Records" }),
        Schema.Struct({
          Stats: StatsEvent,
        }).annotate({ title: "Stats" }),
        Schema.Struct({
          Progress: ProgressEvent,
        }).annotate({ title: "Progress" }),
        Schema.Struct({
          Cont: ContinuationEvent,
        }).annotate({ title: "Cont" }),
        Schema.Struct({
          End: EndEvent,
        }).annotate({ title: "End" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SelectObjectContentEventStream" }),
);

export type SelectObjectContentEventStream =
  typeof SelectObjectContentEventStream.Type;

export const CreateBucketConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LocationConstraint: Schema.optionalKey(BucketLocationConstraint),
      Location: Schema.optionalKey(LocationInfo),
      Bucket: Schema.optionalKey(BucketInfo),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag")),
    }).annotate({ identifier: "CreateBucketConfiguration" }),
  ),
);

export type CreateBucketConfiguration = typeof CreateBucketConfiguration.Type;

export const Grant = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Grantee: Schema.optionalKey(
        awsXmlNamespace(Grantee, {
          uri: "http://www.w3.org/2001/XMLSchema-instance",
          prefix: "xsi",
        }),
      ),
      Permission: Schema.optionalKey(Permission),
    }).annotate({ identifier: "Grant" }),
  ),
);

export type Grant = typeof Grant.Type;

export const TargetGrant = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Grantee: Schema.optionalKey(
        awsXmlNamespace(Grantee, {
          uri: "http://www.w3.org/2001/XMLSchema-instance",
          prefix: "xsi",
        }),
      ),
      Permission: Schema.optionalKey(BucketLogsPermission),
    }).annotate({ identifier: "TargetGrant" }),
  ),
);

export type TargetGrant = typeof TargetGrant.Type;

export const GetBucketMetadataTableConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MetadataTableConfigurationResult: MetadataTableConfigurationResult,
      Status: Schema.String,
      Error: Schema.optionalKey(ErrorDetails),
    }).annotate({ identifier: "GetBucketMetadataTableConfigurationResult" }),
  );

export type GetBucketMetadataTableConfigurationResult =
  typeof GetBucketMetadataTableConfigurationResult.Type;

export const InputSerialization = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CSV: Schema.optionalKey(CSVInput),
      CompressionType: Schema.optionalKey(CompressionType),
      JSON: Schema.optionalKey(JSONInput),
      Parquet: Schema.optionalKey(ParquetInput),
    }).annotate({ identifier: "InputSerialization" }),
  ),
);

export type InputSerialization = typeof InputSerialization.Type;

export const OutputSerialization = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CSV: Schema.optionalKey(CSVOutput),
      JSON: Schema.optionalKey(JSONOutput),
    }).annotate({ identifier: "OutputSerialization" }),
  ),
);

export type OutputSerialization = typeof OutputSerialization.Type;

export const AnnotationTableConfigurationUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationState: AnnotationConfigurationState,
      EncryptionConfiguration: Schema.optionalKey(
        MetadataTableEncryptionConfiguration,
      ),
      Role: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AnnotationTableConfigurationUpdates" }),
  );

export type AnnotationTableConfigurationUpdates =
  typeof AnnotationTableConfigurationUpdates.Type;

export const InventoryTableConfigurationUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationState: InventoryConfigurationState,
      EncryptionConfiguration: Schema.optionalKey(
        MetadataTableEncryptionConfiguration,
      ),
    }).annotate({ identifier: "InventoryTableConfigurationUpdates" }),
  );

export type InventoryTableConfigurationUpdates =
  typeof InventoryTableConfigurationUpdates.Type;

export const InventoryTableConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigurationState: InventoryConfigurationState,
      EncryptionConfiguration: Schema.optionalKey(
        MetadataTableEncryptionConfiguration,
      ),
    }).annotate({ identifier: "InventoryTableConfiguration" }),
);

export type InventoryTableConfiguration =
  typeof InventoryTableConfiguration.Type;

export const AnnotationTableConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigurationState: AnnotationConfigurationState,
      EncryptionConfiguration: Schema.optionalKey(
        MetadataTableEncryptionConfiguration,
      ),
      Role: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AnnotationTableConfiguration" }),
);

export type AnnotationTableConfiguration =
  typeof AnnotationTableConfiguration.Type;

export const JournalTableConfigurationUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RecordExpiration: RecordExpiration,
    }).annotate({ identifier: "JournalTableConfigurationUpdates" }),
  );

export type JournalTableConfigurationUpdates =
  typeof JournalTableConfigurationUpdates.Type;

export const JournalTableConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RecordExpiration: RecordExpiration,
    EncryptionConfiguration: Schema.optionalKey(
      MetadataTableEncryptionConfiguration,
    ),
  }).annotate({ identifier: "JournalTableConfiguration" }),
);

export type JournalTableConfiguration = typeof JournalTableConfiguration.Type;

export const JournalTableConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TableStatus: Schema.String,
      Error: Schema.optionalKey(ErrorDetails),
      TableName: Schema.String,
      TableArn: Schema.optionalKey(Schema.String),
      RecordExpiration: RecordExpiration,
    }).annotate({ identifier: "JournalTableConfigurationResult" }),
);

export type JournalTableConfigurationResult =
  typeof JournalTableConfigurationResult.Type;

export const ServerSideEncryptionRule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ApplyServerSideEncryptionByDefault: Schema.optionalKey(
        ServerSideEncryptionByDefault,
      ),
      BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
      BlockedEncryptionTypes: Schema.optionalKey(BlockedEncryptionTypes),
    }).annotate({ identifier: "ServerSideEncryptionRule" }),
  ),
);

export type ServerSideEncryptionRule = typeof ServerSideEncryptionRule.Type;

export const TargetObjectKeyFormat = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SimplePrefix: Schema.optionalKey(SimplePrefix),
      PartitionedPrefix: Schema.optionalKey(PartitionedPrefix),
    }).annotate({ identifier: "TargetObjectKeyFormat" }),
  ),
);

export type TargetObjectKeyFormat = typeof TargetObjectKeyFormat.Type;

export const InventoryS3BucketDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.optionalKey(Schema.String),
      Bucket: Schema.String,
      Format: InventoryFormat,
      Prefix: Schema.optionalKey(Schema.String),
      Encryption: Schema.optionalKey(InventoryEncryption),
    }).annotate({ identifier: "InventoryS3BucketDestination" }),
);

export type InventoryS3BucketDestination =
  typeof InventoryS3BucketDestination.Type;

export const S3KeyFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      FilterRules: Schema.optionalKey(awsXmlList(Schema.Array(FilterRule))),
    }).annotate({ identifier: "S3KeyFilter" }),
    {
      FilterRules: "FilterRule",
    },
  ),
);

export type S3KeyFilter = typeof S3KeyFilter.Type;

export const SourceSelectionCriteria = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SseKmsEncryptedObjects: Schema.optionalKey(SseKmsEncryptedObjects),
      ReplicaModifications: Schema.optionalKey(ReplicaModifications),
    }).annotate({ identifier: "SourceSelectionCriteria" }),
  ),
);

export type SourceSelectionCriteria = typeof SourceSelectionCriteria.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Account: Schema.optionalKey(Schema.String),
    StorageClass: Schema.optionalKey(StorageClass),
    AccessControlTranslation: Schema.optionalKey(AccessControlTranslation),
    EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
    ReplicationTime: Schema.optionalKey(ReplicationTime),
    Metrics: Schema.optionalKey(Metrics),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const AnalyticsExportDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3BucketDestination: AnalyticsS3BucketDestination,
  }).annotate({ identifier: "AnalyticsExportDestination" }),
);

export type AnalyticsExportDestination = typeof AnalyticsExportDestination.Type;

export const GetBucketOwnershipControlsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        OwnershipControls: Schema.optionalKey(OwnershipControls),
      }),
    ),
  );

export type GetBucketOwnershipControlsOutput =
  typeof GetBucketOwnershipControlsOutput.Type;

export const PutBucketOwnershipControlsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ContentMD5: Schema.optionalKey(Schema.String),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      OwnershipControls: OwnershipControls,
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    }),
  );

export type PutBucketOwnershipControlsRequest =
  typeof PutBucketOwnershipControlsRequest.Type;

export const IntelligentTieringConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.String,
        Filter: Schema.optionalKey(IntelligentTieringFilter),
        Status: IntelligentTieringStatus,
        Tierings: awsXmlList(Schema.Array(Tiering)),
      }).annotate({ identifier: "IntelligentTieringConfiguration" }),
      {
        Tierings: "Tiering",
      },
    ),
);

export type IntelligentTieringConfiguration =
  typeof IntelligentTieringConfiguration.Type;

export const LifecycleRule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Expiration: Schema.optionalKey(LifecycleExpiration),
      ID: Schema.optionalKey(Schema.String),
      Prefix: Schema.optionalKey(Schema.String),
      Filter: Schema.optionalKey(LifecycleRuleFilter),
      Status: ExpirationStatus,
      Transitions: Schema.optionalKey(awsXmlList(Schema.Array(Transition))),
      NoncurrentVersionTransitions: Schema.optionalKey(
        awsXmlList(Schema.Array(NoncurrentVersionTransition)),
      ),
      NoncurrentVersionExpiration: Schema.optionalKey(
        NoncurrentVersionExpiration,
      ),
      AbortIncompleteMultipartUpload: Schema.optionalKey(
        AbortIncompleteMultipartUpload,
      ),
    }).annotate({ identifier: "LifecycleRule" }),
    {
      Transitions: "Transition",
      NoncurrentVersionTransitions: "NoncurrentVersionTransition",
    },
  ),
);

export type LifecycleRule = typeof LifecycleRule.Type;

export const MetricsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Filter: Schema.optionalKey(MetricsFilter),
  }).annotate({ identifier: "MetricsConfiguration" }),
);

export type MetricsConfiguration = typeof MetricsConfiguration.Type;

export const GetBucketWebsiteOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RedirectAllRequestsTo: Schema.optionalKey(RedirectAllRequestsTo),
      IndexDocument: Schema.optionalKey(IndexDocument),
      ErrorDocument: Schema.optionalKey(ErrorDocument),
      RoutingRules: Schema.optionalKey(
        awsXmlList(Schema.Array(RoutingRule), "RoutingRule"),
      ),
    }),
  ),
);

export type GetBucketWebsiteOutput = typeof GetBucketWebsiteOutput.Type;

export const WebsiteConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ErrorDocument: Schema.optionalKey(ErrorDocument),
      IndexDocument: Schema.optionalKey(IndexDocument),
      RedirectAllRequestsTo: Schema.optionalKey(RedirectAllRequestsTo),
      RoutingRules: Schema.optionalKey(
        awsXmlList(Schema.Array(RoutingRule), "RoutingRule"),
      ),
    }).annotate({ identifier: "WebsiteConfiguration" }),
  ),
);

export type WebsiteConfiguration = typeof WebsiteConfiguration.Type;

export const ObjectLockConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ObjectLockEnabled: Schema.optionalKey(ObjectLockEnabled),
      Rule: Schema.optionalKey(ObjectLockRule),
    }).annotate({ identifier: "ObjectLockConfiguration" }),
  ),
);

export type ObjectLockConfiguration = typeof ObjectLockConfiguration.Type;

export const SelectObjectContentOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Payload: Schema.optionalKey(SelectObjectContentEventStream),
    }),
  ),
);

export type SelectObjectContentOutput = typeof SelectObjectContentOutput.Type;

export const CreateBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ACL: Schema.optionalKey(BucketCannedACL),
    Bucket: Schema.String,
    CreateBucketConfiguration: Schema.optionalKey(CreateBucketConfiguration),
    GrantFullControl: Schema.optionalKey(Schema.String),
    GrantRead: Schema.optionalKey(Schema.String),
    GrantReadACP: Schema.optionalKey(Schema.String),
    GrantWrite: Schema.optionalKey(Schema.String),
    GrantWriteACP: Schema.optionalKey(Schema.String),
    ObjectLockEnabledForBucket: Schema.optionalKey(Schema.Boolean),
    ObjectOwnership: Schema.optionalKey(ObjectOwnership),
    BucketNamespace: Schema.optionalKey(BucketNamespace),
  }),
);

export type CreateBucketRequest = typeof CreateBucketRequest.Type;

export const GetBucketAclOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Owner: Schema.optionalKey(Owner),
      Grants: Schema.optionalKey(awsXmlList(Schema.Array(Grant), "Grant")),
    }),
    {
      Grants: "AccessControlList",
    },
  ),
);

export type GetBucketAclOutput = typeof GetBucketAclOutput.Type;

export const GetObjectAclOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Owner: Schema.optionalKey(Owner),
      Grants: Schema.optionalKey(awsXmlList(Schema.Array(Grant), "Grant")),
      RequestCharged: Schema.optionalKey(RequestCharged),
    }),
    {
      Grants: "AccessControlList",
    },
  ),
);

export type GetObjectAclOutput = typeof GetObjectAclOutput.Type;

export const AccessControlPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Grants: Schema.optionalKey(awsXmlList(Schema.Array(Grant), "Grant")),
      Owner: Schema.optionalKey(Owner),
    }).annotate({ identifier: "AccessControlPolicy" }),
    {
      Grants: "AccessControlList",
    },
  ),
);

export type AccessControlPolicy = typeof AccessControlPolicy.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BucketName: Schema.String,
    Prefix: Schema.String,
    Encryption: Schema.optionalKey(Encryption),
    CannedACL: Schema.optionalKey(ObjectCannedACL),
    AccessControlList: Schema.optionalKey(
      awsXmlList(Schema.Array(Grant), "Grant"),
    ),
    Tagging: Schema.optionalKey(Tagging),
    UserMetadata: Schema.optionalKey(
      awsXmlList(Schema.Array(MetadataEntry), "MetadataEntry"),
    ),
    StorageClass: Schema.optionalKey(StorageClass),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const GetBucketMetadataTableConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        GetBucketMetadataTableConfigurationResult: Schema.optionalKey(
          GetBucketMetadataTableConfigurationResult,
        ),
      }),
    ),
  );

export type GetBucketMetadataTableConfigurationOutput =
  typeof GetBucketMetadataTableConfigurationOutput.Type;

export const SelectObjectContentRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Bucket: Schema.String,
      Key: Schema.String.check(Schema.isMinLength(1)),
      SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
      SSECustomerKey: Schema.optionalKey(
        Schema.String.annotate({ format: "password" }),
      ),
      SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
      Expression: Schema.String,
      ExpressionType: ExpressionType,
      RequestProgress: Schema.optionalKey(RequestProgress),
      InputSerialization: InputSerialization,
      OutputSerialization: OutputSerialization,
      ScanRange: Schema.optionalKey(ScanRange),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type SelectObjectContentRequest = typeof SelectObjectContentRequest.Type;

export const SelectParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InputSerialization: InputSerialization,
    ExpressionType: ExpressionType,
    Expression: Schema.String,
    OutputSerialization: OutputSerialization,
  }).annotate({ identifier: "SelectParameters" }),
);

export type SelectParameters = typeof SelectParameters.Type;

export const UpdateBucketMetadataAnnotationTableConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      AnnotationTableConfiguration: AnnotationTableConfigurationUpdates,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateBucketMetadataAnnotationTableConfigurationRequest =
  typeof UpdateBucketMetadataAnnotationTableConfigurationRequest.Type;

export const UpdateBucketMetadataInventoryTableConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      InventoryTableConfiguration: InventoryTableConfigurationUpdates,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateBucketMetadataInventoryTableConfigurationRequest =
  typeof UpdateBucketMetadataInventoryTableConfigurationRequest.Type;

export const UpdateBucketMetadataJournalTableConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      JournalTableConfiguration: JournalTableConfigurationUpdates,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type UpdateBucketMetadataJournalTableConfigurationRequest =
  typeof UpdateBucketMetadataJournalTableConfigurationRequest.Type;

export const MetadataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    JournalTableConfiguration: JournalTableConfiguration,
    InventoryTableConfiguration: Schema.optionalKey(
      InventoryTableConfiguration,
    ),
    AnnotationTableConfiguration: Schema.optionalKey(
      AnnotationTableConfiguration,
    ),
  }).annotate({ identifier: "MetadataConfiguration" }),
);

export type MetadataConfiguration = typeof MetadataConfiguration.Type;

export const MetadataConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DestinationResult: DestinationResult,
      JournalTableConfigurationResult: Schema.optionalKey(
        JournalTableConfigurationResult,
      ),
      InventoryTableConfigurationResult: Schema.optionalKey(
        InventoryTableConfigurationResult,
      ),
      AnnotationTableConfigurationResult: Schema.optionalKey(
        AnnotationTableConfigurationResult,
      ),
    }).annotate({ identifier: "MetadataConfigurationResult" }),
);

export type MetadataConfigurationResult =
  typeof MetadataConfigurationResult.Type;

export const ServerSideEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Rules: awsXmlList(Schema.Array(ServerSideEncryptionRule)),
      }).annotate({ identifier: "ServerSideEncryptionConfiguration" }),
      {
        Rules: "Rule",
      },
    ),
  );

export type ServerSideEncryptionConfiguration =
  typeof ServerSideEncryptionConfiguration.Type;

export const LoggingEnabled = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetBucket: Schema.String,
    TargetGrants: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetGrant), "Grant"),
    ),
    TargetPrefix: Schema.String,
    TargetObjectKeyFormat: Schema.optionalKey(TargetObjectKeyFormat),
  }).annotate({ identifier: "LoggingEnabled" }),
);

export type LoggingEnabled = typeof LoggingEnabled.Type;

export const InventoryDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3BucketDestination: InventoryS3BucketDestination,
  }).annotate({ identifier: "InventoryDestination" }),
);

export type InventoryDestination = typeof InventoryDestination.Type;

export const NotificationConfigurationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Key: Schema.optionalKey(S3KeyFilter),
      }).annotate({ identifier: "NotificationConfigurationFilter" }),
      {
        Key: "S3Key",
      },
    ),
);

export type NotificationConfigurationFilter =
  typeof NotificationConfigurationFilter.Type;

export const ReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ID: Schema.optionalKey(Schema.String),
    Priority: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
    Prefix: Schema.optionalKey(Schema.String),
    Filter: Schema.optionalKey(ReplicationRuleFilter),
    Status: ReplicationRuleStatus,
    SourceSelectionCriteria: Schema.optionalKey(SourceSelectionCriteria),
    ExistingObjectReplication: Schema.optionalKey(ExistingObjectReplication),
    Destination: Destination,
    DeleteMarkerReplication: Schema.optionalKey(DeleteMarkerReplication),
  }).annotate({ identifier: "ReplicationRule" }),
);

export type ReplicationRule = typeof ReplicationRule.Type;

export const StorageClassAnalysisDataExport = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      OutputSchemaVersion: StorageClassAnalysisSchemaVersion,
      Destination: AnalyticsExportDestination,
    }).annotate({ identifier: "StorageClassAnalysisDataExport" }),
);

export type StorageClassAnalysisDataExport =
  typeof StorageClassAnalysisDataExport.Type;

export const GetBucketIntelligentTieringConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        IntelligentTieringConfiguration: Schema.optionalKey(
          IntelligentTieringConfiguration,
        ),
      }),
    ),
  );

export type GetBucketIntelligentTieringConfigurationOutput =
  typeof GetBucketIntelligentTieringConfigurationOutput.Type;

export const ListBucketIntelligentTieringConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        IsTruncated: Schema.optionalKey(Schema.Boolean),
        ContinuationToken: Schema.optionalKey(Schema.String),
        NextContinuationToken: Schema.optionalKey(Schema.String),
        IntelligentTieringConfigurationList: Schema.optionalKey(
          awsXmlList(Schema.Array(IntelligentTieringConfiguration)),
        ),
      }),
      {
        IntelligentTieringConfigurationList: "IntelligentTieringConfiguration",
      },
    ),
  );

export type ListBucketIntelligentTieringConfigurationsOutput =
  typeof ListBucketIntelligentTieringConfigurationsOutput.Type;

export const PutBucketIntelligentTieringConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      Id: Schema.String,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      IntelligentTieringConfiguration: IntelligentTieringConfiguration,
    }),
  );

export type PutBucketIntelligentTieringConfigurationRequest =
  typeof PutBucketIntelligentTieringConfigurationRequest.Type;

export const GetBucketLifecycleConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Rules: Schema.optionalKey(awsXmlList(Schema.Array(LifecycleRule))),
        TransitionDefaultMinimumObjectSize: Schema.optionalKey(
          TransitionDefaultMinimumObjectSize,
        ),
      }),
      {
        Rules: "Rule",
      },
    ),
  );

export type GetBucketLifecycleConfigurationOutput =
  typeof GetBucketLifecycleConfigurationOutput.Type;

export const BucketLifecycleConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Rules: awsXmlList(Schema.Array(LifecycleRule)),
      }).annotate({ identifier: "BucketLifecycleConfiguration" }),
      {
        Rules: "Rule",
      },
    ),
);

export type BucketLifecycleConfiguration =
  typeof BucketLifecycleConfiguration.Type;

export const GetBucketMetricsConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        MetricsConfiguration: Schema.optionalKey(MetricsConfiguration),
      }),
    ),
  );

export type GetBucketMetricsConfigurationOutput =
  typeof GetBucketMetricsConfigurationOutput.Type;

export const ListBucketMetricsConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        IsTruncated: Schema.optionalKey(Schema.Boolean),
        ContinuationToken: Schema.optionalKey(Schema.String),
        NextContinuationToken: Schema.optionalKey(Schema.String),
        MetricsConfigurationList: Schema.optionalKey(
          awsXmlList(Schema.Array(MetricsConfiguration)),
        ),
      }),
      {
        MetricsConfigurationList: "MetricsConfiguration",
      },
    ),
  );

export type ListBucketMetricsConfigurationsOutput =
  typeof ListBucketMetricsConfigurationsOutput.Type;

export const PutBucketMetricsConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      Id: Schema.String,
      MetricsConfiguration: MetricsConfiguration,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type PutBucketMetricsConfigurationRequest =
  typeof PutBucketMetricsConfigurationRequest.Type;

export const PutBucketWebsiteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    WebsiteConfiguration: WebsiteConfiguration,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutBucketWebsiteRequest = typeof PutBucketWebsiteRequest.Type;

export const GetObjectLockConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ObjectLockConfiguration: Schema.optionalKey(ObjectLockConfiguration),
      }),
    ),
  );

export type GetObjectLockConfigurationOutput =
  typeof GetObjectLockConfigurationOutput.Type;

export const PutObjectLockConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ObjectLockConfiguration: Schema.optionalKey(ObjectLockConfiguration),
      RequestPayer: Schema.optionalKey(RequestPayer),
      Token: Schema.optionalKey(Schema.String),
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type PutObjectLockConfigurationRequest =
  typeof PutObjectLockConfigurationRequest.Type;

export const PutBucketAclRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ACL: Schema.optionalKey(BucketCannedACL),
    AccessControlPolicy: Schema.optionalKey(AccessControlPolicy),
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    GrantFullControl: Schema.optionalKey(Schema.String),
    GrantRead: Schema.optionalKey(Schema.String),
    GrantReadACP: Schema.optionalKey(Schema.String),
    GrantWrite: Schema.optionalKey(Schema.String),
    GrantWriteACP: Schema.optionalKey(Schema.String),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutBucketAclRequest = typeof PutBucketAclRequest.Type;

export const PutObjectAclRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ACL: Schema.optionalKey(ObjectCannedACL),
    AccessControlPolicy: Schema.optionalKey(AccessControlPolicy),
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    GrantFullControl: Schema.optionalKey(Schema.String),
    GrantRead: Schema.optionalKey(Schema.String),
    GrantReadACP: Schema.optionalKey(Schema.String),
    GrantWrite: Schema.optionalKey(Schema.String),
    GrantWriteACP: Schema.optionalKey(Schema.String),
    Key: Schema.String.check(Schema.isMinLength(1)),
    RequestPayer: Schema.optionalKey(RequestPayer),
    VersionId: Schema.optionalKey(Schema.String),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutObjectAclRequest = typeof PutObjectAclRequest.Type;

export const OutputLocation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      S3: Schema.optionalKey(S3Location),
    }).annotate({ identifier: "OutputLocation" }),
  ),
);

export type OutputLocation = typeof OutputLocation.Type;

export const CreateBucketMetadataConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      MetadataConfiguration: MetadataConfiguration,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type CreateBucketMetadataConfigurationRequest =
  typeof CreateBucketMetadataConfigurationRequest.Type;

export const GetBucketMetadataConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      MetadataConfigurationResult: MetadataConfigurationResult,
    }).annotate({ identifier: "GetBucketMetadataConfigurationResult" }),
  );

export type GetBucketMetadataConfigurationResult =
  typeof GetBucketMetadataConfigurationResult.Type;

export const GetBucketEncryptionOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ServerSideEncryptionConfiguration: Schema.optionalKey(
        ServerSideEncryptionConfiguration,
      ),
    }),
  ),
);

export type GetBucketEncryptionOutput = typeof GetBucketEncryptionOutput.Type;

export const PutBucketEncryptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ServerSideEncryptionConfiguration: ServerSideEncryptionConfiguration,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutBucketEncryptionRequest = typeof PutBucketEncryptionRequest.Type;

export const GetBucketLoggingOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LoggingEnabled: Schema.optionalKey(LoggingEnabled),
    }),
  ),
);

export type GetBucketLoggingOutput = typeof GetBucketLoggingOutput.Type;

export const BucketLoggingStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LoggingEnabled: Schema.optionalKey(LoggingEnabled),
    }).annotate({ identifier: "BucketLoggingStatus" }),
  ),
);

export type BucketLoggingStatus = typeof BucketLoggingStatus.Type;

export const InventoryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Destination: InventoryDestination,
    IsEnabled: Schema.Boolean,
    Filter: Schema.optionalKey(InventoryFilter),
    Id: Schema.String,
    IncludedObjectVersions: InventoryIncludedObjectVersions,
    OptionalFields: Schema.optionalKey(
      awsXmlList(Schema.Array(InventoryOptionalField), "Field"),
    ),
    Schedule: InventorySchedule,
  }).annotate({ identifier: "InventoryConfiguration" }),
);

export type InventoryConfiguration = typeof InventoryConfiguration.Type;

export const TopicConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String),
      TopicArn: Schema.String,
      Events: awsXmlList(Schema.Array(Event)),
      Filter: Schema.optionalKey(NotificationConfigurationFilter),
    }).annotate({ identifier: "TopicConfiguration" }),
    {
      TopicArn: "Topic",
      Events: "Event",
    },
  ),
);

export type TopicConfiguration = typeof TopicConfiguration.Type;

export const QueueConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Id: Schema.optionalKey(Schema.String),
      QueueArn: Schema.String,
      Events: awsXmlList(Schema.Array(Event)),
      Filter: Schema.optionalKey(NotificationConfigurationFilter),
    }).annotate({ identifier: "QueueConfiguration" }),
    {
      QueueArn: "Queue",
      Events: "Event",
    },
  ),
);

export type QueueConfiguration = typeof QueueConfiguration.Type;

export const LambdaFunctionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.optionalKey(Schema.String),
        LambdaFunctionArn: Schema.String,
        Events: awsXmlList(Schema.Array(Event)),
        Filter: Schema.optionalKey(NotificationConfigurationFilter),
      }).annotate({ identifier: "LambdaFunctionConfiguration" }),
      {
        LambdaFunctionArn: "CloudFunction",
        Events: "Event",
      },
    ),
);

export type LambdaFunctionConfiguration =
  typeof LambdaFunctionConfiguration.Type;

export const ReplicationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Role: Schema.String,
      Rules: awsXmlList(Schema.Array(ReplicationRule)),
    }).annotate({ identifier: "ReplicationConfiguration" }),
    {
      Rules: "Rule",
    },
  ),
);

export type ReplicationConfiguration = typeof ReplicationConfiguration.Type;

export const StorageClassAnalysis = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DataExport: Schema.optionalKey(StorageClassAnalysisDataExport),
    }).annotate({ identifier: "StorageClassAnalysis" }),
  ),
);

export type StorageClassAnalysis = typeof StorageClassAnalysis.Type;

export const PutBucketLifecycleConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      LifecycleConfiguration: Schema.optionalKey(BucketLifecycleConfiguration),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      TransitionDefaultMinimumObjectSize: Schema.optionalKey(
        TransitionDefaultMinimumObjectSize,
      ),
    }),
  );

export type PutBucketLifecycleConfigurationRequest =
  typeof PutBucketLifecycleConfigurationRequest.Type;

export const RestoreRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Days: Schema.optionalKey(Schema.Number.check(Schema.isFinite())),
      GlacierJobParameters: Schema.optionalKey(GlacierJobParameters),
      Type: Schema.optionalKey(RestoreRequestType),
      Tier: Schema.optionalKey(Tier),
      Description: Schema.optionalKey(Schema.String),
      SelectParameters: Schema.optionalKey(SelectParameters),
      OutputLocation: Schema.optionalKey(OutputLocation),
    }).annotate({ identifier: "RestoreRequest" }),
  ),
);

export type RestoreRequest = typeof RestoreRequest.Type;

export const GetBucketMetadataConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        GetBucketMetadataConfigurationResult: Schema.optionalKey(
          GetBucketMetadataConfigurationResult,
        ),
      }),
    ),
  );

export type GetBucketMetadataConfigurationOutput =
  typeof GetBucketMetadataConfigurationOutput.Type;

export const PutBucketLoggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    BucketLoggingStatus: BucketLoggingStatus,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type PutBucketLoggingRequest = typeof PutBucketLoggingRequest.Type;

export const GetBucketInventoryConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        InventoryConfiguration: Schema.optionalKey(InventoryConfiguration),
      }),
    ),
  );

export type GetBucketInventoryConfigurationOutput =
  typeof GetBucketInventoryConfigurationOutput.Type;

export const ListBucketInventoryConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ContinuationToken: Schema.optionalKey(Schema.String),
        InventoryConfigurationList: Schema.optionalKey(
          awsXmlList(Schema.Array(InventoryConfiguration)),
        ),
        IsTruncated: Schema.optionalKey(Schema.Boolean),
        NextContinuationToken: Schema.optionalKey(Schema.String),
      }),
      {
        InventoryConfigurationList: "InventoryConfiguration",
      },
    ),
  );

export type ListBucketInventoryConfigurationsOutput =
  typeof ListBucketInventoryConfigurationsOutput.Type;

export const PutBucketInventoryConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      Id: Schema.String,
      InventoryConfiguration: InventoryConfiguration,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type PutBucketInventoryConfigurationRequest =
  typeof PutBucketInventoryConfigurationRequest.Type;

export const NotificationConfiguration1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TopicConfigurations: Schema.optionalKey(
        awsXmlList(Schema.Array(TopicConfiguration)),
      ),
      QueueConfigurations: Schema.optionalKey(
        awsXmlList(Schema.Array(QueueConfiguration)),
      ),
      LambdaFunctionConfigurations: Schema.optionalKey(
        awsXmlList(Schema.Array(LambdaFunctionConfiguration)),
      ),
      EventBridgeConfiguration: Schema.optionalKey(EventBridgeConfiguration),
    }),
    {
      TopicConfigurations: "TopicConfiguration",
      QueueConfigurations: "QueueConfiguration",
      LambdaFunctionConfigurations: "CloudFunctionConfiguration",
    },
  ),
);

export type NotificationConfiguration1 = typeof NotificationConfiguration1.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TopicConfigurations: Schema.optionalKey(
        awsXmlList(Schema.Array(TopicConfiguration)),
      ),
      QueueConfigurations: Schema.optionalKey(
        awsXmlList(Schema.Array(QueueConfiguration)),
      ),
      LambdaFunctionConfigurations: Schema.optionalKey(
        awsXmlList(Schema.Array(LambdaFunctionConfiguration)),
      ),
      EventBridgeConfiguration: Schema.optionalKey(EventBridgeConfiguration),
    }).annotate({ identifier: "NotificationConfiguration" }),
    {
      TopicConfigurations: "TopicConfiguration",
      QueueConfigurations: "QueueConfiguration",
      LambdaFunctionConfigurations: "CloudFunctionConfiguration",
    },
  ),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const GetBucketReplicationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ReplicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
    }),
  ),
);

export type GetBucketReplicationOutput = typeof GetBucketReplicationOutput.Type;

export const PutBucketReplicationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Bucket: Schema.String,
      ContentMD5: Schema.optionalKey(Schema.String),
      ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
      ReplicationConfiguration: ReplicationConfiguration,
      Token: Schema.optionalKey(Schema.String),
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
);

export type PutBucketReplicationRequest =
  typeof PutBucketReplicationRequest.Type;

export const AnalyticsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String,
    Filter: Schema.optionalKey(AnalyticsFilter),
    StorageClassAnalysis: StorageClassAnalysis,
  }).annotate({ identifier: "AnalyticsConfiguration" }),
);

export type AnalyticsConfiguration = typeof AnalyticsConfiguration.Type;

export const RestoreObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(Schema.isMinLength(1)),
    VersionId: Schema.optionalKey(Schema.String),
    RestoreRequest: Schema.optionalKey(RestoreRequest),
    RequestPayer: Schema.optionalKey(RequestPayer),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  }),
);

export type RestoreObjectRequest = typeof RestoreObjectRequest.Type;

export const PutBucketNotificationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      NotificationConfiguration: NotificationConfiguration,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
      SkipDestinationValidation: Schema.optionalKey(Schema.Boolean),
    }),
  );

export type PutBucketNotificationConfigurationRequest =
  typeof PutBucketNotificationConfigurationRequest.Type;

export const GetBucketAnalyticsConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfiguration),
      }),
    ),
  );

export type GetBucketAnalyticsConfigurationOutput =
  typeof GetBucketAnalyticsConfigurationOutput.Type;

export const ListBucketAnalyticsConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        IsTruncated: Schema.optionalKey(Schema.Boolean),
        ContinuationToken: Schema.optionalKey(Schema.String),
        NextContinuationToken: Schema.optionalKey(Schema.String),
        AnalyticsConfigurationList: Schema.optionalKey(
          awsXmlList(Schema.Array(AnalyticsConfiguration)),
        ),
      }),
      {
        AnalyticsConfigurationList: "AnalyticsConfiguration",
      },
    ),
  );

export type ListBucketAnalyticsConfigurationsOutput =
  typeof ListBucketAnalyticsConfigurationsOutput.Type;

export const PutBucketAnalyticsConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Bucket: Schema.String,
      Id: Schema.String,
      AnalyticsConfiguration: AnalyticsConfiguration,
      ExpectedBucketOwner: Schema.optionalKey(Schema.String),
    }),
  );

export type PutBucketAnalyticsConfigurationRequest =
  typeof PutBucketAnalyticsConfigurationRequest.Type;
