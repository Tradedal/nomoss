import { AwsClient } from "@nomoss/aws";
import * as AwsXml from "@nomoss/aws/rest-xml-codecs";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schemas from "./schemas.js";
import { s3Service } from "./service.js";

const s3Errors = {
  NoSuchUpload: {
    name: "NoSuchUpload",
    retryable: null,
    schema: Schemas.NoSuchUpload,
  },
  ObjectNotInActiveTierError: {
    name: "ObjectNotInActiveTierError",
    retryable: null,
    schema: Schemas.ObjectNotInActiveTierError,
  },
  BucketAlreadyExists: {
    name: "BucketAlreadyExists",
    retryable: null,
    schema: Schemas.BucketAlreadyExists,
  },
  BucketAlreadyOwnedByYou: {
    name: "BucketAlreadyOwnedByYou",
    retryable: null,
    schema: Schemas.BucketAlreadyOwnedByYou,
  },
  NoSuchBucket: {
    name: "NoSuchBucket",
    retryable: null,
    schema: Schemas.NoSuchBucket,
  },
  NoSuchKey: {
    name: "NoSuchKey",
    retryable: null,
    schema: Schemas.NoSuchKey,
  },
  InvalidObjectState: {
    name: "InvalidObjectState",
    retryable: null,
    schema: Schemas.InvalidObjectState,
  },
  NoSuchAnnotation: {
    name: "NoSuchAnnotation",
    retryable: null,
    schema: Schemas.NoSuchAnnotation,
  },
  NotFound: {
    name: "NotFound",
    retryable: null,
    schema: Schemas.NotFound,
  },
  InvalidPrefix: {
    name: "InvalidPrefix",
    retryable: null,
    schema: Schemas.InvalidPrefix,
  },
  EncryptionTypeMismatch: {
    name: "EncryptionTypeMismatch",
    retryable: null,
    schema: Schemas.EncryptionTypeMismatch,
  },
  InvalidRequest: {
    name: "InvalidRequest",
    retryable: null,
    schema: Schemas.InvalidRequest,
  },
  InvalidWriteOffset: {
    name: "InvalidWriteOffset",
    retryable: null,
    schema: Schemas.InvalidWriteOffset,
  },
  TooManyParts: {
    name: "TooManyParts",
    retryable: null,
    schema: Schemas.TooManyParts,
  },
  AnnotationLimitExceeded: {
    name: "AnnotationLimitExceeded",
    retryable: null,
    schema: Schemas.AnnotationLimitExceeded,
  },
  AnnotationNameTooLong: {
    name: "AnnotationNameTooLong",
    retryable: null,
    schema: Schemas.AnnotationNameTooLong,
  },
  InvalidAnnotationName: {
    name: "InvalidAnnotationName",
    retryable: null,
    schema: Schemas.InvalidAnnotationName,
  },
  UnsupportedMediaType: {
    name: "UnsupportedMediaType",
    retryable: null,
    schema: Schemas.UnsupportedMediaType,
  },
  IdempotencyParameterMismatch: {
    name: "IdempotencyParameterMismatch",
    retryable: null,
    schema: Schemas.IdempotencyParameterMismatch,
  },
  ObjectAlreadyInActiveTierError: {
    name: "ObjectAlreadyInActiveTierError",
    retryable: null,
    schema: Schemas.ObjectAlreadyInActiveTierError,
  },
  AccessDenied: {
    name: "AccessDenied",
    retryable: null,
    schema: Schemas.AccessDenied,
  },
};

