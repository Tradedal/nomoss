// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws.*:kinesis:.*:\\d{12}:stream\\/\\S+$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z0-9]{20}-[a-z0-9]{3}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:iam::\\d{12}:role\\/[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws.*:kinesis:.*:\\d{12}:channel\\/\\S+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws.*:kinesis:.*:\\d{12}:.*(stream|channel)\\/\\S+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn):aws.*:kinesis:.*:\\d{12}:.*stream\\/[a-zA-Z0-9_.-]+\\/consumer\\/[a-zA-Z0-9_.-]+:[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(0|([1-9]\\d{0,128}))$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(0|([1-9]\\d{0,38}))$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:glue:[-a-z0-9]+:\\d{12}:schema\\/[-a-zA-Z0-9_$#.]+\\/[-a-zA-Z0-9_$#.]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:aws[-a-z0-9]*:s3:::[a-z0-9._-]{3,63}$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z!\\-_'.*()\\/]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9A-Za-z!\\-_'.*()\\/=:{}]+$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:s3tables:[-a-z0-9]+:\\d{12}:bucket\\/[a-z0-9_-]{3,63}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-z_]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\._]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InvalidArgumentException = AccessDeniedException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DescribeAccountSettingsInput = /* @__PURE__ */ initializeSchema(
  () => Schema.Record(Schema.String, Schema.Never),
);

export type DescribeAccountSettingsInput =
  typeof DescribeAccountSettingsInput.Type;

export const DescribeLimitsInput = DescribeAccountSettingsInput;

export type DescribeLimitsInput = typeof DescribeLimitsInput.Type;

export const DescribeLimitsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ShardLimit: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    OpenShardCount: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    OnDemandStreamCount: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    OnDemandStreamCountLimit: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    ChannelCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    ChannelCountLimit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1000000).annotate({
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
  Schema.Struct({
    Policy: Schema.String,
  }),
);

export type GetResourcePolicyOutput = typeof GetResourcePolicyOutput.Type;

export const ExpiredNextTokenException = AccessDeniedException;

export type ExpiredNextTokenException = typeof ExpiredNextTokenException.Type;

export const StreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "StreamName" }),
  ),
);

export type StreamName = typeof StreamName.Type;

export const StreamARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_2.annotate({ identifier: "StreamARN" }),
  ),
);

export type StreamARN = typeof StreamARN.Type;

export const StreamId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(24).annotate({
      expected: "a string with at most 24 code points",
    }),
    schemaPattern_3.annotate({ identifier: "StreamId" }),
  ),
);

export type StreamId = typeof StreamId.Type;

export const ResourceInUseException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ResourceInUseException" }),
);

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ResourceNotFoundException" }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ChannelName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "ChannelName" }),
  ),
);

export type ChannelName = typeof ChannelName.Type;

export const RoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "RoleARN" }),
  ),
);

export type RoleARN = typeof RoleARN.Type;

export const KMSAccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "KMSAccessDeniedException" }),
);

export type KMSAccessDeniedException = typeof KMSAccessDeniedException.Type;

export const KMSDisabledException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "KMSDisabledException" }),
);

export type KMSDisabledException = typeof KMSDisabledException.Type;

export const KMSInvalidStateException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "KMSInvalidStateException" }),
);

export type KMSInvalidStateException = typeof KMSInvalidStateException.Type;

export const KMSNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "KMSNotFoundException" }),
);

export type KMSNotFoundException = typeof KMSNotFoundException.Type;

export const KMSOptInRequired = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "KMSOptInRequired" }),
);

export type KMSOptInRequired = typeof KMSOptInRequired.Type;

export const KMSThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "KMSThrottlingException" }),
);

export type KMSThrottlingException = typeof KMSThrottlingException.Type;

export const RecordDistributionStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AUTO"),
    Schema.Literal("USER_PARTITION_KEY"),
  ]).annotate({ identifier: "RecordDistributionStrategy" }),
);

export type RecordDistributionStrategy = typeof RecordDistributionStrategy.Type;

export const ChannelARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_5.annotate({ identifier: "ChannelARN" }),
  ),
);

export type ChannelARN = typeof ChannelARN.Type;

export const ResourceARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_6.annotate({ identifier: "ResourceARN" }),
  ),
);

export type ResourceARN = typeof ResourceARN.Type;

export const ConsumerName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "ConsumerName" }),
  ),
);

export type ConsumerName = typeof ConsumerName.Type;

export const ConsumerARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_7.annotate({ identifier: "ConsumerARN" }),
  ),
);

export type ConsumerARN = typeof ConsumerARN.Type;

export const ShardId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "ShardId" }),
  ),
);

export type ShardId = typeof ShardId.Type;

export const MetricsName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IncomingBytes"),
    Schema.Literal("IncomingRecords"),
    Schema.Literal("OutgoingBytes"),
    Schema.Literal("OutgoingRecords"),
    Schema.Literal("WriteProvisionedThroughputExceeded"),
    Schema.Literal("ReadProvisionedThroughputExceeded"),
    Schema.Literal("IteratorAgeMilliseconds"),
    Schema.Literal("ALL"),
  ]).annotate({ identifier: "MetricsName" }),
);

export type MetricsName = typeof MetricsName.Type;

export const ShardIterator = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "ShardIterator",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type ShardIterator = typeof ShardIterator.Type;

