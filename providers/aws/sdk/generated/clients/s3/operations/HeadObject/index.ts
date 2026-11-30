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

export type ChecksumMode = "ENABLED";

export const ChecksumMode = Schema.Literal("ENABLED").annotate({
  identifier: "ChecksumMode",
});

export type ArchiveStatus = "ARCHIVE_ACCESS" | "DEEP_ARCHIVE_ACCESS";

export const ArchiveStatus = Schema.Literals([
  "ARCHIVE_ACCESS",
  "DEEP_ARCHIVE_ACCESS",
]).annotate({ identifier: "ArchiveStatus" });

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

export type Metadata = { readonly [x: string]: string };

export const Metadata = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Metadata",
  }),
);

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

export type RequestCharged = "requester";

export const RequestCharged = Schema.Literal("requester").annotate({
  identifier: "RequestCharged",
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

export type NotFound = { readonly [x: string]: Schema.Json };

export const NotFound = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export { s3Service } from "./service.js";

const s3Errors = {
  NotFound: {
    name: "NotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotFound,
  },
};

/** The makeS3Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3Service);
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
  return {
    /** The HEAD operation retrieves metadata from an object without returning the object itself. This operation is useful if you're interested only in an object's metadata. */
    headObject: bindOperation(headObjectOperation),
  };
});
