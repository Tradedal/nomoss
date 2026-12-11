// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:firehose:[a-zA-Z0-9\\-]+:\\d{12}:deliverystream\\/[a-zA-Z0-9._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!aws:)[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:kinesis:[a-zA-Z0-9\\-]+:\\d{12}:stream\\/[a-zA-Z0-9_.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:iam::\\d{12}:role\\/[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:kms:[a-zA-Z0-9\\-]+:\\d{12}:key\\/[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:.*:s3:::[\\w\\.\\-]{1,255}$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|\\.[0-9a-z!\\-_.*'()]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|[a-zA-Z/_]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^jdbc:(redshift|postgresql):\\/\\/((?!-)[A-Za-z0-9-]{1,63}(?<!-)\\.)+(redshift(-serverless)?)\\.([a-zA-Z0-9\\.\\-]+):\\d{1,5}\\/[a-zA-Z0-9_$-]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:es:[a-zA-Z0-9\\-]+:\\d{12}:domain\\/[a-z][-0-9a-z]{2,27}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:\\/=+\\-@%]*$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\\\._\\\\-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^.+?\\.snowflakecomputing\\.com$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+\\/]{4})*(?:[A-Za-z0-9+\\/]{2}==|[A-Za-z0-9+\\/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0001-\\uFFFF]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:secretsmanager:[a-zA-Z0-9\\-]+:\\d{12}:secret:[a-zA-Z0-9\\-/_+=.@!]+$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9\\-_]+\\.){2,3}vpce\\.[a-zA-Z0-9\\-]*\\.vpce-svc-[a-zA-Z0-9\\-]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\._]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:glue:.*:\\d{12}:catalog(?:(\\/[a-z0-9_-]+){1,2})?$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:.*:kms:[a-zA-Z0-9\\-]+:\\d{12}:(key|alias)\\/[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

export const InvalidArgumentException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const InvalidKMSResourceException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      code: Schema_optionalKey(Schema_String),
      message: Schema_optionalKey(Schema_String),
    }),
);

export type InvalidKMSResourceException =
  typeof InvalidKMSResourceException.Type;

export const LimitExceededException = InvalidArgumentException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceInUseException = InvalidArgumentException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ResourceNotFoundException = InvalidArgumentException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InvalidSourceException = InvalidKMSResourceException;

export type InvalidSourceException = typeof InvalidSourceException.Type;

export const ServiceUnavailableException = InvalidArgumentException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ConcurrentModificationException = InvalidArgumentException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const DeliveryStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "DeliveryStreamName" }),
  ),
);

export type DeliveryStreamName = typeof DeliveryStreamName.Type;

export const DeliveryStreamType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DirectPut"),
    Schema_Literal("KinesisStreamAsSource"),
    Schema_Literal("MSKAsSource"),
    Schema_Literal("DatabaseAsSource"),
  ]).annotate({ identifier: "DeliveryStreamType" }),
);

export type DeliveryStreamType = typeof DeliveryStreamType.Type;

export const DirectPutSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ThroughputHintInMBs: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "DirectPutSourceConfiguration" }),
);

export type DirectPutSourceConfiguration =
  typeof DirectPutSourceConfiguration.Type;

export const DeliveryStreamARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_2.annotate({ identifier: "DeliveryStreamARN" }),
  ),
);

export type DeliveryStreamARN = typeof DeliveryStreamARN.Type;

export const DestinationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_3.annotate({ identifier: "DestinationId" }),
  ),
);

export type DestinationId = typeof DestinationId.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const PutResponseRecordId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "PutResponseRecordId" }),
  ),
);

export type PutResponseRecordId = typeof PutResponseRecordId.Type;

export const DeliveryStreamVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_5.annotate({ identifier: "DeliveryStreamVersionId" }),
  ),
);

export type DeliveryStreamVersionId = typeof DeliveryStreamVersionId.Type;

export const KinesisStreamARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_6.annotate({ identifier: "KinesisStreamARN" }),
  ),
);

export type KinesisStreamARN = typeof KinesisStreamARN.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_7.annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const AWSKMSKeyARNForSSE = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_8.annotate({ identifier: "AWSKMSKeyARNForSSE" }),
  ),
);

export type AWSKMSKeyARNForSSE = typeof AWSKMSKeyARNForSSE.Type;

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS_OWNED_CMK"),
    Schema_Literal("CUSTOMER_MANAGED_CMK"),
  ]).annotate({ identifier: "KeyType" }),
);

export type KeyType = typeof KeyType.Type;

export const BucketARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_9.annotate({ identifier: "BucketARN" }),
  ),
);

export type BucketARN = typeof BucketARN.Type;

export const Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "Prefix" }),
  ),
);

export type Prefix = typeof Prefix.Type;

export const ErrorOutputPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "ErrorOutputPrefix" }),
  ),
);

export type ErrorOutputPrefix = typeof ErrorOutputPrefix.Type;

export const BufferingHints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SizeInMBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    IntervalInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
    ),
  }).annotate({ identifier: "BufferingHints" }),
);

export type BufferingHints = typeof BufferingHints.Type;

export const CompressionFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UNCOMPRESSED"),
    Schema_Literal("GZIP"),
    Schema_Literal("ZIP"),
    Schema_Literal("Snappy"),
    Schema_Literal("HADOOP_SNAPPY"),
  ]).annotate({ identifier: "CompressionFormat" }),
);

export type CompressionFormat = typeof CompressionFormat.Type;

export const S3BackupMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Disabled"),
    Schema_Literal("Enabled"),
  ]).annotate({ identifier: "S3BackupMode" }),
);

export type S3BackupMode = typeof S3BackupMode.Type;

export const FileExtension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "FileExtension" }),
  ),
);

export type FileExtension = typeof FileExtension.Type;

export const CustomTimeZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(50),
    schemaPattern_12.annotate({ identifier: "CustomTimeZone" }),
  ),
);

export type CustomTimeZone = typeof CustomTimeZone.Type;

export const ClusterJDBCURL = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_13.annotate({ identifier: "ClusterJDBCURL" }),
  ),
);

export type ClusterJDBCURL = typeof ClusterJDBCURL.Type;

export const Username = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_10.annotate({ identifier: "Username" }),
  ),
);

export type Username = typeof Username.Type;

export const Password = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(512),
    schemaPattern_10.annotate({ identifier: "Password" }),
  ),
);

export type Password = typeof Password.Type;

export const RedshiftRetryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(7200).annotate({
          expected: "a value less than or equal to 7200",
        }),
      ),
    ),
  }).annotate({ identifier: "RedshiftRetryOptions" }),
);

export type RedshiftRetryOptions = typeof RedshiftRetryOptions.Type;

export const RedshiftS3BackupMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Disabled"),
    Schema_Literal("Enabled"),
  ]).annotate({ identifier: "RedshiftS3BackupMode" }),
);

export type RedshiftS3BackupMode = typeof RedshiftS3BackupMode.Type;

export const ElasticsearchDomainARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_14.annotate({ identifier: "ElasticsearchDomainARN" }),
  ),
);

export type ElasticsearchDomainARN = typeof ElasticsearchDomainARN.Type;

export const ElasticsearchClusterEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_15.annotate({ identifier: "ElasticsearchClusterEndpoint" }),
    ),
);

export type ElasticsearchClusterEndpoint =
  typeof ElasticsearchClusterEndpoint.Type;

export const ElasticsearchIndexName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(80),
    schemaPattern_10.annotate({ identifier: "ElasticsearchIndexName" }),
  ),
);

export type ElasticsearchIndexName = typeof ElasticsearchIndexName.Type;

export const ElasticsearchTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100),
    schemaPattern_10.annotate({ identifier: "ElasticsearchTypeName" }),
  ),
);

export type ElasticsearchTypeName = typeof ElasticsearchTypeName.Type;

export const ElasticsearchIndexRotationPeriod =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("NoRotation"),
      Schema_Literal("OneHour"),
      Schema_Literal("OneDay"),
      Schema_Literal("OneWeek"),
      Schema_Literal("OneMonth"),
    ]).annotate({ identifier: "ElasticsearchIndexRotationPeriod" }),
  );

export type ElasticsearchIndexRotationPeriod =
  typeof ElasticsearchIndexRotationPeriod.Type;

export const ElasticsearchBufferingHints = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IntervalInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(900).annotate({
            expected: "a value less than or equal to 900",
          }),
        ),
      ),
      SizeInMBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "ElasticsearchBufferingHints" }),
);

export type ElasticsearchBufferingHints =
  typeof ElasticsearchBufferingHints.Type;

export const ElasticsearchRetryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(7200).annotate({
          expected: "a value less than or equal to 7200",
        }),
      ),
    ),
  }).annotate({ identifier: "ElasticsearchRetryOptions" }),
);

export type ElasticsearchRetryOptions = typeof ElasticsearchRetryOptions.Type;

export const ElasticsearchS3BackupMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FailedDocumentsOnly"),
    Schema_Literal("AllDocuments"),
  ]).annotate({ identifier: "ElasticsearchS3BackupMode" }),
);

export type ElasticsearchS3BackupMode = typeof ElasticsearchS3BackupMode.Type;

export const AmazonopensearchserviceDomainARN =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_14.annotate({
        identifier: "AmazonopensearchserviceDomainARN",
      }),
    ),
  );

export type AmazonopensearchserviceDomainARN =
  typeof AmazonopensearchserviceDomainARN.Type;

export const AmazonopensearchserviceClusterEndpoint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_15.annotate({
        identifier: "AmazonopensearchserviceClusterEndpoint",
      }),
    ),
  );

export type AmazonopensearchserviceClusterEndpoint =
  typeof AmazonopensearchserviceClusterEndpoint.Type;

export const AmazonopensearchserviceIndexName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern_10.annotate({
        identifier: "AmazonopensearchserviceIndexName",
      }),
    ),
  );

export type AmazonopensearchserviceIndexName =
  typeof AmazonopensearchserviceIndexName.Type;

export const AmazonopensearchserviceTypeName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(100),
      schemaPattern_10.annotate({
        identifier: "AmazonopensearchserviceTypeName",
      }),
    ),
);

export type AmazonopensearchserviceTypeName =
  typeof AmazonopensearchserviceTypeName.Type;

export const AmazonopensearchserviceIndexRotationPeriod =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("NoRotation"),
      Schema_Literal("OneHour"),
      Schema_Literal("OneDay"),
      Schema_Literal("OneWeek"),
      Schema_Literal("OneMonth"),
    ]).annotate({ identifier: "AmazonopensearchserviceIndexRotationPeriod" }),
  );

export type AmazonopensearchserviceIndexRotationPeriod =
  typeof AmazonopensearchserviceIndexRotationPeriod.Type;

export const AmazonopensearchserviceBufferingHints =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IntervalInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(900).annotate({
            expected: "a value less than or equal to 900",
          }),
        ),
      ),
      SizeInMBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "AmazonopensearchserviceBufferingHints" }),
  );

export type AmazonopensearchserviceBufferingHints =
  typeof AmazonopensearchserviceBufferingHints.Type;

export const AmazonopensearchserviceRetryOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(7200).annotate({
            expected: "a value less than or equal to 7200",
          }),
        ),
      ),
    }).annotate({ identifier: "AmazonopensearchserviceRetryOptions" }),
  );

