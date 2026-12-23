// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws.*:kinesis:.*:\\d{12}:queue\\/\\S+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws.*:kinesis:.*:\\d{12}:stream\\/\\S+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{20}-[a-z0-9]{3}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:iam::\\d{12}:role\\/[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws.*:kinesis:.*:\\d{12}:channel\\/\\S+$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws.*:kinesis:.*:\\d{12}:.*(stream|channel|queue)\\/\\S+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn):aws.*:kinesis:.*:\\d{12}:.*stream\\/[a-zA-Z0-9_.-]+\\/consumer\\/[a-zA-Z0-9_.-]+:[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(0|([1-9]\\d{0,128}))$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(0|([1-9]\\d{0,38}))$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:glue:[-a-z0-9]+:\\d{12}:schema\\/[-a-zA-Z0-9_$#.]+\\/[-a-zA-Z0-9_$#.]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[-a-z0-9]*:s3:::[a-z0-9._-]{3,63}$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z!\\-_'.*()\\/]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z!\\-_'.*()\\/=:{}]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:s3tables:[-a-z0-9]+:\\d{12}:bucket\\/[a-z0-9_-]{3,63}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z_]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\._]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InvalidArgumentException = AccessDeniedException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DescribeAccountSettingsInput = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type DescribeAccountSettingsInput =
  typeof DescribeAccountSettingsInput.Type;

export const DescribeLimitsInput = DescribeAccountSettingsInput;

export type DescribeLimitsInput = typeof DescribeLimitsInput.Type;

export const DescribeLimitsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardLimit: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    OpenShardCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    OnDemandStreamCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    OnDemandStreamCountLimit: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    ChannelCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    ChannelCountLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  }),
);

export type DescribeLimitsOutput = typeof DescribeLimitsOutput.Type;

export const DryRunOperationException = AccessDeniedException;

export type DryRunOperationException = typeof DryRunOperationException.Type;

export const ExpiredIteratorException = AccessDeniedException;

export type ExpiredIteratorException = typeof ExpiredIteratorException.Type;

export const ProvisionedThroughputExceededException = AccessDeniedException;

export type ProvisionedThroughputExceededException =
  typeof ProvisionedThroughputExceededException.Type;

export const GetResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Policy: Schema_String,
  }),
);

export type GetResourcePolicyOutput = typeof GetResourcePolicyOutput.Type;

export const ExpiredNextTokenException = AccessDeniedException;

export type ExpiredNextTokenException = typeof ExpiredNextTokenException.Type;

export const QueueARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "QueueARN" }),
  ),
);

export type QueueARN = typeof QueueARN.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "ResourceNotFoundException" }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InternalFailureException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "InternalFailureException" }),
);

export type InternalFailureException = typeof InternalFailureException.Type;

export const StreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "StreamName" }),
  ),
);

export type StreamName = typeof StreamName.Type;

export const StreamARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "StreamARN" }),
  ),
);

export type StreamARN = typeof StreamARN.Type;

export const StreamId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(24),
    schemaPattern_4.annotate({ identifier: "StreamId" }),
  ),
);

export type StreamId = typeof StreamId.Type;

export const ResourceInUseException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "ResourceInUseException" }),
);

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ChannelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "ChannelName" }),
  ),
);

export type ChannelName = typeof ChannelName.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_5.annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const KMSAccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "KMSAccessDeniedException" }),
);

export type KMSAccessDeniedException = typeof KMSAccessDeniedException.Type;

export const KMSDisabledException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "KMSDisabledException" }),
);

export type KMSDisabledException = typeof KMSDisabledException.Type;

export const KMSInvalidStateException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "KMSInvalidStateException" }),
);

export type KMSInvalidStateException = typeof KMSInvalidStateException.Type;

export const KMSNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "KMSNotFoundException" }),
);

export type KMSNotFoundException = typeof KMSNotFoundException.Type;

export const KMSOptInRequired = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "KMSOptInRequired" }),
);

export type KMSOptInRequired = typeof KMSOptInRequired.Type;

export const KMSThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }).annotate({ identifier: "KMSThrottlingException" }),
);

export type KMSThrottlingException = typeof KMSThrottlingException.Type;

export const QueueName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "QueueName" }),
  ),
);

export type QueueName = typeof QueueName.Type;

export const RecordDistributionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AUTO"), Literal("USER_PARTITION_KEY")]).annotate({
    identifier: "RecordDistributionStrategy",
  }),
);

export type RecordDistributionStrategy = typeof RecordDistributionStrategy.Type;

export const ChannelARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "ChannelARN" }),
  ),
);

export type ChannelARN = typeof ChannelARN.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const ConsumerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "ConsumerName" }),
  ),
);

export type ConsumerName = typeof ConsumerName.Type;

export const ConsumerARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_8.annotate({ identifier: "ConsumerARN" }),
  ),
);

export type ConsumerARN = typeof ConsumerARN.Type;

export const ShardId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "ShardId" }),
  ),
);

export type ShardId = typeof ShardId.Type;

export const MetricsName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IncomingBytes"),
    Literal("IncomingRecords"),
    Literal("OutgoingBytes"),
    Literal("OutgoingRecords"),
    Literal("WriteProvisionedThroughputExceeded"),
    Literal("ReadProvisionedThroughputExceeded"),
    Literal("IteratorAgeMilliseconds"),
    Literal("ALL"),
  ]).annotate({ identifier: "MetricsName" }),
);

export type MetricsName = typeof MetricsName.Type;

export const ShardIterator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "ShardIterator" }),
  ),
);

export type ShardIterator = typeof ShardIterator.Type;

export const ShardIteratorType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AT_SEQUENCE_NUMBER"),
    Literal("AFTER_SEQUENCE_NUMBER"),
    Literal("TRIM_HORIZON"),
    Literal("LATEST"),
    Literal("AT_TIMESTAMP"),
  ]).annotate({ identifier: "ShardIteratorType" }),
);

export type ShardIteratorType = typeof ShardIteratorType.Type;

export const SequenceNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_9.annotate({ identifier: "SequenceNumber" }),
  ),
);

export type SequenceNumber = typeof SequenceNumber.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1048576).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const Data = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10485760).annotate({ identifier: "Data" }),
  ),
);

export type Data = typeof Data.Type;

export const PartitionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "PartitionKey" }),
  ),
);

export type PartitionKey = typeof PartitionKey.Type;

export const HashKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_10.annotate({ identifier: "HashKey" })),
);

export type HashKey = typeof HashKey.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("KMS")]).annotate({
    identifier: "EncryptionType",
  }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const KeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "KeyId" }),
  ),
);

export type KeyId = typeof KeyId.Type;

export const S3DestinationUpdateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataFreshnessInSeconds: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
  }).annotate({ identifier: "S3DestinationUpdateInput" }),
);

export type S3DestinationUpdateInput = typeof S3DestinationUpdateInput.Type;

export const S3TablesDestinationUpdateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataFreshnessInSeconds: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
      ),
    }).annotate({ identifier: "S3TablesDestinationUpdateInput" }),
);

