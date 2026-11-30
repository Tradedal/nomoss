// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { AwsDownloadBody, awsRestXmlOutput } from "@nomoss/aws/http-operation";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";
import { XMLBuilder } from "fast-xml-parser";
import { s3Service } from "./service.js";

export type RequestPayer = "requester";

export const RequestPayer = Schema.Literal("requester").annotate({
  identifier: "RequestPayer",
});

export type RequestCharged = "requester";

export const RequestCharged = Schema.Literal("requester").annotate({
  identifier: "RequestCharged",
});

export type BucketCannedACL =
  | "private"
  | "public-read"
  | "public-read-write"
  | "authenticated-read";

export const BucketCannedACL = Schema.Literals([
  "private",
  "public-read",
  "public-read-write",
  "authenticated-read",
]).annotate({ identifier: "BucketCannedACL" });

export type BucketLocationConstraint =
  | "af-south-1"
  | "ap-east-1"
  | "ap-east-2"
  | "ap-northeast-1"
  | "ap-northeast-2"
  | "ap-northeast-3"
  | "ap-south-1"
  | "ap-south-2"
  | "ap-southeast-1"
  | "ap-southeast-2"
  | "ap-southeast-3"
  | "ap-southeast-4"
  | "ap-southeast-5"
  | "ap-southeast-6"
  | "ap-southeast-7"
  | "ca-central-1"
  | "ca-west-1"
  | "cn-north-1"
  | "cn-northwest-1"
  | "EU"
  | "eu-central-1"
  | "eu-central-2"
  | "eu-north-1"
  | "eu-south-1"
  | "eu-south-2"
  | "eu-west-1"
  | "eu-west-2"
  | "eu-west-3"
  | "il-central-1"
  | "me-central-1"
  | "me-south-1"
  | "mx-central-1"
  | "sa-east-1"
  | "us-east-2"
  | "us-gov-east-1"
  | "us-gov-west-1"
  | "us-west-1"
  | "us-west-2";

export const BucketLocationConstraint = Schema.Literals([
  "af-south-1",
  "ap-east-1",
  "ap-east-2",
  "ap-northeast-1",
  "ap-northeast-2",
  "ap-northeast-3",
  "ap-south-1",
  "ap-south-2",
  "ap-southeast-1",
  "ap-southeast-2",
  "ap-southeast-3",
  "ap-southeast-4",
  "ap-southeast-5",
  "ap-southeast-6",
  "ap-southeast-7",
  "ca-central-1",
  "ca-west-1",
  "cn-north-1",
  "cn-northwest-1",
  "EU",
  "eu-central-1",
  "eu-central-2",
  "eu-north-1",
  "eu-south-1",
  "eu-south-2",
  "eu-west-1",
  "eu-west-2",
  "eu-west-3",
  "il-central-1",
  "me-central-1",
  "me-south-1",
  "mx-central-1",
  "sa-east-1",
  "us-east-2",
  "us-gov-east-1",
  "us-gov-west-1",
  "us-west-1",
  "us-west-2",
]).annotate({ identifier: "BucketLocationConstraint" });

export type LocationType = "AvailabilityZone" | "LocalZone";

export const LocationType = Schema.Literals([
  "AvailabilityZone",
  "LocalZone",
]).annotate({ identifier: "LocationType" });

export type LocationInfo = {
  readonly Type?: LocationType;
  readonly Name?: string;
};

export const LocationInfo = Schema.Struct({
  Type: Schema.optionalKey(LocationType),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LocationInfo" });

export type DataRedundancy = "SingleAvailabilityZone" | "SingleLocalZone";

export const DataRedundancy = Schema.Literals([
  "SingleAvailabilityZone",
  "SingleLocalZone",
]).annotate({ identifier: "DataRedundancy" });

export type BucketType = "Directory";

export const BucketType = Schema.Literal("Directory").annotate({
  identifier: "BucketType",
});

export type BucketInfo = {
  readonly DataRedundancy?: DataRedundancy;
  readonly Type?: BucketType;
};

export const BucketInfo = Schema.Struct({
  DataRedundancy: Schema.optionalKey(DataRedundancy),
  Type: Schema.optionalKey(BucketType),
}).annotate({ identifier: "BucketInfo" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

export type CreateBucketConfiguration = {
  readonly LocationConstraint?: BucketLocationConstraint;
  readonly Location?: LocationInfo;
  readonly Bucket?: BucketInfo;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateBucketConfiguration = Schema.Struct({
  LocationConstraint: Schema.optionalKey(BucketLocationConstraint),
  Location: Schema.optionalKey(LocationInfo),
  Bucket: Schema.optionalKey(BucketInfo),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "CreateBucketConfiguration" });

export type ObjectOwnership =
  | "BucketOwnerPreferred"
  | "ObjectWriter"
  | "BucketOwnerEnforced";

export const ObjectOwnership = Schema.Literals([
  "BucketOwnerPreferred",
  "ObjectWriter",
  "BucketOwnerEnforced",
]).annotate({ identifier: "ObjectOwnership" });

export type BucketNamespace = "account-regional" | "global";

export const BucketNamespace = Schema.Literals([
  "account-regional",
  "global",
]).annotate({ identifier: "BucketNamespace" });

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

export type ExpirationState = "ENABLED" | "DISABLED";

export const ExpirationState = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ExpirationState" });

export type RecordExpiration = {
  readonly Expiration: ExpirationState;
  readonly Days?: number;
};

export const RecordExpiration = Schema.Struct({
  Expiration: ExpirationState,
  Days: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "RecordExpiration" });

export type TableSseAlgorithm = "aws:kms" | "AES256";

export const TableSseAlgorithm = Schema.Literals([
  "aws:kms",
  "AES256",
]).annotate({ identifier: "TableSseAlgorithm" });

export type MetadataTableEncryptionConfiguration = {
  readonly SseAlgorithm: TableSseAlgorithm;
  readonly KmsKeyArn?: string;
};

export const MetadataTableEncryptionConfiguration = Schema.Struct({
  SseAlgorithm: TableSseAlgorithm,
  KmsKeyArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetadataTableEncryptionConfiguration" });

export type JournalTableConfiguration = {
  readonly RecordExpiration: RecordExpiration;
  readonly EncryptionConfiguration?: MetadataTableEncryptionConfiguration;
};

export const JournalTableConfiguration = Schema.Struct({
  RecordExpiration: RecordExpiration,
  EncryptionConfiguration: Schema.optionalKey(
    MetadataTableEncryptionConfiguration,
  ),
}).annotate({ identifier: "JournalTableConfiguration" });

export type InventoryConfigurationState = "ENABLED" | "DISABLED";

export const InventoryConfigurationState = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "InventoryConfigurationState" });

export type InventoryTableConfiguration = {
  readonly ConfigurationState: InventoryConfigurationState;
  readonly EncryptionConfiguration?: MetadataTableEncryptionConfiguration;
};

export const InventoryTableConfiguration = Schema.Struct({
  ConfigurationState: InventoryConfigurationState,
  EncryptionConfiguration: Schema.optionalKey(
    MetadataTableEncryptionConfiguration,
  ),
}).annotate({ identifier: "InventoryTableConfiguration" });

export type AnnotationConfigurationState = "ENABLED" | "DISABLED";

export const AnnotationConfigurationState = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "AnnotationConfigurationState" });

export type AnnotationTableConfiguration = {
  readonly ConfigurationState: AnnotationConfigurationState;
  readonly EncryptionConfiguration?: MetadataTableEncryptionConfiguration;
  readonly Role?: string;
};

export const AnnotationTableConfiguration = Schema.Struct({
  ConfigurationState: AnnotationConfigurationState,
  EncryptionConfiguration: Schema.optionalKey(
    MetadataTableEncryptionConfiguration,
  ),
  Role: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AnnotationTableConfiguration" });

export type MetadataConfiguration = {
  readonly JournalTableConfiguration: JournalTableConfiguration;
  readonly InventoryTableConfiguration?: InventoryTableConfiguration;
  readonly AnnotationTableConfiguration?: AnnotationTableConfiguration;
};

export const MetadataConfiguration = Schema.Struct({
  JournalTableConfiguration: JournalTableConfiguration,
  InventoryTableConfiguration: Schema.optionalKey(InventoryTableConfiguration),
  AnnotationTableConfiguration: Schema.optionalKey(
    AnnotationTableConfiguration,
  ),
}).annotate({ identifier: "MetadataConfiguration" });

export type S3TablesDestination = {
  readonly TableBucketArn: string;
  readonly TableName: string;
};

export const S3TablesDestination = Schema.Struct({
  TableBucketArn: Schema.String,
  TableName: Schema.String,
}).annotate({ identifier: "S3TablesDestination" });

export type MetadataTableConfiguration = {
  readonly S3TablesDestination: S3TablesDestination;
};

export const MetadataTableConfiguration = Schema.Struct({
  S3TablesDestination: S3TablesDestination,
}).annotate({ identifier: "MetadataTableConfiguration" });

export type BucketAbacStatus = "Enabled" | "Disabled";

export const BucketAbacStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "BucketAbacStatus" });

export type AbacStatus = { readonly Status?: BucketAbacStatus };

export const AbacStatus = Schema.Struct({
  Status: Schema.optionalKey(BucketAbacStatus),
}).annotate({ identifier: "AbacStatus" });

export type BucketAccelerateStatus = "Enabled" | "Suspended";

export const BucketAccelerateStatus = Schema.Literals([
  "Enabled",
  "Suspended",
]).annotate({ identifier: "BucketAccelerateStatus" });

export type Owner = { readonly DisplayName?: string; readonly ID?: string };

export const Owner = Schema.Struct({
  DisplayName: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Owner" });

export type Type = "CanonicalUser" | "AmazonCustomerByEmail" | "Group";

export const Type = Schema.Literals([
  "CanonicalUser",
  "AmazonCustomerByEmail",
  "Group",
]).annotate({ identifier: "Type" });

export type Grantee = {
  readonly DisplayName?: string;
  readonly EmailAddress?: string;
  readonly ID?: string;
  readonly URI?: string;
  readonly Type: Type;
};

export const Grantee = Schema.Struct({
  DisplayName: Schema.optionalKey(Schema.String),
  EmailAddress: Schema.optionalKey(Schema.String),
  ID: Schema.optionalKey(Schema.String),
  URI: Schema.optionalKey(Schema.String),
  Type: Type,
}).annotate({ identifier: "Grantee" });

export type Permission =
  | "FULL_CONTROL"
  | "WRITE"
  | "WRITE_ACP"
  | "READ"
  | "READ_ACP";

export const Permission = Schema.Literals([
  "FULL_CONTROL",
  "WRITE",
  "WRITE_ACP",
  "READ",
  "READ_ACP",
]).annotate({ identifier: "Permission" });

export type Grant = {
  readonly Grantee?: Grantee;
  readonly Permission?: Permission;
};

export const Grant = Schema.Struct({
  Grantee: Schema.optionalKey(Grantee),
  Permission: Schema.optionalKey(Permission),
}).annotate({ identifier: "Grant" });

export type AnalyticsAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const AnalyticsAndOperator = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "AnalyticsAndOperator" });

export type AnalyticsFilter =
  | { readonly Prefix: string }
  | { readonly Tag: Tag }
  | { readonly And: AnalyticsAndOperator };

export const AnalyticsFilter = Schema.Union(
  [
    Schema.Struct({ Prefix: Schema.String }).annotate({ title: "Prefix" }),
    Schema.Struct({ Tag: Tag }).annotate({ title: "Tag" }),
    Schema.Struct({ And: AnalyticsAndOperator }).annotate({ title: "And" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AnalyticsFilter" });

export type StorageClassAnalysisSchemaVersion = "V_1";

export const StorageClassAnalysisSchemaVersion = Schema.Literal("V_1").annotate(
  { identifier: "StorageClassAnalysisSchemaVersion" },
);

export type AnalyticsS3ExportFileFormat = "CSV";

export const AnalyticsS3ExportFileFormat = Schema.Literal("CSV").annotate({
  identifier: "AnalyticsS3ExportFileFormat",
});

export type AnalyticsS3BucketDestination = {
  readonly Format: AnalyticsS3ExportFileFormat;
  readonly BucketAccountId?: string;
  readonly Bucket: string;
  readonly Prefix?: string;
};

export const AnalyticsS3BucketDestination = Schema.Struct({
  Format: AnalyticsS3ExportFileFormat,
  BucketAccountId: Schema.optionalKey(Schema.String),
  Bucket: Schema.String,
  Prefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AnalyticsS3BucketDestination" });

export type AnalyticsExportDestination = {
  readonly S3BucketDestination: AnalyticsS3BucketDestination;
};

export const AnalyticsExportDestination = Schema.Struct({
  S3BucketDestination: AnalyticsS3BucketDestination,
}).annotate({ identifier: "AnalyticsExportDestination" });

export type StorageClassAnalysisDataExport = {
  readonly OutputSchemaVersion: StorageClassAnalysisSchemaVersion;
  readonly Destination: AnalyticsExportDestination;
};

export const StorageClassAnalysisDataExport = Schema.Struct({
  OutputSchemaVersion: StorageClassAnalysisSchemaVersion,
  Destination: AnalyticsExportDestination,
}).annotate({ identifier: "StorageClassAnalysisDataExport" });

export type StorageClassAnalysis = {
  readonly DataExport?: StorageClassAnalysisDataExport;
};

export const StorageClassAnalysis = Schema.Struct({
  DataExport: Schema.optionalKey(StorageClassAnalysisDataExport),
}).annotate({ identifier: "StorageClassAnalysis" });

export type AnalyticsConfiguration = {
  readonly Id: string;
  readonly Filter?: AnalyticsFilter;
  readonly StorageClassAnalysis: StorageClassAnalysis;
};

export const AnalyticsConfiguration = Schema.Struct({
  Id: Schema.String,
  Filter: Schema.optionalKey(AnalyticsFilter),
  StorageClassAnalysis: StorageClassAnalysis,
}).annotate({ identifier: "AnalyticsConfiguration" });

export type CORSRule = {
  readonly ID?: string;
  readonly AllowedHeaders?: globalThis.ReadonlyArray<string>;
  readonly AllowedMethods: globalThis.ReadonlyArray<string>;
  readonly AllowedOrigins: globalThis.ReadonlyArray<string>;
  readonly ExposeHeaders?: globalThis.ReadonlyArray<string>;
  readonly MaxAgeSeconds?: number;
};

export const CORSRule = Schema.Struct({
  ID: Schema.optionalKey(Schema.String),
  AllowedHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
  AllowedMethods: Schema.Array(Schema.String),
  AllowedOrigins: Schema.Array(Schema.String),
  ExposeHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
  MaxAgeSeconds: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "CORSRule" });

export type ServerSideEncryption =
  | "AES256"
  | "aws:fsx"
  | "aws:backup"
  | "aws:kms"
  | "aws:kms:dsse";

export const ServerSideEncryption = Schema.Literals([
  "AES256",
  "aws:fsx",
  "aws:backup",
  "aws:kms",
  "aws:kms:dsse",
]).annotate({ identifier: "ServerSideEncryption" });

export type ServerSideEncryptionByDefault = {
  readonly SSEAlgorithm: ServerSideEncryption;
  readonly KMSMasterKeyID?: string;
};

export const ServerSideEncryptionByDefault = Schema.Struct({
  SSEAlgorithm: ServerSideEncryption,
  KMSMasterKeyID: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
}).annotate({ identifier: "ServerSideEncryptionByDefault" });

export type EncryptionType = "NONE" | "SSE-C";

export const EncryptionType = Schema.Literals(["NONE", "SSE-C"]).annotate({
  identifier: "EncryptionType",
});

export type BlockedEncryptionTypes = {
  readonly EncryptionType?: globalThis.ReadonlyArray<EncryptionType>;
};

export const BlockedEncryptionTypes = Schema.Struct({
  EncryptionType: Schema.optionalKey(Schema.Array(EncryptionType)),
}).annotate({ identifier: "BlockedEncryptionTypes" });

export type ServerSideEncryptionRule = {
  readonly ApplyServerSideEncryptionByDefault?: ServerSideEncryptionByDefault;
  readonly BucketKeyEnabled?: boolean;
  readonly BlockedEncryptionTypes?: BlockedEncryptionTypes;
};

export const ServerSideEncryptionRule = Schema.Struct({
  ApplyServerSideEncryptionByDefault: Schema.optionalKey(
    ServerSideEncryptionByDefault,
  ),
  BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
  BlockedEncryptionTypes: Schema.optionalKey(BlockedEncryptionTypes),
}).annotate({ identifier: "ServerSideEncryptionRule" });

export type ServerSideEncryptionConfiguration = {
  readonly Rules: globalThis.ReadonlyArray<ServerSideEncryptionRule>;
};

export const ServerSideEncryptionConfiguration = Schema.Struct({
  Rules: Schema.Array(ServerSideEncryptionRule),
}).annotate({ identifier: "ServerSideEncryptionConfiguration" });

export type IntelligentTieringAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const IntelligentTieringAndOperator = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "IntelligentTieringAndOperator" });

export type IntelligentTieringFilter = {
  readonly Prefix?: string;
  readonly Tag?: Tag;
  readonly And?: IntelligentTieringAndOperator;
};

export const IntelligentTieringFilter = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String),
  Tag: Schema.optionalKey(Tag),
  And: Schema.optionalKey(IntelligentTieringAndOperator),
}).annotate({ identifier: "IntelligentTieringFilter" });

export type IntelligentTieringStatus = "Enabled" | "Disabled";

export const IntelligentTieringStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "IntelligentTieringStatus" });

export type IntelligentTieringAccessTier =
  | "ARCHIVE_ACCESS"
  | "DEEP_ARCHIVE_ACCESS";

export const IntelligentTieringAccessTier = Schema.Literals([
  "ARCHIVE_ACCESS",
  "DEEP_ARCHIVE_ACCESS",
]).annotate({ identifier: "IntelligentTieringAccessTier" });

export type Tiering = {
  readonly Days: number;
  readonly AccessTier: IntelligentTieringAccessTier;
};

export const Tiering = Schema.Struct({
  Days: Schema.Finite,
  AccessTier: IntelligentTieringAccessTier,
}).annotate({ identifier: "Tiering" });

export type IntelligentTieringConfiguration = {
  readonly Id: string;
  readonly Filter?: IntelligentTieringFilter;
  readonly Status: IntelligentTieringStatus;
  readonly Tierings: globalThis.ReadonlyArray<Tiering>;
};

export const IntelligentTieringConfiguration = Schema.Struct({
  Id: Schema.String,
  Filter: Schema.optionalKey(IntelligentTieringFilter),
  Status: IntelligentTieringStatus,
  Tierings: Schema.Array(Tiering),
}).annotate({ identifier: "IntelligentTieringConfiguration" });

export type InventoryFormat = "CSV" | "ORC" | "Parquet";

export const InventoryFormat = Schema.Literals([
  "CSV",
  "ORC",
  "Parquet",
]).annotate({ identifier: "InventoryFormat" });

export type SSES3 = { readonly [x: string]: Schema.Json };

export const SSES3 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "SSES3" });