export const InternalFailureException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "InternalFailureException" }),
);

export type InternalFailureException = typeof InternalFailureException.Type;

export const ShardIteratorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AT_SEQUENCE_NUMBER"),
    Schema.Literal("AFTER_SEQUENCE_NUMBER"),
    Schema.Literal("TRIM_HORIZON"),
    Schema.Literal("LATEST"),
    Schema.Literal("AT_TIMESTAMP"),
  ]).annotate({ identifier: "ShardIteratorType" }),
);

export type ShardIteratorType = typeof ShardIteratorType.Type;

export const SequenceNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_8.annotate({ identifier: "SequenceNumber" }),
  ),
);

export type SequenceNumber = typeof SequenceNumber.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1048576).annotate({
      identifier: "NextToken",
      expected: "a string with at most 1048576 code points",
    }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const Data = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(10485760).annotate({
      identifier: "Data",
      expected: "a string with at most 10485760 code points",
    }),
  ),
);

export type Data = typeof Data.Type;

export const PartitionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "PartitionKey",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type PartitionKey = typeof PartitionKey.Type;

export const HashKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_9.annotate({ identifier: "HashKey" })),
);

export type HashKey = typeof HashKey.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("KMS")]).annotate({
    identifier: "EncryptionType",
  }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const KeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "KeyId",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type KeyId = typeof KeyId.Type;

export const S3DestinationUpdateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DataFreshnessInSeconds: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  }).annotate({ identifier: "S3DestinationUpdateInput" }),
);

export type S3DestinationUpdateInput = typeof S3DestinationUpdateInput.Type;

export const S3TablesDestinationUpdateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DataFreshnessInSeconds: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    }).annotate({ identifier: "S3TablesDestinationUpdateInput" }),
);

export type S3TablesDestinationUpdateInput =
  typeof S3TablesDestinationUpdateInput.Type;

export const ScalingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("UNIFORM_SCALING").annotate({ identifier: "ScalingType" }),
);

export type ScalingType = typeof ScalingType.Type;

export const WarmThroughputObject = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetMiBps: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CurrentMiBps: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "WarmThroughputObject" }),
);

export type WarmThroughputObject = typeof WarmThroughputObject.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ChannelEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("KMS").annotate({ identifier: "ChannelEncryptionType" }),
);

export type ChannelEncryptionType = typeof ChannelEncryptionType.Type;

export const ChannelId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ChannelId",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ChannelId = typeof ChannelId.Type;

export const ChannelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("UPDATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ChannelStatus" }),
);

export type ChannelStatus = typeof ChannelStatus.Type;

export const ChannelStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ChannelStatusReason",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ChannelStatusReason = typeof ChannelStatusReason.Type;

export const StreamMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PROVISIONED"),
    Schema.Literal("ON_DEMAND"),
  ]).annotate({ identifier: "StreamMode" }),
);

export type StreamMode = typeof StreamMode.Type;

export const MinimumThroughputBillingCommitmentOutputStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
      Schema.Literal("ENABLED_UNTIL_EARLIEST_ALLOWED_END"),
    ]).annotate({
      identifier: "MinimumThroughputBillingCommitmentOutputStatus",
    }),
  );

export type MinimumThroughputBillingCommitmentOutputStatus =
  typeof MinimumThroughputBillingCommitmentOutputStatus.Type;

export const StreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("UPDATING"),
  ]).annotate({ identifier: "StreamStatus" }),
);

export type StreamStatus = typeof StreamStatus.Type;

export const ConsumerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("ACTIVE"),
  ]).annotate({ identifier: "ConsumerStatus" }),
);

export type ConsumerStatus = typeof ConsumerStatus.Type;

export const ChannelDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("S3"), Schema.Literal("S3_TABLES")]).annotate({
    identifier: "ChannelDestinationType",
  }),
);

export type ChannelDestinationType = typeof ChannelDestinationType.Type;

export const ShardFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AFTER_SHARD_ID"),
    Schema.Literal("AT_TRIM_HORIZON"),
    Schema.Literal("FROM_TRIM_HORIZON"),
    Schema.Literal("AT_LATEST"),
    Schema.Literal("AT_TIMESTAMP"),
    Schema.Literal("FROM_TIMESTAMP"),
  ]).annotate({ identifier: "ShardFilterType" }),
);

export type ShardFilterType = typeof ShardFilterType.Type;

export const MinimumThroughputBillingCommitmentInputStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
    ]).annotate({
      identifier: "MinimumThroughputBillingCommitmentInputStatus",
    }),
  );

export type MinimumThroughputBillingCommitmentInputStatus =
  typeof MinimumThroughputBillingCommitmentInputStatus.Type;

export const RecordFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GSR_JSON"),
    Schema.Literal("JSON"),
    Schema.Literal("STRING"),
    Schema.Literal("BYTE_ARRAY"),
  ]).annotate({ identifier: "RecordFormatType" }),
);

export type RecordFormatType = typeof RecordFormatType.Type;

export const GSRSchemaARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_10.annotate({ identifier: "GSRSchemaARN" }),
  ),
);

export type GSRSchemaARN = typeof GSRSchemaARN.Type;

export const BucketARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_11.annotate({ identifier: "BucketARN" }),
  ),
);

export type BucketARN = typeof BucketARN.Type;

export const ExpectedBucketOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_12.annotate({ identifier: "ExpectedBucketOwner" }),
  ),
);