export type AmazonopensearchserviceRetryOptions =
  typeof AmazonopensearchserviceRetryOptions.Type;

export const AmazonopensearchserviceS3BackupMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("FailedDocumentsOnly"),
      Schema_Literal("AllDocuments"),
    ]).annotate({ identifier: "AmazonopensearchserviceS3BackupMode" }),
  );

export type AmazonopensearchserviceS3BackupMode =
  typeof AmazonopensearchserviceS3BackupMode.Type;

export const HECEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "HECEndpoint" }),
  ),
);

export type HECEndpoint = typeof HECEndpoint.Type;

export const HECEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Raw"), Schema_Literal("Event")]).annotate({
    identifier: "HECEndpointType",
  }),
);

export type HECEndpointType = typeof HECEndpointType.Type;

export const HECToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "HECToken" }),
  ),
);

export type HECToken = typeof HECToken.Type;

export const SplunkRetryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(7200).annotate({
          expected: "a value less than or equal to 7200",
        }),
      ),
    ),
  }).annotate({ identifier: "SplunkRetryOptions" }),
);

export type SplunkRetryOptions = typeof SplunkRetryOptions.Type;

export const SplunkS3BackupMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FailedEventsOnly"),
    Schema_Literal("AllEvents"),
  ]).annotate({ identifier: "SplunkS3BackupMode" }),
);

export type SplunkS3BackupMode = typeof SplunkS3BackupMode.Type;

export const SplunkBufferingHints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IntervalInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    SizeInMBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
    ),
  }).annotate({ identifier: "SplunkBufferingHints" }),
);

export type SplunkBufferingHints = typeof SplunkBufferingHints.Type;

export const HttpEndpointBufferingHints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SizeInMBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(64).annotate({
          expected: "a value less than or equal to 64",
        }),
      ),
    ),
    IntervalInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
    ),
  }).annotate({ identifier: "HttpEndpointBufferingHints" }),
);

export type HttpEndpointBufferingHints = typeof HttpEndpointBufferingHints.Type;

export const HttpEndpointRetryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(7200).annotate({
          expected: "a value less than or equal to 7200",
        }),
      ),
    ),
  }).annotate({ identifier: "HttpEndpointRetryOptions" }),
);

export type HttpEndpointRetryOptions = typeof HttpEndpointRetryOptions.Type;

export const HttpEndpointS3BackupMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FailedDataOnly"),
    Schema_Literal("AllData"),
  ]).annotate({ identifier: "HttpEndpointS3BackupMode" }),
);

export type HttpEndpointS3BackupMode = typeof HttpEndpointS3BackupMode.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_16.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AmazonOpenSearchServerlessCollectionEndpoint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_15.annotate({
        identifier: "AmazonOpenSearchServerlessCollectionEndpoint",
      }),
    ),
  );

export type AmazonOpenSearchServerlessCollectionEndpoint =
  typeof AmazonOpenSearchServerlessCollectionEndpoint.Type;

export const AmazonOpenSearchServerlessIndexName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern_10.annotate({
        identifier: "AmazonOpenSearchServerlessIndexName",
      }),
    ),
  );

export type AmazonOpenSearchServerlessIndexName =
  typeof AmazonOpenSearchServerlessIndexName.Type;

export const AmazonOpenSearchServerlessBufferingHints =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IntervalInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(900).annotate({
            expected: "a value less than or equal to 900",
          }),
        ),
      ),
      SizeInMBs: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "AmazonOpenSearchServerlessBufferingHints" }),
  );

export type AmazonOpenSearchServerlessBufferingHints =
  typeof AmazonOpenSearchServerlessBufferingHints.Type;

export const AmazonOpenSearchServerlessRetryOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(7200).annotate({
            expected: "a value less than or equal to 7200",
          }),
        ),
      ),
    }).annotate({ identifier: "AmazonOpenSearchServerlessRetryOptions" }),
  );

export type AmazonOpenSearchServerlessRetryOptions =
  typeof AmazonOpenSearchServerlessRetryOptions.Type;

export const AmazonOpenSearchServerlessS3BackupMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("FailedDocumentsOnly"),
      Schema_Literal("AllDocuments"),
    ]).annotate({ identifier: "AmazonOpenSearchServerlessS3BackupMode" }),
  );

export type AmazonOpenSearchServerlessS3BackupMode =
  typeof AmazonOpenSearchServerlessS3BackupMode.Type;

export const MSKClusterARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_17.annotate({ identifier: "MSKClusterARN" }),
  ),
);

export type MSKClusterARN = typeof MSKClusterARN.Type;

export const TopicName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_18.annotate({ identifier: "TopicName" }),
  ),
);

export type TopicName = typeof TopicName.Type;

export const SnowflakeAccountUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(24),
    Schema_isMaxCodePoints(2048),
    schemaPattern_19.annotate({ identifier: "SnowflakeAccountUrl" }),
  ),
);

export type SnowflakeAccountUrl = typeof SnowflakeAccountUrl.Type;

export const SnowflakePrivateKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(256),
    Schema_isMaxCodePoints(4096),
    schemaPattern_20.annotate({ identifier: "SnowflakePrivateKey" }),
  ),
);

export type SnowflakePrivateKey = typeof SnowflakePrivateKey.Type;

export const SnowflakeKeyPassphrase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(7),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "SnowflakeKeyPassphrase",
    }),
  ),
);

export type SnowflakeKeyPassphrase = typeof SnowflakeKeyPassphrase.Type;

export const SnowflakeUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "SnowflakeUser" }),
  ),
);

export type SnowflakeUser = typeof SnowflakeUser.Type;

export const SnowflakeDatabase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "SnowflakeDatabase" }),
  ),
);

export type SnowflakeDatabase = typeof SnowflakeDatabase.Type;

export const SnowflakeSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "SnowflakeSchema" }),
  ),
);

export type SnowflakeSchema = typeof SnowflakeSchema.Type;

export const SnowflakeTable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "SnowflakeTable" }),
  ),
);

export type SnowflakeTable = typeof SnowflakeTable.Type;

export const SnowflakeDataLoadingOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("JSON_MAPPING"),
    Schema_Literal("VARIANT_CONTENT_MAPPING"),
    Schema_Literal("VARIANT_CONTENT_AND_METADATA_MAPPING"),
  ]).annotate({ identifier: "SnowflakeDataLoadingOption" }),
);

export type SnowflakeDataLoadingOption = typeof SnowflakeDataLoadingOption.Type;

export const SnowflakeMetaDataColumnName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255).annotate({
        identifier: "SnowflakeMetaDataColumnName",
      }),
    ),
);

export type SnowflakeMetaDataColumnName =
  typeof SnowflakeMetaDataColumnName.Type;

export const SnowflakeContentColumnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "SnowflakeContentColumnName",
    }),
  ),
);

export type SnowflakeContentColumnName = typeof SnowflakeContentColumnName.Type;

export const SnowflakeRetryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(7200).annotate({
          expected: "a value less than or equal to 7200",
        }),
      ),
    ),
  }).annotate({ identifier: "SnowflakeRetryOptions" }),
);

export type SnowflakeRetryOptions = typeof SnowflakeRetryOptions.Type;

export const SnowflakeS3BackupMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FailedDataOnly"),
    Schema_Literal("AllData"),
  ]).annotate({ identifier: "SnowflakeS3BackupMode" }),
);

export type SnowflakeS3BackupMode = typeof SnowflakeS3BackupMode.Type;

export const SnowflakeBufferingHints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SizeInMBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(128).annotate({
          expected: "a value less than or equal to 128",
        }),
      ),
    ),
    IntervalInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
    ),
  }).annotate({ identifier: "SnowflakeBufferingHints" }),
);

export type SnowflakeBufferingHints = typeof SnowflakeBufferingHints.Type;

export const SchemaEvolutionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean,
    }).annotate({ identifier: "SchemaEvolutionConfiguration" }),
);

export type SchemaEvolutionConfiguration =
  typeof SchemaEvolutionConfiguration.Type;

export const TableCreationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
  }).annotate({ identifier: "TableCreationConfiguration" }),
);

export type TableCreationConfiguration = typeof TableCreationConfiguration.Type;

export const IcebergS3BackupMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FailedDataOnly"),
    Schema_Literal("AllData"),
  ]).annotate({ identifier: "IcebergS3BackupMode" }),
);

export type IcebergS3BackupMode = typeof IcebergS3BackupMode.Type;

export const RetryOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(7200).annotate({
          expected: "a value less than or equal to 7200",
        }),
      ),
    ),
  }).annotate({ identifier: "RetryOptions" }),
);

export type RetryOptions = typeof RetryOptions.Type;

export const DatabaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MySQL"),
    Schema_Literal("PostgreSQL"),
  ]).annotate({ identifier: "DatabaseType" }),
);

export type DatabaseType = typeof DatabaseType.Type;

export const DatabaseEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_21.annotate({ identifier: "DatabaseEndpoint" }),
  ),
);

export type DatabaseEndpoint = typeof DatabaseEndpoint.Type;

export const SSLMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Disabled"),
    Schema_Literal("Enabled"),
  ]).annotate({ identifier: "SSLMode" }),
);

export type SSLMode = typeof SSLMode.Type;

export const NonEmptyStringWithoutWhitespace = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_22.annotate({
        identifier: "NonEmptyStringWithoutWhitespace",
      }),
    ),
);

export type NonEmptyStringWithoutWhitespace =
  typeof NonEmptyStringWithoutWhitespace.Type;

export const DatabaseTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(129),
    schemaPattern_23.annotate({ identifier: "DatabaseTableName" }),
  ),
);

export type DatabaseTableName = typeof DatabaseTableName.Type;

export const DeliveryStreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("CREATING_FAILED"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETING_FAILED"),
    Schema_Literal("ACTIVE"),
  ]).annotate({ identifier: "DeliveryStreamStatus" }),
);

export type DeliveryStreamStatus = typeof DeliveryStreamStatus.Type;

export const Data = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024000).annotate({ identifier: "Data" }),
  ),
);

export type Data = typeof Data.Type;

export const NoEncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("NoEncryption").annotate({ identifier: "NoEncryptionConfig" }),
);

export type NoEncryptionConfig = typeof NoEncryptionConfig.Type;

export const LogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_24.annotate({ identifier: "LogGroupName" }),
  ),
);

export type LogGroupName = typeof LogGroupName.Type;

export const LogStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_25.annotate({ identifier: "LogStreamName" }),
  ),
);

export type LogStreamName = typeof LogStreamName.Type;

export const DataTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_10.annotate({ identifier: "DataTableName" }),
  ),
);

export type DataTableName = typeof DataTableName.Type;

export const DataTableColumns = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10240),
    schemaPattern_10.annotate({ identifier: "DataTableColumns" }),
  ),
);

export type DataTableColumns = typeof DataTableColumns.Type;

export const CopyOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10240),
    schemaPattern_10.annotate({ identifier: "CopyOptions" }),
  ),
);

export type CopyOptions = typeof CopyOptions.Type;

export const SecretARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_26.annotate({ identifier: "SecretARN" }),
  ),
);

