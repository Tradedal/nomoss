// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlEmptyStructure,
  awsXmlList,
  awsXmlMap,
  awsXmlNamespace,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { AwsDownloadBody, AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/?.+\\/.+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[^:]+:(s3|s3express):", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

export const NoSuchUpload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type NoSuchUpload = typeof NoSuchUpload.Type;

export const ObjectNotInActiveTierError = NoSuchUpload;

export type ObjectNotInActiveTierError = typeof ObjectNotInActiveTierError.Type;

export const CreateBucketOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Location: optionalKey(Schema_String),
      BucketArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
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
  Struct({
    Bucket: Schema_String,
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type DeleteBucketRequest = typeof DeleteBucketRequest.Type;

export const DeleteBucketAnalyticsConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      Id: Schema_String,
      ExpectedBucketOwner: optionalKey(Schema_String),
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
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    VersionId: optionalKey(Schema_String),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type DeleteObjectTaggingRequest = typeof DeleteObjectTaggingRequest.Type;

export const DeleteObjectTaggingOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VersionId: optionalKey(Schema_String),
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

export const GetBucketDefaultStorageClassRequest = DeleteBucketRequest;

export type GetBucketDefaultStorageClassRequest =
  typeof GetBucketDefaultStorageClassRequest.Type;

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
    Struct({
      Policy: optionalKey(Schema_String),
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

export const NoSuchPart = NoSuchUpload;

export type NoSuchPart = typeof NoSuchPart.Type;

export const GetPublicAccessBlockRequest = DeleteBucketRequest;

export type GetPublicAccessBlockRequest =
  typeof GetPublicAccessBlockRequest.Type;

export const HeadBucketRequest = DeleteBucketRequest;

export type HeadBucketRequest = typeof HeadBucketRequest.Type;

export const NotFound = NoSuchUpload;

export type NotFound = typeof NotFound.Type;

export const ListBucketAnalyticsConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ContinuationToken: optionalKey(Schema_String),
      ExpectedBucketOwner: optionalKey(Schema_String),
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
    Struct({
      MaxBuckets: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      ContinuationToken: optionalKey(Schema_String),
      Prefix: optionalKey(Schema_String),
      BucketRegion: optionalKey(Schema_String),
    }),
  ),
);

export type ListBucketsRequest = typeof ListBucketsRequest.Type;

export const ListDirectoryBucketsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ContinuationToken: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
        MaxDirectoryBuckets: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1000).annotate({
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
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    RenameSource: Schema_String.check(schemaPattern),
    DestinationIfMatch: optionalKey(Schema_String),
    DestinationIfNoneMatch: optionalKey(Schema_String),
    DestinationIfModifiedSince: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    DestinationIfUnmodifiedSince: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    SourceIfMatch: optionalKey(Schema_String),
    SourceIfNoneMatch: optionalKey(Schema_String),
    SourceIfModifiedSince: optionalKey(Schema_String),
    SourceIfUnmodifiedSince: optionalKey(Schema_String),
    ClientToken: optionalKey(Schema_String),
  }),
);

export type RenameObjectRequest = typeof RenameObjectRequest.Type;

export const RenameObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(Schema_Record(Schema_String, Never)),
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
  Literal("requester").annotate({ identifier: "RequestPayer" }),
);

export type RequestPayer = typeof RequestPayer.Type;

export const RequestCharged = /* @__PURE__ */ initializeSchema(() =>
  Literal("requester").annotate({ identifier: "RequestCharged" }),
);

export type RequestCharged = typeof RequestCharged.Type;

export const ChecksumType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPOSITE"), Literal("FULL_OBJECT")]).annotate({
    identifier: "ChecksumType",
  }),
);

export type ChecksumType = typeof ChecksumType.Type;

export const ServerSideEncryption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AES256"),
    Literal("aws:fsx"),
    Literal("aws:backup"),
    Literal("aws:kms"),
    Literal("aws:kms:dsse"),
  ]).annotate({ identifier: "ServerSideEncryption" }),
);

export type ServerSideEncryption = typeof ServerSideEncryption.Type;

export const ObjectCannedACL = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("private"),
    Literal("public-read"),
    Literal("public-read-write"),
    Literal("authenticated-read"),
    Literal("aws-exec-read"),
    Literal("bucket-owner-read"),
    Literal("bucket-owner-full-control"),
  ]).annotate({ identifier: "ObjectCannedACL" }),
);

export type ObjectCannedACL = typeof ObjectCannedACL.Type;

export const ChecksumAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CRC32"),
    Literal("CRC32C"),
    Literal("SHA1"),
    Literal("SHA256"),
    Literal("CRC64NVME"),
    Literal("SHA512"),
    Literal("MD5"),
    Literal("XXHASH64"),
    Literal("XXHASH3"),
    Literal("XXHASH128"),
  ]).annotate({ identifier: "ChecksumAlgorithm" }),
);

export type ChecksumAlgorithm = typeof ChecksumAlgorithm.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Metadata",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metadata = typeof Metadata.Type;

export const MetadataDirective = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COPY"), Literal("REPLACE")]).annotate({
    identifier: "MetadataDirective",
  }),
);

export type MetadataDirective = typeof MetadataDirective.Type;

export const TaggingDirective = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COPY"), Literal("REPLACE")]).annotate({
    identifier: "TaggingDirective",
  }),
);

export type TaggingDirective = typeof TaggingDirective.Type;

export const AnnotationDirective = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COPY"), Literal("EXCLUDE")]).annotate({
    identifier: "AnnotationDirective",
  }),
);

export type AnnotationDirective = typeof AnnotationDirective.Type;

export const StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STANDARD"),
    Literal("REDUCED_REDUNDANCY"),
    Literal("STANDARD_IA"),
    Literal("ONEZONE_IA"),
    Literal("INTELLIGENT_TIERING"),
    Literal("GLACIER"),
    Literal("DEEP_ARCHIVE"),
    Literal("OUTPOSTS"),
    Literal("GLACIER_IR"),
    Literal("SNOW"),
    Literal("EXPRESS_ONEZONE"),
    Literal("FSX_OPENZFS"),
    Literal("FSX_ONTAP"),
    Literal("AWS_BACKUP_WARM"),
    Literal("AWS_BACKUP_LOW_COST_WARM"),
  ]).annotate({ identifier: "StorageClass" }),
);

export type StorageClass = typeof StorageClass.Type;

export const ObjectLockMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("GOVERNANCE"), Literal("COMPLIANCE")]).annotate({
    identifier: "ObjectLockMode",
  }),
);

export type ObjectLockMode = typeof ObjectLockMode.Type;

export const ObjectLockLegalHoldStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ON"), Literal("OFF")]).annotate({
    identifier: "ObjectLockLegalHoldStatus",
  }),
);

export type ObjectLockLegalHoldStatus = typeof ObjectLockLegalHoldStatus.Type;

export const ObjectLockEventHold = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ON"), Literal("OFF")]).annotate({
    identifier: "ObjectLockEventHold",
  }),
);

export type ObjectLockEventHold = typeof ObjectLockEventHold.Type;

export const BucketCannedACL = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("private"),
    Literal("public-read"),
    Literal("public-read-write"),
    Literal("authenticated-read"),
  ]).annotate({ identifier: "BucketCannedACL" }),
);

export type BucketCannedACL = typeof BucketCannedACL.Type;

export const ObjectOwnership = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BucketOwnerPreferred"),
    Literal("ObjectWriter"),
    Literal("BucketOwnerEnforced"),
  ]).annotate({ identifier: "ObjectOwnership" }),
);

export type ObjectOwnership = typeof ObjectOwnership.Type;

export const BucketNamespace = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("account-regional"), Literal("global")]).annotate({
    identifier: "BucketNamespace",
  }),
);

export type BucketNamespace = typeof BucketNamespace.Type;

export const SessionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ReadOnly"), Literal("ReadWrite")]).annotate({
    identifier: "SessionMode",
  }),
);

export type SessionMode = typeof SessionMode.Type;

export const SessionCredentials = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessKeyId: Schema_String,
    SecretAccessKey: Schema_String.annotate({ format: "password" }),
    SessionToken: Schema_String.annotate({ format: "password" }),
    Expiration: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SessionCredentials" }),
);

export type SessionCredentials = typeof SessionCredentials.Type;

export const DeletedObject = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(Schema_String.check(isMinLength(1))),
      VersionId: optionalKey(Schema_String),
      DeleteMarker: optionalKey(Schema_Boolean),
      DeleteMarkerVersionId: optionalKey(Schema_String),
    }).annotate({ identifier: "DeletedObject" }),
  ),
);

export type DeletedObject = typeof DeletedObject.Type;

export const ErrorShape = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(Schema_String.check(isMinLength(1))),
      VersionId: optionalKey(Schema_String),
      Code: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "ErrorShape" }),
  ),
);

export type ErrorShape = typeof ErrorShape.Type;

export const BucketAccelerateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Suspended")]).annotate({
    identifier: "BucketAccelerateStatus",
  }),
);

export type BucketAccelerateStatus = typeof BucketAccelerateStatus.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DisplayName: optionalKey(Schema_String),
      ID: optionalKey(Schema_String),
    }).annotate({ identifier: "Owner" }),
  ),
);

export type Owner = typeof Owner.Type;

export const CORSRule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ID: optionalKey(Schema_String),
      AllowedHeaders: optionalKey(awsXmlList(Schema_Array(Schema_String))),
      AllowedMethods: awsXmlList(Schema_Array(Schema_String)),
      AllowedOrigins: awsXmlList(Schema_Array(Schema_String)),
      ExposeHeaders: optionalKey(awsXmlList(Schema_Array(Schema_String))),
      MaxAgeSeconds: optionalKey(Schema_Number.check(Schema_isFinite())),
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
    Union([
      Literal("varies_by_storage_class"),
      Literal("all_storage_classes_128K"),
    ]).annotate({ identifier: "TransitionDefaultMinimumObjectSize" }),
  );

export type TransitionDefaultMinimumObjectSize =
  typeof TransitionDefaultMinimumObjectSize.Type;

export const BucketLocationConstraint = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("af-south-1"),
    Literal("ap-east-1"),
    Literal("ap-east-2"),
    Literal("ap-northeast-1"),
    Literal("ap-northeast-2"),
    Literal("ap-northeast-3"),
    Literal("ap-south-1"),
    Literal("ap-south-2"),
    Literal("ap-southeast-1"),
    Literal("ap-southeast-2"),
    Literal("ap-southeast-3"),
    Literal("ap-southeast-4"),
    Literal("ap-southeast-5"),
    Literal("ap-southeast-6"),
    Literal("ap-southeast-7"),
    Literal("ca-central-1"),
    Literal("ca-west-1"),
    Literal("cn-north-1"),
    Literal("cn-northwest-1"),
    Literal("EU"),
    Literal("eu-central-1"),
    Literal("eu-central-2"),
    Literal("eu-north-1"),
    Literal("eu-south-1"),
    Literal("eu-south-2"),
    Literal("eu-west-1"),
    Literal("eu-west-2"),
    Literal("eu-west-3"),
    Literal("il-central-1"),
    Literal("me-central-1"),
    Literal("me-south-1"),
    Literal("mx-central-1"),
    Literal("sa-east-1"),
    Literal("us-east-2"),
    Literal("us-gov-east-1"),
    Literal("us-gov-west-1"),
    Literal("us-west-1"),
    Literal("us-west-2"),
  ]).annotate({ identifier: "BucketLocationConstraint" }),
);

export type BucketLocationConstraint = typeof BucketLocationConstraint.Type;

export const EventBridgeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({
      identifier: "EventBridgeConfiguration",
    }),
  ),
);

export type EventBridgeConfiguration = typeof EventBridgeConfiguration.Type;

export const PolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IsPublic: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "PolicyStatus" }),
  ),
);

export type PolicyStatus = typeof PolicyStatus.Type;

export const Payer = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Requester"), Literal("BucketOwner")]).annotate({
    identifier: "Payer",
  }),
);

export type Payer = typeof Payer.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1)),
    Value: Schema_String,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BucketVersioningStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Suspended")]).annotate({
    identifier: "BucketVersioningStatus",
  }),
);

export type BucketVersioningStatus = typeof BucketVersioningStatus.Type;

export const MFADeleteStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "MFADeleteStatus",
  }),
);

export type MFADeleteStatus = typeof MFADeleteStatus.Type;

export const IndexDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Suffix: Schema_String,
  }).annotate({ identifier: "IndexDocument" }),
);

export type IndexDocument = typeof IndexDocument.Type;

export const ErrorDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1)),
  }).annotate({ identifier: "ErrorDocument" }),
);

export type ErrorDocument = typeof ErrorDocument.Type;

export const ChecksumMode = /* @__PURE__ */ initializeSchema(() =>
  Literal("ENABLED").annotate({ identifier: "ChecksumMode" }),
);

export type ChecksumMode = typeof ChecksumMode.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETE"),
    Literal("PENDING"),
    Literal("FAILED"),
    Literal("REPLICA"),
    Literal("COMPLETED"),
  ]).annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const IntelligentTieringAccessTier = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ARCHIVE_ACCESS"), Literal("DEEP_ARCHIVE_ACCESS")]).annotate(
      { identifier: "IntelligentTieringAccessTier" },
    ),
);

export type IntelligentTieringAccessTier =
  typeof IntelligentTieringAccessTier.Type;

export const ObjectAttributes = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ETag"),
    Literal("Checksum"),
    Literal("ObjectParts"),
    Literal("StorageClass"),
    Literal("ObjectSize"),
  ]).annotate({ identifier: "ObjectAttributes" }),
);

export type ObjectAttributes = typeof ObjectAttributes.Type;

export const MultipartUploadStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IN_PROGRESS"), Literal("COMPLETED")]).annotate({
    identifier: "MultipartUploadStatus",
  }),
);

export type MultipartUploadStatus = typeof MultipartUploadStatus.Type;

export const PublicAccessBlockConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        BlockPublicAcls: optionalKey(Schema_Boolean),
        IgnorePublicAcls: optionalKey(Schema_Boolean),
        BlockPublicPolicy: optionalKey(Schema_Boolean),
        RestrictPublicBuckets: optionalKey(Schema_Boolean),
      }).annotate({ identifier: "PublicAccessBlockConfiguration" }),
    ),
);

export type PublicAccessBlockConfiguration =
  typeof PublicAccessBlockConfiguration.Type;

export const LocationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AvailabilityZone"), Literal("LocalZone")]).annotate({
    identifier: "LocationType",
  }),
);

export type LocationType = typeof LocationType.Type;

export const ArchiveStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ARCHIVE_ACCESS"), Literal("DEEP_ARCHIVE_ACCESS")]).annotate({
    identifier: "ArchiveStatus",
  }),
);

export type ArchiveStatus = typeof ArchiveStatus.Type;

export const Bucket = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      CreationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      BucketRegion: optionalKey(Schema_String),
      BucketArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    }).annotate({ identifier: "Bucket" }),
  ),
);

export type Bucket = typeof Bucket.Type;

export const EncodingType = /* @__PURE__ */ initializeSchema(() =>
  Literal("url").annotate({ identifier: "EncodingType" }),
);

export type EncodingType = typeof EncodingType.Type;

export const CommonPrefix = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
    }).annotate({ identifier: "CommonPrefix" }),
  ),
);

export type CommonPrefix = typeof CommonPrefix.Type;

export const OptionalObjectAttributes = /* @__PURE__ */ initializeSchema(() =>
  Literal("RestoreStatus").annotate({ identifier: "OptionalObjectAttributes" }),
);

export type OptionalObjectAttributes = typeof OptionalObjectAttributes.Type;

export const Part = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PartNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ETag: optionalKey(Schema_String),
      Size: optionalKey(Schema_Number.check(Schema_isFinite())),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
    }).annotate({ identifier: "Part" }),
  ),
);

export type Part = typeof Part.Type;

export const Initiator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ID: optionalKey(Schema_String),
      DisplayName: optionalKey(Schema_String),
    }).annotate({ identifier: "Initiator" }),
  ),
);

export type Initiator = typeof Initiator.Type;

export const ExpressionType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SQL").annotate({ identifier: "ExpressionType" }),
);

export type ExpressionType = typeof ExpressionType.Type;

export const RequestProgress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Enabled: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "RequestProgress" }),
  ),
);

export type RequestProgress = typeof RequestProgress.Type;

export const ScanRange = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Start: optionalKey(Schema_Number.check(Schema_isFinite())),
      End: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ScanRange" }),
  ),
);

export type ScanRange = typeof ScanRange.Type;

export const CopyPartResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ETag: optionalKey(Schema_String),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
    }).annotate({ identifier: "CopyPartResult" }),
  ),
);

export type CopyPartResult = typeof CopyPartResult.Type;

export const ContinuationEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({
      identifier: "ContinuationEvent",
    }),
  ),
);

export type ContinuationEvent = typeof ContinuationEvent.Type;

export const EndEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({ identifier: "EndEvent" }),
  ),
);

export type EndEvent = typeof EndEvent.Type;

