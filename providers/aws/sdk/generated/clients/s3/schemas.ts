// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsDownloadBody, AwsUploadBody } from "@nomoss/aws/model";

import {
  awsXmlList,
  awsXmlMap,
  awsXmlNamespace,
  awsXmlStruct,
} from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type RequestPayer = "requester";

export const RequestPayer = Schema.Literal("requester").annotate({
  identifier: "RequestPayer",
});

export type RequestCharged = "requester";

export const RequestCharged = Schema.Literal("requester").annotate({
  identifier: "RequestCharged",
});

export type CompletedPart = {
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
  readonly PartNumber?: number;
};

export const CompletedPart = awsXmlStruct(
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
    PartNumber: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "CompletedPart" }),
);

export type CompletedMultipartUpload = {
  readonly Parts?: globalThis.ReadonlyArray<CompletedPart>;
};

export const CompletedMultipartUpload = awsXmlStruct(
  Schema.Struct({
    Parts: Schema.optionalKey(awsXmlList(Schema.Array(CompletedPart))),
  }).annotate({ identifier: "CompletedMultipartUpload" }),
  {
    Parts: "Part",
  },
);

export type ChecksumType = "COMPOSITE" | "FULL_OBJECT";

export const ChecksumType = Schema.Literals([
  "COMPOSITE",
  "FULL_OBJECT",
]).annotate({ identifier: "ChecksumType" });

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

export type Metadata = { readonly [x: string]: string };

export const Metadata = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Metadata",
  }),
);

export type MetadataDirective = "COPY" | "REPLACE";

export const MetadataDirective = Schema.Literals(["COPY", "REPLACE"]).annotate({
  identifier: "MetadataDirective",
});

export type TaggingDirective = "COPY" | "REPLACE";

export const TaggingDirective = Schema.Literals(["COPY", "REPLACE"]).annotate({
  identifier: "TaggingDirective",
});

export type AnnotationDirective = "COPY" | "EXCLUDE";

export const AnnotationDirective = Schema.Literals([
  "COPY",
  "EXCLUDE",
]).annotate({ identifier: "AnnotationDirective" });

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

export type CopyObjectResult = {
  readonly ETag?: string;
  readonly LastModified?: string;
  readonly ChecksumType?: ChecksumType;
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
};

export const CopyObjectResult = awsXmlStruct(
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
);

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

export const LocationInfo = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(LocationType),
    Name: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "LocationInfo" }),
);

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

export const BucketInfo = awsXmlStruct(
  Schema.Struct({
    DataRedundancy: Schema.optionalKey(DataRedundancy),
    Type: Schema.optionalKey(BucketType),
  }).annotate({ identifier: "BucketInfo" }),
);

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

export const CreateBucketConfiguration = awsXmlStruct(
  Schema.Struct({
    LocationConstraint: Schema.optionalKey(BucketLocationConstraint),
    Location: Schema.optionalKey(LocationInfo),
    Bucket: Schema.optionalKey(BucketInfo),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag")),
  }).annotate({ identifier: "CreateBucketConfiguration" }),
);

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

export type SessionMode = "ReadOnly" | "ReadWrite";

export const SessionMode = Schema.Literals(["ReadOnly", "ReadWrite"]).annotate({
  identifier: "SessionMode",
});

export type SessionCredentials = {
  readonly AccessKeyId: string;
  readonly SecretAccessKey: string;
  readonly SessionToken: string;
  readonly Expiration: string;
};

export const SessionCredentials = Schema.Struct({
  AccessKeyId: Schema.String,
  SecretAccessKey: Schema.String.annotate({ format: "password" }),
  SessionToken: Schema.String.annotate({ format: "password" }),
  Expiration: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "SessionCredentials" });

export type ObjectIdentifier = {
  readonly Key: string;
  readonly VersionId?: string;
  readonly ETag?: string;
  readonly LastModifiedTime?: string;
  readonly Size?: number;
};

export const ObjectIdentifier = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  ETag: Schema.optionalKey(Schema.String),
  LastModifiedTime: Schema.optionalKey(Schema.String),
  Size: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "ObjectIdentifier" });

export type Delete = {
  readonly Objects: globalThis.ReadonlyArray<ObjectIdentifier>;
  readonly Quiet?: boolean;
};

export const Delete = awsXmlStruct(
  Schema.Struct({
    Objects: awsXmlList(Schema.Array(ObjectIdentifier)),
    Quiet: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "Delete" }),
  {
    Objects: "Object",
  },
);

export type DeletedObject = {
  readonly Key?: string;
  readonly VersionId?: string;
  readonly DeleteMarker?: boolean;
  readonly DeleteMarkerVersionId?: string;
};

export const DeletedObject = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    VersionId: Schema.optionalKey(Schema.String),
    DeleteMarker: Schema.optionalKey(Schema.Boolean),
    DeleteMarkerVersionId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DeletedObject" }),
);

export type ErrorShape = {
  readonly Key?: string;
  readonly VersionId?: string;
  readonly Code?: string;
  readonly Message?: string;
};

export const ErrorShape = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    VersionId: Schema.optionalKey(Schema.String),
    Code: Schema.optionalKey(Schema.String),
    Message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ErrorShape" }),
);

export type BucketAbacStatus = "Enabled" | "Disabled";

export const BucketAbacStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "BucketAbacStatus" });

export type AbacStatus = { readonly Status?: BucketAbacStatus };

export const AbacStatus = awsXmlStruct(
  Schema.Struct({ Status: Schema.optionalKey(BucketAbacStatus) }).annotate({
    identifier: "AbacStatus",
  }),
);

export type BucketAccelerateStatus = "Enabled" | "Suspended";

export const BucketAccelerateStatus = Schema.Literals([
  "Enabled",
  "Suspended",
]).annotate({ identifier: "BucketAccelerateStatus" });

export type Owner = { readonly DisplayName?: string; readonly ID?: string };

export const Owner = awsXmlStruct(
  Schema.Struct({
    DisplayName: Schema.optionalKey(Schema.String),
    ID: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Owner" }),
);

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

export const Grantee = awsXmlStruct(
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
);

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

export const Grant = awsXmlStruct(
  Schema.Struct({
    Grantee: Schema.optionalKey(
      awsXmlNamespace(Grantee, {
        uri: "http://www.w3.org/2001/XMLSchema-instance",
        prefix: "xsi",
      }),
    ),
    Permission: Schema.optionalKey(Permission),
  }).annotate({ identifier: "Grant" }),
);

export type AnalyticsAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const AnalyticsAndOperator = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
  }).annotate({ identifier: "AnalyticsAndOperator" }),
  {
    Tags: "Tag",
  },
);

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

export const StorageClassAnalysis = awsXmlStruct(
  Schema.Struct({
    DataExport: Schema.optionalKey(StorageClassAnalysisDataExport),
  }).annotate({ identifier: "StorageClassAnalysis" }),
);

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

export const CORSRule = awsXmlStruct(
  Schema.Struct({
    ID: Schema.optionalKey(Schema.String),
    AllowedHeaders: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String))),
    AllowedMethods: awsXmlList(Schema.Array(Schema.String)),
    AllowedOrigins: awsXmlList(Schema.Array(Schema.String)),
    ExposeHeaders: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String))),
    MaxAgeSeconds: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "CORSRule" }),
  {
    AllowedHeaders: "AllowedHeader",
    AllowedMethods: "AllowedMethod",
    AllowedOrigins: "AllowedOrigin",
    ExposeHeaders: "ExposeHeader",
  },
);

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

export const BlockedEncryptionTypes = awsXmlStruct(
  Schema.Struct({
    EncryptionType: Schema.optionalKey(
      awsXmlList(Schema.Array(EncryptionType)),
    ),
  }).annotate({ identifier: "BlockedEncryptionTypes" }),
);

export type ServerSideEncryptionRule = {
  readonly ApplyServerSideEncryptionByDefault?: ServerSideEncryptionByDefault;
  readonly BucketKeyEnabled?: boolean;
  readonly BlockedEncryptionTypes?: BlockedEncryptionTypes;
};

export const ServerSideEncryptionRule = awsXmlStruct(
  Schema.Struct({
    ApplyServerSideEncryptionByDefault: Schema.optionalKey(
      ServerSideEncryptionByDefault,
    ),
    BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
    BlockedEncryptionTypes: Schema.optionalKey(BlockedEncryptionTypes),
  }).annotate({ identifier: "ServerSideEncryptionRule" }),
);

export type ServerSideEncryptionConfiguration = {
  readonly Rules: globalThis.ReadonlyArray<ServerSideEncryptionRule>;
};

export const ServerSideEncryptionConfiguration = awsXmlStruct(
  Schema.Struct({
    Rules: awsXmlList(Schema.Array(ServerSideEncryptionRule)),
  }).annotate({ identifier: "ServerSideEncryptionConfiguration" }),
  {
    Rules: "Rule",
  },
);

export type IntelligentTieringAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const IntelligentTieringAndOperator = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
  }).annotate({ identifier: "IntelligentTieringAndOperator" }),
  {
    Tags: "Tag",
  },
);

export type IntelligentTieringFilter = {
  readonly Prefix?: string;
  readonly Tag?: Tag;
  readonly And?: IntelligentTieringAndOperator;
};

export const IntelligentTieringFilter = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tag: Schema.optionalKey(Tag),
    And: Schema.optionalKey(IntelligentTieringAndOperator),
  }).annotate({ identifier: "IntelligentTieringFilter" }),
);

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

export const IntelligentTieringConfiguration = awsXmlStruct(
  Schema.Struct({
    Id: Schema.String,
    Filter: Schema.optionalKey(IntelligentTieringFilter),
    Status: IntelligentTieringStatus,
    Tierings: awsXmlList(Schema.Array(Tiering)),
  }).annotate({ identifier: "IntelligentTieringConfiguration" }),
  {
    Tierings: "Tiering",
  },
);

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

export const InventoryEncryption = awsXmlStruct(
  Schema.Struct({
    SSES3: Schema.optionalKey(SSES3),
    SSEKMS: Schema.optionalKey(SSEKMS),
  }).annotate({ identifier: "InventoryEncryption" }),
  {
    SSES3: "SSE-S3",
    SSEKMS: "SSE-KMS",
  },
);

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
  OptionalFields: Schema.optionalKey(
    awsXmlList(Schema.Array(InventoryOptionalField), "Field"),
  ),
  Schedule: InventorySchedule,
}).annotate({ identifier: "InventoryConfiguration" });

export type LifecycleExpiration = {
  readonly Date?: string;
  readonly Days?: number;
  readonly ExpiredObjectDeleteMarker?: boolean;
};

export const LifecycleExpiration = awsXmlStruct(
  Schema.Struct({
    Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
    Days: Schema.optionalKey(Schema.Finite),
    ExpiredObjectDeleteMarker: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "LifecycleExpiration" }),
);

export type LifecycleRuleAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ObjectSizeGreaterThan?: number;
  readonly ObjectSizeLessThan?: number;
};

export const LifecycleRuleAndOperator = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
    ObjectSizeGreaterThan: Schema.optionalKey(Schema.Finite),
    ObjectSizeLessThan: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "LifecycleRuleAndOperator" }),
  {
    Tags: "Tag",
  },
);

export type LifecycleRuleFilter = {
  readonly Prefix?: string;
  readonly Tag?: Tag;
  readonly ObjectSizeGreaterThan?: number;
  readonly ObjectSizeLessThan?: number;
  readonly And?: LifecycleRuleAndOperator;
};

export const LifecycleRuleFilter = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tag: Schema.optionalKey(Tag),
    ObjectSizeGreaterThan: Schema.optionalKey(Schema.Finite),
    ObjectSizeLessThan: Schema.optionalKey(Schema.Finite),
    And: Schema.optionalKey(LifecycleRuleAndOperator),
  }).annotate({ identifier: "LifecycleRuleFilter" }),
);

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

export const Transition = awsXmlStruct(
  Schema.Struct({
    Date: Schema.optionalKey(Schema.String.annotate({ format: "date-time" })),
    Days: Schema.optionalKey(Schema.Finite),
    StorageClass: Schema.optionalKey(TransitionStorageClass),
  }).annotate({ identifier: "Transition" }),
);