export type ExpectedBucketOwner = typeof ExpectedBucketOwner.Type;

export const S3ErrorOutputPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_13.annotate({ identifier: "S3ErrorOutputPrefix" }),
  ),
);

export type S3ErrorOutputPrefix = typeof S3ErrorOutputPrefix.Type;

export const S3OutputKeyTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_14.annotate({ identifier: "S3OutputKeyTemplate" }),
  ),
);

export type S3OutputKeyTemplate = typeof S3OutputKeyTemplate.Type;

export const S3StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("INTELLIGENT_TIERING"),
    Schema.Literal("GLACIER_IR"),
  ]).annotate({ identifier: "S3StorageClass" }),
);

export type S3StorageClass = typeof S3StorageClass.Type;

export const S3CompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("GZIP"),
    Schema.Literal("ZSTD"),
  ]).annotate({ identifier: "S3CompressionType" }),
);

export type S3CompressionType = typeof S3CompressionType.Type;

export const TableBucketARN = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_15.annotate({ identifier: "TableBucketARN" }),
  ),
);

export type TableBucketARN = typeof TableBucketARN.Type;

export const S3TablesNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_16.annotate({ identifier: "S3TablesNamespace" }),
  ),
);

export type S3TablesNamespace = typeof S3TablesNamespace.Type;

export const S3TablesTableName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_16.annotate({ identifier: "S3TablesTableName" }),
  ),
);

export type S3TablesTableName = typeof S3TablesTableName.Type;

export const S3TablesCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("ZSTD"),
    Schema.Literal("SNAPPY"),
  ]).annotate({ identifier: "S3TablesCompressionType" }),
);

export type S3TablesCompressionType = typeof S3TablesCompressionType.Type;

export const CloudWatchLogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_17.annotate({ identifier: "CloudWatchLogGroupName" }),
  ),
);

export type CloudWatchLogGroupName = typeof CloudWatchLogGroupName.Type;

export const CloudWatchLogStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_18.annotate({ identifier: "CloudWatchLogStreamName" }),
  ),
);

export type CloudWatchLogStreamName = typeof CloudWatchLogStreamName.Type;

export const PartitionTransform = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TIME_HOUR").annotate({ identifier: "PartitionTransform" }),
);

export type PartitionTransform = typeof PartitionTransform.Type;

export const PartitionSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_19.annotate({ identifier: "PartitionSourceName" }),
  ),
);

export type PartitionSourceName = typeof PartitionSourceName.Type;

export const UpdateShardCountOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    CurrentShardCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    TargetShardCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    StreamARN: Schema.optionalKey(StreamARN),
  }),
);

export type UpdateShardCountOutput = typeof UpdateShardCountOutput.Type;

export const StreamFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamARN: StreamARN,
    StreamCreationTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "StreamFilter" }),
);

export type StreamFilter = typeof StreamFilter.Type;

export const ChannelStreamIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamARN: StreamARN,
    StreamCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ChannelStreamIdentifier" }),
);

export type ChannelStreamIdentifier = typeof ChannelStreamIdentifier.Type;

export const DecreaseStreamRetentionPeriodInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StreamName: Schema.optionalKey(StreamName),
      RetentionPeriodHours: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
      StreamARN: Schema.optionalKey(StreamARN),
      StreamId: Schema.optionalKey(StreamId),
    }),
  );

export type DecreaseStreamRetentionPeriodInput =
  typeof DecreaseStreamRetentionPeriodInput.Type;

export const DeleteStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    EnforceConsumerDeletion: Schema.optionalKey(Schema.Boolean),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type DeleteStreamInput = typeof DeleteStreamInput.Type;

export const DescribeStreamSummaryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type DescribeStreamSummaryInput = typeof DescribeStreamSummaryInput.Type;

export const IncreaseStreamRetentionPeriodInput =
  DecreaseStreamRetentionPeriodInput;

export type IncreaseStreamRetentionPeriodInput =
  typeof IncreaseStreamRetentionPeriodInput.Type;

export const UpdateMaxRecordSizeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
    MaxRecordSizeInKiB: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1024).annotate({
        expected: "a value greater than or equal to 1024",
      }),
      Schema.isLessThanOrEqualTo(10240).annotate({
        expected: "a value less than or equal to 10240",
      }),
    ),
  }),
);

export type UpdateMaxRecordSizeInput = typeof UpdateMaxRecordSizeInput.Type;

export const UpdateStreamWarmThroughputInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StreamARN: Schema.optionalKey(StreamARN),
      StreamName: Schema.optionalKey(StreamName),
      StreamId: Schema.optionalKey(StreamId),
      WarmThroughputMiBps: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }),
);

export type UpdateStreamWarmThroughputInput =
  typeof UpdateStreamWarmThroughputInput.Type;

export const UpdateStreamRecordDistributionStrategyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StreamARN: StreamARN,
      StreamId: Schema.optionalKey(StreamId),
      RecordDistributionStrategy: RecordDistributionStrategy,
    }),
  );

export type UpdateStreamRecordDistributionStrategyInput =
  typeof UpdateStreamRecordDistributionStrategyInput.Type;

export const DeleteChannelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelARN: ChannelARN,
  }),
);

export type DeleteChannelInput = typeof DeleteChannelInput.Type;

export const DescribeChannelInput = DeleteChannelInput;