export const RecordsEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Payload: optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
    }).annotate({ identifier: "RecordsEvent" }),
  ),
);

export type RecordsEvent = typeof RecordsEvent.Type;

export const CompletedPart = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ETag: optionalKey(Schema_String),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      PartNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "CompletedPart" }),
  ),
);

export type CompletedPart = typeof CompletedPart.Type;

export const S3TablesDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableBucketArn: Schema_String,
    TableName: Schema_String,
  }).annotate({ identifier: "S3TablesDestination" }),
);

export type S3TablesDestination = typeof S3TablesDestination.Type;

export const ObjectIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1)),
    VersionId: optionalKey(Schema_String),
    ETag: optionalKey(Schema_String),
    LastModifiedTime: optionalKey(Schema_String),
    Size: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "ObjectIdentifier" }),
);

export type ObjectIdentifier = typeof ObjectIdentifier.Type;

export const BucketAbacStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "BucketAbacStatus",
  }),
);

export type BucketAbacStatus = typeof BucketAbacStatus.Type;

export const Permission = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FULL_CONTROL"),
    Literal("WRITE"),
    Literal("WRITE_ACP"),
    Literal("READ"),
    Literal("READ_ACP"),
  ]).annotate({ identifier: "Permission" }),
);

export type Permission = typeof Permission.Type;

export const BucketDefaultStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("INTELLIGENT_TIERING")]).annotate({
    identifier: "BucketDefaultStorageClass",
  }),
);

export type BucketDefaultStorageClass = typeof BucketDefaultStorageClass.Type;

export const IntelligentTieringStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "IntelligentTieringStatus",
  }),
);

export type IntelligentTieringStatus = typeof IntelligentTieringStatus.Type;

export const InventoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Prefix: Schema_String,
  }).annotate({ identifier: "InventoryFilter" }),
);

export type InventoryFilter = typeof InventoryFilter.Type;

export const InventoryIncludedObjectVersions = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("All"), Literal("Current")]).annotate({
      identifier: "InventoryIncludedObjectVersions",
    }),
);

export type InventoryIncludedObjectVersions =
  typeof InventoryIncludedObjectVersions.Type;

export const InventoryOptionalField = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Size"),
    Literal("LastModifiedDate"),
    Literal("StorageClass"),
    Literal("ETag"),
    Literal("IsMultipartUploaded"),
    Literal("ReplicationStatus"),
    Literal("EncryptionStatus"),
    Literal("ObjectLockRetainUntilDate"),
    Literal("ObjectLockMode"),
    Literal("ObjectLockLegalHoldStatus"),
    Literal("ObjectLockEventHoldStatus"),
    Literal("ObjectLockEventHoldDuration"),
    Literal("IntelligentTieringAccessTier"),
    Literal("BucketKeyStatus"),
    Literal("ChecksumAlgorithm"),
    Literal("ObjectAccessControlList"),
    Literal("ObjectOwner"),
    Literal("LifecycleExpirationDate"),
    Literal("IntelligentTieringReferenceDate"),
  ]).annotate({ identifier: "InventoryOptionalField" }),
);

export type InventoryOptionalField = typeof InventoryOptionalField.Type;

export const LifecycleExpiration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Date: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Days: optionalKey(Schema_Number.check(Schema_isFinite())),
      ExpiredObjectDeleteMarker: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "LifecycleExpiration" }),
  ),
);

export type LifecycleExpiration = typeof LifecycleExpiration.Type;

export const ExpirationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "ExpirationStatus",
  }),
);

export type ExpirationStatus = typeof ExpirationStatus.Type;

export const NoncurrentVersionExpiration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        NoncurrentDays: optionalKey(Schema_Number.check(Schema_isFinite())),
        NewerNoncurrentVersions: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "NoncurrentVersionExpiration" }),
    ),
);

export type NoncurrentVersionExpiration =
  typeof NoncurrentVersionExpiration.Type;

export const AbortIncompleteMultipartUpload = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DaysAfterInitiation: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "AbortIncompleteMultipartUpload" }),
    ),
);

export type AbortIncompleteMultipartUpload =
  typeof AbortIncompleteMultipartUpload.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ErrorCode: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "ErrorDetails" }),
  ),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("s3:ReducedRedundancyLostObject"),
    Literal("s3:ObjectCreated:*"),
    Literal("s3:ObjectCreated:Put"),
    Literal("s3:ObjectCreated:Post"),
    Literal("s3:ObjectCreated:Copy"),
    Literal("s3:ObjectCreated:CompleteMultipartUpload"),
    Literal("s3:ObjectRemoved:*"),
    Literal("s3:ObjectRemoved:Delete"),
    Literal("s3:ObjectRemoved:DeleteMarkerCreated"),
    Literal("s3:ObjectRestore:*"),
    Literal("s3:ObjectRestore:Post"),
    Literal("s3:ObjectRestore:Completed"),
    Literal("s3:Replication:*"),
    Literal("s3:Replication:OperationFailedReplication"),
    Literal("s3:Replication:OperationNotTracked"),
    Literal("s3:Replication:OperationMissedThreshold"),
    Literal("s3:Replication:OperationReplicatedAfterThreshold"),
    Literal("s3:ObjectRestore:Delete"),
    Literal("s3:LifecycleTransition"),
    Literal("s3:IntelligentTiering"),
    Literal("s3:ObjectAcl:Put"),
    Literal("s3:LifecycleExpiration:*"),
    Literal("s3:LifecycleExpiration:Delete"),
    Literal("s3:LifecycleExpiration:DeleteMarkerCreated"),
    Literal("s3:ObjectTagging:*"),
    Literal("s3:ObjectTagging:Put"),
    Literal("s3:ObjectTagging:Delete"),
    Literal("s3:ObjectAnnotation:*"),
    Literal("s3:ObjectAnnotation:Put"),
    Literal("s3:ObjectAnnotation:Delete"),
    Literal("s3:ObjectRetention:Put"),
    Literal("s3:MultipartUpload:*"),
    Literal("s3:MultipartUpload:PartUploaded"),
    Literal("s3:MultipartUpload:PartCopied"),
    Literal("s3:MultipartUpload:Aborted"),
  ]).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("http"), Literal("https")]).annotate({
    identifier: "Protocol",
  }),
);

export type Protocol = typeof Protocol.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HttpErrorCodeReturnedEquals: optionalKey(Schema_String),
      KeyPrefixEquals: optionalKey(Schema_String),
    }).annotate({ identifier: "Condition" }),
  ),
);

export type Condition = typeof Condition.Type;

export const ObjectPart = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PartNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
      Size: optionalKey(Schema_Number.check(Schema_isFinite())),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
    }).annotate({ identifier: "ObjectPart" }),
  ),
);

export type ObjectPart = typeof ObjectPart.Type;

export const ObjectLockEnabled = /* @__PURE__ */ initializeSchema(() =>
  Literal("Enabled").annotate({ identifier: "ObjectLockEnabled" }),
);

export type ObjectLockEnabled = typeof ObjectLockEnabled.Type;

export const ObjectLockRetentionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("GOVERNANCE"), Literal("COMPLIANCE")]).annotate({
    identifier: "ObjectLockRetentionMode",
  }),
);

export type ObjectLockRetentionMode = typeof ObjectLockRetentionMode.Type;

export const EventHoldDuration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Days: optionalKey(Schema_Number.check(Schema_isFinite())),
      Years: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "EventHoldDuration" }),
  ),
);

export type EventHoldDuration = typeof EventHoldDuration.Type;

export const ObjectVersionStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Literal("STANDARD").annotate({ identifier: "ObjectVersionStorageClass" }),
);

export type ObjectVersionStorageClass = typeof ObjectVersionStorageClass.Type;

export const RestoreStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IsRestoreInProgress: optionalKey(Schema_Boolean),
      RestoreExpiryDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "RestoreStatus" }),
  ),
);

export type RestoreStatus = typeof RestoreStatus.Type;

export const ObjectStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STANDARD"),
    Literal("REDUCED_REDUNDANCY"),
    Literal("GLACIER"),
    Literal("STANDARD_IA"),
    Literal("ONEZONE_IA"),
    Literal("INTELLIGENT_TIERING"),
    Literal("DEEP_ARCHIVE"),
    Literal("OUTPOSTS"),
    Literal("GLACIER_IR"),
    Literal("SNOW"),
    Literal("EXPRESS_ONEZONE"),
    Literal("FSX_OPENZFS"),
    Literal("FSX_ONTAP"),
    Literal("AWS_BACKUP_WARM"),
    Literal("AWS_BACKUP_LOW_COST_WARM"),
  ]).annotate({ identifier: "ObjectStorageClass" }),
);

export type ObjectStorageClass = typeof ObjectStorageClass.Type;

export const MFADelete = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "MFADelete",
  }),
);

export type MFADelete = typeof MFADelete.Type;

export const RestoreRequestType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SELECT").annotate({ identifier: "RestoreRequestType" }),
);

export type RestoreRequestType = typeof RestoreRequestType.Type;

export const Tier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Standard"), Literal("Bulk"), Literal("Expedited")]).annotate({
    identifier: "Tier",
  }),
);

export type Tier = typeof Tier.Type;

export const CompressionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("GZIP"), Literal("BZIP2")]).annotate({
    identifier: "CompressionType",
  }),
);

export type CompressionType = typeof CompressionType.Type;

export const ParquetInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({
      identifier: "ParquetInput",
    }),
  ),
);

export type ParquetInput = typeof ParquetInput.Type;

export const JSONOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RecordDelimiter: optionalKey(Schema_String),
    }).annotate({ identifier: "JSONOutput" }),
  ),
);

export type JSONOutput = typeof JSONOutput.Type;

export const AnnotationConfigurationState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "AnnotationConfigurationState",
    }),
);

export type AnnotationConfigurationState =
  typeof AnnotationConfigurationState.Type;

export const InventoryConfigurationState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "InventoryConfigurationState",
    }),
);

export type InventoryConfigurationState =
  typeof InventoryConfigurationState.Type;

export const SSEKMSEncryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KMSKeyArn: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    BucketKeyEnabled: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SSEKMSEncryption" }),
);

export type SSEKMSEncryption = typeof SSEKMSEncryption.Type;

export const Progress = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      BytesScanned: optionalKey(Schema_Number.check(Schema_isFinite())),
      BytesProcessed: optionalKey(Schema_Number.check(Schema_isFinite())),
      BytesReturned: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Progress" }),
  ),
);

export type Progress = typeof Progress.Type;

export const Stats = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      BytesScanned: optionalKey(Schema_Number.check(Schema_isFinite())),
      BytesProcessed: optionalKey(Schema_Number.check(Schema_isFinite())),
      BytesReturned: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "Stats" }),
  ),
);

export type Stats = typeof Stats.Type;

export const DataRedundancy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SingleAvailabilityZone"),
    Literal("SingleLocalZone"),
  ]).annotate({ identifier: "DataRedundancy" }),
);

export type DataRedundancy = typeof DataRedundancy.Type;

export const BucketType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Directory").annotate({ identifier: "BucketType" }),
);

export type BucketType = typeof BucketType.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CanonicalUser"),
    Literal("AmazonCustomerByEmail"),
    Literal("Group"),
  ]).annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const InventoryFrequency = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Daily"), Literal("Weekly")]).annotate({
    identifier: "InventoryFrequency",
  }),
);

export type InventoryFrequency = typeof InventoryFrequency.Type;

export const TransitionStorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GLACIER"),
    Literal("STANDARD_IA"),
    Literal("ONEZONE_IA"),
    Literal("INTELLIGENT_TIERING"),
    Literal("DEEP_ARCHIVE"),
    Literal("GLACIER_IR"),
  ]).annotate({ identifier: "TransitionStorageClass" }),
);

export type TransitionStorageClass = typeof TransitionStorageClass.Type;

export const BucketLogsPermission = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FULL_CONTROL"), Literal("READ"), Literal("WRITE")]).annotate({
    identifier: "BucketLogsPermission",
  }),
);

export type BucketLogsPermission = typeof BucketLogsPermission.Type;

export const SimplePrefix = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({
      identifier: "SimplePrefix",
    }),
  ),
);

export type SimplePrefix = typeof SimplePrefix.Type;

export const S3TablesDestinationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableBucketArn: Schema_String,
    TableName: Schema_String,
    TableArn: Schema_String,
    TableNamespace: Schema_String,
  }).annotate({ identifier: "S3TablesDestinationResult" }),
);

export type S3TablesDestinationResult = typeof S3TablesDestinationResult.Type;

export const ReplicationRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "ReplicationRuleStatus",
  }),
);

export type ReplicationRuleStatus = typeof ReplicationRuleStatus.Type;

export const FileHeaderInfo = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USE"), Literal("IGNORE"), Literal("NONE")]).annotate({
    identifier: "FileHeaderInfo",
  }),
);

export type FileHeaderInfo = typeof FileHeaderInfo.Type;

export const JSONType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DOCUMENT"), Literal("LINES")]).annotate({
    identifier: "JSONType",
  }),
);

export type JSONType = typeof JSONType.Type;

export const QuoteFields = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALWAYS"), Literal("ASNEEDED")]).annotate({
    identifier: "QuoteFields",
  }),
);

export type QuoteFields = typeof QuoteFields.Type;

export const TableSseAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("aws:kms"), Literal("AES256")]).annotate({
    identifier: "TableSseAlgorithm",
  }),
);

export type TableSseAlgorithm = typeof TableSseAlgorithm.Type;

export const ExpirationState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ExpirationState",
  }),
);

export type ExpirationState = typeof ExpirationState.Type;

export const StorageClassAnalysisSchemaVersion =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("V_1").annotate({
      identifier: "StorageClassAnalysisSchemaVersion",
    }),
  );

export type StorageClassAnalysisSchemaVersion =
  typeof StorageClassAnalysisSchemaVersion.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("SSE-C")]).annotate({
    identifier: "EncryptionType",
  }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const InventoryFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CSV"), Literal("ORC"), Literal("Parquet")]).annotate({
    identifier: "InventoryFormat",
  }),
);

export type InventoryFormat = typeof InventoryFormat.Type;

export const PartitionDateSource = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EventTime"), Literal("DeliveryTime")]).annotate({
    identifier: "PartitionDateSource",
  }),
);

export type PartitionDateSource = typeof PartitionDateSource.Type;

export const S3TablesBucketType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("aws"), Literal("customer")]).annotate({
    identifier: "S3TablesBucketType",
  }),
);

export type S3TablesBucketType = typeof S3TablesBucketType.Type;

export const ExistingObjectReplicationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Enabled"), Literal("Disabled")]).annotate({
      identifier: "ExistingObjectReplicationStatus",
    }),
);

export type ExistingObjectReplicationStatus =
  typeof ExistingObjectReplicationStatus.Type;

export const DeleteMarkerReplicationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Enabled"), Literal("Disabled")]).annotate({
      identifier: "DeleteMarkerReplicationStatus",
    }),
);

export type DeleteMarkerReplicationStatus =
  typeof DeleteMarkerReplicationStatus.Type;

export const MetadataEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "MetadataEntry" }),
  ),
);

export type MetadataEntry = typeof MetadataEntry.Type;

export const SSES3 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlEmptyStructure(
    Schema_Record(Schema_String, Never).annotate({ identifier: "SSES3" }),
  ),
);

export type SSES3 = typeof SSES3.Type;

export const SSEKMS = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyId: Schema_String.annotate({ format: "password" }),
  }).annotate({ identifier: "SSEKMS" }),
);

export type SSEKMS = typeof SSEKMS.Type;

export const FilterRuleName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("prefix"), Literal("suffix")]).annotate({
    identifier: "FilterRuleName",
  }),
);

export type FilterRuleName = typeof FilterRuleName.Type;

export const SseKmsEncryptedObjectsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Enabled"), Literal("Disabled")]).annotate({
      identifier: "SseKmsEncryptedObjectsStatus",
    }),
);

export type SseKmsEncryptedObjectsStatus =
  typeof SseKmsEncryptedObjectsStatus.Type;

export const ReplicaModificationsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "ReplicaModificationsStatus",
  }),
);

export type ReplicaModificationsStatus = typeof ReplicaModificationsStatus.Type;

export const OwnerOverride = /* @__PURE__ */ initializeSchema(() =>
  Literal("Destination").annotate({ identifier: "OwnerOverride" }),
);

export type OwnerOverride = typeof OwnerOverride.Type;

export const ReplicationTimeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "ReplicationTimeStatus",
  }),
);

export type ReplicationTimeStatus = typeof ReplicationTimeStatus.Type;

export const ReplicationTimeValue = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Minutes: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "ReplicationTimeValue" }),
  ),
);

export type ReplicationTimeValue = typeof ReplicationTimeValue.Type;

export const MetricsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "MetricsStatus",
  }),
);

export type MetricsStatus = typeof MetricsStatus.Type;

export const AnalyticsS3ExportFileFormat = /* @__PURE__ */ initializeSchema(
  () => Literal("CSV").annotate({ identifier: "AnalyticsS3ExportFileFormat" }),
);