const abortMultipartUploadOperation = {
  name: "AbortMultipartUpload",
  greedyLabelIndex: 1,
  method: "DELETE",
  path: "/:Bucket/:Key",
  requestFields: {
    params: Schemas.AbortMultipartUploadRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.AbortMultipartUploadRequest.mapFields(
      Fx.Struct.pick(["UploadId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        UploadId: "uploadId",
      }),
    ),
    headers: Schemas.AbortMultipartUploadRequest.mapFields(
      Fx.Struct.pick([
        "IfMatchInitiatedTime",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.AbortMultipartUploadRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(204),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.AbortMultipartUploadOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.AbortMultipartUploadOutput),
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
  requestFields: {
    params: Schemas.CompleteMultipartUploadRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.CompleteMultipartUploadRequest.mapFields(
      Fx.Struct.pick(["UploadId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        UploadId: "uploadId",
      }),
    ),
    headers: Schemas.CompleteMultipartUploadRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CompleteMultipartUploadRequest.mapFields(
        Fx.Struct.pick(["MultipartUpload"]),
      ),
      Schemas.CompleteMultipartUploadRequest.fields.MultipartUpload,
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
  input: Schemas.CompleteMultipartUploadRequest,
  output: Schemas.CompleteMultipartUploadOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "CompleteMultipartUploadResult",
          Schemas.CompleteMultipartUploadOutput.xmlFields([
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
          "x-amz-version-id": Fx.Schema.toCodecStringTree(
            Schemas.CompleteMultipartUploadOutput.fields.VersionId,
          ),
          "x-amz-expiration": Fx.Schema.toCodecStringTree(
            Schemas.CompleteMultipartUploadOutput.fields.Expiration,
          ),
          "x-amz-server-side-encryption-bucket-key-enabled":
            Fx.Schema.toCodecStringTree(
              Schemas.CompleteMultipartUploadOutput.fields.BucketKeyEnabled,
            ),
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.CompleteMultipartUploadOutput.fields.RequestCharged,
          ),
          "x-amz-server-side-encryption": Fx.Schema.toCodecStringTree(
            Schemas.CompleteMultipartUploadOutput.fields.ServerSideEncryption,
          ),
          "x-amz-server-side-encryption-aws-kms-key-id":
            Fx.Schema.toCodecStringTree(
              Schemas.CompleteMultipartUploadOutput.fields.SSEKMSKeyId,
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
  requestFields: {
    params: Schemas.CreateBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.CreateBucketRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateBucketRequest.mapFields(
        Fx.Struct.pick(["CreateBucketConfiguration"]),
      ),
      Schemas.CreateBucketRequest.fields.CreateBucketConfiguration,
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
  input: Schemas.CreateBucketRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.CreateBucketOutput.mapFields(
        Fx.Struct.pick(["BucketArn", "Location"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          BucketArn: "x-amz-bucket-arn",
          Location: "location",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.CreateBucketOutput),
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
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.CreateBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.CreateBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateBucketMetadataConfigurationRequest.mapFields(
        Fx.Struct.pick(["MetadataConfiguration"]),
      ),
      Schemas.CreateBucketMetadataConfigurationRequest.fields
        .MetadataConfiguration,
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
  input: Schemas.CreateBucketMetadataConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const createBucketMetadataTableConfigurationOperation = {
  name: "CreateBucketMetadataTableConfiguration",
  method: "POST",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.CreateBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.CreateBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateBucketMetadataTableConfigurationRequest.mapFields(
        Fx.Struct.pick(["MetadataTableConfiguration"]),
      ),
      Schemas.CreateBucketMetadataTableConfigurationRequest.fields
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
  input: Schemas.CreateBucketMetadataTableConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const createSessionOperation = {
  name: "CreateSession",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.CreateSessionRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.CreateSessionRequest.mapFields(
      Fx.Struct.pick([
        "BucketKeyEnabled",
        "SessionMode",
        "SSEKMSEncryptionContext",
        "ServerSideEncryption",
        "SSEKMSKeyId",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.CreateSessionRequest,
  output: Schemas.CreateSessionOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "CreateSessionResult",
          Schemas.CreateSessionOutput.xmlFields(["Credentials"]),
        ),
        headers: {
          "x-amz-server-side-encryption-bucket-key-enabled":
            Fx.Schema.toCodecStringTree(
              Schemas.CreateSessionOutput.fields.BucketKeyEnabled,
            ),
          "x-amz-server-side-encryption-context": Fx.Schema.toCodecStringTree(
            Schemas.CreateSessionOutput.fields.SSEKMSEncryptionContext,
          ),
          "x-amz-server-side-encryption": Fx.Schema.toCodecStringTree(
            Schemas.CreateSessionOutput.fields.ServerSideEncryption,
          ),
          "x-amz-server-side-encryption-aws-kms-key-id":
            Fx.Schema.toCodecStringTree(
              Schemas.CreateSessionOutput.fields.SSEKMSKeyId,
            ),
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
  requestFields: {
    params: Schemas.DeleteBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.DeleteBucketRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: Schemas.DeleteBucketRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketAnalyticsConfigurationOperation = {
  name: "DeleteBucketAnalyticsConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.DeleteBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.DeleteBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketAnalyticsConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketCorsOperation = {
  name: "DeleteBucketCors",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketCorsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketCorsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketCorsRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketEncryptionOperation = {
  name: "DeleteBucketEncryption",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketEncryptionRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketEncryptionRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketEncryptionRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketIntelligentTieringConfigurationOperation = {
  name: "DeleteBucketIntelligentTieringConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params:
      Schemas.DeleteBucketIntelligentTieringConfigurationRequest.mapFields(
        Fx.Struct.pick(["Bucket"]),
      ),
    query: Schemas.DeleteBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers:
      Schemas.DeleteBucketIntelligentTieringConfigurationRequest.mapFields(
        Fx.Struct.pick(["ExpectedBucketOwner"]),
      ).pipe(
        Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketIntelligentTieringConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketInventoryConfigurationOperation = {
  name: "DeleteBucketInventoryConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.DeleteBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.DeleteBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketInventoryConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketLifecycleOperation = {
  name: "DeleteBucketLifecycle",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketLifecycleRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketLifecycleRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketLifecycleRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketMetadataConfigurationOperation = {
  name: "DeleteBucketMetadataConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketMetadataConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketMetadataTableConfigurationOperation = {
  name: "DeleteBucketMetadataTableConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketMetadataTableConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketMetricsConfigurationOperation = {
  name: "DeleteBucketMetricsConfiguration",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.DeleteBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.DeleteBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketMetricsConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketOwnershipControlsOperation = {
  name: "DeleteBucketOwnershipControls",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketOwnershipControlsRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketPolicyOperation = {
  name: "DeleteBucketPolicy",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketPolicyRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketReplicationOperation = {
  name: "DeleteBucketReplication",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketReplicationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketTaggingOperation = {
  name: "DeleteBucketTagging",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketTaggingRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteBucketWebsiteOperation = {
  name: "DeleteBucketWebsite",
  method: "DELETE",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketWebsiteRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketWebsiteRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteBucketWebsiteRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteObjectOperation = {
  name: "DeleteObject",
  greedyLabelIndex: 1,
  method: "DELETE",
  path: "/:Bucket/:Key",
  requestFields: {
    params: Schemas.DeleteObjectRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.DeleteObjectRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.DeleteObjectRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteObjectRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(204),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.DeleteObjectOutput.mapFields(
        Fx.Struct.pick(["DeleteMarker", "VersionId", "RequestCharged"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          DeleteMarker: "x-amz-delete-marker",
          VersionId: "x-amz-version-id",
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.DeleteObjectOutput),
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
  requestFields: {
    params: Schemas.DeleteObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.DeleteObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["VersionId", "AnnotationName"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
        AnnotationName: "annotationName",
      }),
    ),
    headers: Schemas.DeleteObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["ObjectIfMatch", "RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteObjectAnnotationRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(204),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.DeleteObjectAnnotationOutput.mapFields(
        Fx.Struct.pick(["RequestCharged", "ObjectVersionId"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
          ObjectVersionId: "x-amz-object-version-id",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.DeleteObjectAnnotationOutput),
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
  requestFields: {
    params: Schemas.DeleteObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.DeleteObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.DeleteObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeleteObjectTaggingRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(204),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.DeleteObjectTaggingOutput.mapFields(
        Fx.Struct.pick(["VersionId"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          VersionId: "x-amz-version-id",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.DeleteObjectTaggingOutput),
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
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.DeleteObjectsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.DeleteObjectsRequest.mapFields(
      Fx.Struct.pick([
        "ChecksumAlgorithm",
        "MFA",
        "BypassGovernanceRetention",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        MFA: "x-amz-mfa",
        BypassGovernanceRetention: "x-amz-bypass-governance-retention",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.DeleteObjectsRequest.mapFields(Fx.Struct.pick(["Delete"])),
      Schemas.DeleteObjectsRequest.fields.Delete,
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
  input: Schemas.DeleteObjectsRequest,
  output: Schemas.DeleteObjectsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "DeleteResult",
          Schemas.DeleteObjectsOutput.xmlFields(["Errors", "Deleted"]),
        ),
        headers: {
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.DeleteObjectsOutput.fields.RequestCharged,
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
  requestFields: {
    params: Schemas.DeletePublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeletePublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.DeletePublicAccessBlockRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const getBucketAbacOperation = {
  name: "GetBucketAbac",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketAbacRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.GetBucketAbacRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketAbacRequest,
  output: AwsXml.awsRestXmlPayload(
    "AbacStatus",
    "AbacStatus",
    Schemas.GetBucketAbacOutput.mapFields(Fx.Struct.pick(["AbacStatus"])),
    false,
  ),
  errors: [],
} as const;

const getBucketAccelerateConfigurationOperation = {
  name: "GetBucketAccelerateConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketAccelerateConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketAccelerateConfigurationRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketAccelerateConfigurationRequest,
  output: Schemas.GetBucketAccelerateConfigurationOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "AccelerateConfiguration",
          Schemas.GetBucketAccelerateConfigurationOutput.xmlFields(["Status"]),
        ),
        headers: {
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.GetBucketAccelerateConfigurationOutput.fields
              .RequestCharged,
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
  requestFields: {
    params: Schemas.GetBucketAclRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.GetBucketAclRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketAclRequest,
  output: AwsXml.awsRestXmlDocument(
    "AccessControlPolicy",
    Schemas.GetBucketAclOutput,
  ),
  errors: [],
} as const;

const getBucketAnalyticsConfigurationOperation = {
  name: "GetBucketAnalyticsConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.GetBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.GetBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketAnalyticsConfigurationRequest,
  output: AwsXml.awsRestXmlPayload(
    "AnalyticsConfiguration",
    "AnalyticsConfiguration",
    Schemas.GetBucketAnalyticsConfigurationOutput.mapFields(
      Fx.Struct.pick(["AnalyticsConfiguration"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketCorsOperation = {
  name: "GetBucketCors",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketCorsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.GetBucketCorsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketCorsRequest,
  output: AwsXml.awsRestXmlDocument(
    "CORSConfiguration",
    Schemas.GetBucketCorsOutput,
  ),
  errors: [],
} as const;

const getBucketEncryptionOperation = {
  name: "GetBucketEncryption",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketEncryptionRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketEncryptionRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketEncryptionRequest,
  output: AwsXml.awsRestXmlPayload(
    "ServerSideEncryptionConfiguration",
    "ServerSideEncryptionConfiguration",
    Schemas.GetBucketEncryptionOutput.mapFields(
      Fx.Struct.pick(["ServerSideEncryptionConfiguration"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketIntelligentTieringConfigurationOperation = {
  name: "GetBucketIntelligentTieringConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.GetBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.GetBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketIntelligentTieringConfigurationRequest,
  output: AwsXml.awsRestXmlPayload(
    "IntelligentTieringConfiguration",
    "IntelligentTieringConfiguration",
    Schemas.GetBucketIntelligentTieringConfigurationOutput.mapFields(
      Fx.Struct.pick(["IntelligentTieringConfiguration"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketInventoryConfigurationOperation = {
  name: "GetBucketInventoryConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.GetBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.GetBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketInventoryConfigurationRequest,
  output: AwsXml.awsRestXmlPayload(
    "InventoryConfiguration",
    "InventoryConfiguration",
    Schemas.GetBucketInventoryConfigurationOutput.mapFields(
      Fx.Struct.pick(["InventoryConfiguration"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketLifecycleConfigurationOperation = {
  name: "GetBucketLifecycleConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketLifecycleConfigurationRequest,
  output: Schemas.GetBucketLifecycleConfigurationOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "LifecycleConfiguration",
          Schemas.GetBucketLifecycleConfigurationOutput.xmlFields(["Rules"]),
        ),
        headers: {
          "x-amz-transition-default-minimum-object-size":
            Fx.Schema.toCodecStringTree(
              Schemas.GetBucketLifecycleConfigurationOutput.fields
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
  requestFields: {
    params: Schemas.GetBucketLocationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketLocationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketLocationRequest,
  output: AwsXml.awsRestXmlPayload(
    "LocationConstraint",
    "LocationConstraint",
    Schemas.GetBucketLocationOutput.mapFields(
      Fx.Struct.pick(["LocationConstraint"]),
    ),
    true,
  ),
  errors: [],
} as const;

const getBucketLoggingOperation = {
  name: "GetBucketLogging",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketLoggingRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketLoggingRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketLoggingRequest,
  output: AwsXml.awsRestXmlDocument(
    "BucketLoggingStatus",
    Schemas.GetBucketLoggingOutput,
  ),
  errors: [],
} as const;

const getBucketMetadataConfigurationOperation = {
  name: "GetBucketMetadataConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketMetadataConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketMetadataConfigurationRequest,
  output: AwsXml.awsRestXmlPayload(
    "GetBucketMetadataConfigurationResult",
    "GetBucketMetadataConfigurationResult",
    Schemas.GetBucketMetadataConfigurationOutput.mapFields(
      Fx.Struct.pick(["GetBucketMetadataConfigurationResult"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketMetadataTableConfigurationOperation = {
  name: "GetBucketMetadataTableConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketMetadataTableConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketMetadataTableConfigurationRequest,
  output: AwsXml.awsRestXmlPayload(
    "GetBucketMetadataTableConfigurationResult",
    "GetBucketMetadataTableConfigurationResult",
    Schemas.GetBucketMetadataTableConfigurationOutput.mapFields(
      Fx.Struct.pick(["GetBucketMetadataTableConfigurationResult"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketMetricsConfigurationOperation = {
  name: "GetBucketMetricsConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.GetBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.GetBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketMetricsConfigurationRequest,
  output: AwsXml.awsRestXmlPayload(
    "MetricsConfiguration",
    "MetricsConfiguration",
    Schemas.GetBucketMetricsConfigurationOutput.mapFields(
      Fx.Struct.pick(["MetricsConfiguration"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketNotificationConfigurationOperation = {
  name: "GetBucketNotificationConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketNotificationConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketNotificationConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketNotificationConfigurationRequest,
  output: AwsXml.awsRestXmlDocument(
    "NotificationConfiguration",
    Schemas.NotificationConfiguration1,
  ),
  errors: [],
} as const;

const getBucketOwnershipControlsOperation = {
  name: "GetBucketOwnershipControls",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketOwnershipControlsRequest,
  output: AwsXml.awsRestXmlPayload(
    "OwnershipControls",
    "OwnershipControls",
    Schemas.GetBucketOwnershipControlsOutput.mapFields(
      Fx.Struct.pick(["OwnershipControls"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketPolicyOperation = {
  name: "GetBucketPolicy",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketPolicyRequest,
  output: Fx.Schema.String.pipe(
    Fx.Schema.decodeTo(
      Schemas.GetBucketPolicyOutput.mapFields(Fx.Struct.pick(["Policy"])),
      {
        decode: Fx.SchemaGetter.transform((body) => ({ Policy: body })),
        encode: Fx.SchemaGetter.forbiddenEncoding,
      },
    ),
    HttpApiSchema.asText({
      contentType: "text/plain",
    }),
  ),
  errors: [],
} as const;

const getBucketPolicyStatusOperation = {
  name: "GetBucketPolicyStatus",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketPolicyStatusRequest,
  output: AwsXml.awsRestXmlPayload(
    "PolicyStatus",
    "PolicyStatus",
    Schemas.GetBucketPolicyStatusOutput.mapFields(
      Fx.Struct.pick(["PolicyStatus"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketReplicationOperation = {
  name: "GetBucketReplication",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketReplicationRequest,
  output: AwsXml.awsRestXmlPayload(
    "ReplicationConfiguration",
    "ReplicationConfiguration",
    Schemas.GetBucketReplicationOutput.mapFields(
      Fx.Struct.pick(["ReplicationConfiguration"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getBucketRequestPaymentOperation = {
  name: "GetBucketRequestPayment",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketRequestPaymentRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketRequestPaymentRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketRequestPaymentRequest,
  output: AwsXml.awsRestXmlDocument(
    "RequestPaymentConfiguration",
    Schemas.GetBucketRequestPaymentOutput,
  ),
  errors: [],
} as const;

const getBucketTaggingOperation = {
  name: "GetBucketTagging",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketTaggingRequest,
  output: AwsXml.awsRestXmlDocument("Tagging", Schemas.GetBucketTaggingOutput),
  errors: [],
} as const;

const getBucketVersioningOperation = {
  name: "GetBucketVersioning",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketVersioningRequest,
  output: AwsXml.awsRestXmlDocument(
    "VersioningConfiguration",
    Schemas.GetBucketVersioningOutput,
  ),
  errors: [],
} as const;

const getBucketWebsiteOperation = {
  name: "GetBucketWebsite",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetBucketWebsiteRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketWebsiteRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetBucketWebsiteRequest,
  output: AwsXml.awsRestXmlDocument(
    "WebsiteConfiguration",
    Schemas.GetBucketWebsiteOutput,
  ),
  errors: [],
} as const;

const getObjectAclOperation = {
  name: "GetObjectAcl",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  requestFields: {
    params: Schemas.GetObjectAclRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.GetObjectAclRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.GetObjectAclRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetObjectAclRequest,
  output: Schemas.GetObjectAclOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "AccessControlPolicy",
          Schemas.GetObjectAclOutput.xmlFields(["Owner", "Grants"]),
        ),
        headers: {
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.GetObjectAclOutput.fields.RequestCharged,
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
  requestFields: {
    params: Schemas.GetObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.GetObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["VersionId", "AnnotationName"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
        AnnotationName: "annotationName",
      }),
    ),
    headers: Schemas.GetObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ChecksumMode", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetObjectAnnotationRequest,
  output: HttpApiSchema.WithHeaders(
    HttpApiSchema.StreamUint8Array(),
    Fx.Schema.toCodecStringTree(
      Schemas.GetObjectAnnotationOutput.mapFields(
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
        Fx.Schema.encodeKeys({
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
  requestFields: {
    params: Schemas.GetObjectAttributesRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.GetObjectAttributesRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.GetObjectAttributesRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
  },
  input: Schemas.GetObjectAttributesRequest,
  output: Schemas.GetObjectAttributesOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "GetObjectAttributesResponse",
          Schemas.GetObjectAttributesOutput.xmlFields([
            "ETag",
            "Checksum",
            "StorageClass",
            "ObjectSize",
            "ObjectParts",
          ]),
        ),
        headers: {
          "x-amz-delete-marker": Fx.Schema.toCodecStringTree(
            Schemas.GetObjectAttributesOutput.fields.DeleteMarker,
          ),
          "last-modified": Fx.Schema.toCodecStringTree(
            Schemas.GetObjectAttributesOutput.fields.LastModified,
          ),
          "x-amz-version-id": Fx.Schema.toCodecStringTree(
            Schemas.GetObjectAttributesOutput.fields.VersionId,
          ),
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.GetObjectAttributesOutput.fields.RequestCharged,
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
  requestFields: {
    params: Schemas.GetObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.GetObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.GetObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetObjectLegalHoldRequest,
  output: AwsXml.awsRestXmlPayload(
    "LegalHold",
    "LegalHold",
    Schemas.GetObjectLegalHoldOutput.mapFields(Fx.Struct.pick(["LegalHold"])),
    false,
  ),
  errors: [],
} as const;

const getObjectLockConfigurationOperation = {
  name: "GetObjectLockConfiguration",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.GetObjectLockConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetObjectLockConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetObjectLockConfigurationRequest,
  output: AwsXml.awsRestXmlPayload(
    "ObjectLockConfiguration",
    "ObjectLockConfiguration",
    Schemas.GetObjectLockConfigurationOutput.mapFields(
      Fx.Struct.pick(["ObjectLockConfiguration"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getObjectRetentionOperation = {
  name: "GetObjectRetention",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  requestFields: {
    params: Schemas.GetObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.GetObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.GetObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetObjectRetentionRequest,
  output: AwsXml.awsRestXmlPayload(
    "Retention",
    "Retention",
    Schemas.GetObjectRetentionOutput.mapFields(Fx.Struct.pick(["Retention"])),
    false,
  ),
  errors: [],
} as const;

const getObjectTaggingOperation = {
  name: "GetObjectTagging",
  greedyLabelIndex: 1,
  method: "GET",
  path: "/:Bucket/:Key",
  requestFields: {
    params: Schemas.GetObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.GetObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.GetObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetObjectTaggingRequest,
  output: Schemas.GetObjectTaggingOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "Tagging",
          Schemas.GetObjectTaggingOutput.xmlFields(["TagSet"]),
        ),
        headers: {
          "x-amz-version-id": Fx.Schema.toCodecStringTree(
            Schemas.GetObjectTaggingOutput.fields.VersionId,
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
  requestFields: {
    params: Schemas.GetObjectTorrentRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    headers: Schemas.GetObjectTorrentRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetObjectTorrentRequest,
  output: HttpApiSchema.WithHeaders(
    HttpApiSchema.StreamUint8Array(),
    Fx.Schema.toCodecStringTree(
      Schemas.GetObjectTorrentOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Fx.Schema.encodeKeys({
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
  requestFields: {
    params: Schemas.GetPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.GetPublicAccessBlockRequest,
  output: AwsXml.awsRestXmlPayload(
    "PublicAccessBlockConfiguration",
    "PublicAccessBlockConfiguration",
    Schemas.GetPublicAccessBlockOutput.mapFields(
      Fx.Struct.pick(["PublicAccessBlockConfiguration"]),
    ),
    false,
  ),
  errors: [],
} as const;

const headBucketOperation = {
  name: "HeadBucket",
  method: "HEAD",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.HeadBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.HeadBucketRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "headers",
    status: 200,
  },
  input: Schemas.HeadBucketRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.HeadBucketOutput.mapFields(
        Fx.Struct.pick([
          "AccessPointAlias",
          "BucketArn",
          "BucketLocationName",
          "BucketRegion",
          "BucketLocationType",
        ]),
      ).pipe(
        Fx.Schema.encodeKeys({
          AccessPointAlias: "x-amz-access-point-alias",
          BucketArn: "x-amz-bucket-arn",
          BucketLocationName: "x-amz-bucket-location-name",
          BucketRegion: "x-amz-bucket-region",
          BucketLocationType: "x-amz-bucket-location-type",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.HeadBucketOutput),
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
  requestFields: {
    params: Schemas.ListBucketAnalyticsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.ListBucketAnalyticsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContinuationToken: "continuation-token",
      }),
    ),
    headers: Schemas.ListBucketAnalyticsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListBucketAnalyticsConfigurationsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListBucketAnalyticsConfigurationResult",
    Schemas.ListBucketAnalyticsConfigurationsOutput,
  ),
  errors: [],
} as const;

const listBucketIntelligentTieringConfigurationsOperation = {
  name: "ListBucketIntelligentTieringConfigurations",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.ListBucketIntelligentTieringConfigurationsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.ListBucketIntelligentTieringConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContinuationToken: "continuation-token",
      }),
    ),
    headers:
      Schemas.ListBucketIntelligentTieringConfigurationsRequest.mapFields(
        Fx.Struct.pick(["ExpectedBucketOwner"]),
      ).pipe(
        Fx.Schema.encodeKeys({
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
  input: Schemas.ListBucketIntelligentTieringConfigurationsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListBucketIntelligentTieringConfigurationsOutput",
    Schemas.ListBucketIntelligentTieringConfigurationsOutput,
  ),
  errors: [],
} as const;

const listBucketInventoryConfigurationsOperation = {
  name: "ListBucketInventoryConfigurations",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.ListBucketInventoryConfigurationsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.ListBucketInventoryConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContinuationToken: "continuation-token",
      }),
    ),
    headers: Schemas.ListBucketInventoryConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListBucketInventoryConfigurationsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListInventoryConfigurationsResult",
    Schemas.ListBucketInventoryConfigurationsOutput,
  ),
  errors: [],
} as const;

const listBucketMetricsConfigurationsOperation = {
  name: "ListBucketMetricsConfigurations",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.ListBucketMetricsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.ListBucketMetricsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContinuationToken: "continuation-token",
      }),
    ),
    headers: Schemas.ListBucketMetricsConfigurationsRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListBucketMetricsConfigurationsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListMetricsConfigurationsResult",
    Schemas.ListBucketMetricsConfigurationsOutput,
  ),
  errors: [],
} as const;

const listBucketsOperation = {
  name: "ListBuckets",
  method: "GET",
  path: "/",
  pagination: {
    inputToken: "ContinuationToken",
    outputToken: "ContinuationToken",
  },
  requestFields: {
    query: Schemas.ListBucketsRequest.mapFields(
      Fx.Struct.pick([
        "ContinuationToken",
        "BucketRegion",
        "Prefix",
        "MaxBuckets",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListBucketsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListAllMyBucketsResult",
    Schemas.ListBucketsOutput,
  ),
  errors: [],
} as const;

const listDirectoryBucketsOperation = {
  name: "ListDirectoryBuckets",
  method: "GET",
  path: "/",
  pagination: {
    inputToken: "ContinuationToken",
    outputToken: "ContinuationToken",
  },
  requestFields: {
    query: Schemas.ListDirectoryBucketsRequest.mapFields(
      Fx.Struct.pick(["ContinuationToken", "MaxDirectoryBuckets"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListDirectoryBucketsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListAllMyDirectoryBucketsResult",
    Schemas.ListDirectoryBucketsOutput,
  ),
  errors: [],
} as const;

const listMultipartUploadsOperation = {
  name: "ListMultipartUploads",
  method: "GET",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.ListMultipartUploadsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.ListMultipartUploadsRequest.mapFields(
      Fx.Struct.pick([
        "UploadIdMarker",
        "Delimiter",
        "MaxUploads",
        "EncodingType",
        "Prefix",
        "KeyMarker",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        UploadIdMarker: "upload-id-marker",
        Delimiter: "delimiter",
        MaxUploads: "max-uploads",
        EncodingType: "encoding-type",
        Prefix: "prefix",
        KeyMarker: "key-marker",
      }),
    ),
    headers: Schemas.ListMultipartUploadsRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListMultipartUploadsRequest,
  output: Schemas.ListMultipartUploadsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "ListMultipartUploadsResult",
          Schemas.ListMultipartUploadsOutput.xmlFields([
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
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.ListMultipartUploadsOutput.fields.RequestCharged,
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
  pagination: {
    inputToken: "ContinuationToken",
    outputToken: "NextContinuationToken",
  },
  requestFields: {
    params: Schemas.ListObjectAnnotationsRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.ListObjectAnnotationsRequest.mapFields(
      Fx.Struct.pick([
        "VersionId",
        "ContinuationToken",
        "AnnotationPrefix",
        "MaxAnnotationResults",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
        ContinuationToken: "continuation-token",
        AnnotationPrefix: "annotation-prefix",
        MaxAnnotationResults: "max-annotation-results",
      }),
    ),
    headers: Schemas.ListObjectAnnotationsRequest.mapFields(
      Fx.Struct.pick(["RequestPayer", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListObjectAnnotationsRequest,
  output: Schemas.ListObjectAnnotationsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "ListObjectAnnotationsOutput",
          Schemas.ListObjectAnnotationsOutput.xmlFields([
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
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.ListObjectAnnotationsOutput.fields.RequestCharged,
          ),
          "x-amz-object-version-id": Fx.Schema.toCodecStringTree(
            Schemas.ListObjectAnnotationsOutput.fields.ObjectVersionId,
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
  requestFields: {
    params: Schemas.ListObjectVersionsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.ListObjectVersionsRequest.mapFields(
      Fx.Struct.pick([
        "VersionIdMarker",
        "Delimiter",
        "EncodingType",
        "Prefix",
        "MaxKeys",
        "KeyMarker",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionIdMarker: "version-id-marker",
        Delimiter: "delimiter",
        EncodingType: "encoding-type",
        Prefix: "prefix",
        MaxKeys: "max-keys",
        KeyMarker: "key-marker",
      }),
    ),
    headers: Schemas.ListObjectVersionsRequest.mapFields(
      Fx.Struct.pick([
        "OptionalObjectAttributes",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListObjectVersionsRequest,
  output: Schemas.ListObjectVersionsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "ListVersionsResult",
          Schemas.ListObjectVersionsOutput.xmlFields([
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
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.ListObjectVersionsOutput.fields.RequestCharged,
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
  requestFields: {
    params: Schemas.ListObjectsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    query: Schemas.ListObjectsRequest.mapFields(
      Fx.Struct.pick([
        "Delimiter",
        "EncodingType",
        "Marker",
        "Prefix",
        "MaxKeys",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Delimiter: "delimiter",
        EncodingType: "encoding-type",
        Marker: "marker",
        Prefix: "prefix",
        MaxKeys: "max-keys",
      }),
    ),
    headers: Schemas.ListObjectsRequest.mapFields(
      Fx.Struct.pick([
        "OptionalObjectAttributes",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListObjectsRequest,
  output: Schemas.ListObjectsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "ListBucketResult",
          Schemas.ListObjectsOutput.xmlFields([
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
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.ListObjectsOutput.fields.RequestCharged,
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
  pagination: {
    inputToken: "ContinuationToken",
    outputToken: "NextContinuationToken",
  },
  requestFields: {
    params: Schemas.ListObjectsV2Request.mapFields(Fx.Struct.pick(["Bucket"])),
    query: Schemas.ListObjectsV2Request.mapFields(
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
      Fx.Schema.encodeKeys({
        ContinuationToken: "continuation-token",
        Delimiter: "delimiter",
        FetchOwner: "fetch-owner",
        EncodingType: "encoding-type",
        StartAfter: "start-after",
        Prefix: "prefix",
        MaxKeys: "max-keys",
      }),
    ),
    headers: Schemas.ListObjectsV2Request.mapFields(
      Fx.Struct.pick([
        "OptionalObjectAttributes",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  input: Schemas.ListObjectsV2Request,
  output: Schemas.ListObjectsV2Output.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "ListBucketResult",
          Schemas.ListObjectsV2Output.xmlFields([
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
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.ListObjectsV2Output.fields.RequestCharged,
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
  pagination: {
    inputToken: "PartNumberMarker",
    outputToken: "NextPartNumberMarker",
  },
  requestFields: {
    params: Schemas.ListPartsRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.ListPartsRequest.mapFields(
      Fx.Struct.pick(["PartNumberMarker", "MaxParts", "UploadId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        PartNumberMarker: "part-number-marker",
        MaxParts: "max-parts",
        UploadId: "uploadId",
      }),
    ),
    headers: Schemas.ListPartsRequest.mapFields(
      Fx.Struct.pick([
        "SSECustomerAlgorithm",
        "SSECustomerKey",
        "SSECustomerKeyMD5",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  },
  input: Schemas.ListPartsRequest,
  output: Schemas.ListPartsOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "ListPartsResult",
          Schemas.ListPartsOutput.xmlFields([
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
          "x-amz-abort-rule-id": Fx.Schema.toCodecStringTree(
            Schemas.ListPartsOutput.fields.AbortRuleId,
          ),
          "x-amz-abort-date": Fx.Schema.toCodecStringTree(
            Schemas.ListPartsOutput.fields.AbortDate,
          ),
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.ListPartsOutput.fields.RequestCharged,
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
  requestFields: {
    params: Schemas.PutBucketAbacRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.PutBucketAbacRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketAbacRequest.mapFields(Fx.Struct.pick(["AbacStatus"])),
      Schemas.PutBucketAbacRequest.fields.AbacStatus,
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
  input: Schemas.PutBucketAbacRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketAccelerateConfigurationOperation = {
  name: "PutBucketAccelerateConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.PutBucketAccelerateConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketAccelerateConfigurationRequest.mapFields(
      Fx.Struct.pick(["ChecksumAlgorithm", "ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketAccelerateConfigurationRequest.mapFields(
        Fx.Struct.pick(["AccelerateConfiguration"]),
      ),
      Schemas.PutBucketAccelerateConfigurationRequest.fields
        .AccelerateConfiguration,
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
  input: Schemas.PutBucketAccelerateConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketAclOperation = {
  name: "PutBucketAcl",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketAclRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.PutBucketAclRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketAclRequest.mapFields(
        Fx.Struct.pick(["AccessControlPolicy"]),
      ),
      Schemas.PutBucketAclRequest.fields.AccessControlPolicy,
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
  input: Schemas.PutBucketAclRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketAnalyticsConfigurationOperation = {
  name: "PutBucketAnalyticsConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.PutBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.PutBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.PutBucketAnalyticsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketAnalyticsConfigurationRequest.mapFields(
        Fx.Struct.pick(["AnalyticsConfiguration"]),
      ),
      Schemas.PutBucketAnalyticsConfigurationRequest.fields
        .AnalyticsConfiguration,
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
    status: 200,
  },
  input: Schemas.PutBucketAnalyticsConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketCorsOperation = {
  name: "PutBucketCors",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketCorsRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.PutBucketCorsRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketCorsRequest.mapFields(
        Fx.Struct.pick(["CORSConfiguration"]),
      ),
      Schemas.PutBucketCorsRequest.fields.CORSConfiguration,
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
  input: Schemas.PutBucketCorsRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketEncryptionOperation = {
  name: "PutBucketEncryption",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketEncryptionRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketEncryptionRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketEncryptionRequest.mapFields(
        Fx.Struct.pick(["ServerSideEncryptionConfiguration"]),
      ),
      Schemas.PutBucketEncryptionRequest.fields
        .ServerSideEncryptionConfiguration,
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
  input: Schemas.PutBucketEncryptionRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketIntelligentTieringConfigurationOperation = {
  name: "PutBucketIntelligentTieringConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.PutBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.PutBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.PutBucketIntelligentTieringConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketIntelligentTieringConfigurationRequest.mapFields(
        Fx.Struct.pick(["IntelligentTieringConfiguration"]),
      ),
      Schemas.PutBucketIntelligentTieringConfigurationRequest.fields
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
  input: Schemas.PutBucketIntelligentTieringConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketInventoryConfigurationOperation = {
  name: "PutBucketInventoryConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.PutBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.PutBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.PutBucketInventoryConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketInventoryConfigurationRequest.mapFields(
        Fx.Struct.pick(["InventoryConfiguration"]),
      ),
      Schemas.PutBucketInventoryConfigurationRequest.fields
        .InventoryConfiguration,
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
  input: Schemas.PutBucketInventoryConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketLifecycleConfigurationOperation = {
  name: "PutBucketLifecycleConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick([
        "ChecksumAlgorithm",
        "TransitionDefaultMinimumObjectSize",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        TransitionDefaultMinimumObjectSize:
          "x-amz-transition-default-minimum-object-size",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketLifecycleConfigurationRequest.mapFields(
        Fx.Struct.pick(["LifecycleConfiguration"]),
      ),
      Schemas.PutBucketLifecycleConfigurationRequest.fields
        .LifecycleConfiguration,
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
  input: Schemas.PutBucketLifecycleConfigurationRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.PutBucketLifecycleConfigurationOutput.mapFields(
        Fx.Struct.pick(["TransitionDefaultMinimumObjectSize"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          TransitionDefaultMinimumObjectSize:
            "x-amz-transition-default-minimum-object-size",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.PutBucketLifecycleConfigurationOutput),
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
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketLoggingRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketLoggingRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketLoggingRequest.mapFields(
        Fx.Struct.pick(["BucketLoggingStatus"]),
      ),
      Schemas.PutBucketLoggingRequest.fields.BucketLoggingStatus,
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
  input: Schemas.PutBucketLoggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketMetricsConfigurationOperation = {
  name: "PutBucketMetricsConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.PutBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    query: Schemas.PutBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Id: "id",
      }),
    ),
    headers: Schemas.PutBucketMetricsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketMetricsConfigurationRequest.mapFields(
        Fx.Struct.pick(["MetricsConfiguration"]),
      ),
      Schemas.PutBucketMetricsConfigurationRequest.fields.MetricsConfiguration,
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
    status: 200,
  },
  input: Schemas.PutBucketMetricsConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketNotificationConfigurationOperation = {
  name: "PutBucketNotificationConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestFields: {
    params: Schemas.PutBucketNotificationConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketNotificationConfigurationRequest.mapFields(
      Fx.Struct.pick(["ExpectedBucketOwner", "SkipDestinationValidation"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        SkipDestinationValidation: "x-amz-skip-destination-validation",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketNotificationConfigurationRequest.mapFields(
        Fx.Struct.pick(["NotificationConfiguration"]),
      ),
      Schemas.PutBucketNotificationConfigurationRequest.fields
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
  input: Schemas.PutBucketNotificationConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketOwnershipControlsOperation = {
  name: "PutBucketOwnershipControls",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketOwnershipControlsRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketOwnershipControlsRequest.mapFields(
        Fx.Struct.pick(["OwnershipControls"]),
      ),
      Schemas.PutBucketOwnershipControlsRequest.fields.OwnershipControls,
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
  input: Schemas.PutBucketOwnershipControlsRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketPolicyOperation = {
  name: "PutBucketPolicy",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketPolicyRequest.mapFields(
      Fx.Struct.pick([
        "ConfirmRemoveSelfBucketAccess",
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ConfirmRemoveSelfBucketAccess:
          "x-amz-confirm-remove-self-bucket-access",
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: Schemas.PutBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["Policy"]),
    ).pipe(
      Fx.Schema.encodeTo(Fx.Schema.String, {
        encode: Fx.SchemaGetter.transform((value) => value.Policy ?? ""),
        decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
      }),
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
  },
  input: Schemas.PutBucketPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketReplicationOperation = {
  name: "PutBucketReplication",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketReplicationRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "Token",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        Token: "x-amz-bucket-object-lock-token",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketReplicationRequest.mapFields(
        Fx.Struct.pick(["ReplicationConfiguration"]),
      ),
      Schemas.PutBucketReplicationRequest.fields.ReplicationConfiguration,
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
  input: Schemas.PutBucketReplicationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketRequestPaymentOperation = {
  name: "PutBucketRequestPayment",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketRequestPaymentRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketRequestPaymentRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketRequestPaymentRequest.mapFields(
        Fx.Struct.pick(["RequestPaymentConfiguration"]),
      ),
      Schemas.PutBucketRequestPaymentRequest.fields.RequestPaymentConfiguration,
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
  input: Schemas.PutBucketRequestPaymentRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketTaggingOperation = {
  name: "PutBucketTagging",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketTaggingRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketTaggingRequest.mapFields(Fx.Struct.pick(["Tagging"])),
      Schemas.PutBucketTaggingRequest.fields.Tagging,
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
    status: 200,
  },
  input: Schemas.PutBucketTaggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketVersioningOperation = {
  name: "PutBucketVersioning",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketVersioningRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "MFA",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        MFA: "x-amz-mfa",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketVersioningRequest.mapFields(
        Fx.Struct.pick(["VersioningConfiguration"]),
      ),
      Schemas.PutBucketVersioningRequest.fields.VersioningConfiguration,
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
  input: Schemas.PutBucketVersioningRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketWebsiteOperation = {
  name: "PutBucketWebsite",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutBucketWebsiteRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketWebsiteRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketWebsiteRequest.mapFields(
        Fx.Struct.pick(["WebsiteConfiguration"]),
      ),
      Schemas.PutBucketWebsiteRequest.fields.WebsiteConfiguration,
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
  input: Schemas.PutBucketWebsiteRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putObjectAclOperation = {
  name: "PutObjectAcl",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutObjectAclRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.PutObjectAclRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.PutObjectAclRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutObjectAclRequest.mapFields(
        Fx.Struct.pick(["AccessControlPolicy"]),
      ),
      Schemas.PutObjectAclRequest.fields.AccessControlPolicy,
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
  input: Schemas.PutObjectAclRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.PutObjectAclOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.PutObjectAclOutput),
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
  requestFields: {
    params: Schemas.PutObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.PutObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["VersionId", "AnnotationName"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
        AnnotationName: "annotationName",
      }),
    ),
    headers: Schemas.PutObjectAnnotationRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
    payload: Schemas.PutObjectAnnotationRequest.mapFields(
      Fx.Struct.pick(["AnnotationPayload"]),
    )
      .mapFields(Fx.Struct.assign({ AnnotationPayload: Fx.Schema.Uint8Array }))
      .pipe(
        Fx.Schema.encodeTo(Fx.Schema.Uint8Array, {
          encode: Fx.SchemaGetter.transform(
            (value) => value.AnnotationPayload ?? new Uint8Array(),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
        HttpApiSchema.asUint8Array({
          contentType: "application/octet-stream",
        }),
      ),
    streamPayload: {
      member: "AnnotationPayload",
      input: Schemas.PutObjectAnnotationRequest.mapFields(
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
  },
  input: Schemas.PutObjectAnnotationRequest,
  output: Schemas.PutObjectAnnotationOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "PutObjectAnnotationOutput",
          Schemas.PutObjectAnnotationOutput.xmlFields([
            "Key",
            "AnnotationName",
          ]),
        ),
        headers: {
          "x-amz-checksum-sha1": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumSHA1,
          ),
          "x-amz-checksum-sha512": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumSHA512,
          ),
          "x-amz-checksum-xxhash3": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumXXHASH3,
          ),
          "x-amz-object-version-id": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ObjectVersionId,
          ),
          "x-amz-checksum-type": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumType,
          ),
          "x-amz-checksum-sha256": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumSHA256,
          ),
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.RequestCharged,
          ),
          "x-amz-checksum-xxhash128": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumXXHASH128,
          ),
          "x-amz-checksum-crc64nvme": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumCRC64NVME,
          ),
          etag: Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ETag,
          ),
          "x-amz-checksum-crc32c": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumCRC32C,
          ),
          "x-amz-checksum-crc32": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumCRC32,
          ),
          "x-amz-server-side-encryption": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ServerSideEncryption,
          ),
          "x-amz-checksum-md5": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumMD5,
          ),
          "x-amz-checksum-xxhash64": Fx.Schema.toCodecStringTree(
            Schemas.PutObjectAnnotationOutput.fields.ChecksumXXHASH64,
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
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.PutObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.PutObjectLegalHoldRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutObjectLegalHoldRequest.mapFields(
        Fx.Struct.pick(["LegalHold"]),
      ),
      Schemas.PutObjectLegalHoldRequest.fields.LegalHold,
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
  input: Schemas.PutObjectLegalHoldRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.PutObjectLegalHoldOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.PutObjectLegalHoldOutput),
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
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutObjectLockConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutObjectLockConfigurationRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "Token",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        Token: "x-amz-bucket-object-lock-token",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutObjectLockConfigurationRequest.mapFields(
        Fx.Struct.pick(["ObjectLockConfiguration"]),
      ),
      Schemas.PutObjectLockConfigurationRequest.fields.ObjectLockConfiguration,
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
  input: Schemas.PutObjectLockConfigurationRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.PutObjectLockConfigurationOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.PutObjectLockConfigurationOutput),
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
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.PutObjectRetentionRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.PutObjectRetentionRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "BypassGovernanceRetention",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        BypassGovernanceRetention: "x-amz-bypass-governance-retention",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutObjectRetentionRequest.mapFields(
        Fx.Struct.pick(["Retention"]),
      ),
      Schemas.PutObjectRetentionRequest.fields.Retention,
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
  input: Schemas.PutObjectRetentionRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.PutObjectRetentionOutput.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.PutObjectRetentionOutput),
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
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.PutObjectTaggingRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.PutObjectTaggingRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutObjectTaggingRequest.mapFields(Fx.Struct.pick(["Tagging"])),
      Schemas.PutObjectTaggingRequest.fields.Tagging,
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
  input: Schemas.PutObjectTaggingRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.PutObjectTaggingOutput.mapFields(
        Fx.Struct.pick(["VersionId"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          VersionId: "x-amz-version-id",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.PutObjectTaggingOutput),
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
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.PutPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutPublicAccessBlockRequest.mapFields(
        Fx.Struct.pick(["PublicAccessBlockConfiguration"]),
      ),
      Schemas.PutPublicAccessBlockRequest.fields.PublicAccessBlockConfiguration,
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
  input: Schemas.PutPublicAccessBlockRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const renameObjectOperation = {
  name: "RenameObject",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  idempotencyTokens: ["ClientToken"],
  requestFields: {
    params: Schemas.RenameObjectRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    headers: Schemas.RenameObjectRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
  input: Schemas.RenameObjectRequest,
  output: HttpApiSchema.Empty(200),
  errors: [s3Errors.IdempotencyParameterMismatch],
} as const;

const restoreObjectOperation = {
  name: "RestoreObject",
  greedyLabelIndex: 1,
  method: "POST",
  path: "/:Bucket/:Key",
  requestFields: {
    params: Schemas.RestoreObjectRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.RestoreObjectRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.RestoreObjectRequest.mapFields(
      Fx.Struct.pick([
        "ChecksumAlgorithm",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.RestoreObjectRequest.mapFields(
        Fx.Struct.pick(["RestoreRequest"]),
      ),
      Schemas.RestoreObjectRequest.fields.RestoreRequest,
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
  input: Schemas.RestoreObjectRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.RestoreObjectOutput.mapFields(
        Fx.Struct.pick(["RequestCharged", "RestoreOutputPath"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
          RestoreOutputPath: "x-amz-restore-output-path",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.RestoreObjectOutput),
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
  requestFields: {
    params: Schemas.SelectObjectContentRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    headers: Schemas.SelectObjectContentRequest.mapFields(
      Fx.Struct.pick([
        "SSECustomerAlgorithm",
        "SSECustomerKey",
        "SSECustomerKeyMD5",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        SSECustomerAlgorithm: "x-amz-server-side-encryption-customer-algorithm",
        SSECustomerKey: "x-amz-server-side-encryption-customer-key",
        SSECustomerKeyMD5: "x-amz-server-side-encryption-customer-key-MD5",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.SelectObjectContentRequest.mapFields(
        Fx.Struct.pick([
          "RequestProgress",
          "Expression",
          "ScanRange",
          "InputSerialization",
          "ExpressionType",
          "OutputSerialization",
        ]),
      ),
      Schemas.SelectObjectContentRequest.xmlFields([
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
  input: Schemas.SelectObjectContentRequest,
  output: HttpApiSchema.StreamUint8Array({
    contentType: "application/vnd.amazon.eventstream",
  }),
  errors: [],
} as const;

const updateBucketMetadataAnnotationTableConfigurationOperation = {
  name: "UpdateBucketMetadataAnnotationTableConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params:
      Schemas.UpdateBucketMetadataAnnotationTableConfigurationRequest.mapFields(
        Fx.Struct.pick(["Bucket"]),
      ),
    headers:
      Schemas.UpdateBucketMetadataAnnotationTableConfigurationRequest.mapFields(
        Fx.Struct.pick([
          "ContentMD5",
          "ChecksumAlgorithm",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        Fx.Schema.encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateBucketMetadataAnnotationTableConfigurationRequest.mapFields(
        Fx.Struct.pick(["AnnotationTableConfiguration"]),
      ),
      Schemas.UpdateBucketMetadataAnnotationTableConfigurationRequest.fields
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
  input: Schemas.UpdateBucketMetadataAnnotationTableConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const updateBucketMetadataInventoryTableConfigurationOperation = {
  name: "UpdateBucketMetadataInventoryTableConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params:
      Schemas.UpdateBucketMetadataInventoryTableConfigurationRequest.mapFields(
        Fx.Struct.pick(["Bucket"]),
      ),
    headers:
      Schemas.UpdateBucketMetadataInventoryTableConfigurationRequest.mapFields(
        Fx.Struct.pick([
          "ContentMD5",
          "ChecksumAlgorithm",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        Fx.Schema.encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateBucketMetadataInventoryTableConfigurationRequest.mapFields(
        Fx.Struct.pick(["InventoryTableConfiguration"]),
      ),
      Schemas.UpdateBucketMetadataInventoryTableConfigurationRequest.fields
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
  input: Schemas.UpdateBucketMetadataInventoryTableConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const updateBucketMetadataJournalTableConfigurationOperation = {
  name: "UpdateBucketMetadataJournalTableConfiguration",
  method: "PUT",
  path: "/:Bucket",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params:
      Schemas.UpdateBucketMetadataJournalTableConfigurationRequest.mapFields(
        Fx.Struct.pick(["Bucket"]),
      ),
    headers:
      Schemas.UpdateBucketMetadataJournalTableConfigurationRequest.mapFields(
        Fx.Struct.pick([
          "ContentMD5",
          "ChecksumAlgorithm",
          "ExpectedBucketOwner",
        ]),
      ).pipe(
        Fx.Schema.encodeKeys({
          ContentMD5: "Content-MD5",
          ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
          ExpectedBucketOwner: "x-amz-expected-bucket-owner",
        }),
      ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateBucketMetadataJournalTableConfigurationRequest.mapFields(
        Fx.Struct.pick(["JournalTableConfiguration"]),
      ),
      Schemas.UpdateBucketMetadataJournalTableConfigurationRequest.fields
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
  input: Schemas.UpdateBucketMetadataJournalTableConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const updateObjectEncryptionOperation = {
  name: "UpdateObjectEncryption",
  greedyLabelIndex: 1,
  method: "PUT",
  path: "/:Bucket/:Key",
  requestChecksum: {
    algorithmHeader: "x-amz-sdk-checksum-algorithm",
  },
  requestFields: {
    params: Schemas.UpdateObjectEncryptionRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.UpdateObjectEncryptionRequest.mapFields(
      Fx.Struct.pick(["VersionId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        VersionId: "versionId",
      }),
    ),
    headers: Schemas.UpdateObjectEncryptionRequest.mapFields(
      Fx.Struct.pick([
        "ContentMD5",
        "ChecksumAlgorithm",
        "RequestPayer",
        "ExpectedBucketOwner",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ContentMD5: "Content-MD5",
        ChecksumAlgorithm: "x-amz-sdk-checksum-algorithm",
        RequestPayer: "x-amz-request-payer",
        ExpectedBucketOwner: "x-amz-expected-bucket-owner",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateObjectEncryptionRequest.mapFields(
        Fx.Struct.pick(["ObjectEncryption"]),
      ),
      Schemas.UpdateObjectEncryptionRequest.fields.ObjectEncryption,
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
  input: Schemas.UpdateObjectEncryptionRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.UpdateObjectEncryptionResponse.mapFields(
        Fx.Struct.pick(["RequestCharged"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          RequestCharged: "x-amz-request-charged",
        }),
      ),
    ),
  }).pipe(
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.UpdateObjectEncryptionResponse),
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
  requestFields: {
    params: Schemas.UploadPartRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.UploadPartRequest.mapFields(
      Fx.Struct.pick(["PartNumber", "UploadId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        PartNumber: "partNumber",
        UploadId: "uploadId",
      }),
    ),
    headers: Schemas.UploadPartRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
    payload: Schemas.UploadPartRequest.mapFields(Fx.Struct.pick(["Body"]))
      .mapFields(
        Fx.Struct.assign({ Body: Fx.Schema.optionalKey(Fx.Schema.Uint8Array) }),
      )
      .pipe(
        Fx.Schema.encodeTo(Fx.Schema.Uint8Array, {
          encode: Fx.SchemaGetter.transform(
            (value) => value.Body ?? new Uint8Array(),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
        HttpApiSchema.asUint8Array({
          contentType: "application/octet-stream",
        }),
      ),
    streamPayload: {
      member: "Body",
      input: Schemas.UploadPartRequest.mapFields(Fx.Struct.pick(["Body"])),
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
  },
  input: Schemas.UploadPartRequest,
  output: Fx.Schema.Struct({
    body: HttpApiSchema.Empty(200),
    headers: Fx.Schema.toCodecStringTree(
      Schemas.UploadPartOutput.mapFields(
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
        Fx.Schema.encodeKeys({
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
    Fx.Schema.decodeTo(
      Fx.Schema.toType(Schemas.UploadPartOutput),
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
  requestFields: {
    params: Schemas.UploadPartCopyRequest.mapFields(
      Fx.Struct.pick(["Bucket", "Key"]),
    ),
    query: Schemas.UploadPartCopyRequest.mapFields(
      Fx.Struct.pick(["PartNumber", "UploadId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        PartNumber: "partNumber",
        UploadId: "uploadId",
      }),
    ),
    headers: Schemas.UploadPartCopyRequest.mapFields(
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
      Fx.Schema.encodeKeys({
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
  },
  input: Schemas.UploadPartCopyRequest,
  output: Schemas.UploadPartCopyOutput.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlPayload(
          "CopyPartResult",
          "CopyPartResult",
          Schemas.UploadPartCopyOutput.mapFields(
            Fx.Struct.pick(["CopyPartResult"]),
          ),
          false,
        ),
        headers: {
          "x-amz-server-side-encryption-customer-algorithm":
            Fx.Schema.toCodecStringTree(
              Schemas.UploadPartCopyOutput.fields.SSECustomerAlgorithm,
            ),
          "x-amz-server-side-encryption-bucket-key-enabled":
            Fx.Schema.toCodecStringTree(
              Schemas.UploadPartCopyOutput.fields.BucketKeyEnabled,
            ),
          "x-amz-request-charged": Fx.Schema.toCodecStringTree(
            Schemas.UploadPartCopyOutput.fields.RequestCharged,
          ),
          "x-amz-copy-source-version-id": Fx.Schema.toCodecStringTree(
            Schemas.UploadPartCopyOutput.fields.CopySourceVersionId,
          ),
          "x-amz-server-side-encryption": Fx.Schema.toCodecStringTree(
            Schemas.UploadPartCopyOutput.fields.ServerSideEncryption,
          ),
          "x-amz-server-side-encryption-customer-key-md5":
            Fx.Schema.toCodecStringTree(
              Schemas.UploadPartCopyOutput.fields.SSECustomerKeyMD5,
            ),
          "x-amz-server-side-encryption-aws-kms-key-id":
            Fx.Schema.toCodecStringTree(
              Schemas.UploadPartCopyOutput.fields.SSEKMSKeyId,
            ),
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
    requestFields: {
      params: Schemas.CopyObjectRequest.mapFields(
        Fx.Struct.pick(["Bucket", "Key"]),
      ),
      headers: aws.prefixHeaders(
        Schemas.CopyObjectRequest.mapFields(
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
          Fx.Schema.encodeKeys({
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
        Schemas.CopyObjectRequest.fields.Metadata.schema,
        Schemas.CopyObjectRequest.mapFields(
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
    },
    input: Schemas.CopyObjectRequest,
    output: Schemas.CopyObjectOutput.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlPayload(
            "CopyObjectResult",
            "CopyObjectResult",
            Schemas.CopyObjectOutput.mapFields(
              Fx.Struct.pick(["CopyObjectResult"]),
            ),
            false,
          ),
          headers: {
            "x-amz-version-id": Fx.Schema.toCodecStringTree(
              Schemas.CopyObjectOutput.fields.VersionId,
            ),
            "x-amz-server-side-encryption-customer-algorithm":
              Fx.Schema.toCodecStringTree(
                Schemas.CopyObjectOutput.fields.SSECustomerAlgorithm,
              ),
            "x-amz-server-side-encryption-bucket-key-enabled":
              Fx.Schema.toCodecStringTree(
                Schemas.CopyObjectOutput.fields.BucketKeyEnabled,
              ),
            "x-amz-request-charged": Fx.Schema.toCodecStringTree(
              Schemas.CopyObjectOutput.fields.RequestCharged,
            ),
            "x-amz-copy-source-version-id": Fx.Schema.toCodecStringTree(
              Schemas.CopyObjectOutput.fields.CopySourceVersionId,
            ),
            "x-amz-server-side-encryption-context": Fx.Schema.toCodecStringTree(
              Schemas.CopyObjectOutput.fields.SSEKMSEncryptionContext,
            ),
            "x-amz-expiration": Fx.Schema.toCodecStringTree(
              Schemas.CopyObjectOutput.fields.Expiration,
            ),
            "x-amz-server-side-encryption": Fx.Schema.toCodecStringTree(
              Schemas.CopyObjectOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-customer-key-md5":
              Fx.Schema.toCodecStringTree(
                Schemas.CopyObjectOutput.fields.SSECustomerKeyMD5,
              ),
            "x-amz-server-side-encryption-aws-kms-key-id":
              Fx.Schema.toCodecStringTree(
                Schemas.CopyObjectOutput.fields.SSEKMSKeyId,
              ),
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
    requestFields: {
      params: Schemas.CreateMultipartUploadRequest.mapFields(
        Fx.Struct.pick(["Bucket", "Key"]),
      ),
      headers: aws.prefixHeaders(
        Schemas.CreateMultipartUploadRequest.mapFields(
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
          Fx.Schema.encodeKeys({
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
        Schemas.CreateMultipartUploadRequest.fields.Metadata.schema,
        Schemas.CreateMultipartUploadRequest.mapFields(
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
    },
    input: Schemas.CreateMultipartUploadRequest,
    output: Schemas.CreateMultipartUploadOutput.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "InitiateMultipartUploadResult",
            Schemas.CreateMultipartUploadOutput.xmlFields([
              "UploadId",
              "Bucket",
              "Key",
            ]),
          ),
          headers: {
            "x-amz-abort-rule-id": Fx.Schema.toCodecStringTree(
              Schemas.CreateMultipartUploadOutput.fields.AbortRuleId,
            ),
            "x-amz-checksum-algorithm": Fx.Schema.toCodecStringTree(
              Schemas.CreateMultipartUploadOutput.fields.ChecksumAlgorithm,
            ),
            "x-amz-abort-date": Fx.Schema.toCodecStringTree(
              Schemas.CreateMultipartUploadOutput.fields.AbortDate,
            ),
            "x-amz-checksum-type": Fx.Schema.toCodecStringTree(
              Schemas.CreateMultipartUploadOutput.fields.ChecksumType,
            ),
            "x-amz-server-side-encryption-customer-algorithm":
              Fx.Schema.toCodecStringTree(
                Schemas.CreateMultipartUploadOutput.fields.SSECustomerAlgorithm,
              ),
            "x-amz-server-side-encryption-bucket-key-enabled":
              Fx.Schema.toCodecStringTree(
                Schemas.CreateMultipartUploadOutput.fields.BucketKeyEnabled,
              ),
            "x-amz-request-charged": Fx.Schema.toCodecStringTree(
              Schemas.CreateMultipartUploadOutput.fields.RequestCharged,
            ),
            "x-amz-server-side-encryption-context": Fx.Schema.toCodecStringTree(
              Schemas.CreateMultipartUploadOutput.fields
                .SSEKMSEncryptionContext,
            ),
            "x-amz-server-side-encryption": Fx.Schema.toCodecStringTree(
              Schemas.CreateMultipartUploadOutput.fields.ServerSideEncryption,
            ),
            "x-amz-server-side-encryption-customer-key-md5":
              Fx.Schema.toCodecStringTree(
                Schemas.CreateMultipartUploadOutput.fields.SSECustomerKeyMD5,
              ),
            "x-amz-server-side-encryption-aws-kms-key-id":
              Fx.Schema.toCodecStringTree(
                Schemas.CreateMultipartUploadOutput.fields.SSEKMSKeyId,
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
    requestFields: {
      params: Schemas.GetObjectRequest.mapFields(
        Fx.Struct.pick(["Bucket", "Key"]),
      ),
      query: Schemas.GetObjectRequest.mapFields(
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
        Fx.Schema.encodeKeys({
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
      headers: Schemas.GetObjectRequest.mapFields(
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
        Fx.Schema.encodeKeys({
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
    input: Schemas.GetObjectRequest,
    output: HttpApiSchema.WithHeaders(
      HttpApiSchema.StreamUint8Array(),
      aws.prefixHeaders(
        Schemas.GetObjectOutput.mapFields(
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
          Fx.Schema.encodeKeys({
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
        Schemas.GetObjectOutput.fields.Metadata.schema,
        Schemas.GetObjectOutput.mapFields(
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
    requestFields: {
      params: Schemas.HeadObjectRequest.mapFields(
        Fx.Struct.pick(["Bucket", "Key"]),
      ),
      query: Schemas.HeadObjectRequest.mapFields(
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
        Fx.Schema.encodeKeys({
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
      headers: Schemas.HeadObjectRequest.mapFields(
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
        Fx.Schema.encodeKeys({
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
    input: Schemas.HeadObjectRequest,
    output: Fx.Schema.Struct({
      body: HttpApiSchema.Empty(200),
      headers: aws.prefixHeaders(
        Schemas.HeadObjectOutput.mapFields(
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
          Fx.Schema.encodeKeys({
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
        Schemas.HeadObjectOutput.fields.Metadata.schema,
        Schemas.HeadObjectOutput.mapFields(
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
      Fx.Schema.decodeTo(
        Fx.Schema.toType(Schemas.HeadObjectOutput),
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
    requestFields: {
      params: Schemas.PutObjectRequest.mapFields(
        Fx.Struct.pick(["Bucket", "Key"]),
      ),
      headers: aws.prefixHeaders(
        Schemas.PutObjectRequest.mapFields(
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
          Fx.Schema.encodeKeys({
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
        Schemas.PutObjectRequest.fields.Metadata.schema,
        Schemas.PutObjectRequest.mapFields(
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
      payload: Schemas.PutObjectRequest.mapFields(Fx.Struct.pick(["Body"]))
        .mapFields(
          Fx.Struct.assign({
            Body: Fx.Schema.optionalKey(Fx.Schema.Uint8Array),
          }),
        )
        .pipe(
          Fx.Schema.encodeTo(Fx.Schema.Uint8Array, {
            encode: Fx.SchemaGetter.transform(
              (value) => value.Body ?? new Uint8Array(),
            ),
            decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
          }),
          HttpApiSchema.asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
      streamPayload: {
        member: "Body",
        input: Schemas.PutObjectRequest.mapFields(Fx.Struct.pick(["Body"])),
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
    },
    input: Schemas.PutObjectRequest,
    output: Fx.Schema.Struct({
      body: HttpApiSchema.Empty(200),
      headers: Fx.Schema.toCodecStringTree(
        Schemas.PutObjectOutput.mapFields(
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
          Fx.Schema.encodeKeys({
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
      Fx.Schema.decodeTo(
        Fx.Schema.toType(Schemas.PutObjectOutput),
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
    requestFields: {
      headers: aws.prefixHeaders(
        Schemas.WriteGetObjectResponseRequest.mapFields(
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
          Fx.Schema.encodeKeys({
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
        Schemas.WriteGetObjectResponseRequest.fields.Metadata.schema,
        Schemas.WriteGetObjectResponseRequest.mapFields(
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
      payload: Schemas.WriteGetObjectResponseRequest.mapFields(
        Fx.Struct.pick(["Body"]),
      )
        .mapFields(
          Fx.Struct.assign({
            Body: Fx.Schema.optionalKey(Fx.Schema.Uint8Array),
          }),
        )
        .pipe(
          Fx.Schema.encodeTo(Fx.Schema.Uint8Array, {
            encode: Fx.SchemaGetter.transform(
              (value) => value.Body ?? new Uint8Array(),
            ),
            decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
          }),
          HttpApiSchema.asUint8Array({
            contentType: "application/octet-stream",
          }),
        ),
      streamPayload: {
        member: "Body",
        input: Schemas.WriteGetObjectResponseRequest.mapFields(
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
    },
    input: Schemas.WriteGetObjectResponseRequest,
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
      Fx.Schema.Union([
        Fx.Schema.Struct({
          eventType: Fx.Schema.Literal("Cont"),
          payload: Fx.Schema.Uint8Array,
        }),
        Fx.Schema.Struct({
          eventType: Fx.Schema.Literal("End"),
          payload: Fx.Schema.Uint8Array,
        }),
        Fx.Schema.Struct({
          eventType: Fx.Schema.Literal("Progress"),
          payload: AwsXml.awsRestXmlStructuredEvent(
            "Progress",
            Schemas.ProgressEvent.fields.Details.schema,
          ),
        }),
        Fx.Schema.Struct({
          eventType: Fx.Schema.Literal("Records"),
          payload: Schemas.RecordsEvent.fields.Payload.schema,
        }),
        Fx.Schema.Struct({
          eventType: Fx.Schema.Literal("Stats"),
          payload: AwsXml.awsRestXmlStructuredEvent(
            "Stats",
            Schemas.StatsEvent.fields.Details.schema,
          ),
        }),
      ]).pipe(Fx.Schema.toTaggedUnion("eventType")),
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