export type DescribeChannelInput = typeof DescribeChannelInput.Type;

export const DeleteResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceARN,
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type DeleteResourcePolicyInput = typeof DeleteResourcePolicyInput.Type;

export const GetResourcePolicyInput = DeleteResourcePolicyInput;

export type GetResourcePolicyInput = typeof GetResourcePolicyInput.Type;

export const ListTagsForResourceInput = DeleteResourcePolicyInput;

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const PutResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: ResourceARN,
    StreamId: Schema.optionalKey(StreamId),
    Policy: Schema.String,
  }),
);

export type PutResourcePolicyInput = typeof PutResourcePolicyInput.Type;

export const DeregisterStreamConsumerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StreamARN: Schema.optionalKey(StreamARN),
      ConsumerName: Schema.optionalKey(ConsumerName),
      ConsumerARN: Schema.optionalKey(ConsumerARN),
      StreamId: Schema.optionalKey(StreamId),
    }),
);

export type DeregisterStreamConsumerInput =
  typeof DeregisterStreamConsumerInput.Type;

export const DescribeStreamConsumerInput = DeregisterStreamConsumerInput;

export type DescribeStreamConsumerInput =
  typeof DescribeStreamConsumerInput.Type;

export const DescribeStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    ExclusiveStartShardId: Schema.optionalKey(ShardId),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type DescribeStreamInput = typeof DescribeStreamInput.Type;

export const MergeShardsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    ShardToMerge: ShardId,
    AdjacentShardToMerge: ShardId,
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type MergeShardsInput = typeof MergeShardsInput.Type;

export const DisableEnhancedMonitoringInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StreamName: Schema.optionalKey(StreamName),
      ShardLevelMetrics: Schema.Array(MetricsName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(7).annotate({
          expected: "a value with a length of at most 7",
        }),
      ),
      StreamARN: Schema.optionalKey(StreamARN),
      StreamId: Schema.optionalKey(StreamId),
    }),
);

export type DisableEnhancedMonitoringInput =
  typeof DisableEnhancedMonitoringInput.Type;

export const EnhancedMonitoringOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    CurrentShardLevelMetrics: Schema.optionalKey(
      Schema.Array(MetricsName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(7).annotate({
          expected: "a value with a length of at most 7",
        }),
      ),
    ),
    DesiredShardLevelMetrics: Schema.optionalKey(
      Schema.Array(MetricsName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(7).annotate({
          expected: "a value with a length of at most 7",
        }),
      ),
    ),
    StreamARN: Schema.optionalKey(StreamARN),
  }),
);

export type EnhancedMonitoringOutput = typeof EnhancedMonitoringOutput.Type;

export const EnableEnhancedMonitoringInput = DisableEnhancedMonitoringInput;

export type EnableEnhancedMonitoringInput =
  typeof EnableEnhancedMonitoringInput.Type;

export const EnhancedMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ShardLevelMetrics: Schema.optionalKey(
      Schema.Array(MetricsName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(7).annotate({
          expected: "a value with a length of at most 7",
        }),
      ),
    ),
  }).annotate({ identifier: "EnhancedMetrics" }),
);

export type EnhancedMetrics = typeof EnhancedMetrics.Type;

export const GetRecordsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ShardIterator: ShardIterator,
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetRecordsInput = typeof GetRecordsInput.Type;

export const GetShardIteratorOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ShardIterator: Schema.optionalKey(ShardIterator),
  }),
);

export type GetShardIteratorOutput = typeof GetShardIteratorOutput.Type;

export const GetShardIteratorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    ShardId: ShardId,
    ShardIteratorType: ShardIteratorType,
    StartingSequenceNumber: Schema.optionalKey(SequenceNumber),
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetShardIteratorInput = typeof GetShardIteratorInput.Type;

export const PutRecordsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SequenceNumber: Schema.optionalKey(SequenceNumber),
    ShardId: Schema.optionalKey(ShardId),
    ErrorCode: Schema.optionalKey(Schema.String),
    ErrorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PutRecordsResultEntry" }),
);

export type PutRecordsResultEntry = typeof PutRecordsResultEntry.Type;

export const StartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: ShardIteratorType,
    SequenceNumber: Schema.optionalKey(SequenceNumber),
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "StartingPosition" }),
);

export type StartingPosition = typeof StartingPosition.Type;

export const SequenceNumberRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StartingSequenceNumber: SequenceNumber,
    EndingSequenceNumber: Schema.optionalKey(SequenceNumber),
  }).annotate({ identifier: "SequenceNumberRange" }),
);

export type SequenceNumberRange = typeof SequenceNumberRange.Type;