export type AnalyticsS3ExportFileFormat =
  typeof AnalyticsS3ExportFileFormat.Type;

export const UseSourceMultiRegionKeyStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Enabled"), Literal("Disabled")]).annotate({
      identifier: "UseSourceMultiRegionKeyStatus",
    }),
);

export type UseSourceMultiRegionKeyStatus =
  typeof UseSourceMultiRegionKeyStatus.Type;

export const AbortMultipartUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String,
      Key: Schema_String.check(isMinLength(1)),
      UploadId: Schema_String,
      RequestPayer: optionalKey(RequestPayer),
      ExpectedBucketOwner: optionalKey(Schema_String),
      IfMatchInitiatedTime: optionalKey(Schema_String),
    }),
);

export type AbortMultipartUploadRequest =
  typeof AbortMultipartUploadRequest.Type;

export const DeleteObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    MFA: optionalKey(Schema_String),
    VersionId: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    BypassGovernanceRetention: optionalKey(Schema_Boolean),
    ExpectedBucketOwner: optionalKey(Schema_String),
    IfMatch: optionalKey(Schema_String),
    IfMatchLastModifiedTime: optionalKey(Schema_String),
    IfMatchSize: optionalKey(Schema_Number.check(Schema_isFinite())),
  }),
);

export type DeleteObjectRequest = typeof DeleteObjectRequest.Type;

export const DeleteObjectAnnotationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String,
      Key: Schema_String.check(isMinLength(1)),
      AnnotationName: Schema_String,
      VersionId: optionalKey(Schema_String),
      RequestPayer: optionalKey(RequestPayer),
      ExpectedBucketOwner: optionalKey(Schema_String),
      ObjectIfMatch: optionalKey(Schema_String),
    }),
);

export type DeleteObjectAnnotationRequest =
  typeof DeleteObjectAnnotationRequest.Type;

export const GetBucketAccelerateConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ExpectedBucketOwner: optionalKey(Schema_String),
      RequestPayer: optionalKey(RequestPayer),
    }),
  );

export type GetBucketAccelerateConfigurationRequest =
  typeof GetBucketAccelerateConfigurationRequest.Type;

export const GetObjectAclRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    VersionId: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type GetObjectAclRequest = typeof GetObjectAclRequest.Type;

export const GetObjectLegalHoldRequest = GetObjectAclRequest;

export type GetObjectLegalHoldRequest = typeof GetObjectLegalHoldRequest.Type;

export const GetObjectRetentionRequest = GetObjectAclRequest;

export type GetObjectRetentionRequest = typeof GetObjectRetentionRequest.Type;

export const GetObjectTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    VersionId: optionalKey(Schema_String),
    ExpectedBucketOwner: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
  }),
);

export type GetObjectTaggingRequest = typeof GetObjectTaggingRequest.Type;

export const GetObjectTorrentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type GetObjectTorrentRequest = typeof GetObjectTorrentRequest.Type;

export const ListObjectAnnotationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String,
      Key: Schema_String.check(isMinLength(1)),
      VersionId: optionalKey(Schema_String),
      MaxAnnotationResults: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      AnnotationPrefix: optionalKey(Schema_String),
      ContinuationToken: optionalKey(Schema_String),
      RequestPayer: optionalKey(RequestPayer),
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
);

export type ListObjectAnnotationsRequest =
  typeof ListObjectAnnotationsRequest.Type;

export const ListPartsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    MaxParts: optionalKey(Schema_Number.check(Schema_isFinite())),
    PartNumberMarker: optionalKey(Schema_String),
    UploadId: Schema_String,
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
    SSECustomerAlgorithm: optionalKey(Schema_String),
    SSECustomerKey: optionalKey(Schema_String.annotate({ format: "password" })),
    SSECustomerKeyMD5: optionalKey(Schema_String),
  }),
);

export type ListPartsRequest = typeof ListPartsRequest.Type;

export const UploadPartCopyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    CopySource: Schema_String.check(schemaPattern),
    CopySourceIfMatch: optionalKey(Schema_String),
    CopySourceIfModifiedSince: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CopySourceIfNoneMatch: optionalKey(Schema_String),
    CopySourceIfUnmodifiedSince: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CopySourceRange: optionalKey(Schema_String),
    Key: Schema_String.check(isMinLength(1)),
    PartNumber: Schema_Number.check(Schema_isFinite()),
    UploadId: Schema_String,
    SSECustomerAlgorithm: optionalKey(Schema_String),
    SSECustomerKey: optionalKey(Schema_String.annotate({ format: "password" })),
    SSECustomerKeyMD5: optionalKey(Schema_String),
    CopySourceSSECustomerAlgorithm: optionalKey(Schema_String),
    CopySourceSSECustomerKey: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    CopySourceSSECustomerKeyMD5: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
    ExpectedSourceBucketOwner: optionalKey(Schema_String),
  }),
);

export type UploadPartCopyRequest = typeof UploadPartCopyRequest.Type;

export const AbortMultipartUploadOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RequestCharged: optionalKey(RequestCharged),
      VersionId: optionalKey(Schema_String),
    }),
  ),
);

export type AbortMultipartUploadOutput = typeof AbortMultipartUploadOutput.Type;

export const DeleteObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DeleteMarker: optionalKey(Schema_Boolean),
      VersionId: optionalKey(Schema_String),
      RequestCharged: optionalKey(RequestCharged),
    }),
  ),
);

export type DeleteObjectOutput = typeof DeleteObjectOutput.Type;

export const DeleteObjectAnnotationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ObjectVersionId: optionalKey(Schema_String),
        RequestCharged: optionalKey(RequestCharged),
      }),
    ),
);

export type DeleteObjectAnnotationOutput =
  typeof DeleteObjectAnnotationOutput.Type;

export const GetObjectTorrentOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Body: optionalKey(AwsDownloadBody),
      RequestCharged: optionalKey(RequestCharged),
    }),
  ),
);

export type GetObjectTorrentOutput = typeof GetObjectTorrentOutput.Type;

export const PutObjectAclOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RequestCharged: optionalKey(RequestCharged),
    }),
  ),
);

export type PutObjectAclOutput = typeof PutObjectAclOutput.Type;

export const PutObjectLegalHoldOutput = PutObjectAclOutput;

export type PutObjectLegalHoldOutput = typeof PutObjectLegalHoldOutput.Type;

export const PutObjectLockConfigurationOutput = PutObjectAclOutput;

export type PutObjectLockConfigurationOutput =
  typeof PutObjectLockConfigurationOutput.Type;

export const PutObjectRetentionOutput = PutObjectAclOutput;

export type PutObjectRetentionOutput = typeof PutObjectRetentionOutput.Type;

export const RestoreObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RequestCharged: optionalKey(RequestCharged),
      RestoreOutputPath: optionalKey(Schema_String),
    }),
  ),
);

export type RestoreObjectOutput = typeof RestoreObjectOutput.Type;

export const UpdateObjectEncryptionResponse = PutObjectAclOutput;

export type UpdateObjectEncryptionResponse =
  typeof UpdateObjectEncryptionResponse.Type;

export const CopyObjectResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ETag: optionalKey(Schema_String),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ChecksumType: optionalKey(ChecksumType),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
    }).annotate({ identifier: "CopyObjectResult" }),
  ),
);

export type CopyObjectResult = typeof CopyObjectResult.Type;

export const Checksum = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      ChecksumType: optionalKey(ChecksumType),
    }).annotate({ identifier: "Checksum" }),
  ),
);

export type Checksum = typeof Checksum.Type;

export const CompleteMultipartUploadOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Location: optionalKey(Schema_String),
        Bucket: optionalKey(Schema_String),
        Key: optionalKey(Schema_String.check(isMinLength(1))),
        Expiration: optionalKey(Schema_String),
        ETag: optionalKey(Schema_String),
        ChecksumCRC32: optionalKey(Schema_String),
        ChecksumCRC32C: optionalKey(Schema_String),
        ChecksumCRC64NVME: optionalKey(Schema_String),
        ChecksumSHA1: optionalKey(Schema_String),
        ChecksumSHA256: optionalKey(Schema_String),
        ChecksumSHA512: optionalKey(Schema_String),
        ChecksumMD5: optionalKey(Schema_String),
        ChecksumXXHASH64: optionalKey(Schema_String),
        ChecksumXXHASH3: optionalKey(Schema_String),
        ChecksumXXHASH128: optionalKey(Schema_String),
        ChecksumType: optionalKey(ChecksumType),
        ServerSideEncryption: optionalKey(ServerSideEncryption),
        VersionId: optionalKey(Schema_String),
        SSEKMSKeyId: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        BucketKeyEnabled: optionalKey(Schema_Boolean),
        RequestCharged: optionalKey(RequestCharged),
      }),
    ),
);

export type CompleteMultipartUploadOutput =
  typeof CompleteMultipartUploadOutput.Type;

export const PutObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Expiration: optionalKey(Schema_String),
      ETag: optionalKey(Schema_String),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      ChecksumType: optionalKey(ChecksumType),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      VersionId: optionalKey(Schema_String),
      SSECustomerAlgorithm: optionalKey(Schema_String),
      SSECustomerKeyMD5: optionalKey(Schema_String),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      SSEKMSEncryptionContext: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      Size: optionalKey(Schema_Number.check(Schema_isFinite())),
      RequestCharged: optionalKey(RequestCharged),
    }),
  ),
);

export type PutObjectOutput = typeof PutObjectOutput.Type;

export const PutObjectAnnotationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(Schema_String.check(isMinLength(1))),
      AnnotationName: optionalKey(Schema_String),
      ObjectVersionId: optionalKey(Schema_String),
      ETag: optionalKey(Schema_String),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      ChecksumType: optionalKey(ChecksumType),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      RequestCharged: optionalKey(RequestCharged),
    }),
  ),
);

export type PutObjectAnnotationOutput = typeof PutObjectAnnotationOutput.Type;

export const UploadPartOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      ETag: optionalKey(Schema_String),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      SSECustomerAlgorithm: optionalKey(Schema_String),
      SSECustomerKeyMD5: optionalKey(Schema_String),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      RequestCharged: optionalKey(RequestCharged),
      VersionId: optionalKey(Schema_String),
    }),
  ),
);

export type UploadPartOutput = typeof UploadPartOutput.Type;

export const ServerSideEncryptionByDefault = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SSEAlgorithm: ServerSideEncryption,
      KMSMasterKeyID: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
    }).annotate({ identifier: "ServerSideEncryptionByDefault" }),
);

export type ServerSideEncryptionByDefault =
  typeof ServerSideEncryptionByDefault.Type;

export const Encryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EncryptionType: ServerSideEncryption,
    KMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
    KMSContext: optionalKey(Schema_String),
  }).annotate({ identifier: "Encryption" }),
);

export type Encryption = typeof Encryption.Type;

export const CreateMultipartUploadOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        AbortDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
        AbortRuleId: optionalKey(Schema_String),
        Bucket: optionalKey(Schema_String),
        Key: optionalKey(Schema_String.check(isMinLength(1))),
        UploadId: optionalKey(Schema_String),
        ServerSideEncryption: optionalKey(ServerSideEncryption),
        SSECustomerAlgorithm: optionalKey(Schema_String),
        SSECustomerKeyMD5: optionalKey(Schema_String),
        SSEKMSKeyId: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        SSEKMSEncryptionContext: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        BucketKeyEnabled: optionalKey(Schema_Boolean),
        RequestCharged: optionalKey(RequestCharged),
        ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
        ChecksumType: optionalKey(ChecksumType),
        VersionId: optionalKey(Schema_String),
      }),
    ),
);

export type CreateMultipartUploadOutput =
  typeof CreateMultipartUploadOutput.Type;

export const PutBucketPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ConfirmRemoveSelfBucketAccess: optionalKey(Schema_Boolean),
    Policy: Schema_String,
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutBucketPolicyRequest = typeof PutBucketPolicyRequest.Type;

export const PutObjectAnnotationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    VersionId: optionalKey(Schema_String),
    AnnotationName: Schema_String,
    AnnotationPayload: AwsUploadBody,
    ObjectIfMatch: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ChecksumCRC32: optionalKey(Schema_String),
    ChecksumCRC32C: optionalKey(Schema_String),
    ChecksumCRC64NVME: optionalKey(Schema_String),
    ChecksumSHA1: optionalKey(Schema_String),
    ChecksumSHA256: optionalKey(Schema_String),
    ChecksumSHA512: optionalKey(Schema_String),
    ChecksumMD5: optionalKey(Schema_String),
    ChecksumXXHASH64: optionalKey(Schema_String),
    ChecksumXXHASH3: optionalKey(Schema_String),
    ChecksumXXHASH128: optionalKey(Schema_String),
    ContentMD5: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutObjectAnnotationRequest = typeof PutObjectAnnotationRequest.Type;

export const UploadPartRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Body: optionalKey(AwsUploadBody),
    Bucket: Schema_String,
    ContentLength: optionalKey(Schema_Number.check(Schema_isFinite())),
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ChecksumCRC32: optionalKey(Schema_String),
    ChecksumCRC32C: optionalKey(Schema_String),
    ChecksumCRC64NVME: optionalKey(Schema_String),
    ChecksumSHA1: optionalKey(Schema_String),
    ChecksumSHA256: optionalKey(Schema_String),
    ChecksumSHA512: optionalKey(Schema_String),
    ChecksumMD5: optionalKey(Schema_String),
    ChecksumXXHASH64: optionalKey(Schema_String),
    ChecksumXXHASH3: optionalKey(Schema_String),
    ChecksumXXHASH128: optionalKey(Schema_String),
    Key: Schema_String.check(isMinLength(1)),
    PartNumber: Schema_Number.check(Schema_isFinite()),
    UploadId: Schema_String,
    SSECustomerAlgorithm: optionalKey(Schema_String),
    SSECustomerKey: optionalKey(Schema_String.annotate({ format: "password" })),
    SSECustomerKeyMD5: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type UploadPartRequest = typeof UploadPartRequest.Type;

export const ObjectLockLegalHold = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(ObjectLockLegalHoldStatus),
    }).annotate({ identifier: "ObjectLockLegalHold" }),
  ),
);

export type ObjectLockLegalHold = typeof ObjectLockLegalHold.Type;

export const CopyObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACL: optionalKey(ObjectCannedACL),
    Bucket: Schema_String,
    CacheControl: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ContentDisposition: optionalKey(Schema_String),
    ContentEncoding: optionalKey(Schema_String),
    ContentLanguage: optionalKey(Schema_String),
    ContentType: optionalKey(Schema_String),
    CopySource: Schema_String.check(schemaPattern),
    CopySourceIfMatch: optionalKey(Schema_String),
    CopySourceIfModifiedSince: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    CopySourceIfNoneMatch: optionalKey(Schema_String),
    CopySourceIfUnmodifiedSince: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    Expires: optionalKey(Schema_String),
    GrantFullControl: optionalKey(Schema_String),
    GrantRead: optionalKey(Schema_String),
    GrantReadACP: optionalKey(Schema_String),
    GrantWriteACP: optionalKey(Schema_String),
    IfMatch: optionalKey(Schema_String),
    IfNoneMatch: optionalKey(Schema_String),
    Key: Schema_String.check(isMinLength(1)),
    Metadata: optionalKey(awsXmlMap(Metadata, "key", "value", false)),
    MetadataDirective: optionalKey(MetadataDirective),
    TaggingDirective: optionalKey(TaggingDirective),
    AnnotationDirective: optionalKey(AnnotationDirective),
    ServerSideEncryption: optionalKey(ServerSideEncryption),
    StorageClass: optionalKey(StorageClass),
    WebsiteRedirectLocation: optionalKey(Schema_String),
    SSECustomerAlgorithm: optionalKey(Schema_String),
    SSECustomerKey: optionalKey(Schema_String.annotate({ format: "password" })),
    SSECustomerKeyMD5: optionalKey(Schema_String),
    SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
    SSEKMSEncryptionContext: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    BucketKeyEnabled: optionalKey(Schema_Boolean),
    CopySourceSSECustomerAlgorithm: optionalKey(Schema_String),
    CopySourceSSECustomerKey: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    CopySourceSSECustomerKeyMD5: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    Tagging: optionalKey(Schema_String),
    ObjectLockMode: optionalKey(ObjectLockMode),
    ObjectLockRetainUntilDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ObjectLockLegalHoldStatus: optionalKey(ObjectLockLegalHoldStatus),
    ObjectLockEventHold: optionalKey(ObjectLockEventHold),
    ObjectLockEventHoldDurationDays: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    ObjectLockEventHoldDurationYears: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    ExpectedBucketOwner: optionalKey(Schema_String),
    ExpectedSourceBucketOwner: optionalKey(Schema_String),
  }),
);

export type CopyObjectRequest = typeof CopyObjectRequest.Type;