export type S3TablesDestinationUpdateInput =
  typeof S3TablesDestinationUpdateInput.Type;

export const ScalingType = /* @__PURE__ */ initializeSchema(() =>
  Literal("UNIFORM_SCALING").annotate({ identifier: "ScalingType" }),
);

export type ScalingType = typeof ScalingType.Type;

export const WarmThroughputObject = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetMiBps: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CurrentMiBps: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "WarmThroughputObject" }),
);

export type WarmThroughputObject = typeof WarmThroughputObject.Type;

export const ReceiptHandle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ReceiptHandle" }),
  ),
);

export type ReceiptHandle = typeof ReceiptHandle.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ChannelEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Literal("KMS").annotate({ identifier: "ChannelEncryptionType" }),
);

export type ChannelEncryptionType = typeof ChannelEncryptionType.Type;

export const ChannelId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ChannelId" }),
  ),
);

export type ChannelId = typeof ChannelId.Type;

export const ChannelStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ChannelStatus" }),
);

export type ChannelStatus = typeof ChannelStatus.Type;

export const ChannelStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ChannelStatusReason" }),
  ),
);

export type ChannelStatusReason = typeof ChannelStatusReason.Type;

export const QueueStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("DELETING"),
  ]).annotate({ identifier: "QueueStatus" }),
);

export type QueueStatus = typeof QueueStatus.Type;

export const StreamMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PROVISIONED"), Literal("ON_DEMAND")]).annotate({
    identifier: "StreamMode",
  }),
);

export type StreamMode = typeof StreamMode.Type;

export const MinimumThroughputBillingCommitmentOutputStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ENABLED"),
      Literal("DISABLED"),
      Literal("ENABLED_UNTIL_EARLIEST_ALLOWED_END"),
    ]).annotate({
      identifier: "MinimumThroughputBillingCommitmentOutputStatus",
    }),
  );

export type MinimumThroughputBillingCommitmentOutputStatus =
  typeof MinimumThroughputBillingCommitmentOutputStatus.Type;

export const StreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "StreamStatus" }),
);

export type StreamStatus = typeof StreamStatus.Type;

export const ConsumerStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATING"), Literal("DELETING"), Literal("ACTIVE")]).annotate(
    { identifier: "ConsumerStatus" },
  ),
);

export type ConsumerStatus = typeof ConsumerStatus.Type;

export const ChannelDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("S3"), Literal("S3_TABLES")]).annotate({
    identifier: "ChannelDestinationType",
  }),
);

export type ChannelDestinationType = typeof ChannelDestinationType.Type;

export const ShardFilterType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AFTER_SHARD_ID"),
    Literal("AT_TRIM_HORIZON"),
    Literal("FROM_TRIM_HORIZON"),
    Literal("AT_LATEST"),
    Literal("AT_TIMESTAMP"),
    Literal("FROM_TIMESTAMP"),
  ]).annotate({ identifier: "ShardFilterType" }),
);

export type ShardFilterType = typeof ShardFilterType.Type;

export const RecordId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_11.annotate({ identifier: "RecordId" }),
  ),
);

export type RecordId = typeof RecordId.Type;

export const MinimumThroughputBillingCommitmentInputStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
      identifier: "MinimumThroughputBillingCommitmentInputStatus",
    }),
  );

export type MinimumThroughputBillingCommitmentInputStatus =
  typeof MinimumThroughputBillingCommitmentInputStatus.Type;

export const RecordFormatType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GSR_JSON"),
    Literal("JSON"),
    Literal("STRING"),
    Literal("BYTE_ARRAY"),
  ]).annotate({ identifier: "RecordFormatType" }),
);

export type RecordFormatType = typeof RecordFormatType.Type;

export const GSRSchemaARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_12.annotate({ identifier: "GSRSchemaARN" }),
  ),
);

export type GSRSchemaARN = typeof GSRSchemaARN.Type;

export const BucketARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_13.annotate({ identifier: "BucketARN" }),
  ),
);

export type BucketARN = typeof BucketARN.Type;

export const ExpectedBucketOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_14.annotate({ identifier: "ExpectedBucketOwner" }),
  ),
);

export type ExpectedBucketOwner = typeof ExpectedBucketOwner.Type;

export const S3ErrorOutputPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_15.annotate({ identifier: "S3ErrorOutputPrefix" }),
  ),
);

export type S3ErrorOutputPrefix = typeof S3ErrorOutputPrefix.Type;

export const S3OutputKeyTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_16.annotate({ identifier: "S3OutputKeyTemplate" }),
  ),
);

export type S3OutputKeyTemplate = typeof S3OutputKeyTemplate.Type;

export const S3StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STANDARD"),
    Literal("INTELLIGENT_TIERING"),
    Literal("GLACIER_IR"),
  ]).annotate({ identifier: "S3StorageClass" }),
);

export type S3StorageClass = typeof S3StorageClass.Type;

export const S3CompressionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("GZIP"), Literal("ZSTD")]).annotate({
    identifier: "S3CompressionType",
  }),
);

export type S3CompressionType = typeof S3CompressionType.Type;

export const TableBucketARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_17.annotate({ identifier: "TableBucketARN" }),
  ),
);

export type TableBucketARN = typeof TableBucketARN.Type;

export const S3TablesNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_18.annotate({ identifier: "S3TablesNamespace" }),
  ),
);

export type S3TablesNamespace = typeof S3TablesNamespace.Type;

export const S3TablesTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_18.annotate({ identifier: "S3TablesTableName" }),
  ),
);

export type S3TablesTableName = typeof S3TablesTableName.Type;

export const S3TablesCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NONE"), Literal("ZSTD"), Literal("SNAPPY")]).annotate({
    identifier: "S3TablesCompressionType",
  }),
);

export type S3TablesCompressionType = typeof S3TablesCompressionType.Type;

export const CloudWatchLogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_19.annotate({ identifier: "CloudWatchLogGroupName" }),
  ),
);

export type CloudWatchLogGroupName = typeof CloudWatchLogGroupName.Type;

export const CloudWatchLogStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_20.annotate({ identifier: "CloudWatchLogStreamName" }),
  ),
);

export type CloudWatchLogStreamName = typeof CloudWatchLogStreamName.Type;

export const QueueStartingPositionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TRIM_HORIZON"),
    Literal("LATEST"),
    Literal("AT_TIMESTAMP"),
  ]).annotate({ identifier: "QueueStartingPositionType" }),
);

export type QueueStartingPositionType = typeof QueueStartingPositionType.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BUILT_IN"), Literal("NONE")]).annotate({
    identifier: "TargetType",
  }),
);

export type TargetType = typeof TargetType.Type;

export const PartitionTransform = /* @__PURE__ */ initializeSchema(() =>
  Literal("TIME_HOUR").annotate({ identifier: "PartitionTransform" }),
);

export type PartitionTransform = typeof PartitionTransform.Type;

export const PartitionSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_21.annotate({ identifier: "PartitionSourceName" }),
  ),
);

export type PartitionSourceName = typeof PartitionSourceName.Type;