export const ListStreamConsumersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamARN: StreamARN,
    NextToken: Schema.optionalKey(NextToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    StreamCreationTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type ListStreamConsumersInput = typeof ListStreamConsumersInput.Type;

export const ListStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    ExclusiveStartStreamName: Schema.optionalKey(StreamName),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListStreamsInput = typeof ListStreamsInput.Type;

export const ListTagsForStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    ExclusiveStartTagKey: Schema.optionalKey(TagKey),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type ListTagsForStreamInput = typeof ListTagsForStreamInput.Type;

export const RemoveTagsFromStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    TagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type RemoveTagsFromStreamInput = typeof RemoveTagsFromStreamInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
    ResourceARN: ResourceARN,
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const PutRecordInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    Data: Data,
    PartitionKey: Schema.optionalKey(PartitionKey),
    ExplicitHashKey: Schema.optionalKey(HashKey),
    SequenceNumberForOrdering: Schema.optionalKey(SequenceNumber),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type PutRecordInput = typeof PutRecordInput.Type;

export const SplitShardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    ShardToSplit: ShardId,
    NewStartingHashKey: HashKey,
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type SplitShardInput = typeof SplitShardInput.Type;

export const PutRecordsRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Data: Data,
    ExplicitHashKey: Schema.optionalKey(HashKey),
    PartitionKey: Schema.optionalKey(PartitionKey),
  }).annotate({ identifier: "PutRecordsRequestEntry" }),
);

export type PutRecordsRequestEntry = typeof PutRecordsRequestEntry.Type;

export const HashKeyRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StartingHashKey: HashKey,
    EndingHashKey: HashKey,
  }).annotate({ identifier: "HashKeyRange" }),
);

export type HashKeyRange = typeof HashKeyRange.Type;

export const PutRecordOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ShardId: ShardId,
    SequenceNumber: SequenceNumber,
    EncryptionType: Schema.optionalKey(EncryptionType),
  }),
);

export type PutRecordOutput = typeof PutRecordOutput.Type;

export const Record1 = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SequenceNumber: SequenceNumber,
    ApproximateArrivalTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Data: Data,
    PartitionKey: Schema.optionalKey(PartitionKey),
    EncryptionType: Schema.optionalKey(EncryptionType),
  }).annotate({ identifier: "Record" }),
);

export type Record1 = typeof Record1.Type;

export const StartStreamEncryptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    EncryptionType: EncryptionType,
    KeyId: KeyId,
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type StartStreamEncryptionInput = typeof StartStreamEncryptionInput.Type;

export const StopStreamEncryptionInput = StartStreamEncryptionInput;

export type StopStreamEncryptionInput = typeof StopStreamEncryptionInput.Type;

export const UpdateShardCountInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    TargetShardCount: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ScalingType: ScalingType,
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type UpdateShardCountInput = typeof UpdateShardCountInput.Type;

export const UpdateStreamWarmThroughputOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      StreamARN: Schema.optionalKey(StreamARN),
      StreamName: Schema.optionalKey(StreamName),
      WarmThroughput: Schema.optionalKey(WarmThroughputObject),
    }),
  );

export type UpdateStreamWarmThroughputOutput =
  typeof UpdateStreamWarmThroughputOutput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, TagValue).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ChannelEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EncryptionType: ChannelEncryptionType,
      KeyId: KeyId,
    }).annotate({ identifier: "ChannelEncryptionConfiguration" }),
);

export type ChannelEncryptionConfiguration =
  typeof ChannelEncryptionConfiguration.Type;

export const StreamModeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamMode: StreamMode,
  }).annotate({ identifier: "StreamModeDetails" }),
);

export type StreamModeDetails = typeof StreamModeDetails.Type;

export const MinimumThroughputBillingCommitmentOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: MinimumThroughputBillingCommitmentOutputStatus,
      StartedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EndedAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      EarliestAllowedEndAt: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "MinimumThroughputBillingCommitmentOutput" }),
  );

export type MinimumThroughputBillingCommitmentOutput =
  typeof MinimumThroughputBillingCommitmentOutput.Type;

export const ConsumerDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConsumerName: ConsumerName,
    ConsumerARN: ConsumerARN,
    ConsumerStatus: ConsumerStatus,
    ConsumerCreationTimestamp: Schema.Number.annotate({
      format: "double",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    StreamARN: StreamARN,
  }).annotate({ identifier: "ConsumerDescription" }),
);

export type ConsumerDescription = typeof ConsumerDescription.Type;

export const Consumer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConsumerName: ConsumerName,
    ConsumerARN: ConsumerARN,
    ConsumerStatus: ConsumerStatus,
    ConsumerCreationTimestamp: Schema.Number.annotate({
      format: "double",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  }).annotate({ identifier: "Consumer" }),
);

export type Consumer = typeof Consumer.Type;

export const ShardFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: ShardFilterType,
    ShardId: Schema.optionalKey(ShardId),
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ShardFilter" }),
);

export type ShardFilter = typeof ShardFilter.Type;

export const MinimumThroughputBillingCommitmentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: MinimumThroughputBillingCommitmentInputStatus,
    }).annotate({ identifier: "MinimumThroughputBillingCommitmentInput" }),
  );

export type MinimumThroughputBillingCommitmentInput =
  typeof MinimumThroughputBillingCommitmentInput.Type;

export const RecordConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RecordFormatType: RecordFormatType,
    GSRSchemaARN: Schema.optionalKey(GSRSchemaARN),
  }).annotate({ identifier: "RecordConfiguration" }),
);

export type RecordConfiguration = typeof RecordConfiguration.Type;

export const DeadLetterQueueS3Configuration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BucketARN: BucketARN,
      ExpectedBucketOwner: ExpectedBucketOwner,
      ErrorOutputPrefix: Schema.optionalKey(S3ErrorOutputPrefix),
    }).annotate({ identifier: "DeadLetterQueueS3Configuration" }),
);

export type DeadLetterQueueS3Configuration =
  typeof DeadLetterQueueS3Configuration.Type;