export type SSEKMS = { readonly KeyId: string };

export const SSEKMS = Schema.Struct({
  KeyId: Schema.String.annotate({ format: "password" }),
}).annotate({ identifier: "SSEKMS" });

export type InventoryEncryption = {
  readonly SSES3?: SSES3;
  readonly SSEKMS?: SSEKMS;
};

export const InventoryEncryption = Schema.Struct({
  SSES3: Schema.optionalKey(SSES3),
  SSEKMS: Schema.optionalKey(SSEKMS),
}).annotate({ identifier: "InventoryEncryption" });

export type InventoryS3BucketDestination = {
  readonly AccountId?: string;
  readonly Bucket: string;
  readonly Format: InventoryFormat;
  readonly Prefix?: string;
  readonly Encryption?: InventoryEncryption;
};

export const InventoryS3BucketDestination = Schema.Struct({
  AccountId: Schema.optionalKey(Schema.String),
  Bucket: Schema.String,
  Format: InventoryFormat,
  Prefix: Schema.optionalKey(Schema.String),
  Encryption: Schema.optionalKey(InventoryEncryption),
}).annotate({ identifier: "InventoryS3BucketDestination" });

export type InventoryDestination = {
  readonly S3BucketDestination: InventoryS3BucketDestination;
};

export const InventoryDestination = Schema.Struct({
  S3BucketDestination: InventoryS3BucketDestination,
}).annotate({ identifier: "InventoryDestination" });

export type InventoryFilter = { readonly Prefix: string };

export const InventoryFilter = Schema.Struct({
  Prefix: Schema.String,
}).annotate({ identifier: "InventoryFilter" });

export type InventoryIncludedObjectVersions = "All" | "Current";

export const InventoryIncludedObjectVersions = Schema.Literals([
  "All",
  "Current",
]).annotate({ identifier: "InventoryIncludedObjectVersions" });

export type InventoryOptionalField =
  | "Size"
  | "LastModifiedDate"
  | "StorageClass"
  | "ETag"
  | "IsMultipartUploaded"
  | "ReplicationStatus"
  | "EncryptionStatus"
  | "ObjectLockRetainUntilDate"
  | "ObjectLockMode"
  | "ObjectLockLegalHoldStatus"
  | "ObjectLockEventHoldStatus"
  | "ObjectLockEventHoldDuration"
  | "IntelligentTieringAccessTier"
  | "BucketKeyStatus"
  | "ChecksumAlgorithm"
  | "ObjectAccessControlList"
  | "ObjectOwner"
  | "LifecycleExpirationDate"
  | "IntelligentTieringReferenceDate";

export const InventoryOptionalField = Schema.Literals([
  "Size",
  "LastModifiedDate",
  "StorageClass",
  "ETag",
  "IsMultipartUploaded",
  "ReplicationStatus",
  "EncryptionStatus",
  "ObjectLockRetainUntilDate",
  "ObjectLockMode",
  "ObjectLockLegalHoldStatus",
  "ObjectLockEventHoldStatus",
  "ObjectLockEventHoldDuration",
  "IntelligentTieringAccessTier",
  "BucketKeyStatus",
  "ChecksumAlgorithm",
  "ObjectAccessControlList",
  "ObjectOwner",
  "LifecycleExpirationDate",
  "IntelligentTieringReferenceDate",
]).annotate({ identifier: "InventoryOptionalField" });

export type InventoryFrequency = "Daily" | "Weekly";

export const InventoryFrequency = Schema.Literals(["Daily", "Weekly"]).annotate(
  { identifier: "InventoryFrequency" },
);

export type InventorySchedule = { readonly Frequency: InventoryFrequency };

export const InventorySchedule = Schema.Struct({
  Frequency: InventoryFrequency,
}).annotate({ identifier: "InventorySchedule" });

export type InventoryConfiguration = {
  readonly Destination: InventoryDestination;
  readonly IsEnabled: boolean;
  readonly Filter?: InventoryFilter;
  readonly Id: string;
  readonly IncludedObjectVersions: InventoryIncludedObjectVersions;
  readonly OptionalFields?: globalThis.ReadonlyArray<InventoryOptionalField>;
  readonly Schedule: InventorySchedule;
};

export const InventoryConfiguration = Schema.Struct({
  Destination: InventoryDestination,
  IsEnabled: Schema.Boolean,
  Filter: Schema.optionalKey(InventoryFilter),
  Id: Schema.String,
  IncludedObjectVersions: InventoryIncludedObjectVersions,
  OptionalFields: Schema.optionalKey(Schema.Array(InventoryOptionalField)),
  Schedule: InventorySchedule,
}).annotate({ identifier: "InventoryConfiguration" });

export type LifecycleExpiration = {
  readonly Date?: string;
  readonly Days?: number;
  readonly ExpiredObjectDeleteMarker?: boolean;
};

export const LifecycleExpiration = Schema.Struct({
  Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  Days: Schema.optionalKey(Schema.Finite),
  ExpiredObjectDeleteMarker: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "LifecycleExpiration" });

export type LifecycleRuleAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ObjectSizeGreaterThan?: number;
  readonly ObjectSizeLessThan?: number;
};

export const LifecycleRuleAndOperator = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  ObjectSizeGreaterThan: Schema.optionalKey(Schema.Finite),
  ObjectSizeLessThan: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "LifecycleRuleAndOperator" });

export type LifecycleRuleFilter = {
  readonly Prefix?: string;
  readonly Tag?: Tag;
  readonly ObjectSizeGreaterThan?: number;
  readonly ObjectSizeLessThan?: number;
  readonly And?: LifecycleRuleAndOperator;
};

export const LifecycleRuleFilter = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String),
  Tag: Schema.optionalKey(Tag),
  ObjectSizeGreaterThan: Schema.optionalKey(Schema.Finite),
  ObjectSizeLessThan: Schema.optionalKey(Schema.Finite),
  And: Schema.optionalKey(LifecycleRuleAndOperator),
}).annotate({ identifier: "LifecycleRuleFilter" });

export type ExpirationStatus = "Enabled" | "Disabled";

export const ExpirationStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ExpirationStatus" });

export type TransitionStorageClass =
  | "GLACIER"
  | "STANDARD_IA"
  | "ONEZONE_IA"
  | "INTELLIGENT_TIERING"
  | "DEEP_ARCHIVE"
  | "GLACIER_IR";

export const TransitionStorageClass = Schema.Literals([
  "GLACIER",
  "STANDARD_IA",
  "ONEZONE_IA",
  "INTELLIGENT_TIERING",
  "DEEP_ARCHIVE",
  "GLACIER_IR",
]).annotate({ identifier: "TransitionStorageClass" });

export type Transition = {
  readonly Date?: string;
  readonly Days?: number;
  readonly StorageClass?: TransitionStorageClass;
};

export const Transition = Schema.Struct({
  Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
  Days: Schema.optionalKey(Schema.Finite),
  StorageClass: Schema.optionalKey(TransitionStorageClass),
}).annotate({ identifier: "Transition" });

export type NoncurrentVersionTransition = {
  readonly NoncurrentDays?: number;
  readonly StorageClass?: TransitionStorageClass;
  readonly NewerNoncurrentVersions?: number;
};

export const NoncurrentVersionTransition = Schema.Struct({
  NoncurrentDays: Schema.optionalKey(Schema.Finite),
  StorageClass: Schema.optionalKey(TransitionStorageClass),
  NewerNoncurrentVersions: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "NoncurrentVersionTransition" });

export type NoncurrentVersionExpiration = {
  readonly NoncurrentDays?: number;
  readonly NewerNoncurrentVersions?: number;
};

export const NoncurrentVersionExpiration = Schema.Struct({
  NoncurrentDays: Schema.optionalKey(Schema.Finite),
  NewerNoncurrentVersions: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "NoncurrentVersionExpiration" });

export type AbortIncompleteMultipartUpload = {
  readonly DaysAfterInitiation?: number;
};

export const AbortIncompleteMultipartUpload = Schema.Struct({
  DaysAfterInitiation: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "AbortIncompleteMultipartUpload" });

export type LifecycleRule = {
  readonly Expiration?: LifecycleExpiration;
  readonly ID?: string;
  readonly Prefix?: string;
  readonly Filter?: LifecycleRuleFilter;
  readonly Status: ExpirationStatus;
  readonly Transitions?: globalThis.ReadonlyArray<Transition>;
  readonly NoncurrentVersionTransitions?: globalThis.ReadonlyArray<NoncurrentVersionTransition>;
  readonly NoncurrentVersionExpiration?: NoncurrentVersionExpiration;
  readonly AbortIncompleteMultipartUpload?: AbortIncompleteMultipartUpload;
};

