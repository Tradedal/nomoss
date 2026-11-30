// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schema from "effect/Schema";
import { s3Service } from "./service.js";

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

export type RequestPayer = "requester";

export const RequestPayer = Schema.Literal("requester").annotate({
  identifier: "RequestPayer",
});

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

export type ChecksumType = "COMPOSITE" | "FULL_OBJECT";

export const ChecksumType = Schema.Literals([
  "COMPOSITE",
  "FULL_OBJECT",
]).annotate({ identifier: "ChecksumType" });

export type RequestCharged = "requester";

export const RequestCharged = Schema.Literal("requester").annotate({
  identifier: "RequestCharged",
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

export { s3Service } from "./service.js";

const s3Errors = {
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

/** The makeS3Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3Service);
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
    /** End of support notice: As of October 1, 2025, Amazon S3 has discontinued support for Email Grantee Access Control Lists (ACLs). If you attempt to use an Email Grantee ACL in a request after October 1, 2025, the request will receive an HTTP 405 (Method Not Allowed) error. */
    putObject: bindOperation(putObjectOperation),
  };
});