export const CreateMultipartUploadRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ACL: optionalKey(ObjectCannedACL),
      Bucket: Schema_String,
      CacheControl: optionalKey(Schema_String),
      ContentDisposition: optionalKey(Schema_String),
      ContentEncoding: optionalKey(Schema_String),
      ContentLanguage: optionalKey(Schema_String),
      ContentType: optionalKey(Schema_String),
      Expires: optionalKey(Schema_String),
      GrantFullControl: optionalKey(Schema_String),
      GrantRead: optionalKey(Schema_String),
      GrantReadACP: optionalKey(Schema_String),
      GrantWriteACP: optionalKey(Schema_String),
      Key: Schema_String.check(isMinLength(1)),
      Metadata: optionalKey(awsXmlMap(Metadata, "key", "value", false)),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      StorageClass: optionalKey(StorageClass),
      WebsiteRedirectLocation: optionalKey(Schema_String),
      SSECustomerAlgorithm: optionalKey(Schema_String),
      SSECustomerKey: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      SSECustomerKeyMD5: optionalKey(Schema_String),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      SSEKMSEncryptionContext: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      RequestPayer: optionalKey(RequestPayer),
      Tagging: optionalKey(Schema_String),
      ObjectLockMode: optionalKey(ObjectLockMode),
      ObjectLockRetainUntilDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ObjectLockLegalHoldStatus: optionalKey(ObjectLockLegalHoldStatus),
      ObjectLockEventHold: optionalKey(ObjectLockEventHold),
      ObjectLockEventHoldDurationDays: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ObjectLockEventHoldDurationYears: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ExpectedBucketOwner: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      ChecksumType: optionalKey(ChecksumType),
    }),
);

export type CreateMultipartUploadRequest =
  typeof CreateMultipartUploadRequest.Type;

export const PutObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACL: optionalKey(ObjectCannedACL),
    Body: optionalKey(AwsUploadBody),
    Bucket: Schema_String,
    CacheControl: optionalKey(Schema_String),
    ContentDisposition: optionalKey(Schema_String),
    ContentEncoding: optionalKey(Schema_String),
    ContentLanguage: optionalKey(Schema_String),
    ContentLength: optionalKey(Schema_Number.check(Schema_isFinite())),
    ContentMD5: optionalKey(Schema_String),
    ContentType: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ChecksumCRC32: optionalKey(Schema_String),
    ChecksumCRC32C: optionalKey(Schema_String),
    ChecksumCRC64NVME: optionalKey(Schema_String),
    ChecksumSHA1: optionalKey(Schema_String),
    ChecksumSHA256: optionalKey(Schema_String),
    ChecksumSHA512: optionalKey(Schema_String),
    ChecksumMD5: optionalKey(Schema_String),
    ChecksumXXHASH64: optionalKey(Schema_String),
    ChecksumXXHASH3: optionalKey(Schema_String),
    ChecksumXXHASH128: optionalKey(Schema_String),
    Expires: optionalKey(Schema_String),
    IfMatch: optionalKey(Schema_String),
    IfNoneMatch: optionalKey(Schema_String),
    GrantFullControl: optionalKey(Schema_String),
    GrantRead: optionalKey(Schema_String),
    GrantReadACP: optionalKey(Schema_String),
    GrantWriteACP: optionalKey(Schema_String),
    Key: Schema_String.check(isMinLength(1)),
    WriteOffsetBytes: optionalKey(Schema_Number.check(Schema_isFinite())),
    Metadata: optionalKey(awsXmlMap(Metadata, "key", "value", false)),
    ServerSideEncryption: optionalKey(ServerSideEncryption),
    StorageClass: optionalKey(StorageClass),
    WebsiteRedirectLocation: optionalKey(Schema_String),
    SSECustomerAlgorithm: optionalKey(Schema_String),
    SSECustomerKey: optionalKey(Schema_String.annotate({ format: "password" })),
    SSECustomerKeyMD5: optionalKey(Schema_String),
    SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
    SSEKMSEncryptionContext: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    BucketKeyEnabled: optionalKey(Schema_Boolean),
    RequestPayer: optionalKey(RequestPayer),
    Tagging: optionalKey(Schema_String),
    ObjectLockMode: optionalKey(ObjectLockMode),
    ObjectLockRetainUntilDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ObjectLockLegalHoldStatus: optionalKey(ObjectLockLegalHoldStatus),
    ObjectLockEventHold: optionalKey(ObjectLockEventHold),
    ObjectLockEventHoldDurationDays: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    ObjectLockEventHoldDurationYears: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutObjectRequest = typeof PutObjectRequest.Type;

export const OwnershipControlsRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ObjectOwnership: ObjectOwnership,
  }).annotate({ identifier: "OwnershipControlsRule" }),
);

export type OwnershipControlsRule = typeof OwnershipControlsRule.Type;

export const CreateSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionMode: optionalKey(SessionMode),
    Bucket: Schema_String,
    ServerSideEncryption: optionalKey(ServerSideEncryption),
    SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
    SSEKMSEncryptionContext: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    BucketKeyEnabled: optionalKey(Schema_Boolean),
  }),
);

export type CreateSessionRequest = typeof CreateSessionRequest.Type;

export const CreateSessionOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      SSEKMSEncryptionContext: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      Credentials: SessionCredentials,
    }),
  ),
);

export type CreateSessionOutput = typeof CreateSessionOutput.Type;

export const DeleteObjectsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Deleted: optionalKey(awsXmlList(Schema_Array(DeletedObject))),
      RequestCharged: optionalKey(RequestCharged),
      Errors: optionalKey(awsXmlList(Schema_Array(ErrorShape))),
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
      Struct({
        Status: optionalKey(BucketAccelerateStatus),
        RequestCharged: optionalKey(RequestCharged),
      }),
    ),
  );

export type GetBucketAccelerateConfigurationOutput =
  typeof GetBucketAccelerateConfigurationOutput.Type;

export const AccelerateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(BucketAccelerateStatus),
    }).annotate({ identifier: "AccelerateConfiguration" }),
  ),
);

export type AccelerateConfiguration = typeof AccelerateConfiguration.Type;

export const DeleteMarkerEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Owner: optionalKey(Owner),
      Key: optionalKey(Schema_String.check(isMinLength(1))),
      VersionId: optionalKey(Schema_String),
      IsLatest: optionalKey(Schema_Boolean),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "DeleteMarkerEntry" }),
  ),
);

export type DeleteMarkerEntry = typeof DeleteMarkerEntry.Type;

export const GetBucketCorsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CORSRules: optionalKey(awsXmlList(Schema_Array(CORSRule))),
    }),
    {
      CORSRules: "CORSRule",
    },
  ),
);

export type GetBucketCorsOutput = typeof GetBucketCorsOutput.Type;

export const CORSConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CORSRules: awsXmlList(Schema_Array(CORSRule)),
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
      Struct({
        TransitionDefaultMinimumObjectSize: optionalKey(
          TransitionDefaultMinimumObjectSize,
        ),
      }),
    ),
  );

export type PutBucketLifecycleConfigurationOutput =
  typeof PutBucketLifecycleConfigurationOutput.Type;

export const GetBucketLocationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LocationConstraint: optionalKey(BucketLocationConstraint),
    }),
  ),
);

export type GetBucketLocationOutput = typeof GetBucketLocationOutput.Type;

export const GetBucketPolicyStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PolicyStatus: optionalKey(PolicyStatus),
      }),
    ),
);

export type GetBucketPolicyStatusOutput =
  typeof GetBucketPolicyStatusOutput.Type;

export const GetBucketRequestPaymentOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Payer: optionalKey(Payer),
      }),
    ),
);

export type GetBucketRequestPaymentOutput =
  typeof GetBucketRequestPaymentOutput.Type;

export const RequestPaymentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Payer: Payer,
    }).annotate({ identifier: "RequestPaymentConfiguration" }),
);

export type RequestPaymentConfiguration =
  typeof RequestPaymentConfiguration.Type;

export const GetBucketTaggingOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagSet: awsXmlList(Schema_Array(Tag), "Tag"),
  }),
);

export type GetBucketTaggingOutput = typeof GetBucketTaggingOutput.Type;

export const GetObjectTaggingOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VersionId: optionalKey(Schema_String),
      TagSet: awsXmlList(Schema_Array(Tag), "Tag"),
    }),
  ),
);

export type GetObjectTaggingOutput = typeof GetObjectTaggingOutput.Type;

export const Tagging = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagSet: awsXmlList(Schema_Array(Tag), "Tag"),
  }).annotate({ identifier: "Tagging" }),
);

export type Tagging = typeof Tagging.Type;

export const AnalyticsAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag))),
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
      Struct({
        Prefix: optionalKey(Schema_String),
        Tags: optionalKey(awsXmlList(Schema_Array(Tag))),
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
    Struct({
      Prefix: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag))),
      ObjectSizeGreaterThan: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ObjectSizeLessThan: optionalKey(Schema_Number.check(Schema_isFinite())),
    }).annotate({ identifier: "LifecycleRuleAndOperator" }),
    {
      Tags: "Tag",
    },
  ),
);

export type LifecycleRuleAndOperator = typeof LifecycleRuleAndOperator.Type;

export const MetricsAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag))),
      AccessPointArn: optionalKey(Schema_String),
    }).annotate({ identifier: "MetricsAndOperator" }),
    {
      Tags: "Tag",
    },
  ),
);

export type MetricsAndOperator = typeof MetricsAndOperator.Type;

export const ReplicationRuleOrOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefixes: optionalKey(awsXmlList(Schema_Array(Schema_String))),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag))),
    }).annotate({ identifier: "ReplicationRuleOrOperator" }),
    {
      Prefixes: "Prefix",
      Tags: "Tag",
    },
  ),
);

export type ReplicationRuleOrOperator = typeof ReplicationRuleOrOperator.Type;

export const GetBucketVersioningOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(BucketVersioningStatus),
      MFADelete: optionalKey(MFADeleteStatus),
    }),
    {
      MFADelete: "MfaDelete",
    },
  ),
);

export type GetBucketVersioningOutput = typeof GetBucketVersioningOutput.Type;

export const GetObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    IfMatch: optionalKey(Schema_String),
    IfModifiedSince: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    IfNoneMatch: optionalKey(Schema_String),
    IfUnmodifiedSince: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    Key: Schema_String.check(isMinLength(1)),
    Range: optionalKey(Schema_String),
    ResponseCacheControl: optionalKey(Schema_String),
    ResponseContentDisposition: optionalKey(Schema_String),
    ResponseContentEncoding: optionalKey(Schema_String),
    ResponseContentLanguage: optionalKey(Schema_String),
    ResponseContentType: optionalKey(Schema_String),
    ResponseExpires: optionalKey(Schema_String),
    VersionId: optionalKey(Schema_String),
    SSECustomerAlgorithm: optionalKey(Schema_String),
    SSECustomerKey: optionalKey(Schema_String.annotate({ format: "password" })),
    SSECustomerKeyMD5: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    PartNumber: optionalKey(Schema_Number.check(Schema_isFinite())),
    ExpectedBucketOwner: optionalKey(Schema_String),
    ChecksumMode: optionalKey(ChecksumMode),
  }),
);

export type GetObjectRequest = typeof GetObjectRequest.Type;

export const GetObjectAnnotationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    AnnotationName: Schema_String,
    VersionId: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
    ChecksumMode: optionalKey(ChecksumMode),
  }),
);

export type GetObjectAnnotationRequest = typeof GetObjectAnnotationRequest.Type;

export const GetPartRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    Range: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    UploadId: Schema_String,
    PartNumber: Schema_Number.check(Schema_isFinite()),
    ExpectedBucketOwner: optionalKey(Schema_String),
    ChecksumMode: optionalKey(ChecksumMode),
  }),
);

export type GetPartRequest = typeof GetPartRequest.Type;

export const HeadObjectRequest = GetObjectRequest;

export type HeadObjectRequest = typeof HeadObjectRequest.Type;

export const GetObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Body: optionalKey(AwsDownloadBody),
      DeleteMarker: optionalKey(Schema_Boolean),
      AcceptRanges: optionalKey(Schema_String),
      Expiration: optionalKey(Schema_String),
      Restore: optionalKey(Schema_String),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ContentLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      ETag: optionalKey(Schema_String),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      ChecksumType: optionalKey(ChecksumType),
      MissingMeta: optionalKey(Schema_Number.check(Schema_isFinite())),
      VersionId: optionalKey(Schema_String),
      CacheControl: optionalKey(Schema_String),
      ContentDisposition: optionalKey(Schema_String),
      ContentEncoding: optionalKey(Schema_String),
      ContentLanguage: optionalKey(Schema_String),
      ContentRange: optionalKey(Schema_String),
      ContentType: optionalKey(Schema_String),
      Expires: optionalKey(Schema_String),
      WebsiteRedirectLocation: optionalKey(Schema_String),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      Metadata: optionalKey(awsXmlMap(Metadata, "key", "value", false)),
      SSECustomerAlgorithm: optionalKey(Schema_String),
      SSECustomerKeyMD5: optionalKey(Schema_String),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      StorageClass: optionalKey(StorageClass),
      RequestCharged: optionalKey(RequestCharged),
      ReplicationStatus: optionalKey(ReplicationStatus),
      PartsCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      TagCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ObjectLockMode: optionalKey(ObjectLockMode),
      ObjectLockRetainUntilDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ObjectLockLegalHoldStatus: optionalKey(ObjectLockLegalHoldStatus),
      ObjectLockEventHold: optionalKey(ObjectLockEventHold),
      ObjectLockEventHoldDurationDays: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ObjectLockEventHoldDurationYears: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }),
  ),
);

export type GetObjectOutput = typeof GetObjectOutput.Type;

export const GetObjectAnnotationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AnnotationPayload: optionalKey(AwsDownloadBody),
      ObjectVersionId: optionalKey(Schema_String),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ContentLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      ETag: optionalKey(Schema_String),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      ChecksumType: optionalKey(ChecksumType),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      RequestCharged: optionalKey(RequestCharged),
      ReplicationStatus: optionalKey(ReplicationStatus),
    }),
  ),
);

export type GetObjectAnnotationOutput = typeof GetObjectAnnotationOutput.Type;

export const WriteGetObjectResponseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RequestRoute: Schema_String,
      RequestToken: Schema_String,
      Body: optionalKey(AwsUploadBody),
      StatusCode: optionalKey(Schema_Number.check(Schema_isFinite())),
      ErrorCode: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
      AcceptRanges: optionalKey(Schema_String),
      CacheControl: optionalKey(Schema_String),
      ContentDisposition: optionalKey(Schema_String),
      ContentEncoding: optionalKey(Schema_String),
      ContentLanguage: optionalKey(Schema_String),
      ContentLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      ContentRange: optionalKey(Schema_String),
      ContentType: optionalKey(Schema_String),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      DeleteMarker: optionalKey(Schema_Boolean),
      ETag: optionalKey(Schema_String),
      Expires: optionalKey(Schema_String),
      Expiration: optionalKey(Schema_String),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      MissingMeta: optionalKey(Schema_Number.check(Schema_isFinite())),
      Metadata: optionalKey(awsXmlMap(Metadata, "key", "value", false)),
      ObjectLockMode: optionalKey(ObjectLockMode),
      ObjectLockLegalHoldStatus: optionalKey(ObjectLockLegalHoldStatus),
      ObjectLockRetainUntilDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      PartsCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ReplicationStatus: optionalKey(ReplicationStatus),
      RequestCharged: optionalKey(RequestCharged),
      Restore: optionalKey(Schema_String),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      SSECustomerAlgorithm: optionalKey(Schema_String),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      SSECustomerKeyMD5: optionalKey(Schema_String),
      StorageClass: optionalKey(StorageClass),
      TagCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      VersionId: optionalKey(Schema_String),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
    }),
);

export type WriteGetObjectResponseRequest =
  typeof WriteGetObjectResponseRequest.Type;

export const AnnotationEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnnotationName: Schema_String,
    LastModified: Schema_String.annotate({ format: "date-time" }),
    ETag: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(awsXmlList(Schema_Array(ChecksumAlgorithm))),
    Size: Schema_Number.check(Schema_isFinite()),
    ReplicationStatus: optionalKey(ReplicationStatus),
  }).annotate({ identifier: "AnnotationEntry" }),
);

export type AnnotationEntry = typeof AnnotationEntry.Type;

export const InvalidObjectState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StorageClass: optionalKey(StorageClass),
      AccessTier: optionalKey(IntelligentTieringAccessTier),
    }),
  ),
);

export type InvalidObjectState = typeof InvalidObjectState.Type;

export const Tiering = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Days: Schema_Number.check(Schema_isFinite()),
    AccessTier: IntelligentTieringAccessTier,
  }).annotate({ identifier: "Tiering" }),
);

export type Tiering = typeof Tiering.Type;

export const GetObjectAttributesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    VersionId: optionalKey(Schema_String),
    MaxParts: optionalKey(Schema_Number.check(Schema_isFinite())),
    PartNumberMarker: optionalKey(Schema_String),
    SSECustomerAlgorithm: optionalKey(Schema_String),
    SSECustomerKey: optionalKey(Schema_String.annotate({ format: "password" })),
    SSECustomerKeyMD5: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
    ObjectAttributes: awsXmlList(Schema_Array(ObjectAttributes), "member"),
  }),
);