export const LifecycleRule = Schema.Struct({
  Expiration: Schema.optionalKey(LifecycleExpiration),
  ID: Schema.optionalKey(Schema.String),
  Prefix: Schema.optionalKey(Schema.String),
  Filter: Schema.optionalKey(LifecycleRuleFilter),
  Status: ExpirationStatus,
  Transitions: Schema.optionalKey(Schema.Array(Transition)),
  NoncurrentVersionTransitions: Schema.optionalKey(
    Schema.Array(NoncurrentVersionTransition),
  ),
  NoncurrentVersionExpiration: Schema.optionalKey(NoncurrentVersionExpiration),
  AbortIncompleteMultipartUpload: Schema.optionalKey(
    AbortIncompleteMultipartUpload,
  ),
}).annotate({ identifier: "LifecycleRule" });

export type TransitionDefaultMinimumObjectSize =
  | "varies_by_storage_class"
  | "all_storage_classes_128K";

export const TransitionDefaultMinimumObjectSize = Schema.Literals([
  "varies_by_storage_class",
  "all_storage_classes_128K",
]).annotate({ identifier: "TransitionDefaultMinimumObjectSize" });

export type BucketLogsPermission = "FULL_CONTROL" | "READ" | "WRITE";

export const BucketLogsPermission = Schema.Literals([
  "FULL_CONTROL",
  "READ",
  "WRITE",
]).annotate({ identifier: "BucketLogsPermission" });

export type TargetGrant = {
  readonly Grantee?: Grantee;
  readonly Permission?: BucketLogsPermission;
};

export const TargetGrant = Schema.Struct({
  Grantee: Schema.optionalKey(Grantee),
  Permission: Schema.optionalKey(BucketLogsPermission),
}).annotate({ identifier: "TargetGrant" });

export type SimplePrefix = { readonly [x: string]: Schema.Json };

export const SimplePrefix = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "SimplePrefix" });

export type PartitionDateSource = "EventTime" | "DeliveryTime";

export const PartitionDateSource = Schema.Literals([
  "EventTime",
  "DeliveryTime",
]).annotate({ identifier: "PartitionDateSource" });

export type PartitionedPrefix = {
  readonly PartitionDateSource?: PartitionDateSource;
};

export const PartitionedPrefix = Schema.Struct({
  PartitionDateSource: Schema.optionalKey(PartitionDateSource),
}).annotate({ identifier: "PartitionedPrefix" });

export type TargetObjectKeyFormat = {
  readonly SimplePrefix?: SimplePrefix;
  readonly PartitionedPrefix?: PartitionedPrefix;
};

export const TargetObjectKeyFormat = Schema.Struct({
  SimplePrefix: Schema.optionalKey(SimplePrefix),
  PartitionedPrefix: Schema.optionalKey(PartitionedPrefix),
}).annotate({ identifier: "TargetObjectKeyFormat" });

export type LoggingEnabled = {
  readonly TargetBucket: string;
  readonly TargetGrants?: globalThis.ReadonlyArray<TargetGrant>;
  readonly TargetPrefix: string;
  readonly TargetObjectKeyFormat?: TargetObjectKeyFormat;
};

export const LoggingEnabled = Schema.Struct({
  TargetBucket: Schema.String,
  TargetGrants: Schema.optionalKey(Schema.Array(TargetGrant)),
  TargetPrefix: Schema.String,
  TargetObjectKeyFormat: Schema.optionalKey(TargetObjectKeyFormat),
}).annotate({ identifier: "LoggingEnabled" });

export type S3TablesBucketType = "aws" | "customer";

export const S3TablesBucketType = Schema.Literals(["aws", "customer"]).annotate(
  { identifier: "S3TablesBucketType" },
);

export type DestinationResult = {
  readonly TableBucketType?: S3TablesBucketType;
  readonly TableBucketArn?: string;
  readonly TableNamespace?: string;
};

export const DestinationResult = Schema.Struct({
  TableBucketType: Schema.optionalKey(S3TablesBucketType),
  TableBucketArn: Schema.optionalKey(Schema.String),
  TableNamespace: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DestinationResult" });

export type ErrorDetails = {
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const ErrorDetails = Schema.Struct({
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ErrorDetails" });

export type JournalTableConfigurationResult = {
  readonly TableStatus: string;
  readonly Error?: ErrorDetails;
  readonly TableName: string;
  readonly TableArn?: string;
  readonly RecordExpiration: RecordExpiration;
};

export const JournalTableConfigurationResult = Schema.Struct({
  TableStatus: Schema.String,
  Error: Schema.optionalKey(ErrorDetails),
  TableName: Schema.String,
  TableArn: Schema.optionalKey(Schema.String),
  RecordExpiration: RecordExpiration,
}).annotate({ identifier: "JournalTableConfigurationResult" });

export type InventoryTableConfigurationResult = {
  readonly ConfigurationState: InventoryConfigurationState;
  readonly TableStatus?: string;
  readonly Error?: ErrorDetails;
  readonly TableName?: string;
  readonly TableArn?: string;
};

export const InventoryTableConfigurationResult = Schema.Struct({
  ConfigurationState: InventoryConfigurationState,
  TableStatus: Schema.optionalKey(Schema.String),
  Error: Schema.optionalKey(ErrorDetails),
  TableName: Schema.optionalKey(Schema.String),
  TableArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InventoryTableConfigurationResult" });

export type AnnotationTableConfigurationResult = {
  readonly ConfigurationState: AnnotationConfigurationState;
  readonly TableStatus?: string;
  readonly Error?: ErrorDetails;
  readonly TableName?: string;
  readonly TableArn?: string;
  readonly Role?: string;
};

export const AnnotationTableConfigurationResult = Schema.Struct({
  ConfigurationState: AnnotationConfigurationState,
  TableStatus: Schema.optionalKey(Schema.String),
  Error: Schema.optionalKey(ErrorDetails),
  TableName: Schema.optionalKey(Schema.String),
  TableArn: Schema.optionalKey(Schema.String),
  Role: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AnnotationTableConfigurationResult" });

export type MetadataConfigurationResult = {
  readonly DestinationResult: DestinationResult;
  readonly JournalTableConfigurationResult?: JournalTableConfigurationResult;
  readonly InventoryTableConfigurationResult?: InventoryTableConfigurationResult;
  readonly AnnotationTableConfigurationResult?: AnnotationTableConfigurationResult;
};

export const MetadataConfigurationResult = Schema.Struct({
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
}).annotate({ identifier: "MetadataConfigurationResult" });

export type GetBucketMetadataConfigurationResult = {
  readonly MetadataConfigurationResult: MetadataConfigurationResult;
};

export const GetBucketMetadataConfigurationResult = Schema.Struct({
  MetadataConfigurationResult: MetadataConfigurationResult,
}).annotate({ identifier: "GetBucketMetadataConfigurationResult" });

export type S3TablesDestinationResult = {
  readonly TableBucketArn: string;
  readonly TableName: string;
  readonly TableArn: string;
  readonly TableNamespace: string;
};

export const S3TablesDestinationResult = Schema.Struct({
  TableBucketArn: Schema.String,
  TableName: Schema.String,
  TableArn: Schema.String,
  TableNamespace: Schema.String,
}).annotate({ identifier: "S3TablesDestinationResult" });

export type MetadataTableConfigurationResult = {
  readonly S3TablesDestinationResult: S3TablesDestinationResult;
};

export const MetadataTableConfigurationResult = Schema.Struct({
  S3TablesDestinationResult: S3TablesDestinationResult,
}).annotate({ identifier: "MetadataTableConfigurationResult" });

export type GetBucketMetadataTableConfigurationResult = {
  readonly MetadataTableConfigurationResult: MetadataTableConfigurationResult;
  readonly Status: string;
  readonly Error?: ErrorDetails;
};

export const GetBucketMetadataTableConfigurationResult = Schema.Struct({
  MetadataTableConfigurationResult: MetadataTableConfigurationResult,
  Status: Schema.String,
  Error: Schema.optionalKey(ErrorDetails),
}).annotate({ identifier: "GetBucketMetadataTableConfigurationResult" });

export type MetricsAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AccessPointArn?: string;
};

export const MetricsAndOperator = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  AccessPointArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "MetricsAndOperator" });

export type MetricsFilter =
  | { readonly Prefix: string }
  | { readonly Tag: Tag }
  | { readonly AccessPointArn: string }
  | { readonly And: MetricsAndOperator };

export const MetricsFilter = Schema.Union(
  [
    Schema.Struct({ Prefix: Schema.String }).annotate({ title: "Prefix" }),
    Schema.Struct({ Tag: Tag }).annotate({ title: "Tag" }),
    Schema.Struct({ AccessPointArn: Schema.String }).annotate({
      title: "AccessPointArn",
    }),
    Schema.Struct({ And: MetricsAndOperator }).annotate({ title: "And" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MetricsFilter" });

export type MetricsConfiguration = {
  readonly Id: string;
  readonly Filter?: MetricsFilter;
};

export const MetricsConfiguration = Schema.Struct({
  Id: Schema.String,
  Filter: Schema.optionalKey(MetricsFilter),
}).annotate({ identifier: "MetricsConfiguration" });

export type Event =
  | "s3:ReducedRedundancyLostObject"
  | "s3:ObjectCreated:*"
  | "s3:ObjectCreated:Put"
  | "s3:ObjectCreated:Post"
  | "s3:ObjectCreated:Copy"
  | "s3:ObjectCreated:CompleteMultipartUpload"
  | "s3:ObjectRemoved:*"
  | "s3:ObjectRemoved:Delete"
  | "s3:ObjectRemoved:DeleteMarkerCreated"
  | "s3:ObjectRestore:*"
  | "s3:ObjectRestore:Post"
  | "s3:ObjectRestore:Completed"
  | "s3:Replication:*"
  | "s3:Replication:OperationFailedReplication"
  | "s3:Replication:OperationNotTracked"
  | "s3:Replication:OperationMissedThreshold"
  | "s3:Replication:OperationReplicatedAfterThreshold"
  | "s3:ObjectRestore:Delete"
  | "s3:LifecycleTransition"
  | "s3:IntelligentTiering"
  | "s3:ObjectAcl:Put"
  | "s3:LifecycleExpiration:*"
  | "s3:LifecycleExpiration:Delete"
  | "s3:LifecycleExpiration:DeleteMarkerCreated"
  | "s3:ObjectTagging:*"
  | "s3:ObjectTagging:Put"
  | "s3:ObjectTagging:Delete"
  | "s3:ObjectAnnotation:*"
  | "s3:ObjectAnnotation:Put"
  | "s3:ObjectAnnotation:Delete"
  | "s3:ObjectRetention:Put";

export const Event = Schema.Literals([
  "s3:ReducedRedundancyLostObject",
  "s3:ObjectCreated:*",
  "s3:ObjectCreated:Put",
  "s3:ObjectCreated:Post",
  "s3:ObjectCreated:Copy",
  "s3:ObjectCreated:CompleteMultipartUpload",
  "s3:ObjectRemoved:*",
  "s3:ObjectRemoved:Delete",
  "s3:ObjectRemoved:DeleteMarkerCreated",
  "s3:ObjectRestore:*",
  "s3:ObjectRestore:Post",
  "s3:ObjectRestore:Completed",
  "s3:Replication:*",
  "s3:Replication:OperationFailedReplication",
  "s3:Replication:OperationNotTracked",
  "s3:Replication:OperationMissedThreshold",
  "s3:Replication:OperationReplicatedAfterThreshold",
  "s3:ObjectRestore:Delete",
  "s3:LifecycleTransition",
  "s3:IntelligentTiering",
  "s3:ObjectAcl:Put",
  "s3:LifecycleExpiration:*",
  "s3:LifecycleExpiration:Delete",
  "s3:LifecycleExpiration:DeleteMarkerCreated",
  "s3:ObjectTagging:*",
  "s3:ObjectTagging:Put",
  "s3:ObjectTagging:Delete",
  "s3:ObjectAnnotation:*",
  "s3:ObjectAnnotation:Put",
  "s3:ObjectAnnotation:Delete",
  "s3:ObjectRetention:Put",
]).annotate({ identifier: "Event" });

export type FilterRuleName = "prefix" | "suffix";

export const FilterRuleName = Schema.Literals(["prefix", "suffix"]).annotate({
  identifier: "FilterRuleName",
});

export type FilterRule = {
  readonly Name?: FilterRuleName;
  readonly Value?: string;
};

export const FilterRule = Schema.Struct({
  Name: Schema.optionalKey(FilterRuleName),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FilterRule" });

export type S3KeyFilter = {
  readonly FilterRules?: globalThis.ReadonlyArray<FilterRule>;
};

export const S3KeyFilter = Schema.Struct({
  FilterRules: Schema.optionalKey(Schema.Array(FilterRule)),
}).annotate({ identifier: "S3KeyFilter" });

export type NotificationConfigurationFilter = { readonly Key?: S3KeyFilter };

export const NotificationConfigurationFilter = Schema.Struct({
  Key: Schema.optionalKey(S3KeyFilter),
}).annotate({ identifier: "NotificationConfigurationFilter" });

export type TopicConfiguration = {
  readonly Id?: string;
  readonly TopicArn: string;
  readonly Events: globalThis.ReadonlyArray<Event>;
  readonly Filter?: NotificationConfigurationFilter;
};

export const TopicConfiguration = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  TopicArn: Schema.String,
  Events: Schema.Array(Event),
  Filter: Schema.optionalKey(NotificationConfigurationFilter),
}).annotate({ identifier: "TopicConfiguration" });

export type QueueConfiguration = {
  readonly Id?: string;
  readonly QueueArn: string;
  readonly Events: globalThis.ReadonlyArray<Event>;
  readonly Filter?: NotificationConfigurationFilter;
};

export const QueueConfiguration = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  QueueArn: Schema.String,
  Events: Schema.Array(Event),
  Filter: Schema.optionalKey(NotificationConfigurationFilter),
}).annotate({ identifier: "QueueConfiguration" });

export type LambdaFunctionConfiguration = {
  readonly Id?: string;
  readonly LambdaFunctionArn: string;
  readonly Events: globalThis.ReadonlyArray<Event>;
  readonly Filter?: NotificationConfigurationFilter;
};

export const LambdaFunctionConfiguration = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  LambdaFunctionArn: Schema.String,
  Events: Schema.Array(Event),
  Filter: Schema.optionalKey(NotificationConfigurationFilter),
}).annotate({ identifier: "LambdaFunctionConfiguration" });

export type EventBridgeConfiguration = { readonly [x: string]: Schema.Json };

export const EventBridgeConfiguration = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "EventBridgeConfiguration" });

export type OwnershipControlsRule = {
  readonly ObjectOwnership: ObjectOwnership;
};

export const OwnershipControlsRule = Schema.Struct({
  ObjectOwnership: ObjectOwnership,
}).annotate({ identifier: "OwnershipControlsRule" });

export type OwnershipControls = {
  readonly Rules: globalThis.ReadonlyArray<OwnershipControlsRule>;
};

export const OwnershipControls = Schema.Struct({
  Rules: Schema.Array(OwnershipControlsRule),
}).annotate({ identifier: "OwnershipControls" });

export type ReplicationRuleAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ReplicationRuleAndOperator = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "ReplicationRuleAndOperator" });

export type ReplicationRuleFilter = {
  readonly Prefix?: string;
  readonly Tag?: Tag;
  readonly And?: ReplicationRuleAndOperator;
};

export const ReplicationRuleFilter = Schema.Struct({
  Prefix: Schema.optionalKey(Schema.String),
  Tag: Schema.optionalKey(Tag),
  And: Schema.optionalKey(ReplicationRuleAndOperator),
}).annotate({ identifier: "ReplicationRuleFilter" });

export type ReplicationRuleStatus = "Enabled" | "Disabled";

export const ReplicationRuleStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ReplicationRuleStatus" });

export type SseKmsEncryptedObjectsStatus = "Enabled" | "Disabled";

export const SseKmsEncryptedObjectsStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "SseKmsEncryptedObjectsStatus" });