export const DeleteQueueInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueARN: QueueARN,
  }),
);

export type DeleteQueueInput = typeof DeleteQueueInput.Type;

export const DescribeQueueInput = DeleteQueueInput;

export type DescribeQueueInput = typeof DescribeQueueInput.Type;

export const ReceiveDeadLetterQueueRecordsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueueARN: QueueARN,
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      WaitTimeSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      VisibilityTimeoutSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    }),
  );

export type ReceiveDeadLetterQueueRecordsInput =
  typeof ReceiveDeadLetterQueueRecordsInput.Type;

export const ReceiveQueueRecordsInput = ReceiveDeadLetterQueueRecordsInput;

export type ReceiveQueueRecordsInput = typeof ReceiveQueueRecordsInput.Type;

export const UpdateShardCountOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    CurrentShardCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    TargetShardCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    StreamARN: optionalKey(StreamARN),
  }),
);

export type UpdateShardCountOutput = typeof UpdateShardCountOutput.Type;

export const StreamFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: StreamARN,
    StreamCreationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "StreamFilter" }),
);

export type StreamFilter = typeof StreamFilter.Type;

export const QueueStreamFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: StreamARN,
    StreamCreationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "QueueStreamFilter" }),
);

export type QueueStreamFilter = typeof QueueStreamFilter.Type;

export const ChannelStreamIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: StreamARN,
    StreamCreationTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ChannelStreamIdentifier" }),
);

export type ChannelStreamIdentifier = typeof ChannelStreamIdentifier.Type;

export const QueueStreamIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: StreamARN,
    StreamCreationTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "QueueStreamIdentifier" }),
);

export type QueueStreamIdentifier = typeof QueueStreamIdentifier.Type;

export const DecreaseStreamRetentionPeriodInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StreamName: optionalKey(StreamName),
      RetentionPeriodHours: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
      ),
      StreamARN: optionalKey(StreamARN),
      StreamId: optionalKey(StreamId),
    }),
  );

export type DecreaseStreamRetentionPeriodInput =
  typeof DecreaseStreamRetentionPeriodInput.Type;

export const DeleteStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    EnforceConsumerDeletion: optionalKey(Schema_Boolean),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type DeleteStreamInput = typeof DeleteStreamInput.Type;

export const DescribeStreamSummaryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type DescribeStreamSummaryInput = typeof DescribeStreamSummaryInput.Type;

export const IncreaseStreamRetentionPeriodInput =
  DecreaseStreamRetentionPeriodInput;

export type IncreaseStreamRetentionPeriodInput =
  typeof IncreaseStreamRetentionPeriodInput.Type;

export const UpdateMaxRecordSizeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
    MaxRecordSizeInKiB: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1024).annotate({
        expected: "a value greater than or equal to 1024",
      }),
      isLessThanOrEqualTo(10240).annotate({
        expected: "a value less than or equal to 10240",
      }),
    ),
  }),
);

export type UpdateMaxRecordSizeInput = typeof UpdateMaxRecordSizeInput.Type;

export const UpdateStreamWarmThroughputInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StreamARN: optionalKey(StreamARN),
      StreamName: optionalKey(StreamName),
      StreamId: optionalKey(StreamId),
      WarmThroughputMiBps: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }),
);

export type UpdateStreamWarmThroughputInput =
  typeof UpdateStreamWarmThroughputInput.Type;

export const UpdateStreamRecordDistributionStrategyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StreamARN: StreamARN,
      StreamId: optionalKey(StreamId),
      RecordDistributionStrategy: RecordDistributionStrategy,
    }),
  );

export type UpdateStreamRecordDistributionStrategyInput =
  typeof UpdateStreamRecordDistributionStrategyInput.Type;

export const DeleteChannelInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelARN: ChannelARN,
  }),
);

export type DeleteChannelInput = typeof DeleteChannelInput.Type;

export const DescribeChannelInput = DeleteChannelInput;

export type DescribeChannelInput = typeof DescribeChannelInput.Type;

export const DeleteResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
    StreamId: optionalKey(StreamId),
  }),
);

export type DeleteResourcePolicyInput = typeof DeleteResourcePolicyInput.Type;

export const GetResourcePolicyInput = DeleteResourcePolicyInput;

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const ListTagsForResourceInput = DeleteResourcePolicyInput;

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const PutResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: ResourceARN,
    StreamId: optionalKey(StreamId),
    Policy: Schema_String,
  }),
);

export type PutResourcePolicyInput = typeof PutResourcePolicyInput.Type;

export const DeregisterStreamConsumerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StreamARN: optionalKey(StreamARN),
      ConsumerName: optionalKey(ConsumerName),
      ConsumerARN: optionalKey(ConsumerARN),
      StreamId: optionalKey(StreamId),
    }),
);

export type DeregisterStreamConsumerInput =
  typeof DeregisterStreamConsumerInput.Type;

export const DescribeStreamConsumerInput = DeregisterStreamConsumerInput;

export type DescribeStreamConsumerInput =
  typeof DescribeStreamConsumerInput.Type;

export const DescribeStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    ExclusiveStartShardId: optionalKey(ShardId),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type DescribeStreamInput = typeof DescribeStreamInput.Type;

export const MergeShardsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    ShardToMerge: ShardId,
    AdjacentShardToMerge: ShardId,
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type MergeShardsInput = typeof MergeShardsInput.Type;

export const DisableEnhancedMonitoringInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StreamName: optionalKey(StreamName),
      ShardLevelMetrics: Schema_Array(MetricsName).check(
        isMinLength(1),
        isMaxLength(7),
      ),
      StreamARN: optionalKey(StreamARN),
      StreamId: optionalKey(StreamId),
    }),
);

export type DisableEnhancedMonitoringInput =
  typeof DisableEnhancedMonitoringInput.Type;

export const EnhancedMonitoringOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    CurrentShardLevelMetrics: optionalKey(
      Schema_Array(MetricsName).check(isMinLength(1), isMaxLength(7)),
    ),
    DesiredShardLevelMetrics: optionalKey(
      Schema_Array(MetricsName).check(isMinLength(1), isMaxLength(7)),
    ),
    StreamARN: optionalKey(StreamARN),
  }),
);

export type EnhancedMonitoringOutput = typeof EnhancedMonitoringOutput.Type;

export const EnableEnhancedMonitoringInput = DisableEnhancedMonitoringInput;

export type EnableEnhancedMonitoringInput =
  typeof EnableEnhancedMonitoringInput.Type;

export const EnhancedMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardLevelMetrics: optionalKey(
      Schema_Array(MetricsName).check(isMinLength(1), isMaxLength(7)),
    ),
  }).annotate({ identifier: "EnhancedMetrics" }),
);

export type EnhancedMetrics = typeof EnhancedMetrics.Type;

export const GetRecordsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardIterator: ShardIterator,
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type GetRecordsInput = typeof GetRecordsInput.Type;

export const GetShardIteratorOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardIterator: optionalKey(ShardIterator),
  }),
);