export type GetObjectAttributesRequest = typeof GetObjectAttributesRequest.Type;

export const GetPartOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Body: optionalKey(AwsDownloadBody),
      AcceptRanges: optionalKey(Schema_String),
      ContentLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      ETag: optionalKey(Schema_String),
      MultipartUploadStatus: optionalKey(MultipartUploadStatus),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      VersionId: optionalKey(Schema_String),
      ContentRange: optionalKey(Schema_String),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      StorageClass: optionalKey(StorageClass),
      RequestCharged: optionalKey(RequestCharged),
    }),
  ),
);

export type GetPartOutput = typeof GetPartOutput.Type;

export const GetPublicAccessBlockOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PublicAccessBlockConfiguration: optionalKey(
        PublicAccessBlockConfiguration,
      ),
    }),
  ),
);

export type GetPublicAccessBlockOutput = typeof GetPublicAccessBlockOutput.Type;

export const PutPublicAccessBlockRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      PublicAccessBlockConfiguration: PublicAccessBlockConfiguration,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
);

export type PutPublicAccessBlockRequest =
  typeof PutPublicAccessBlockRequest.Type;

export const HeadBucketOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      BucketArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
      BucketLocationType: optionalKey(LocationType),
      BucketLocationName: optionalKey(Schema_String),
      BucketRegion: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(20)),
      ),
      AccessPointAlias: optionalKey(Schema_Boolean),
    }),
  ),
);

export type HeadBucketOutput = typeof HeadBucketOutput.Type;

export const LocationInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(LocationType),
      Name: optionalKey(Schema_String),
    }).annotate({ identifier: "LocationInfo" }),
  ),
);

export type LocationInfo = typeof LocationInfo.Type;

export const HeadObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DeleteMarker: optionalKey(Schema_Boolean),
      AcceptRanges: optionalKey(Schema_String),
      Expiration: optionalKey(Schema_String),
      Restore: optionalKey(Schema_String),
      ArchiveStatus: optionalKey(ArchiveStatus),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ContentLength: optionalKey(Schema_Number.check(Schema_isFinite())),
      ChecksumCRC32: optionalKey(Schema_String),
      ChecksumCRC32C: optionalKey(Schema_String),
      ChecksumCRC64NVME: optionalKey(Schema_String),
      ChecksumSHA1: optionalKey(Schema_String),
      ChecksumSHA256: optionalKey(Schema_String),
      ChecksumSHA512: optionalKey(Schema_String),
      ChecksumMD5: optionalKey(Schema_String),
      ChecksumXXHASH64: optionalKey(Schema_String),
      ChecksumXXHASH3: optionalKey(Schema_String),
      ChecksumXXHASH128: optionalKey(Schema_String),
      ChecksumType: optionalKey(ChecksumType),
      ETag: optionalKey(Schema_String),
      MissingMeta: optionalKey(Schema_Number.check(Schema_isFinite())),
      VersionId: optionalKey(Schema_String),
      CacheControl: optionalKey(Schema_String),
      ContentDisposition: optionalKey(Schema_String),
      ContentEncoding: optionalKey(Schema_String),
      ContentLanguage: optionalKey(Schema_String),
      ContentType: optionalKey(Schema_String),
      ContentRange: optionalKey(Schema_String),
      Expires: optionalKey(Schema_String),
      WebsiteRedirectLocation: optionalKey(Schema_String),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      Metadata: optionalKey(awsXmlMap(Metadata, "key", "value", false)),
      SSECustomerAlgorithm: optionalKey(Schema_String),
      SSECustomerKeyMD5: optionalKey(Schema_String),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      StorageClass: optionalKey(StorageClass),
      RequestCharged: optionalKey(RequestCharged),
      ReplicationStatus: optionalKey(ReplicationStatus),
      PartsCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      TagCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ObjectLockMode: optionalKey(ObjectLockMode),
      ObjectLockRetainUntilDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ObjectLockLegalHoldStatus: optionalKey(ObjectLockLegalHoldStatus),
      ObjectLockEventHold: optionalKey(ObjectLockEventHold),
      ObjectLockEventHoldDurationDays: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ObjectLockEventHoldDurationYears: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }),
  ),
);

export type HeadObjectOutput = typeof HeadObjectOutput.Type;

export const ListBucketsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Buckets: optionalKey(awsXmlList(Schema_Array(Bucket), "Bucket")),
      Owner: optionalKey(Owner),
      ContinuationToken: optionalKey(Schema_String),
      Prefix: optionalKey(Schema_String),
    }),
  ),
);

export type ListBucketsOutput = typeof ListBucketsOutput.Type;

export const ListDirectoryBucketsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Buckets: optionalKey(awsXmlList(Schema_Array(Bucket), "Bucket")),
      ContinuationToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
  ),
);

export type ListDirectoryBucketsOutput = typeof ListDirectoryBucketsOutput.Type;

export const ListMultipartUploadsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String,
      Delimiter: optionalKey(Schema_String),
      EncodingType: optionalKey(EncodingType),
      KeyMarker: optionalKey(Schema_String),
      MaxUploads: optionalKey(Schema_Number.check(Schema_isFinite())),
      Prefix: optionalKey(Schema_String),
      UploadIdMarker: optionalKey(Schema_String),
      ExpectedBucketOwner: optionalKey(Schema_String),
      RequestPayer: optionalKey(RequestPayer),
    }),
);

export type ListMultipartUploadsRequest =
  typeof ListMultipartUploadsRequest.Type;

export const ListObjectVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Delimiter: optionalKey(Schema_String),
    EncodingType: optionalKey(EncodingType),
    KeyMarker: optionalKey(Schema_String),
    MaxKeys: optionalKey(Schema_Number.check(Schema_isFinite())),
    Prefix: optionalKey(Schema_String),
    VersionIdMarker: optionalKey(Schema_String),
    ExpectedBucketOwner: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    OptionalObjectAttributes: optionalKey(
      awsXmlList(Schema_Array(OptionalObjectAttributes), "member"),
    ),
  }),
);

export type ListObjectVersionsRequest = typeof ListObjectVersionsRequest.Type;

export const ListObjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Delimiter: optionalKey(Schema_String),
    EncodingType: optionalKey(EncodingType),
    Marker: optionalKey(Schema_String),
    MaxKeys: optionalKey(Schema_Number.check(Schema_isFinite())),
    Prefix: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
    OptionalObjectAttributes: optionalKey(
      awsXmlList(Schema_Array(OptionalObjectAttributes), "member"),
    ),
  }),
);

export type ListObjectsRequest = typeof ListObjectsRequest.Type;

export const ListObjectsV2Request = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Delimiter: optionalKey(Schema_String),
    EncodingType: optionalKey(EncodingType),
    MaxKeys: optionalKey(Schema_Number.check(Schema_isFinite())),
    Prefix: optionalKey(Schema_String),
    ContinuationToken: optionalKey(Schema_String),
    FetchOwner: optionalKey(Schema_Boolean),
    StartAfter: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    ExpectedBucketOwner: optionalKey(Schema_String),
    OptionalObjectAttributes: optionalKey(
      awsXmlList(Schema_Array(OptionalObjectAttributes), "member"),
    ),
  }),
);

export type ListObjectsV2Request = typeof ListObjectsV2Request.Type;

export const ListPartsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AbortDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      AbortRuleId: optionalKey(Schema_String),
      Bucket: optionalKey(Schema_String),
      Key: optionalKey(Schema_String.check(isMinLength(1))),
      UploadId: optionalKey(Schema_String),
      PartNumberMarker: optionalKey(Schema_String),
      NextPartNumberMarker: optionalKey(Schema_String),
      MaxParts: optionalKey(Schema_Number.check(Schema_isFinite())),
      IsTruncated: optionalKey(Schema_Boolean),
      Parts: optionalKey(awsXmlList(Schema_Array(Part))),
      Initiator: optionalKey(Initiator),
      Owner: optionalKey(Owner),
      StorageClass: optionalKey(StorageClass),
      RequestCharged: optionalKey(RequestCharged),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      ChecksumType: optionalKey(ChecksumType),
      VersionId: optionalKey(Schema_String),
    }),
    {
      Parts: "Part",
    },
  ),
);

export type ListPartsOutput = typeof ListPartsOutput.Type;

export const MultipartUpload = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UploadId: optionalKey(Schema_String),
      Key: optionalKey(Schema_String.check(isMinLength(1))),
      Initiated: optionalKey(Schema_String.annotate({ format: "date-time" })),
      StorageClass: optionalKey(StorageClass),
      Owner: optionalKey(Owner),
      Initiator: optionalKey(Initiator),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      ChecksumType: optionalKey(ChecksumType),
      VersionId: optionalKey(Schema_String),
    }).annotate({ identifier: "MultipartUpload" }),
  ),
);

export type MultipartUpload = typeof MultipartUpload.Type;

export const UploadPartCopyOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CopySourceVersionId: optionalKey(Schema_String),
      CopyPartResult: optionalKey(CopyPartResult),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      SSECustomerAlgorithm: optionalKey(Schema_String),
      SSECustomerKeyMD5: optionalKey(Schema_String),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      RequestCharged: optionalKey(RequestCharged),
      VersionId: optionalKey(Schema_String),
    }),
  ),
);

export type UploadPartCopyOutput = typeof UploadPartCopyOutput.Type;

export const CompletedMultipartUpload = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Parts: optionalKey(awsXmlList(Schema_Array(CompletedPart))),
    }).annotate({ identifier: "CompletedMultipartUpload" }),
    {
      Parts: "Part",
    },
  ),
);

export type CompletedMultipartUpload = typeof CompletedMultipartUpload.Type;

export const MetadataTableConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3TablesDestination: S3TablesDestination,
  }).annotate({ identifier: "MetadataTableConfiguration" }),
);

export type MetadataTableConfiguration = typeof MetadataTableConfiguration.Type;

export const Delete = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Objects: awsXmlList(Schema_Array(ObjectIdentifier)),
      Quiet: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "Delete" }),
    {
      Objects: "Object",
    },
  ),
);

export type Delete = typeof Delete.Type;

export const AbacStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(BucketAbacStatus),
    }).annotate({ identifier: "AbacStatus" }),
  ),
);

export type AbacStatus = typeof AbacStatus.Type;

export const DefaultStorageClassConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DefaultStorageClass: BucketDefaultStorageClass,
    }).annotate({ identifier: "DefaultStorageClassConfiguration" }),
  );

export type DefaultStorageClassConfiguration =
  typeof DefaultStorageClassConfiguration.Type;

export const RedirectAllRequestsTo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostName: Schema_String,
    Protocol: optionalKey(Protocol),
  }).annotate({ identifier: "RedirectAllRequestsTo" }),
);

export type RedirectAllRequestsTo = typeof RedirectAllRequestsTo.Type;

export const Redirect = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HostName: optionalKey(Schema_String),
      HttpRedirectCode: optionalKey(Schema_String),
      Protocol: optionalKey(Protocol),
      ReplaceKeyPrefixWith: optionalKey(Schema_String),
      ReplaceKeyWith: optionalKey(Schema_String),
    }).annotate({ identifier: "Redirect" }),
  ),
);

export type Redirect = typeof Redirect.Type;

export const GetObjectAttributesParts = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TotalPartsCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      PartNumberMarker: optionalKey(Schema_String),
      NextPartNumberMarker: optionalKey(Schema_String),
      MaxParts: optionalKey(Schema_Number.check(Schema_isFinite())),
      IsTruncated: optionalKey(Schema_Boolean),
      Parts: optionalKey(awsXmlList(Schema_Array(ObjectPart))),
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
    Struct({
      Mode: optionalKey(ObjectLockRetentionMode),
      RetainUntilDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      EventHold: optionalKey(ObjectLockEventHold),
      EventHoldDuration: optionalKey(EventHoldDuration),
    }).annotate({ identifier: "ObjectLockRetention" }),
  ),
);

export type ObjectLockRetention = typeof ObjectLockRetention.Type;

export const DefaultRetention = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Mode: optionalKey(ObjectLockRetentionMode),
      Days: optionalKey(Schema_Number.check(Schema_isFinite())),
      Years: optionalKey(Schema_Number.check(Schema_isFinite())),
      DefaultEventHold: optionalKey(EventHoldDuration),
    }).annotate({ identifier: "DefaultRetention" }),
  ),
);

export type DefaultRetention = typeof DefaultRetention.Type;

export const ObjectVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ETag: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(
        awsXmlList(Schema_Array(ChecksumAlgorithm)),
      ),
      ChecksumType: optionalKey(ChecksumType),
      Size: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageClass: optionalKey(ObjectVersionStorageClass),
      Key: optionalKey(Schema_String.check(isMinLength(1))),
      VersionId: optionalKey(Schema_String),
      IsLatest: optionalKey(Schema_Boolean),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Owner: optionalKey(Owner),
      RestoreStatus: optionalKey(RestoreStatus),
    }).annotate({ identifier: "ObjectVersion" }),
  ),
);

export type ObjectVersion = typeof ObjectVersion.Type;

export const ObjectShape = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(Schema_String.check(isMinLength(1))),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ETag: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(
        awsXmlList(Schema_Array(ChecksumAlgorithm)),
      ),
      ChecksumType: optionalKey(ChecksumType),
      Size: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageClass: optionalKey(ObjectStorageClass),
      Owner: optionalKey(Owner),
      RestoreStatus: optionalKey(RestoreStatus),
    }).annotate({ identifier: "ObjectShape" }),
  ),
);

export type ObjectShape = typeof ObjectShape.Type;

export const VersioningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MFADelete: optionalKey(MFADelete),
      Status: optionalKey(BucketVersioningStatus),
    }).annotate({ identifier: "VersioningConfiguration" }),
    {
      MFADelete: "MfaDelete",
    },
  ),
);

export type VersioningConfiguration = typeof VersioningConfiguration.Type;

export const GlacierJobParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tier: Tier,
  }).annotate({ identifier: "GlacierJobParameters" }),
);

export type GlacierJobParameters = typeof GlacierJobParameters.Type;

export const AnnotationTableConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationState: AnnotationConfigurationState,
      TableStatus: optionalKey(Schema_String),
      Error: optionalKey(ErrorDetails),
      TableName: optionalKey(Schema_String),
      TableArn: optionalKey(Schema_String),
      Role: optionalKey(Schema_String),
    }).annotate({ identifier: "AnnotationTableConfigurationResult" }),
  );

export type AnnotationTableConfigurationResult =
  typeof AnnotationTableConfigurationResult.Type;

export const InventoryTableConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationState: InventoryConfigurationState,
      TableStatus: optionalKey(Schema_String),
      Error: optionalKey(ErrorDetails),
      TableName: optionalKey(Schema_String),
      TableArn: optionalKey(Schema_String),
    }).annotate({ identifier: "InventoryTableConfigurationResult" }),
  );

export type InventoryTableConfigurationResult =
  typeof InventoryTableConfigurationResult.Type;

export const ObjectEncryption = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      awsXmlStruct(
        Struct({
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
    Struct({
      Details: optionalKey(Progress),
    }).annotate({ identifier: "ProgressEvent" }),
  ),
);

export type ProgressEvent = typeof ProgressEvent.Type;

export const StatsEvent = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Details: optionalKey(Stats),
    }).annotate({ identifier: "StatsEvent" }),
  ),
);

export type StatsEvent = typeof StatsEvent.Type;

export const BucketInfo = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataRedundancy: optionalKey(DataRedundancy),
      Type: optionalKey(BucketType),
    }).annotate({ identifier: "BucketInfo" }),
  ),
);

export type BucketInfo = typeof BucketInfo.Type;

export const Grantee = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DisplayName: optionalKey(Schema_String),
      EmailAddress: optionalKey(Schema_String),
      ID: optionalKey(Schema_String),
      URI: optionalKey(Schema_String),
      Type: Type,
    }).annotate({ identifier: "Grantee" }),
    {
      Type: "@_xsi:type",
    },
  ),
);

export type Grantee = typeof Grantee.Type;

export const InventorySchedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Frequency: InventoryFrequency,
  }).annotate({ identifier: "InventorySchedule" }),
);

export type InventorySchedule = typeof InventorySchedule.Type;

export const Transition = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Date: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Days: optionalKey(Schema_Number.check(Schema_isFinite())),
      StorageClass: optionalKey(TransitionStorageClass),
    }).annotate({ identifier: "Transition" }),
  ),
);

export type Transition = typeof Transition.Type;

export const NoncurrentVersionTransition = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        NoncurrentDays: optionalKey(Schema_Number.check(Schema_isFinite())),
        StorageClass: optionalKey(TransitionStorageClass),
        NewerNoncurrentVersions: optionalKey(
          Schema_Number.check(Schema_isFinite()),
        ),
      }).annotate({ identifier: "NoncurrentVersionTransition" }),
    ),
);

export type NoncurrentVersionTransition =
  typeof NoncurrentVersionTransition.Type;