export const S3StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BucketARN: BucketARN,
    ExpectedBucketOwner: ExpectedBucketOwner,
    OutputKeyTemplate: Schema.optionalKey(S3OutputKeyTemplate),
    StorageClass: Schema.optionalKey(S3StorageClass),
    CompressionType: S3CompressionType,
  }).annotate({ identifier: "S3StorageConfiguration" }),
);

export type S3StorageConfiguration = typeof S3StorageConfiguration.Type;

export const CloudWatchLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    LogGroupName: Schema.optionalKey(CloudWatchLogGroupName),
    LogStreamName: Schema.optionalKey(CloudWatchLogStreamName),
  }).annotate({ identifier: "CloudWatchLogs" }),
);

export type CloudWatchLogs = typeof CloudWatchLogs.Type;

export const CloudWatchLogsUpdateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    LogGroupName: Schema.optionalKey(CloudWatchLogGroupName),
    LogStreamName: Schema.optionalKey(CloudWatchLogStreamName),
  }).annotate({ identifier: "CloudWatchLogsUpdateInput" }),
);

export type CloudWatchLogsUpdateInput = typeof CloudWatchLogsUpdateInput.Type;

export const PartitionField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Transform: PartitionTransform,
    SourceName: PartitionSourceName,
  }).annotate({ identifier: "PartitionField" }),
);

export type PartitionField = typeof PartitionField.Type;

export const ListChannelsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamFilter: Schema.optionalKey(
      Schema.Array(StreamFilter).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListChannelsInput = typeof ListChannelsInput.Type;

export const ChannelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelName: ChannelName,
    ChannelARN: ChannelARN,
    ChannelId: ChannelId,
    ChannelStatus: ChannelStatus,
    ChannelStatusReason: Schema.optionalKey(ChannelStatusReason),
    ChannelCreationTimestamp: Schema.Number.annotate({
      format: "double",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ChannelDestinationType: ChannelDestinationType,
    Streams: Schema.Array(ChannelStreamIdentifier).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
  }).annotate({ identifier: "ChannelSummary" }),
);

export type ChannelSummary = typeof ChannelSummary.Type;

export const PutRecordsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailedRecordCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Records: Schema.Array(PutRecordsResultEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(500).annotate({
        expected: "a value with a length of at most 500",
      }),
    ),
    EncryptionType: Schema.optionalKey(EncryptionType),
  }),
);

export type PutRecordsOutput = typeof PutRecordsOutput.Type;

export const SubscribeToShardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConsumerARN: ConsumerARN,
    StreamId: Schema.optionalKey(StreamId),
    ShardId: ShardId,
    StartingPosition: StartingPosition,
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type SubscribeToShardInput = typeof SubscribeToShardInput.Type;

export const PutRecordsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Records: Schema.Array(PutRecordsRequestEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(500).annotate({
        expected: "a value with a length of at most 500",
      }),
    ),
    StreamName: Schema.optionalKey(StreamName),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
    DryRun: Schema.optionalKey(Schema.Boolean),
  }),
);

export type PutRecordsInput = typeof PutRecordsInput.Type;

export const ChildShard = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ShardId: ShardId,
    ParentShards: Schema.Array(ShardId),
    HashKeyRange: HashKeyRange,
  }).annotate({ identifier: "ChildShard" }),
);

export type ChildShard = typeof ChildShard.Type;

export const Shard = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ShardId: ShardId,
    ParentShardId: Schema.optionalKey(ShardId),
    AdjacentParentShardId: Schema.optionalKey(ShardId),
    HashKeyRange: HashKeyRange,
    SequenceNumberRange: SequenceNumberRange,
  }).annotate({ identifier: "Shard" }),
);

export type Shard = typeof Shard.Type;

export const AddTagsToStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    Tags: TagMap,
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type AddTagsToStreamInput = typeof AddTagsToStreamInput.Type;

export const RegisterStreamConsumerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StreamARN: StreamARN,
      ConsumerName: ConsumerName,
      StreamId: Schema.optionalKey(StreamId),
      Tags: Schema.optionalKey(TagMap),
    }),
);

export type RegisterStreamConsumerInput =
  typeof RegisterStreamConsumerInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: TagMap,
    ResourceARN: ResourceARN,
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const ListTagsForStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: Schema.Array(Tag).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
    HasMoreTags: Schema.Boolean,
  }),
);

export type ListTagsForStreamOutput = typeof ListTagsForStreamOutput.Type;

export const CreateStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: StreamName,
    ShardCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    StreamModeDetails: Schema.optionalKey(StreamModeDetails),
    Tags: Schema.optionalKey(TagMap),
    WarmThroughputMiBps: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    MaxRecordSizeInKiB: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema.isLessThanOrEqualTo(10240).annotate({
          expected: "a value less than or equal to 10240",
        }),
      ),
    ),
    RecordDistributionStrategy: Schema.optionalKey(RecordDistributionStrategy),
  }),
);

export type CreateStreamInput = typeof CreateStreamInput.Type;

export const UpdateStreamModeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamARN: StreamARN,
    StreamId: Schema.optionalKey(StreamId),
    StreamModeDetails: StreamModeDetails,
    WarmThroughputMiBps: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UpdateStreamModeInput = typeof UpdateStreamModeInput.Type;