export type GetShardIteratorOutput = typeof GetShardIteratorOutput.Type;

export const GetShardIteratorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    ShardId: ShardId,
    ShardIteratorType: ShardIteratorType,
    StartingSequenceNumber: optionalKey(SequenceNumber),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type GetShardIteratorInput = typeof GetShardIteratorInput.Type;

export const PutRecordsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SequenceNumber: optionalKey(SequenceNumber),
    ShardId: optionalKey(ShardId),
    ErrorCode: optionalKey(Schema_String),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "PutRecordsResultEntry" }),
);

export type PutRecordsResultEntry = typeof PutRecordsResultEntry.Type;

export const StartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: ShardIteratorType,
    SequenceNumber: optionalKey(SequenceNumber),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "StartingPosition" }),
);

export type StartingPosition = typeof StartingPosition.Type;

export const SequenceNumberRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartingSequenceNumber: SequenceNumber,
    EndingSequenceNumber: optionalKey(SequenceNumber),
  }).annotate({ identifier: "SequenceNumberRange" }),
);

export type SequenceNumberRange = typeof SequenceNumberRange.Type;

export const ListStreamConsumersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: StreamARN,
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    StreamCreationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StreamId: optionalKey(StreamId),
  }),
);

export type ListStreamConsumersInput = typeof ListStreamConsumersInput.Type;

export const ListStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    ExclusiveStartStreamName: optionalKey(StreamName),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListStreamsInput = typeof ListStreamsInput.Type;

export const ListTagsForStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    ExclusiveStartTagKey: optionalKey(TagKey),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type ListTagsForStreamInput = typeof ListTagsForStreamInput.Type;

export const RemoveTagsFromStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type RemoveTagsFromStreamInput = typeof RemoveTagsFromStreamInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
    ResourceARN: ResourceARN,
    StreamId: optionalKey(StreamId),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const PutRecordInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    Data: Data,
    PartitionKey: optionalKey(PartitionKey),
    ExplicitHashKey: optionalKey(HashKey),
    SequenceNumberForOrdering: optionalKey(SequenceNumber),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type PutRecordInput = typeof PutRecordInput.Type;

export const SplitShardInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    ShardToSplit: ShardId,
    NewStartingHashKey: HashKey,
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type SplitShardInput = typeof SplitShardInput.Type;

export const PutRecordsRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Data: Data,
    ExplicitHashKey: optionalKey(HashKey),
    PartitionKey: optionalKey(PartitionKey),
  }).annotate({ identifier: "PutRecordsRequestEntry" }),
);

export type PutRecordsRequestEntry = typeof PutRecordsRequestEntry.Type;

export const HashKeyRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartingHashKey: HashKey,
    EndingHashKey: HashKey,
  }).annotate({ identifier: "HashKeyRange" }),
);

export type HashKeyRange = typeof HashKeyRange.Type;

export const PutRecordOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardId: ShardId,
    SequenceNumber: SequenceNumber,
    EncryptionType: optionalKey(EncryptionType),
  }),
);

export type PutRecordOutput = typeof PutRecordOutput.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SequenceNumber: SequenceNumber,
    ApproximateArrivalTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Data: Data,
    PartitionKey: optionalKey(PartitionKey),
    EncryptionType: optionalKey(EncryptionType),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = typeof Record1.Type;

export const StartStreamEncryptionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    EncryptionType: EncryptionType,
    KeyId: KeyId,
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type StartStreamEncryptionInput = typeof StartStreamEncryptionInput.Type;

export const StopStreamEncryptionInput = StartStreamEncryptionInput;

export type StopStreamEncryptionInput = typeof StopStreamEncryptionInput.Type;

export const UpdateShardCountInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    TargetShardCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ScalingType: ScalingType,
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type UpdateShardCountInput = typeof UpdateShardCountInput.Type;

export const UpdateStreamWarmThroughputOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StreamARN: optionalKey(StreamARN),
      StreamName: optionalKey(StreamName),
      WarmThroughput: optionalKey(WarmThroughputObject),
    }),
  );

export type UpdateStreamWarmThroughputOutput =
  typeof UpdateStreamWarmThroughputOutput.Type;

export const AcknowledgeDeadLetterQueueRecordsRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
    }).annotate({
      identifier: "AcknowledgeDeadLetterQueueRecordsRequestEntry",
    }),
  );

export type AcknowledgeDeadLetterQueueRecordsRequestEntry =
  typeof AcknowledgeDeadLetterQueueRecordsRequestEntry.Type;

export const AcknowledgeDeadLetterQueueRecordsResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
    }).annotate({ identifier: "AcknowledgeDeadLetterQueueRecordsResultEntry" }),
  );

export type AcknowledgeDeadLetterQueueRecordsResultEntry =
  typeof AcknowledgeDeadLetterQueueRecordsResultEntry.Type;

export const AcknowledgeDeadLetterQueueRecordsErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
      ErrorCode: Schema_String,
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "AcknowledgeDeadLetterQueueRecordsErrorEntry" }),
  );

export type AcknowledgeDeadLetterQueueRecordsErrorEntry =
  typeof AcknowledgeDeadLetterQueueRecordsErrorEntry.Type;

export const AcknowledgeQueueRecordsRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
    }).annotate({ identifier: "AcknowledgeQueueRecordsRequestEntry" }),
  );

export type AcknowledgeQueueRecordsRequestEntry =
  typeof AcknowledgeQueueRecordsRequestEntry.Type;

export const AcknowledgeQueueRecordsResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
    }).annotate({ identifier: "AcknowledgeQueueRecordsResultEntry" }),
  );

export type AcknowledgeQueueRecordsResultEntry =
  typeof AcknowledgeQueueRecordsResultEntry.Type;

export const AcknowledgeQueueRecordsErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
      ErrorCode: Schema_String,
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "AcknowledgeQueueRecordsErrorEntry" }),
  );

export type AcknowledgeQueueRecordsErrorEntry =
  typeof AcknowledgeQueueRecordsErrorEntry.Type;

export const RestoreDeadLetterQueueRecordsRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
    }).annotate({ identifier: "RestoreDeadLetterQueueRecordsRequestEntry" }),
  );

export type RestoreDeadLetterQueueRecordsRequestEntry =
  typeof RestoreDeadLetterQueueRecordsRequestEntry.Type;

export const RestoreDeadLetterQueueRecordsResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
    }).annotate({ identifier: "RestoreDeadLetterQueueRecordsResultEntry" }),
  );

export type RestoreDeadLetterQueueRecordsResultEntry =
  typeof RestoreDeadLetterQueueRecordsResultEntry.Type;

export const RestoreDeadLetterQueueRecordsErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
      ErrorCode: Schema_String,
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "RestoreDeadLetterQueueRecordsErrorEntry" }),
  );

export type RestoreDeadLetterQueueRecordsErrorEntry =
  typeof RestoreDeadLetterQueueRecordsErrorEntry.Type;

export const UpdateDeadLetterQueueRecordsVisibilityRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
      VisibilityTimeoutSeconds: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    }).annotate({
      identifier: "UpdateDeadLetterQueueRecordsVisibilityRequestEntry",
    }),
  );