export type SseKmsEncryptedObjects = {
  readonly Status: SseKmsEncryptedObjectsStatus;
};

export const SseKmsEncryptedObjects = Schema.Struct({
  Status: SseKmsEncryptedObjectsStatus,
}).annotate({ identifier: "SseKmsEncryptedObjects" });

export type ReplicaModificationsStatus = "Enabled" | "Disabled";

export const ReplicaModificationsStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ReplicaModificationsStatus" });

export type ReplicaModifications = {
  readonly Status: ReplicaModificationsStatus;
};

export const ReplicaModifications = Schema.Struct({
  Status: ReplicaModificationsStatus,
}).annotate({ identifier: "ReplicaModifications" });

export type SourceSelectionCriteria = {
  readonly SseKmsEncryptedObjects?: SseKmsEncryptedObjects;
  readonly ReplicaModifications?: ReplicaModifications;
};

export const SourceSelectionCriteria = Schema.Struct({
  SseKmsEncryptedObjects: Schema.optionalKey(SseKmsEncryptedObjects),
  ReplicaModifications: Schema.optionalKey(ReplicaModifications),
}).annotate({ identifier: "SourceSelectionCriteria" });

export type ExistingObjectReplicationStatus = "Enabled" | "Disabled";

export const ExistingObjectReplicationStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ExistingObjectReplicationStatus" });

export type ExistingObjectReplication = {
  readonly Status: ExistingObjectReplicationStatus;
};

export const ExistingObjectReplication = Schema.Struct({
  Status: ExistingObjectReplicationStatus,
}).annotate({ identifier: "ExistingObjectReplication" });

export type StorageClass =
  | "STANDARD"
  | "REDUCED_REDUNDANCY"
  | "STANDARD_IA"
  | "ONEZONE_IA"
  | "INTELLIGENT_TIERING"
  | "GLACIER"
  | "DEEP_ARCHIVE"
  | "OUTPOSTS"
  | "GLACIER_IR"
  | "SNOW"
  | "EXPRESS_ONEZONE"
  | "FSX_OPENZFS"
  | "FSX_ONTAP"
  | "AWS_BACKUP_WARM"
  | "AWS_BACKUP_LOW_COST_WARM";

export const StorageClass = Schema.Literals([
  "STANDARD",
  "REDUCED_REDUNDANCY",
  "STANDARD_IA",
  "ONEZONE_IA",
  "INTELLIGENT_TIERING",
  "GLACIER",
  "DEEP_ARCHIVE",
  "OUTPOSTS",
  "GLACIER_IR",
  "SNOW",
  "EXPRESS_ONEZONE",
  "FSX_OPENZFS",
  "FSX_ONTAP",
  "AWS_BACKUP_WARM",
  "AWS_BACKUP_LOW_COST_WARM",
]).annotate({ identifier: "StorageClass" });

export type OwnerOverride = "Destination";

export const OwnerOverride = Schema.Literal("Destination").annotate({
  identifier: "OwnerOverride",
});

export type AccessControlTranslation = { readonly Owner: OwnerOverride };

export const AccessControlTranslation = Schema.Struct({
  Owner: OwnerOverride,
}).annotate({ identifier: "AccessControlTranslation" });

export type EncryptionConfiguration = { readonly ReplicaKmsKeyID?: string };

export const EncryptionConfiguration = Schema.Struct({
  ReplicaKmsKeyID: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EncryptionConfiguration" });

export type ReplicationTimeStatus = "Enabled" | "Disabled";

export const ReplicationTimeStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ReplicationTimeStatus" });

export type ReplicationTimeValue = { readonly Minutes?: number };

export const ReplicationTimeValue = Schema.Struct({
  Minutes: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "ReplicationTimeValue" });

export type ReplicationTime = {
  readonly Status: ReplicationTimeStatus;
  readonly Time: ReplicationTimeValue;
};

export const ReplicationTime = Schema.Struct({
  Status: ReplicationTimeStatus,
  Time: ReplicationTimeValue,
}).annotate({ identifier: "ReplicationTime" });

export type MetricsStatus = "Enabled" | "Disabled";

export const MetricsStatus = Schema.Literals(["Enabled", "Disabled"]).annotate({
  identifier: "MetricsStatus",
});

export type Metrics = {
  readonly Status: MetricsStatus;
  readonly EventThreshold?: ReplicationTimeValue;
};

export const Metrics = Schema.Struct({
  Status: MetricsStatus,
  EventThreshold: Schema.optionalKey(ReplicationTimeValue),
}).annotate({ identifier: "Metrics" });

export type Destination = {
  readonly Bucket: string;
  readonly Account?: string;
  readonly StorageClass?: StorageClass;
  readonly AccessControlTranslation?: AccessControlTranslation;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
  readonly ReplicationTime?: ReplicationTime;
  readonly Metrics?: Metrics;
};

export const Destination = Schema.Struct({
  Bucket: Schema.String,
  Account: Schema.optionalKey(Schema.String),
  StorageClass: Schema.optionalKey(StorageClass),
  AccessControlTranslation: Schema.optionalKey(AccessControlTranslation),
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  ReplicationTime: Schema.optionalKey(ReplicationTime),
  Metrics: Schema.optionalKey(Metrics),
}).annotate({ identifier: "Destination" });

export type DeleteMarkerReplicationStatus = "Enabled" | "Disabled";

export const DeleteMarkerReplicationStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "DeleteMarkerReplicationStatus" });

export type DeleteMarkerReplication = {
  readonly Status?: DeleteMarkerReplicationStatus;
};

export const DeleteMarkerReplication = Schema.Struct({
  Status: Schema.optionalKey(DeleteMarkerReplicationStatus),
}).annotate({ identifier: "DeleteMarkerReplication" });

export type ReplicationRule = {
  readonly ID?: string;
  readonly Priority?: number;
  readonly Prefix?: string;
  readonly Filter?: ReplicationRuleFilter;
  readonly Status: ReplicationRuleStatus;
  readonly SourceSelectionCriteria?: SourceSelectionCriteria;
  readonly ExistingObjectReplication?: ExistingObjectReplication;
  readonly Destination: Destination;
  readonly DeleteMarkerReplication?: DeleteMarkerReplication;
};

export const ReplicationRule = Schema.Struct({
  ID: Schema.optionalKey(Schema.String),
  Priority: Schema.optionalKey(Schema.Finite),
  Prefix: Schema.optionalKey(Schema.String),
  Filter: Schema.optionalKey(ReplicationRuleFilter),
  Status: ReplicationRuleStatus,
  SourceSelectionCriteria: Schema.optionalKey(SourceSelectionCriteria),
  ExistingObjectReplication: Schema.optionalKey(ExistingObjectReplication),
  Destination: Destination,
  DeleteMarkerReplication: Schema.optionalKey(DeleteMarkerReplication),
}).annotate({ identifier: "ReplicationRule" });

export type ReplicationConfiguration = {
  readonly Role: string;
  readonly Rules: globalThis.ReadonlyArray<ReplicationRule>;
};

export const ReplicationConfiguration = Schema.Struct({
  Role: Schema.String,
  Rules: Schema.Array(ReplicationRule),
}).annotate({ identifier: "ReplicationConfiguration" });

export type BucketVersioningStatus = "Enabled" | "Suspended";

export const BucketVersioningStatus = Schema.Literals([
  "Enabled",
  "Suspended",
]).annotate({ identifier: "BucketVersioningStatus" });

export type MFADeleteStatus = "Enabled" | "Disabled";

export const MFADeleteStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "MFADeleteStatus" });

export type Protocol = "http" | "https";

export const Protocol = Schema.Literals(["http", "https"]).annotate({
  identifier: "Protocol",
});

export type RedirectAllRequestsTo = {
  readonly HostName: string;
  readonly Protocol?: Protocol;
};

export const RedirectAllRequestsTo = Schema.Struct({
  HostName: Schema.String,
  Protocol: Schema.optionalKey(Protocol),
}).annotate({ identifier: "RedirectAllRequestsTo" });

export type IndexDocument = { readonly Suffix: string };

export const IndexDocument = Schema.Struct({ Suffix: Schema.String }).annotate({
  identifier: "IndexDocument",
});

export type ErrorDocument = { readonly Key: string };

export const ErrorDocument = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "ErrorDocument" });

export type Condition = {
  readonly HttpErrorCodeReturnedEquals?: string;
  readonly KeyPrefixEquals?: string;
};

export const Condition = Schema.Struct({
  HttpErrorCodeReturnedEquals: Schema.optionalKey(Schema.String),
  KeyPrefixEquals: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Condition" });

export type Redirect = {
  readonly HostName?: string;
  readonly HttpRedirectCode?: string;
  readonly Protocol?: Protocol;
  readonly ReplaceKeyPrefixWith?: string;
  readonly ReplaceKeyWith?: string;
};

export const Redirect = Schema.Struct({
  HostName: Schema.optionalKey(Schema.String),
  HttpRedirectCode: Schema.optionalKey(Schema.String),
  Protocol: Schema.optionalKey(Protocol),
  ReplaceKeyPrefixWith: Schema.optionalKey(Schema.String),
  ReplaceKeyWith: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Redirect" });

export type RoutingRule = {
  readonly Condition?: Condition;
  readonly Redirect: Redirect;
};

export const RoutingRule = Schema.Struct({
  Condition: Schema.optionalKey(Condition),
  Redirect: Redirect,
}).annotate({ identifier: "RoutingRule" });

export type ChecksumMode = "ENABLED";

export const ChecksumMode = Schema.Literal("ENABLED").annotate({
  identifier: "ChecksumMode",
});

export type ChecksumType = "COMPOSITE" | "FULL_OBJECT";

export const ChecksumType = Schema.Literals([
  "COMPOSITE",
  "FULL_OBJECT",
]).annotate({ identifier: "ChecksumType" });

export type Metadata = { readonly [x: string]: string };

export const Metadata = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Metadata",
  }),
);

export type ReplicationStatus =
  | "COMPLETE"
  | "PENDING"
  | "FAILED"
  | "REPLICA"
  | "COMPLETED";

export const ReplicationStatus = Schema.Literals([
  "COMPLETE",
  "PENDING",
  "FAILED",
  "REPLICA",
  "COMPLETED",
]).annotate({ identifier: "ReplicationStatus" });

export type ObjectLockMode = "GOVERNANCE" | "COMPLIANCE";

export const ObjectLockMode = Schema.Literals([
  "GOVERNANCE",
  "COMPLIANCE",
]).annotate({ identifier: "ObjectLockMode" });

export type ObjectLockLegalHoldStatus = "ON" | "OFF";

export const ObjectLockLegalHoldStatus = Schema.Literals([
  "ON",
  "OFF",
]).annotate({ identifier: "ObjectLockLegalHoldStatus" });

export type ObjectLockEventHold = "ON" | "OFF";

export const ObjectLockEventHold = Schema.Literals(["ON", "OFF"]).annotate({
  identifier: "ObjectLockEventHold",
});

export type ObjectLockEnabled = "Enabled";

export const ObjectLockEnabled = Schema.Literal("Enabled").annotate({
  identifier: "ObjectLockEnabled",
});

export type ObjectLockRetentionMode = "GOVERNANCE" | "COMPLIANCE";

export const ObjectLockRetentionMode = Schema.Literals([
  "GOVERNANCE",
  "COMPLIANCE",
]).annotate({ identifier: "ObjectLockRetentionMode" });

export type EventHoldDuration = {
  readonly Days?: number;
  readonly Years?: number;
};

export const EventHoldDuration = Schema.Struct({
  Days: Schema.optionalKey(Schema.Finite),
  Years: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "EventHoldDuration" });

export type DefaultRetention = {
  readonly Mode?: ObjectLockRetentionMode;
  readonly Days?: number;
  readonly Years?: number;
  readonly DefaultEventHold?: EventHoldDuration;
};

export const DefaultRetention = Schema.Struct({
  Mode: Schema.optionalKey(ObjectLockRetentionMode),
  Days: Schema.optionalKey(Schema.Finite),
  Years: Schema.optionalKey(Schema.Finite),
  DefaultEventHold: Schema.optionalKey(EventHoldDuration),
}).annotate({ identifier: "DefaultRetention" });

export type ObjectLockRule = { readonly DefaultRetention?: DefaultRetention };

export const ObjectLockRule = Schema.Struct({
  DefaultRetention: Schema.optionalKey(DefaultRetention),
}).annotate({ identifier: "ObjectLockRule" });

export type ObjectLockConfiguration = {
  readonly ObjectLockEnabled?: ObjectLockEnabled;
  readonly Rule?: ObjectLockRule;
};

export const ObjectLockConfiguration = Schema.Struct({
  ObjectLockEnabled: Schema.optionalKey(ObjectLockEnabled),
  Rule: Schema.optionalKey(ObjectLockRule),
}).annotate({ identifier: "ObjectLockConfiguration" });

export type PublicAccessBlockConfiguration = {
  readonly BlockPublicAcls?: boolean;
  readonly IgnorePublicAcls?: boolean;
  readonly BlockPublicPolicy?: boolean;
  readonly RestrictPublicBuckets?: boolean;
};

export const PublicAccessBlockConfiguration = Schema.Struct({
  BlockPublicAcls: Schema.optionalKey(Schema.Boolean),
  IgnorePublicAcls: Schema.optionalKey(Schema.Boolean),
  BlockPublicPolicy: Schema.optionalKey(Schema.Boolean),
  RestrictPublicBuckets: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "PublicAccessBlockConfiguration" });

export type ArchiveStatus = "ARCHIVE_ACCESS" | "DEEP_ARCHIVE_ACCESS";

export const ArchiveStatus = Schema.Literals([
  "ARCHIVE_ACCESS",
  "DEEP_ARCHIVE_ACCESS",
]).annotate({ identifier: "ArchiveStatus" });

export type Bucket = {
  readonly Name?: string;
  readonly CreationDate?: string;
  readonly BucketRegion?: string;
  readonly BucketArn?: string;
};

export const Bucket = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  CreationDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  BucketRegion: Schema.optionalKey(Schema.String),
  BucketArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[^:]+:(s3|s3express):", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[^:]+:(s3|s3express):",
        }),
      ),
  ),
}).annotate({ identifier: "Bucket" });