export type NoncurrentVersionTransition = {
  readonly NoncurrentDays?: number;
  readonly StorageClass?: TransitionStorageClass;
  readonly NewerNoncurrentVersions?: number;
};

export const NoncurrentVersionTransition = awsXmlStruct(
  Schema.Struct({
    NoncurrentDays: Schema.optionalKey(Schema.Finite),
    StorageClass: Schema.optionalKey(TransitionStorageClass),
    NewerNoncurrentVersions: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "NoncurrentVersionTransition" }),
);

export type NoncurrentVersionExpiration = {
  readonly NoncurrentDays?: number;
  readonly NewerNoncurrentVersions?: number;
};

export const NoncurrentVersionExpiration = awsXmlStruct(
  Schema.Struct({
    NoncurrentDays: Schema.optionalKey(Schema.Finite),
    NewerNoncurrentVersions: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "NoncurrentVersionExpiration" }),
);

export type AbortIncompleteMultipartUpload = {
  readonly DaysAfterInitiation?: number;
};

export const AbortIncompleteMultipartUpload = awsXmlStruct(
  Schema.Struct({
    DaysAfterInitiation: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "AbortIncompleteMultipartUpload" }),
);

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

export const LifecycleRule = awsXmlStruct(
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
);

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

export const TargetGrant = awsXmlStruct(
  Schema.Struct({
    Grantee: Schema.optionalKey(
      awsXmlNamespace(Grantee, {
        uri: "http://www.w3.org/2001/XMLSchema-instance",
        prefix: "xsi",
      }),
    ),
    Permission: Schema.optionalKey(BucketLogsPermission),
  }).annotate({ identifier: "TargetGrant" }),
);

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

export const PartitionedPrefix = awsXmlStruct(
  Schema.Struct({
    PartitionDateSource: Schema.optionalKey(PartitionDateSource),
  }).annotate({ identifier: "PartitionedPrefix" }),
);

export type TargetObjectKeyFormat = {
  readonly SimplePrefix?: SimplePrefix;
  readonly PartitionedPrefix?: PartitionedPrefix;
};

export const TargetObjectKeyFormat = awsXmlStruct(
  Schema.Struct({
    SimplePrefix: Schema.optionalKey(SimplePrefix),
    PartitionedPrefix: Schema.optionalKey(PartitionedPrefix),
  }).annotate({ identifier: "TargetObjectKeyFormat" }),
);

export type LoggingEnabled = {
  readonly TargetBucket: string;
  readonly TargetGrants?: globalThis.ReadonlyArray<TargetGrant>;
  readonly TargetPrefix: string;
  readonly TargetObjectKeyFormat?: TargetObjectKeyFormat;
};

export const LoggingEnabled = Schema.Struct({
  TargetBucket: Schema.String,
  TargetGrants: Schema.optionalKey(
    awsXmlList(Schema.Array(TargetGrant), "Grant"),
  ),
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

export const DestinationResult = awsXmlStruct(
  Schema.Struct({
    TableBucketType: Schema.optionalKey(S3TablesBucketType),
    TableBucketArn: Schema.optionalKey(Schema.String),
    TableNamespace: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DestinationResult" }),
);

export type ErrorDetails = {
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const ErrorDetails = awsXmlStruct(
  Schema.Struct({
    ErrorCode: Schema.optionalKey(Schema.String),
    ErrorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ErrorDetails" }),
);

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

export const MetricsAndOperator = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
    AccessPointArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MetricsAndOperator" }),
  {
    Tags: "Tag",
  },
);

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

export const FilterRule = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(FilterRuleName),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "FilterRule" }),
);

export type S3KeyFilter = {
  readonly FilterRules?: globalThis.ReadonlyArray<FilterRule>;
};

export const S3KeyFilter = awsXmlStruct(
  Schema.Struct({
    FilterRules: Schema.optionalKey(awsXmlList(Schema.Array(FilterRule))),
  }).annotate({ identifier: "S3KeyFilter" }),
  {
    FilterRules: "FilterRule",
  },
);

export type NotificationConfigurationFilter = { readonly Key?: S3KeyFilter };

export const NotificationConfigurationFilter = awsXmlStruct(
  Schema.Struct({ Key: Schema.optionalKey(S3KeyFilter) }).annotate({
    identifier: "NotificationConfigurationFilter",
  }),
  {
    Key: "S3Key",
  },
);

export type TopicConfiguration = {
  readonly Id?: string;
  readonly TopicArn: string;
  readonly Events: globalThis.ReadonlyArray<Event>;
  readonly Filter?: NotificationConfigurationFilter;
};

export const TopicConfiguration = awsXmlStruct(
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
);

export type QueueConfiguration = {
  readonly Id?: string;
  readonly QueueArn: string;
  readonly Events: globalThis.ReadonlyArray<Event>;
  readonly Filter?: NotificationConfigurationFilter;
};

export const QueueConfiguration = awsXmlStruct(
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
);

export type LambdaFunctionConfiguration = {
  readonly Id?: string;
  readonly LambdaFunctionArn: string;
  readonly Events: globalThis.ReadonlyArray<Event>;
  readonly Filter?: NotificationConfigurationFilter;
};

export const LambdaFunctionConfiguration = awsXmlStruct(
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
);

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

export const OwnershipControls = awsXmlStruct(
  Schema.Struct({
    Rules: awsXmlList(Schema.Array(OwnershipControlsRule)),
  }).annotate({ identifier: "OwnershipControls" }),
  {
    Rules: "Rule",
  },
);

export type PolicyStatus = { readonly IsPublic?: boolean };

export const PolicyStatus = awsXmlStruct(
  Schema.Struct({ IsPublic: Schema.optionalKey(Schema.Boolean) }).annotate({
    identifier: "PolicyStatus",
  }),
);

export type ReplicationRuleAndOperator = {
  readonly Prefix?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ReplicationRuleAndOperator = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag))),
  }).annotate({ identifier: "ReplicationRuleAndOperator" }),
  {
    Tags: "Tag",
  },
);

export type ReplicationRuleFilter = {
  readonly Prefix?: string;
  readonly Tag?: Tag;
  readonly And?: ReplicationRuleAndOperator;
};

export const ReplicationRuleFilter = awsXmlStruct(
  Schema.Struct({
    Prefix: Schema.optionalKey(Schema.String),
    Tag: Schema.optionalKey(Tag),
    And: Schema.optionalKey(ReplicationRuleAndOperator),
  }).annotate({ identifier: "ReplicationRuleFilter" }),
);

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

export const SourceSelectionCriteria = awsXmlStruct(
  Schema.Struct({
    SseKmsEncryptedObjects: Schema.optionalKey(SseKmsEncryptedObjects),
    ReplicaModifications: Schema.optionalKey(ReplicaModifications),
  }).annotate({ identifier: "SourceSelectionCriteria" }),
);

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

export type OwnerOverride = "Destination";

export const OwnerOverride = Schema.Literal("Destination").annotate({
  identifier: "OwnerOverride",
});

export type AccessControlTranslation = { readonly Owner: OwnerOverride };

export const AccessControlTranslation = Schema.Struct({
  Owner: OwnerOverride,
}).annotate({ identifier: "AccessControlTranslation" });

export type EncryptionConfiguration = { readonly ReplicaKmsKeyID?: string };

export const EncryptionConfiguration = awsXmlStruct(
  Schema.Struct({
    ReplicaKmsKeyID: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type ReplicationTimeStatus = "Enabled" | "Disabled";

export const ReplicationTimeStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "ReplicationTimeStatus" });

export type ReplicationTimeValue = { readonly Minutes?: number };

export const ReplicationTimeValue = awsXmlStruct(
  Schema.Struct({ Minutes: Schema.optionalKey(Schema.Finite) }).annotate({
    identifier: "ReplicationTimeValue",
  }),
);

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

export const DeleteMarkerReplication = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(DeleteMarkerReplicationStatus),
  }).annotate({ identifier: "DeleteMarkerReplication" }),
);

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

export const ReplicationConfiguration = awsXmlStruct(
  Schema.Struct({
    Role: Schema.String,
    Rules: awsXmlList(Schema.Array(ReplicationRule)),
  }).annotate({ identifier: "ReplicationConfiguration" }),
  {
    Rules: "Rule",
  },
);

export type Payer = "Requester" | "BucketOwner";

export const Payer = Schema.Literals(["Requester", "BucketOwner"]).annotate({
  identifier: "Payer",
});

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