export type UpdateDeadLetterQueueRecordsVisibilityRequestEntry =
  typeof UpdateDeadLetterQueueRecordsVisibilityRequestEntry.Type;

export const UpdateDeadLetterQueueRecordsVisibilityResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
    }).annotate({
      identifier: "UpdateDeadLetterQueueRecordsVisibilityResultEntry",
    }),
  );

export type UpdateDeadLetterQueueRecordsVisibilityResultEntry =
  typeof UpdateDeadLetterQueueRecordsVisibilityResultEntry.Type;

export const UpdateDeadLetterQueueRecordsVisibilityErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
      ErrorCode: Schema_String,
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({
      identifier: "UpdateDeadLetterQueueRecordsVisibilityErrorEntry",
    }),
  );

export type UpdateDeadLetterQueueRecordsVisibilityErrorEntry =
  typeof UpdateDeadLetterQueueRecordsVisibilityErrorEntry.Type;

export const UpdateQueueRecordsVisibilityRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
      VisibilityTimeoutSeconds: Schema_Number.annotate({
        format: "int32",
      }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    }).annotate({ identifier: "UpdateQueueRecordsVisibilityRequestEntry" }),
  );

export type UpdateQueueRecordsVisibilityRequestEntry =
  typeof UpdateQueueRecordsVisibilityRequestEntry.Type;

export const UpdateQueueRecordsVisibilityResultEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
    }).annotate({ identifier: "UpdateQueueRecordsVisibilityResultEntry" }),
  );

export type UpdateQueueRecordsVisibilityResultEntry =
  typeof UpdateQueueRecordsVisibilityResultEntry.Type;

export const UpdateQueueRecordsVisibilityErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReceiptHandle: ReceiptHandle,
      ErrorCode: Schema_String,
      ErrorMessage: optionalKey(Schema_String),
    }).annotate({ identifier: "UpdateQueueRecordsVisibilityErrorEntry" }),
  );

export type UpdateQueueRecordsVisibilityErrorEntry =
  typeof UpdateQueueRecordsVisibilityErrorEntry.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ChannelEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EncryptionType: ChannelEncryptionType,
      KeyId: KeyId,
    }).annotate({ identifier: "ChannelEncryptionConfiguration" }),
);

export type ChannelEncryptionConfiguration =
  typeof ChannelEncryptionConfiguration.Type;

export const StreamModeDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamMode: StreamMode,
  }).annotate({ identifier: "StreamModeDetails" }),
);

export type StreamModeDetails = typeof StreamModeDetails.Type;

export const MinimumThroughputBillingCommitmentOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: MinimumThroughputBillingCommitmentOutputStatus,
      StartedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EarliestAllowedEndAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "MinimumThroughputBillingCommitmentOutput" }),
  );

export type MinimumThroughputBillingCommitmentOutput =
  typeof MinimumThroughputBillingCommitmentOutput.Type;

export const ConsumerDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConsumerName: ConsumerName,
    ConsumerARN: ConsumerARN,
    ConsumerStatus: ConsumerStatus,
    ConsumerCreationTimestamp: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    StreamARN: StreamARN,
  }).annotate({ identifier: "ConsumerDescription" }),
);

export type ConsumerDescription = typeof ConsumerDescription.Type;

export const Consumer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConsumerName: ConsumerName,
    ConsumerARN: ConsumerARN,
    ConsumerStatus: ConsumerStatus,
    ConsumerCreationTimestamp: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
  }).annotate({ identifier: "Consumer" }),
);

export type Consumer = typeof Consumer.Type;

export const ShardFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: ShardFilterType,
    ShardId: optionalKey(ShardId),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ShardFilter" }),
);

export type ShardFilter = typeof ShardFilter.Type;

export const QueueRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReceiptHandle: ReceiptHandle,
    RecordId: RecordId,
    PartitionKey: optionalKey(PartitionKey),
    Data: Data,
    ApproximateArrivalTimestamp: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    FirstReceiveTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ReceiveCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "QueueRecord" }),
);

export type QueueRecord = typeof QueueRecord.Type;

export const MinimumThroughputBillingCommitmentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: MinimumThroughputBillingCommitmentInputStatus,
    }).annotate({ identifier: "MinimumThroughputBillingCommitmentInput" }),
  );

export type MinimumThroughputBillingCommitmentInput =
  typeof MinimumThroughputBillingCommitmentInput.Type;

export const RecordConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordFormatType: RecordFormatType,
    GSRSchemaARN: optionalKey(GSRSchemaARN),
  }).annotate({ identifier: "RecordConfiguration" }),
);

export type RecordConfiguration = typeof RecordConfiguration.Type;

export const DeadLetterQueueS3Configuration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BucketARN: BucketARN,
      ExpectedBucketOwner: ExpectedBucketOwner,
      ErrorOutputPrefix: optionalKey(S3ErrorOutputPrefix),
    }).annotate({ identifier: "DeadLetterQueueS3Configuration" }),
);

export type DeadLetterQueueS3Configuration =
  typeof DeadLetterQueueS3Configuration.Type;

export const S3StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketARN: BucketARN,
    ExpectedBucketOwner: ExpectedBucketOwner,
    OutputKeyTemplate: optionalKey(S3OutputKeyTemplate),
    StorageClass: optionalKey(S3StorageClass),
    CompressionType: S3CompressionType,
  }).annotate({ identifier: "S3StorageConfiguration" }),
);

export type S3StorageConfiguration = typeof S3StorageConfiguration.Type;

export const CloudWatchLogs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    LogGroupName: optionalKey(CloudWatchLogGroupName),
    LogStreamName: optionalKey(CloudWatchLogStreamName),
  }).annotate({ identifier: "CloudWatchLogs" }),
);

export type CloudWatchLogs = typeof CloudWatchLogs.Type;

export const CloudWatchLogsUpdateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    LogGroupName: optionalKey(CloudWatchLogGroupName),
    LogStreamName: optionalKey(CloudWatchLogStreamName),
  }).annotate({ identifier: "CloudWatchLogsUpdateInput" }),
);

export type CloudWatchLogsUpdateInput = typeof CloudWatchLogsUpdateInput.Type;

export const QueueStartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: QueueStartingPositionType,
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "QueueStartingPosition" }),
);

export type QueueStartingPosition = typeof QueueStartingPosition.Type;

export const DeadLetterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetType: TargetType,
    MaxReceiveCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }).annotate({ identifier: "DeadLetterConfiguration" }),
);

export type DeadLetterConfiguration = typeof DeadLetterConfiguration.Type;

export const PartitionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Transform: PartitionTransform,
    SourceName: PartitionSourceName,
  }).annotate({ identifier: "PartitionField" }),
);

export type PartitionField = typeof PartitionField.Type;

export const ListChannelsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamFilter: optionalKey(
      Schema_Array(StreamFilter).check(isMinLength(1), isMaxLength(10000)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListChannelsInput = typeof ListChannelsInput.Type;

export const ListQueuesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    NextToken: optionalKey(NextToken),
    StreamFilter: optionalKey(
      Schema_Array(QueueStreamFilter).check(isMinLength(1), isMaxLength(10000)),
    ),
  }),
);