export const StreamDescriptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: StreamName,
    StreamARN: StreamARN,
    StreamId: Schema.optionalKey(StreamId),
    StreamStatus: StreamStatus,
    StreamModeDetails: Schema.optionalKey(StreamModeDetails),
    RetentionPeriodHours: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    StreamCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EnhancedMonitoring: Schema.Array(EnhancedMetrics),
    EncryptionType: Schema.optionalKey(EncryptionType),
    KeyId: Schema.optionalKey(KeyId),
    OpenShardCount: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    ConsumerCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    WarmThroughput: Schema.optionalKey(WarmThroughputObject),
    MaxRecordSizeInKiB: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
        Schema.isLessThanOrEqualTo(10240).annotate({
          expected: "a value less than or equal to 10240",
        }),
      ),
    ),
    ChannelCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    RecordDistributionStrategy: Schema.optionalKey(RecordDistributionStrategy),
  }).annotate({ identifier: "StreamDescriptionSummary" }),
);

export type StreamDescriptionSummary = typeof StreamDescriptionSummary.Type;

export const StreamSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: StreamName,
    StreamARN: StreamARN,
    StreamStatus: StreamStatus,
    StreamModeDetails: Schema.optionalKey(StreamModeDetails),
    StreamCreationTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "StreamSummary" }),
);

export type StreamSummary = typeof StreamSummary.Type;

export const DescribeAccountSettingsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MinimumThroughputBillingCommitment: Schema.optionalKey(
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
    Schema.Struct({
      ConsumerDescription: ConsumerDescription,
    }),
);

export type DescribeStreamConsumerOutput =
  typeof DescribeStreamConsumerOutput.Type;

export const ListStreamConsumersOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Consumers: Schema.optionalKey(Schema.Array(Consumer)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListStreamConsumersOutput = typeof ListStreamConsumersOutput.Type;

export const RegisterStreamConsumerOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Consumer: Consumer,
    }),
);

export type RegisterStreamConsumerOutput =
  typeof RegisterStreamConsumerOutput.Type;

export const ListShardsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: Schema.optionalKey(StreamName),
    NextToken: Schema.optionalKey(NextToken),
    ExclusiveStartShardId: Schema.optionalKey(ShardId),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
    StreamCreationTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ShardFilter: Schema.optionalKey(ShardFilter),
    StreamARN: Schema.optionalKey(StreamARN),
    StreamId: Schema.optionalKey(StreamId),
  }),
);

export type ListShardsInput = typeof ListShardsInput.Type;

export const UpdateAccountSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MinimumThroughputBillingCommitment: MinimumThroughputBillingCommitmentInput,
  }),
);

export type UpdateAccountSettingsInput = typeof UpdateAccountSettingsInput.Type;

export const ChannelStreamConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamARN: StreamARN,
    RecordConfiguration: RecordConfiguration,
  }).annotate({ identifier: "ChannelStreamConfiguration" }),
);

export type ChannelStreamConfiguration = typeof ChannelStreamConfiguration.Type;

export const ChannelStreamDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamARN: StreamARN,
    StreamCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    RecordConfiguration: RecordConfiguration,
  }).annotate({ identifier: "ChannelStreamDescription" }),
);

export type ChannelStreamDescription = typeof ChannelStreamDescription.Type;

export const S3DestinationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DataFreshnessInSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    DeadLetterQueueS3Configuration: Schema.optionalKey(
      DeadLetterQueueS3Configuration,
    ),
    StorageConfiguration: S3StorageConfiguration,
  }).annotate({ identifier: "S3DestinationConfiguration" }),
);

export type S3DestinationConfiguration = typeof S3DestinationConfiguration.Type;

export const S3DestinationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DataFreshnessInSeconds: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration,
    StorageConfiguration: S3StorageConfiguration,
  }).annotate({ identifier: "S3DestinationDescription" }),
);

export type S3DestinationDescription = typeof S3DestinationDescription.Type;

export const ChannelLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      CloudWatchLogs: CloudWatchLogs,
    }).annotate({ identifier: "ChannelLoggingConfiguration" }),
);

export type ChannelLoggingConfiguration =
  typeof ChannelLoggingConfiguration.Type;

export const ChannelLoggingUpdateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CloudWatchLogs: CloudWatchLogsUpdateInput,
  }).annotate({ identifier: "ChannelLoggingUpdateInput" }),
);

export type ChannelLoggingUpdateInput = typeof ChannelLoggingUpdateInput.Type;

export const PartitionSpec = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PartitionFields: Schema.Array(PartitionField).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  }).annotate({ identifier: "PartitionSpec" }),
);

export type PartitionSpec = typeof PartitionSpec.Type;

export const ListChannelsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelSummaries: Schema.Array(ChannelSummary),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListChannelsOutput = typeof ListChannelsOutput.Type;

export const GetRecordsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Records: Schema.Array(Record1),
    NextShardIterator: Schema.optionalKey(ShardIterator),
    MillisBehindLatest: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ChildShards: Schema.optionalKey(Schema.Array(ChildShard)),
  }),
);

export type GetRecordsOutput = typeof GetRecordsOutput.Type;

export const SubscribeToShardEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Records: Schema.Array(Record1),
    ContinuationSequenceNumber: SequenceNumber,
    MillisBehindLatest: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    ChildShards: Schema.optionalKey(Schema.Array(ChildShard)),
  }).annotate({ identifier: "SubscribeToShardEvent" }),
);