export const Condition = awsXmlStruct(
  Schema.Struct({
    HttpErrorCodeReturnedEquals: Schema.optionalKey(Schema.String),
    KeyPrefixEquals: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Condition" }),
);

export type Redirect = {
  readonly HostName?: string;
  readonly HttpRedirectCode?: string;
  readonly Protocol?: Protocol;
  readonly ReplaceKeyPrefixWith?: string;
  readonly ReplaceKeyWith?: string;
};

export const Redirect = awsXmlStruct(
  Schema.Struct({
    HostName: Schema.optionalKey(Schema.String),
    HttpRedirectCode: Schema.optionalKey(Schema.String),
    Protocol: Schema.optionalKey(Protocol),
    ReplaceKeyPrefixWith: Schema.optionalKey(Schema.String),
    ReplaceKeyWith: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Redirect" }),
);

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

export type ObjectAttributes =
  | "ETag"
  | "Checksum"
  | "ObjectParts"
  | "StorageClass"
  | "ObjectSize";

export const ObjectAttributes = Schema.Literals([
  "ETag",
  "Checksum",
  "ObjectParts",
  "StorageClass",
  "ObjectSize",
]).annotate({ identifier: "ObjectAttributes" });

export type Checksum = {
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
};

export const Checksum = awsXmlStruct(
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
);

export type ObjectPart = {
  readonly PartNumber?: number;
  readonly Size?: number;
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
};

export const ObjectPart = awsXmlStruct(
  Schema.Struct({
    PartNumber: Schema.optionalKey(Schema.Finite),
    Size: Schema.optionalKey(Schema.Finite),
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
);

export type GetObjectAttributesParts = {
  readonly TotalPartsCount?: number;
  readonly PartNumberMarker?: string;
  readonly NextPartNumberMarker?: string;
  readonly MaxParts?: number;
  readonly IsTruncated?: boolean;
  readonly Parts?: globalThis.ReadonlyArray<ObjectPart>;
};

export const GetObjectAttributesParts = awsXmlStruct(
  Schema.Struct({
    TotalPartsCount: Schema.optionalKey(Schema.Finite),
    PartNumberMarker: Schema.optionalKey(Schema.String),
    NextPartNumberMarker: Schema.optionalKey(Schema.String),
    MaxParts: Schema.optionalKey(Schema.Finite),
    IsTruncated: Schema.optionalKey(Schema.Boolean),
    Parts: Schema.optionalKey(awsXmlList(Schema.Array(ObjectPart))),
  }).annotate({ identifier: "GetObjectAttributesParts" }),
  {
    TotalPartsCount: "PartsCount",
    Parts: "Part",
  },
);

export type ObjectLockLegalHold = {
  readonly Status?: ObjectLockLegalHoldStatus;
};

export const ObjectLockLegalHold = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(ObjectLockLegalHoldStatus),
  }).annotate({ identifier: "ObjectLockLegalHold" }),
);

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

export const EventHoldDuration = awsXmlStruct(
  Schema.Struct({
    Days: Schema.optionalKey(Schema.Finite),
    Years: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "EventHoldDuration" }),
);

export type DefaultRetention = {
  readonly Mode?: ObjectLockRetentionMode;
  readonly Days?: number;
  readonly Years?: number;
  readonly DefaultEventHold?: EventHoldDuration;
};

export const DefaultRetention = awsXmlStruct(
  Schema.Struct({
    Mode: Schema.optionalKey(ObjectLockRetentionMode),
    Days: Schema.optionalKey(Schema.Finite),
    Years: Schema.optionalKey(Schema.Finite),
    DefaultEventHold: Schema.optionalKey(EventHoldDuration),
  }).annotate({ identifier: "DefaultRetention" }),
);

export type ObjectLockRule = { readonly DefaultRetention?: DefaultRetention };

export const ObjectLockRule = awsXmlStruct(
  Schema.Struct({
    DefaultRetention: Schema.optionalKey(DefaultRetention),
  }).annotate({ identifier: "ObjectLockRule" }),
);

export type ObjectLockConfiguration = {
  readonly ObjectLockEnabled?: ObjectLockEnabled;
  readonly Rule?: ObjectLockRule;
};

export const ObjectLockConfiguration = awsXmlStruct(
  Schema.Struct({
    ObjectLockEnabled: Schema.optionalKey(ObjectLockEnabled),
    Rule: Schema.optionalKey(ObjectLockRule),
  }).annotate({ identifier: "ObjectLockConfiguration" }),
);

export type ObjectLockRetention = {
  readonly Mode?: ObjectLockRetentionMode;
  readonly RetainUntilDate?: string;
  readonly EventHold?: ObjectLockEventHold;
  readonly EventHoldDuration?: EventHoldDuration;
};

export const ObjectLockRetention = awsXmlStruct(
  Schema.Struct({
    Mode: Schema.optionalKey(ObjectLockRetentionMode),
    RetainUntilDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    EventHold: Schema.optionalKey(ObjectLockEventHold),
    EventHoldDuration: Schema.optionalKey(EventHoldDuration),
  }).annotate({ identifier: "ObjectLockRetention" }),
);

export type PublicAccessBlockConfiguration = {
  readonly BlockPublicAcls?: boolean;
  readonly IgnorePublicAcls?: boolean;
  readonly BlockPublicPolicy?: boolean;
  readonly RestrictPublicBuckets?: boolean;
};

export const PublicAccessBlockConfiguration = awsXmlStruct(
  Schema.Struct({
    BlockPublicAcls: Schema.optionalKey(Schema.Boolean),
    IgnorePublicAcls: Schema.optionalKey(Schema.Boolean),
    BlockPublicPolicy: Schema.optionalKey(Schema.Boolean),
    RestrictPublicBuckets: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "PublicAccessBlockConfiguration" }),
);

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

export const Bucket = awsXmlStruct(
  Schema.Struct({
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
  }).annotate({ identifier: "Bucket" }),
);

export type EncodingType = "url";

export const EncodingType = Schema.Literal("url").annotate({
  identifier: "EncodingType",
});

export type Initiator = { readonly ID?: string; readonly DisplayName?: string };

export const Initiator = awsXmlStruct(
  Schema.Struct({
    ID: Schema.optionalKey(Schema.String),
    DisplayName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Initiator" }),
);

export type MultipartUpload = {
  readonly UploadId?: string;
  readonly Key?: string;
  readonly Initiated?: string;
  readonly StorageClass?: StorageClass;
  readonly Owner?: Owner;
  readonly Initiator?: Initiator;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ChecksumType?: ChecksumType;
};

export const MultipartUpload = awsXmlStruct(
  Schema.Struct({
    UploadId: Schema.optionalKey(Schema.String),
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Initiated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    StorageClass: Schema.optionalKey(StorageClass),
    Owner: Schema.optionalKey(Owner),
    Initiator: Schema.optionalKey(Initiator),
    ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
    ChecksumType: Schema.optionalKey(ChecksumType),
  }).annotate({ identifier: "MultipartUpload" }),
);

export type CommonPrefix = { readonly Prefix?: string };

export const CommonPrefix = awsXmlStruct(
  Schema.Struct({ Prefix: Schema.optionalKey(Schema.String) }).annotate({
    identifier: "CommonPrefix",
  }),
);

export type AnnotationEntry = {
  readonly AnnotationName: string;
  readonly LastModified: string;
  readonly ETag?: string;
  readonly ChecksumAlgorithm?: globalThis.ReadonlyArray<ChecksumAlgorithm>;
  readonly Size: number;
  readonly ReplicationStatus?: ReplicationStatus;
};

export const AnnotationEntry = Schema.Struct({
  AnnotationName: Schema.String,
  LastModified: Schema.String.annotate({ format: "date-time" }),
  ETag: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(
    awsXmlList(Schema.Array(ChecksumAlgorithm)),
  ),
  Size: Schema.Finite,
  ReplicationStatus: Schema.optionalKey(ReplicationStatus),
}).annotate({ identifier: "AnnotationEntry" });

export type OptionalObjectAttributes = "RestoreStatus";

export const OptionalObjectAttributes = Schema.Literal(
  "RestoreStatus",
).annotate({ identifier: "OptionalObjectAttributes" });

export type ObjectVersionStorageClass = "STANDARD";

export const ObjectVersionStorageClass = Schema.Literal("STANDARD").annotate({
  identifier: "ObjectVersionStorageClass",
});

export type RestoreStatus = {
  readonly IsRestoreInProgress?: boolean;
  readonly RestoreExpiryDate?: string;
};

export const RestoreStatus = awsXmlStruct(
  Schema.Struct({
    IsRestoreInProgress: Schema.optionalKey(Schema.Boolean),
    RestoreExpiryDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "RestoreStatus" }),
);

export type ObjectVersion = {
  readonly ETag?: string;
  readonly ChecksumAlgorithm?: globalThis.ReadonlyArray<ChecksumAlgorithm>;
  readonly ChecksumType?: ChecksumType;
  readonly Size?: number;
  readonly StorageClass?: ObjectVersionStorageClass;
  readonly Key?: string;
  readonly VersionId?: string;
  readonly IsLatest?: boolean;
  readonly LastModified?: string;
  readonly Owner?: Owner;
  readonly RestoreStatus?: RestoreStatus;
};

export const ObjectVersion = awsXmlStruct(
  Schema.Struct({
    ETag: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(
      awsXmlList(Schema.Array(ChecksumAlgorithm)),
    ),
    ChecksumType: Schema.optionalKey(ChecksumType),
    Size: Schema.optionalKey(Schema.Finite),
    StorageClass: Schema.optionalKey(ObjectVersionStorageClass),
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    VersionId: Schema.optionalKey(Schema.String),
    IsLatest: Schema.optionalKey(Schema.Boolean),
    LastModified: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Owner: Schema.optionalKey(Owner),
    RestoreStatus: Schema.optionalKey(RestoreStatus),
  }).annotate({ identifier: "ObjectVersion" }),
);

export type DeleteMarkerEntry = {
  readonly Owner?: Owner;
  readonly Key?: string;
  readonly VersionId?: string;
  readonly IsLatest?: boolean;
  readonly LastModified?: string;
};

export const DeleteMarkerEntry = awsXmlStruct(
  Schema.Struct({
    Owner: Schema.optionalKey(Owner),
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    VersionId: Schema.optionalKey(Schema.String),
    IsLatest: Schema.optionalKey(Schema.Boolean),
    LastModified: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "DeleteMarkerEntry" }),
);

export type ObjectStorageClass =
  | "STANDARD"
  | "REDUCED_REDUNDANCY"
  | "GLACIER"
  | "STANDARD_IA"
  | "ONEZONE_IA"
  | "INTELLIGENT_TIERING"
  | "DEEP_ARCHIVE"
  | "OUTPOSTS"
  | "GLACIER_IR"
  | "SNOW"
  | "EXPRESS_ONEZONE"
  | "FSX_OPENZFS"
  | "FSX_ONTAP"
  | "AWS_BACKUP_WARM"
  | "AWS_BACKUP_LOW_COST_WARM";

export const ObjectStorageClass = Schema.Literals([
  "STANDARD",
  "REDUCED_REDUNDANCY",
  "GLACIER",
  "STANDARD_IA",
  "ONEZONE_IA",
  "INTELLIGENT_TIERING",
  "DEEP_ARCHIVE",
  "OUTPOSTS",
  "GLACIER_IR",
  "SNOW",
  "EXPRESS_ONEZONE",
  "FSX_OPENZFS",
  "FSX_ONTAP",
  "AWS_BACKUP_WARM",
  "AWS_BACKUP_LOW_COST_WARM",
]).annotate({ identifier: "ObjectStorageClass" });

export type ObjectShape = {
  readonly Key?: string;
  readonly LastModified?: string;
  readonly ETag?: string;
  readonly ChecksumAlgorithm?: globalThis.ReadonlyArray<ChecksumAlgorithm>;
  readonly ChecksumType?: ChecksumType;
  readonly Size?: number;
  readonly StorageClass?: ObjectStorageClass;
  readonly Owner?: Owner;
  readonly RestoreStatus?: RestoreStatus;
};

export const ObjectShape = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    LastModified: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ETag: Schema.optionalKey(Schema.String),
    ChecksumAlgorithm: Schema.optionalKey(
      awsXmlList(Schema.Array(ChecksumAlgorithm)),
    ),
    ChecksumType: Schema.optionalKey(ChecksumType),
    Size: Schema.optionalKey(Schema.Finite),
    StorageClass: Schema.optionalKey(ObjectStorageClass),
    Owner: Schema.optionalKey(Owner),
    RestoreStatus: Schema.optionalKey(RestoreStatus),
  }).annotate({ identifier: "ObjectShape" }),
);

export type Part = {
  readonly PartNumber?: number;
  readonly LastModified?: string;
  readonly ETag?: string;
  readonly Size?: number;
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
};

export const Part = awsXmlStruct(
  Schema.Struct({
    PartNumber: Schema.optionalKey(Schema.Finite),
    LastModified: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ETag: Schema.optionalKey(Schema.String),
    Size: Schema.optionalKey(Schema.Finite),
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
);

export type AccelerateConfiguration = {
  readonly Status?: BucketAccelerateStatus;
};

export const AccelerateConfiguration = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(BucketAccelerateStatus),
  }).annotate({ identifier: "AccelerateConfiguration" }),
);

export type AccessControlPolicy = {
  readonly Grants?: globalThis.ReadonlyArray<Grant>;
  readonly Owner?: Owner;
};

export const AccessControlPolicy = awsXmlStruct(
  Schema.Struct({
    Grants: Schema.optionalKey(awsXmlList(Schema.Array(Grant), "Grant")),
    Owner: Schema.optionalKey(Owner),
  }).annotate({ identifier: "AccessControlPolicy" }),
  {
    Grants: "AccessControlList",
  },
);

export type CORSConfiguration = {
  readonly CORSRules: globalThis.ReadonlyArray<CORSRule>;
};

export const CORSConfiguration = awsXmlStruct(
  Schema.Struct({ CORSRules: awsXmlList(Schema.Array(CORSRule)) }).annotate({
    identifier: "CORSConfiguration",
  }),
  {
    CORSRules: "CORSRule",
  },
);

export type BucketLifecycleConfiguration = {
  readonly Rules: globalThis.ReadonlyArray<LifecycleRule>;
};

export const BucketLifecycleConfiguration = awsXmlStruct(
  Schema.Struct({ Rules: awsXmlList(Schema.Array(LifecycleRule)) }).annotate({
    identifier: "BucketLifecycleConfiguration",
  }),
  {
    Rules: "Rule",
  },
);

export type BucketLoggingStatus = { readonly LoggingEnabled?: LoggingEnabled };

export const BucketLoggingStatus = awsXmlStruct(
  Schema.Struct({
    LoggingEnabled: Schema.optionalKey(LoggingEnabled),
  }).annotate({ identifier: "BucketLoggingStatus" }),
);

export type NotificationConfiguration = {
  readonly TopicConfigurations?: globalThis.ReadonlyArray<TopicConfiguration>;
  readonly QueueConfigurations?: globalThis.ReadonlyArray<QueueConfiguration>;
  readonly LambdaFunctionConfigurations?: globalThis.ReadonlyArray<LambdaFunctionConfiguration>;
  readonly EventBridgeConfiguration?: EventBridgeConfiguration;
};

export const NotificationConfiguration = awsXmlStruct(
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
);

export type RequestPaymentConfiguration = { readonly Payer: Payer };

export const RequestPaymentConfiguration = Schema.Struct({
  Payer: Payer,
}).annotate({ identifier: "RequestPaymentConfiguration" });

export type Tagging = { readonly TagSet: globalThis.ReadonlyArray<Tag> };

export const Tagging = Schema.Struct({
  TagSet: awsXmlList(Schema.Array(Tag), "Tag"),
}).annotate({ identifier: "Tagging" });

export type MFADelete = "Enabled" | "Disabled";

export const MFADelete = Schema.Literals(["Enabled", "Disabled"]).annotate({
  identifier: "MFADelete",
});

export type VersioningConfiguration = {
  readonly MFADelete?: MFADelete;
  readonly Status?: BucketVersioningStatus;
};

export const VersioningConfiguration = awsXmlStruct(
  Schema.Struct({
    MFADelete: Schema.optionalKey(MFADelete),
    Status: Schema.optionalKey(BucketVersioningStatus),
  }).annotate({ identifier: "VersioningConfiguration" }),
  {
    MFADelete: "MfaDelete",
  },
);

export type WebsiteConfiguration = {
  readonly ErrorDocument?: ErrorDocument;
  readonly IndexDocument?: IndexDocument;
  readonly RedirectAllRequestsTo?: RedirectAllRequestsTo;
  readonly RoutingRules?: globalThis.ReadonlyArray<RoutingRule>;
};

export const WebsiteConfiguration = awsXmlStruct(
  Schema.Struct({
    ErrorDocument: Schema.optionalKey(ErrorDocument),
    IndexDocument: Schema.optionalKey(IndexDocument),
    RedirectAllRequestsTo: Schema.optionalKey(RedirectAllRequestsTo),
    RoutingRules: Schema.optionalKey(
      awsXmlList(Schema.Array(RoutingRule), "RoutingRule"),
    ),
  }).annotate({ identifier: "WebsiteConfiguration" }),
);

export type Tier = "Standard" | "Bulk" | "Expedited";

export const Tier = Schema.Literals(["Standard", "Bulk", "Expedited"]).annotate(
  { identifier: "Tier" },
);

export type GlacierJobParameters = { readonly Tier: Tier };

export const GlacierJobParameters = Schema.Struct({ Tier: Tier }).annotate({
  identifier: "GlacierJobParameters",
});

export type RestoreRequestType = "SELECT";

export const RestoreRequestType = Schema.Literal("SELECT").annotate({
  identifier: "RestoreRequestType",
});

export type FileHeaderInfo = "USE" | "IGNORE" | "NONE";

export const FileHeaderInfo = Schema.Literals([
  "USE",
  "IGNORE",
  "NONE",
]).annotate({ identifier: "FileHeaderInfo" });

export type CSVInput = {
  readonly FileHeaderInfo?: FileHeaderInfo;
  readonly Comments?: string;
  readonly QuoteEscapeCharacter?: string;
  readonly RecordDelimiter?: string;
  readonly FieldDelimiter?: string;
  readonly QuoteCharacter?: string;
  readonly AllowQuotedRecordDelimiter?: boolean;
};

export const CSVInput = awsXmlStruct(
  Schema.Struct({
    FileHeaderInfo: Schema.optionalKey(FileHeaderInfo),
    Comments: Schema.optionalKey(Schema.String),
    QuoteEscapeCharacter: Schema.optionalKey(Schema.String),
    RecordDelimiter: Schema.optionalKey(Schema.String),
    FieldDelimiter: Schema.optionalKey(Schema.String),
    QuoteCharacter: Schema.optionalKey(Schema.String),
    AllowQuotedRecordDelimiter: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "CSVInput" }),
);

export type CompressionType = "NONE" | "GZIP" | "BZIP2";

export const CompressionType = Schema.Literals([
  "NONE",
  "GZIP",
  "BZIP2",
]).annotate({ identifier: "CompressionType" });

export type JSONType = "DOCUMENT" | "LINES";

export const JSONType = Schema.Literals(["DOCUMENT", "LINES"]).annotate({
  identifier: "JSONType",
});

export type JSONInput = { readonly Type?: JSONType };

export const JSONInput = awsXmlStruct(
  Schema.Struct({ Type: Schema.optionalKey(JSONType) }).annotate({
    identifier: "JSONInput",
  }),
);

export type ParquetInput = { readonly [x: string]: Schema.Json };

export const ParquetInput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "ParquetInput" });