export type ListQueuesInput = typeof ListQueuesInput.Type;

export const ChannelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelName: ChannelName,
    ChannelARN: ChannelARN,
    ChannelId: ChannelId,
    ChannelStatus: ChannelStatus,
    ChannelStatusReason: optionalKey(ChannelStatusReason),
    ChannelCreationTimestamp: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    ChannelDestinationType: ChannelDestinationType,
    Streams: Schema_Array(ChannelStreamIdentifier).check(
      isMinLength(1),
      isMaxLength(10000),
    ),
  }).annotate({ identifier: "ChannelSummary" }),
);

export type ChannelSummary = typeof ChannelSummary.Type;

export const QueueSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueName: QueueName,
    QueueARN: QueueARN,
    QueueStatus: QueueStatus,
    QueueCreationTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Streams: Schema_Array(QueueStreamIdentifier).check(
      isMinLength(1),
      isMaxLength(10000),
    ),
  }).annotate({ identifier: "QueueSummary" }),
);

export type QueueSummary = typeof QueueSummary.Type;

export const PutRecordsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailedRecordCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Records: Schema_Array(PutRecordsResultEntry).check(
      isMinLength(1),
      isMaxLength(500),
    ),
    EncryptionType: optionalKey(EncryptionType),
  }),
);

export type PutRecordsOutput = typeof PutRecordsOutput.Type;

export const SubscribeToShardInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConsumerARN: ConsumerARN,
    StreamId: optionalKey(StreamId),
    ShardId: ShardId,
    StartingPosition: StartingPosition,
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type SubscribeToShardInput = typeof SubscribeToShardInput.Type;

export const PutRecordsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Records: Schema_Array(PutRecordsRequestEntry).check(
      isMinLength(1),
      isMaxLength(500),
    ),
    StreamName: optionalKey(StreamName),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
    DryRun: optionalKey(Schema_Boolean),
  }),
);

export type PutRecordsInput = typeof PutRecordsInput.Type;

export const ChildShard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardId: ShardId,
    ParentShards: Schema_Array(ShardId),
    HashKeyRange: HashKeyRange,
  }).annotate({ identifier: "ChildShard" }),
);

export type ChildShard = typeof ChildShard.Type;

export const Shard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardId: ShardId,
    ParentShardId: optionalKey(ShardId),
    AdjacentParentShardId: optionalKey(ShardId),
    HashKeyRange: HashKeyRange,
    SequenceNumberRange: SequenceNumberRange,
  }).annotate({ identifier: "Shard" }),
);

export type Shard = typeof Shard.Type;

export const AcknowledgeDeadLetterQueueRecordsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueueARN: QueueARN,
      Entries: Schema_Array(
        AcknowledgeDeadLetterQueueRecordsRequestEntry,
      ).check(isMinLength(1), isMaxLength(10)),
    }),
  );

export type AcknowledgeDeadLetterQueueRecordsInput =
  typeof AcknowledgeDeadLetterQueueRecordsInput.Type;

export const AcknowledgeDeadLetterQueueRecordsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: Schema_Array(AcknowledgeDeadLetterQueueRecordsResultEntry),
      Failed: Schema_Array(AcknowledgeDeadLetterQueueRecordsErrorEntry),
    }),
  );

export type AcknowledgeDeadLetterQueueRecordsOutput =
  typeof AcknowledgeDeadLetterQueueRecordsOutput.Type;

export const AcknowledgeQueueRecordsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      QueueARN: QueueARN,
      Entries: Schema_Array(AcknowledgeQueueRecordsRequestEntry).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
);

export type AcknowledgeQueueRecordsInput =
  typeof AcknowledgeQueueRecordsInput.Type;

export const AcknowledgeQueueRecordsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Successful: Schema_Array(AcknowledgeQueueRecordsResultEntry),
      Failed: Schema_Array(AcknowledgeQueueRecordsErrorEntry),
    }),
);

export type AcknowledgeQueueRecordsOutput =
  typeof AcknowledgeQueueRecordsOutput.Type;

export const RestoreDeadLetterQueueRecordsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueueARN: QueueARN,
      Entries: Schema_Array(RestoreDeadLetterQueueRecordsRequestEntry).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type RestoreDeadLetterQueueRecordsInput =
  typeof RestoreDeadLetterQueueRecordsInput.Type;

export const RestoreDeadLetterQueueRecordsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: Schema_Array(RestoreDeadLetterQueueRecordsResultEntry),
      Failed: Schema_Array(RestoreDeadLetterQueueRecordsErrorEntry),
    }),
  );

export type RestoreDeadLetterQueueRecordsOutput =
  typeof RestoreDeadLetterQueueRecordsOutput.Type;

export const UpdateDeadLetterQueueRecordsVisibilityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueueARN: QueueARN,
      Entries: Schema_Array(
        UpdateDeadLetterQueueRecordsVisibilityRequestEntry,
      ).check(isMinLength(1), isMaxLength(10)),
    }),
  );

export type UpdateDeadLetterQueueRecordsVisibilityInput =
  typeof UpdateDeadLetterQueueRecordsVisibilityInput.Type;

export const UpdateDeadLetterQueueRecordsVisibilityOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: Schema_Array(
        UpdateDeadLetterQueueRecordsVisibilityResultEntry,
      ),
      Failed: Schema_Array(UpdateDeadLetterQueueRecordsVisibilityErrorEntry),
    }),
  );

export type UpdateDeadLetterQueueRecordsVisibilityOutput =
  typeof UpdateDeadLetterQueueRecordsVisibilityOutput.Type;

export const UpdateQueueRecordsVisibilityInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueueARN: QueueARN,
      Entries: Schema_Array(UpdateQueueRecordsVisibilityRequestEntry).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
  );

export type UpdateQueueRecordsVisibilityInput =
  typeof UpdateQueueRecordsVisibilityInput.Type;

export const UpdateQueueRecordsVisibilityOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Successful: Schema_Array(UpdateQueueRecordsVisibilityResultEntry),
      Failed: Schema_Array(UpdateQueueRecordsVisibilityErrorEntry),
    }),
  );

export type UpdateQueueRecordsVisibilityOutput =
  typeof UpdateQueueRecordsVisibilityOutput.Type;

export const AddTagsToStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    Tags: TagMap,
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type AddTagsToStreamInput = typeof AddTagsToStreamInput.Type;

export const RegisterStreamConsumerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StreamARN: StreamARN,
      ConsumerName: ConsumerName,
      StreamId: optionalKey(StreamId),
      Tags: optionalKey(TagMap),
    }),
);

export type RegisterStreamConsumerInput =
  typeof RegisterStreamConsumerInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: TagMap,
    ResourceARN: ResourceARN,
    StreamId: optionalKey(StreamId),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const ListTagsForStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    HasMoreTags: Schema_Boolean,
  }),
);