export type SecretARN = typeof SecretARN.Type;

export const DefaultDocumentIdFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FIREHOSE_DEFAULT"),
    Schema_Literal("NO_DOCUMENT_ID"),
  ]).annotate({ identifier: "DefaultDocumentIdFormat" }),
);

export type DefaultDocumentIdFormat = typeof DefaultDocumentIdFormat.Type;

export const HttpEndpointUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000),
    schemaPattern_27.annotate({ identifier: "HttpEndpointUrl" }),
  ),
);

export type HttpEndpointUrl = typeof HttpEndpointUrl.Type;

export const HttpEndpointName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_21.annotate({ identifier: "HttpEndpointName" }),
  ),
);

export type HttpEndpointName = typeof HttpEndpointName.Type;

export const HttpEndpointAccessKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096),
    schemaPattern_10.annotate({ identifier: "HttpEndpointAccessKey" }),
  ),
);

export type HttpEndpointAccessKey = typeof HttpEndpointAccessKey.Type;

export const ContentEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("NONE"), Schema_Literal("GZIP")]).annotate({
    identifier: "ContentEncoding",
  }),
);

export type ContentEncoding = typeof ContentEncoding.Type;

export const Connectivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PUBLIC"), Schema_Literal("PRIVATE")]).annotate({
    identifier: "Connectivity",
  }),
);

export type Connectivity = typeof Connectivity.Type;

export const SnowflakeRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "SnowflakeRole" }),
  ),
);

export type SnowflakeRole = typeof SnowflakeRole.Type;

export const SnowflakePrivateLinkVpceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(47),
    Schema_isMaxCodePoints(255),
    schemaPattern_28.annotate({ identifier: "SnowflakePrivateLinkVpceId" }),
  ),
);

export type SnowflakePrivateLinkVpceId = typeof SnowflakePrivateLinkVpceId.Type;

export const StringWithLettersDigitsUnderscoresDots =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_29.annotate({
        identifier: "StringWithLettersDigitsUnderscoresDots",
      }),
    ),
  );

export type StringWithLettersDigitsUnderscoresDots =
  typeof StringWithLettersDigitsUnderscoresDots.Type;

export const GlueDataCatalogARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_30.annotate({ identifier: "GlueDataCatalogARN" }),
  ),
);

export type GlueDataCatalogARN = typeof GlueDataCatalogARN.Type;

export const WarehouseLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_31.annotate({ identifier: "WarehouseLocation" }),
  ),
);

export type WarehouseLocation = typeof WarehouseLocation.Type;

export const DatabaseName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_23.annotate({ identifier: "DatabaseName" }),
  ),
);

export type DatabaseName = typeof DatabaseName.Type;

export const DatabaseColumnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(194),
    schemaPattern_23.annotate({ identifier: "DatabaseColumnName" }),
  ),
);

export type DatabaseColumnName = typeof DatabaseColumnName.Type;

export const VpcEndpointServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(47),
    Schema_isMaxCodePoints(255),
    schemaPattern_28.annotate({ identifier: "VpcEndpointServiceName" }),
  ),
);

export type VpcEndpointServiceName = typeof VpcEndpointServiceName.Type;

export const DeliveryStreamFailureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VPC_ENDPOINT_SERVICE_NAME_NOT_FOUND"),
    Schema_Literal("VPC_INTERFACE_ENDPOINT_SERVICE_ACCESS_DENIED"),
    Schema_Literal("RETIRE_KMS_GRANT_FAILED"),
    Schema_Literal("CREATE_KMS_GRANT_FAILED"),
    Schema_Literal("KMS_ACCESS_DENIED"),
    Schema_Literal("DISABLED_KMS_KEY"),
    Schema_Literal("INVALID_KMS_KEY"),
    Schema_Literal("KMS_KEY_NOT_FOUND"),
    Schema_Literal("KMS_OPT_IN_REQUIRED"),
    Schema_Literal("CREATE_ENI_FAILED"),
    Schema_Literal("DELETE_ENI_FAILED"),
    Schema_Literal("SUBNET_NOT_FOUND"),
    Schema_Literal("SECURITY_GROUP_NOT_FOUND"),
    Schema_Literal("ENI_ACCESS_DENIED"),
    Schema_Literal("SUBNET_ACCESS_DENIED"),
    Schema_Literal("SECURITY_GROUP_ACCESS_DENIED"),
    Schema_Literal("UNKNOWN_ERROR"),
  ]).annotate({ identifier: "DeliveryStreamFailureType" }),
);

export type DeliveryStreamFailureType = typeof DeliveryStreamFailureType.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_21.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const DeliveryStreamEncryptionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ENABLED"),
      Schema_Literal("ENABLING"),
      Schema_Literal("ENABLING_FAILED"),
      Schema_Literal("DISABLED"),
      Schema_Literal("DISABLING"),
      Schema_Literal("DISABLING_FAILED"),
    ]).annotate({ identifier: "DeliveryStreamEncryptionStatus" }),
);

export type DeliveryStreamEncryptionStatus =
  typeof DeliveryStreamEncryptionStatus.Type;

export const DirectPutSourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ThroughputHintInMBs: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "DirectPutSourceDescription" }),
);

export type DirectPutSourceDescription = typeof DirectPutSourceDescription.Type;

export const AWSKMSKeyARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_32.annotate({ identifier: "AWSKMSKeyARN" }),
  ),
);

export type AWSKMSKeyARN = typeof AWSKMSKeyARN.Type;

export const ProcessorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RecordDeAggregation"),
    Schema_Literal("Decompression"),
    Schema_Literal("CloudWatchLogProcessing"),
    Schema_Literal("Lambda"),
    Schema_Literal("MetadataExtraction"),
    Schema_Literal("AppendDelimiterToRecord"),
  ]).annotate({ identifier: "ProcessorType" }),
);

export type ProcessorType = typeof ProcessorType.Type;

export const HttpEndpointAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_21.annotate({ identifier: "HttpEndpointAttributeName" }),
  ),
);

export type HttpEndpointAttributeName = typeof HttpEndpointAttributeName.Type;

export const HttpEndpointAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "HttpEndpointAttributeValue" }),
  ),
);

export type HttpEndpointAttributeValue = typeof HttpEndpointAttributeValue.Type;

export const ProcessorParameterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LambdaArn"),
    Schema_Literal("NumberOfRetries"),
    Schema_Literal("MetadataExtractionQuery"),
    Schema_Literal("JsonParsingEngine"),
    Schema_Literal("RoleArn"),
    Schema_Literal("BufferSizeInMBs"),
    Schema_Literal("BufferIntervalInSeconds"),
    Schema_Literal("SubRecordType"),
    Schema_Literal("Delimiter"),
    Schema_Literal("CompressionFormat"),
    Schema_Literal("DataMessageExtraction"),
  ]).annotate({ identifier: "ProcessorParameterName" }),
);

export type ProcessorParameterName = typeof ProcessorParameterName.Type;

export const ProcessorParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(5120),
    schemaPattern_21.annotate({ identifier: "ProcessorParameterValue" }),
  ),
);

export type ProcessorParameterValue = typeof ProcessorParameterValue.Type;

export const SnapshotRequestedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("USER"), Schema_Literal("FIREHOSE")]).annotate({
    identifier: "SnapshotRequestedBy",
  }),
);

export type SnapshotRequestedBy = typeof SnapshotRequestedBy.Type;

export const SnapshotStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETE"),
    Schema_Literal("SUSPENDED"),
  ]).annotate({ identifier: "SnapshotStatus" }),
);

export type SnapshotStatus = typeof SnapshotStatus.Type;

export const ParquetCompression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UNCOMPRESSED"),
    Schema_Literal("GZIP"),
    Schema_Literal("SNAPPY"),
  ]).annotate({ identifier: "ParquetCompression" }),
);

export type ParquetCompression = typeof ParquetCompression.Type;

export const ParquetWriterVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("V1"), Schema_Literal("V2")]).annotate({
    identifier: "ParquetWriterVersion",
  }),
);

export type ParquetWriterVersion = typeof ParquetWriterVersion.Type;

export const OrcCompression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("ZLIB"),
    Schema_Literal("SNAPPY"),
  ]).annotate({ identifier: "OrcCompression" }),
);

export type OrcCompression = typeof OrcCompression.Type;

export const OrcFormatVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("V0_11"), Schema_Literal("V0_12")]).annotate({
    identifier: "OrcFormatVersion",
  }),
);

export type OrcFormatVersion = typeof OrcFormatVersion.Type;

export const DeleteDeliveryStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamName: DeliveryStreamName,
    AllowForceDelete: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeleteDeliveryStreamInput = typeof DeleteDeliveryStreamInput.Type;

export const ListDeliveryStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamNames: Schema_Array(DeliveryStreamName),
    HasMoreDeliveryStreams: Schema_Boolean,
  }),
);

export type ListDeliveryStreamsOutput = typeof ListDeliveryStreamsOutput.Type;

export const StopDeliveryStreamEncryptionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeliveryStreamName: DeliveryStreamName,
    }),
  );

export type StopDeliveryStreamEncryptionInput =
  typeof StopDeliveryStreamEncryptionInput.Type;

export const ListDeliveryStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    DeliveryStreamType: Schema_optionalKey(DeliveryStreamType),
    ExclusiveStartDeliveryStreamName: Schema_optionalKey(DeliveryStreamName),
  }),
);

export type ListDeliveryStreamsInput = typeof ListDeliveryStreamsInput.Type;

export const CreateDeliveryStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamARN: Schema_optionalKey(DeliveryStreamARN),
  }),
);

export type CreateDeliveryStreamOutput = typeof CreateDeliveryStreamOutput.Type;

export const DescribeDeliveryStreamInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeliveryStreamName: DeliveryStreamName,
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
      ExclusiveStartDestinationId: Schema_optionalKey(DestinationId),
    }),
);

export type DescribeDeliveryStreamInput =
  typeof DescribeDeliveryStreamInput.Type;

export const ListTagsForDeliveryStreamInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeliveryStreamName: DeliveryStreamName,
      ExclusiveStartTagKey: Schema_optionalKey(TagKey),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
);

export type ListTagsForDeliveryStreamInput =
  typeof ListTagsForDeliveryStreamInput.Type;

export const UntagDeliveryStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamName: DeliveryStreamName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagDeliveryStreamInput = typeof UntagDeliveryStreamInput.Type;

export const PutRecordOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordId: PutResponseRecordId,
    Encrypted: Schema_optionalKey(Schema_Boolean),
  }),
);

export type PutRecordOutput = typeof PutRecordOutput.Type;

export const PutRecordBatchResponseEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RecordId: Schema_optionalKey(PutResponseRecordId),
      ErrorCode: Schema_optionalKey(Schema_String),
      ErrorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PutRecordBatchResponseEntry" }),
);

export type PutRecordBatchResponseEntry =
  typeof PutRecordBatchResponseEntry.Type;

export const KinesisStreamSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KinesisStreamARN: KinesisStreamARN,
      RoleARN: RoleARN,
    }).annotate({ identifier: "KinesisStreamSourceConfiguration" }),
  );

export type KinesisStreamSourceConfiguration =
  typeof KinesisStreamSourceConfiguration.Type;