export type InputSerialization = {
  readonly CSV?: CSVInput;
  readonly CompressionType?: CompressionType;
  readonly JSON?: JSONInput;
  readonly Parquet?: ParquetInput;
};

export const InputSerialization = awsXmlStruct(
  Schema.Struct({
    CSV: Schema.optionalKey(CSVInput),
    CompressionType: Schema.optionalKey(CompressionType),
    JSON: Schema.optionalKey(JSONInput),
    Parquet: Schema.optionalKey(ParquetInput),
  }).annotate({ identifier: "InputSerialization" }),
);

export type ExpressionType = "SQL";

export const ExpressionType = Schema.Literal("SQL").annotate({
  identifier: "ExpressionType",
});

export type QuoteFields = "ALWAYS" | "ASNEEDED";

export const QuoteFields = Schema.Literals(["ALWAYS", "ASNEEDED"]).annotate({
  identifier: "QuoteFields",
});

export type CSVOutput = {
  readonly QuoteFields?: QuoteFields;
  readonly QuoteEscapeCharacter?: string;
  readonly RecordDelimiter?: string;
  readonly FieldDelimiter?: string;
  readonly QuoteCharacter?: string;
};

export const CSVOutput = awsXmlStruct(
  Schema.Struct({
    QuoteFields: Schema.optionalKey(QuoteFields),
    QuoteEscapeCharacter: Schema.optionalKey(Schema.String),
    RecordDelimiter: Schema.optionalKey(Schema.String),
    FieldDelimiter: Schema.optionalKey(Schema.String),
    QuoteCharacter: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CSVOutput" }),
);

export type JSONOutput = { readonly RecordDelimiter?: string };

export const JSONOutput = awsXmlStruct(
  Schema.Struct({
    RecordDelimiter: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "JSONOutput" }),
);

export type OutputSerialization = {
  readonly CSV?: CSVOutput;
  readonly JSON?: JSONOutput;
};

export const OutputSerialization = awsXmlStruct(
  Schema.Struct({
    CSV: Schema.optionalKey(CSVOutput),
    JSON: Schema.optionalKey(JSONOutput),
  }).annotate({ identifier: "OutputSerialization" }),
);

export type SelectParameters = {
  readonly InputSerialization: InputSerialization;
  readonly ExpressionType: ExpressionType;
  readonly Expression: string;
  readonly OutputSerialization: OutputSerialization;
};

export const SelectParameters = Schema.Struct({
  InputSerialization: InputSerialization,
  ExpressionType: ExpressionType,
  Expression: Schema.String,
  OutputSerialization: OutputSerialization,
}).annotate({ identifier: "SelectParameters" });

export type Encryption = {
  readonly EncryptionType: ServerSideEncryption;
  readonly KMSKeyId?: string;
  readonly KMSContext?: string;
};

export const Encryption = Schema.Struct({
  EncryptionType: ServerSideEncryption,
  KMSKeyId: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  KMSContext: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Encryption" });

export type MetadataEntry = { readonly Name?: string; readonly Value?: string };

export const MetadataEntry = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MetadataEntry" }),
);

export type S3Location = {
  readonly BucketName: string;
  readonly Prefix: string;
  readonly Encryption?: Encryption;
  readonly CannedACL?: ObjectCannedACL;
  readonly AccessControlList?: globalThis.ReadonlyArray<Grant>;
  readonly Tagging?: Tagging;
  readonly UserMetadata?: globalThis.ReadonlyArray<MetadataEntry>;
  readonly StorageClass?: StorageClass;
};

export const S3Location = Schema.Struct({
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
}).annotate({ identifier: "S3Location" });

export type OutputLocation = { readonly S3?: S3Location };

export const OutputLocation = awsXmlStruct(
  Schema.Struct({ S3: Schema.optionalKey(S3Location) }).annotate({
    identifier: "OutputLocation",
  }),
);

export type RestoreRequest = {
  readonly Days?: number;
  readonly GlacierJobParameters?: GlacierJobParameters;
  readonly Type?: RestoreRequestType;
  readonly Tier?: Tier;
  readonly Description?: string;
  readonly SelectParameters?: SelectParameters;
  readonly OutputLocation?: OutputLocation;
};

export const RestoreRequest = awsXmlStruct(
  Schema.Struct({
    Days: Schema.optionalKey(Schema.Finite),
    GlacierJobParameters: Schema.optionalKey(GlacierJobParameters),
    Type: Schema.optionalKey(RestoreRequestType),
    Tier: Schema.optionalKey(Tier),
    Description: Schema.optionalKey(Schema.String),
    SelectParameters: Schema.optionalKey(SelectParameters),
    OutputLocation: Schema.optionalKey(OutputLocation),
  }).annotate({ identifier: "RestoreRequest" }),
);

export type RequestProgress = { readonly Enabled?: boolean };

export const RequestProgress = awsXmlStruct(
  Schema.Struct({ Enabled: Schema.optionalKey(Schema.Boolean) }).annotate({
    identifier: "RequestProgress",
  }),
);

export type ScanRange = { readonly Start?: number; readonly End?: number };

export const ScanRange = awsXmlStruct(
  Schema.Struct({
    Start: Schema.optionalKey(Schema.Finite),
    End: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "ScanRange" }),
);

export type RecordsEvent = { readonly Payload?: globalThis.Uint8Array };

export const RecordsEvent = awsXmlStruct(
  Schema.Struct({
    Payload: Schema.optionalKey(
      Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }).annotate({ identifier: "RecordsEvent" }),
);

export type Stats = {
  readonly BytesScanned?: number;
  readonly BytesProcessed?: number;
  readonly BytesReturned?: number;
};

export const Stats = awsXmlStruct(
  Schema.Struct({
    BytesScanned: Schema.optionalKey(Schema.Finite),
    BytesProcessed: Schema.optionalKey(Schema.Finite),
    BytesReturned: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "Stats" }),
);

export type StatsEvent = { readonly Details?: Stats };

export const StatsEvent = awsXmlStruct(
  Schema.Struct({ Details: Schema.optionalKey(Stats) }).annotate({
    identifier: "StatsEvent",
  }),
);

export type Progress = {
  readonly BytesScanned?: number;
  readonly BytesProcessed?: number;
  readonly BytesReturned?: number;
};

export const Progress = awsXmlStruct(
  Schema.Struct({
    BytesScanned: Schema.optionalKey(Schema.Finite),
    BytesProcessed: Schema.optionalKey(Schema.Finite),
    BytesReturned: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "Progress" }),
);

export type ProgressEvent = { readonly Details?: Progress };

export const ProgressEvent = awsXmlStruct(
  Schema.Struct({ Details: Schema.optionalKey(Progress) }).annotate({
    identifier: "ProgressEvent",
  }),
);

export type ContinuationEvent = { readonly [x: string]: Schema.Json };

export const ContinuationEvent = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "ContinuationEvent" });

export type EndEvent = { readonly [x: string]: Schema.Json };

export const EndEvent = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "EndEvent" });

export type SelectObjectContentEventStream =
  | { readonly Records: RecordsEvent }
  | { readonly Stats: StatsEvent }
  | { readonly Progress: ProgressEvent }
  | { readonly Cont: ContinuationEvent }
  | { readonly End: EndEvent };