export type AccelerateConfiguration = {
  readonly Status?: BucketAccelerateStatus;
};

export const AccelerateConfiguration = Schema.Struct({
  Status: Schema.optionalKey(BucketAccelerateStatus),
}).annotate({ identifier: "AccelerateConfiguration" });

export type AccessControlPolicy = {
  readonly Grants?: globalThis.ReadonlyArray<Grant>;
  readonly Owner?: Owner;
};

export const AccessControlPolicy = Schema.Struct({
  Grants: Schema.optionalKey(Schema.Array(Grant)),
  Owner: Schema.optionalKey(Owner),
}).annotate({ identifier: "AccessControlPolicy" });

export type CORSConfiguration = {
  readonly CORSRules: globalThis.ReadonlyArray<CORSRule>;
};

export const CORSConfiguration = Schema.Struct({
  CORSRules: Schema.Array(CORSRule),
}).annotate({ identifier: "CORSConfiguration" });

export type BucketLifecycleConfiguration = {
  readonly Rules: globalThis.ReadonlyArray<LifecycleRule>;
};

export const BucketLifecycleConfiguration = Schema.Struct({
  Rules: Schema.Array(LifecycleRule),
}).annotate({ identifier: "BucketLifecycleConfiguration" });

export type BucketLoggingStatus = { readonly LoggingEnabled?: LoggingEnabled };

export const BucketLoggingStatus = Schema.Struct({
  LoggingEnabled: Schema.optionalKey(LoggingEnabled),
}).annotate({ identifier: "BucketLoggingStatus" });

export type NotificationConfiguration = {
  readonly TopicConfigurations?: globalThis.ReadonlyArray<TopicConfiguration>;
  readonly QueueConfigurations?: globalThis.ReadonlyArray<QueueConfiguration>;
  readonly LambdaFunctionConfigurations?: globalThis.ReadonlyArray<LambdaFunctionConfiguration>;
  readonly EventBridgeConfiguration?: EventBridgeConfiguration;
};

export const NotificationConfiguration = Schema.Struct({
  TopicConfigurations: Schema.optionalKey(Schema.Array(TopicConfiguration)),
  QueueConfigurations: Schema.optionalKey(Schema.Array(QueueConfiguration)),
  LambdaFunctionConfigurations: Schema.optionalKey(
    Schema.Array(LambdaFunctionConfiguration),
  ),
  EventBridgeConfiguration: Schema.optionalKey(EventBridgeConfiguration),
}).annotate({ identifier: "NotificationConfiguration" });

export type Tagging = { readonly TagSet: globalThis.ReadonlyArray<Tag> };

export const Tagging = Schema.Struct({ TagSet: Schema.Array(Tag) }).annotate({
  identifier: "Tagging",
});

export type MFADelete = "Enabled" | "Disabled";

export const MFADelete = Schema.Literals(["Enabled", "Disabled"]).annotate({
  identifier: "MFADelete",
});

export type VersioningConfiguration = {
  readonly MFADelete?: MFADelete;
  readonly Status?: BucketVersioningStatus;
};

export const VersioningConfiguration = Schema.Struct({
  MFADelete: Schema.optionalKey(MFADelete),
  Status: Schema.optionalKey(BucketVersioningStatus),
}).annotate({ identifier: "VersioningConfiguration" });

export type WebsiteConfiguration = {
  readonly ErrorDocument?: ErrorDocument;
  readonly IndexDocument?: IndexDocument;
  readonly RedirectAllRequestsTo?: RedirectAllRequestsTo;
  readonly RoutingRules?: globalThis.ReadonlyArray<RoutingRule>;
};

export const WebsiteConfiguration = Schema.Struct({
  ErrorDocument: Schema.optionalKey(ErrorDocument),
  IndexDocument: Schema.optionalKey(IndexDocument),
  RedirectAllRequestsTo: Schema.optionalKey(RedirectAllRequestsTo),
  RoutingRules: Schema.optionalKey(Schema.Array(RoutingRule)),
}).annotate({ identifier: "WebsiteConfiguration" });

export type ObjectCannedACL =
  | "private"
  | "public-read"
  | "public-read-write"
  | "authenticated-read"
  | "aws-exec-read"
  | "bucket-owner-read"
  | "bucket-owner-full-control";

export const ObjectCannedACL = Schema.Literals([
  "private",
  "public-read",
  "public-read-write",
  "authenticated-read",
  "aws-exec-read",
  "bucket-owner-read",
  "bucket-owner-full-control",
]).annotate({ identifier: "ObjectCannedACL" });

export type AnnotationTableConfigurationUpdates = {
  readonly ConfigurationState: AnnotationConfigurationState;
  readonly EncryptionConfiguration?: MetadataTableEncryptionConfiguration;
  readonly Role?: string;
};

export const AnnotationTableConfigurationUpdates = Schema.Struct({
  ConfigurationState: AnnotationConfigurationState,
  EncryptionConfiguration: Schema.optionalKey(
    MetadataTableEncryptionConfiguration,
  ),
  Role: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AnnotationTableConfigurationUpdates" });

export type InventoryTableConfigurationUpdates = {
  readonly ConfigurationState: InventoryConfigurationState;
  readonly EncryptionConfiguration?: MetadataTableEncryptionConfiguration;
};

export const InventoryTableConfigurationUpdates = Schema.Struct({
  ConfigurationState: InventoryConfigurationState,
  EncryptionConfiguration: Schema.optionalKey(
    MetadataTableEncryptionConfiguration,
  ),
}).annotate({ identifier: "InventoryTableConfigurationUpdates" });

export type JournalTableConfigurationUpdates = {
  readonly RecordExpiration: RecordExpiration;
};

export const JournalTableConfigurationUpdates = Schema.Struct({
  RecordExpiration: RecordExpiration,
}).annotate({ identifier: "JournalTableConfigurationUpdates" });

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

export type CreateBucketRequest = {
  readonly ACL?: BucketCannedACL;
  readonly Bucket: string;
  readonly CreateBucketConfiguration?: CreateBucketConfiguration;
  readonly GrantFullControl?: string;
  readonly GrantRead?: string;
  readonly GrantReadACP?: string;
  readonly GrantWrite?: string;
  readonly GrantWriteACP?: string;
  readonly ObjectLockEnabledForBucket?: boolean;
  readonly ObjectOwnership?: ObjectOwnership;
  readonly BucketNamespace?: BucketNamespace;
};

export const CreateBucketRequest = Schema.Struct({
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
});

export type CreateBucketOutput = {
  readonly Location?: string;
  readonly BucketArn?: string;
};

export const CreateBucketOutput = Schema.Struct({
  Location: Schema.optionalKey(Schema.String),
  BucketArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[^:]+:(s3|s3express):", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[^:]+:(s3|s3express):",
        }),
      ),
  ),
});

export type BucketAlreadyExists = { readonly [x: string]: Schema.Json };

export const BucketAlreadyExists = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type BucketAlreadyOwnedByYou = { readonly [x: string]: Schema.Json };

export const BucketAlreadyOwnedByYou = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type CreateBucketMetadataConfigurationRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly MetadataConfiguration: MetadataConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const CreateBucketMetadataConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  MetadataConfiguration: MetadataConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type CreateBucketMetadataTableConfigurationRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly MetadataTableConfiguration: MetadataTableConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const CreateBucketMetadataTableConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  MetadataTableConfiguration: MetadataTableConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketAnalyticsConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketAnalyticsConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketCorsRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketCorsRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketEncryptionRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketEncryptionRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketIntelligentTieringConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketIntelligentTieringConfigurationRequest = Schema.Struct(
  {
    Bucket: Schema.String,
    Id: Schema.String,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  },
);

export type DeleteBucketInventoryConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketInventoryConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketLifecycleRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketLifecycleRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketMetadataConfigurationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketMetadataConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketMetadataTableConfigurationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketMetadataTableConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketMetricsConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketMetricsConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketOwnershipControlsRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketOwnershipControlsRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketReplicationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketReplicationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketTaggingRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketTaggingRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteBucketWebsiteRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketWebsiteRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeletePublicAccessBlockRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeletePublicAccessBlockRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketAbacRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketAbacRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketAbacOutput = { readonly AbacStatus?: AbacStatus };

export const GetBucketAbacOutput = Schema.Struct({
  AbacStatus: Schema.optionalKey(AbacStatus),
});

export type GetBucketAccelerateConfigurationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
  readonly RequestPayer?: RequestPayer;
};

export const GetBucketAccelerateConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
});

export type GetBucketAccelerateConfigurationOutput = {
  readonly Status?: BucketAccelerateStatus;
  readonly RequestCharged?: RequestCharged;
};

export const GetBucketAccelerateConfigurationOutput = Schema.Struct({
  Status: Schema.optionalKey(BucketAccelerateStatus),
  RequestCharged: Schema.optionalKey(RequestCharged),
});

export type GetBucketAclRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketAclRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketAclOutput = {
  readonly Owner?: Owner;
  readonly Grants?: globalThis.ReadonlyArray<Grant>;
};

export const GetBucketAclOutput = Schema.Struct({
  Owner: Schema.optionalKey(Owner),
  Grants: Schema.optionalKey(Schema.Array(Grant)),
});

export type GetBucketAnalyticsConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketAnalyticsConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketAnalyticsConfigurationOutput = {
  readonly AnalyticsConfiguration?: AnalyticsConfiguration;
};

export const GetBucketAnalyticsConfigurationOutput = Schema.Struct({
  AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfiguration),
});

export type GetBucketCorsRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketCorsRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketCorsOutput = {
  readonly CORSRules?: globalThis.ReadonlyArray<CORSRule>;
};

export const GetBucketCorsOutput = Schema.Struct({
  CORSRules: Schema.optionalKey(Schema.Array(CORSRule)),
});

export type GetBucketEncryptionRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketEncryptionRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketEncryptionOutput = {
  readonly ServerSideEncryptionConfiguration?: ServerSideEncryptionConfiguration;
};

export const GetBucketEncryptionOutput = Schema.Struct({
  ServerSideEncryptionConfiguration: Schema.optionalKey(
    ServerSideEncryptionConfiguration,
  ),
});

export type GetBucketIntelligentTieringConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketIntelligentTieringConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketIntelligentTieringConfigurationOutput = {
  readonly IntelligentTieringConfiguration?: IntelligentTieringConfiguration;
};

export const GetBucketIntelligentTieringConfigurationOutput = Schema.Struct({
  IntelligentTieringConfiguration: Schema.optionalKey(
    IntelligentTieringConfiguration,
  ),
});

export type GetBucketInventoryConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketInventoryConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketInventoryConfigurationOutput = {
  readonly InventoryConfiguration?: InventoryConfiguration;
};

export const GetBucketInventoryConfigurationOutput = Schema.Struct({
  InventoryConfiguration: Schema.optionalKey(InventoryConfiguration),
});

export type GetBucketLifecycleConfigurationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketLifecycleConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketLifecycleConfigurationOutput = {
  readonly Rules?: globalThis.ReadonlyArray<LifecycleRule>;
  readonly TransitionDefaultMinimumObjectSize?: TransitionDefaultMinimumObjectSize;
};

export const GetBucketLifecycleConfigurationOutput = Schema.Struct({
  Rules: Schema.optionalKey(Schema.Array(LifecycleRule)),
  TransitionDefaultMinimumObjectSize: Schema.optionalKey(
    TransitionDefaultMinimumObjectSize,
  ),
});

export type GetBucketLocationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketLocationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketLocationOutput = {
  readonly LocationConstraint?: BucketLocationConstraint;
};