export const KinesisStreamSourceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KinesisStreamARN: Schema_optionalKey(KinesisStreamARN),
      RoleARN: Schema_optionalKey(RoleARN),
      DeliveryStartTimestamp: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "KinesisStreamSourceDescription" }),
);

export type KinesisStreamSourceDescription =
  typeof KinesisStreamSourceDescription.Type;

export const DeliveryStreamEncryptionConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyARN: Schema_optionalKey(AWSKMSKeyARNForSSE),
      KeyType: KeyType,
    }).annotate({ identifier: "DeliveryStreamEncryptionConfigurationInput" }),
  );

export type DeliveryStreamEncryptionConfigurationInput =
  typeof DeliveryStreamEncryptionConfigurationInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DynamicPartitioningConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RetryOptions: Schema_optionalKey(RetryOptions),
      Enabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DynamicPartitioningConfiguration" }),
  );

export type DynamicPartitioningConfiguration =
  typeof DynamicPartitioningConfiguration.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_Array(NonEmptyStringWithoutWhitespace).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(16),
    ),
    RoleARN: RoleARN,
    SecurityGroupIds: Schema_Array(NonEmptyStringWithoutWhitespace).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = typeof VpcConfiguration.Type;

export const SchemaConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleARN: Schema_optionalKey(NonEmptyStringWithoutWhitespace),
    CatalogId: Schema_optionalKey(NonEmptyStringWithoutWhitespace),
    DatabaseName: Schema_optionalKey(NonEmptyStringWithoutWhitespace),
    TableName: Schema_optionalKey(NonEmptyStringWithoutWhitespace),
    Region: Schema_optionalKey(NonEmptyStringWithoutWhitespace),
    VersionId: Schema_optionalKey(NonEmptyStringWithoutWhitespace),
  }).annotate({ identifier: "SchemaConfiguration" }),
);

export type SchemaConfiguration = typeof SchemaConfiguration.Type;

export const PartitionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceName: NonEmptyStringWithoutWhitespace,
  }).annotate({ identifier: "PartitionField" }),
);

export type PartitionField = typeof PartitionField.Type;

export const VpcConfigurationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubnetIds: Schema_Array(NonEmptyStringWithoutWhitespace).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(16),
      ),
      RoleARN: RoleARN,
      SecurityGroupIds: Schema_Array(NonEmptyStringWithoutWhitespace).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      VpcId: NonEmptyStringWithoutWhitespace,
    }).annotate({ identifier: "VpcConfigurationDescription" }),
);

export type VpcConfigurationDescription =
  typeof VpcConfigurationDescription.Type;

export const DatabaseTableList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Include: Schema_optionalKey(Schema_Array(DatabaseTableName)),
    Exclude: Schema_optionalKey(Schema_Array(DatabaseTableName)),
  }).annotate({ identifier: "DatabaseTableList" }),
);

export type DatabaseTableList = typeof DatabaseTableList.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Data,
  }).annotate({ identifier: "Record" }),
);

export type Record1 = typeof Record1.Type;

export const CloudWatchLoggingOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(Schema_Boolean),
    LogGroupName: Schema_optionalKey(LogGroupName),
    LogStreamName: Schema_optionalKey(LogStreamName),
  }).annotate({ identifier: "CloudWatchLoggingOptions" }),
);

export type CloudWatchLoggingOptions = typeof CloudWatchLoggingOptions.Type;

export const CopyCommand = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataTableName: DataTableName,
    DataTableColumns: Schema_optionalKey(DataTableColumns),
    CopyOptions: Schema_optionalKey(CopyOptions),
  }).annotate({ identifier: "CopyCommand" }),
);

export type CopyCommand = typeof CopyCommand.Type;

export const SecretsManagerConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecretARN: Schema_optionalKey(SecretARN),
      RoleARN: Schema_optionalKey(RoleARN),
      Enabled: Schema_Boolean,
    }).annotate({ identifier: "SecretsManagerConfiguration" }),
);

export type SecretsManagerConfiguration =
  typeof SecretsManagerConfiguration.Type;

export const DocumentIdOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultDocumentIdFormat: DefaultDocumentIdFormat,
  }).annotate({ identifier: "DocumentIdOptions" }),
);

export type DocumentIdOptions = typeof DocumentIdOptions.Type;

export const HttpEndpointDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: Schema_optionalKey(HttpEndpointUrl),
    Name: Schema_optionalKey(HttpEndpointName),
  }).annotate({ identifier: "HttpEndpointDescription" }),
);

export type HttpEndpointDescription = typeof HttpEndpointDescription.Type;

export const HttpEndpointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Url: HttpEndpointUrl,
    Name: Schema_optionalKey(HttpEndpointName),
    AccessKey: Schema_optionalKey(HttpEndpointAccessKey),
  }).annotate({ identifier: "HttpEndpointConfiguration" }),
);

export type HttpEndpointConfiguration = typeof HttpEndpointConfiguration.Type;

export const AuthenticationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoleARN: RoleARN,
      Connectivity: Connectivity,
    }).annotate({ identifier: "AuthenticationConfiguration" }),
);

export type AuthenticationConfiguration =
  typeof AuthenticationConfiguration.Type;

export const SnowflakeRoleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(Schema_Boolean),
    SnowflakeRole: Schema_optionalKey(SnowflakeRole),
  }).annotate({ identifier: "SnowflakeRoleConfiguration" }),
);

export type SnowflakeRoleConfiguration = typeof SnowflakeRoleConfiguration.Type;

export const SnowflakeVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PrivateLinkVpceId: SnowflakePrivateLinkVpceId,
  }).annotate({ identifier: "SnowflakeVpcConfiguration" }),
);

export type SnowflakeVpcConfiguration = typeof SnowflakeVpcConfiguration.Type;

export const CatalogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogARN: Schema_optionalKey(GlueDataCatalogARN),
    WarehouseLocation: Schema_optionalKey(WarehouseLocation),
  }).annotate({ identifier: "CatalogConfiguration" }),
);

export type CatalogConfiguration = typeof CatalogConfiguration.Type;

export const DatabaseList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Include: Schema_optionalKey(Schema_Array(DatabaseName)),
    Exclude: Schema_optionalKey(Schema_Array(DatabaseName)),
  }).annotate({ identifier: "DatabaseList" }),
);

export type DatabaseList = typeof DatabaseList.Type;

export const DatabaseColumnList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Include: Schema_optionalKey(Schema_Array(DatabaseColumnName)),
    Exclude: Schema_optionalKey(Schema_Array(DatabaseColumnName)),
  }).annotate({ identifier: "DatabaseColumnList" }),
);

export type DatabaseColumnList = typeof DatabaseColumnList.Type;

export const DatabaseSourceVPCConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VpcEndpointServiceName: VpcEndpointServiceName,
    }).annotate({ identifier: "DatabaseSourceVPCConfiguration" }),
);

export type DatabaseSourceVPCConfiguration =
  typeof DatabaseSourceVPCConfiguration.Type;

export const FailureDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: DeliveryStreamFailureType,
    Details: NonEmptyString,
  }).annotate({ identifier: "FailureDescription" }),
);

export type FailureDescription = typeof FailureDescription.Type;

export const HiveJsonSerDe = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimestampFormats: Schema_optionalKey(Schema_Array(NonEmptyString)),
  }).annotate({ identifier: "HiveJsonSerDe" }),
);

export type HiveJsonSerDe = typeof HiveJsonSerDe.Type;

export const ColumnToJsonKeyMappings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, NonEmptyString).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_22,
      ),
    ).annotate({
      identifier: "ColumnToJsonKeyMappings",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ColumnToJsonKeyMappings = typeof ColumnToJsonKeyMappings.Type;

export const KMSEncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AWSKMSKeyARN: AWSKMSKeyARN,
  }).annotate({ identifier: "KMSEncryptionConfig" }),
);

export type KMSEncryptionConfig = typeof KMSEncryptionConfig.Type;

export const HttpEndpointCommonAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AttributeName: HttpEndpointAttributeName,
      AttributeValue: HttpEndpointAttributeValue,
    }).annotate({ identifier: "HttpEndpointCommonAttribute" }),
);

export type HttpEndpointCommonAttribute =
  typeof HttpEndpointCommonAttribute.Type;

export const ProcessorParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParameterName: ProcessorParameterName,
    ParameterValue: ProcessorParameterValue,
  }).annotate({ identifier: "ProcessorParameter" }),
);

export type ProcessorParameter = typeof ProcessorParameter.Type;

export const ParquetSerDe = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlockSizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(67108864).annotate({
          expected: "a value greater than or equal to 67108864",
        }),
      ),
    ),
    PageSizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(65536).annotate({
          expected: "a value greater than or equal to 65536",
        }),
      ),
    ),
    Compression: Schema_optionalKey(ParquetCompression),
    EnableDictionaryCompression: Schema_optionalKey(Schema_Boolean),
    MaxPaddingBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    WriterVersion: Schema_optionalKey(ParquetWriterVersion),
  }).annotate({ identifier: "ParquetSerDe" }),
);

export type ParquetSerDe = typeof ParquetSerDe.Type;

export const OrcSerDe = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StripeSizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(8388608).annotate({
          expected: "a value greater than or equal to 8388608",
        }),
      ),
    ),
    BlockSizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(67108864).annotate({
          expected: "a value greater than or equal to 67108864",
        }),
      ),
    ),
    RowIndexStride: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1000).annotate({
          expected: "a value greater than or equal to 1000",
        }),
      ),
    ),
    EnablePadding: Schema_optionalKey(Schema_Boolean),
    PaddingTolerance: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    Compression: Schema_optionalKey(OrcCompression),
    BloomFilterColumns: Schema_optionalKey(
      Schema_Array(NonEmptyStringWithoutWhitespace),
    ),
    BloomFilterFalsePositiveProbability: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    DictionaryKeyThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    FormatVersion: Schema_optionalKey(OrcFormatVersion),
  }).annotate({ identifier: "OrcSerDe" }),
);

export type OrcSerDe = typeof OrcSerDe.Type;

export const PutRecordBatchOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedPutCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Encrypted: Schema_optionalKey(Schema_Boolean),
    RequestResponses: Schema_Array(PutRecordBatchResponseEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(500),
    ),
  }),
);

export type PutRecordBatchOutput = typeof PutRecordBatchOutput.Type;

export const StartDeliveryStreamEncryptionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeliveryStreamName: DeliveryStreamName,
      DeliveryStreamEncryptionConfigurationInput: Schema_optionalKey(
        DeliveryStreamEncryptionConfigurationInput,
      ),
    }),
  );

export type StartDeliveryStreamEncryptionInput =
  typeof StartDeliveryStreamEncryptionInput.Type;

export const ListTagsForDeliveryStreamOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_Array(Tag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      HasMoreTags: Schema_Boolean,
    }),
);

export type ListTagsForDeliveryStreamOutput =
  typeof ListTagsForDeliveryStreamOutput.Type;

export const TagDeliveryStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamName: DeliveryStreamName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagDeliveryStreamInput = typeof TagDeliveryStreamInput.Type;