export const SelectObjectContentEventStream = Schema.Union(
  [
    Schema.Struct({ Records: RecordsEvent }).annotate({ title: "Records" }),
    Schema.Struct({ Stats: StatsEvent }).annotate({ title: "Stats" }),
    Schema.Struct({ Progress: ProgressEvent }).annotate({ title: "Progress" }),
    Schema.Struct({ Cont: ContinuationEvent }).annotate({ title: "Cont" }),
    Schema.Struct({ End: EndEvent }).annotate({ title: "End" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SelectObjectContentEventStream" });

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

export type SSEKMSEncryption = {
  readonly KMSKeyArn: string;
  readonly BucketKeyEnabled?: boolean;
};

export const SSEKMSEncryption = Schema.Struct({
  KMSKeyArn: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-zA-Z0-9-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
      }),
    ),
  BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SSEKMSEncryption" });

export type ObjectEncryption = { readonly SSEKMS: SSEKMSEncryption };

export const ObjectEncryption = Schema.Union(
  [
    awsXmlStruct(
      Schema.Struct({ SSEKMS: SSEKMSEncryption }).annotate({ title: "SSEKMS" }),
      {
        SSEKMS: "SSE-KMS",
      },
    ),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ObjectEncryption" });

export type CopyPartResult = {
  readonly ETag?: string;
  readonly LastModified?: string;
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
};

export const CopyPartResult = awsXmlStruct(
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
);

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

export const AbortMultipartUploadOutput = awsXmlStruct(
  Schema.Struct({ RequestCharged: Schema.optionalKey(RequestCharged) }),
);

export type NoSuchUpload = { readonly [x: string]: Schema.Json };

export const NoSuchUpload = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type CompleteMultipartUploadRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly MultipartUpload?: CompletedMultipartUpload;
  readonly UploadId: string;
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
  readonly MpuObjectSize?: number;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly IfMatch?: string;
  readonly IfNoneMatch?: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
};

export const CompleteMultipartUploadRequest = awsXmlStruct(
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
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
    MpuObjectSize: Schema.optionalKey(Schema.Finite),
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
);

export type CompleteMultipartUploadOutput = {
  readonly Location?: string;
  readonly Bucket?: string;
  readonly Key?: string;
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
  readonly SSEKMSKeyId?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly RequestCharged?: RequestCharged;
};

export const CompleteMultipartUploadOutput = awsXmlStruct(
  Schema.Struct({
    Location: Schema.optionalKey(Schema.String),
    Bucket: Schema.optionalKey(Schema.String),
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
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
);

export type CopyObjectRequest = {
  readonly ACL?: ObjectCannedACL;
  readonly Bucket: string;
  readonly CacheControl?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ContentDisposition?: string;
  readonly ContentEncoding?: string;
  readonly ContentLanguage?: string;
  readonly ContentType?: string;
  readonly CopySource: string;
  readonly CopySourceIfMatch?: string;
  readonly CopySourceIfModifiedSince?: string;
  readonly CopySourceIfNoneMatch?: string;
  readonly CopySourceIfUnmodifiedSince?: string;
  readonly Expires?: string;
  readonly GrantFullControl?: string;
  readonly GrantRead?: string;
  readonly GrantReadACP?: string;
  readonly GrantWriteACP?: string;
  readonly IfMatch?: string;
  readonly IfNoneMatch?: string;
  readonly Key: string;
  readonly Metadata?: Metadata;
  readonly MetadataDirective?: MetadataDirective;
  readonly TaggingDirective?: TaggingDirective;
  readonly AnnotationDirective?: AnnotationDirective;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly StorageClass?: StorageClass;
  readonly WebsiteRedirectLocation?: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly SSEKMSKeyId?: string;
  readonly SSEKMSEncryptionContext?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly CopySourceSSECustomerAlgorithm?: string;
  readonly CopySourceSSECustomerKey?: string;
  readonly CopySourceSSECustomerKeyMD5?: string;
  readonly RequestPayer?: RequestPayer;
  readonly Tagging?: string;
  readonly ObjectLockMode?: ObjectLockMode;
  readonly ObjectLockRetainUntilDate?: string;
  readonly ObjectLockLegalHoldStatus?: ObjectLockLegalHoldStatus;
  readonly ObjectLockEventHold?: ObjectLockEventHold;
  readonly ObjectLockEventHoldDurationDays?: number;
  readonly ObjectLockEventHoldDurationYears?: number;
  readonly ExpectedBucketOwner?: string;
  readonly ExpectedSourceBucketOwner?: string;
};

export const CopyObjectRequest = Schema.Struct({
  ACL: Schema.optionalKey(ObjectCannedACL),
  Bucket: Schema.String,
  CacheControl: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ContentDisposition: Schema.optionalKey(Schema.String),
  ContentEncoding: Schema.optionalKey(Schema.String),
  ContentLanguage: Schema.optionalKey(Schema.String),
  ContentType: Schema.optionalKey(Schema.String),
  CopySource: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\/?.+\\/.+$", "u")).annotate({
      expected: "a string matching the RegExp ^\\/?.+\\/.+$",
    }),
  ),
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
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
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
  ObjectLockEventHoldDurationDays: Schema.optionalKey(Schema.Finite),
  ObjectLockEventHoldDurationYears: Schema.optionalKey(Schema.Finite),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ExpectedSourceBucketOwner: Schema.optionalKey(Schema.String),
});

export type CopyObjectOutput = {
  readonly CopyObjectResult?: CopyObjectResult;
  readonly Expiration?: string;
  readonly CopySourceVersionId?: string;
  readonly VersionId?: string;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly SSEKMSKeyId?: string;
  readonly SSEKMSEncryptionContext?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly RequestCharged?: RequestCharged;
};

export const CopyObjectOutput = awsXmlStruct(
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
);

export type ObjectNotInActiveTierError = { readonly [x: string]: Schema.Json };

export const ObjectNotInActiveTierError = Schema.Record(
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

export const CreateBucketOutput = awsXmlStruct(
  Schema.Struct({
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
  }),
);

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

export type CreateMultipartUploadRequest = {
  readonly ACL?: ObjectCannedACL;
  readonly Bucket: string;
  readonly CacheControl?: string;
  readonly ContentDisposition?: string;
  readonly ContentEncoding?: string;
  readonly ContentLanguage?: string;
  readonly ContentType?: string;
  readonly Expires?: string;
  readonly GrantFullControl?: string;
  readonly GrantRead?: string;
  readonly GrantReadACP?: string;
  readonly GrantWriteACP?: string;
  readonly Key: string;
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
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ChecksumType?: ChecksumType;
};

export const CreateMultipartUploadRequest = Schema.Struct({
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
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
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
  ObjectLockEventHoldDurationDays: Schema.optionalKey(Schema.Finite),
  ObjectLockEventHoldDurationYears: Schema.optionalKey(Schema.Finite),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ChecksumType: Schema.optionalKey(ChecksumType),
});

export type CreateMultipartUploadOutput = {
  readonly AbortDate?: string;
  readonly AbortRuleId?: string;
  readonly Bucket?: string;
  readonly Key?: string;
  readonly UploadId?: string;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly SSEKMSKeyId?: string;
  readonly SSEKMSEncryptionContext?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly RequestCharged?: RequestCharged;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ChecksumType?: ChecksumType;
};

export const CreateMultipartUploadOutput = awsXmlStruct(
  Schema.Struct({
    AbortDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AbortRuleId: Schema.optionalKey(Schema.String),
    Bucket: Schema.optionalKey(Schema.String),
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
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
);

export type CreateSessionRequest = {
  readonly SessionMode?: SessionMode;
  readonly Bucket: string;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly SSEKMSKeyId?: string;
  readonly SSEKMSEncryptionContext?: string;
  readonly BucketKeyEnabled?: boolean;
};

export const CreateSessionRequest = Schema.Struct({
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
});

export type CreateSessionOutput = {
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly SSEKMSKeyId?: string;
  readonly SSEKMSEncryptionContext?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly Credentials: SessionCredentials;
};

export const CreateSessionOutput = awsXmlStruct(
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
);

export type NoSuchBucket = { readonly [x: string]: Schema.Json };

export const NoSuchBucket = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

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

export type DeleteBucketPolicyRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteBucketPolicyRequest = Schema.Struct({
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

export type DeleteObjectRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly MFA?: string;
  readonly VersionId?: string;
  readonly RequestPayer?: RequestPayer;
  readonly BypassGovernanceRetention?: boolean;
  readonly ExpectedBucketOwner?: string;
  readonly IfMatch?: string;
  readonly IfMatchLastModifiedTime?: string;
  readonly IfMatchSize?: number;
};

export const DeleteObjectRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  MFA: Schema.optionalKey(Schema.String),
  VersionId: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  BypassGovernanceRetention: Schema.optionalKey(Schema.Boolean),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  IfMatch: Schema.optionalKey(Schema.String),
  IfMatchLastModifiedTime: Schema.optionalKey(Schema.String),
  IfMatchSize: Schema.optionalKey(Schema.Finite),
});

export type DeleteObjectOutput = {
  readonly DeleteMarker?: boolean;
  readonly VersionId?: string;
  readonly RequestCharged?: RequestCharged;
};

export const DeleteObjectOutput = awsXmlStruct(
  Schema.Struct({
    DeleteMarker: Schema.optionalKey(Schema.Boolean),
    VersionId: Schema.optionalKey(Schema.String),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
);

export type DeleteObjectAnnotationRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly AnnotationName: string;
  readonly VersionId?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly ObjectIfMatch?: string;
};

export const DeleteObjectAnnotationRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  AnnotationName: Schema.String,
  VersionId: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ObjectIfMatch: Schema.optionalKey(Schema.String),
});

export type DeleteObjectAnnotationOutput = {
  readonly ObjectVersionId?: string;
  readonly RequestCharged?: RequestCharged;
};

export const DeleteObjectAnnotationOutput = awsXmlStruct(
  Schema.Struct({
    ObjectVersionId: Schema.optionalKey(Schema.String),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
);

export type NoSuchKey = { readonly [x: string]: Schema.Json };

export const NoSuchKey = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteObjectTaggingRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly ExpectedBucketOwner?: string;
};

export const DeleteObjectTaggingRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type DeleteObjectTaggingOutput = { readonly VersionId?: string };

export const DeleteObjectTaggingOutput = awsXmlStruct(
  Schema.Struct({ VersionId: Schema.optionalKey(Schema.String) }),
);

export type DeleteObjectsRequest = {
  readonly Bucket: string;
  readonly Delete: Delete;
  readonly MFA?: string;
  readonly RequestPayer?: RequestPayer;
  readonly BypassGovernanceRetention?: boolean;
  readonly ExpectedBucketOwner?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
};

export const DeleteObjectsRequest = Schema.Struct({
  Bucket: Schema.String,
  Delete: Delete,
  MFA: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  BypassGovernanceRetention: Schema.optionalKey(Schema.Boolean),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
});

export type DeleteObjectsOutput = {
  readonly Deleted?: globalThis.ReadonlyArray<DeletedObject>;
  readonly RequestCharged?: RequestCharged;
  readonly Errors?: globalThis.ReadonlyArray<ErrorShape>;
};

export const DeleteObjectsOutput = awsXmlStruct(
  Schema.Struct({
    Deleted: Schema.optionalKey(awsXmlList(Schema.Array(DeletedObject))),
    RequestCharged: Schema.optionalKey(RequestCharged),
    Errors: Schema.optionalKey(awsXmlList(Schema.Array(ErrorShape))),
  }),
  {
    Errors: "Error",
  },
);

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

export const GetBucketAbacOutput = awsXmlStruct(
  Schema.Struct({ AbacStatus: Schema.optionalKey(AbacStatus) }),
);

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

export const GetBucketAccelerateConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(BucketAccelerateStatus),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
);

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

export const GetBucketAclOutput = awsXmlStruct(
  Schema.Struct({
    Owner: Schema.optionalKey(Owner),
    Grants: Schema.optionalKey(awsXmlList(Schema.Array(Grant), "Grant")),
  }),
  {
    Grants: "AccessControlList",
  },
);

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

export const GetBucketAnalyticsConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    AnalyticsConfiguration: Schema.optionalKey(AnalyticsConfiguration),
  }),
);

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

export const GetBucketCorsOutput = awsXmlStruct(
  Schema.Struct({
    CORSRules: Schema.optionalKey(awsXmlList(Schema.Array(CORSRule))),
  }),
  {
    CORSRules: "CORSRule",
  },
);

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

export const GetBucketEncryptionOutput = awsXmlStruct(
  Schema.Struct({
    ServerSideEncryptionConfiguration: Schema.optionalKey(
      ServerSideEncryptionConfiguration,
    ),
  }),
);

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

export const GetBucketIntelligentTieringConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    IntelligentTieringConfiguration: Schema.optionalKey(
      IntelligentTieringConfiguration,
    ),
  }),
);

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

export const GetBucketInventoryConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    InventoryConfiguration: Schema.optionalKey(InventoryConfiguration),
  }),
);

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

export const GetBucketLifecycleConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    Rules: Schema.optionalKey(awsXmlList(Schema.Array(LifecycleRule))),
    TransitionDefaultMinimumObjectSize: Schema.optionalKey(
      TransitionDefaultMinimumObjectSize,
    ),
  }),
  {
    Rules: "Rule",
  },
);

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

export const GetBucketLocationOutput = awsXmlStruct(
  Schema.Struct({
    LocationConstraint: Schema.optionalKey(BucketLocationConstraint),
  }),
);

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

export const GetBucketLoggingOutput = awsXmlStruct(
  Schema.Struct({ LoggingEnabled: Schema.optionalKey(LoggingEnabled) }),
);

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