export const GetBucketLocationOutput = Schema.Struct({
  LocationConstraint: Schema.optionalKey(BucketLocationConstraint),
});

export type GetBucketLoggingRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketLoggingRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketLoggingOutput = {
  readonly LoggingEnabled?: LoggingEnabled;
};

export const GetBucketLoggingOutput = Schema.Struct({
  LoggingEnabled: Schema.optionalKey(LoggingEnabled),
});

export type GetBucketMetadataConfigurationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketMetadataConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketMetadataConfigurationOutput = {
  readonly GetBucketMetadataConfigurationResult?: GetBucketMetadataConfigurationResult;
};

export const GetBucketMetadataConfigurationOutput = Schema.Struct({
  GetBucketMetadataConfigurationResult: Schema.optionalKey(
    GetBucketMetadataConfigurationResult,
  ),
});

export type GetBucketMetadataTableConfigurationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketMetadataTableConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketMetadataTableConfigurationOutput = {
  readonly GetBucketMetadataTableConfigurationResult?: GetBucketMetadataTableConfigurationResult;
};

export const GetBucketMetadataTableConfigurationOutput = Schema.Struct({
  GetBucketMetadataTableConfigurationResult: Schema.optionalKey(
    GetBucketMetadataTableConfigurationResult,
  ),
});

export type GetBucketMetricsConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketMetricsConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketMetricsConfigurationOutput = {
  readonly MetricsConfiguration?: MetricsConfiguration;
};

export const GetBucketMetricsConfigurationOutput = Schema.Struct({
  MetricsConfiguration: Schema.optionalKey(MetricsConfiguration),
});

export type GetBucketNotificationConfigurationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketNotificationConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type NotificationConfiguration1 = {
  readonly TopicConfigurations?: globalThis.ReadonlyArray<TopicConfiguration>;
  readonly QueueConfigurations?: globalThis.ReadonlyArray<QueueConfiguration>;
  readonly LambdaFunctionConfigurations?: globalThis.ReadonlyArray<LambdaFunctionConfiguration>;
  readonly EventBridgeConfiguration?: EventBridgeConfiguration;
};

export const NotificationConfiguration1 = Schema.Struct({
  TopicConfigurations: Schema.optionalKey(Schema.Array(TopicConfiguration)),
  QueueConfigurations: Schema.optionalKey(Schema.Array(QueueConfiguration)),
  LambdaFunctionConfigurations: Schema.optionalKey(
    Schema.Array(LambdaFunctionConfiguration),
  ),
  EventBridgeConfiguration: Schema.optionalKey(EventBridgeConfiguration),
});

export type GetBucketOwnershipControlsRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketOwnershipControlsRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketOwnershipControlsOutput = {
  readonly OwnershipControls?: OwnershipControls;
};

export const GetBucketOwnershipControlsOutput = Schema.Struct({
  OwnershipControls: Schema.optionalKey(OwnershipControls),
});

export type GetBucketPolicyRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketPolicyRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketPolicyOutput = { readonly Policy?: string };

export const GetBucketPolicyOutput = Schema.Struct({
  Policy: Schema.optionalKey(Schema.String),
});

export type GetBucketReplicationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketReplicationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketReplicationOutput = {
  readonly ReplicationConfiguration?: ReplicationConfiguration;
};

export const GetBucketReplicationOutput = Schema.Struct({
  ReplicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
});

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

export type GetBucketVersioningRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketVersioningRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketVersioningOutput = {
  readonly Status?: BucketVersioningStatus;
  readonly MFADelete?: MFADeleteStatus;
};

export const GetBucketVersioningOutput = Schema.Struct({
  Status: Schema.optionalKey(BucketVersioningStatus),
  MFADelete: Schema.optionalKey(MFADeleteStatus),
});

export type GetBucketWebsiteRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketWebsiteRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketWebsiteOutput = {
  readonly RedirectAllRequestsTo?: RedirectAllRequestsTo;
  readonly IndexDocument?: IndexDocument;
  readonly ErrorDocument?: ErrorDocument;
  readonly RoutingRules?: globalThis.ReadonlyArray<RoutingRule>;
};

export const GetBucketWebsiteOutput = Schema.Struct({
  RedirectAllRequestsTo: Schema.optionalKey(RedirectAllRequestsTo),
  IndexDocument: Schema.optionalKey(IndexDocument),
  ErrorDocument: Schema.optionalKey(ErrorDocument),
  RoutingRules: Schema.optionalKey(Schema.Array(RoutingRule)),
});

export type GetObjectRequest = {
  readonly Bucket: string;
  readonly IfMatch?: string;
  readonly IfModifiedSince?: string;
  readonly IfNoneMatch?: string;
  readonly IfUnmodifiedSince?: string;
  readonly Key: string;
  readonly Range?: string;
  readonly ResponseCacheControl?: string;
  readonly ResponseContentDisposition?: string;
  readonly ResponseContentEncoding?: string;
  readonly ResponseContentLanguage?: string;
  readonly ResponseContentType?: string;
  readonly ResponseExpires?: string;
  readonly VersionId?: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly RequestPayer?: RequestPayer;
  readonly PartNumber?: number;
  readonly ExpectedBucketOwner?: string;
  readonly ChecksumMode?: ChecksumMode;
};

export const GetObjectRequest = Schema.Struct({
  Bucket: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
  IfModifiedSince: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  IfNoneMatch: Schema.optionalKey(Schema.String),
  IfUnmodifiedSince: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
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
  PartNumber: Schema.optionalKey(Schema.Finite),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ChecksumMode: Schema.optionalKey(ChecksumMode),
});

export type GetObjectOutput = {
  readonly Body?: typeof AwsDownloadBody.Type;
  readonly DeleteMarker?: boolean;
  readonly AcceptRanges?: string;
  readonly Expiration?: string;
  readonly Restore?: string;
  readonly LastModified?: string;
  readonly ContentLength?: number;
  readonly ETag?: string;
  readonly ChecksumCRC32?: string;
  readonly ChecksumCRC32C?: string;
  readonly ChecksumCRC64NVME?: string;
  readonly ChecksumSHA1?: string;
  readonly ChecksumSHA256?: string;
  readonly ChecksumSHA512?: string;
  readonly ChecksumMD5?: string;
  readonly ChecksumXXHASH64?: string;
  readonly ChecksumXXHASH3?: string;
  readonly ChecksumXXHASH128?: string;
  readonly ChecksumType?: ChecksumType;
  readonly MissingMeta?: number;
  readonly VersionId?: string;
  readonly CacheControl?: string;
  readonly ContentDisposition?: string;
  readonly ContentEncoding?: string;
  readonly ContentLanguage?: string;
  readonly ContentRange?: string;
  readonly ContentType?: string;
  readonly Expires?: string;
  readonly WebsiteRedirectLocation?: string;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly Metadata?: Metadata;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly SSEKMSKeyId?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly StorageClass?: StorageClass;
  readonly RequestCharged?: RequestCharged;
  readonly ReplicationStatus?: ReplicationStatus;
  readonly PartsCount?: number;
  readonly TagCount?: number;
  readonly ObjectLockMode?: ObjectLockMode;
  readonly ObjectLockRetainUntilDate?: string;
  readonly ObjectLockLegalHoldStatus?: ObjectLockLegalHoldStatus;
  readonly ObjectLockEventHold?: ObjectLockEventHold;
  readonly ObjectLockEventHoldDurationDays?: number;
  readonly ObjectLockEventHoldDurationYears?: number;
};

export const GetObjectOutput = Schema.Struct({
  Body: Schema.optionalKey(AwsDownloadBody),
  DeleteMarker: Schema.optionalKey(Schema.Boolean),
  AcceptRanges: Schema.optionalKey(Schema.String),
  Expiration: Schema.optionalKey(Schema.String),
  Restore: Schema.optionalKey(Schema.String),
  LastModified: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ContentLength: Schema.optionalKey(Schema.Finite),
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
  MissingMeta: Schema.optionalKey(Schema.Finite),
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
  Metadata: Schema.optionalKey(Metadata),
  SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
  SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
  SSEKMSKeyId: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
  StorageClass: Schema.optionalKey(StorageClass),
  RequestCharged: Schema.optionalKey(RequestCharged),
  ReplicationStatus: Schema.optionalKey(ReplicationStatus),
  PartsCount: Schema.optionalKey(Schema.Finite),
  TagCount: Schema.optionalKey(Schema.Finite),
  ObjectLockMode: Schema.optionalKey(ObjectLockMode),
  ObjectLockRetainUntilDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ObjectLockLegalHoldStatus: Schema.optionalKey(ObjectLockLegalHoldStatus),
  ObjectLockEventHold: Schema.optionalKey(ObjectLockEventHold),
  ObjectLockEventHoldDurationDays: Schema.optionalKey(Schema.Finite),
  ObjectLockEventHoldDurationYears: Schema.optionalKey(Schema.Finite),
});

export type InvalidObjectState = {
  readonly StorageClass?: StorageClass;
  readonly AccessTier?: IntelligentTieringAccessTier;
};

export const InvalidObjectState = Schema.Struct({
  StorageClass: Schema.optionalKey(StorageClass),
  AccessTier: Schema.optionalKey(IntelligentTieringAccessTier),
});

export type NoSuchKey = { readonly [x: string]: Schema.Json };

export const NoSuchKey = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type GetObjectLockConfigurationRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetObjectLockConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetObjectLockConfigurationOutput = {
  readonly ObjectLockConfiguration?: ObjectLockConfiguration;
};

export const GetObjectLockConfigurationOutput = Schema.Struct({
  ObjectLockConfiguration: Schema.optionalKey(ObjectLockConfiguration),
});

export type GetPublicAccessBlockRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetPublicAccessBlockRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetPublicAccessBlockOutput = {
  readonly PublicAccessBlockConfiguration?: PublicAccessBlockConfiguration;
};

export const GetPublicAccessBlockOutput = Schema.Struct({
  PublicAccessBlockConfiguration: Schema.optionalKey(
    PublicAccessBlockConfiguration,
  ),
});

export type HeadBucketRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const HeadBucketRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type HeadBucketOutput = {
  readonly BucketArn?: string;
  readonly BucketLocationType?: LocationType;
  readonly BucketLocationName?: string;
  readonly BucketRegion?: string;
  readonly AccessPointAlias?: boolean;
};

export const HeadBucketOutput = Schema.Struct({
  BucketArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^arn:[^:]+:(s3|s3express):", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^arn:[^:]+:(s3|s3express):",
        }),
      ),
  ),
  BucketLocationType: Schema.optionalKey(LocationType),
  BucketLocationName: Schema.optionalKey(Schema.String),
  BucketRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
  ),
  AccessPointAlias: Schema.optionalKey(Schema.Boolean),
});

export type NotFound = { readonly [x: string]: Schema.Json };

export const NotFound = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type HeadObjectRequest = {
  readonly Bucket: string;
  readonly IfMatch?: string;
  readonly IfModifiedSince?: string;
  readonly IfNoneMatch?: string;
  readonly IfUnmodifiedSince?: string;
  readonly Key: string;
  readonly Range?: string;
  readonly ResponseCacheControl?: string;
  readonly ResponseContentDisposition?: string;
  readonly ResponseContentEncoding?: string;
  readonly ResponseContentLanguage?: string;
  readonly ResponseContentType?: string;
  readonly ResponseExpires?: string;
  readonly VersionId?: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly RequestPayer?: RequestPayer;
  readonly PartNumber?: number;
  readonly ExpectedBucketOwner?: string;
  readonly ChecksumMode?: ChecksumMode;
};

export const HeadObjectRequest = Schema.Struct({
  Bucket: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
  IfModifiedSince: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  IfNoneMatch: Schema.optionalKey(Schema.String),
  IfUnmodifiedSince: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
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
  PartNumber: Schema.optionalKey(Schema.Finite),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ChecksumMode: Schema.optionalKey(ChecksumMode),
});

export type HeadObjectOutput = {
  readonly DeleteMarker?: boolean;
  readonly AcceptRanges?: string;
  readonly Expiration?: string;
  readonly Restore?: string;
  readonly ArchiveStatus?: ArchiveStatus;
  readonly LastModified?: string;
  readonly ContentLength?: number;
  readonly ChecksumCRC32?: string;
  readonly ChecksumCRC32C?: string;
  readonly ChecksumCRC64NVME?: string;
  readonly ChecksumSHA1?: string;
  readonly ChecksumSHA256?: string;
  readonly ChecksumSHA512?: string;
  readonly ChecksumMD5?: string;
  readonly ChecksumXXHASH64?: string;
  readonly ChecksumXXHASH3?: string;
  readonly ChecksumXXHASH128?: string;
  readonly ChecksumType?: ChecksumType;
  readonly ETag?: string;
  readonly MissingMeta?: number;
  readonly VersionId?: string;
  readonly CacheControl?: string;
  readonly ContentDisposition?: string;
  readonly ContentEncoding?: string;
  readonly ContentLanguage?: string;
  readonly ContentType?: string;
  readonly ContentRange?: string;
  readonly Expires?: string;
  readonly WebsiteRedirectLocation?: string;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly Metadata?: Metadata;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly SSEKMSKeyId?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly StorageClass?: StorageClass;
  readonly RequestCharged?: RequestCharged;
  readonly ReplicationStatus?: ReplicationStatus;
  readonly PartsCount?: number;
  readonly TagCount?: number;
  readonly ObjectLockMode?: ObjectLockMode;
  readonly ObjectLockRetainUntilDate?: string;
  readonly ObjectLockLegalHoldStatus?: ObjectLockLegalHoldStatus;
  readonly ObjectLockEventHold?: ObjectLockEventHold;
  readonly ObjectLockEventHoldDurationDays?: number;
  readonly ObjectLockEventHoldDurationYears?: number;
};