export type SubscribeToShardEvent = typeof SubscribeToShardEvent.Type;

export const ListShardsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Shards: Schema.optionalKey(Schema.Array(Shard)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListShardsOutput = typeof ListShardsOutput.Type;

export const StreamDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamName: StreamName,
    StreamARN: StreamARN,
    StreamStatus: StreamStatus,
    StreamModeDetails: Schema.optionalKey(StreamModeDetails),
    Shards: Schema.Array(Shard),
    HasMoreShards: Schema.Boolean,
    RetentionPeriodHours: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
    StreamCreationTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EnhancedMonitoring: Schema.Array(EnhancedMetrics),
    EncryptionType: Schema.optionalKey(EncryptionType),
    KeyId: Schema.optionalKey(KeyId),
  }).annotate({ identifier: "StreamDescription" }),
);

export type StreamDescription = typeof StreamDescription.Type;

export const DescribeStreamSummaryOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StreamDescriptionSummary: StreamDescriptionSummary,
    }),
);

export type DescribeStreamSummaryOutput =
  typeof DescribeStreamSummaryOutput.Type;

export const ListStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamNames: Schema.Array(StreamName),
    HasMoreStreams: Schema.Boolean,
    NextToken: Schema.optionalKey(NextToken),
    StreamSummaries: Schema.optionalKey(Schema.Array(StreamSummary)),
  }),
);

export type ListStreamsOutput = typeof ListStreamsOutput.Type;

export const UpdateChannelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelARN: ChannelARN,
    S3DestinationConfiguration: Schema.optionalKey(S3DestinationUpdateInput),
    S3TablesDestinationConfiguration: Schema.optionalKey(
      S3TablesDestinationUpdateInput,
    ),
    LoggingConfiguration: Schema.optionalKey(ChannelLoggingUpdateInput),
  }),
);

export type UpdateChannelInput = typeof UpdateChannelInput.Type;

export const S3TablesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableBucketARN: TableBucketARN,
    Namespace: S3TablesNamespace,
    TableName: S3TablesTableName,
    CompressionType: S3TablesCompressionType,
    PartitionSpec: Schema.optionalKey(PartitionSpec),
  }).annotate({ identifier: "S3TablesConfiguration" }),
);

export type S3TablesConfiguration = typeof S3TablesConfiguration.Type;

export const DescribeStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamDescription: StreamDescription,
  }),
);

export type DescribeStreamOutput = typeof DescribeStreamOutput.Type;

export const S3TablesDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DataFreshnessInSeconds: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration,
      S3TablesConfigurationList: Schema.Array(S3TablesConfiguration).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
    }).annotate({ identifier: "S3TablesDestinationConfiguration" }),
  );

export type S3TablesDestinationConfiguration =
  typeof S3TablesDestinationConfiguration.Type;

export const S3TablesDestinationDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DataFreshnessInSeconds: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
      DeadLetterQueueS3Configuration: DeadLetterQueueS3Configuration,
      S3TablesConfigurationList: Schema.Array(S3TablesConfiguration).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10000).annotate({
          expected: "a value with a length of at most 10000",
        }),
      ),
    }).annotate({ identifier: "S3TablesDestinationDescription" }),
);

export type S3TablesDestinationDescription =
  typeof S3TablesDestinationDescription.Type;

export const CreateChannelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelName: ChannelName,
    ServiceExecutionRoleARN: RoleARN,
    StreamConfigurationList: Schema.Array(ChannelStreamConfiguration).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
    S3DestinationConfiguration: Schema.optionalKey(S3DestinationConfiguration),
    S3TablesDestinationConfiguration: Schema.optionalKey(
      S3TablesDestinationConfiguration,
    ),
    EncryptionConfiguration: Schema.optionalKey(ChannelEncryptionConfiguration),
    Tags: Schema.optionalKey(TagMap),
    LoggingConfiguration: Schema.optionalKey(ChannelLoggingConfiguration),
  }),
);

export type CreateChannelInput = typeof CreateChannelInput.Type;

export const ChannelDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelName: ChannelName,
    ChannelARN: ChannelARN,
    ChannelId: ChannelId,
    ChannelStatus: ChannelStatus,
    ChannelStatusReason: Schema.optionalKey(ChannelStatusReason),
    ChannelCreationTimestamp: Schema.Number.annotate({
      format: "double",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ServiceExecutionRoleARN: RoleARN,
    StreamConfigurationList: Schema.Array(ChannelStreamDescription).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
    S3DestinationConfiguration: Schema.optionalKey(S3DestinationDescription),
    S3TablesDestinationConfiguration: Schema.optionalKey(
      S3TablesDestinationDescription,
    ),
    EncryptionConfiguration: Schema.optionalKey(ChannelEncryptionConfiguration),
    LoggingConfiguration: ChannelLoggingConfiguration,
  }).annotate({ identifier: "ChannelDescription" }),
);

export type ChannelDescription = typeof ChannelDescription.Type;

export const CreateChannelOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ChannelDescription: ChannelDescription,
  }),
);

export type CreateChannelOutput = typeof CreateChannelOutput.Type;

export const DescribeChannelOutput = CreateChannelOutput;

export type DescribeChannelOutput = typeof DescribeChannelOutput.Type;

export const UpdateChannelOutput = CreateChannelOutput;

export type UpdateChannelOutput = typeof UpdateChannelOutput.Type;