export const MetadataTableConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3TablesDestinationResult: S3TablesDestinationResult,
    }).annotate({ identifier: "MetadataTableConfigurationResult" }),
  );

export type MetadataTableConfigurationResult =
  typeof MetadataTableConfigurationResult.Type;

export const CSVInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      FileHeaderInfo: optionalKey(FileHeaderInfo),
      Comments: optionalKey(Schema_String),
      QuoteEscapeCharacter: optionalKey(Schema_String),
      RecordDelimiter: optionalKey(Schema_String),
      FieldDelimiter: optionalKey(Schema_String),
      QuoteCharacter: optionalKey(Schema_String),
      AllowQuotedRecordDelimiter: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "CSVInput" }),
  ),
);

export type CSVInput = typeof CSVInput.Type;

export const JSONInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Type: optionalKey(JSONType),
    }).annotate({ identifier: "JSONInput" }),
  ),
);

export type JSONInput = typeof JSONInput.Type;

export const CSVOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      QuoteFields: optionalKey(QuoteFields),
      QuoteEscapeCharacter: optionalKey(Schema_String),
      RecordDelimiter: optionalKey(Schema_String),
      FieldDelimiter: optionalKey(Schema_String),
      QuoteCharacter: optionalKey(Schema_String),
    }).annotate({ identifier: "CSVOutput" }),
  ),
);

export type CSVOutput = typeof CSVOutput.Type;

export const MetadataTableEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseAlgorithm: TableSseAlgorithm,
      KmsKeyArn: optionalKey(Schema_String),
    }).annotate({ identifier: "MetadataTableEncryptionConfiguration" }),
  );

export type MetadataTableEncryptionConfiguration =
  typeof MetadataTableEncryptionConfiguration.Type;

export const RecordExpiration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Expiration: ExpirationState,
    Days: optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "RecordExpiration" }),
);

export type RecordExpiration = typeof RecordExpiration.Type;

export const BlockedEncryptionTypes = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EncryptionType: optionalKey(awsXmlList(Schema_Array(EncryptionType))),
    }).annotate({ identifier: "BlockedEncryptionTypes" }),
  ),
);

export type BlockedEncryptionTypes = typeof BlockedEncryptionTypes.Type;

export const PartitionedPrefix = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PartitionDateSource: optionalKey(PartitionDateSource),
    }).annotate({ identifier: "PartitionedPrefix" }),
  ),
);

export type PartitionedPrefix = typeof PartitionedPrefix.Type;

export const DestinationResult = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TableBucketType: optionalKey(S3TablesBucketType),
      TableBucketArn: optionalKey(Schema_String),
      TableNamespace: optionalKey(Schema_String),
    }).annotate({ identifier: "DestinationResult" }),
  ),
);

export type DestinationResult = typeof DestinationResult.Type;

export const ExistingObjectReplication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ExistingObjectReplicationStatus,
  }).annotate({ identifier: "ExistingObjectReplication" }),
);

export type ExistingObjectReplication = typeof ExistingObjectReplication.Type;

export const DeleteMarkerReplication = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(DeleteMarkerReplicationStatus),
    }).annotate({ identifier: "DeleteMarkerReplication" }),
  ),
);

export type DeleteMarkerReplication = typeof DeleteMarkerReplication.Type;

export const InventoryEncryption = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SSES3: optionalKey(SSES3),
      SSEKMS: optionalKey(SSEKMS),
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
    Struct({
      Name: optionalKey(FilterRuleName),
      Value: optionalKey(Schema_String),
    }).annotate({ identifier: "FilterRule" }),
  ),
);

export type FilterRule = typeof FilterRule.Type;

export const SseKmsEncryptedObjects = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: SseKmsEncryptedObjectsStatus,
  }).annotate({ identifier: "SseKmsEncryptedObjects" }),
);

export type SseKmsEncryptedObjects = typeof SseKmsEncryptedObjects.Type;

export const ReplicaModifications = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ReplicaModificationsStatus,
  }).annotate({ identifier: "ReplicaModifications" }),
);

export type ReplicaModifications = typeof ReplicaModifications.Type;

export const AccessControlTranslation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Owner: OwnerOverride,
  }).annotate({ identifier: "AccessControlTranslation" }),
);

export type AccessControlTranslation = typeof AccessControlTranslation.Type;

export const ReplicationTime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ReplicationTimeStatus,
    Time: ReplicationTimeValue,
  }).annotate({ identifier: "ReplicationTime" }),
);

export type ReplicationTime = typeof ReplicationTime.Type;

export const Metrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: MetricsStatus,
    EventThreshold: optionalKey(ReplicationTimeValue),
  }).annotate({ identifier: "Metrics" }),
);

export type Metrics = typeof Metrics.Type;

export const AnalyticsS3BucketDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Format: AnalyticsS3ExportFileFormat,
      BucketAccountId: optionalKey(Schema_String),
      Bucket: Schema_String,
      Prefix: optionalKey(Schema_String),
    }).annotate({ identifier: "AnalyticsS3BucketDestination" }),
);

export type AnalyticsS3BucketDestination =
  typeof AnalyticsS3BucketDestination.Type;

export const UseSourceMultiRegionKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: UseSourceMultiRegionKeyStatus,
  }).annotate({ identifier: "UseSourceMultiRegionKey" }),
);

export type UseSourceMultiRegionKey = typeof UseSourceMultiRegionKey.Type;

export const CopyObjectOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CopyObjectResult: optionalKey(CopyObjectResult),
      Expiration: optionalKey(Schema_String),
      CopySourceVersionId: optionalKey(Schema_String),
      VersionId: optionalKey(Schema_String),
      ServerSideEncryption: optionalKey(ServerSideEncryption),
      SSECustomerAlgorithm: optionalKey(Schema_String),
      SSECustomerKeyMD5: optionalKey(Schema_String),
      SSEKMSKeyId: optionalKey(Schema_String.annotate({ format: "password" })),
      SSEKMSEncryptionContext: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      RequestCharged: optionalKey(RequestCharged),
    }),
  ),
);

export type CopyObjectOutput = typeof CopyObjectOutput.Type;

export const GetObjectLegalHoldOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LegalHold: optionalKey(ObjectLockLegalHold),
    }),
  ),
);

export type GetObjectLegalHoldOutput = typeof GetObjectLegalHoldOutput.Type;

export const PutObjectLegalHoldRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    LegalHold: optionalKey(ObjectLockLegalHold),
    RequestPayer: optionalKey(RequestPayer),
    VersionId: optionalKey(Schema_String),
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutObjectLegalHoldRequest = typeof PutObjectLegalHoldRequest.Type;

export const OwnershipControls = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Rules: awsXmlList(Schema_Array(OwnershipControlsRule)),
    }).annotate({ identifier: "OwnershipControls" }),
    {
      Rules: "Rule",
    },
  ),
);

export type OwnershipControls = typeof OwnershipControls.Type;

export const PutBucketAccelerateConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      AccelerateConfiguration: AccelerateConfiguration,
      ExpectedBucketOwner: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    }),
  );

export type PutBucketAccelerateConfigurationRequest =
  typeof PutBucketAccelerateConfigurationRequest.Type;

export const PutBucketCorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    CORSConfiguration: CORSConfiguration,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutBucketCorsRequest = typeof PutBucketCorsRequest.Type;

export const PutBucketRequestPaymentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      RequestPaymentConfiguration: RequestPaymentConfiguration,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
);

export type PutBucketRequestPaymentRequest =
  typeof PutBucketRequestPaymentRequest.Type;

export const PutBucketTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    Tagging: Tagging,
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutBucketTaggingRequest = typeof PutBucketTaggingRequest.Type;

export const PutObjectTaggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    VersionId: optionalKey(Schema_String),
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    Tagging: Tagging,
    ExpectedBucketOwner: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
  }),
);

export type PutObjectTaggingRequest = typeof PutObjectTaggingRequest.Type;

export const AnalyticsFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Prefix: Schema_String,
      }).annotate({ title: "Prefix" }),
      Struct({
        Tag: Tag,
      }).annotate({ title: "Tag" }),
      Struct({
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
    Struct({
      Prefix: optionalKey(Schema_String),
      Tag: optionalKey(Tag),
      And: optionalKey(IntelligentTieringAndOperator),
    }).annotate({ identifier: "IntelligentTieringFilter" }),
  ),
);

export type IntelligentTieringFilter = typeof IntelligentTieringFilter.Type;

export const LifecycleRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tag: optionalKey(Tag),
      ObjectSizeGreaterThan: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      ObjectSizeLessThan: optionalKey(Schema_Number.check(Schema_isFinite())),
      And: optionalKey(LifecycleRuleAndOperator),
    }).annotate({ identifier: "LifecycleRuleFilter" }),
  ),
);

export type LifecycleRuleFilter = typeof LifecycleRuleFilter.Type;

export const MetricsFilter = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Prefix: Schema_String,
      }).annotate({ title: "Prefix" }),
      Struct({
        Tag: Tag,
      }).annotate({ title: "Tag" }),
      Struct({
        AccessPointArn: Schema_String,
      }).annotate({ title: "AccessPointArn" }),
      Struct({
        And: MetricsAndOperator,
      }).annotate({ title: "And" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MetricsFilter" }),
);

export type MetricsFilter = typeof MetricsFilter.Type;

export const ReplicationRuleNotOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tag: optionalKey(Tag),
      Or: optionalKey(ReplicationRuleOrOperator),
    }).annotate({ identifier: "ReplicationRuleNotOperator" }),
  ),
);

export type ReplicationRuleNotOperator = typeof ReplicationRuleNotOperator.Type;

export const ListObjectAnnotationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Annotations: optionalKey(
          awsXmlList(Schema_Array(AnnotationEntry), "AnnotationEntry"),
        ),
        Bucket: optionalKey(Schema_String),
        Key: optionalKey(Schema_String.check(isMinLength(1))),
        ObjectVersionId: optionalKey(Schema_String),
        AnnotationPrefix: optionalKey(Schema_String),
        MaxAnnotationResults: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
        AnnotationCount: optionalKey(Schema_Number.check(Schema_isFinite())),
        ContinuationToken: optionalKey(Schema_String),
        NextContinuationToken: optionalKey(Schema_String),
        RequestCharged: optionalKey(RequestCharged),
      }),
    ),
);

export type ListObjectAnnotationsOutput =
  typeof ListObjectAnnotationsOutput.Type;

export const ListMultipartUploadsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Bucket: optionalKey(Schema_String),
      KeyMarker: optionalKey(Schema_String),
      UploadIdMarker: optionalKey(Schema_String),
      NextKeyMarker: optionalKey(Schema_String),
      Prefix: optionalKey(Schema_String),
      Delimiter: optionalKey(Schema_String),
      NextUploadIdMarker: optionalKey(Schema_String),
      MaxUploads: optionalKey(Schema_Number.check(Schema_isFinite())),
      IsTruncated: optionalKey(Schema_Boolean),
      Uploads: optionalKey(awsXmlList(Schema_Array(MultipartUpload))),
      CommonPrefixes: optionalKey(awsXmlList(Schema_Array(CommonPrefix))),
      EncodingType: optionalKey(EncodingType),
      RequestCharged: optionalKey(RequestCharged),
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
      Struct({
        Bucket: Schema_String,
        Key: Schema_String.check(isMinLength(1)),
        MultipartUpload: optionalKey(CompletedMultipartUpload),
        UploadId: Schema_String,
        ChecksumCRC32: optionalKey(Schema_String),
        ChecksumCRC32C: optionalKey(Schema_String),
        ChecksumCRC64NVME: optionalKey(Schema_String),
        ChecksumSHA1: optionalKey(Schema_String),
        ChecksumSHA256: optionalKey(Schema_String),
        ChecksumSHA512: optionalKey(Schema_String),
        ChecksumMD5: optionalKey(Schema_String),
        ChecksumXXHASH64: optionalKey(Schema_String),
        ChecksumXXHASH3: optionalKey(Schema_String),
        ChecksumXXHASH128: optionalKey(Schema_String),
        ChecksumType: optionalKey(ChecksumType),
        MpuObjectSize: optionalKey(Schema_Number.check(Schema_isFinite())),
        RequestPayer: optionalKey(RequestPayer),
        ExpectedBucketOwner: optionalKey(Schema_String),
        IfMatch: optionalKey(Schema_String),
        IfNoneMatch: optionalKey(Schema_String),
        SSECustomerAlgorithm: optionalKey(Schema_String),
        SSECustomerKey: optionalKey(
          Schema_String.annotate({ format: "password" }),
        ),
        SSECustomerKeyMD5: optionalKey(Schema_String),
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
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      MetadataTableConfiguration: MetadataTableConfiguration,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  );

export type CreateBucketMetadataTableConfigurationRequest =
  typeof CreateBucketMetadataTableConfigurationRequest.Type;

export const DeleteObjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Delete: Delete,
    MFA: optionalKey(Schema_String),
    RequestPayer: optionalKey(RequestPayer),
    BypassGovernanceRetention: optionalKey(Schema_Boolean),
    ExpectedBucketOwner: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
  }),
);

export type DeleteObjectsRequest = typeof DeleteObjectsRequest.Type;

export const GetBucketAbacOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AbacStatus: optionalKey(AbacStatus),
    }),
  ),
);

export type GetBucketAbacOutput = typeof GetBucketAbacOutput.Type;

export const PutBucketAbacRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: optionalKey(Schema_String),
    AbacStatus: AbacStatus,
  }),
);

export type PutBucketAbacRequest = typeof PutBucketAbacRequest.Type;

export const GetBucketDefaultStorageClassOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DefaultStorageClassConfiguration: optionalKey(
          DefaultStorageClassConfiguration,
        ),
      }),
    ),
  );

export type GetBucketDefaultStorageClassOutput =
  typeof GetBucketDefaultStorageClassOutput.Type;

export const PutBucketDefaultStorageClassRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      ExpectedBucketOwner: optionalKey(Schema_String),
      DefaultStorageClassConfiguration: DefaultStorageClassConfiguration,
    }),
  );

export type PutBucketDefaultStorageClassRequest =
  typeof PutBucketDefaultStorageClassRequest.Type;

export const RoutingRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Condition: optionalKey(Condition),
    Redirect: Redirect,
  }).annotate({ identifier: "RoutingRule" }),
);

export type RoutingRule = typeof RoutingRule.Type;

export const GetObjectAttributesOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DeleteMarker: optionalKey(Schema_Boolean),
      LastModified: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      VersionId: optionalKey(Schema_String),
      RequestCharged: optionalKey(RequestCharged),
      ETag: optionalKey(Schema_String),
      Checksum: optionalKey(Checksum),
      ObjectParts: optionalKey(GetObjectAttributesParts),
      StorageClass: optionalKey(StorageClass),
      ObjectSize: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type GetObjectAttributesOutput = typeof GetObjectAttributesOutput.Type;

export const GetObjectRetentionOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Retention: optionalKey(ObjectLockRetention),
    }),
  ),
);

export type GetObjectRetentionOutput = typeof GetObjectRetentionOutput.Type;

export const PutObjectRetentionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    Retention: optionalKey(ObjectLockRetention),
    RequestPayer: optionalKey(RequestPayer),
    VersionId: optionalKey(Schema_String),
    BypassGovernanceRetention: optionalKey(Schema_Boolean),
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutObjectRetentionRequest = typeof PutObjectRetentionRequest.Type;

export const ObjectLockRule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DefaultRetention: optionalKey(DefaultRetention),
    }).annotate({ identifier: "ObjectLockRule" }),
  ),
);

export type ObjectLockRule = typeof ObjectLockRule.Type;

export const ListObjectVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IsTruncated: optionalKey(Schema_Boolean),
      KeyMarker: optionalKey(Schema_String),
      VersionIdMarker: optionalKey(Schema_String),
      NextKeyMarker: optionalKey(Schema_String),
      NextVersionIdMarker: optionalKey(Schema_String),
      Versions: optionalKey(awsXmlList(Schema_Array(ObjectVersion))),
      DeleteMarkers: optionalKey(awsXmlList(Schema_Array(DeleteMarkerEntry))),
      Name: optionalKey(Schema_String),
      Prefix: optionalKey(Schema_String),
      Delimiter: optionalKey(Schema_String),
      MaxKeys: optionalKey(Schema_Number.check(Schema_isFinite())),
      CommonPrefixes: optionalKey(awsXmlList(Schema_Array(CommonPrefix))),
      EncodingType: optionalKey(EncodingType),
      RequestCharged: optionalKey(RequestCharged),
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
    Struct({
      IsTruncated: optionalKey(Schema_Boolean),
      Marker: optionalKey(Schema_String),
      NextMarker: optionalKey(Schema_String),
      Contents: optionalKey(awsXmlList(Schema_Array(ObjectShape))),
      Name: optionalKey(Schema_String),
      Prefix: optionalKey(Schema_String),
      Delimiter: optionalKey(Schema_String),
      MaxKeys: optionalKey(Schema_Number.check(Schema_isFinite())),
      CommonPrefixes: optionalKey(awsXmlList(Schema_Array(CommonPrefix))),
      EncodingType: optionalKey(EncodingType),
      RequestCharged: optionalKey(RequestCharged),
    }),
  ),
);