export const GetBucketMetadataConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    GetBucketMetadataConfigurationResult: Schema.optionalKey(
      GetBucketMetadataConfigurationResult,
    ),
  }),
);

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

export const GetBucketMetadataTableConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    GetBucketMetadataTableConfigurationResult: Schema.optionalKey(
      GetBucketMetadataTableConfigurationResult,
    ),
  }),
);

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

export const GetBucketMetricsConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    MetricsConfiguration: Schema.optionalKey(MetricsConfiguration),
  }),
);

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

export const NotificationConfiguration1 = awsXmlStruct(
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
);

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

export const GetBucketOwnershipControlsOutput = awsXmlStruct(
  Schema.Struct({ OwnershipControls: Schema.optionalKey(OwnershipControls) }),
);

export type GetBucketPolicyRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketPolicyRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketPolicyOutput = { readonly Policy?: string };

export const GetBucketPolicyOutput = awsXmlStruct(
  Schema.Struct({ Policy: Schema.optionalKey(Schema.String) }),
);

export type GetBucketPolicyStatusRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketPolicyStatusRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketPolicyStatusOutput = {
  readonly PolicyStatus?: PolicyStatus;
};

export const GetBucketPolicyStatusOutput = awsXmlStruct(
  Schema.Struct({ PolicyStatus: Schema.optionalKey(PolicyStatus) }),
);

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

export const GetBucketReplicationOutput = awsXmlStruct(
  Schema.Struct({
    ReplicationConfiguration: Schema.optionalKey(ReplicationConfiguration),
  }),
);

export type GetBucketRequestPaymentRequest = {
  readonly Bucket: string;
  readonly ExpectedBucketOwner?: string;
};

export const GetBucketRequestPaymentRequest = Schema.Struct({
  Bucket: Schema.String,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetBucketRequestPaymentOutput = { readonly Payer?: Payer };

export const GetBucketRequestPaymentOutput = awsXmlStruct(
  Schema.Struct({ Payer: Schema.optionalKey(Payer) }),
);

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
  TagSet: awsXmlList(Schema.Array(Tag), "Tag"),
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

export const GetBucketVersioningOutput = awsXmlStruct(
  Schema.Struct({
    Status: Schema.optionalKey(BucketVersioningStatus),
    MFADelete: Schema.optionalKey(MFADeleteStatus),
  }),
  {
    MFADelete: "MfaDelete",
  },
);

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

export const GetBucketWebsiteOutput = awsXmlStruct(
  Schema.Struct({
    RedirectAllRequestsTo: Schema.optionalKey(RedirectAllRequestsTo),
    IndexDocument: Schema.optionalKey(IndexDocument),
    ErrorDocument: Schema.optionalKey(ErrorDocument),
    RoutingRules: Schema.optionalKey(
      awsXmlList(Schema.Array(RoutingRule), "RoutingRule"),
    ),
  }),
);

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

export const GetObjectOutput = awsXmlStruct(
  Schema.Struct({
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
  }),
);

export type InvalidObjectState = {
  readonly StorageClass?: StorageClass;
  readonly AccessTier?: IntelligentTieringAccessTier;
};

export const InvalidObjectState = awsXmlStruct(
  Schema.Struct({
    StorageClass: Schema.optionalKey(StorageClass),
    AccessTier: Schema.optionalKey(IntelligentTieringAccessTier),
  }),
);

export type GetObjectAclRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
};

export const GetObjectAclRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetObjectAclOutput = {
  readonly Owner?: Owner;
  readonly Grants?: globalThis.ReadonlyArray<Grant>;
  readonly RequestCharged?: RequestCharged;
};

export const GetObjectAclOutput = awsXmlStruct(
  Schema.Struct({
    Owner: Schema.optionalKey(Owner),
    Grants: Schema.optionalKey(awsXmlList(Schema.Array(Grant), "Grant")),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
  {
    Grants: "AccessControlList",
  },
);

export type GetObjectAnnotationRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly AnnotationName: string;
  readonly VersionId?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly ChecksumMode?: ChecksumMode;
};

export const GetObjectAnnotationRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  AnnotationName: Schema.String,
  VersionId: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ChecksumMode: Schema.optionalKey(ChecksumMode),
});

export type GetObjectAnnotationOutput = {
  readonly AnnotationPayload?: typeof AwsDownloadBody.Type;
  readonly ObjectVersionId?: string;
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
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly RequestCharged?: RequestCharged;
  readonly ReplicationStatus?: ReplicationStatus;
};

export const GetObjectAnnotationOutput = awsXmlStruct(
  Schema.Struct({
    AnnotationPayload: Schema.optionalKey(AwsDownloadBody),
    ObjectVersionId: Schema.optionalKey(Schema.String),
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
    ServerSideEncryption: Schema.optionalKey(ServerSideEncryption),
    RequestCharged: Schema.optionalKey(RequestCharged),
    ReplicationStatus: Schema.optionalKey(ReplicationStatus),
  }),
);

export type NoSuchAnnotation = { readonly [x: string]: Schema.Json };

export const NoSuchAnnotation = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type GetObjectAttributesRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly MaxParts?: number;
  readonly PartNumberMarker?: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly ObjectAttributes: globalThis.ReadonlyArray<ObjectAttributes>;
};

export const GetObjectAttributesRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  MaxParts: Schema.optionalKey(Schema.Finite),
  PartNumberMarker: Schema.optionalKey(Schema.String),
  SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
  SSECustomerKey: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ObjectAttributes: awsXmlList(Schema.Array(ObjectAttributes), "member"),
});

export type GetObjectAttributesOutput = {
  readonly DeleteMarker?: boolean;
  readonly LastModified?: string;
  readonly VersionId?: string;
  readonly RequestCharged?: RequestCharged;
  readonly ETag?: string;
  readonly Checksum?: Checksum;
  readonly ObjectParts?: GetObjectAttributesParts;
  readonly StorageClass?: StorageClass;
  readonly ObjectSize?: number;
};

export const GetObjectAttributesOutput = awsXmlStruct(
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
    ObjectSize: Schema.optionalKey(Schema.Finite),
  }),
);

export type GetObjectLegalHoldRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
};

export const GetObjectLegalHoldRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetObjectLegalHoldOutput = {
  readonly LegalHold?: ObjectLockLegalHold;
};

export const GetObjectLegalHoldOutput = awsXmlStruct(
  Schema.Struct({ LegalHold: Schema.optionalKey(ObjectLockLegalHold) }),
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

export const GetObjectLockConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    ObjectLockConfiguration: Schema.optionalKey(ObjectLockConfiguration),
  }),
);

export type GetObjectRetentionRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
};

export const GetObjectRetentionRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetObjectRetentionOutput = {
  readonly Retention?: ObjectLockRetention;
};

export const GetObjectRetentionOutput = awsXmlStruct(
  Schema.Struct({ Retention: Schema.optionalKey(ObjectLockRetention) }),
);

export type GetObjectTaggingRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly ExpectedBucketOwner?: string;
  readonly RequestPayer?: RequestPayer;
};

export const GetObjectTaggingRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
});

export type GetObjectTaggingOutput = {
  readonly VersionId?: string;
  readonly TagSet: globalThis.ReadonlyArray<Tag>;
};

export const GetObjectTaggingOutput = awsXmlStruct(
  Schema.Struct({
    VersionId: Schema.optionalKey(Schema.String),
    TagSet: awsXmlList(Schema.Array(Tag), "Tag"),
  }),
);

export type GetObjectTorrentRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
};

export const GetObjectTorrentRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type GetObjectTorrentOutput = {
  readonly Body?: typeof AwsDownloadBody.Type;
  readonly RequestCharged?: RequestCharged;
};