export type ListTagsForStreamOutput = typeof ListTagsForStreamOutput.Type;

export const CreateStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: StreamName,
    ShardCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    StreamModeDetails: optionalKey(StreamModeDetails),
    Tags: optionalKey(TagMap),
    WarmThroughputMiBps: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaxRecordSizeInKiB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(10240).annotate({
          expected: "a value less than or equal to 10240",
        }),
      ),
    ),
    RecordDistributionStrategy: optionalKey(RecordDistributionStrategy),
  }),
);

export type CreateStreamInput = typeof CreateStreamInput.Type;

export const UpdateStreamModeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: StreamARN,
    StreamId: optionalKey(StreamId),
    StreamModeDetails: StreamModeDetails,
    WarmThroughputMiBps: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UpdateStreamModeInput = typeof UpdateStreamModeInput.Type;

export const StreamDescriptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: StreamName,
    StreamARN: StreamARN,
    StreamId: optionalKey(StreamId),
    StreamStatus: StreamStatus,
    StreamModeDetails: optionalKey(StreamModeDetails),
    RetentionPeriodHours: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    StreamCreationTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EnhancedMonitoring: Schema_Array(EnhancedMetrics),
    EncryptionType: optionalKey(EncryptionType),
    KeyId: optionalKey(KeyId),
    OpenShardCount: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    ConsumerCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    WarmThroughput: optionalKey(WarmThroughputObject),
    MaxRecordSizeInKiB: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        isLessThanOrEqualTo(10240).annotate({
          expected: "a value less than or equal to 10240",
        }),
      ),
    ),
    ChannelCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    RecordDistributionStrategy: optionalKey(RecordDistributionStrategy),
    QueueCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
  }).annotate({ identifier: "StreamDescriptionSummary" }),
);

export type StreamDescriptionSummary = typeof StreamDescriptionSummary.Type;

export const StreamSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: StreamName,
    StreamARN: StreamARN,
    StreamStatus: StreamStatus,
    StreamModeDetails: optionalKey(StreamModeDetails),
    StreamCreationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "StreamSummary" }),
);

export type StreamSummary = typeof StreamSummary.Type;

export const DescribeAccountSettingsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MinimumThroughputBillingCommitment: optionalKey(
        MinimumThroughputBillingCommitmentOutput,
      ),
    }),
);

export type DescribeAccountSettingsOutput =
  typeof DescribeAccountSettingsOutput.Type;

export const UpdateAccountSettingsOutput = DescribeAccountSettingsOutput;

export type UpdateAccountSettingsOutput =
  typeof UpdateAccountSettingsOutput.Type;

export const DescribeStreamConsumerOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConsumerDescription: ConsumerDescription,
    }),
);

export type DescribeStreamConsumerOutput =
  typeof DescribeStreamConsumerOutput.Type;

export const ListStreamConsumersOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Consumers: optionalKey(Schema_Array(Consumer)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListStreamConsumersOutput = typeof ListStreamConsumersOutput.Type;

export const RegisterStreamConsumerOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Consumer: Consumer,
    }),
);

export type RegisterStreamConsumerOutput =
  typeof RegisterStreamConsumerOutput.Type;

export const ListShardsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: optionalKey(StreamName),
    NextToken: optionalKey(NextToken),
    ExclusiveStartShardId: optionalKey(ShardId),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    StreamCreationTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ShardFilter: optionalKey(ShardFilter),
    StreamARN: optionalKey(StreamARN),
    StreamId: optionalKey(StreamId),
  }),
);

export type ListShardsInput = typeof ListShardsInput.Type;

export const ReceiveDeadLetterQueueRecordsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      QueueRecords: Schema_Array(QueueRecord),
    }),
  );

export type ReceiveDeadLetterQueueRecordsOutput =
  typeof ReceiveDeadLetterQueueRecordsOutput.Type;

export const ReceiveQueueRecordsOutput = ReceiveDeadLetterQueueRecordsOutput;

export type ReceiveQueueRecordsOutput = typeof ReceiveQueueRecordsOutput.Type;

export const UpdateAccountSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimumThroughputBillingCommitment: MinimumThroughputBillingCommitmentInput,
  }),
);

export type UpdateAccountSettingsInput = typeof UpdateAccountSettingsInput.Type;

export const ChannelStreamConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: StreamARN,
    RecordConfiguration: RecordConfiguration,
  }).annotate({ identifier: "ChannelStreamConfiguration" }),
);

export type ChannelStreamConfiguration = typeof ChannelStreamConfiguration.Type;

export const ChannelStreamDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: StreamARN,
    StreamCreationTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RecordConfiguration: RecordConfiguration,
  }).annotate({ identifier: "ChannelStreamDescription" }),
);

export type ChannelStreamDescription = typeof ChannelStreamDescription.Type;

export const S3DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataFreshnessInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    DeadLetterQueueS3Configuration: optionalKey(DeadLetterQueueS3Configuration),
    StorageConfiguration: S3StorageConfiguration,
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = typeof S3DestinationConfiguration.Type;

export const S3DestinationDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataFreshnessInSeconds: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration,
    StorageConfiguration: S3StorageConfiguration,
  }).annotate({ identifier: "S3DestinationDescription" }),
);

export type S3DestinationDescription = typeof S3DestinationDescription.Type;

export const ChannelLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CloudWatchLogs: CloudWatchLogs,
    }).annotate({ identifier: "ChannelLoggingConfiguration" }),
);

export type ChannelLoggingConfiguration =
  typeof ChannelLoggingConfiguration.Type;

export const ChannelLoggingUpdateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CloudWatchLogs: CloudWatchLogsUpdateInput,
  }).annotate({ identifier: "ChannelLoggingUpdateInput" }),
);

export type ChannelLoggingUpdateInput = typeof ChannelLoggingUpdateInput.Type;

export const QueueStreamConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamARN: StreamARN,
    StartingPosition: optionalKey(QueueStartingPosition),
  }).annotate({ identifier: "QueueStreamConfiguration" }),
);

export type QueueStreamConfiguration = typeof QueueStreamConfiguration.Type;

export const QueueAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VisibilityTimeoutSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    DeadLetterConfiguration: optionalKey(DeadLetterConfiguration),
  }).annotate({ identifier: "QueueAttributes" }),
);

export type QueueAttributes = typeof QueueAttributes.Type;

export const PartitionSpec = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PartitionFields: Schema_Array(PartitionField).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "PartitionSpec" }),
);

export type PartitionSpec = typeof PartitionSpec.Type;

export const ListChannelsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelSummaries: Schema_Array(ChannelSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListChannelsOutput = typeof ListChannelsOutput.Type;

export const ListQueuesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueSummaries: Schema_Array(QueueSummary),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListQueuesOutput = typeof ListQueuesOutput.Type;

export const GetRecordsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Records: Schema_Array(Record1),
    NextShardIterator: optionalKey(ShardIterator),
    MillisBehindLatest: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ChildShards: optionalKey(Schema_Array(ChildShard)),
  }),
);

export type GetRecordsOutput = typeof GetRecordsOutput.Type;