export const HeadObjectOutput = Schema.Struct({
  DeleteMarker: Schema.optionalKey(Schema.Boolean),
  AcceptRanges: Schema.optionalKey(Schema.String),
  Expiration: Schema.optionalKey(Schema.String),
  Restore: Schema.optionalKey(Schema.String),
  ArchiveStatus: Schema.optionalKey(ArchiveStatus),
  LastModified: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ContentLength: Schema.optionalKey(Schema.Finite),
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
  MissingMeta: Schema.optionalKey(Schema.Finite),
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
  Metadata: Schema.optionalKey(Metadata),
  SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
  SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
  SSEKMSKeyId: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
  StorageClass: Schema.optionalKey(StorageClass),
  RequestCharged: Schema.optionalKey(RequestCharged),
  ReplicationStatus: Schema.optionalKey(ReplicationStatus),
  PartsCount: Schema.optionalKey(Schema.Finite),
  TagCount: Schema.optionalKey(Schema.Finite),
  ObjectLockMode: Schema.optionalKey(ObjectLockMode),
  ObjectLockRetainUntilDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ObjectLockLegalHoldStatus: Schema.optionalKey(ObjectLockLegalHoldStatus),
  ObjectLockEventHold: Schema.optionalKey(ObjectLockEventHold),
  ObjectLockEventHoldDurationDays: Schema.optionalKey(Schema.Finite),
  ObjectLockEventHoldDurationYears: Schema.optionalKey(Schema.Finite),
});

export type ListBucketAnalyticsConfigurationsRequest = {
  readonly Bucket: string;
  readonly ContinuationToken?: string;
  readonly ExpectedBucketOwner?: string;
};