export const GetObjectTorrentOutput = awsXmlStruct(
  Schema.Struct({
    Body: Schema.optionalKey(AwsDownloadBody),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
);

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

export const GetPublicAccessBlockOutput = awsXmlStruct(
  Schema.Struct({
    PublicAccessBlockConfiguration: Schema.optionalKey(
      PublicAccessBlockConfiguration,
    ),
  }),
);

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

export const HeadBucketOutput = awsXmlStruct(
  Schema.Struct({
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
  }),
);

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

export const HeadObjectOutput = awsXmlStruct(
  Schema.Struct({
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
  }),
);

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

export const ListBucketAnalyticsConfigurationsOutput = awsXmlStruct(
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
);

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

export const ListBucketIntelligentTieringConfigurationsOutput = awsXmlStruct(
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
);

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

export const ListBucketInventoryConfigurationsOutput = awsXmlStruct(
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
);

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

export const ListBucketMetricsConfigurationsOutput = awsXmlStruct(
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
);

export type ListBucketsRequest = {
  readonly MaxBuckets?: number;
  readonly ContinuationToken?: string;
  readonly Prefix?: string;
  readonly BucketRegion?: string;
};

export const ListBucketsRequest = awsXmlStruct(
  Schema.Struct({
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
  }),
);

export type ListBucketsOutput = {
  readonly Buckets?: globalThis.ReadonlyArray<Bucket>;
  readonly Owner?: Owner;
  readonly ContinuationToken?: string;
  readonly Prefix?: string;
};

export const ListBucketsOutput = awsXmlStruct(
  Schema.Struct({
    Buckets: Schema.optionalKey(awsXmlList(Schema.Array(Bucket), "Bucket")),
    Owner: Schema.optionalKey(Owner),
    ContinuationToken: Schema.optionalKey(Schema.String),
    Prefix: Schema.optionalKey(Schema.String),
  }),
);

export type ListDirectoryBucketsRequest = {
  readonly ContinuationToken?: string;
  readonly MaxDirectoryBuckets?: number;
};

export const ListDirectoryBucketsRequest = awsXmlStruct(
  Schema.Struct({
    ContinuationToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    MaxDirectoryBuckets: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListDirectoryBucketsOutput = {
  readonly Buckets?: globalThis.ReadonlyArray<Bucket>;
  readonly ContinuationToken?: string;
};

export const ListDirectoryBucketsOutput = awsXmlStruct(
  Schema.Struct({
    Buckets: Schema.optionalKey(awsXmlList(Schema.Array(Bucket), "Bucket")),
    ContinuationToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }),
);

export type ListMultipartUploadsRequest = {
  readonly Bucket: string;
  readonly Delimiter?: string;
  readonly EncodingType?: EncodingType;
  readonly KeyMarker?: string;
  readonly MaxUploads?: number;
  readonly Prefix?: string;
  readonly UploadIdMarker?: string;
  readonly ExpectedBucketOwner?: string;
  readonly RequestPayer?: RequestPayer;
};

export const ListMultipartUploadsRequest = Schema.Struct({
  Bucket: Schema.String,
  Delimiter: Schema.optionalKey(Schema.String),
  EncodingType: Schema.optionalKey(EncodingType),
  KeyMarker: Schema.optionalKey(Schema.String),
  MaxUploads: Schema.optionalKey(Schema.Finite),
  Prefix: Schema.optionalKey(Schema.String),
  UploadIdMarker: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
});

export type ListMultipartUploadsOutput = {
  readonly Bucket?: string;
  readonly KeyMarker?: string;
  readonly UploadIdMarker?: string;
  readonly NextKeyMarker?: string;
  readonly Prefix?: string;
  readonly Delimiter?: string;
  readonly NextUploadIdMarker?: string;
  readonly MaxUploads?: number;
  readonly IsTruncated?: boolean;
  readonly Uploads?: globalThis.ReadonlyArray<MultipartUpload>;
  readonly CommonPrefixes?: globalThis.ReadonlyArray<CommonPrefix>;
  readonly EncodingType?: EncodingType;
  readonly RequestCharged?: RequestCharged;
};

export const ListMultipartUploadsOutput = awsXmlStruct(
  Schema.Struct({
    Bucket: Schema.optionalKey(Schema.String),
    KeyMarker: Schema.optionalKey(Schema.String),
    UploadIdMarker: Schema.optionalKey(Schema.String),
    NextKeyMarker: Schema.optionalKey(Schema.String),
    Prefix: Schema.optionalKey(Schema.String),
    Delimiter: Schema.optionalKey(Schema.String),
    NextUploadIdMarker: Schema.optionalKey(Schema.String),
    MaxUploads: Schema.optionalKey(Schema.Finite),
    IsTruncated: Schema.optionalKey(Schema.Boolean),
    Uploads: Schema.optionalKey(awsXmlList(Schema.Array(MultipartUpload))),
    CommonPrefixes: Schema.optionalKey(awsXmlList(Schema.Array(CommonPrefix))),
    EncodingType: Schema.optionalKey(EncodingType),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
  {
    Uploads: "Upload",
  },
);

export type ListObjectAnnotationsRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly MaxAnnotationResults?: number;
  readonly AnnotationPrefix?: string;
  readonly ContinuationToken?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
};

export const ListObjectAnnotationsRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  MaxAnnotationResults: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  ),
  AnnotationPrefix: Schema.optionalKey(Schema.String),
  ContinuationToken: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type ListObjectAnnotationsOutput = {
  readonly Annotations?: globalThis.ReadonlyArray<AnnotationEntry>;
  readonly Bucket?: string;
  readonly Key?: string;
  readonly ObjectVersionId?: string;
  readonly AnnotationPrefix?: string;
  readonly MaxAnnotationResults?: number;
  readonly AnnotationCount?: number;
  readonly ContinuationToken?: string;
  readonly NextContinuationToken?: string;
  readonly RequestCharged?: RequestCharged;
};

export const ListObjectAnnotationsOutput = awsXmlStruct(
  Schema.Struct({
    Annotations: Schema.optionalKey(
      awsXmlList(Schema.Array(AnnotationEntry), "AnnotationEntry"),
    ),
    Bucket: Schema.optionalKey(Schema.String),
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ObjectVersionId: Schema.optionalKey(Schema.String),
    AnnotationPrefix: Schema.optionalKey(Schema.String),
    MaxAnnotationResults: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    AnnotationCount: Schema.optionalKey(Schema.Finite),
    ContinuationToken: Schema.optionalKey(Schema.String),
    NextContinuationToken: Schema.optionalKey(Schema.String),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
);

export type InvalidPrefix = { readonly [x: string]: Schema.Json };

export const InvalidPrefix = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type ListObjectVersionsRequest = {
  readonly Bucket: string;
  readonly Delimiter?: string;
  readonly EncodingType?: EncodingType;
  readonly KeyMarker?: string;
  readonly MaxKeys?: number;
  readonly Prefix?: string;
  readonly VersionIdMarker?: string;
  readonly ExpectedBucketOwner?: string;
  readonly RequestPayer?: RequestPayer;
  readonly OptionalObjectAttributes?: globalThis.ReadonlyArray<OptionalObjectAttributes>;
};

export const ListObjectVersionsRequest = Schema.Struct({
  Bucket: Schema.String,
  Delimiter: Schema.optionalKey(Schema.String),
  EncodingType: Schema.optionalKey(EncodingType),
  KeyMarker: Schema.optionalKey(Schema.String),
  MaxKeys: Schema.optionalKey(Schema.Finite),
  Prefix: Schema.optionalKey(Schema.String),
  VersionIdMarker: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  OptionalObjectAttributes: Schema.optionalKey(
    awsXmlList(Schema.Array(OptionalObjectAttributes), "member"),
  ),
});

export type ListObjectVersionsOutput = {
  readonly IsTruncated?: boolean;
  readonly KeyMarker?: string;
  readonly VersionIdMarker?: string;
  readonly NextKeyMarker?: string;
  readonly NextVersionIdMarker?: string;
  readonly Versions?: globalThis.ReadonlyArray<ObjectVersion>;
  readonly DeleteMarkers?: globalThis.ReadonlyArray<DeleteMarkerEntry>;
  readonly Name?: string;
  readonly Prefix?: string;
  readonly Delimiter?: string;
  readonly MaxKeys?: number;
  readonly CommonPrefixes?: globalThis.ReadonlyArray<CommonPrefix>;
  readonly EncodingType?: EncodingType;
  readonly RequestCharged?: RequestCharged;
};

export const ListObjectVersionsOutput = awsXmlStruct(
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
    MaxKeys: Schema.optionalKey(Schema.Finite),
    CommonPrefixes: Schema.optionalKey(awsXmlList(Schema.Array(CommonPrefix))),
    EncodingType: Schema.optionalKey(EncodingType),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
  {
    Versions: "Version",
    DeleteMarkers: "DeleteMarker",
  },
);

export type ListObjectsRequest = {
  readonly Bucket: string;
  readonly Delimiter?: string;
  readonly EncodingType?: EncodingType;
  readonly Marker?: string;
  readonly MaxKeys?: number;
  readonly Prefix?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly OptionalObjectAttributes?: globalThis.ReadonlyArray<OptionalObjectAttributes>;
};

export const ListObjectsRequest = Schema.Struct({
  Bucket: Schema.String,
  Delimiter: Schema.optionalKey(Schema.String),
  EncodingType: Schema.optionalKey(EncodingType),
  Marker: Schema.optionalKey(Schema.String),
  MaxKeys: Schema.optionalKey(Schema.Finite),
  Prefix: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  OptionalObjectAttributes: Schema.optionalKey(
    awsXmlList(Schema.Array(OptionalObjectAttributes), "member"),
  ),
});

export type ListObjectsOutput = {
  readonly IsTruncated?: boolean;
  readonly Marker?: string;
  readonly NextMarker?: string;
  readonly Contents?: globalThis.ReadonlyArray<ObjectShape>;
  readonly Name?: string;
  readonly Prefix?: string;
  readonly Delimiter?: string;
  readonly MaxKeys?: number;
  readonly CommonPrefixes?: globalThis.ReadonlyArray<CommonPrefix>;
  readonly EncodingType?: EncodingType;
  readonly RequestCharged?: RequestCharged;
};

export const ListObjectsOutput = awsXmlStruct(
  Schema.Struct({
    IsTruncated: Schema.optionalKey(Schema.Boolean),
    Marker: Schema.optionalKey(Schema.String),
    NextMarker: Schema.optionalKey(Schema.String),
    Contents: Schema.optionalKey(awsXmlList(Schema.Array(ObjectShape))),
    Name: Schema.optionalKey(Schema.String),
    Prefix: Schema.optionalKey(Schema.String),
    Delimiter: Schema.optionalKey(Schema.String),
    MaxKeys: Schema.optionalKey(Schema.Finite),
    CommonPrefixes: Schema.optionalKey(awsXmlList(Schema.Array(CommonPrefix))),
    EncodingType: Schema.optionalKey(EncodingType),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
);

export type ListObjectsV2Request = {
  readonly Bucket: string;
  readonly Delimiter?: string;
  readonly EncodingType?: EncodingType;
  readonly MaxKeys?: number;
  readonly Prefix?: string;
  readonly ContinuationToken?: string;
  readonly FetchOwner?: boolean;
  readonly StartAfter?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly OptionalObjectAttributes?: globalThis.ReadonlyArray<OptionalObjectAttributes>;
};

export const ListObjectsV2Request = Schema.Struct({
  Bucket: Schema.String,
  Delimiter: Schema.optionalKey(Schema.String),
  EncodingType: Schema.optionalKey(EncodingType),
  MaxKeys: Schema.optionalKey(Schema.Finite),
  Prefix: Schema.optionalKey(Schema.String),
  ContinuationToken: Schema.optionalKey(Schema.String),
  FetchOwner: Schema.optionalKey(Schema.Boolean),
  StartAfter: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  OptionalObjectAttributes: Schema.optionalKey(
    awsXmlList(Schema.Array(OptionalObjectAttributes), "member"),
  ),
});

export type ListObjectsV2Output = {
  readonly IsTruncated?: boolean;
  readonly Contents?: globalThis.ReadonlyArray<ObjectShape>;
  readonly Name?: string;
  readonly Prefix?: string;
  readonly Delimiter?: string;
  readonly MaxKeys?: number;
  readonly CommonPrefixes?: globalThis.ReadonlyArray<CommonPrefix>;
  readonly EncodingType?: EncodingType;
  readonly KeyCount?: number;
  readonly ContinuationToken?: string;
  readonly NextContinuationToken?: string;
  readonly StartAfter?: string;
  readonly RequestCharged?: RequestCharged;
};

export const ListObjectsV2Output = awsXmlStruct(
  Schema.Struct({
    IsTruncated: Schema.optionalKey(Schema.Boolean),
    Contents: Schema.optionalKey(awsXmlList(Schema.Array(ObjectShape))),
    Name: Schema.optionalKey(Schema.String),
    Prefix: Schema.optionalKey(Schema.String),
    Delimiter: Schema.optionalKey(Schema.String),
    MaxKeys: Schema.optionalKey(Schema.Finite),
    CommonPrefixes: Schema.optionalKey(awsXmlList(Schema.Array(CommonPrefix))),
    EncodingType: Schema.optionalKey(EncodingType),
    KeyCount: Schema.optionalKey(Schema.Finite),
    ContinuationToken: Schema.optionalKey(Schema.String),
    NextContinuationToken: Schema.optionalKey(Schema.String),
    StartAfter: Schema.optionalKey(Schema.String),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
);

export type ListPartsRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly MaxParts?: number;
  readonly PartNumberMarker?: string;
  readonly UploadId: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
};

export const ListPartsRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  MaxParts: Schema.optionalKey(Schema.Finite),
  PartNumberMarker: Schema.optionalKey(Schema.String),
  UploadId: Schema.String,
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
  SSECustomerKey: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
});

export type ListPartsOutput = {
  readonly AbortDate?: string;
  readonly AbortRuleId?: string;
  readonly Bucket?: string;
  readonly Key?: string;
  readonly UploadId?: string;
  readonly PartNumberMarker?: string;
  readonly NextPartNumberMarker?: string;
  readonly MaxParts?: number;
  readonly IsTruncated?: boolean;
  readonly Parts?: globalThis.ReadonlyArray<Part>;
  readonly Initiator?: Initiator;
  readonly Owner?: Owner;
  readonly StorageClass?: StorageClass;
  readonly RequestCharged?: RequestCharged;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ChecksumType?: ChecksumType;
};

export const ListPartsOutput = awsXmlStruct(
  Schema.Struct({
    AbortDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    AbortRuleId: Schema.optionalKey(Schema.String),
    Bucket: Schema.optionalKey(Schema.String),
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    UploadId: Schema.optionalKey(Schema.String),
    PartNumberMarker: Schema.optionalKey(Schema.String),
    NextPartNumberMarker: Schema.optionalKey(Schema.String),
    MaxParts: Schema.optionalKey(Schema.Finite),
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
);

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

export const PutBucketLifecycleConfigurationOutput = awsXmlStruct(
  Schema.Struct({
    TransitionDefaultMinimumObjectSize: Schema.optionalKey(
      TransitionDefaultMinimumObjectSize,
    ),
  }),
);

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

export type PutBucketRequestPaymentRequest = {
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly RequestPaymentConfiguration: RequestPaymentConfiguration;
  readonly ExpectedBucketOwner?: string;
};

export const PutBucketRequestPaymentRequest = Schema.Struct({
  Bucket: Schema.String,
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  RequestPaymentConfiguration: RequestPaymentConfiguration,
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
  readonly Body?: typeof AwsUploadBody.Type;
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
  Body: Schema.optionalKey(AwsUploadBody),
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

export const PutObjectOutput = awsXmlStruct(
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
    Size: Schema.optionalKey(Schema.Finite),
    RequestCharged: Schema.optionalKey(RequestCharged),
  }),
);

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

export type PutObjectAclRequest = {
  readonly ACL?: ObjectCannedACL;
  readonly AccessControlPolicy?: AccessControlPolicy;
  readonly Bucket: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly GrantFullControl?: string;
  readonly GrantRead?: string;
  readonly GrantReadACP?: string;
  readonly GrantWrite?: string;
  readonly GrantWriteACP?: string;
  readonly Key: string;
  readonly RequestPayer?: RequestPayer;
  readonly VersionId?: string;
  readonly ExpectedBucketOwner?: string;
};

export const PutObjectAclRequest = Schema.Struct({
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
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  RequestPayer: Schema.optionalKey(RequestPayer),
  VersionId: Schema.optionalKey(Schema.String),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutObjectAclOutput = { readonly RequestCharged?: RequestCharged };

export const PutObjectAclOutput = awsXmlStruct(
  Schema.Struct({ RequestCharged: Schema.optionalKey(RequestCharged) }),
);

export type PutObjectAnnotationRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly AnnotationName: string;
  readonly AnnotationPayload: typeof AwsUploadBody.Type;
  readonly ObjectIfMatch?: string;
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
  readonly ContentMD5?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
};

export const PutObjectAnnotationRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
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
});

export type PutObjectAnnotationOutput = {
  readonly Key?: string;
  readonly AnnotationName?: string;
  readonly ObjectVersionId?: string;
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
  readonly RequestCharged?: RequestCharged;
};

export const PutObjectAnnotationOutput = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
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
);

export type AnnotationLimitExceeded = { readonly [x: string]: Schema.Json };

export const AnnotationLimitExceeded = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type AnnotationNameTooLong = { readonly [x: string]: Schema.Json };

export const AnnotationNameTooLong = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidAnnotationName = { readonly [x: string]: Schema.Json };

export const InvalidAnnotationName = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type UnsupportedMediaType = { readonly [x: string]: Schema.Json };

export const UnsupportedMediaType = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type PutObjectLegalHoldRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly LegalHold?: ObjectLockLegalHold;
  readonly RequestPayer?: RequestPayer;
  readonly VersionId?: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ExpectedBucketOwner?: string;
};

export const PutObjectLegalHoldRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  LegalHold: Schema.optionalKey(ObjectLockLegalHold),
  RequestPayer: Schema.optionalKey(RequestPayer),
  VersionId: Schema.optionalKey(Schema.String),
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutObjectLegalHoldOutput = {
  readonly RequestCharged?: RequestCharged;
};

export const PutObjectLegalHoldOutput = awsXmlStruct(
  Schema.Struct({ RequestCharged: Schema.optionalKey(RequestCharged) }),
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

export const PutObjectLockConfigurationOutput = awsXmlStruct(
  Schema.Struct({ RequestCharged: Schema.optionalKey(RequestCharged) }),
);

export type PutObjectRetentionRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly Retention?: ObjectLockRetention;
  readonly RequestPayer?: RequestPayer;
  readonly VersionId?: string;
  readonly BypassGovernanceRetention?: boolean;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ExpectedBucketOwner?: string;
};

export const PutObjectRetentionRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  Retention: Schema.optionalKey(ObjectLockRetention),
  RequestPayer: Schema.optionalKey(RequestPayer),
  VersionId: Schema.optionalKey(Schema.String),
  BypassGovernanceRetention: Schema.optionalKey(Schema.Boolean),
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type PutObjectRetentionOutput = {
  readonly RequestCharged?: RequestCharged;
};

export const PutObjectRetentionOutput = awsXmlStruct(
  Schema.Struct({ RequestCharged: Schema.optionalKey(RequestCharged) }),
);

export type PutObjectTaggingRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly Tagging: Tagging;
  readonly ExpectedBucketOwner?: string;
  readonly RequestPayer?: RequestPayer;
};

export const PutObjectTaggingRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  Tagging: Tagging,
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
});

export type PutObjectTaggingOutput = { readonly VersionId?: string };

export const PutObjectTaggingOutput = awsXmlStruct(
  Schema.Struct({ VersionId: Schema.optionalKey(Schema.String) }),
);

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

export type RenameObjectRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly RenameSource: string;
  readonly DestinationIfMatch?: string;
  readonly DestinationIfNoneMatch?: string;
  readonly DestinationIfModifiedSince?: string;
  readonly DestinationIfUnmodifiedSince?: string;
  readonly SourceIfMatch?: string;
  readonly SourceIfNoneMatch?: string;
  readonly SourceIfModifiedSince?: string;
  readonly SourceIfUnmodifiedSince?: string;
  readonly ClientToken?: string;
};

export const RenameObjectRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  RenameSource: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\/?.+\\/.+$", "u")).annotate({
      expected: "a string matching the RegExp ^\\/?.+\\/.+$",
    }),
  ),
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
});