export const SubscribeToShardEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Records: Schema_Array(Record1),
    ContinuationSequenceNumber: SequenceNumber,
    MillisBehindLatest: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ChildShards: optionalKey(Schema_Array(ChildShard)),
  }).annotate({ identifier: "SubscribeToShardEvent" }),
);

export type SubscribeToShardEvent = typeof SubscribeToShardEvent.Type;

export const ListShardsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Shards: optionalKey(Schema_Array(Shard)),
    NextToken: optionalKey(NextToken),
  }),
);

export type ListShardsOutput = typeof ListShardsOutput.Type;

export const StreamDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamName: StreamName,
    StreamARN: StreamARN,
    StreamStatus: StreamStatus,
    StreamModeDetails: optionalKey(StreamModeDetails),
    Shards: Schema_Array(Shard),
    HasMoreShards: Schema_Boolean,
    RetentionPeriodHours: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
    StreamCreationTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EnhancedMonitoring: Schema_Array(EnhancedMetrics),
    EncryptionType: optionalKey(EncryptionType),
    KeyId: optionalKey(KeyId),
  }).annotate({ identifier: "StreamDescription" }),
);

export type StreamDescription = typeof StreamDescription.Type;

export const DescribeStreamSummaryOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StreamDescriptionSummary: StreamDescriptionSummary,
    }),
);

export type DescribeStreamSummaryOutput =
  typeof DescribeStreamSummaryOutput.Type;

export const ListStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamNames: Schema_Array(StreamName),
    HasMoreStreams: Schema_Boolean,
    NextToken: optionalKey(NextToken),
    StreamSummaries: optionalKey(Schema_Array(StreamSummary)),
  }),
);

export type ListStreamsOutput = typeof ListStreamsOutput.Type;

export const UpdateChannelInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelARN: ChannelARN,
    S3DestinationConfiguration: optionalKey(S3DestinationUpdateInput),
    S3TablesDestinationConfiguration: optionalKey(
      S3TablesDestinationUpdateInput,
    ),
    LoggingConfiguration: optionalKey(ChannelLoggingUpdateInput),
  }),
);

export type UpdateChannelInput = typeof UpdateChannelInput.Type;

export const CreateQueueInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueName: QueueName,
    StreamConfigurationList: Schema_Array(QueueStreamConfiguration).check(
      isMinLength(1),
      isMaxLength(10000),
    ),
    QueueAttributes: optionalKey(QueueAttributes),
    Tags: optionalKey(TagMap),
  }),
);

export type CreateQueueInput = typeof CreateQueueInput.Type;

export const UpdateQueueInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueARN: QueueARN,
    QueueAttributes: QueueAttributes,
  }),
);

export type UpdateQueueInput = typeof UpdateQueueInput.Type;

export const QueueDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueName: QueueName,
    QueueARN: QueueARN,
    QueueStatus: QueueStatus,
    QueueCreationTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    StreamConfigurationList: Schema_Array(QueueStreamConfiguration).check(
      isMinLength(1),
      isMaxLength(10000),
    ),
    QueueAttributes: optionalKey(QueueAttributes),
  }).annotate({ identifier: "QueueDescription" }),
);

export type QueueDescription = typeof QueueDescription.Type;

export const S3TablesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableBucketARN: TableBucketARN,
    Namespace: S3TablesNamespace,
    TableName: S3TablesTableName,
    CompressionType: S3TablesCompressionType,
    PartitionSpec: optionalKey(PartitionSpec),
  }).annotate({ identifier: "S3TablesConfiguration" }),
);

export type S3TablesConfiguration = typeof S3TablesConfiguration.Type;

export const DescribeStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamDescription: StreamDescription,
  }),
);

export type DescribeStreamOutput = typeof DescribeStreamOutput.Type;

export const CreateQueueOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueueDescription: QueueDescription,
  }),
);

export type CreateQueueOutput = typeof CreateQueueOutput.Type;

export const DescribeQueueOutput = CreateQueueOutput;

export type DescribeQueueOutput = typeof DescribeQueueOutput.Type;

export const UpdateQueueOutput = CreateQueueOutput;

export type UpdateQueueOutput = typeof UpdateQueueOutput.Type;

export const S3TablesDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataFreshnessInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration,
      S3TablesConfigurationList: Schema_Array(S3TablesConfiguration).check(
        isMinLength(1),
        isMaxLength(10000),
      ),
    }).annotate({ identifier: "S3TablesDestinationConfiguration" }),
  );

export type S3TablesDestinationConfiguration =
  typeof S3TablesDestinationConfiguration.Type;

export const S3TablesDestinationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataFreshnessInSeconds: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
      ),
      DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration,
      S3TablesConfigurationList: Schema_Array(S3TablesConfiguration).check(
        isMinLength(1),
        isMaxLength(10000),
      ),
    }).annotate({ identifier: "S3TablesDestinationDescription" }),
);

export type S3TablesDestinationDescription =
  typeof S3TablesDestinationDescription.Type;

export const CreateChannelInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelName: ChannelName,
    ServiceExecutionRoleARN: RoleARN,
    StreamConfigurationList: Schema_Array(ChannelStreamConfiguration).check(
      isMinLength(1),
      isMaxLength(10000),
    ),
    S3DestinationConfiguration: optionalKey(S3DestinationConfiguration),
    S3TablesDestinationConfiguration: optionalKey(
      S3TablesDestinationConfiguration,
    ),
    EncryptionConfiguration: optionalKey(ChannelEncryptionConfiguration),
    Tags: optionalKey(TagMap),
    LoggingConfiguration: optionalKey(ChannelLoggingConfiguration),
  }),
);

export type CreateChannelInput = typeof CreateChannelInput.Type;

export const ChannelDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelName: ChannelName,
    ChannelARN: ChannelARN,
    ChannelId: ChannelId,
    ChannelStatus: ChannelStatus,
    ChannelStatusReason: optionalKey(ChannelStatusReason),
    ChannelCreationTimestamp: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    ServiceExecutionRoleARN: RoleARN,
    StreamConfigurationList: Schema_Array(ChannelStreamDescription).check(
      isMinLength(1),
      isMaxLength(10000),
    ),
    S3DestinationConfiguration: optionalKey(S3DestinationDescription),
    S3TablesDestinationConfiguration: optionalKey(
      S3TablesDestinationDescription,
    ),
    EncryptionConfiguration: optionalKey(ChannelEncryptionConfiguration),
    LoggingConfiguration: ChannelLoggingConfiguration,
  }).annotate({ identifier: "ChannelDescription" }),
);

export type ChannelDescription = typeof ChannelDescription.Type;

export const CreateChannelOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelDescription: ChannelDescription,
  }),
);

export type CreateChannelOutput = typeof CreateChannelOutput.Type;

export const DescribeChannelOutput = CreateChannelOutput;

export type DescribeChannelOutput = typeof DescribeChannelOutput.Type;

export const UpdateChannelOutput = CreateChannelOutput;

export type UpdateChannelOutput = typeof UpdateChannelOutput.Type;