export type ListObjectsOutput = typeof ListObjectsOutput.Type;

export const ListObjectsV2Output = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IsTruncated: optionalKey(Schema_Boolean),
      Contents: optionalKey(awsXmlList(Schema_Array(ObjectShape))),
      Name: optionalKey(Schema_String),
      Prefix: optionalKey(Schema_String),
      Delimiter: optionalKey(Schema_String),
      MaxKeys: optionalKey(Schema_Number.check(Schema_isFinite())),
      CommonPrefixes: optionalKey(awsXmlList(Schema_Array(CommonPrefix))),
      EncodingType: optionalKey(EncodingType),
      KeyCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      ContinuationToken: optionalKey(Schema_String),
      NextContinuationToken: optionalKey(Schema_String),
      StartAfter: optionalKey(Schema_String),
      RequestCharged: optionalKey(RequestCharged),
    }),
  ),
);

export type ListObjectsV2Output = typeof ListObjectsV2Output.Type;

export const PutBucketVersioningRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    MFA: optionalKey(Schema_String),
    VersioningConfiguration: VersioningConfiguration,
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutBucketVersioningRequest = typeof PutBucketVersioningRequest.Type;

export const UpdateObjectEncryptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String,
      Key: Schema_String.check(isMinLength(1)),
      VersionId: optionalKey(Schema_String),
      ObjectEncryption: ObjectEncryption,
      RequestPayer: optionalKey(RequestPayer),
      ExpectedBucketOwner: optionalKey(Schema_String),
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    }),
);

export type UpdateObjectEncryptionRequest =
  typeof UpdateObjectEncryptionRequest.Type;

export const SelectObjectContentEventStream = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          Records: RecordsEvent,
        }).annotate({ title: "Records" }),
        Struct({
          Stats: StatsEvent,
        }).annotate({ title: "Stats" }),
        Struct({
          Progress: ProgressEvent,
        }).annotate({ title: "Progress" }),
        Struct({
          Cont: ContinuationEvent,
        }).annotate({ title: "Cont" }),
        Struct({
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
    Struct({
      LocationConstraint: optionalKey(BucketLocationConstraint),
      Location: optionalKey(LocationInfo),
      Bucket: optionalKey(BucketInfo),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag")),
    }).annotate({ identifier: "CreateBucketConfiguration" }),
  ),
);

export type CreateBucketConfiguration = typeof CreateBucketConfiguration.Type;

export const Grant = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Grantee: optionalKey(
        awsXmlNamespace(Grantee, {
          uri: "http://www.w3.org/2001/XMLSchema-instance",
          prefix: "xsi",
        }),
      ),
      Permission: optionalKey(Permission),
    }).annotate({ identifier: "Grant" }),
  ),
);

export type Grant = typeof Grant.Type;

export const TargetGrant = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Grantee: optionalKey(
        awsXmlNamespace(Grantee, {
          uri: "http://www.w3.org/2001/XMLSchema-instance",
          prefix: "xsi",
        }),
      ),
      Permission: optionalKey(BucketLogsPermission),
    }).annotate({ identifier: "TargetGrant" }),
  ),
);

export type TargetGrant = typeof TargetGrant.Type;

export const GetBucketMetadataTableConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetadataTableConfigurationResult: MetadataTableConfigurationResult,
      Status: Schema_String,
      Error: optionalKey(ErrorDetails),
    }).annotate({ identifier: "GetBucketMetadataTableConfigurationResult" }),
  );

export type GetBucketMetadataTableConfigurationResult =
  typeof GetBucketMetadataTableConfigurationResult.Type;

export const InputSerialization = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CSV: optionalKey(CSVInput),
      CompressionType: optionalKey(CompressionType),
      JSON: optionalKey(JSONInput),
      Parquet: optionalKey(ParquetInput),
    }).annotate({ identifier: "InputSerialization" }),
  ),
);

export type InputSerialization = typeof InputSerialization.Type;

export const OutputSerialization = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CSV: optionalKey(CSVOutput),
      JSON: optionalKey(JSONOutput),
    }).annotate({ identifier: "OutputSerialization" }),
  ),
);

export type OutputSerialization = typeof OutputSerialization.Type;

export const AnnotationTableConfigurationUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationState: AnnotationConfigurationState,
      EncryptionConfiguration: optionalKey(
        MetadataTableEncryptionConfiguration,
      ),
      Role: optionalKey(Schema_String),
    }).annotate({ identifier: "AnnotationTableConfigurationUpdates" }),
  );

export type AnnotationTableConfigurationUpdates =
  typeof AnnotationTableConfigurationUpdates.Type;

export const InventoryTableConfigurationUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationState: InventoryConfigurationState,
      EncryptionConfiguration: optionalKey(
        MetadataTableEncryptionConfiguration,
      ),
    }).annotate({ identifier: "InventoryTableConfigurationUpdates" }),
  );

export type InventoryTableConfigurationUpdates =
  typeof InventoryTableConfigurationUpdates.Type;

export const InventoryTableConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationState: InventoryConfigurationState,
      EncryptionConfiguration: optionalKey(
        MetadataTableEncryptionConfiguration,
      ),
    }).annotate({ identifier: "InventoryTableConfiguration" }),
);

export type InventoryTableConfiguration =
  typeof InventoryTableConfiguration.Type;

export const AnnotationTableConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationState: AnnotationConfigurationState,
      EncryptionConfiguration: optionalKey(
        MetadataTableEncryptionConfiguration,
      ),
      Role: optionalKey(Schema_String),
    }).annotate({ identifier: "AnnotationTableConfiguration" }),
);

export type AnnotationTableConfiguration =
  typeof AnnotationTableConfiguration.Type;

export const JournalTableConfigurationUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecordExpiration: RecordExpiration,
    }).annotate({ identifier: "JournalTableConfigurationUpdates" }),
  );

export type JournalTableConfigurationUpdates =
  typeof JournalTableConfigurationUpdates.Type;

export const JournalTableConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordExpiration: RecordExpiration,
    EncryptionConfiguration: optionalKey(MetadataTableEncryptionConfiguration),
  }).annotate({ identifier: "JournalTableConfiguration" }),
);

export type JournalTableConfiguration = typeof JournalTableConfiguration.Type;

export const JournalTableConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TableStatus: Schema_String,
      Error: optionalKey(ErrorDetails),
      TableName: Schema_String,
      TableArn: optionalKey(Schema_String),
      RecordExpiration: RecordExpiration,
    }).annotate({ identifier: "JournalTableConfigurationResult" }),
);

export type JournalTableConfigurationResult =
  typeof JournalTableConfigurationResult.Type;

export const ServerSideEncryptionRule = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ApplyServerSideEncryptionByDefault: optionalKey(
        ServerSideEncryptionByDefault,
      ),
      BucketKeyEnabled: optionalKey(Schema_Boolean),
      BlockedEncryptionTypes: optionalKey(BlockedEncryptionTypes),
    }).annotate({ identifier: "ServerSideEncryptionRule" }),
  ),
);

export type ServerSideEncryptionRule = typeof ServerSideEncryptionRule.Type;

export const TargetObjectKeyFormat = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SimplePrefix: optionalKey(SimplePrefix),
      PartitionedPrefix: optionalKey(PartitionedPrefix),
    }).annotate({ identifier: "TargetObjectKeyFormat" }),
  ),
);

export type TargetObjectKeyFormat = typeof TargetObjectKeyFormat.Type;

export const InventoryS3BucketDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: optionalKey(Schema_String),
      Bucket: Schema_String,
      Format: InventoryFormat,
      Prefix: optionalKey(Schema_String),
      Encryption: optionalKey(InventoryEncryption),
    }).annotate({ identifier: "InventoryS3BucketDestination" }),
);

export type InventoryS3BucketDestination =
  typeof InventoryS3BucketDestination.Type;

export const S3KeyFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      FilterRules: optionalKey(awsXmlList(Schema_Array(FilterRule))),
    }).annotate({ identifier: "S3KeyFilter" }),
    {
      FilterRules: "FilterRule",
    },
  ),
);

export type S3KeyFilter = typeof S3KeyFilter.Type;

export const SourceSelectionCriteria = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SseKmsEncryptedObjects: optionalKey(SseKmsEncryptedObjects),
      ReplicaModifications: optionalKey(ReplicaModifications),
    }).annotate({ identifier: "SourceSelectionCriteria" }),
  ),
);

export type SourceSelectionCriteria = typeof SourceSelectionCriteria.Type;

export const AnalyticsExportDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketDestination: AnalyticsS3BucketDestination,
  }).annotate({ identifier: "AnalyticsExportDestination" }),
);

export type AnalyticsExportDestination = typeof AnalyticsExportDestination.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicaKmsKeyID: optionalKey(Schema_String),
      UseSourceMultiRegionKey: optionalKey(UseSourceMultiRegionKey),
    }).annotate({ identifier: "EncryptionConfiguration" }),
  ),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const GetBucketOwnershipControlsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        OwnershipControls: optionalKey(OwnershipControls),
      }),
    ),
  );

export type GetBucketOwnershipControlsOutput =
  typeof GetBucketOwnershipControlsOutput.Type;

export const PutBucketOwnershipControlsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ExpectedBucketOwner: optionalKey(Schema_String),
      OwnershipControls: OwnershipControls,
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    }),
  );

export type PutBucketOwnershipControlsRequest =
  typeof PutBucketOwnershipControlsRequest.Type;

export const IntelligentTieringConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Id: Schema_String,
        Filter: optionalKey(IntelligentTieringFilter),
        Status: IntelligentTieringStatus,
        Tierings: awsXmlList(Schema_Array(Tiering)),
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
    Struct({
      Expiration: optionalKey(LifecycleExpiration),
      ID: optionalKey(Schema_String),
      Prefix: optionalKey(Schema_String),
      Filter: optionalKey(LifecycleRuleFilter),
      Status: ExpirationStatus,
      Transitions: optionalKey(awsXmlList(Schema_Array(Transition))),
      NoncurrentVersionTransitions: optionalKey(
        awsXmlList(Schema_Array(NoncurrentVersionTransition)),
      ),
      NoncurrentVersionExpiration: optionalKey(NoncurrentVersionExpiration),
      AbortIncompleteMultipartUpload: optionalKey(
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
  Struct({
    Id: Schema_String,
    Filter: optionalKey(MetricsFilter),
  }).annotate({ identifier: "MetricsConfiguration" }),
);

export type MetricsConfiguration = typeof MetricsConfiguration.Type;

export const ReplicationRuleAndOperator = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag))),
      Not: optionalKey(ReplicationRuleNotOperator),
    }).annotate({ identifier: "ReplicationRuleAndOperator" }),
    {
      Tags: "Tag",
    },
  ),
);

export type ReplicationRuleAndOperator = typeof ReplicationRuleAndOperator.Type;

export const GetBucketWebsiteOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RedirectAllRequestsTo: optionalKey(RedirectAllRequestsTo),
      IndexDocument: optionalKey(IndexDocument),
      ErrorDocument: optionalKey(ErrorDocument),
      RoutingRules: optionalKey(
        awsXmlList(Schema_Array(RoutingRule), "RoutingRule"),
      ),
    }),
  ),
);

export type GetBucketWebsiteOutput = typeof GetBucketWebsiteOutput.Type;

export const WebsiteConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ErrorDocument: optionalKey(ErrorDocument),
      IndexDocument: optionalKey(IndexDocument),
      RedirectAllRequestsTo: optionalKey(RedirectAllRequestsTo),
      RoutingRules: optionalKey(
        awsXmlList(Schema_Array(RoutingRule), "RoutingRule"),
      ),
    }).annotate({ identifier: "WebsiteConfiguration" }),
  ),
);

export type WebsiteConfiguration = typeof WebsiteConfiguration.Type;

export const ObjectLockConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ObjectLockEnabled: optionalKey(ObjectLockEnabled),
      Rule: optionalKey(ObjectLockRule),
    }).annotate({ identifier: "ObjectLockConfiguration" }),
  ),
);

export type ObjectLockConfiguration = typeof ObjectLockConfiguration.Type;

export const SelectObjectContentOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Payload: optionalKey(SelectObjectContentEventStream),
    }),
  ),
);

export type SelectObjectContentOutput = typeof SelectObjectContentOutput.Type;

export const CreateBucketRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACL: optionalKey(BucketCannedACL),
    Bucket: Schema_String,
    CreateBucketConfiguration: optionalKey(CreateBucketConfiguration),
    GrantFullControl: optionalKey(Schema_String),
    GrantRead: optionalKey(Schema_String),
    GrantReadACP: optionalKey(Schema_String),
    GrantWrite: optionalKey(Schema_String),
    GrantWriteACP: optionalKey(Schema_String),
    ObjectLockEnabledForBucket: optionalKey(Schema_Boolean),
    ObjectOwnership: optionalKey(ObjectOwnership),
    BucketNamespace: optionalKey(BucketNamespace),
  }),
);

export type CreateBucketRequest = typeof CreateBucketRequest.Type;

export const GetBucketAclOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Owner: optionalKey(Owner),
      Grants: optionalKey(awsXmlList(Schema_Array(Grant), "Grant")),
    }),
    {
      Grants: "AccessControlList",
    },
  ),
);

export type GetBucketAclOutput = typeof GetBucketAclOutput.Type;

export const GetObjectAclOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Owner: optionalKey(Owner),
      Grants: optionalKey(awsXmlList(Schema_Array(Grant), "Grant")),
      RequestCharged: optionalKey(RequestCharged),
    }),
    {
      Grants: "AccessControlList",
    },
  ),
);

export type GetObjectAclOutput = typeof GetObjectAclOutput.Type;

export const AccessControlPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Grants: optionalKey(awsXmlList(Schema_Array(Grant), "Grant")),
      Owner: optionalKey(Owner),
    }).annotate({ identifier: "AccessControlPolicy" }),
    {
      Grants: "AccessControlList",
    },
  ),
);

export type AccessControlPolicy = typeof AccessControlPolicy.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketName: Schema_String,
    Prefix: Schema_String,
    Encryption: optionalKey(Encryption),
    CannedACL: optionalKey(ObjectCannedACL),
    AccessControlList: optionalKey(awsXmlList(Schema_Array(Grant), "Grant")),
    Tagging: optionalKey(Tagging),
    UserMetadata: optionalKey(
      awsXmlList(Schema_Array(MetadataEntry), "MetadataEntry"),
    ),
    StorageClass: optionalKey(StorageClass),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const GetBucketMetadataTableConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        GetBucketMetadataTableConfigurationResult: optionalKey(
          GetBucketMetadataTableConfigurationResult,
        ),
      }),
    ),
  );

export type GetBucketMetadataTableConfigurationOutput =
  typeof GetBucketMetadataTableConfigurationOutput.Type;

export const SelectObjectContentRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Bucket: Schema_String,
      Key: Schema_String.check(isMinLength(1)),
      SSECustomerAlgorithm: optionalKey(Schema_String),
      SSECustomerKey: optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      SSECustomerKeyMD5: optionalKey(Schema_String),
      Expression: Schema_String,
      ExpressionType: ExpressionType,
      RequestProgress: optionalKey(RequestProgress),
      InputSerialization: InputSerialization,
      OutputSerialization: OutputSerialization,
      ScanRange: optionalKey(ScanRange),
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  ),
);

export type SelectObjectContentRequest = typeof SelectObjectContentRequest.Type;

export const SelectParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputSerialization: InputSerialization,
    ExpressionType: ExpressionType,
    Expression: Schema_String,
    OutputSerialization: OutputSerialization,
  }).annotate({ identifier: "SelectParameters" }),
);

export type SelectParameters = typeof SelectParameters.Type;

export const UpdateBucketMetadataAnnotationTableConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      AnnotationTableConfiguration: AnnotationTableConfigurationUpdates,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  );

export type UpdateBucketMetadataAnnotationTableConfigurationRequest =
  typeof UpdateBucketMetadataAnnotationTableConfigurationRequest.Type;

export const UpdateBucketMetadataInventoryTableConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      InventoryTableConfiguration: InventoryTableConfigurationUpdates,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  );

export type UpdateBucketMetadataInventoryTableConfigurationRequest =
  typeof UpdateBucketMetadataInventoryTableConfigurationRequest.Type;

export const UpdateBucketMetadataJournalTableConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      JournalTableConfiguration: JournalTableConfigurationUpdates,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  );

export type UpdateBucketMetadataJournalTableConfigurationRequest =
  typeof UpdateBucketMetadataJournalTableConfigurationRequest.Type;

export const MetadataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JournalTableConfiguration: JournalTableConfiguration,
    InventoryTableConfiguration: optionalKey(InventoryTableConfiguration),
    AnnotationTableConfiguration: optionalKey(AnnotationTableConfiguration),
  }).annotate({ identifier: "MetadataConfiguration" }),
);

export type MetadataConfiguration = typeof MetadataConfiguration.Type;