export type RenameObjectOutput = { readonly [x: string]: Schema.Json };

export const RenameObjectOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type IdempotencyParameterMismatch = {
  readonly [x: string]: Schema.Json;
};

export const IdempotencyParameterMismatch = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type RestoreObjectRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly RestoreRequest?: RestoreRequest;
  readonly RequestPayer?: RequestPayer;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
  readonly ExpectedBucketOwner?: string;
};

export const RestoreObjectRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  RestoreRequest: Schema.optionalKey(RestoreRequest),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type RestoreObjectOutput = {
  readonly RequestCharged?: RequestCharged;
  readonly RestoreOutputPath?: string;
};

export const RestoreObjectOutput = awsXmlStruct(
  Schema.Struct({
    RequestCharged: Schema.optionalKey(RequestCharged),
    RestoreOutputPath: Schema.optionalKey(Schema.String),
  }),
);

export type ObjectAlreadyInActiveTierError = {
  readonly [x: string]: Schema.Json;
};

export const ObjectAlreadyInActiveTierError = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type SelectObjectContentRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly Expression: string;
  readonly ExpressionType: ExpressionType;
  readonly RequestProgress?: RequestProgress;
  readonly InputSerialization: InputSerialization;
  readonly OutputSerialization: OutputSerialization;
  readonly ScanRange?: ScanRange;
  readonly ExpectedBucketOwner?: string;
};

export const SelectObjectContentRequest = awsXmlStruct(
  Schema.Struct({
    Bucket: Schema.String,
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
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
);

export type SelectObjectContentOutput = {
  readonly Payload?: SelectObjectContentEventStream;
};

export const SelectObjectContentOutput = awsXmlStruct(
  Schema.Struct({
    Payload: Schema.optionalKey(SelectObjectContentEventStream),
  }),
);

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

export type UpdateObjectEncryptionRequest = {
  readonly Bucket: string;
  readonly Key: string;
  readonly VersionId?: string;
  readonly ObjectEncryption: ObjectEncryption;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly ContentMD5?: string;
  readonly ChecksumAlgorithm?: ChecksumAlgorithm;
};

export const UpdateObjectEncryptionRequest = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  VersionId: Schema.optionalKey(Schema.String),
  ObjectEncryption: ObjectEncryption,
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  ContentMD5: Schema.optionalKey(Schema.String),
  ChecksumAlgorithm: Schema.optionalKey(ChecksumAlgorithm),
});

export type UpdateObjectEncryptionResponse = {
  readonly RequestCharged?: RequestCharged;
};

export const UpdateObjectEncryptionResponse = awsXmlStruct(
  Schema.Struct({ RequestCharged: Schema.optionalKey(RequestCharged) }),
);

export type AccessDenied = { readonly [x: string]: Schema.Json };

export const AccessDenied = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type UploadPartRequest = {
  readonly Body?: typeof AwsUploadBody.Type;
  readonly Bucket: string;
  readonly ContentLength?: number;
  readonly ContentMD5?: string;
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
  readonly Key: string;
  readonly PartNumber: number;
  readonly UploadId: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
};

export const UploadPartRequest = Schema.Struct({
  Body: Schema.optionalKey(AwsUploadBody),
  Bucket: Schema.String,
  ContentLength: Schema.optionalKey(Schema.Finite),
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
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  PartNumber: Schema.Finite,
  UploadId: Schema.String,
  SSECustomerAlgorithm: Schema.optionalKey(Schema.String),
  SSECustomerKey: Schema.optionalKey(
    Schema.String.annotate({ format: "password" }),
  ),
  SSECustomerKeyMD5: Schema.optionalKey(Schema.String),
  RequestPayer: Schema.optionalKey(RequestPayer),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
});

export type UploadPartOutput = {
  readonly ServerSideEncryption?: ServerSideEncryption;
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
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly SSEKMSKeyId?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly RequestCharged?: RequestCharged;
};

export const UploadPartOutput = awsXmlStruct(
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
);

export type UploadPartCopyRequest = {
  readonly Bucket: string;
  readonly CopySource: string;
  readonly CopySourceIfMatch?: string;
  readonly CopySourceIfModifiedSince?: string;
  readonly CopySourceIfNoneMatch?: string;
  readonly CopySourceIfUnmodifiedSince?: string;
  readonly CopySourceRange?: string;
  readonly Key: string;
  readonly PartNumber: number;
  readonly UploadId: string;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKey?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly CopySourceSSECustomerAlgorithm?: string;
  readonly CopySourceSSECustomerKey?: string;
  readonly CopySourceSSECustomerKeyMD5?: string;
  readonly RequestPayer?: RequestPayer;
  readonly ExpectedBucketOwner?: string;
  readonly ExpectedSourceBucketOwner?: string;
};

export const UploadPartCopyRequest = Schema.Struct({
  Bucket: Schema.String,
  CopySource: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\/?.+\\/.+$", "u")).annotate({
      expected: "a string matching the RegExp ^\\/?.+\\/.+$",
    }),
  ),
  CopySourceIfMatch: Schema.optionalKey(Schema.String),
  CopySourceIfModifiedSince: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  CopySourceIfNoneMatch: Schema.optionalKey(Schema.String),
  CopySourceIfUnmodifiedSince: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  CopySourceRange: Schema.optionalKey(Schema.String),
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  PartNumber: Schema.Finite,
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
});

export type UploadPartCopyOutput = {
  readonly CopySourceVersionId?: string;
  readonly CopyPartResult?: CopyPartResult;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly SSECustomerAlgorithm?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly SSEKMSKeyId?: string;
  readonly BucketKeyEnabled?: boolean;
  readonly RequestCharged?: RequestCharged;
};

export const UploadPartCopyOutput = awsXmlStruct(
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
);

export type WriteGetObjectResponseRequest = {
  readonly RequestRoute: string;
  readonly RequestToken: string;
  readonly Body?: typeof AwsUploadBody.Type;
  readonly StatusCode?: number;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
  readonly AcceptRanges?: string;
  readonly CacheControl?: string;
  readonly ContentDisposition?: string;
  readonly ContentEncoding?: string;
  readonly ContentLanguage?: string;
  readonly ContentLength?: number;
  readonly ContentRange?: string;
  readonly ContentType?: string;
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
  readonly DeleteMarker?: boolean;
  readonly ETag?: string;
  readonly Expires?: string;
  readonly Expiration?: string;
  readonly LastModified?: string;
  readonly MissingMeta?: number;
  readonly Metadata?: Metadata;
  readonly ObjectLockMode?: ObjectLockMode;
  readonly ObjectLockLegalHoldStatus?: ObjectLockLegalHoldStatus;
  readonly ObjectLockRetainUntilDate?: string;
  readonly PartsCount?: number;
  readonly ReplicationStatus?: ReplicationStatus;
  readonly RequestCharged?: RequestCharged;
  readonly Restore?: string;
  readonly ServerSideEncryption?: ServerSideEncryption;
  readonly SSECustomerAlgorithm?: string;
  readonly SSEKMSKeyId?: string;
  readonly SSECustomerKeyMD5?: string;
  readonly StorageClass?: StorageClass;
  readonly TagCount?: number;
  readonly VersionId?: string;
  readonly BucketKeyEnabled?: boolean;
};

export const WriteGetObjectResponseRequest = Schema.Struct({
  RequestRoute: Schema.String,
  RequestToken: Schema.String,
  Body: Schema.optionalKey(AwsUploadBody),
  StatusCode: Schema.optionalKey(Schema.Finite),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
  AcceptRanges: Schema.optionalKey(Schema.String),
  CacheControl: Schema.optionalKey(Schema.String),
  ContentDisposition: Schema.optionalKey(Schema.String),
  ContentEncoding: Schema.optionalKey(Schema.String),
  ContentLanguage: Schema.optionalKey(Schema.String),
  ContentLength: Schema.optionalKey(Schema.Finite),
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
  MissingMeta: Schema.optionalKey(Schema.Finite),
  Metadata: Schema.optionalKey(awsXmlMap(Metadata, "key", "value", false)),
  ObjectLockMode: Schema.optionalKey(ObjectLockMode),
  ObjectLockLegalHoldStatus: Schema.optionalKey(ObjectLockLegalHoldStatus),
  ObjectLockRetainUntilDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  PartsCount: Schema.optionalKey(Schema.Finite),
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
  TagCount: Schema.optionalKey(Schema.Finite),
  VersionId: Schema.optionalKey(Schema.String),
  BucketKeyEnabled: Schema.optionalKey(Schema.Boolean),
});