export const PartitionSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identity: Schema_optionalKey(Schema_Array(PartitionField)),
  }).annotate({ identifier: "PartitionSpec" }),
);

export type PartitionSpec = typeof PartitionSpec.Type;

export const PutRecordInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamName: DeliveryStreamName,
    Record: Record1,
  }),
);

export type PutRecordInput = typeof PutRecordInput.Type;

export const PutRecordBatchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamName: DeliveryStreamName,
    Records: Schema_Array(Record1).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(500),
    ),
  }),
);

export type PutRecordBatchInput = typeof PutRecordBatchInput.Type;

export const DatabaseSourceAuthenticationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecretsManagerConfiguration: SecretsManagerConfiguration,
    }).annotate({ identifier: "DatabaseSourceAuthenticationConfiguration" }),
  );

export type DatabaseSourceAuthenticationConfiguration =
  typeof DatabaseSourceAuthenticationConfiguration.Type;

export const MSKSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MSKClusterARN: MSKClusterARN,
    TopicName: TopicName,
    AuthenticationConfiguration: AuthenticationConfiguration,
    ReadFromTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MSKSourceConfiguration" }),
);

export type MSKSourceConfiguration = typeof MSKSourceConfiguration.Type;

export const MSKSourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MSKClusterARN: Schema_optionalKey(MSKClusterARN),
    TopicName: Schema_optionalKey(TopicName),
    AuthenticationConfiguration: Schema_optionalKey(
      AuthenticationConfiguration,
    ),
    DeliveryStartTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReadFromTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MSKSourceDescription" }),
);

export type MSKSourceDescription = typeof MSKSourceDescription.Type;

export const DeliveryStreamEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyARN: Schema_optionalKey(AWSKMSKeyARNForSSE),
      KeyType: Schema_optionalKey(KeyType),
      Status: Schema_optionalKey(DeliveryStreamEncryptionStatus),
      FailureDescription: Schema_optionalKey(FailureDescription),
    }).annotate({ identifier: "DeliveryStreamEncryptionConfiguration" }),
  );

export type DeliveryStreamEncryptionConfiguration =
  typeof DeliveryStreamEncryptionConfiguration.Type;

export const DatabaseSnapshotInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: NonEmptyStringWithoutWhitespace,
    Table: DatabaseTableName,
    RequestTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RequestedBy: SnapshotRequestedBy,
    Status: SnapshotStatus,
    FailureDescription: Schema_optionalKey(FailureDescription),
  }).annotate({ identifier: "DatabaseSnapshotInfo" }),
);

export type DatabaseSnapshotInfo = typeof DatabaseSnapshotInfo.Type;

export const OpenXJsonSerDe = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConvertDotsInJsonKeysToUnderscores: Schema_optionalKey(Schema_Boolean),
    CaseInsensitive: Schema_optionalKey(Schema_Boolean),
    ColumnToJsonKeyMappings: Schema_optionalKey(ColumnToJsonKeyMappings),
  }).annotate({ identifier: "OpenXJsonSerDe" }),
);

export type OpenXJsonSerDe = typeof OpenXJsonSerDe.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NoEncryptionConfig: Schema_optionalKey(NoEncryptionConfig),
    KMSEncryptionConfig: Schema_optionalKey(KMSEncryptionConfig),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const HttpEndpointRequestConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ContentEncoding: Schema_optionalKey(ContentEncoding),
      CommonAttributes: Schema_optionalKey(
        Schema_Array(HttpEndpointCommonAttribute).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    }).annotate({ identifier: "HttpEndpointRequestConfiguration" }),
  );

export type HttpEndpointRequestConfiguration =
  typeof HttpEndpointRequestConfiguration.Type;

export const Processor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: ProcessorType,
    Parameters: Schema_optionalKey(Schema_Array(ProcessorParameter)),
  }).annotate({ identifier: "Processor" }),
);

export type Processor = typeof Processor.Type;

export const Serializer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParquetSerDe: Schema_optionalKey(ParquetSerDe),
    OrcSerDe: Schema_optionalKey(OrcSerDe),
  }).annotate({ identifier: "Serializer" }),
);

export type Serializer = typeof Serializer.Type;

export const DestinationTableConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DestinationTableName: StringWithLettersDigitsUnderscoresDots,
      DestinationDatabaseName: StringWithLettersDigitsUnderscoresDots,
      UniqueKeys: Schema_optionalKey(
        Schema_Array(NonEmptyStringWithoutWhitespace),
      ),
      PartitionSpec: Schema_optionalKey(PartitionSpec),
      S3ErrorOutputPrefix: Schema_optionalKey(ErrorOutputPrefix),
    }).annotate({ identifier: "DestinationTableConfiguration" }),
);

export type DestinationTableConfiguration =
  typeof DestinationTableConfiguration.Type;

export const DatabaseSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Type: DatabaseType,
      Endpoint: DatabaseEndpoint,
      Port: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      SSLMode: Schema_optionalKey(SSLMode),
      Databases: DatabaseList,
      Tables: DatabaseTableList,
      Columns: Schema_optionalKey(DatabaseColumnList),
      SurrogateKeys: Schema_optionalKey(
        Schema_Array(NonEmptyStringWithoutWhitespace),
      ),
      SnapshotWatermarkTable: DatabaseTableName,
      DatabaseSourceAuthenticationConfiguration:
        DatabaseSourceAuthenticationConfiguration,
      DatabaseSourceVPCConfiguration: DatabaseSourceVPCConfiguration,
    }).annotate({ identifier: "DatabaseSourceConfiguration" }),
);

export type DatabaseSourceConfiguration =
  typeof DatabaseSourceConfiguration.Type;

export const DatabaseSourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(DatabaseType),
    Endpoint: Schema_optionalKey(DatabaseEndpoint),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    SSLMode: Schema_optionalKey(SSLMode),
    Databases: Schema_optionalKey(DatabaseList),
    Tables: Schema_optionalKey(DatabaseTableList),
    Columns: Schema_optionalKey(DatabaseColumnList),
    SurrogateKeys: Schema_optionalKey(Schema_Array(DatabaseColumnName)),
    SnapshotWatermarkTable: Schema_optionalKey(DatabaseTableName),
    SnapshotInfo: Schema_optionalKey(Schema_Array(DatabaseSnapshotInfo)),
    DatabaseSourceAuthenticationConfiguration: Schema_optionalKey(
      DatabaseSourceAuthenticationConfiguration,
    ),
    DatabaseSourceVPCConfiguration: Schema_optionalKey(
      DatabaseSourceVPCConfiguration,
    ),
  }).annotate({ identifier: "DatabaseSourceDescription" }),
);

export type DatabaseSourceDescription = typeof DatabaseSourceDescription.Type;

export const Deserializer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OpenXJsonSerDe: Schema_optionalKey(OpenXJsonSerDe),
    HiveJsonSerDe: Schema_optionalKey(HiveJsonSerDe),
  }).annotate({ identifier: "Deserializer" }),
);

export type Deserializer = typeof Deserializer.Type;

export const S3DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleARN: RoleARN,
    BucketARN: BucketARN,
    Prefix: Schema_optionalKey(Prefix),
    ErrorOutputPrefix: Schema_optionalKey(ErrorOutputPrefix),
    BufferingHints: Schema_optionalKey(BufferingHints),
    CompressionFormat: Schema_optionalKey(CompressionFormat),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = typeof S3DestinationConfiguration.Type;

export const S3DestinationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleARN: Schema_optionalKey(RoleARN),
    BucketARN: Schema_optionalKey(BucketARN),
    Prefix: Schema_optionalKey(Prefix),
    ErrorOutputPrefix: Schema_optionalKey(ErrorOutputPrefix),
    BufferingHints: Schema_optionalKey(BufferingHints),
    CompressionFormat: Schema_optionalKey(CompressionFormat),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
  }).annotate({ identifier: "S3DestinationUpdate" }),
);

export type S3DestinationUpdate = typeof S3DestinationUpdate.Type;

export const S3DestinationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleARN: RoleARN,
    BucketARN: BucketARN,
    Prefix: Schema_optionalKey(Prefix),
    ErrorOutputPrefix: Schema_optionalKey(ErrorOutputPrefix),
    BufferingHints: BufferingHints,
    CompressionFormat: CompressionFormat,
    EncryptionConfiguration: EncryptionConfiguration,
    CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
  }).annotate({ identifier: "S3DestinationDescription" }),
);

export type S3DestinationDescription = typeof S3DestinationDescription.Type;

export const ProcessingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(Schema_Boolean),
    Processors: Schema_optionalKey(Schema_Array(Processor)),
  }).annotate({ identifier: "ProcessingConfiguration" }),
);

export type ProcessingConfiguration = typeof ProcessingConfiguration.Type;

export const OutputFormatConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Serializer: Schema_optionalKey(Serializer),
  }).annotate({ identifier: "OutputFormatConfiguration" }),
);

export type OutputFormatConfiguration = typeof OutputFormatConfiguration.Type;

export const SourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DirectPutSourceDescription: Schema_optionalKey(DirectPutSourceDescription),
    KinesisStreamSourceDescription: Schema_optionalKey(
      KinesisStreamSourceDescription,
    ),
    MSKSourceDescription: Schema_optionalKey(MSKSourceDescription),
    DatabaseSourceDescription: Schema_optionalKey(DatabaseSourceDescription),
  }).annotate({ identifier: "SourceDescription" }),
);

export type SourceDescription = typeof SourceDescription.Type;

export const InputFormatConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Deserializer: Schema_optionalKey(Deserializer),
  }).annotate({ identifier: "InputFormatConfiguration" }),
);

export type InputFormatConfiguration = typeof InputFormatConfiguration.Type;

export const RedshiftDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: RoleARN,
      ClusterJDBCURL: ClusterJDBCURL,
      CopyCommand: CopyCommand,
      Username: Schema_optionalKey(Username),
      Password: Schema_optionalKey(Password),
      RetryOptions: Schema_optionalKey(RedshiftRetryOptions),
      S3Configuration: S3DestinationConfiguration,
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      S3BackupMode: Schema_optionalKey(RedshiftS3BackupMode),
      S3BackupConfiguration: Schema_optionalKey(S3DestinationConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      SecretsManagerConfiguration: Schema_optionalKey(
        SecretsManagerConfiguration,
      ),
    }).annotate({ identifier: "RedshiftDestinationConfiguration" }),
  );

export type RedshiftDestinationConfiguration =
  typeof RedshiftDestinationConfiguration.Type;

export const ElasticsearchDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: RoleARN,
      DomainARN: Schema_optionalKey(ElasticsearchDomainARN),
      ClusterEndpoint: Schema_optionalKey(ElasticsearchClusterEndpoint),
      IndexName: ElasticsearchIndexName,
      TypeName: Schema_optionalKey(ElasticsearchTypeName),
      IndexRotationPeriod: Schema_optionalKey(ElasticsearchIndexRotationPeriod),
      BufferingHints: Schema_optionalKey(ElasticsearchBufferingHints),
      RetryOptions: Schema_optionalKey(ElasticsearchRetryOptions),
      S3BackupMode: Schema_optionalKey(ElasticsearchS3BackupMode),
      S3Configuration: S3DestinationConfiguration,
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      VpcConfiguration: Schema_optionalKey(VpcConfiguration),
      DocumentIdOptions: Schema_optionalKey(DocumentIdOptions),
    }).annotate({ identifier: "ElasticsearchDestinationConfiguration" }),
  );