export const MetadataConfigurationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DestinationResult: DestinationResult,
      JournalTableConfigurationResult: optionalKey(
        JournalTableConfigurationResult,
      ),
      InventoryTableConfigurationResult: optionalKey(
        InventoryTableConfigurationResult,
      ),
      AnnotationTableConfigurationResult: optionalKey(
        AnnotationTableConfigurationResult,
      ),
    }).annotate({ identifier: "MetadataConfigurationResult" }),
);

export type MetadataConfigurationResult =
  typeof MetadataConfigurationResult.Type;

export const ServerSideEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Rules: awsXmlList(Schema_Array(ServerSideEncryptionRule)),
      }).annotate({ identifier: "ServerSideEncryptionConfiguration" }),
      {
        Rules: "Rule",
      },
    ),
  );

export type ServerSideEncryptionConfiguration =
  typeof ServerSideEncryptionConfiguration.Type;

export const LoggingEnabled = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetBucket: Schema_String,
    TargetGrants: optionalKey(awsXmlList(Schema_Array(TargetGrant), "Grant")),
    TargetPrefix: Schema_String,
    TargetObjectKeyFormat: optionalKey(TargetObjectKeyFormat),
  }).annotate({ identifier: "LoggingEnabled" }),
);

export type LoggingEnabled = typeof LoggingEnabled.Type;

export const InventoryDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketDestination: InventoryS3BucketDestination,
  }).annotate({ identifier: "InventoryDestination" }),
);

export type InventoryDestination = typeof InventoryDestination.Type;

export const NotificationConfigurationFilter = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Key: optionalKey(S3KeyFilter),
      }).annotate({ identifier: "NotificationConfigurationFilter" }),
      {
        Key: "S3Key",
      },
    ),
);

export type NotificationConfigurationFilter =
  typeof NotificationConfigurationFilter.Type;

export const StorageClassAnalysisDataExport = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OutputSchemaVersion: StorageClassAnalysisSchemaVersion,
      Destination: AnalyticsExportDestination,
    }).annotate({ identifier: "StorageClassAnalysisDataExport" }),
);

export type StorageClassAnalysisDataExport =
  typeof StorageClassAnalysisDataExport.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Account: optionalKey(Schema_String),
    StorageClass: optionalKey(StorageClass),
    AccessControlTranslation: optionalKey(AccessControlTranslation),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    ReplicationTime: optionalKey(ReplicationTime),
    Metrics: optionalKey(Metrics),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const GetBucketIntelligentTieringConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        IntelligentTieringConfiguration: optionalKey(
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
      Struct({
        IsTruncated: optionalKey(Schema_Boolean),
        ContinuationToken: optionalKey(Schema_String),
        NextContinuationToken: optionalKey(Schema_String),
        IntelligentTieringConfigurationList: optionalKey(
          awsXmlList(Schema_Array(IntelligentTieringConfiguration)),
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
    Struct({
      Bucket: Schema_String,
      Id: Schema_String,
      ExpectedBucketOwner: optionalKey(Schema_String),
      IntelligentTieringConfiguration: IntelligentTieringConfiguration,
    }),
  );

export type PutBucketIntelligentTieringConfigurationRequest =
  typeof PutBucketIntelligentTieringConfigurationRequest.Type;

export const GetBucketLifecycleConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Rules: optionalKey(awsXmlList(Schema_Array(LifecycleRule))),
        TransitionDefaultMinimumObjectSize: optionalKey(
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
      Struct({
        Rules: awsXmlList(Schema_Array(LifecycleRule)),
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
      Struct({
        MetricsConfiguration: optionalKey(MetricsConfiguration),
      }),
    ),
  );

export type GetBucketMetricsConfigurationOutput =
  typeof GetBucketMetricsConfigurationOutput.Type;

export const ListBucketMetricsConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        IsTruncated: optionalKey(Schema_Boolean),
        ContinuationToken: optionalKey(Schema_String),
        NextContinuationToken: optionalKey(Schema_String),
        MetricsConfigurationList: optionalKey(
          awsXmlList(Schema_Array(MetricsConfiguration)),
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
    Struct({
      Bucket: Schema_String,
      Id: Schema_String,
      MetricsConfiguration: MetricsConfiguration,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  );

export type PutBucketMetricsConfigurationRequest =
  typeof PutBucketMetricsConfigurationRequest.Type;

export const ReplicationRuleFilter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Prefix: optionalKey(Schema_String),
      Tag: optionalKey(Tag),
      And: optionalKey(ReplicationRuleAndOperator),
      Not: optionalKey(ReplicationRuleNotOperator),
    }).annotate({ identifier: "ReplicationRuleFilter" }),
  ),
);

export type ReplicationRuleFilter = typeof ReplicationRuleFilter.Type;

export const PutBucketWebsiteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    WebsiteConfiguration: WebsiteConfiguration,
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutBucketWebsiteRequest = typeof PutBucketWebsiteRequest.Type;

export const GetObjectLockConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ObjectLockConfiguration: optionalKey(ObjectLockConfiguration),
      }),
    ),
  );

export type GetObjectLockConfigurationOutput =
  typeof GetObjectLockConfigurationOutput.Type;

export const PutObjectLockConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ObjectLockConfiguration: optionalKey(ObjectLockConfiguration),
      RequestPayer: optionalKey(RequestPayer),
      Token: optionalKey(Schema_String),
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  );

export type PutObjectLockConfigurationRequest =
  typeof PutObjectLockConfigurationRequest.Type;

export const PutBucketAclRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACL: optionalKey(BucketCannedACL),
    AccessControlPolicy: optionalKey(AccessControlPolicy),
    Bucket: Schema_String,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    GrantFullControl: optionalKey(Schema_String),
    GrantRead: optionalKey(Schema_String),
    GrantReadACP: optionalKey(Schema_String),
    GrantWrite: optionalKey(Schema_String),
    GrantWriteACP: optionalKey(Schema_String),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutBucketAclRequest = typeof PutBucketAclRequest.Type;

export const PutObjectAclRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACL: optionalKey(ObjectCannedACL),
    AccessControlPolicy: optionalKey(AccessControlPolicy),
    Bucket: Schema_String,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    GrantFullControl: optionalKey(Schema_String),
    GrantRead: optionalKey(Schema_String),
    GrantReadACP: optionalKey(Schema_String),
    GrantWrite: optionalKey(Schema_String),
    GrantWriteACP: optionalKey(Schema_String),
    Key: Schema_String.check(isMinLength(1)),
    RequestPayer: optionalKey(RequestPayer),
    VersionId: optionalKey(Schema_String),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutObjectAclRequest = typeof PutObjectAclRequest.Type;

export const OutputLocation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      S3: optionalKey(S3Location),
    }).annotate({ identifier: "OutputLocation" }),
  ),
);

export type OutputLocation = typeof OutputLocation.Type;

export const CreateBucketMetadataConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      MetadataConfiguration: MetadataConfiguration,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  );

export type CreateBucketMetadataConfigurationRequest =
  typeof CreateBucketMetadataConfigurationRequest.Type;

export const GetBucketMetadataConfigurationResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetadataConfigurationResult: MetadataConfigurationResult,
    }).annotate({ identifier: "GetBucketMetadataConfigurationResult" }),
  );

export type GetBucketMetadataConfigurationResult =
  typeof GetBucketMetadataConfigurationResult.Type;

export const GetBucketEncryptionOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ServerSideEncryptionConfiguration: optionalKey(
        ServerSideEncryptionConfiguration,
      ),
    }),
  ),
);

export type GetBucketEncryptionOutput = typeof GetBucketEncryptionOutput.Type;

export const PutBucketEncryptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ServerSideEncryptionConfiguration: ServerSideEncryptionConfiguration,
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutBucketEncryptionRequest = typeof PutBucketEncryptionRequest.Type;

export const GetBucketLoggingOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LoggingEnabled: optionalKey(LoggingEnabled),
    }),
  ),
);

export type GetBucketLoggingOutput = typeof GetBucketLoggingOutput.Type;

export const BucketLoggingStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LoggingEnabled: optionalKey(LoggingEnabled),
    }).annotate({ identifier: "BucketLoggingStatus" }),
  ),
);

export type BucketLoggingStatus = typeof BucketLoggingStatus.Type;

export const InventoryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Destination: InventoryDestination,
    IsEnabled: Schema_Boolean,
    Filter: optionalKey(InventoryFilter),
    Id: Schema_String,
    IncludedObjectVersions: InventoryIncludedObjectVersions,
    OptionalFields: optionalKey(
      awsXmlList(Schema_Array(InventoryOptionalField), "Field"),
    ),
    Schedule: InventorySchedule,
  }).annotate({ identifier: "InventoryConfiguration" }),
);

export type InventoryConfiguration = typeof InventoryConfiguration.Type;

export const TopicConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Id: optionalKey(Schema_String),
      TopicArn: Schema_String,
      Events: awsXmlList(Schema_Array(Event)),
      Filter: optionalKey(NotificationConfigurationFilter),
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
    Struct({
      Id: optionalKey(Schema_String),
      QueueArn: Schema_String,
      Events: awsXmlList(Schema_Array(Event)),
      Filter: optionalKey(NotificationConfigurationFilter),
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
      Struct({
        Id: optionalKey(Schema_String),
        LambdaFunctionArn: Schema_String,
        Events: awsXmlList(Schema_Array(Event)),
        Filter: optionalKey(NotificationConfigurationFilter),
      }).annotate({ identifier: "LambdaFunctionConfiguration" }),
      {
        LambdaFunctionArn: "CloudFunction",
        Events: "Event",
      },
    ),
);

export type LambdaFunctionConfiguration =
  typeof LambdaFunctionConfiguration.Type;

export const StorageClassAnalysis = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DataExport: optionalKey(StorageClassAnalysisDataExport),
    }).annotate({ identifier: "StorageClassAnalysis" }),
  ),
);

export type StorageClassAnalysis = typeof StorageClassAnalysis.Type;

export const PutBucketLifecycleConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      LifecycleConfiguration: optionalKey(BucketLifecycleConfiguration),
      ExpectedBucketOwner: optionalKey(Schema_String),
      TransitionDefaultMinimumObjectSize: optionalKey(
        TransitionDefaultMinimumObjectSize,
      ),
    }),
  );

export type PutBucketLifecycleConfigurationRequest =
  typeof PutBucketLifecycleConfigurationRequest.Type;

export const ReplicationRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ID: optionalKey(Schema_String),
    Priority: optionalKey(Schema_Number.check(Schema_isFinite())),
    Prefix: optionalKey(Schema_String),
    Filter: optionalKey(ReplicationRuleFilter),
    Status: ReplicationRuleStatus,
    SourceSelectionCriteria: optionalKey(SourceSelectionCriteria),
    ExistingObjectReplication: optionalKey(ExistingObjectReplication),
    Destination: Destination,
    DeleteMarkerReplication: optionalKey(DeleteMarkerReplication),
  }).annotate({ identifier: "ReplicationRule" }),
);

export type ReplicationRule = typeof ReplicationRule.Type;

export const RestoreRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Days: optionalKey(Schema_Number.check(Schema_isFinite())),
      GlacierJobParameters: optionalKey(GlacierJobParameters),
      Type: optionalKey(RestoreRequestType),
      Tier: optionalKey(Tier),
      Description: optionalKey(Schema_String),
      SelectParameters: optionalKey(SelectParameters),
      OutputLocation: optionalKey(OutputLocation),
    }).annotate({ identifier: "RestoreRequest" }),
  ),
);

export type RestoreRequest = typeof RestoreRequest.Type;

export const GetBucketMetadataConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        GetBucketMetadataConfigurationResult: optionalKey(
          GetBucketMetadataConfigurationResult,
        ),
      }),
    ),
  );

export type GetBucketMetadataConfigurationOutput =
  typeof GetBucketMetadataConfigurationOutput.Type;

export const PutBucketLoggingRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    BucketLoggingStatus: BucketLoggingStatus,
    ContentMD5: optionalKey(Schema_String),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type PutBucketLoggingRequest = typeof PutBucketLoggingRequest.Type;

export const GetBucketInventoryConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        InventoryConfiguration: optionalKey(InventoryConfiguration),
      }),
    ),
  );

export type GetBucketInventoryConfigurationOutput =
  typeof GetBucketInventoryConfigurationOutput.Type;

export const ListBucketInventoryConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ContinuationToken: optionalKey(Schema_String),
        InventoryConfigurationList: optionalKey(
          awsXmlList(Schema_Array(InventoryConfiguration)),
        ),
        IsTruncated: optionalKey(Schema_Boolean),
        NextContinuationToken: optionalKey(Schema_String),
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
    Struct({
      Bucket: Schema_String,
      Id: Schema_String,
      InventoryConfiguration: InventoryConfiguration,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  );

export type PutBucketInventoryConfigurationRequest =
  typeof PutBucketInventoryConfigurationRequest.Type;

export const NotificationConfiguration1 = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TopicConfigurations: optionalKey(
        awsXmlList(Schema_Array(TopicConfiguration)),
      ),
      QueueConfigurations: optionalKey(
        awsXmlList(Schema_Array(QueueConfiguration)),
      ),
      LambdaFunctionConfigurations: optionalKey(
        awsXmlList(Schema_Array(LambdaFunctionConfiguration)),
      ),
      EventBridgeConfiguration: optionalKey(EventBridgeConfiguration),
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
    Struct({
      TopicConfigurations: optionalKey(
        awsXmlList(Schema_Array(TopicConfiguration)),
      ),
      QueueConfigurations: optionalKey(
        awsXmlList(Schema_Array(QueueConfiguration)),
      ),
      LambdaFunctionConfigurations: optionalKey(
        awsXmlList(Schema_Array(LambdaFunctionConfiguration)),
      ),
      EventBridgeConfiguration: optionalKey(EventBridgeConfiguration),
    }).annotate({ identifier: "NotificationConfiguration" }),
    {
      TopicConfigurations: "TopicConfiguration",
      QueueConfigurations: "QueueConfiguration",
      LambdaFunctionConfigurations: "CloudFunctionConfiguration",
    },
  ),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const AnalyticsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String,
    Filter: optionalKey(AnalyticsFilter),
    StorageClassAnalysis: StorageClassAnalysis,
  }).annotate({ identifier: "AnalyticsConfiguration" }),
);

export type AnalyticsConfiguration = typeof AnalyticsConfiguration.Type;

export const ReplicationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Role: Schema_String,
      Rules: awsXmlList(Schema_Array(ReplicationRule)),
    }).annotate({ identifier: "ReplicationConfiguration" }),
    {
      Rules: "Rule",
    },
  ),
);

export type ReplicationConfiguration = typeof ReplicationConfiguration.Type;

export const RestoreObjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: Schema_String,
    Key: Schema_String.check(isMinLength(1)),
    VersionId: optionalKey(Schema_String),
    RestoreRequest: optionalKey(RestoreRequest),
    RequestPayer: optionalKey(RequestPayer),
    ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
    ExpectedBucketOwner: optionalKey(Schema_String),
  }),
);

export type RestoreObjectRequest = typeof RestoreObjectRequest.Type;

export const PutBucketNotificationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Bucket: Schema_String,
      NotificationConfiguration: NotificationConfiguration,
      ExpectedBucketOwner: optionalKey(Schema_String),
      SkipDestinationValidation: optionalKey(Schema_Boolean),
    }),
  );

export type PutBucketNotificationConfigurationRequest =
  typeof PutBucketNotificationConfigurationRequest.Type;

export const GetBucketAnalyticsConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AnalyticsConfiguration: optionalKey(AnalyticsConfiguration),
      }),
    ),
  );

export type GetBucketAnalyticsConfigurationOutput =
  typeof GetBucketAnalyticsConfigurationOutput.Type;

export const ListBucketAnalyticsConfigurationsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        IsTruncated: optionalKey(Schema_Boolean),
        ContinuationToken: optionalKey(Schema_String),
        NextContinuationToken: optionalKey(Schema_String),
        AnalyticsConfigurationList: optionalKey(
          awsXmlList(Schema_Array(AnalyticsConfiguration)),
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
    Struct({
      Bucket: Schema_String,
      Id: Schema_String,
      AnalyticsConfiguration: AnalyticsConfiguration,
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
  );

export type PutBucketAnalyticsConfigurationRequest =
  typeof PutBucketAnalyticsConfigurationRequest.Type;

export const GetBucketReplicationOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ReplicationConfiguration: optionalKey(ReplicationConfiguration),
    }),
  ),
);

export type GetBucketReplicationOutput = typeof GetBucketReplicationOutput.Type;

export const PutBucketReplicationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Bucket: Schema_String,
      ContentMD5: optionalKey(Schema_String),
      ChecksumAlgorithm: optionalKey(ChecksumAlgorithm),
      ReplicationConfiguration: ReplicationConfiguration,
      Token: optionalKey(Schema_String),
      ExpectedBucketOwner: optionalKey(Schema_String),
    }),
);

export type PutBucketReplicationRequest =
  typeof PutBucketReplicationRequest.Type;