export const ListBucketAnalyticsConfigurationsRequest = Schema.Struct({
  Bucket: Schema.String,
  ContinuationToken: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type ListBucketAnalyticsConfigurationsOutput = {
  readonly IsTruncated?: boolean;
  readonly ContinuationToken?: string;
  readonly NextContinuationToken?: string;
  readonly AnalyticsConfigurationList?: globalThis.ReadonlyArray<AnalyticsConfiguration>;
};

export const ListBucketAnalyticsConfigurationsOutput = Schema.Struct({
  IsTruncated: Schema.optionalKey(Schema.Boolean),
  ContinuationToken: Schema.optionalKey(Schema.String),
  NextContinuationToken: Schema.optionalKey(Schema.String),
  AnalyticsConfigurationList: Schema.optionalKey(
    Schema.Array(AnalyticsConfiguration),
  ),
});

export type ListBucketIntelligentTieringConfigurationsRequest = {
  readonly Bucket: string;
  readonly ContinuationToken?: string;
  readonly ExpectedBucketOwner?: string;
};

export const ListBucketIntelligentTieringConfigurationsRequest = Schema.Struct({
  Bucket: Schema.String,
  ContinuationToken: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type ListBucketIntelligentTieringConfigurationsOutput = {
  readonly IsTruncated?: boolean;
  readonly ContinuationToken?: string;
  readonly NextContinuationToken?: string;
  readonly IntelligentTieringConfigurationList?: globalThis.ReadonlyArray<IntelligentTieringConfiguration>;
};

export const ListBucketIntelligentTieringConfigurationsOutput = Schema.Struct({
  IsTruncated: Schema.optionalKey(Schema.Boolean),
  ContinuationToken: Schema.optionalKey(Schema.String),
  NextContinuationToken: Schema.optionalKey(Schema.String),
  IntelligentTieringConfigurationList: Schema.optionalKey(
    Schema.Array(IntelligentTieringConfiguration),
  ),
});

export type ListBucketInventoryConfigurationsRequest = {
  readonly Bucket: string;
  readonly ContinuationToken?: string;
  readonly ExpectedBucketOwner?: string;
};

export const ListBucketInventoryConfigurationsRequest = Schema.Struct({
  Bucket: Schema.String,
  ContinuationToken: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type ListBucketInventoryConfigurationsOutput = {
  readonly ContinuationToken?: string;
  readonly InventoryConfigurationList?: globalThis.ReadonlyArray<InventoryConfiguration>;
  readonly IsTruncated?: boolean;
  readonly NextContinuationToken?: string;
};

export const ListBucketInventoryConfigurationsOutput = Schema.Struct({
  ContinuationToken: Schema.optionalKey(Schema.String),
  InventoryConfigurationList: Schema.optionalKey(
    Schema.Array(InventoryConfiguration),
  ),
  IsTruncated: Schema.optionalKey(Schema.Boolean),
  NextContinuationToken: Schema.optionalKey(Schema.String),
});

export type ListBucketMetricsConfigurationsRequest = {
  readonly Bucket: string;
  readonly ContinuationToken?: string;
  readonly ExpectedBucketOwner?: string;
};

export const ListBucketMetricsConfigurationsRequest = Schema.Struct({
  Bucket: Schema.String,
  ContinuationToken: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type ListBucketMetricsConfigurationsOutput = {
  readonly IsTruncated?: boolean;
  readonly ContinuationToken?: string;
  readonly NextContinuationToken?: string;
  readonly MetricsConfigurationList?: globalThis.ReadonlyArray<MetricsConfiguration>;
};

export const ListBucketMetricsConfigurationsOutput = Schema.Struct({
  IsTruncated: Schema.optionalKey(Schema.Boolean),
  ContinuationToken: Schema.optionalKey(Schema.String),
  NextContinuationToken: Schema.optionalKey(Schema.String),
  MetricsConfigurationList: Schema.optionalKey(
    Schema.Array(MetricsConfiguration),
  ),
});

export type ListBucketsRequest = {
  readonly MaxBuckets?: number;
  readonly ContinuationToken?: string;
  readonly Prefix?: string;
  readonly BucketRegion?: string;
};

export const ListBucketsRequest = Schema.Struct({
  MaxBuckets: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  ContinuationToken: Schema.optionalKey(Schema.String),
  Prefix: Schema.optionalKey(Schema.String),
  BucketRegion: Schema.optionalKey(Schema.String),
});

export type ListBucketsOutput = {
  readonly Buckets?: globalThis.ReadonlyArray<Bucket>;
  readonly Owner?: Owner;
  readonly ContinuationToken?: string;
  readonly Prefix?: string;
};

export const ListBucketsOutput = Schema.Struct({
  Buckets: Schema.optionalKey(Schema.Array(Bucket)),
  Owner: Schema.optionalKey(Owner),
  ContinuationToken: Schema.optionalKey(Schema.String),
  Prefix: Schema.optionalKey(Schema.String),
});

export type PutBucketAbacRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ExpectedBucketOwner?: string;
  readonly AbacStatus: AbacStatus;
};

export const PutBucketAbacRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  AbacStatus: AbacStatus,
});

export type PutBucketAccelerateConfigurationRequest = {
  readonly Bucket: string;
  readonly AccelerateConfiguration: AccelerateConfiguration;
  readonly ExpectedBucketOwner?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
};

export const PutBucketAccelerateConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  AccelerateConfiguration: AccelerateConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
});

export type PutBucketAclRequest = {
  readonly ACL?: BucketCannedACL;
  readonly AccessControlPolicy?: AccessControlPolicy;
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly GrantFullControl?: string;
  readonly GrantRead?: string;
  readonly GrantReadACP?: string;
  readonly GrantWrite?: string;
  readonly GrantWriteACP?: string;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketAclRequest = Schema.Struct({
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
});

export type PutBucketAnalyticsConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly AnalyticsConfiguration: AnalyticsConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketAnalyticsConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  AnalyticsConfiguration: AnalyticsConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutBucketCorsRequest = {
  readonly Bucket: string;
  readonly CORSConfiguration: CORSConfiguration;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketCorsRequest = Schema.Struct({
  Bucket: Schema.String,
  CORSConfiguration: CORSConfiguration,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutBucketEncryptionRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ServerSideEncryptionConfiguration: ServerSideEncryptionConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketEncryptionRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ServerSideEncryptionConfiguration: ServerSideEncryptionConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutBucketIntelligentTieringConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly ExpectedBucketOwner?: string;
  readonly IntelligentTieringConfiguration: IntelligentTieringConfiguration;
};

export const PutBucketIntelligentTieringConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  IntelligentTieringConfiguration: IntelligentTieringConfiguration,
});

export type PutBucketInventoryConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly InventoryConfiguration: InventoryConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketInventoryConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  InventoryConfiguration: InventoryConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutBucketLifecycleConfigurationRequest = {
  readonly Bucket: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly LifecycleConfiguration?: BucketLifecycleConfiguration;
  readonly ExpectedBucketOwner?: string;
  readonly TransitionDefaultMinimumObjectSize?: TransitionDefaultMinimumObjectSize;
};

export const PutBucketLifecycleConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  LifecycleConfiguration: Schema.optionalKey(BucketLifecycleConfiguration),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  TransitionDefaultMinimumObjectSize: Schema.optionalKey(
    TransitionDefaultMinimumObjectSize,
  ),
});

export type PutBucketLifecycleConfigurationOutput = {
  readonly TransitionDefaultMinimumObjectSize?: TransitionDefaultMinimumObjectSize;
};

export const PutBucketLifecycleConfigurationOutput = Schema.Struct({
  TransitionDefaultMinimumObjectSize: Schema.optionalKey(
    TransitionDefaultMinimumObjectSize,
  ),
});

export type PutBucketLoggingRequest = {
  readonly Bucket: string;
  readonly BucketLoggingStatus: BucketLoggingStatus;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketLoggingRequest = Schema.Struct({
  Bucket: Schema.String,
  BucketLoggingStatus: BucketLoggingStatus,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutBucketMetricsConfigurationRequest = {
  readonly Bucket: string;
  readonly Id: string;
  readonly MetricsConfiguration: MetricsConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketMetricsConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  Id: Schema.String,
  MetricsConfiguration: MetricsConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutBucketNotificationConfigurationRequest = {
  readonly Bucket: string;
  readonly NotificationConfiguration: NotificationConfiguration;
  readonly ExpectedBucketOwner?: string;
  readonly SkipDestinationValidation?: boolean;
};

export const PutBucketNotificationConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  NotificationConfiguration: NotificationConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  SkipDestinationValidation: Schema.optionalKey(Schema.Boolean),
});

export type PutBucketOwnershipControlsRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ExpectedBucketOwner?: string;
  readonly OwnershipControls: OwnershipControls;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
};

export const PutBucketOwnershipControlsRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  OwnershipControls: OwnershipControls,
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
});

export type PutBucketPolicyRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ConfirmRemoveSelfBucketAccess?: boolean;
  readonly Policy: string;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketPolicyRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ConfirmRemoveSelfBucketAccess: Schema.optionalKey(Schema.Boolean),
  Policy: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutBucketReplicationRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ReplicationConfiguration: ReplicationConfiguration;
  readonly Token?: string;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketReplicationRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ReplicationConfiguration: ReplicationConfiguration,
  Token: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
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

export type PutBucketVersioningRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly MFA?: string;
  readonly VersioningConfiguration: VersioningConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketVersioningRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  MFA: Schema.optionalKey(Schema.String),
  VersioningConfiguration: VersioningConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutBucketWebsiteRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly WebsiteConfiguration: WebsiteConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketWebsiteRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  WebsiteConfiguration: WebsiteConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutObjectRequest = {
  readonly ACL?: ObjectCannedACL;
  readonly Body?: globalThis.Uint8Array;
  readonly Bucket: string;
  readonly CacheControl?: string;
  readonly ContentDisposition?: string;
  readonly ContentEncoding?: string;
  readonly ContentLanguage?: string;
  readonly ContentLength?: number;
  readonly ContentMD5?: string;
  readonly ContentType?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ChecksumCRC32?: string;
  readonly ChecksumCRC32C?: string;
  readonly ChecksumCRC64NVME?: string;
  readonly ChecksumSHA1?: string;
  readonly ChecksumSHA256?: string;
  readonly ChecksumSHA512?: string;
  readonly ChecksumMD5?: string;
  readonly ChecksumXXHASH64?: string;
  readonly ChecksumXXHASH3?: string;
  readonly ChecksumXXHASH128?: string;
  readonly Expires?: string;
  readonly IfMatch?: string;
  readonly IfNoneMatch?: string;
  readonly GrantFullControl?: string;
  readonly GrantRead?: string;
  readonly GrantReadACP?: string;
  readonly GrantWriteACP?: string;
  readonly Key: string;
  readonly WriteOffsetBytes?: number;
  readonly Metadata?: Metadata;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly StorageClass?: StorageClass;
  readonly WebsiteRedirectLocation?: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly SSEKMSKeyId?: string;
  readonly SSEKMSEncryptionContext?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly RequestPayer?: RequestPayer;
  readonly Tagging?: string;
  readonly ObjectLockMode?: ObjectLockMode;
  readonly ObjectLockRetainUntilDate?: string;
  readonly ObjectLockLegalHoldStatus?: ObjectLockLegalHoldStatus;
  readonly ObjectLockEventHold?: ObjectLockEventHold;
  readonly ObjectLockEventHoldDurationDays?: number;
  readonly ObjectLockEventHoldDurationYears?: number;
  readonly ExpectedBucketOwner?: string;
};

export const PutObjectRequest = Schema.Struct({
  ACL: Schema.optionalKey(ObjectCannedACL),
  Body: Schema.optionalKey(
    Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  ),
  Bucket: Schema.String,
  CacheControl: Schema.optionalKey(Schema.String),
  ContentDisposition: Schema.optionalKey(Schema.String),
  ContentEncoding: Schema.optionalKey(Schema.String),
  ContentLanguage: Schema.optionalKey(Schema.String),
  ContentLength: Schema.optionalKey(Schema.Finite),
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
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  WriteOffsetBytes: Schema.optionalKey(Schema.Finite),
  Metadata: Schema.optionalKey(Metadata),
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
  ObjectLockEventHoldDurationDays: Schema.optionalKey(Schema.Finite),
  ObjectLockEventHoldDurationYears: Schema.optionalKey(Schema.Finite),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutObjectOutput = {
  readonly Expiration?: string;
  readonly ETag?: string;
  readonly ChecksumCRC32?: string;
  readonly ChecksumCRC32C?: string;
  readonly ChecksumCRC64NVME?: string;
  readonly ChecksumSHA1?: string;
  readonly ChecksumSHA256?: string;
  readonly ChecksumSHA512?: string;
  readonly ChecksumMD5?: string;
  readonly ChecksumXXHASH64?: string;
  readonly ChecksumXXHASH3?: string;
  readonly ChecksumXXHASH128?: string;
  readonly ChecksumType?: ChecksumType;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly VersionId?: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly SSEKMSKeyId?: string;
  readonly SSEKMSEncryptionContext?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly Size?: number;
  readonly RequestCharged?: RequestCharged;
};

export const PutObjectOutput = Schema.Struct({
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
  Size: Schema.optionalKey(Schema.Finite),
  RequestCharged: Schema.optionalKey(RequestCharged),
});

export type EncryptionTypeMismatch = { readonly [x: string]: Schema.Json };

export const EncryptionTypeMismatch = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidRequest = { readonly [x: string]: Schema.Json };

export const InvalidRequest = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidWriteOffset = { readonly [x: string]: Schema.Json };

export const InvalidWriteOffset = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type TooManyParts = { readonly [x: string]: Schema.Json };

export const TooManyParts = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type PutObjectLockConfigurationRequest = {
  readonly Bucket: string;
  readonly ObjectLockConfiguration?: ObjectLockConfiguration;
  readonly RequestPayer?: RequestPayer;
  readonly Token?: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ExpectedBucketOwner?: string;
};

export const PutObjectLockConfigurationRequest = Schema.Struct({
  Bucket: Schema.String,
  ObjectLockConfiguration: Schema.optionalKey(ObjectLockConfiguration),
  RequestPayer: Schema.optionalKey(RequestPayer),
  Token: Schema.optionalKey(Schema.String),
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutObjectLockConfigurationOutput = {
  readonly RequestCharged?: RequestCharged;
};

export const PutObjectLockConfigurationOutput = Schema.Struct({
  RequestCharged: Schema.optionalKey(RequestCharged),
});

export type PutPublicAccessBlockRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly PublicAccessBlockConfiguration: PublicAccessBlockConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const PutPublicAccessBlockRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  PublicAccessBlockConfiguration: PublicAccessBlockConfiguration,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type UpdateBucketMetadataAnnotationTableConfigurationRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly AnnotationTableConfiguration: AnnotationTableConfigurationUpdates;
  readonly ExpectedBucketOwner?: string;
};

export const UpdateBucketMetadataAnnotationTableConfigurationRequest =
  Schema.Struct({
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    AnnotationTableConfiguration: AnnotationTableConfigurationUpdates,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  });

export type UpdateBucketMetadataInventoryTableConfigurationRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly InventoryTableConfiguration: InventoryTableConfigurationUpdates;
  readonly ExpectedBucketOwner?: string;
};

export const UpdateBucketMetadataInventoryTableConfigurationRequest =
  Schema.Struct({
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    InventoryTableConfiguration: InventoryTableConfigurationUpdates,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  });

export type UpdateBucketMetadataJournalTableConfigurationRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly JournalTableConfiguration: JournalTableConfigurationUpdates;
  readonly ExpectedBucketOwner?: string;
};

export const UpdateBucketMetadataJournalTableConfigurationRequest =
  Schema.Struct({
    Bucket: Schema.String,
    ContentMD5: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    JournalTableConfiguration: JournalTableConfigurationUpdates,
    ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  });

export { s3Service } from "./service.js";

const s3Errors = {
  NoSuchUpload: {
    name: "NoSuchUpload",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchUpload,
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
  InvalidObjectState: {
    name: "InvalidObjectState",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: InvalidObjectState,
  },
  NoSuchKey: {
    name: "NoSuchKey",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchKey,
  },
  NotFound: {
    name: "NotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotFound,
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
};

const xmlRequestWriter = new XMLBuilder({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

const abortMultipartUploadOperation = {
  name: "AbortMultipartUpload",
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
  output: CreateBucketOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: HttpApiSchema.Empty(200),
        headers: {
          "x-amz-bucket-arn": Schema.toCodecStringTree(
            CreateBucketOutput.fields.BucketArn,
          ),
          location: Schema.toCodecStringTree(
            CreateBucketOutput.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.renameKeys(response.headers, {
            "x-amz-bucket-arn": "BucketArn",
            location: "Location",
          }),
        encode: (value) => ({
          body: undefined,
          headers: Fx.Struct.renameKeys(value, {
            BucketArn: "x-amz-bucket-arn",
            Location: "location",
          }),
        }),
      },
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
  output: HeadBucketOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: HttpApiSchema.Empty(200),
        headers: {
          "x-amz-access-point-alias": Schema.toCodecStringTree(
            HeadBucketOutput.fields.AccessPointAlias,
          ),
          "x-amz-bucket-arn": Schema.toCodecStringTree(
            HeadBucketOutput.fields.BucketArn,
          ),
          "x-amz-bucket-location-name": Schema.toCodecStringTree(
            HeadBucketOutput.fields.BucketLocationName,
          ),
          "x-amz-bucket-region": Schema.toCodecStringTree(
            HeadBucketOutput.fields.BucketRegion,
          ),
          "x-amz-bucket-location-type": Schema.toCodecStringTree(
            HeadBucketOutput.fields.BucketLocationType,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.renameKeys(response.headers, {
            "x-amz-access-point-alias": "AccessPointAlias",
            "x-amz-bucket-arn": "BucketArn",
            "x-amz-bucket-location-name": "BucketLocationName",
            "x-amz-bucket-region": "BucketRegion",
            "x-amz-bucket-location-type": "BucketLocationType",
          }),
        encode: (value) => ({
          body: undefined,
          headers: Fx.Struct.renameKeys(value, {
            AccessPointAlias: "x-amz-access-point-alias",
            BucketArn: "x-amz-bucket-arn",
            BucketLocationName: "x-amz-bucket-location-name",
            BucketRegion: "x-amz-bucket-region",
            BucketLocationType: "x-amz-bucket-location-type",
          }),
        }),
      },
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
  output: PutBucketLifecycleConfigurationOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: HttpApiSchema.Empty(200),
        headers: {
          "x-amz-transition-default-minimum-object-size":
            Schema.toCodecStringTree(
              PutBucketLifecycleConfigurationOutput.fields
                .TransitionDefaultMinimumObjectSize,
            ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.renameKeys(response.headers, {
            "x-amz-transition-default-minimum-object-size":
              "TransitionDefaultMinimumObjectSize",
          }),
        encode: (value) => ({
          body: undefined,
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
  output: PutObjectLockConfigurationOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: HttpApiSchema.Empty(200),
        headers: {
          "x-amz-request-charged": Schema.toCodecStringTree(
            PutObjectLockConfigurationOutput.fields.RequestCharged,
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

/** The makeS3Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3Service);
  const bindStreamingOperation = aws.bindStreamingOperation(s3Service);
  const bindOperationPages = aws.bindOperationPages(s3Service);
  const getObjectOperation = {
    name: "GetObject",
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
    output: PutObjectOutput.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: HttpApiSchema.Empty(200),
          headers: {
            "x-amz-version-id": Schema.toCodecStringTree(
              PutObjectOutput.fields.VersionId,
            ),
            "x-amz-object-size": Schema.toCodecStringTree(
              PutObjectOutput.fields.Size,
            ),
            "x-amz-checksum-sha1": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumSHA1,
            ),
            "x-amz-expiration": Schema.toCodecStringTree(
              PutObjectOutput.fields.Expiration,
            ),
            "x-amz-checksum-sha512": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumSHA512,
            ),
            "x-amz-checksum-xxhash3": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumXXHASH3,
            ),
            "x-amz-checksum-type": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumType,
            ),
            "x-amz-checksum-sha256": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumSHA256,
            ),
            "x-amz-server-side-encryption-customer-algorithm":
              Schema.toCodecStringTree(
                PutObjectOutput.fields.SSECustomerAlgorithm,
              ),
            "x-amz-server-side-encryption-bucket-key-enabled":
              Schema.toCodecStringTree(PutObjectOutput.fields.BucketKeyEnabled),
            "x-amz-request-charged": Schema.toCodecStringTree(
              PutObjectOutput.fields.RequestCharged,
            ),
            "x-amz-checksum-xxhash128": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumXXHASH128,
            ),
            "x-amz-checksum-crc64nvme": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumCRC64NVME,
            ),
            etag: Schema.toCodecStringTree(PutObjectOutput.fields.ETag),
            "x-amz-checksum-crc32c": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumCRC32C,
            ),
            "x-amz-server-side-encryption-context": Schema.toCodecStringTree(
              PutObjectOutput.fields.SSEKMSEncryptionContext,
            ),
            "x-amz-checksum-crc32": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumCRC32,
            ),
            "x-amz-server-side-encryption": Schema.toCodecStringTree(
              PutObjectOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-customer-key-md5":
              Schema.toCodecStringTree(
                PutObjectOutput.fields.SSECustomerKeyMD5,
              ),
            "x-amz-checksum-md5": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumMD5,
            ),
            "x-amz-server-side-encryption-aws-kms-key-id":
              Schema.toCodecStringTree(PutObjectOutput.fields.SSEKMSKeyId),
            "x-amz-checksum-xxhash64": Schema.toCodecStringTree(
              PutObjectOutput.fields.ChecksumXXHASH64,
            ),
          },
        },
        {
          decode: (response) =>
            Fx.Struct.renameKeys(response.headers, {
              "x-amz-version-id": "VersionId",
              "x-amz-object-size": "Size",
              "x-amz-checksum-sha1": "ChecksumSHA1",
              "x-amz-expiration": "Expiration",
              "x-amz-checksum-sha512": "ChecksumSHA512",
              "x-amz-checksum-xxhash3": "ChecksumXXHASH3",
              "x-amz-checksum-type": "ChecksumType",
              "x-amz-checksum-sha256": "ChecksumSHA256",
              "x-amz-server-side-encryption-customer-algorithm":
                "SSECustomerAlgorithm",
              "x-amz-server-side-encryption-bucket-key-enabled":
                "BucketKeyEnabled",
              "x-amz-request-charged": "RequestCharged",
              "x-amz-checksum-xxhash128": "ChecksumXXHASH128",
              "x-amz-checksum-crc64nvme": "ChecksumCRC64NVME",
              etag: "ETag",
              "x-amz-checksum-crc32c": "ChecksumCRC32C",
              "x-amz-server-side-encryption-context": "SSEKMSEncryptionContext",
              "x-amz-checksum-crc32": "ChecksumCRC32",
              "x-amz-server-side-encryption": "ServerSideEncryption",
              "x-amz-server-side-encryption-customer-key-md5":
                "SSECustomerKeyMD5",
              "x-amz-checksum-md5": "ChecksumMD5",
              "x-amz-server-side-encryption-aws-kms-key-id": "SSEKMSKeyId",
              "x-amz-checksum-xxhash64": "ChecksumXXHASH64",
            }),
          encode: (value) => ({
            body: undefined,
            headers: Fx.Struct.renameKeys(value, {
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
              BucketKeyEnabled:
                "x-amz-server-side-encryption-bucket-key-enabled",
              RequestCharged: "x-amz-request-charged",
              ChecksumXXHASH128: "x-amz-checksum-xxhash128",
              ChecksumCRC64NVME: "x-amz-checksum-crc64nvme",
              ETag: "etag",
              ChecksumCRC32C: "x-amz-checksum-crc32c",
              SSEKMSEncryptionContext: "x-amz-server-side-encryption-context",
              ChecksumCRC32: "x-amz-checksum-crc32",
              ServerSideEncryption: "x-amz-server-side-encryption",
              SSECustomerKeyMD5:
                "x-amz-server-side-encryption-customer-key-md5",
              ChecksumMD5: "x-amz-checksum-md5",
              SSEKMSKeyId: "x-amz-server-side-encryption-aws-kms-key-id",
              ChecksumXXHASH64: "x-amz-checksum-xxhash64",
            }),
          }),
        },
      ),
    ),
    errors: [
      s3Errors.EncryptionTypeMismatch,
      s3Errors.InvalidRequest,
      s3Errors.InvalidWriteOffset,
      s3Errors.TooManyParts,
    ],
  } as const;
  return {
    /** This operation aborts a multipart upload. After a multipart upload is aborted, no additional parts can be uploaded using that upload ID. The storage consumed by any previously uploaded parts will be freed. However, if any part uploads are currently in progress, those part uploads might or might not succeed. As a result, it might be necessary to abort a given multipart upload multiple times in order to completely free all storage consumed by all parts. */
    abortMultipartUpload: bindOperation(abortMultipartUploadOperation),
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
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketReplication: bindOperation(deleteBucketReplicationOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketTagging: bindOperation(deleteBucketTaggingOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    deleteBucketWebsite: bindOperation(deleteBucketWebsiteOperation),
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
    getBucketReplication: bindOperation(getBucketReplicationOperation),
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
    getObjectLockConfiguration: bindOperation(
      getObjectLockConfigurationOperation,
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
    putBucketTagging: bindOperation(putBucketTaggingOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketVersioning: bindOperation(putBucketVersioningOperation),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putBucketWebsite: bindOperation(putBucketWebsiteOperation),
    /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
    putObject: bindOperation(putObjectOperation),
    /** This operation is not supported for directory buckets. */
    putObjectLockConfiguration: bindOperation(
      putObjectLockConfigurationOperation,
    ),
    /** This operation is not supported for directory buckets. Success means AWS accepted the request. */
    putPublicAccessBlock: bindOperation(putPublicAccessBlockOperation),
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
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBucketsPages: bindOperationPages(listBucketsOperation),
  };
});