export type ElasticsearchDestinationConfiguration =
  typeof ElasticsearchDestinationConfiguration.Type;

export const AmazonopensearchserviceDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: RoleARN,
      DomainARN: Schema_optionalKey(AmazonopensearchserviceDomainARN),
      ClusterEndpoint: Schema_optionalKey(
        AmazonopensearchserviceClusterEndpoint,
      ),
      IndexName: AmazonopensearchserviceIndexName,
      TypeName: Schema_optionalKey(AmazonopensearchserviceTypeName),
      IndexRotationPeriod: Schema_optionalKey(
        AmazonopensearchserviceIndexRotationPeriod,
      ),
      BufferingHints: Schema_optionalKey(AmazonopensearchserviceBufferingHints),
      RetryOptions: Schema_optionalKey(AmazonopensearchserviceRetryOptions),
      S3BackupMode: Schema_optionalKey(AmazonopensearchserviceS3BackupMode),
      S3Configuration: S3DestinationConfiguration,
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      VpcConfiguration: Schema_optionalKey(VpcConfiguration),
      DocumentIdOptions: Schema_optionalKey(DocumentIdOptions),
    }).annotate({
      identifier: "AmazonopensearchserviceDestinationConfiguration",
    }),
  );

export type AmazonopensearchserviceDestinationConfiguration =
  typeof AmazonopensearchserviceDestinationConfiguration.Type;

export const SplunkDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HECEndpoint: HECEndpoint,
      HECEndpointType: HECEndpointType,
      HECToken: Schema_optionalKey(HECToken),
      HECAcknowledgmentTimeoutInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(180).annotate({
            expected: "a value greater than or equal to 180",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      RetryOptions: Schema_optionalKey(SplunkRetryOptions),
      S3BackupMode: Schema_optionalKey(SplunkS3BackupMode),
      S3Configuration: S3DestinationConfiguration,
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      BufferingHints: Schema_optionalKey(SplunkBufferingHints),
      SecretsManagerConfiguration: Schema_optionalKey(
        SecretsManagerConfiguration,
      ),
    }).annotate({ identifier: "SplunkDestinationConfiguration" }),
);

export type SplunkDestinationConfiguration =
  typeof SplunkDestinationConfiguration.Type;

export const HttpEndpointDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointConfiguration: HttpEndpointConfiguration,
      BufferingHints: Schema_optionalKey(HttpEndpointBufferingHints),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      RequestConfiguration: Schema_optionalKey(
        HttpEndpointRequestConfiguration,
      ),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      RoleARN: Schema_optionalKey(RoleARN),
      RetryOptions: Schema_optionalKey(HttpEndpointRetryOptions),
      S3BackupMode: Schema_optionalKey(HttpEndpointS3BackupMode),
      S3Configuration: S3DestinationConfiguration,
      SecretsManagerConfiguration: Schema_optionalKey(
        SecretsManagerConfiguration,
      ),
    }).annotate({ identifier: "HttpEndpointDestinationConfiguration" }),
  );

export type HttpEndpointDestinationConfiguration =
  typeof HttpEndpointDestinationConfiguration.Type;

export const AmazonOpenSearchServerlessDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: RoleARN,
      CollectionEndpoint: Schema_optionalKey(
        AmazonOpenSearchServerlessCollectionEndpoint,
      ),
      IndexName: AmazonOpenSearchServerlessIndexName,
      BufferingHints: Schema_optionalKey(
        AmazonOpenSearchServerlessBufferingHints,
      ),
      RetryOptions: Schema_optionalKey(AmazonOpenSearchServerlessRetryOptions),
      S3BackupMode: Schema_optionalKey(AmazonOpenSearchServerlessS3BackupMode),
      S3Configuration: S3DestinationConfiguration,
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      VpcConfiguration: Schema_optionalKey(VpcConfiguration),
    }).annotate({
      identifier: "AmazonOpenSearchServerlessDestinationConfiguration",
    }),
  );

export type AmazonOpenSearchServerlessDestinationConfiguration =
  typeof AmazonOpenSearchServerlessDestinationConfiguration.Type;

export const SnowflakeDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountUrl: SnowflakeAccountUrl,
      PrivateKey: Schema_optionalKey(SnowflakePrivateKey),
      KeyPassphrase: Schema_optionalKey(SnowflakeKeyPassphrase),
      User: Schema_optionalKey(SnowflakeUser),
      Database: SnowflakeDatabase,
      Schema: SnowflakeSchema,
      Table: SnowflakeTable,
      SnowflakeRoleConfiguration: Schema_optionalKey(
        SnowflakeRoleConfiguration,
      ),
      DataLoadingOption: Schema_optionalKey(SnowflakeDataLoadingOption),
      MetaDataColumnName: Schema_optionalKey(SnowflakeMetaDataColumnName),
      ContentColumnName: Schema_optionalKey(SnowflakeContentColumnName),
      SnowflakeVpcConfiguration: Schema_optionalKey(SnowflakeVpcConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      RoleARN: RoleARN,
      RetryOptions: Schema_optionalKey(SnowflakeRetryOptions),
      S3BackupMode: Schema_optionalKey(SnowflakeS3BackupMode),
      S3Configuration: S3DestinationConfiguration,
      SecretsManagerConfiguration: Schema_optionalKey(
        SecretsManagerConfiguration,
      ),
      BufferingHints: Schema_optionalKey(SnowflakeBufferingHints),
    }).annotate({ identifier: "SnowflakeDestinationConfiguration" }),
  );

export type SnowflakeDestinationConfiguration =
  typeof SnowflakeDestinationConfiguration.Type;

export const IcebergDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DestinationTableConfigurationList: Schema_optionalKey(
        Schema_Array(DestinationTableConfiguration),
      ),
      SchemaEvolutionConfiguration: Schema_optionalKey(
        SchemaEvolutionConfiguration,
      ),
      TableCreationConfiguration: Schema_optionalKey(
        TableCreationConfiguration,
      ),
      BufferingHints: Schema_optionalKey(BufferingHints),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      S3BackupMode: Schema_optionalKey(IcebergS3BackupMode),
      RetryOptions: Schema_optionalKey(RetryOptions),
      RoleARN: RoleARN,
      AppendOnly: Schema_optionalKey(Schema_Boolean),
      CatalogConfiguration: CatalogConfiguration,
      S3Configuration: S3DestinationConfiguration,
    }).annotate({ identifier: "IcebergDestinationConfiguration" }),
);

export type IcebergDestinationConfiguration =
  typeof IcebergDestinationConfiguration.Type;

export const RedshiftDestinationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleARN: Schema_optionalKey(RoleARN),
    ClusterJDBCURL: Schema_optionalKey(ClusterJDBCURL),
    CopyCommand: Schema_optionalKey(CopyCommand),
    Username: Schema_optionalKey(Username),
    Password: Schema_optionalKey(Password),
    RetryOptions: Schema_optionalKey(RedshiftRetryOptions),
    S3Update: Schema_optionalKey(S3DestinationUpdate),
    ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
    S3BackupMode: Schema_optionalKey(RedshiftS3BackupMode),
    S3BackupUpdate: Schema_optionalKey(S3DestinationUpdate),
    CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
    SecretsManagerConfiguration: Schema_optionalKey(
      SecretsManagerConfiguration,
    ),
  }).annotate({ identifier: "RedshiftDestinationUpdate" }),
);

export type RedshiftDestinationUpdate = typeof RedshiftDestinationUpdate.Type;

export const ElasticsearchDestinationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoleARN: Schema_optionalKey(RoleARN),
      DomainARN: Schema_optionalKey(ElasticsearchDomainARN),
      ClusterEndpoint: Schema_optionalKey(ElasticsearchClusterEndpoint),
      IndexName: Schema_optionalKey(ElasticsearchIndexName),
      TypeName: Schema_optionalKey(ElasticsearchTypeName),
      IndexRotationPeriod: Schema_optionalKey(ElasticsearchIndexRotationPeriod),
      BufferingHints: Schema_optionalKey(ElasticsearchBufferingHints),
      RetryOptions: Schema_optionalKey(ElasticsearchRetryOptions),
      S3Update: Schema_optionalKey(S3DestinationUpdate),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      DocumentIdOptions: Schema_optionalKey(DocumentIdOptions),
    }).annotate({ identifier: "ElasticsearchDestinationUpdate" }),
);

export type ElasticsearchDestinationUpdate =
  typeof ElasticsearchDestinationUpdate.Type;

export const AmazonopensearchserviceDestinationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: Schema_optionalKey(RoleARN),
      DomainARN: Schema_optionalKey(AmazonopensearchserviceDomainARN),
      ClusterEndpoint: Schema_optionalKey(
        AmazonopensearchserviceClusterEndpoint,
      ),
      IndexName: Schema_optionalKey(AmazonopensearchserviceIndexName),
      TypeName: Schema_optionalKey(AmazonopensearchserviceTypeName),
      IndexRotationPeriod: Schema_optionalKey(
        AmazonopensearchserviceIndexRotationPeriod,
      ),
      BufferingHints: Schema_optionalKey(AmazonopensearchserviceBufferingHints),
      RetryOptions: Schema_optionalKey(AmazonopensearchserviceRetryOptions),
      S3Update: Schema_optionalKey(S3DestinationUpdate),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      DocumentIdOptions: Schema_optionalKey(DocumentIdOptions),
    }).annotate({ identifier: "AmazonopensearchserviceDestinationUpdate" }),
  );

export type AmazonopensearchserviceDestinationUpdate =
  typeof AmazonopensearchserviceDestinationUpdate.Type;

export const SplunkDestinationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HECEndpoint: Schema_optionalKey(HECEndpoint),
    HECEndpointType: Schema_optionalKey(HECEndpointType),
    HECToken: Schema_optionalKey(HECToken),
    HECAcknowledgmentTimeoutInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(180).annotate({
          expected: "a value greater than or equal to 180",
        }),
        Schema_isLessThanOrEqualTo(600).annotate({
          expected: "a value less than or equal to 600",
        }),
      ),
    ),
    RetryOptions: Schema_optionalKey(SplunkRetryOptions),
    S3BackupMode: Schema_optionalKey(SplunkS3BackupMode),
    S3Update: Schema_optionalKey(S3DestinationUpdate),
    ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
    CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
    BufferingHints: Schema_optionalKey(SplunkBufferingHints),
    SecretsManagerConfiguration: Schema_optionalKey(
      SecretsManagerConfiguration,
    ),
  }).annotate({ identifier: "SplunkDestinationUpdate" }),
);

export type SplunkDestinationUpdate = typeof SplunkDestinationUpdate.Type;

export const HttpEndpointDestinationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndpointConfiguration: Schema_optionalKey(HttpEndpointConfiguration),
      BufferingHints: Schema_optionalKey(HttpEndpointBufferingHints),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      RequestConfiguration: Schema_optionalKey(
        HttpEndpointRequestConfiguration,
      ),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      RoleARN: Schema_optionalKey(RoleARN),
      RetryOptions: Schema_optionalKey(HttpEndpointRetryOptions),
      S3BackupMode: Schema_optionalKey(HttpEndpointS3BackupMode),
      S3Update: Schema_optionalKey(S3DestinationUpdate),
      SecretsManagerConfiguration: Schema_optionalKey(
        SecretsManagerConfiguration,
      ),
    }).annotate({ identifier: "HttpEndpointDestinationUpdate" }),
);

export type HttpEndpointDestinationUpdate =
  typeof HttpEndpointDestinationUpdate.Type;

export const AmazonOpenSearchServerlessDestinationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: Schema_optionalKey(RoleARN),
      CollectionEndpoint: Schema_optionalKey(
        AmazonOpenSearchServerlessCollectionEndpoint,
      ),
      IndexName: Schema_optionalKey(AmazonOpenSearchServerlessIndexName),
      BufferingHints: Schema_optionalKey(
        AmazonOpenSearchServerlessBufferingHints,
      ),
      RetryOptions: Schema_optionalKey(AmazonOpenSearchServerlessRetryOptions),
      S3Update: Schema_optionalKey(S3DestinationUpdate),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
    }).annotate({ identifier: "AmazonOpenSearchServerlessDestinationUpdate" }),
  );

export type AmazonOpenSearchServerlessDestinationUpdate =
  typeof AmazonOpenSearchServerlessDestinationUpdate.Type;

export const SnowflakeDestinationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountUrl: Schema_optionalKey(SnowflakeAccountUrl),
    PrivateKey: Schema_optionalKey(SnowflakePrivateKey),
    KeyPassphrase: Schema_optionalKey(SnowflakeKeyPassphrase),
    User: Schema_optionalKey(SnowflakeUser),
    Database: Schema_optionalKey(SnowflakeDatabase),
    Schema: Schema_optionalKey(SnowflakeSchema),
    Table: Schema_optionalKey(SnowflakeTable),
    SnowflakeRoleConfiguration: Schema_optionalKey(SnowflakeRoleConfiguration),
    DataLoadingOption: Schema_optionalKey(SnowflakeDataLoadingOption),
    MetaDataColumnName: Schema_optionalKey(SnowflakeMetaDataColumnName),
    ContentColumnName: Schema_optionalKey(SnowflakeContentColumnName),
    CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
    ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
    RoleARN: Schema_optionalKey(RoleARN),
    RetryOptions: Schema_optionalKey(SnowflakeRetryOptions),
    S3BackupMode: Schema_optionalKey(SnowflakeS3BackupMode),
    S3Update: Schema_optionalKey(S3DestinationUpdate),
    SecretsManagerConfiguration: Schema_optionalKey(
      SecretsManagerConfiguration,
    ),
    BufferingHints: Schema_optionalKey(SnowflakeBufferingHints),
  }).annotate({ identifier: "SnowflakeDestinationUpdate" }),
);

export type SnowflakeDestinationUpdate = typeof SnowflakeDestinationUpdate.Type;

export const IcebergDestinationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationTableConfigurationList: Schema_optionalKey(
      Schema_Array(DestinationTableConfiguration),
    ),
    SchemaEvolutionConfiguration: Schema_optionalKey(
      SchemaEvolutionConfiguration,
    ),
    TableCreationConfiguration: Schema_optionalKey(TableCreationConfiguration),
    BufferingHints: Schema_optionalKey(BufferingHints),
    CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
    ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
    S3BackupMode: Schema_optionalKey(IcebergS3BackupMode),
    RetryOptions: Schema_optionalKey(RetryOptions),
    RoleARN: Schema_optionalKey(RoleARN),
    AppendOnly: Schema_optionalKey(Schema_Boolean),
    CatalogConfiguration: Schema_optionalKey(CatalogConfiguration),
    S3Configuration: Schema_optionalKey(S3DestinationConfiguration),
  }).annotate({ identifier: "IcebergDestinationUpdate" }),
);

export type IcebergDestinationUpdate = typeof IcebergDestinationUpdate.Type;

export const RedshiftDestinationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoleARN: RoleARN,
      ClusterJDBCURL: ClusterJDBCURL,
      CopyCommand: CopyCommand,
      Username: Schema_optionalKey(Username),
      RetryOptions: Schema_optionalKey(RedshiftRetryOptions),
      S3DestinationDescription: S3DestinationDescription,
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      S3BackupMode: Schema_optionalKey(RedshiftS3BackupMode),
      S3BackupDescription: Schema_optionalKey(S3DestinationDescription),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      SecretsManagerConfiguration: Schema_optionalKey(
        SecretsManagerConfiguration,
      ),
    }).annotate({ identifier: "RedshiftDestinationDescription" }),
);

export type RedshiftDestinationDescription =
  typeof RedshiftDestinationDescription.Type;

export const ElasticsearchDestinationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: Schema_optionalKey(RoleARN),
      DomainARN: Schema_optionalKey(ElasticsearchDomainARN),
      ClusterEndpoint: Schema_optionalKey(ElasticsearchClusterEndpoint),
      IndexName: Schema_optionalKey(ElasticsearchIndexName),
      TypeName: Schema_optionalKey(ElasticsearchTypeName),
      IndexRotationPeriod: Schema_optionalKey(ElasticsearchIndexRotationPeriod),
      BufferingHints: Schema_optionalKey(ElasticsearchBufferingHints),
      RetryOptions: Schema_optionalKey(ElasticsearchRetryOptions),
      S3BackupMode: Schema_optionalKey(ElasticsearchS3BackupMode),
      S3DestinationDescription: Schema_optionalKey(S3DestinationDescription),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      VpcConfigurationDescription: Schema_optionalKey(
        VpcConfigurationDescription,
      ),
      DocumentIdOptions: Schema_optionalKey(DocumentIdOptions),
    }).annotate({ identifier: "ElasticsearchDestinationDescription" }),
  );

export type ElasticsearchDestinationDescription =
  typeof ElasticsearchDestinationDescription.Type;

export const AmazonopensearchserviceDestinationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: Schema_optionalKey(RoleARN),
      DomainARN: Schema_optionalKey(AmazonopensearchserviceDomainARN),
      ClusterEndpoint: Schema_optionalKey(
        AmazonopensearchserviceClusterEndpoint,
      ),
      IndexName: Schema_optionalKey(AmazonopensearchserviceIndexName),
      TypeName: Schema_optionalKey(AmazonopensearchserviceTypeName),
      IndexRotationPeriod: Schema_optionalKey(
        AmazonopensearchserviceIndexRotationPeriod,
      ),
      BufferingHints: Schema_optionalKey(AmazonopensearchserviceBufferingHints),
      RetryOptions: Schema_optionalKey(AmazonopensearchserviceRetryOptions),
      S3BackupMode: Schema_optionalKey(AmazonopensearchserviceS3BackupMode),
      S3DestinationDescription: Schema_optionalKey(S3DestinationDescription),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      VpcConfigurationDescription: Schema_optionalKey(
        VpcConfigurationDescription,
      ),
      DocumentIdOptions: Schema_optionalKey(DocumentIdOptions),
    }).annotate({
      identifier: "AmazonopensearchserviceDestinationDescription",
    }),
  );

export type AmazonopensearchserviceDestinationDescription =
  typeof AmazonopensearchserviceDestinationDescription.Type;

export const SplunkDestinationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HECEndpoint: Schema_optionalKey(HECEndpoint),
      HECEndpointType: Schema_optionalKey(HECEndpointType),
      HECToken: Schema_optionalKey(HECToken),
      HECAcknowledgmentTimeoutInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(180).annotate({
            expected: "a value greater than or equal to 180",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      RetryOptions: Schema_optionalKey(SplunkRetryOptions),
      S3BackupMode: Schema_optionalKey(SplunkS3BackupMode),
      S3DestinationDescription: Schema_optionalKey(S3DestinationDescription),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      BufferingHints: Schema_optionalKey(SplunkBufferingHints),
      SecretsManagerConfiguration: Schema_optionalKey(
        SecretsManagerConfiguration,
      ),
    }).annotate({ identifier: "SplunkDestinationDescription" }),
);

export type SplunkDestinationDescription =
  typeof SplunkDestinationDescription.Type;

export const HttpEndpointDestinationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointConfiguration: Schema_optionalKey(HttpEndpointDescription),
      BufferingHints: Schema_optionalKey(HttpEndpointBufferingHints),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      RequestConfiguration: Schema_optionalKey(
        HttpEndpointRequestConfiguration,
      ),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      RoleARN: Schema_optionalKey(RoleARN),
      RetryOptions: Schema_optionalKey(HttpEndpointRetryOptions),
      S3BackupMode: Schema_optionalKey(HttpEndpointS3BackupMode),
      S3DestinationDescription: Schema_optionalKey(S3DestinationDescription),
      SecretsManagerConfiguration: Schema_optionalKey(
        SecretsManagerConfiguration,
      ),
    }).annotate({ identifier: "HttpEndpointDestinationDescription" }),
  );

export type HttpEndpointDestinationDescription =
  typeof HttpEndpointDestinationDescription.Type;

export const SnowflakeDestinationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountUrl: Schema_optionalKey(SnowflakeAccountUrl),
      User: Schema_optionalKey(SnowflakeUser),
      Database: Schema_optionalKey(SnowflakeDatabase),
      Schema: Schema_optionalKey(SnowflakeSchema),
      Table: Schema_optionalKey(SnowflakeTable),
      SnowflakeRoleConfiguration: Schema_optionalKey(
        SnowflakeRoleConfiguration,
      ),
      DataLoadingOption: Schema_optionalKey(SnowflakeDataLoadingOption),
      MetaDataColumnName: Schema_optionalKey(SnowflakeMetaDataColumnName),
      ContentColumnName: Schema_optionalKey(SnowflakeContentColumnName),
      SnowflakeVpcConfiguration: Schema_optionalKey(SnowflakeVpcConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      RoleARN: Schema_optionalKey(RoleARN),
      RetryOptions: Schema_optionalKey(SnowflakeRetryOptions),
      S3BackupMode: Schema_optionalKey(SnowflakeS3BackupMode),
      S3DestinationDescription: Schema_optionalKey(S3DestinationDescription),
      SecretsManagerConfiguration: Schema_optionalKey(
        SecretsManagerConfiguration,
      ),
      BufferingHints: Schema_optionalKey(SnowflakeBufferingHints),
    }).annotate({ identifier: "SnowflakeDestinationDescription" }),
);

export type SnowflakeDestinationDescription =
  typeof SnowflakeDestinationDescription.Type;

export const AmazonOpenSearchServerlessDestinationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: Schema_optionalKey(RoleARN),
      CollectionEndpoint: Schema_optionalKey(
        AmazonOpenSearchServerlessCollectionEndpoint,
      ),
      IndexName: Schema_optionalKey(AmazonOpenSearchServerlessIndexName),
      BufferingHints: Schema_optionalKey(
        AmazonOpenSearchServerlessBufferingHints,
      ),
      RetryOptions: Schema_optionalKey(AmazonOpenSearchServerlessRetryOptions),
      S3BackupMode: Schema_optionalKey(AmazonOpenSearchServerlessS3BackupMode),
      S3DestinationDescription: Schema_optionalKey(S3DestinationDescription),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      VpcConfigurationDescription: Schema_optionalKey(
        VpcConfigurationDescription,
      ),
    }).annotate({
      identifier: "AmazonOpenSearchServerlessDestinationDescription",
    }),
  );

export type AmazonOpenSearchServerlessDestinationDescription =
  typeof AmazonOpenSearchServerlessDestinationDescription.Type;

export const IcebergDestinationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DestinationTableConfigurationList: Schema_optionalKey(
        Schema_Array(DestinationTableConfiguration),
      ),
      SchemaEvolutionConfiguration: Schema_optionalKey(
        SchemaEvolutionConfiguration,
      ),
      TableCreationConfiguration: Schema_optionalKey(
        TableCreationConfiguration,
      ),
      BufferingHints: Schema_optionalKey(BufferingHints),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      S3BackupMode: Schema_optionalKey(IcebergS3BackupMode),
      RetryOptions: Schema_optionalKey(RetryOptions),
      RoleARN: Schema_optionalKey(RoleARN),
      AppendOnly: Schema_optionalKey(Schema_Boolean),
      CatalogConfiguration: Schema_optionalKey(CatalogConfiguration),
      S3DestinationDescription: Schema_optionalKey(S3DestinationDescription),
    }).annotate({ identifier: "IcebergDestinationDescription" }),
);

export type IcebergDestinationDescription =
  typeof IcebergDestinationDescription.Type;

export const DataFormatConversionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SchemaConfiguration: Schema_optionalKey(SchemaConfiguration),
      InputFormatConfiguration: Schema_optionalKey(InputFormatConfiguration),
      OutputFormatConfiguration: Schema_optionalKey(OutputFormatConfiguration),
      Enabled: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "DataFormatConversionConfiguration" }),
  );

export type DataFormatConversionConfiguration =
  typeof DataFormatConversionConfiguration.Type;

export const ExtendedS3DestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: RoleARN,
      BucketARN: BucketARN,
      Prefix: Schema_optionalKey(Prefix),
      ErrorOutputPrefix: Schema_optionalKey(ErrorOutputPrefix),
      BufferingHints: Schema_optionalKey(BufferingHints),
      CompressionFormat: Schema_optionalKey(CompressionFormat),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      S3BackupMode: Schema_optionalKey(S3BackupMode),
      S3BackupConfiguration: Schema_optionalKey(S3DestinationConfiguration),
      DataFormatConversionConfiguration: Schema_optionalKey(
        DataFormatConversionConfiguration,
      ),
      DynamicPartitioningConfiguration: Schema_optionalKey(
        DynamicPartitioningConfiguration,
      ),
      FileExtension: Schema_optionalKey(FileExtension),
      CustomTimeZone: Schema_optionalKey(CustomTimeZone),
    }).annotate({ identifier: "ExtendedS3DestinationConfiguration" }),
  );

export type ExtendedS3DestinationConfiguration =
  typeof ExtendedS3DestinationConfiguration.Type;

export const ExtendedS3DestinationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoleARN: Schema_optionalKey(RoleARN),
      BucketARN: Schema_optionalKey(BucketARN),
      Prefix: Schema_optionalKey(Prefix),
      ErrorOutputPrefix: Schema_optionalKey(ErrorOutputPrefix),
      BufferingHints: Schema_optionalKey(BufferingHints),
      CompressionFormat: Schema_optionalKey(CompressionFormat),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      S3BackupMode: Schema_optionalKey(S3BackupMode),
      S3BackupUpdate: Schema_optionalKey(S3DestinationUpdate),
      DataFormatConversionConfiguration: Schema_optionalKey(
        DataFormatConversionConfiguration,
      ),
      DynamicPartitioningConfiguration: Schema_optionalKey(
        DynamicPartitioningConfiguration,
      ),
      FileExtension: Schema_optionalKey(FileExtension),
      CustomTimeZone: Schema_optionalKey(CustomTimeZone),
    }).annotate({ identifier: "ExtendedS3DestinationUpdate" }),
);

export type ExtendedS3DestinationUpdate =
  typeof ExtendedS3DestinationUpdate.Type;

export const ExtendedS3DestinationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleARN: RoleARN,
      BucketARN: BucketARN,
      Prefix: Schema_optionalKey(Prefix),
      ErrorOutputPrefix: Schema_optionalKey(ErrorOutputPrefix),
      BufferingHints: BufferingHints,
      CompressionFormat: CompressionFormat,
      EncryptionConfiguration: EncryptionConfiguration,
      CloudWatchLoggingOptions: Schema_optionalKey(CloudWatchLoggingOptions),
      ProcessingConfiguration: Schema_optionalKey(ProcessingConfiguration),
      S3BackupMode: Schema_optionalKey(S3BackupMode),
      S3BackupDescription: Schema_optionalKey(S3DestinationDescription),
      DataFormatConversionConfiguration: Schema_optionalKey(
        DataFormatConversionConfiguration,
      ),
      DynamicPartitioningConfiguration: Schema_optionalKey(
        DynamicPartitioningConfiguration,
      ),
      FileExtension: Schema_optionalKey(FileExtension),
      CustomTimeZone: Schema_optionalKey(CustomTimeZone),
    }).annotate({ identifier: "ExtendedS3DestinationDescription" }),
  );

export type ExtendedS3DestinationDescription =
  typeof ExtendedS3DestinationDescription.Type;

export const CreateDeliveryStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamName: DeliveryStreamName,
    DeliveryStreamType: Schema_optionalKey(DeliveryStreamType),
    DirectPutSourceConfiguration: Schema_optionalKey(
      DirectPutSourceConfiguration,
    ),
    KinesisStreamSourceConfiguration: Schema_optionalKey(
      KinesisStreamSourceConfiguration,
    ),
    DeliveryStreamEncryptionConfigurationInput: Schema_optionalKey(
      DeliveryStreamEncryptionConfigurationInput,
    ),
    S3DestinationConfiguration: Schema_optionalKey(S3DestinationConfiguration),
    ExtendedS3DestinationConfiguration: Schema_optionalKey(
      ExtendedS3DestinationConfiguration,
    ),
    RedshiftDestinationConfiguration: Schema_optionalKey(
      RedshiftDestinationConfiguration,
    ),
    ElasticsearchDestinationConfiguration: Schema_optionalKey(
      ElasticsearchDestinationConfiguration,
    ),
    AmazonopensearchserviceDestinationConfiguration: Schema_optionalKey(
      AmazonopensearchserviceDestinationConfiguration,
    ),
    SplunkDestinationConfiguration: Schema_optionalKey(
      SplunkDestinationConfiguration,
    ),
    HttpEndpointDestinationConfiguration: Schema_optionalKey(
      HttpEndpointDestinationConfiguration,
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
    AmazonOpenSearchServerlessDestinationConfiguration: Schema_optionalKey(
      AmazonOpenSearchServerlessDestinationConfiguration,
    ),
    MSKSourceConfiguration: Schema_optionalKey(MSKSourceConfiguration),
    SnowflakeDestinationConfiguration: Schema_optionalKey(
      SnowflakeDestinationConfiguration,
    ),
    IcebergDestinationConfiguration: Schema_optionalKey(
      IcebergDestinationConfiguration,
    ),
    DatabaseSourceConfiguration: Schema_optionalKey(
      DatabaseSourceConfiguration,
    ),
  }),
);

export type CreateDeliveryStreamInput = typeof CreateDeliveryStreamInput.Type;

export const UpdateDestinationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamName: DeliveryStreamName,
    CurrentDeliveryStreamVersionId: DeliveryStreamVersionId,
    DestinationId: DestinationId,
    S3DestinationUpdate: Schema_optionalKey(S3DestinationUpdate),
    ExtendedS3DestinationUpdate: Schema_optionalKey(
      ExtendedS3DestinationUpdate,
    ),
    RedshiftDestinationUpdate: Schema_optionalKey(RedshiftDestinationUpdate),
    ElasticsearchDestinationUpdate: Schema_optionalKey(
      ElasticsearchDestinationUpdate,
    ),
    AmazonopensearchserviceDestinationUpdate: Schema_optionalKey(
      AmazonopensearchserviceDestinationUpdate,
    ),
    SplunkDestinationUpdate: Schema_optionalKey(SplunkDestinationUpdate),
    HttpEndpointDestinationUpdate: Schema_optionalKey(
      HttpEndpointDestinationUpdate,
    ),
    AmazonOpenSearchServerlessDestinationUpdate: Schema_optionalKey(
      AmazonOpenSearchServerlessDestinationUpdate,
    ),
    SnowflakeDestinationUpdate: Schema_optionalKey(SnowflakeDestinationUpdate),
    IcebergDestinationUpdate: Schema_optionalKey(IcebergDestinationUpdate),
  }),
);

export type UpdateDestinationInput = typeof UpdateDestinationInput.Type;

export const DestinationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationId: DestinationId,
    S3DestinationDescription: Schema_optionalKey(S3DestinationDescription),
    ExtendedS3DestinationDescription: Schema_optionalKey(
      ExtendedS3DestinationDescription,
    ),
    RedshiftDestinationDescription: Schema_optionalKey(
      RedshiftDestinationDescription,
    ),
    ElasticsearchDestinationDescription: Schema_optionalKey(
      ElasticsearchDestinationDescription,
    ),
    AmazonopensearchserviceDestinationDescription: Schema_optionalKey(
      AmazonopensearchserviceDestinationDescription,
    ),
    SplunkDestinationDescription: Schema_optionalKey(
      SplunkDestinationDescription,
    ),
    HttpEndpointDestinationDescription: Schema_optionalKey(
      HttpEndpointDestinationDescription,
    ),
    SnowflakeDestinationDescription: Schema_optionalKey(
      SnowflakeDestinationDescription,
    ),
    AmazonOpenSearchServerlessDestinationDescription: Schema_optionalKey(
      AmazonOpenSearchServerlessDestinationDescription,
    ),
    IcebergDestinationDescription: Schema_optionalKey(
      IcebergDestinationDescription,
    ),
  }).annotate({ identifier: "DestinationDescription" }),
);

export type DestinationDescription = typeof DestinationDescription.Type;

export const DeliveryStreamDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryStreamName: DeliveryStreamName,
    DeliveryStreamARN: DeliveryStreamARN,
    DeliveryStreamStatus: DeliveryStreamStatus,
    FailureDescription: Schema_optionalKey(FailureDescription),
    DeliveryStreamEncryptionConfiguration: Schema_optionalKey(
      DeliveryStreamEncryptionConfiguration,
    ),
    DeliveryStreamType: DeliveryStreamType,
    VersionId: DeliveryStreamVersionId,
    CreateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateTimestamp: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Source: Schema_optionalKey(SourceDescription),
    Destinations: Schema_Array(DestinationDescription),
    HasMoreDestinations: Schema_Boolean,
  }).annotate({ identifier: "DeliveryStreamDescription" }),
);

export type DeliveryStreamDescription = typeof DeliveryStreamDescription.Type;

export const DescribeDeliveryStreamOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeliveryStreamDescription: DeliveryStreamDescription,
    }),
);

export type DescribeDeliveryStreamOutput =
  typeof DescribeDeliveryStreamOutput.Type;
