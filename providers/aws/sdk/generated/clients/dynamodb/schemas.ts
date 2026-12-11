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
    new globalThis.RegExp("^[A-Za-z0-9][-A-Za-z0-9_.]{0,126}[A-Za-z0-9]$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^\\$]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([0-9a-f]{16})+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[,;:|\\t ]$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\x20-\\x21\\x23-\\x2B\\x2D-\\x7E]*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

export const InternalServerError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
  }),
);

export type InternalServerError = {
  readonly message?: typeof Schema.String.Type;
};

export const ResourceNotFoundException = InternalServerError;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidEndpointException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type InvalidEndpointException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ItemCollectionSizeLimitExceededException = InternalServerError;

export type ItemCollectionSizeLimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const ReplicatedWriteConflictException = InternalServerError;

export type ReplicatedWriteConflictException = {
  readonly message?: typeof Schema.String.Type;
};

export const BackupInUseException = InternalServerError;

export type BackupInUseException = {
  readonly message?: typeof Schema.String.Type;
};

export const ContinuousBackupsUnavailableException = InternalServerError;

export type ContinuousBackupsUnavailableException = {
  readonly message?: typeof Schema.String.Type;
};

export const LimitExceededException = InternalServerError;

export type LimitExceededException = {
  readonly message?: typeof Schema.String.Type;
};

export const TableInUseException = InternalServerError;

export type TableInUseException = {
  readonly message?: typeof Schema.String.Type;
};

export const TableNotFoundException = InternalServerError;

export type TableNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const GlobalTableAlreadyExistsException = InternalServerError;

export type GlobalTableAlreadyExistsException = {
  readonly message?: typeof Schema.String.Type;
};

export const ResourceInUseException = InternalServerError;

export type ResourceInUseException = {
  readonly message?: typeof Schema.String.Type;
};

export const BackupNotFoundException = InternalServerError;

export type BackupNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const TransactionConflictException = InternalServerError;

export type TransactionConflictException = {
  readonly message?: typeof Schema.String.Type;
};

export const PolicyNotFoundException = InternalServerError;

export type PolicyNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const DescribeEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
);

export type DescribeEndpointsRequest = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Never.Type>
>;

export const ExportNotFoundException = InternalServerError;

export type ExportNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const GlobalTableNotFoundException = InternalServerError;

export type GlobalTableNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const ImportNotFoundException = InternalServerError;

export type ImportNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const DescribeLimitsInput = DescribeEndpointsRequest;

export type DescribeLimitsInput = Readonly<
  Record<typeof Schema.String.Type, typeof Schema.Never.Type>
>;

export const DescribeLimitsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountMaxReadCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AccountMaxWriteCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    TableMaxReadCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    TableMaxWriteCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type DescribeLimitsOutput = {
  readonly AccountMaxReadCapacityUnits?: typeof Schema.Number.Type;
  readonly AccountMaxWriteCapacityUnits?: typeof Schema.Number.Type;
  readonly TableMaxReadCapacityUnits?: typeof Schema.Number.Type;
  readonly TableMaxWriteCapacityUnits?: typeof Schema.Number.Type;
};

export const DuplicateItemException = InternalServerError;

export type DuplicateItemException = {
  readonly message?: typeof Schema.String.Type;
};

export const IdempotentParameterMismatchException = InvalidEndpointException;

export type IdempotentParameterMismatchException = {
  readonly Message?: typeof Schema.String.Type;
};

export const TransactionInProgressException = InvalidEndpointException;

export type TransactionInProgressException = {
  readonly Message?: typeof Schema.String.Type;
};

export const ExportConflictException = InternalServerError;

export type ExportConflictException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidExportTimeException = InternalServerError;

export type InvalidExportTimeException = {
  readonly message?: typeof Schema.String.Type;
};

export const PointInTimeRecoveryUnavailableException = InternalServerError;

export type PointInTimeRecoveryUnavailableException = {
  readonly message?: typeof Schema.String.Type;
};

export const ImportConflictException = InternalServerError;

export type ImportConflictException = {
  readonly message?: typeof Schema.String.Type;
};

export const TableAlreadyExistsException = InternalServerError;

export type TableAlreadyExistsException = {
  readonly message?: typeof Schema.String.Type;
};

export const InvalidRestoreTimeException = InternalServerError;

export type InvalidRestoreTimeException = {
  readonly message?: typeof Schema.String.Type;
};

export const ReplicaAlreadyExistsException = InternalServerError;

export type ReplicaAlreadyExistsException = {
  readonly message?: typeof Schema.String.Type;
};

export const ReplicaNotFoundException = InternalServerError;

export type ReplicaNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const IndexNotFoundException = InternalServerError;

export type IndexNotFoundException = {
  readonly message?: typeof Schema.String.Type;
};

export const ReturnConsumedCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("INDEXES"),
    Schema.Literal("TOTAL"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "ReturnConsumedCapacity" }),
);

export type ReturnConsumedCapacity = "INDEXES" | "TOTAL" | "NONE";

export const ThrottlingReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    reason: Schema.optionalKey(Schema.String),
    resource: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ThrottlingReason" }),
);

export type ThrottlingReason = {
  readonly reason?: typeof Schema.String.Type;
  readonly resource?: typeof Schema.String.Type;
};

export const ReturnItemCollectionMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([Schema.Literal("SIZE"), Schema.Literal("NONE")]).annotate({
      identifier: "ReturnItemCollectionMetrics",
    }),
);

export type ReturnItemCollectionMetrics = "SIZE" | "NONE";

export const TableArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "TableArn",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type TableArn = typeof Schema.String.Type;

export const BackupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern.annotate({ identifier: "BackupName" }),
  ),
);

export type BackupName = typeof Schema.String.Type;

export const TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern.annotate({ identifier: "TableName" }),
  ),
);

export type TableName = typeof Schema.String.Type;

export const Replica = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Replica" }),
);

export type Replica = {
  readonly RegionName?: typeof Schema.String.Type;
};

export const BillingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PROVISIONED"),
    Schema.Literal("PAY_PER_REQUEST"),
  ]).annotate({ identifier: "BillingMode" }),
);

export type BillingMode = "PROVISIONED" | "PAY_PER_REQUEST";

export const ProvisionedThroughput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReadCapacityUnits: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    WriteCapacityUnits: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "ProvisionedThroughput" }),
);

export type ProvisionedThroughput = {
  readonly ReadCapacityUnits: typeof Schema.Number.Type;
  readonly WriteCapacityUnits: typeof Schema.Number.Type;
};

export const TableClass = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("STANDARD_INFREQUENT_ACCESS"),
  ]).annotate({ identifier: "TableClass" }),
);

export type TableClass = "STANDARD" | "STANDARD_INFREQUENT_ACCESS";

export const WarmThroughput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReadUnitsPerSecond: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    WriteUnitsPerSecond: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "WarmThroughput" }),
);

export type WarmThroughput = {
  readonly ReadUnitsPerSecond?: typeof Schema.Number.Type;
  readonly WriteUnitsPerSecond?: typeof Schema.Number.Type;
};

export const OnDemandThroughput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxReadRequestUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    MaxWriteRequestUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "OnDemandThroughput" }),
);

export type OnDemandThroughput = {
  readonly MaxReadRequestUnits?: typeof Schema.Number.Type;
  readonly MaxWriteRequestUnits?: typeof Schema.Number.Type;
};

export const GlobalTableSettingsReplicationMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ENABLED"),
      Schema.Literal("DISABLED"),
      Schema.Literal("ENABLED_WITH_OVERRIDES"),
    ]).annotate({ identifier: "GlobalTableSettingsReplicationMode" }),
  );

export type GlobalTableSettingsReplicationMode =
  | "ENABLED"
  | "DISABLED"
  | "ENABLED_WITH_OVERRIDES";

export const BackupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "BackupArn",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type BackupArn = typeof Schema.String.Type;

export const ConditionalOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("AND"), Schema.Literal("OR")]).annotate({
    identifier: "ConditionalOperator",
  }),
);

export type ConditionalOperator = "AND" | "OR";

export const ReturnValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NONE"),
    Schema.Literal("ALL_OLD"),
    Schema.Literal("UPDATED_OLD"),
    Schema.Literal("ALL_NEW"),
    Schema.Literal("UPDATED_NEW"),
  ]).annotate({ identifier: "ReturnValue" }),
);

export type ReturnValue =
  | "NONE"
  | "ALL_OLD"
  | "UPDATED_OLD"
  | "ALL_NEW"
  | "UPDATED_NEW";

export const ReturnValuesOnConditionCheckFailure =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([Schema.Literal("ALL_OLD"), Schema.Literal("NONE")]).annotate({
      identifier: "ReturnValuesOnConditionCheckFailure",
    }),
  );

export type ReturnValuesOnConditionCheckFailure = "ALL_OLD" | "NONE";

export const ResourceArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1283).annotate({
      identifier: "ResourceArnString",
      expected: "a string with at most 1283 code points",
    }),
  ),
);

export type ResourceArnString = typeof Schema.String.Type;

export const PolicyRevisionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "PolicyRevisionId",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type PolicyRevisionId = typeof Schema.String.Type;

export const IndexName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern.annotate({ identifier: "IndexName" }),
  ),
);

export type IndexName = typeof Schema.String.Type;

export const ContributorInsightsRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_2.annotate({ identifier: "ContributorInsightsRule" }),
  ),
);

export type ContributorInsightsRule = typeof Schema.String.Type;

export const ContributorInsightsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLING"),
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLING"),
    Schema.Literal("DISABLED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ContributorInsightsStatus" }),
);

export type ContributorInsightsStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED"
  | "FAILED";

export const FailureException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExceptionName: Schema.optionalKey(Schema.String),
    ExceptionDescription: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "FailureException" }),
);

export type FailureException = {
  readonly ExceptionName?: typeof Schema.String.Type;
  readonly ExceptionDescription?: typeof Schema.String.Type;
};

export const ContributorInsightsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCESSED_AND_THROTTLED_KEYS"),
    Schema.Literal("THROTTLED_KEYS"),
  ]).annotate({ identifier: "ContributorInsightsMode" }),
);

export type ContributorInsightsMode =
  | "ACCESSED_AND_THROTTLED_KEYS"
  | "THROTTLED_KEYS";

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Address: Schema.String,
    CachePeriodInMinutes: Schema.Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = {
  readonly Address: typeof Schema.String.Type;
  readonly CachePeriodInMinutes: typeof Schema.Number.Type;
};

export const ExportArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ExportArn",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ExportArn = typeof Schema.String.Type;

export const ImportArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ImportArn",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ImportArn = typeof Schema.String.Type;

export const StreamArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(37).annotate({
      expected: "a string with at least 37 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "StreamArn",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type StreamArn = typeof Schema.String.Type;

export const DestinationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("DISABLING"),
    Schema.Literal("DISABLED"),
    Schema.Literal("ENABLE_FAILED"),
    Schema.Literal("UPDATING"),
  ]).annotate({ identifier: "DestinationStatus" }),
);

export type DestinationStatus =
  | "ENABLING"
  | "ACTIVE"
  | "DISABLING"
  | "DISABLED"
  | "ENABLE_FAILED"
  | "UPDATING";

export const PartiQLStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      identifier: "PartiQLStatement",
      expected: "a string with at most 8192 code points",
    }),
  ),
);

export type PartiQLStatement = typeof Schema.String.Type;

export const PartiQLNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32768).annotate({
      identifier: "PartiQLNextToken",
      expected: "a string with at most 32768 code points",
    }),
  ),
);

export type PartiQLNextToken = typeof Schema.String.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "ClientRequestToken",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type ClientRequestToken = typeof Schema.String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_3.annotate({ identifier: "ClientToken" })),
);

export type ClientToken = typeof Schema.String.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_4.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof Schema.String.Type;

export const S3BucketOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_5.annotate({ identifier: "S3BucketOwner" }),
  ),
);

export type S3BucketOwner = typeof Schema.String.Type;

export const S3Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "S3Prefix",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type S3Prefix = typeof Schema.String.Type;

export const S3SseAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("AES256"), Schema.Literal("KMS")]).annotate({
    identifier: "S3SseAlgorithm",
  }),
);

export type S3SseAlgorithm = "AES256" | "KMS";

export const S3SseKmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "S3SseKmsKeyId",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type S3SseKmsKeyId = typeof Schema.String.Type;

export const ExportFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DYNAMODB_JSON"),
    Schema.Literal("ION"),
  ]).annotate({ identifier: "ExportFormat" }),
);

export type ExportFormat = "DYNAMODB_JSON" | "ION";

export const ExportType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FULL_EXPORT"),
    Schema.Literal("INCREMENTAL_EXPORT"),
  ]).annotate({ identifier: "ExportType" }),
);

export type ExportType = "FULL_EXPORT" | "INCREMENTAL_EXPORT";

export const AttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(65535).annotate({
      identifier: "AttributeName",
      expected: "a string with at most 65535 code points",
    }),
  ),
);

export type AttributeName = typeof Schema.String.Type;

export const InputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DYNAMODB_JSON"),
    Schema.Literal("ION"),
    Schema.Literal("CSV"),
  ]).annotate({ identifier: "InputFormat" }),
);

export type InputFormat = "DYNAMODB_JSON" | "ION" | "CSV";

export const InputCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GZIP"),
    Schema.Literal("ZSTD"),
    Schema.Literal("NONE"),
  ]).annotate({ identifier: "InputCompressionType" }),
);

export type InputCompressionType = "GZIP" | "ZSTD" | "NONE";

export const BackupTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("USER"),
    Schema.Literal("SYSTEM"),
    Schema.Literal("AWS_BACKUP"),
    Schema.Literal("ALL"),
  ]).annotate({ identifier: "BackupTypeFilter" }),
);

export type BackupTypeFilter = "USER" | "SYSTEM" | "AWS_BACKUP" | "ALL";

export const ImportNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(112).annotate({
      expected: "a string with at least 112 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_6.annotate({ identifier: "ImportNextToken" }),
  ),
);

export type ImportNextToken = typeof Schema.String.Type;

export const Select = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL_ATTRIBUTES"),
    Schema.Literal("ALL_PROJECTED_ATTRIBUTES"),
    Schema.Literal("SPECIFIC_ATTRIBUTES"),
    Schema.Literal("COUNT"),
  ]).annotate({ identifier: "Select" }),
);

export type Select =
  | "ALL_ATTRIBUTES"
  | "ALL_PROJECTED_ATTRIBUTES"
  | "SPECIFIC_ATTRIBUTES"
  | "COUNT";

export const VectorCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VectorSearchRequestBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    VectorWriteRequestBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "VectorCapacity" }),
);

export type VectorCapacity = {
  readonly VectorSearchRequestBytes?: typeof Schema.Number.Type;
  readonly VectorWriteRequestBytes?: typeof Schema.Number.Type;
};

export const TagKeyString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKeyString",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKeyString = typeof Schema.String.Type;

export const PointInTimeRecoverySpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PointInTimeRecoveryEnabled: Schema.Boolean,
      RecoveryPeriodInDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(35).annotate({
            expected: "a value less than or equal to 35",
          }),
        ),
      ),
    }).annotate({ identifier: "PointInTimeRecoverySpecification" }),
  );

export type PointInTimeRecoverySpecification = {
  readonly PointInTimeRecoveryEnabled: typeof Schema.Boolean.Type;
  readonly RecoveryPeriodInDays?: typeof Schema.Number.Type;
};

export const ContributorInsightsAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ENABLE"), Schema.Literal("DISABLE")]).annotate({
    identifier: "ContributorInsightsAction",
  }),
);

export type ContributorInsightsAction = "ENABLE" | "DISABLE";

export const MultiRegionConsistency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("EVENTUAL"), Schema.Literal("STRONG")]).annotate(
    { identifier: "MultiRegionConsistency" },
  ),
);

export type MultiRegionConsistency = "EVENTUAL" | "STRONG";

export const Capacity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReadCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    WriteCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "Capacity" }),
);

export type Capacity = {
  readonly ReadCapacityUnits?: typeof Schema.Number.Type;
  readonly WriteCapacityUnits?: typeof Schema.Number.Type;
  readonly CapacityUnits?: typeof Schema.Number.Type;
};

export const BackupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("DELETED"),
    Schema.Literal("AVAILABLE"),
  ]).annotate({ identifier: "BackupStatus" }),
);

export type BackupStatus = "CREATING" | "DELETED" | "AVAILABLE";

export const BackupType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("USER"),
    Schema.Literal("SYSTEM"),
    Schema.Literal("AWS_BACKUP"),
  ]).annotate({ identifier: "BackupType" }),
);

export type BackupType = "USER" | "SYSTEM" | "AWS_BACKUP";

export const GlobalTableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("DELETING"),
    Schema.Literal("UPDATING"),
  ]).annotate({ identifier: "GlobalTableStatus" }),
);

export type GlobalTableStatus = "CREATING" | "ACTIVE" | "DELETING" | "UPDATING";

export const KeySchemaAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "KeySchemaAttributeName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type KeySchemaAttributeName = typeof Schema.String.Type;

export const ScalarAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("S"),
    Schema.Literal("N"),
    Schema.Literal("B"),
  ]).annotate({ identifier: "ScalarAttributeType" }),
);

export type ScalarAttributeType = "S" | "N" | "B";

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("HASH"), Schema.Literal("RANGE")]).annotate({
    identifier: "KeyType",
  }),
);

export type KeyType = "HASH" | "RANGE";

export const StreamViewType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NEW_IMAGE"),
    Schema.Literal("OLD_IMAGE"),
    Schema.Literal("NEW_AND_OLD_IMAGES"),
    Schema.Literal("KEYS_ONLY"),
  ]).annotate({ identifier: "StreamViewType" }),
);

export type StreamViewType =
  | "NEW_IMAGE"
  | "OLD_IMAGE"
  | "NEW_AND_OLD_IMAGES"
  | "KEYS_ONLY";

export const SSEType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("AES256"), Schema.Literal("KMS")]).annotate({
    identifier: "SSEType",
  }),
);

export type SSEType = "AES256" | "KMS";

export const TagValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValueString",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValueString = typeof Schema.String.Type;

export const VectorDistanceFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COSINE"),
    Schema.Literal("DOT_PRODUCT"),
    Schema.Literal("EUCLIDEAN"),
  ]).annotate({ identifier: "VectorDistanceFunction" }),
);

export type VectorDistanceFunction = "COSINE" | "DOT_PRODUCT" | "EUCLIDEAN";

export const TableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("UPDATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("INACCESSIBLE_ENCRYPTION_CREDENTIALS"),
    Schema.Literal("ARCHIVING"),
    Schema.Literal("ARCHIVED"),
    Schema.Literal("REPLICATION_NOT_AUTHORIZED"),
  ]).annotate({ identifier: "TableStatus" }),
);

export type TableStatus =
  | "CREATING"
  | "UPDATING"
  | "DELETING"
  | "ACTIVE"
  | "INACCESSIBLE_ENCRYPTION_CREDENTIALS"
  | "ARCHIVING"
  | "ARCHIVED"
  | "REPLICATION_NOT_AUTHORIZED";

export const ProvisionedThroughputDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LastIncreaseDateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LastDecreaseDateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      NumberOfDecreasesToday: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ReadCapacityUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      WriteCapacityUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "ProvisionedThroughputDescription" }),
  );

export type ProvisionedThroughputDescription = {
  readonly LastIncreaseDateTime?: typeof Schema.Number.Type;
  readonly LastDecreaseDateTime?: typeof Schema.Number.Type;
  readonly NumberOfDecreasesToday?: typeof Schema.Number.Type;
  readonly ReadCapacityUnits?: typeof Schema.Number.Type;
  readonly WriteCapacityUnits?: typeof Schema.Number.Type;
};

export const TableId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_7.annotate({ identifier: "TableId" })),
);

export type TableId = typeof Schema.String.Type;

export const ContinuousBackupsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "ContinuousBackupsStatus" }),
);

export type ContinuousBackupsStatus = "ENABLED" | "DISABLED";

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("COMPLETED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = "IN_PROGRESS" | "COMPLETED" | "FAILED";

export const ReplicaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("CREATION_FAILED"),
    Schema.Literal("UPDATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("REGION_DISABLED"),
    Schema.Literal("INACCESSIBLE_ENCRYPTION_CREDENTIALS"),
    Schema.Literal("ARCHIVING"),
    Schema.Literal("ARCHIVED"),
    Schema.Literal("REPLICATION_NOT_AUTHORIZED"),
  ]).annotate({ identifier: "ReplicaStatus" }),
);

export type ReplicaStatus =
  | "CREATING"
  | "CREATION_FAILED"
  | "UPDATING"
  | "DELETING"
  | "ACTIVE"
  | "REGION_DISABLED"
  | "INACCESSIBLE_ENCRYPTION_CREDENTIALS"
  | "ARCHIVING"
  | "ARCHIVED"
  | "REPLICATION_NOT_AUTHORIZED";

export const ImportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("COMPLETED"),
    Schema.Literal("CANCELLING"),
    Schema.Literal("CANCELLED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ImportStatus" }),
);

export type ImportStatus =
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLING"
  | "CANCELLED"
  | "FAILED";

export const CloudWatchLogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "CloudWatchLogGroupArn",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type CloudWatchLogGroupArn = typeof Schema.String.Type;

export const ApproximateCreationDateTimePrecision =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("MILLISECOND"),
      Schema.Literal("MICROSECOND"),
    ]).annotate({ identifier: "ApproximateCreationDateTimePrecision" }),
  );

export type ApproximateCreationDateTimePrecision =
  | "MILLISECOND"
  | "MICROSECOND";

export const TimeToLiveStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLING"),
    Schema.Literal("DISABLING"),
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "TimeToLiveStatus" }),
);

export type TimeToLiveStatus =
  | "ENABLING"
  | "DISABLING"
  | "ENABLED"
  | "DISABLED";

export const TimeToLiveAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "TimeToLiveAttributeName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type TimeToLiveAttributeName = typeof Schema.String.Type;

export const MapAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.suspend((): Schema.Codec<AttributeValue> => AttributeValue),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).annotate({
      identifier: "MapAttributeValue",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapAttributeValue = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const ExportViewType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NEW_IMAGE"),
    Schema.Literal("NEW_AND_OLD_IMAGES"),
  ]).annotate({ identifier: "ExportViewType" }),
);

export type ExportViewType = "NEW_IMAGE" | "NEW_AND_OLD_IMAGES";

export const CreateReplicaAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.String,
  }).annotate({ identifier: "CreateReplicaAction" }),
);

export type CreateReplicaAction = {
  readonly RegionName: typeof Schema.String.Type;
};

export const DeleteReplicaAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.String,
  }).annotate({ identifier: "DeleteReplicaAction" }),
);

export type DeleteReplicaAction = {
  readonly RegionName: typeof Schema.String.Type;
};

export const AutoScalingRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_8.annotate({ identifier: "AutoScalingRoleArn" }),
  ),
);

export type AutoScalingRoleArn = typeof Schema.String.Type;

export const DeleteReplicationGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RegionName: Schema.String,
    }).annotate({ identifier: "DeleteReplicationGroupMemberAction" }),
  );

export type DeleteReplicationGroupMemberAction = {
  readonly RegionName: typeof Schema.String.Type;
};

export const CreateGlobalTableWitnessGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RegionName: Schema.String,
    }).annotate({ identifier: "CreateGlobalTableWitnessGroupMemberAction" }),
  );

export type CreateGlobalTableWitnessGroupMemberAction = {
  readonly RegionName: typeof Schema.String.Type;
};

export const DeleteGlobalTableWitnessGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RegionName: Schema.String,
    }).annotate({ identifier: "DeleteGlobalTableWitnessGroupMemberAction" }),
  );

export type DeleteGlobalTableWitnessGroupMemberAction = {
  readonly RegionName: typeof Schema.String.Type;
};

export const BatchStatementErrorCodeEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("ConditionalCheckFailed"),
      Schema.Literal("ItemCollectionSizeLimitExceeded"),
      Schema.Literal("RequestLimitExceeded"),
      Schema.Literal("ValidationError"),
      Schema.Literal("ProvisionedThroughputExceeded"),
      Schema.Literal("TransactionConflict"),
      Schema.Literal("ThrottlingError"),
      Schema.Literal("InternalServerError"),
      Schema.Literal("ResourceNotFound"),
      Schema.Literal("AccessDenied"),
      Schema.Literal("DuplicateItem"),
    ]).annotate({ identifier: "BatchStatementErrorCodeEnum" }),
);

export type BatchStatementErrorCodeEnum =
  | "ConditionalCheckFailed"
  | "ItemCollectionSizeLimitExceeded"
  | "RequestLimitExceeded"
  | "ValidationError"
  | "ProvisionedThroughputExceeded"
  | "TransactionConflict"
  | "ThrottlingError"
  | "InternalServerError"
  | "ResourceNotFound"
  | "AccessDenied"
  | "DuplicateItem";

export const ProvisionedThroughputOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReadCapacityUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "ProvisionedThroughputOverride" }),
);

export type ProvisionedThroughputOverride = {
  readonly ReadCapacityUnits?: typeof Schema.Number.Type;
};

export const OnDemandThroughputOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxReadRequestUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "OnDemandThroughputOverride" }),
);

export type OnDemandThroughputOverride = {
  readonly MaxReadRequestUnits?: typeof Schema.Number.Type;
};

export const ProjectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL"),
    Schema.Literal("KEYS_ONLY"),
    Schema.Literal("INCLUDE"),
  ]).annotate({ identifier: "ProjectionType" }),
);

export type ProjectionType = "ALL" | "KEYS_ONLY" | "INCLUDE";

export const NonKeyAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "NonKeyAttributeName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type NonKeyAttributeName = typeof Schema.String.Type;

export const VectorAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "VectorAttributeName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type VectorAttributeName = typeof Schema.String.Type;

export const SearchSchemaElementType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("HASH"),
    Schema.Literal("INLINE_FILTER"),
  ]).annotate({ identifier: "SearchSchemaElementType" }),
);

export type SearchSchemaElementType = "HASH" | "INLINE_FILTER";

export const IndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("UPDATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("ACTIVE"),
  ]).annotate({ identifier: "IndexStatus" }),
);

export type IndexStatus = "CREATING" | "UPDATING" | "DELETING" | "ACTIVE";

export const WitnessStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("ACTIVE"),
  ]).annotate({ identifier: "WitnessStatus" }),
);

export type WitnessStatus = "CREATING" | "DELETING" | "ACTIVE";

export const SSEStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLING"),
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLING"),
    Schema.Literal("DISABLED"),
    Schema.Literal("UPDATING"),
  ]).annotate({ identifier: "SSEStatus" }),
);

export type SSEStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED"
  | "UPDATING";

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EQ"),
    Schema.Literal("NE"),
    Schema.Literal("IN"),
    Schema.Literal("LE"),
    Schema.Literal("LT"),
    Schema.Literal("GE"),
    Schema.Literal("GT"),
    Schema.Literal("BETWEEN"),
    Schema.Literal("NOT_NULL"),
    Schema.Literal("NULL"),
    Schema.Literal("CONTAINS"),
    Schema.Literal("NOT_CONTAINS"),
    Schema.Literal("BEGINS_WITH"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator =
  | "EQ"
  | "NE"
  | "IN"
  | "LE"
  | "LT"
  | "GE"
  | "GT"
  | "BETWEEN"
  | "NOT_NULL"
  | "NULL"
  | "CONTAINS"
  | "NOT_CONTAINS"
  | "BEGINS_WITH";

export const PointInTimeRecoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "PointInTimeRecoveryStatus" }),
);

export type PointInTimeRecoveryStatus = "ENABLED" | "DISABLED";

export const CsvDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1).annotate({
      expected: "a string with at most 1 code points",
    }),
    schemaPattern_9.annotate({ identifier: "CsvDelimiter" }),
  ),
);

export type CsvDelimiter = typeof Schema.String.Type;

export const CsvHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(65536).annotate({
      expected: "a string with at most 65536 code points",
    }),
    schemaPattern_10.annotate({ identifier: "CsvHeader" }),
  ),
);

export type CsvHeader = typeof Schema.String.Type;

export const AutoScalingPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_11.annotate({ identifier: "AutoScalingPolicyName" }),
  ),
);

export type AutoScalingPolicyName = typeof Schema.String.Type;

export const AutoScalingTargetTrackingScalingPolicyConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DisableScaleIn: Schema.optionalKey(Schema.Boolean),
      ScaleInCooldown: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ScaleOutCooldown: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      TargetValue: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }).annotate({
      identifier: "AutoScalingTargetTrackingScalingPolicyConfigurationUpdate",
    }),
  );

export type AutoScalingTargetTrackingScalingPolicyConfigurationUpdate = {
  readonly DisableScaleIn?: typeof Schema.Boolean.Type;
  readonly ScaleInCooldown?: typeof Schema.Number.Type;
  readonly ScaleOutCooldown?: typeof Schema.Number.Type;
  readonly TargetValue: typeof Schema.Number.Type;
};

export const AttributeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ADD"),
    Schema.Literal("PUT"),
    Schema.Literal("DELETE"),
  ]).annotate({ identifier: "AttributeAction" }),
);

export type AttributeAction = "ADD" | "PUT" | "DELETE";

export const DisassociationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("WAIT_FOR_REPLICATION").annotate({
    identifier: "DisassociationMode",
  }),
);

export type DisassociationMode = "WAIT_FOR_REPLICATION";

export const AutoScalingTargetTrackingScalingPolicyConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DisableScaleIn: Schema.optionalKey(Schema.Boolean),
      ScaleInCooldown: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ScaleOutCooldown: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      TargetValue: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }).annotate({
      identifier:
        "AutoScalingTargetTrackingScalingPolicyConfigurationDescription",
    }),
  );

export type AutoScalingTargetTrackingScalingPolicyConfigurationDescription = {
  readonly DisableScaleIn?: typeof Schema.Boolean.Type;
  readonly ScaleInCooldown?: typeof Schema.Number.Type;
  readonly ScaleOutCooldown?: typeof Schema.Number.Type;
  readonly TargetValue: typeof Schema.Number.Type;
};

export const RequestLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    ThrottlingReasons: Schema.optionalKey(Schema.Array(ThrottlingReason)),
  }),
);

export type RequestLimitExceeded = {
  readonly message?: typeof Schema.String.Type;
  readonly ThrottlingReasons?: ReadonlyArray<ThrottlingReason>;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    throttlingReasons: Schema.optionalKey(Schema.Array(ThrottlingReason)),
  }),
);

export type ThrottlingException = {
  readonly message?: typeof Schema.String.Type;
  readonly throttlingReasons?: ReadonlyArray<ThrottlingReason>;
};

export const ProvisionedThroughputExceededException = RequestLimitExceeded;

export type ProvisionedThroughputExceededException = {
  readonly message?: typeof Schema.String.Type;
  readonly ThrottlingReasons?: ReadonlyArray<ThrottlingReason>;
};

export const DeleteTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
  }),
);

export type DeleteTableInput = {
  readonly TableName: TableArn;
};

export const DescribeContinuousBackupsInput = DeleteTableInput;

export type DescribeContinuousBackupsInput = {
  readonly TableName: TableArn;
};

export const DescribeKinesisStreamingDestinationInput = DeleteTableInput;

export type DescribeKinesisStreamingDestinationInput = {
  readonly TableName: TableArn;
};

export const DescribeTableInput = DeleteTableInput;

export type DescribeTableInput = {
  readonly TableName: TableArn;
};

export const DescribeTableReplicaAutoScalingInput = DeleteTableInput;

export type DescribeTableReplicaAutoScalingInput = {
  readonly TableName: TableArn;
};

export const DescribeTimeToLiveInput = DeleteTableInput;

export type DescribeTimeToLiveInput = {
  readonly TableName: TableArn;
};

export const ListContributorInsightsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TableName: Schema.optionalKey(TableArn),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListContributorInsightsInput = {
  readonly TableName?: TableArn;
  readonly NextToken?: typeof Schema.String.Type;
  readonly MaxResults?: typeof Schema.Number.Type;
};

export const ListExportsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableArn: Schema.optionalKey(TableArn),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListExportsInput = {
  readonly TableArn?: TableArn;
  readonly MaxResults?: typeof Schema.Number.Type;
  readonly NextToken?: typeof Schema.String.Type;
};

export const CreateBackupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
    BackupName: BackupName,
  }),
);

export type CreateBackupInput = {
  readonly TableName: TableArn;
  readonly BackupName: BackupName;
};

export const DescribeGlobalTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalTableName: TableName,
  }),
);

export type DescribeGlobalTableInput = {
  readonly GlobalTableName: TableName;
};

export const DescribeGlobalTableSettingsInput = DescribeGlobalTableInput;

export type DescribeGlobalTableSettingsInput = {
  readonly GlobalTableName: TableName;
};

export const ListGlobalTablesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExclusiveStartGlobalTableName: Schema.optionalKey(TableName),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    RegionName: Schema.optionalKey(Schema.String),
  }),
);

export type ListGlobalTablesInput = {
  readonly ExclusiveStartGlobalTableName?: TableName;
  readonly Limit?: typeof Schema.Number.Type;
  readonly RegionName?: typeof Schema.String.Type;
};

export const ListTablesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExclusiveStartTableName: Schema.optionalKey(TableName),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListTablesInput = {
  readonly ExclusiveStartTableName?: TableName;
  readonly Limit?: typeof Schema.Number.Type;
};

export const ListTablesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableNames: Schema.optionalKey(Schema.Array(TableName)),
    LastEvaluatedTableName: Schema.optionalKey(TableName),
  }),
);

export type ListTablesOutput = {
  readonly TableNames?: ReadonlyArray<TableName>;
  readonly LastEvaluatedTableName?: TableName;
};

export const CreateGlobalTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalTableName: TableName,
    ReplicationGroup: Schema.Array(Replica),
  }),
);

export type CreateGlobalTableInput = {
  readonly GlobalTableName: TableName;
  readonly ReplicationGroup: ReadonlyArray<Replica>;
};

export const GlobalTable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalTableName: Schema.optionalKey(TableName),
    ReplicationGroup: Schema.optionalKey(Schema.Array(Replica)),
  }).annotate({ identifier: "GlobalTable" }),
);

export type GlobalTable = {
  readonly GlobalTableName?: TableName;
  readonly ReplicationGroup?: ReadonlyArray<Replica>;
};

export const BillingModeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BillingMode: Schema.optionalKey(BillingMode),
    LastUpdateToPayPerRequestDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "BillingModeSummary" }),
);

export type BillingModeSummary = {
  readonly BillingMode?: BillingMode;
  readonly LastUpdateToPayPerRequestDateTime?: typeof Schema.Number.Type;
};

export const TableClassSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableClass: Schema.optionalKey(TableClass),
    LastUpdateDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "TableClassSummary" }),
);

export type TableClassSummary = {
  readonly TableClass?: TableClass;
  readonly LastUpdateDateTime?: typeof Schema.Number.Type;
};

export const DeleteBackupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupArn: BackupArn,
  }),
);

export type DeleteBackupInput = {
  readonly BackupArn: BackupArn;
};

export const DescribeBackupInput = DeleteBackupInput;

export type DescribeBackupInput = {
  readonly BackupArn: BackupArn;
};

export const RestoreSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceBackupArn: Schema.optionalKey(BackupArn),
    SourceTableArn: Schema.optionalKey(TableArn),
    RestoreDateTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    RestoreInProgress: Schema.Boolean,
  }).annotate({ identifier: "RestoreSummary" }),
);

export type RestoreSummary = {
  readonly SourceBackupArn?: BackupArn;
  readonly SourceTableArn?: TableArn;
  readonly RestoreDateTime: typeof Schema.Number.Type;
  readonly RestoreInProgress: typeof Schema.Boolean.Type;
};

export const ArchivalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ArchivalDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ArchivalReason: Schema.optionalKey(Schema.String),
    ArchivalBackupArn: Schema.optionalKey(BackupArn),
  }).annotate({ identifier: "ArchivalSummary" }),
);

export type ArchivalSummary = {
  readonly ArchivalDateTime?: typeof Schema.Number.Type;
  readonly ArchivalReason?: typeof Schema.String.Type;
  readonly ArchivalBackupArn?: BackupArn;
};

export const GetResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArnString,
  }),
);

export type GetResourcePolicyInput = {
  readonly ResourceArn: ResourceArnString;
};

export const ListTagsOfResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArnString,
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTagsOfResourceInput = {
  readonly ResourceArn: ResourceArnString;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DeleteResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArnString,
    ExpectedRevisionId: Schema.optionalKey(PolicyRevisionId),
  }),
);

export type DeleteResourcePolicyInput = {
  readonly ResourceArn: ResourceArnString;
  readonly ExpectedRevisionId?: PolicyRevisionId;
};

export const DeleteResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RevisionId: Schema.optionalKey(PolicyRevisionId),
  }),
);

export type DeleteResourcePolicyOutput = {
  readonly RevisionId?: PolicyRevisionId;
};

export const GetResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Policy: Schema.optionalKey(Schema.String),
    RevisionId: Schema.optionalKey(PolicyRevisionId),
  }),
);

export type GetResourcePolicyOutput = {
  readonly Policy?: typeof Schema.String.Type;
  readonly RevisionId?: PolicyRevisionId;
};

export const PutResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArnString,
    Policy: Schema.String,
    ExpectedRevisionId: Schema.optionalKey(PolicyRevisionId),
    ConfirmRemoveSelfResourceAccess: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type PutResourcePolicyInput = {
  readonly ResourceArn: ResourceArnString;
  readonly Policy: typeof Schema.String.Type;
  readonly ExpectedRevisionId?: PolicyRevisionId;
  readonly ConfirmRemoveSelfResourceAccess?: typeof Schema.Boolean.Type;
};

export const PutResourcePolicyOutput = DeleteResourcePolicyOutput;

export type PutResourcePolicyOutput = {
  readonly RevisionId?: PolicyRevisionId;
};

export const DescribeContributorInsightsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TableName: TableArn,
      IndexName: Schema.optionalKey(IndexName),
    }),
  );

export type DescribeContributorInsightsInput = {
  readonly TableName: TableArn;
  readonly IndexName?: IndexName;
};

export const UpdateGlobalSecondaryIndexAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: IndexName,
      ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
      OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
      WarmThroughput: Schema.optionalKey(WarmThroughput),
    }).annotate({ identifier: "UpdateGlobalSecondaryIndexAction" }),
  );

export type UpdateGlobalSecondaryIndexAction = {
  readonly IndexName: IndexName;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: WarmThroughput;
};

export const DeleteGlobalSecondaryIndexAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: IndexName,
    }).annotate({ identifier: "DeleteGlobalSecondaryIndexAction" }),
  );

export type DeleteGlobalSecondaryIndexAction = {
  readonly IndexName: IndexName;
};

export const DeleteVectorIndexAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IndexName: IndexName,
  }).annotate({ identifier: "DeleteVectorIndexAction" }),
);

export type DeleteVectorIndexAction = {
  readonly IndexName: IndexName;
};

export const DescribeContributorInsightsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TableName: Schema.optionalKey(TableName),
      IndexName: Schema.optionalKey(IndexName),
      ContributorInsightsRuleList: Schema.optionalKey(
        Schema.Array(ContributorInsightsRule),
      ),
      ContributorInsightsStatus: Schema.optionalKey(ContributorInsightsStatus),
      LastUpdateDateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      FailureException: Schema.optionalKey(FailureException),
      ContributorInsightsMode: Schema.optionalKey(ContributorInsightsMode),
    }),
  );

export type DescribeContributorInsightsOutput = {
  readonly TableName?: TableName;
  readonly IndexName?: IndexName;
  readonly ContributorInsightsRuleList?: ReadonlyArray<ContributorInsightsRule>;
  readonly ContributorInsightsStatus?: ContributorInsightsStatus;
  readonly LastUpdateDateTime?: typeof Schema.Number.Type;
  readonly FailureException?: FailureException;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const UpdateContributorInsightsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TableName: Schema.optionalKey(TableName),
      IndexName: Schema.optionalKey(IndexName),
      ContributorInsightsStatus: Schema.optionalKey(ContributorInsightsStatus),
      ContributorInsightsMode: Schema.optionalKey(ContributorInsightsMode),
    }),
);

export type UpdateContributorInsightsOutput = {
  readonly TableName?: TableName;
  readonly IndexName?: IndexName;
  readonly ContributorInsightsStatus?: ContributorInsightsStatus;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const ContributorInsightsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: Schema.optionalKey(TableName),
    IndexName: Schema.optionalKey(IndexName),
    ContributorInsightsStatus: Schema.optionalKey(ContributorInsightsStatus),
    ContributorInsightsMode: Schema.optionalKey(ContributorInsightsMode),
  }).annotate({ identifier: "ContributorInsightsSummary" }),
);

export type ContributorInsightsSummary = {
  readonly TableName?: TableName;
  readonly IndexName?: IndexName;
  readonly ContributorInsightsStatus?: ContributorInsightsStatus;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const DescribeEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Endpoints: Schema.Array(Endpoint),
  }),
);

export type DescribeEndpointsResponse = {
  readonly Endpoints: ReadonlyArray<Endpoint>;
};

export const DescribeExportInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExportArn: ExportArn,
  }),
);

export type DescribeExportInput = {
  readonly ExportArn: ExportArn;
};

export const DescribeImportInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportArn: ImportArn,
  }),
);

export type DescribeImportInput = {
  readonly ImportArn: ImportArn;
};

export const S3BucketSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3BucketOwner: Schema.optionalKey(S3BucketOwner),
    S3Bucket: S3Bucket,
    S3KeyPrefix: Schema.optionalKey(S3Prefix),
  }).annotate({ identifier: "S3BucketSource" }),
);

export type S3BucketSource = {
  readonly S3BucketOwner?: S3BucketOwner;
  readonly S3Bucket: S3Bucket;
  readonly S3KeyPrefix?: S3Prefix;
};

export const ExpressionAttributeNameMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeName).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "ExpressionAttributeNameMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExpressionAttributeNameMap = Readonly<
  Record<typeof Schema.String.Type, AttributeName>
>;

export const ListBackupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: Schema.optionalKey(TableArn),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    TimeRangeLowerBound: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TimeRangeUpperBound: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExclusiveStartBackupArn: Schema.optionalKey(BackupArn),
    BackupType: Schema.optionalKey(BackupTypeFilter),
  }),
);

export type ListBackupsInput = {
  readonly TableName?: TableArn;
  readonly Limit?: typeof Schema.Number.Type;
  readonly TimeRangeLowerBound?: typeof Schema.Number.Type;
  readonly TimeRangeUpperBound?: typeof Schema.Number.Type;
  readonly ExclusiveStartBackupArn?: BackupArn;
  readonly BackupType?: BackupTypeFilter;
};

export const ListImportsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableArn: Schema.optionalKey(TableArn),
    PageSize: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(ImportNextToken),
  }),
);

export type ListImportsInput = {
  readonly TableArn?: TableArn;
  readonly PageSize?: typeof Schema.Number.Type;
  readonly NextToken?: ImportNextToken;
};

export const VectorIndexesCapacityMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, VectorCapacity).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern,
      ),
    ).annotate({
      identifier: "VectorIndexesCapacityMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VectorIndexesCapacityMap = Readonly<
  Record<typeof Schema.String.Type, VectorCapacity>
>;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArnString,
    TagKeys: Schema.Array(TagKeyString),
  }),
);

export type UntagResourceInput = {
  readonly ResourceArn: ResourceArnString;
  readonly TagKeys: ReadonlyArray<TagKeyString>;
};

export const UpdateContinuousBackupsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TableName: TableArn,
      PointInTimeRecoverySpecification: PointInTimeRecoverySpecification,
    }),
);

export type UpdateContinuousBackupsInput = {
  readonly TableName: TableArn;
  readonly PointInTimeRecoverySpecification: PointInTimeRecoverySpecification;
};

export const UpdateContributorInsightsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TableName: TableArn,
      IndexName: Schema.optionalKey(IndexName),
      ContributorInsightsAction: ContributorInsightsAction,
      ContributorInsightsMode: Schema.optionalKey(ContributorInsightsMode),
    }),
);

export type UpdateContributorInsightsInput = {
  readonly TableName: TableArn;
  readonly IndexName?: IndexName;
  readonly ContributorInsightsAction: ContributorInsightsAction;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const SecondaryIndexesCapacityMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, Capacity).check(
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
          schemaPattern,
        ),
      ).annotate({
        identifier: "SecondaryIndexesCapacityMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SecondaryIndexesCapacityMap = Readonly<
  Record<typeof Schema.String.Type, Capacity>
>;

export const BackupDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupArn: BackupArn,
    BackupName: BackupName,
    BackupSizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BackupStatus: BackupStatus,
    BackupType: BackupType,
    BackupCreationDateTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    BackupExpiryDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "BackupDetails" }),
);

export type BackupDetails = {
  readonly BackupArn: BackupArn;
  readonly BackupName: BackupName;
  readonly BackupSizeBytes?: typeof Schema.Number.Type;
  readonly BackupStatus: BackupStatus;
  readonly BackupType: BackupType;
  readonly BackupCreationDateTime: typeof Schema.Number.Type;
  readonly BackupExpiryDateTime?: typeof Schema.Number.Type;
};

export const AttributeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributeName: KeySchemaAttributeName,
    AttributeType: ScalarAttributeType,
  }).annotate({ identifier: "AttributeDefinition" }),
);

export type AttributeDefinition = {
  readonly AttributeName: KeySchemaAttributeName;
  readonly AttributeType: ScalarAttributeType;
};

export const KeySchemaElement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributeName: KeySchemaAttributeName,
    KeyType: KeyType,
  }).annotate({ identifier: "KeySchemaElement" }),
);

export type KeySchemaElement = {
  readonly AttributeName: KeySchemaAttributeName;
  readonly KeyType: KeyType;
};

export const StreamSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StreamEnabled: Schema.Boolean,
    StreamViewType: Schema.optionalKey(StreamViewType),
  }).annotate({ identifier: "StreamSpecification" }),
);

export type StreamSpecification = {
  readonly StreamEnabled: typeof Schema.Boolean.Type;
  readonly StreamViewType?: StreamViewType;
};

export const SSESpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean),
    SSEType: Schema.optionalKey(SSEType),
    KMSMasterKeyId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SSESpecification" }),
);

export type SSESpecification = {
  readonly Enabled?: typeof Schema.Boolean.Type;
  readonly SSEType?: SSEType;
  readonly KMSMasterKeyId?: typeof Schema.String.Type;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKeyString,
    Value: TagValueString,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKeyString;
  readonly Value: TagValueString;
};

export const TableWarmThroughputDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ReadUnitsPerSecond: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      WriteUnitsPerSecond: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Status: Schema.optionalKey(TableStatus),
    }).annotate({ identifier: "TableWarmThroughputDescription" }),
);

export type TableWarmThroughputDescription = {
  readonly ReadUnitsPerSecond?: typeof Schema.Number.Type;
  readonly WriteUnitsPerSecond?: typeof Schema.Number.Type;
  readonly Status?: TableStatus;
};

export const BackupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: Schema.optionalKey(TableName),
    TableId: Schema.optionalKey(TableId),
    TableArn: Schema.optionalKey(TableArn),
    BackupArn: Schema.optionalKey(BackupArn),
    BackupName: Schema.optionalKey(BackupName),
    BackupCreationDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    BackupExpiryDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    BackupStatus: Schema.optionalKey(BackupStatus),
    BackupType: Schema.optionalKey(BackupType),
    BackupSizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "BackupSummary" }),
);

export type BackupSummary = {
  readonly TableName?: TableName;
  readonly TableId?: TableId;
  readonly TableArn?: TableArn;
  readonly BackupArn?: BackupArn;
  readonly BackupName?: BackupName;
  readonly BackupCreationDateTime?: typeof Schema.Number.Type;
  readonly BackupExpiryDateTime?: typeof Schema.Number.Type;
  readonly BackupStatus?: BackupStatus;
  readonly BackupType?: BackupType;
  readonly BackupSizeBytes?: typeof Schema.Number.Type;
};

export const ExportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExportArn: Schema.optionalKey(ExportArn),
    ExportStatus: Schema.optionalKey(ExportStatus),
    ExportType: Schema.optionalKey(ExportType),
  }).annotate({ identifier: "ExportSummary" }),
);

export type ExportSummary = {
  readonly ExportArn?: ExportArn;
  readonly ExportStatus?: ExportStatus;
  readonly ExportType?: ExportType;
};

export const KinesisDataStreamDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      StreamArn: Schema.optionalKey(StreamArn),
      DestinationStatus: Schema.optionalKey(DestinationStatus),
      DestinationStatusDescription: Schema.optionalKey(Schema.String),
      ApproximateCreationDateTimePrecision: Schema.optionalKey(
        ApproximateCreationDateTimePrecision,
      ),
    }).annotate({ identifier: "KinesisDataStreamDestination" }),
);

export type KinesisDataStreamDestination = {
  readonly StreamArn?: StreamArn;
  readonly DestinationStatus?: DestinationStatus;
  readonly DestinationStatusDescription?: typeof Schema.String.Type;
  readonly ApproximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
};

export const EnableKinesisStreamingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApproximateCreationDateTimePrecision: Schema.optionalKey(
        ApproximateCreationDateTimePrecision,
      ),
    }).annotate({ identifier: "EnableKinesisStreamingConfiguration" }),
  );

export type EnableKinesisStreamingConfiguration = {
  readonly ApproximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
};

export const UpdateKinesisStreamingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApproximateCreationDateTimePrecision: Schema.optionalKey(
        ApproximateCreationDateTimePrecision,
      ),
    }).annotate({ identifier: "UpdateKinesisStreamingConfiguration" }),
  );

export type UpdateKinesisStreamingConfiguration = {
  readonly ApproximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
};

export const TimeToLiveDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TimeToLiveStatus: Schema.optionalKey(TimeToLiveStatus),
    AttributeName: Schema.optionalKey(TimeToLiveAttributeName),
  }).annotate({ identifier: "TimeToLiveDescription" }),
);

export type TimeToLiveDescription = {
  readonly TimeToLiveStatus?: TimeToLiveStatus;
  readonly AttributeName?: TimeToLiveAttributeName;
};

export const TimeToLiveSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    AttributeName: TimeToLiveAttributeName,
  }).annotate({ identifier: "TimeToLiveSpecification" }),
);

export type TimeToLiveSpecification = {
  readonly Enabled: typeof Schema.Boolean.Type;
  readonly AttributeName: TimeToLiveAttributeName;
};

export const AttributeValue: Schema.Codec<AttributeValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Schema.Struct({
          S: Schema.String,
        }).annotate({ title: "S" }),
        Schema.Struct({
          N: Schema.String,
        }).annotate({ title: "N" }),
        Schema.Struct({
          B: Schema.String,
        }).annotate({ title: "B" }),
        Schema.Struct({
          SS: Schema.Array(Schema.String),
        }).annotate({ title: "SS" }),
        Schema.Struct({
          NS: Schema.Array(Schema.String),
        }).annotate({ title: "NS" }),
        Schema.Struct({
          BS: Schema.Array(Schema.String),
        }).annotate({ title: "BS" }),
        Schema.Struct({
          M: MapAttributeValue,
        }).annotate({ title: "M" }),
        Schema.Struct({
          L: Schema.Array(
            Schema.suspend((): Schema.Codec<AttributeValue> => AttributeValue),
          ),
        }).annotate({ title: "L" }),
        Schema.Struct({
          NULL: Schema.Boolean,
        }).annotate({ title: "NULL" }),
        Schema.Struct({
          BOOL: Schema.Boolean,
        }).annotate({ title: "BOOL" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AttributeValue" }),
  );

export type AttributeValue =
  | {
      readonly S: typeof Schema.String.Type;
    }
  | {
      readonly N: typeof Schema.String.Type;
    }
  | {
      readonly B: typeof Schema.String.Type;
    }
  | {
      readonly SS: ReadonlyArray<typeof Schema.String.Type>;
    }
  | {
      readonly NS: ReadonlyArray<typeof Schema.String.Type>;
    }
  | {
      readonly BS: ReadonlyArray<typeof Schema.String.Type>;
    }
  | {
      readonly M: MapAttributeValue;
    }
  | {
      readonly L: ReadonlyArray<AttributeValue>;
    }
  | {
      readonly NULL: typeof Schema.Boolean.Type;
    }
  | {
      readonly BOOL: typeof Schema.Boolean.Type;
    };

export const IncrementalExportSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ExportFromTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ExportToTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ExportViewType: Schema.optionalKey(ExportViewType),
    }).annotate({ identifier: "IncrementalExportSpecification" }),
);

export type IncrementalExportSpecification = {
  readonly ExportFromTime?: typeof Schema.Number.Type;
  readonly ExportToTime?: typeof Schema.Number.Type;
  readonly ExportViewType?: ExportViewType;
};

export const ReplicaUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Create: Schema.optionalKey(CreateReplicaAction),
    Delete: Schema.optionalKey(DeleteReplicaAction),
  }).annotate({ identifier: "ReplicaUpdate" }),
);

export type ReplicaUpdate = {
  readonly Create?: CreateReplicaAction;
  readonly Delete?: DeleteReplicaAction;
};

export const GlobalTableWitnessGroupUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Create: Schema.optionalKey(CreateGlobalTableWitnessGroupMemberAction),
      Delete: Schema.optionalKey(DeleteGlobalTableWitnessGroupMemberAction),
    }).annotate({ identifier: "GlobalTableWitnessGroupUpdate" }),
);

export type GlobalTableWitnessGroupUpdate = {
  readonly Create?: CreateGlobalTableWitnessGroupMemberAction;
  readonly Delete?: DeleteGlobalTableWitnessGroupMemberAction;
};

export const ReplicaGlobalSecondaryIndex = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IndexName: IndexName,
      ProvisionedThroughputOverride: Schema.optionalKey(
        ProvisionedThroughputOverride,
      ),
      OnDemandThroughputOverride: Schema.optionalKey(
        OnDemandThroughputOverride,
      ),
    }).annotate({ identifier: "ReplicaGlobalSecondaryIndex" }),
);

export type ReplicaGlobalSecondaryIndex = {
  readonly IndexName: IndexName;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
};

export const Projection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ProjectionType: Schema.optionalKey(ProjectionType),
    NonKeyAttributes: Schema.optionalKey(
      Schema.Array(NonKeyAttributeName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
  }).annotate({ identifier: "Projection" }),
);

export type Projection = {
  readonly ProjectionType?: ProjectionType;
  readonly NonKeyAttributes?: ReadonlyArray<NonKeyAttributeName>;
};

export const VectorAttributeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributeName: VectorAttributeName,
  }).annotate({ identifier: "VectorAttributeDefinition" }),
);

export type VectorAttributeDefinition = {
  readonly AttributeName: VectorAttributeName;
};

export const SearchSchemaElement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributeName: AttributeName,
    SearchSchemaElementType: SearchSchemaElementType,
  }).annotate({ identifier: "SearchSchemaElement" }),
);

export type SearchSchemaElement = {
  readonly AttributeName: AttributeName;
  readonly SearchSchemaElementType: SearchSchemaElementType;
};

export const GlobalSecondaryIndexWarmThroughputDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ReadUnitsPerSecond: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      WriteUnitsPerSecond: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Status: Schema.optionalKey(IndexStatus),
    }).annotate({
      identifier: "GlobalSecondaryIndexWarmThroughputDescription",
    }),
  );

export type GlobalSecondaryIndexWarmThroughputDescription = {
  readonly ReadUnitsPerSecond?: typeof Schema.Number.Type;
  readonly WriteUnitsPerSecond?: typeof Schema.Number.Type;
  readonly Status?: IndexStatus;
};

export const GlobalTableWitnessDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RegionName: Schema.optionalKey(Schema.String),
      WitnessStatus: Schema.optionalKey(WitnessStatus),
    }).annotate({ identifier: "GlobalTableWitnessDescription" }),
);

export type GlobalTableWitnessDescription = {
  readonly RegionName?: typeof Schema.String.Type;
  readonly WitnessStatus?: WitnessStatus;
};

export const SSEDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: Schema.optionalKey(SSEStatus),
    SSEType: Schema.optionalKey(SSEType),
    KMSMasterKeyArn: Schema.optionalKey(Schema.String),
    InaccessibleEncryptionDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "SSEDescription" }),
);

export type SSEDescription = {
  readonly Status?: SSEStatus;
  readonly SSEType?: SSEType;
  readonly KMSMasterKeyArn?: typeof Schema.String.Type;
  readonly InaccessibleEncryptionDateTime?: typeof Schema.Number.Type;
};

export const PointInTimeRecoveryDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PointInTimeRecoveryStatus: Schema.optionalKey(PointInTimeRecoveryStatus),
      RecoveryPeriodInDays: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(35).annotate({
            expected: "a value less than or equal to 35",
          }),
        ),
      ),
      EarliestRestorableDateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LatestRestorableDateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "PointInTimeRecoveryDescription" }),
);

export type PointInTimeRecoveryDescription = {
  readonly PointInTimeRecoveryStatus?: PointInTimeRecoveryStatus;
  readonly RecoveryPeriodInDays?: typeof Schema.Number.Type;
  readonly EarliestRestorableDateTime?: typeof Schema.Number.Type;
  readonly LatestRestorableDateTime?: typeof Schema.Number.Type;
};

export const CsvOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Delimiter: Schema.optionalKey(CsvDelimiter),
    HeaderList: Schema.optionalKey(
      Schema.Array(CsvHeader).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(255).annotate({
          expected: "a value with a length of at most 255",
        }),
      ),
    ),
  }).annotate({ identifier: "CsvOptions" }),
);

export type CsvOptions = {
  readonly Delimiter?: CsvDelimiter;
  readonly HeaderList?: ReadonlyArray<CsvHeader>;
};

export const AutoScalingPolicyUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyName: Schema.optionalKey(AutoScalingPolicyName),
    TargetTrackingScalingPolicyConfiguration:
      AutoScalingTargetTrackingScalingPolicyConfigurationUpdate,
  }).annotate({ identifier: "AutoScalingPolicyUpdate" }),
);

export type AutoScalingPolicyUpdate = {
  readonly PolicyName?: AutoScalingPolicyName;
  readonly TargetTrackingScalingPolicyConfiguration: AutoScalingTargetTrackingScalingPolicyConfigurationUpdate;
};

export const DisassociateReplicationGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RegionName: Schema.String,
      DisassociationMode: DisassociationMode,
    }).annotate({ identifier: "DisassociateReplicationGroupMemberAction" }),
  );

export type DisassociateReplicationGroupMemberAction = {
  readonly RegionName: typeof Schema.String.Type;
  readonly DisassociationMode: DisassociationMode;
};

export const AutoScalingPolicyDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PolicyName: Schema.optionalKey(AutoScalingPolicyName),
      TargetTrackingScalingPolicyConfiguration: Schema.optionalKey(
        AutoScalingTargetTrackingScalingPolicyConfigurationDescription,
      ),
    }).annotate({ identifier: "AutoScalingPolicyDescription" }),
);

export type AutoScalingPolicyDescription = {
  readonly PolicyName?: AutoScalingPolicyName;
  readonly TargetTrackingScalingPolicyConfiguration?: AutoScalingTargetTrackingScalingPolicyConfigurationDescription;
};

export const ListGlobalTablesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalTables: Schema.optionalKey(Schema.Array(GlobalTable)),
    LastEvaluatedGlobalTableName: Schema.optionalKey(TableName),
  }),
);

export type ListGlobalTablesOutput = {
  readonly GlobalTables?: ReadonlyArray<GlobalTable>;
  readonly LastEvaluatedGlobalTableName?: TableName;
};

export const ListContributorInsightsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ContributorInsightsSummaries: Schema.optionalKey(
        Schema.Array(ContributorInsightsSummary),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListContributorInsightsOutput = {
  readonly ContributorInsightsSummaries?: ReadonlyArray<ContributorInsightsSummary>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const ImportSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportArn: Schema.optionalKey(ImportArn),
    ImportStatus: Schema.optionalKey(ImportStatus),
    TableArn: Schema.optionalKey(TableArn),
    S3BucketSource: Schema.optionalKey(S3BucketSource),
    CloudWatchLogGroupArn: Schema.optionalKey(CloudWatchLogGroupArn),
    InputFormat: Schema.optionalKey(InputFormat),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ImportSummary" }),
);

export type ImportSummary = {
  readonly ImportArn?: ImportArn;
  readonly ImportStatus?: ImportStatus;
  readonly TableArn?: TableArn;
  readonly S3BucketSource?: S3BucketSource;
  readonly CloudWatchLogGroupArn?: CloudWatchLogGroupArn;
  readonly InputFormat?: InputFormat;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
};

export const ConsumedCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: Schema.optionalKey(TableArn),
    CapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReadCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    WriteCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Table: Schema.optionalKey(Capacity),
    LocalSecondaryIndexes: Schema.optionalKey(SecondaryIndexesCapacityMap),
    GlobalSecondaryIndexes: Schema.optionalKey(SecondaryIndexesCapacityMap),
    VectorIndexes: Schema.optionalKey(VectorIndexesCapacityMap),
  }).annotate({ identifier: "ConsumedCapacity" }),
);

export type ConsumedCapacity = {
  readonly TableName?: TableArn;
  readonly CapacityUnits?: typeof Schema.Number.Type;
  readonly ReadCapacityUnits?: typeof Schema.Number.Type;
  readonly WriteCapacityUnits?: typeof Schema.Number.Type;
  readonly Table?: Capacity;
  readonly LocalSecondaryIndexes?: SecondaryIndexesCapacityMap;
  readonly GlobalSecondaryIndexes?: SecondaryIndexesCapacityMap;
  readonly VectorIndexes?: VectorIndexesCapacityMap;
};

export const CreateBackupOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupDetails: Schema.optionalKey(BackupDetails),
  }),
);

export type CreateBackupOutput = {
  readonly BackupDetails?: BackupDetails;
};

export const SourceTableDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableName,
    TableId: TableId,
    TableArn: Schema.optionalKey(TableArn),
    TableSizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    KeySchema: Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    TableCreationDateTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    ProvisionedThroughput: ProvisionedThroughput,
    OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
    ItemCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BillingMode: Schema.optionalKey(BillingMode),
  }).annotate({ identifier: "SourceTableDetails" }),
);

export type SourceTableDetails = {
  readonly TableName: TableName;
  readonly TableId: TableId;
  readonly TableArn?: TableArn;
  readonly TableSizeBytes?: typeof Schema.Number.Type;
  readonly KeySchema: ReadonlyArray<KeySchemaElement>;
  readonly TableCreationDateTime: typeof Schema.Number.Type;
  readonly ProvisionedThroughput: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly ItemCount?: typeof Schema.Number.Type;
  readonly BillingMode?: BillingMode;
};

export const ListTagsOfResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTagsOfResourceOutput = {
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: ResourceArnString,
    Tags: Schema.Array(Tag),
  }),
);

export type TagResourceInput = {
  readonly ResourceArn: ResourceArnString;
  readonly Tags: ReadonlyArray<Tag>;
};

export const ListBackupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupSummaries: Schema.optionalKey(Schema.Array(BackupSummary)),
    LastEvaluatedBackupArn: Schema.optionalKey(BackupArn),
  }),
);

export type ListBackupsOutput = {
  readonly BackupSummaries?: ReadonlyArray<BackupSummary>;
  readonly LastEvaluatedBackupArn?: BackupArn;
};

export const ListExportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExportSummaries: Schema.optionalKey(Schema.Array(ExportSummary)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListExportsOutput = {
  readonly ExportSummaries?: ReadonlyArray<ExportSummary>;
  readonly NextToken?: typeof Schema.String.Type;
};

export const DescribeKinesisStreamingDestinationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TableName: Schema.optionalKey(TableName),
      KinesisDataStreamDestinations: Schema.optionalKey(
        Schema.Array(KinesisDataStreamDestination),
      ),
    }),
  );

export type DescribeKinesisStreamingDestinationOutput = {
  readonly TableName?: TableName;
  readonly KinesisDataStreamDestinations?: ReadonlyArray<KinesisDataStreamDestination>;
};

export const KinesisStreamingDestinationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TableName: TableArn,
      StreamArn: StreamArn,
      EnableKinesisStreamingConfiguration: Schema.optionalKey(
        EnableKinesisStreamingConfiguration,
      ),
    }),
  );

export type KinesisStreamingDestinationInput = {
  readonly TableName: TableArn;
  readonly StreamArn: StreamArn;
  readonly EnableKinesisStreamingConfiguration?: EnableKinesisStreamingConfiguration;
};

export const KinesisStreamingDestinationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TableName: Schema.optionalKey(TableName),
      StreamArn: Schema.optionalKey(StreamArn),
      DestinationStatus: Schema.optionalKey(DestinationStatus),
      EnableKinesisStreamingConfiguration: Schema.optionalKey(
        EnableKinesisStreamingConfiguration,
      ),
    }),
  );

export type KinesisStreamingDestinationOutput = {
  readonly TableName?: TableName;
  readonly StreamArn?: StreamArn;
  readonly DestinationStatus?: DestinationStatus;
  readonly EnableKinesisStreamingConfiguration?: EnableKinesisStreamingConfiguration;
};

export const UpdateKinesisStreamingDestinationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TableName: TableArn,
      StreamArn: StreamArn,
      UpdateKinesisStreamingConfiguration: Schema.optionalKey(
        UpdateKinesisStreamingConfiguration,
      ),
    }),
  );

export type UpdateKinesisStreamingDestinationInput = {
  readonly TableName: TableArn;
  readonly StreamArn: StreamArn;
  readonly UpdateKinesisStreamingConfiguration?: UpdateKinesisStreamingConfiguration;
};

export const UpdateKinesisStreamingDestinationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TableName: Schema.optionalKey(TableName),
      StreamArn: Schema.optionalKey(StreamArn),
      DestinationStatus: Schema.optionalKey(DestinationStatus),
      UpdateKinesisStreamingConfiguration: Schema.optionalKey(
        UpdateKinesisStreamingConfiguration,
      ),
    }),
  );

export type UpdateKinesisStreamingDestinationOutput = {
  readonly TableName?: TableName;
  readonly StreamArn?: StreamArn;
  readonly DestinationStatus?: DestinationStatus;
  readonly UpdateKinesisStreamingConfiguration?: UpdateKinesisStreamingConfiguration;
};

export const DescribeTimeToLiveOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TimeToLiveDescription: Schema.optionalKey(TimeToLiveDescription),
  }),
);

export type DescribeTimeToLiveOutput = {
  readonly TimeToLiveDescription?: TimeToLiveDescription;
};

export const UpdateTimeToLiveInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
    TimeToLiveSpecification: TimeToLiveSpecification,
  }),
);

export type UpdateTimeToLiveInput = {
  readonly TableName: TableArn;
  readonly TimeToLiveSpecification: TimeToLiveSpecification;
};

export const UpdateTimeToLiveOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TimeToLiveSpecification: Schema.optionalKey(TimeToLiveSpecification),
  }),
);

export type UpdateTimeToLiveOutput = {
  readonly TimeToLiveSpecification?: TimeToLiveSpecification;
};

export const ExecuteStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Statement: PartiQLStatement,
    Parameters: Schema.optionalKey(
      Schema.Array(AttributeValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ConsistentRead: Schema.optionalKey(Schema.Boolean),
    NextToken: Schema.optionalKey(PartiQLNextToken),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }),
);

export type ExecuteStatementInput = {
  readonly Statement: PartiQLStatement;
  readonly Parameters?: ReadonlyArray<AttributeValue>;
  readonly ConsistentRead?: typeof Schema.Boolean.Type;
  readonly NextToken?: PartiQLNextToken;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly Limit?: typeof Schema.Number.Type;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const BatchStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Statement: PartiQLStatement,
    Parameters: Schema.optionalKey(
      Schema.Array(AttributeValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ConsistentRead: Schema.optionalKey(Schema.Boolean),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "BatchStatementRequest" }),
);

export type BatchStatementRequest = {
  readonly Statement: PartiQLStatement;
  readonly Parameters?: ReadonlyArray<AttributeValue>;
  readonly ConsistentRead?: typeof Schema.Boolean.Type;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const Key = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).annotate({
      identifier: "Key",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Key = Readonly<Record<typeof Schema.String.Type, AttributeValue>>;

export const ExpressionAttributeValueMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, AttributeValue).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "ExpressionAttributeValueMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ExpressionAttributeValueMap = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const AttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).annotate({
      identifier: "AttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeMap = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const ParameterizedStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Statement: PartiQLStatement,
    Parameters: Schema.optionalKey(
      Schema.Array(AttributeValue).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "ParameterizedStatement" }),
);

export type ParameterizedStatement = {
  readonly Statement: PartiQLStatement;
  readonly Parameters?: ReadonlyArray<AttributeValue>;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const PutItemInputAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).annotate({
      identifier: "PutItemInputAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PutItemInputAttributeMap = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const ExpectedAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(AttributeValue),
    Exists: Schema.optionalKey(Schema.Boolean),
    ComparisonOperator: Schema.optionalKey(ComparisonOperator),
    AttributeValueList: Schema.optionalKey(Schema.Array(AttributeValue)),
  }).annotate({ identifier: "ExpectedAttributeValue" }),
);

export type ExpectedAttributeValue = {
  readonly Value?: AttributeValue;
  readonly Exists?: typeof Schema.Boolean.Type;
  readonly ComparisonOperator?: ComparisonOperator;
  readonly AttributeValueList?: ReadonlyArray<AttributeValue>;
};

export const ItemCollectionKeyAttributeMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, AttributeValue).check(
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(65535).annotate({
            expected: "a string with at most 65535 code points",
          }),
        ),
      ).annotate({
        identifier: "ItemCollectionKeyAttributeMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ItemCollectionKeyAttributeMap = Readonly<
  Record<typeof Schema.String.Type, AttributeValue>
>;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributeValueList: Schema.optionalKey(Schema.Array(AttributeValue)),
    ComparisonOperator: ComparisonOperator,
  }).annotate({ identifier: "Condition" }),
);

export type Condition = {
  readonly AttributeValueList?: ReadonlyArray<AttributeValue>;
  readonly ComparisonOperator: ComparisonOperator;
};

export const AttributeValueUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.optionalKey(AttributeValue),
    Action: Schema.optionalKey(AttributeAction),
  }).annotate({ identifier: "AttributeValueUpdate" }),
);

export type AttributeValueUpdate = {
  readonly Value?: AttributeValue;
  readonly Action?: AttributeAction;
};

export const UpdateGlobalTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalTableName: TableName,
    ReplicaUpdates: Schema.Array(ReplicaUpdate),
  }),
);

export type UpdateGlobalTableInput = {
  readonly GlobalTableName: TableName;
  readonly ReplicaUpdates: ReadonlyArray<ReplicaUpdate>;
};

export const CreateReplicationGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RegionName: Schema.String,
      KMSMasterKeyId: Schema.optionalKey(Schema.String),
      ProvisionedThroughputOverride: Schema.optionalKey(
        ProvisionedThroughputOverride,
      ),
      OnDemandThroughputOverride: Schema.optionalKey(
        OnDemandThroughputOverride,
      ),
      GlobalSecondaryIndexes: Schema.optionalKey(
        Schema.Array(ReplicaGlobalSecondaryIndex).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      TableClassOverride: Schema.optionalKey(TableClass),
    }).annotate({ identifier: "CreateReplicationGroupMemberAction" }),
  );

export type CreateReplicationGroupMemberAction = {
  readonly RegionName: typeof Schema.String.Type;
  readonly KMSMasterKeyId?: typeof Schema.String.Type;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<ReplicaGlobalSecondaryIndex>;
  readonly TableClassOverride?: TableClass;
};

export const UpdateReplicationGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RegionName: Schema.String,
      KMSMasterKeyId: Schema.optionalKey(Schema.String),
      ProvisionedThroughputOverride: Schema.optionalKey(
        ProvisionedThroughputOverride,
      ),
      OnDemandThroughputOverride: Schema.optionalKey(
        OnDemandThroughputOverride,
      ),
      GlobalSecondaryIndexes: Schema.optionalKey(
        Schema.Array(ReplicaGlobalSecondaryIndex).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      TableClassOverride: Schema.optionalKey(TableClass),
    }).annotate({ identifier: "UpdateReplicationGroupMemberAction" }),
  );

export type UpdateReplicationGroupMemberAction = {
  readonly RegionName: typeof Schema.String.Type;
  readonly KMSMasterKeyId?: typeof Schema.String.Type;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<ReplicaGlobalSecondaryIndex>;
  readonly TableClassOverride?: TableClass;
};

export const LocalSecondaryIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IndexName: IndexName,
    KeySchema: Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    Projection: Projection,
  }).annotate({ identifier: "LocalSecondaryIndex" }),
);

export type LocalSecondaryIndex = {
  readonly IndexName: IndexName;
  readonly KeySchema: ReadonlyArray<KeySchemaElement>;
  readonly Projection: Projection;
};

export const GlobalSecondaryIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IndexName: IndexName,
    KeySchema: Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    Projection: Projection,
    ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
    OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
    WarmThroughput: Schema.optionalKey(WarmThroughput),
  }).annotate({ identifier: "GlobalSecondaryIndex" }),
);

export type GlobalSecondaryIndex = {
  readonly IndexName: IndexName;
  readonly KeySchema: ReadonlyArray<KeySchemaElement>;
  readonly Projection: Projection;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: WarmThroughput;
};

export const LocalSecondaryIndexDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IndexName: Schema.optionalKey(IndexName),
      KeySchema: Schema.optionalKey(
        Schema.Array(KeySchemaElement).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      Projection: Schema.optionalKey(Projection),
      IndexSizeBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ItemCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      IndexArn: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "LocalSecondaryIndexDescription" }),
);

export type LocalSecondaryIndexDescription = {
  readonly IndexName?: IndexName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
  readonly IndexSizeBytes?: typeof Schema.Number.Type;
  readonly ItemCount?: typeof Schema.Number.Type;
  readonly IndexArn?: typeof Schema.String.Type;
};

export const CreateGlobalSecondaryIndexAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: IndexName,
      KeySchema: Schema.Array(KeySchemaElement).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      Projection: Projection,
      ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
      OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
      WarmThroughput: Schema.optionalKey(WarmThroughput),
    }).annotate({ identifier: "CreateGlobalSecondaryIndexAction" }),
  );

export type CreateGlobalSecondaryIndexAction = {
  readonly IndexName: IndexName;
  readonly KeySchema: ReadonlyArray<KeySchemaElement>;
  readonly Projection: Projection;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: WarmThroughput;
};

export const LocalSecondaryIndexInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IndexName: Schema.optionalKey(IndexName),
    KeySchema: Schema.optionalKey(
      Schema.Array(KeySchemaElement).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Projection: Schema.optionalKey(Projection),
  }).annotate({ identifier: "LocalSecondaryIndexInfo" }),
);

export type LocalSecondaryIndexInfo = {
  readonly IndexName?: IndexName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
};

export const GlobalSecondaryIndexInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IndexName: Schema.optionalKey(IndexName),
    KeySchema: Schema.optionalKey(
      Schema.Array(KeySchemaElement).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Projection: Schema.optionalKey(Projection),
    ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
    OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  }).annotate({ identifier: "GlobalSecondaryIndexInfo" }),
);

export type GlobalSecondaryIndexInfo = {
  readonly IndexName?: IndexName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
};

export const VectorIndex = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IndexName: IndexName,
    VectorAttribute: VectorAttributeDefinition,
    SearchSchema: Schema.optionalKey(
      Schema.Array(SearchSchemaElement).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Projection: Projection,
    Dimensions: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    DistanceFunction: VectorDistanceFunction,
  }).annotate({ identifier: "VectorIndex" }),
);

export type VectorIndex = {
  readonly IndexName: IndexName;
  readonly VectorAttribute: VectorAttributeDefinition;
  readonly SearchSchema?: ReadonlyArray<SearchSchemaElement>;
  readonly Projection: Projection;
  readonly Dimensions: typeof Schema.Number.Type;
  readonly DistanceFunction: VectorDistanceFunction;
};

export const VectorIndexDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IndexName: Schema.optionalKey(IndexName),
    SearchSchema: Schema.optionalKey(
      Schema.Array(SearchSchemaElement).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Projection: Schema.optionalKey(Projection),
    VectorAttribute: Schema.optionalKey(VectorAttributeDefinition),
    Dimensions: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DistanceFunction: Schema.optionalKey(VectorDistanceFunction),
    IndexStatus: Schema.optionalKey(IndexStatus),
    Backfilling: Schema.optionalKey(Schema.Boolean),
    IndexSizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ItemCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    IndexArn: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "VectorIndexDescription" }),
);

export type VectorIndexDescription = {
  readonly IndexName?: IndexName;
  readonly SearchSchema?: ReadonlyArray<SearchSchemaElement>;
  readonly Projection?: Projection;
  readonly VectorAttribute?: VectorAttributeDefinition;
  readonly Dimensions?: typeof Schema.Number.Type;
  readonly DistanceFunction?: VectorDistanceFunction;
  readonly IndexStatus?: IndexStatus;
  readonly Backfilling?: typeof Schema.Boolean.Type;
  readonly IndexSizeBytes?: typeof Schema.Number.Type;
  readonly ItemCount?: typeof Schema.Number.Type;
  readonly IndexArn?: typeof Schema.String.Type;
};

export const CreateVectorIndexAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IndexName: IndexName,
    VectorAttribute: VectorAttributeDefinition,
    SearchSchema: Schema.optionalKey(
      Schema.Array(SearchSchemaElement).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Projection: Projection,
    Dimensions: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    DistanceFunction: VectorDistanceFunction,
  }).annotate({ identifier: "CreateVectorIndexAction" }),
);

export type CreateVectorIndexAction = {
  readonly IndexName: IndexName;
  readonly VectorAttribute: VectorAttributeDefinition;
  readonly SearchSchema?: ReadonlyArray<SearchSchemaElement>;
  readonly Projection: Projection;
  readonly Dimensions: typeof Schema.Number.Type;
  readonly DistanceFunction: VectorDistanceFunction;
};

export const VectorIndexInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IndexName: Schema.optionalKey(IndexName),
    VectorAttribute: Schema.optionalKey(VectorAttributeDefinition),
    SearchSchema: Schema.optionalKey(
      Schema.Array(SearchSchemaElement).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Projection: Schema.optionalKey(Projection),
    Dimensions: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DistanceFunction: Schema.optionalKey(VectorDistanceFunction),
  }).annotate({ identifier: "VectorIndexInfo" }),
);

export type VectorIndexInfo = {
  readonly IndexName?: IndexName;
  readonly VectorAttribute?: VectorAttributeDefinition;
  readonly SearchSchema?: ReadonlyArray<SearchSchemaElement>;
  readonly Projection?: Projection;
  readonly Dimensions?: typeof Schema.Number.Type;
  readonly DistanceFunction?: VectorDistanceFunction;
};

export const GlobalSecondaryIndexDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      IndexName: Schema.optionalKey(IndexName),
      KeySchema: Schema.optionalKey(
        Schema.Array(KeySchemaElement).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      Projection: Schema.optionalKey(Projection),
      IndexStatus: Schema.optionalKey(IndexStatus),
      Backfilling: Schema.optionalKey(Schema.Boolean),
      ProvisionedThroughput: Schema.optionalKey(
        ProvisionedThroughputDescription,
      ),
      IndexSizeBytes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      ItemCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      IndexArn: Schema.optionalKey(Schema.String),
      OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
      WarmThroughput: Schema.optionalKey(
        GlobalSecondaryIndexWarmThroughputDescription,
      ),
    }).annotate({ identifier: "GlobalSecondaryIndexDescription" }),
);

export type GlobalSecondaryIndexDescription = {
  readonly IndexName?: IndexName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
  readonly IndexStatus?: IndexStatus;
  readonly Backfilling?: typeof Schema.Boolean.Type;
  readonly ProvisionedThroughput?: ProvisionedThroughputDescription;
  readonly IndexSizeBytes?: typeof Schema.Number.Type;
  readonly ItemCount?: typeof Schema.Number.Type;
  readonly IndexArn?: typeof Schema.String.Type;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: GlobalSecondaryIndexWarmThroughputDescription;
};

export const ReplicaGlobalSecondaryIndexDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: Schema.optionalKey(IndexName),
      ProvisionedThroughputOverride: Schema.optionalKey(
        ProvisionedThroughputOverride,
      ),
      OnDemandThroughputOverride: Schema.optionalKey(
        OnDemandThroughputOverride,
      ),
      WarmThroughput: Schema.optionalKey(
        GlobalSecondaryIndexWarmThroughputDescription,
      ),
    }).annotate({ identifier: "ReplicaGlobalSecondaryIndexDescription" }),
  );

export type ReplicaGlobalSecondaryIndexDescription = {
  readonly IndexName?: IndexName;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly WarmThroughput?: GlobalSecondaryIndexWarmThroughputDescription;
};

export const ContinuousBackupsDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ContinuousBackupsStatus: ContinuousBackupsStatus,
      PointInTimeRecoveryDescription: Schema.optionalKey(
        PointInTimeRecoveryDescription,
      ),
    }).annotate({ identifier: "ContinuousBackupsDescription" }),
);

export type ContinuousBackupsDescription = {
  readonly ContinuousBackupsStatus: ContinuousBackupsStatus;
  readonly PointInTimeRecoveryDescription?: PointInTimeRecoveryDescription;
};

export const InputFormatOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Csv: Schema.optionalKey(CsvOptions),
  }).annotate({ identifier: "InputFormatOptions" }),
);

export type InputFormatOptions = {
  readonly Csv?: CsvOptions;
};

export const AutoScalingSettingsUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MinimumUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MaximumUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AutoScalingDisabled: Schema.optionalKey(Schema.Boolean),
    AutoScalingRoleArn: Schema.optionalKey(AutoScalingRoleArn),
    ScalingPolicyUpdate: Schema.optionalKey(AutoScalingPolicyUpdate),
  }).annotate({ identifier: "AutoScalingSettingsUpdate" }),
);

export type AutoScalingSettingsUpdate = {
  readonly MinimumUnits?: typeof Schema.Number.Type;
  readonly MaximumUnits?: typeof Schema.Number.Type;
  readonly AutoScalingDisabled?: typeof Schema.Boolean.Type;
  readonly AutoScalingRoleArn?: AutoScalingRoleArn;
  readonly ScalingPolicyUpdate?: AutoScalingPolicyUpdate;
};

export const AutoScalingSettingsDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MinimumUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MaximumUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      AutoScalingDisabled: Schema.optionalKey(Schema.Boolean),
      AutoScalingRoleArn: Schema.optionalKey(Schema.String),
      ScalingPolicies: Schema.optionalKey(
        Schema.Array(AutoScalingPolicyDescription),
      ),
    }).annotate({ identifier: "AutoScalingSettingsDescription" }),
);

export type AutoScalingSettingsDescription = {
  readonly MinimumUnits?: typeof Schema.Number.Type;
  readonly MaximumUnits?: typeof Schema.Number.Type;
  readonly AutoScalingDisabled?: typeof Schema.Boolean.Type;
  readonly AutoScalingRoleArn?: typeof Schema.String.Type;
  readonly ScalingPolicies?: ReadonlyArray<AutoScalingPolicyDescription>;
};

export const ListImportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportSummaryList: Schema.optionalKey(Schema.Array(ImportSummary)),
    NextToken: Schema.optionalKey(ImportNextToken),
  }),
);

export type ListImportsOutput = {
  readonly ImportSummaryList?: ReadonlyArray<ImportSummary>;
  readonly NextToken?: ImportNextToken;
};

export const BatchExecuteStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Statements: Schema.Array(BatchStatementRequest).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  }),
);

export type BatchExecuteStatementInput = {
  readonly Statements: ReadonlyArray<BatchStatementRequest>;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const GetItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
    Key: Key,
    AttributesToGet: Schema.optionalKey(
      Schema.Array(AttributeName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ConsistentRead: Schema.optionalKey(Schema.Boolean),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    ProjectionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  }),
);

export type GetItemInput = {
  readonly TableName: TableArn;
  readonly Key: Key;
  readonly AttributesToGet?: ReadonlyArray<AttributeName>;
  readonly ConsistentRead?: typeof Schema.Boolean.Type;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ProjectionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
};

export const KeysAndAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Keys: Schema.Array(Key).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    AttributesToGet: Schema.optionalKey(
      Schema.Array(AttributeName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    ConsistentRead: Schema.optionalKey(Schema.Boolean),
    ProjectionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  }).annotate({ identifier: "KeysAndAttributes" }),
);

export type KeysAndAttributes = {
  readonly Keys: ReadonlyArray<Key>;
  readonly AttributesToGet?: ReadonlyArray<AttributeName>;
  readonly ConsistentRead?: typeof Schema.Boolean.Type;
  readonly ProjectionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
};

export const Get = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Key,
    TableName: TableArn,
    ProjectionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
  }).annotate({ identifier: "Get" }),
);

export type Get = {
  readonly Key: Key;
  readonly TableName: TableArn;
  readonly ProjectionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
};

export const DeleteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Key,
  }).annotate({ identifier: "DeleteRequest" }),
);

export type DeleteRequest = {
  readonly Key: Key;
};

export const SearchVectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
    IndexName: IndexName,
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
    ProjectionExpression: Schema.optionalKey(Schema.String),
    SearchVector: Schema.Array(AttributeValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(4096).annotate({
        expected: "a value with a length of at most 4096",
      }),
    ),
    SearchConditionExpression: Schema.optionalKey(Schema.String),
    TopK: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type SearchVectorsInput = {
  readonly TableName: TableArn;
  readonly IndexName: IndexName;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ProjectionExpression?: typeof Schema.String.Type;
  readonly SearchVector: ReadonlyArray<AttributeValue>;
  readonly SearchConditionExpression?: typeof Schema.String.Type;
  readonly TopK: typeof Schema.Number.Type;
};

export const FilterSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FilterExpression: Schema.optionalKey(Schema.String),
    ProjectionExpression: Schema.optionalKey(Schema.String),
    KeyConditionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  }).annotate({ identifier: "FilterSpecification" }),
);

export type FilterSpecification = {
  readonly FilterExpression?: typeof Schema.String.Type;
  readonly ProjectionExpression?: typeof Schema.String.Type;
  readonly KeyConditionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
};

export const ConditionCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Key,
    TableName: TableArn,
    ConditionExpression: Schema.String,
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "ConditionCheck" }),
);

export type ConditionCheck = {
  readonly Key: Key;
  readonly TableName: TableArn;
  readonly ConditionExpression: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const Delete = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Key,
    TableName: TableArn,
    ConditionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "Delete" }),
);

export type Delete = {
  readonly Key: Key;
  readonly TableName: TableArn;
  readonly ConditionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const Update = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Key,
    UpdateExpression: Schema.String,
    TableName: TableArn,
    ConditionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "Update" }),
);

export type Update = {
  readonly Key: Key;
  readonly UpdateExpression: typeof Schema.String.Type;
  readonly TableName: TableArn;
  readonly ConditionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const ConditionalCheckFailedException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
      Item: Schema.optionalKey(AttributeMap),
    }),
);

export type ConditionalCheckFailedException = {
  readonly message?: typeof Schema.String.Type;
  readonly Item?: AttributeMap;
};

export const ExecuteStatementOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Items: Schema.optionalKey(Schema.Array(AttributeMap)),
    NextToken: Schema.optionalKey(PartiQLNextToken),
    ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
    LastEvaluatedKey: Schema.optionalKey(Key),
  }),
);

export type ExecuteStatementOutput = {
  readonly Items?: ReadonlyArray<AttributeMap>;
  readonly NextToken?: PartiQLNextToken;
  readonly ConsumedCapacity?: ConsumedCapacity;
  readonly LastEvaluatedKey?: Key;
};

export const GetItemOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Item: Schema.optionalKey(AttributeMap),
    ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
  }),
);

export type GetItemOutput = {
  readonly Item?: AttributeMap;
  readonly ConsumedCapacity?: ConsumedCapacity;
};

export const QueryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Items: Schema.optionalKey(Schema.Array(AttributeMap)),
    Count: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ScannedCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    LastEvaluatedKey: Schema.optionalKey(Key),
    ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
  }),
);

export type QueryOutput = {
  readonly Items?: ReadonlyArray<AttributeMap>;
  readonly Count?: typeof Schema.Number.Type;
  readonly ScannedCount?: typeof Schema.Number.Type;
  readonly LastEvaluatedKey?: Key;
  readonly ConsumedCapacity?: ConsumedCapacity;
};

export const ScanOutput = QueryOutput;

export type ScanOutput = {
  readonly Items?: ReadonlyArray<AttributeMap>;
  readonly Count?: typeof Schema.Number.Type;
  readonly ScannedCount?: typeof Schema.Number.Type;
  readonly LastEvaluatedKey?: Key;
  readonly ConsumedCapacity?: ConsumedCapacity;
};

export const BatchGetResponseMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Array(AttributeMap)).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ).annotate({
      identifier: "BatchGetResponseMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BatchGetResponseMap = Readonly<
  Record<typeof Schema.String.Type, ReadonlyArray<AttributeMap>>
>;

export const ItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Item: Schema.optionalKey(AttributeMap),
  }).annotate({ identifier: "ItemResponse" }),
);

export type ItemResponse = {
  readonly Item?: AttributeMap;
};

export const CancellationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Item: Schema.optionalKey(AttributeMap),
    Code: Schema.optionalKey(Schema.String),
    Message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CancellationReason" }),
);

export type CancellationReason = {
  readonly Item?: AttributeMap;
  readonly Code?: typeof Schema.String.Type;
  readonly Message?: typeof Schema.String.Type;
};

export const SearchResultItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Item: Schema.optionalKey(AttributeMap),
    Score: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "SearchResultItem" }),
);

export type SearchResultItem = {
  readonly Item?: AttributeMap;
  readonly Score?: typeof Schema.Number.Type;
};

export const BatchStatementError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Code: Schema.optionalKey(BatchStatementErrorCodeEnum),
    Message: Schema.optionalKey(Schema.String),
    Item: Schema.optionalKey(AttributeMap),
  }).annotate({ identifier: "BatchStatementError" }),
);

export type BatchStatementError = {
  readonly Code?: BatchStatementErrorCodeEnum;
  readonly Message?: typeof Schema.String.Type;
  readonly Item?: AttributeMap;
};

export const ExecuteTransactionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TransactStatements: Schema.Array(ParameterizedStatement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  }),
);

export type ExecuteTransactionInput = {
  readonly TransactStatements: ReadonlyArray<ParameterizedStatement>;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const Put = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Item: PutItemInputAttributeMap,
    TableName: TableArn,
    ConditionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "Put" }),
);

export type Put = {
  readonly Item: PutItemInputAttributeMap;
  readonly TableName: TableArn;
  readonly ConditionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const PutRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Item: PutItemInputAttributeMap,
  }).annotate({ identifier: "PutRequest" }),
);

export type PutRequest = {
  readonly Item: PutItemInputAttributeMap;
};

export const ExpectedAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ExpectedAttributeValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).annotate({
      identifier: "ExpectedAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExpectedAttributeMap = Readonly<
  Record<typeof Schema.String.Type, ExpectedAttributeValue>
>;

export const ItemCollectionMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ItemCollectionKey: Schema.optionalKey(ItemCollectionKeyAttributeMap),
    SizeEstimateRangeGB: Schema.optionalKey(
      Schema.Array(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "ItemCollectionMetrics" }),
);

export type ItemCollectionMetrics = {
  readonly ItemCollectionKey?: ItemCollectionKeyAttributeMap;
  readonly SizeEstimateRangeGB?: ReadonlyArray<typeof Schema.Number.Type>;
};

export const KeyConditions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Condition).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).annotate({
      identifier: "KeyConditions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KeyConditions = Readonly<
  Record<typeof Schema.String.Type, Condition>
>;

export const FilterConditionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Condition).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).annotate({
      identifier: "FilterConditionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FilterConditionMap = Readonly<
  Record<typeof Schema.String.Type, Condition>
>;

export const AttributeUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValueUpdate).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(65535).annotate({
          expected: "a string with at most 65535 code points",
        }),
      ),
    ).annotate({
      identifier: "AttributeUpdates",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeUpdates = Readonly<
  Record<typeof Schema.String.Type, AttributeValueUpdate>
>;

export const ReplicationGroupUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Create: Schema.optionalKey(CreateReplicationGroupMemberAction),
    Update: Schema.optionalKey(UpdateReplicationGroupMemberAction),
    Delete: Schema.optionalKey(DeleteReplicationGroupMemberAction),
    Disassociate: Schema.optionalKey(DisassociateReplicationGroupMemberAction),
  }).annotate({ identifier: "ReplicationGroupUpdate" }),
);

export type ReplicationGroupUpdate = {
  readonly Create?: CreateReplicationGroupMemberAction;
  readonly Update?: UpdateReplicationGroupMemberAction;
  readonly Delete?: DeleteReplicationGroupMemberAction;
  readonly Disassociate?: DisassociateReplicationGroupMemberAction;
};

export const GlobalSecondaryIndexUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Update: Schema.optionalKey(UpdateGlobalSecondaryIndexAction),
    Create: Schema.optionalKey(CreateGlobalSecondaryIndexAction),
    Delete: Schema.optionalKey(DeleteGlobalSecondaryIndexAction),
  }).annotate({ identifier: "GlobalSecondaryIndexUpdate" }),
);

export type GlobalSecondaryIndexUpdate = {
  readonly Update?: UpdateGlobalSecondaryIndexAction;
  readonly Create?: CreateGlobalSecondaryIndexAction;
  readonly Delete?: DeleteGlobalSecondaryIndexAction;
};

export const CreateTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributeDefinitions: Schema.optionalKey(Schema.Array(AttributeDefinition)),
    TableName: TableArn,
    KeySchema: Schema.optionalKey(
      Schema.Array(KeySchemaElement).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    LocalSecondaryIndexes: Schema.optionalKey(
      Schema.Array(LocalSecondaryIndex),
    ),
    GlobalSecondaryIndexes: Schema.optionalKey(
      Schema.Array(GlobalSecondaryIndex),
    ),
    BillingMode: Schema.optionalKey(BillingMode),
    ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
    StreamSpecification: Schema.optionalKey(StreamSpecification),
    SSESpecification: Schema.optionalKey(SSESpecification),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    TableClass: Schema.optionalKey(TableClass),
    DeletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    WarmThroughput: Schema.optionalKey(WarmThroughput),
    ResourcePolicy: Schema.optionalKey(Schema.String),
    OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
    GlobalTableSourceArn: Schema.optionalKey(TableArn),
    GlobalTableSettingsReplicationMode: Schema.optionalKey(
      GlobalTableSettingsReplicationMode,
    ),
    VectorIndexes: Schema.optionalKey(Schema.Array(VectorIndex)),
  }),
);

export type CreateTableInput = {
  readonly AttributeDefinitions?: ReadonlyArray<AttributeDefinition>;
  readonly TableName: TableArn;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly LocalSecondaryIndexes?: ReadonlyArray<LocalSecondaryIndex>;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<GlobalSecondaryIndex>;
  readonly BillingMode?: BillingMode;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly StreamSpecification?: StreamSpecification;
  readonly SSESpecification?: SSESpecification;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly TableClass?: TableClass;
  readonly DeletionProtectionEnabled?: typeof Schema.Boolean.Type;
  readonly WarmThroughput?: WarmThroughput;
  readonly ResourcePolicy?: typeof Schema.String.Type;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly GlobalTableSourceArn?: TableArn;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
  readonly VectorIndexes?: ReadonlyArray<VectorIndex>;
};

export const RestoreTableFromBackupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TargetTableName: TableName,
      BackupArn: BackupArn,
      BillingModeOverride: Schema.optionalKey(BillingMode),
      GlobalSecondaryIndexOverride: Schema.optionalKey(
        Schema.Array(GlobalSecondaryIndex),
      ),
      LocalSecondaryIndexOverride: Schema.optionalKey(
        Schema.Array(LocalSecondaryIndex),
      ),
      ProvisionedThroughputOverride: Schema.optionalKey(ProvisionedThroughput),
      OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughput),
      SSESpecificationOverride: Schema.optionalKey(SSESpecification),
      VectorIndexOverride: Schema.optionalKey(Schema.Array(VectorIndex)),
    }),
);

export type RestoreTableFromBackupInput = {
  readonly TargetTableName: TableName;
  readonly BackupArn: BackupArn;
  readonly BillingModeOverride?: BillingMode;
  readonly GlobalSecondaryIndexOverride?: ReadonlyArray<GlobalSecondaryIndex>;
  readonly LocalSecondaryIndexOverride?: ReadonlyArray<LocalSecondaryIndex>;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughput;
  readonly OnDemandThroughputOverride?: OnDemandThroughput;
  readonly SSESpecificationOverride?: SSESpecification;
  readonly VectorIndexOverride?: ReadonlyArray<VectorIndex>;
};

export const RestoreTableToPointInTimeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceTableArn: Schema.optionalKey(TableArn),
      SourceTableName: Schema.optionalKey(TableName),
      TargetTableName: TableName,
      UseLatestRestorableTime: Schema.optionalKey(Schema.Boolean),
      RestoreDateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      BillingModeOverride: Schema.optionalKey(BillingMode),
      GlobalSecondaryIndexOverride: Schema.optionalKey(
        Schema.Array(GlobalSecondaryIndex),
      ),
      LocalSecondaryIndexOverride: Schema.optionalKey(
        Schema.Array(LocalSecondaryIndex),
      ),
      ProvisionedThroughputOverride: Schema.optionalKey(ProvisionedThroughput),
      OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughput),
      SSESpecificationOverride: Schema.optionalKey(SSESpecification),
      VectorIndexOverride: Schema.optionalKey(Schema.Array(VectorIndex)),
    }),
);

export type RestoreTableToPointInTimeInput = {
  readonly SourceTableArn?: TableArn;
  readonly SourceTableName?: TableName;
  readonly TargetTableName: TableName;
  readonly UseLatestRestorableTime?: typeof Schema.Boolean.Type;
  readonly RestoreDateTime?: typeof Schema.Number.Type;
  readonly BillingModeOverride?: BillingMode;
  readonly GlobalSecondaryIndexOverride?: ReadonlyArray<GlobalSecondaryIndex>;
  readonly LocalSecondaryIndexOverride?: ReadonlyArray<LocalSecondaryIndex>;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughput;
  readonly OnDemandThroughputOverride?: OnDemandThroughput;
  readonly SSESpecificationOverride?: SSESpecification;
  readonly VectorIndexOverride?: ReadonlyArray<VectorIndex>;
};

export const TableCreationParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableName,
    AttributeDefinitions: Schema.Array(AttributeDefinition),
    KeySchema: Schema.Array(KeySchemaElement).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    BillingMode: Schema.optionalKey(BillingMode),
    ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
    OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
    SSESpecification: Schema.optionalKey(SSESpecification),
    GlobalSecondaryIndexes: Schema.optionalKey(
      Schema.Array(GlobalSecondaryIndex),
    ),
    VectorIndexes: Schema.optionalKey(Schema.Array(VectorIndex)),
  }).annotate({ identifier: "TableCreationParameters" }),
);

export type TableCreationParameters = {
  readonly TableName: TableName;
  readonly AttributeDefinitions: ReadonlyArray<AttributeDefinition>;
  readonly KeySchema: ReadonlyArray<KeySchemaElement>;
  readonly BillingMode?: BillingMode;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly SSESpecification?: SSESpecification;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<GlobalSecondaryIndex>;
  readonly VectorIndexes?: ReadonlyArray<VectorIndex>;
};

export const VectorIndexUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Create: Schema.optionalKey(CreateVectorIndexAction),
    Delete: Schema.optionalKey(DeleteVectorIndexAction),
  }).annotate({ identifier: "VectorIndexUpdate" }),
);

export type VectorIndexUpdate = {
  readonly Create?: CreateVectorIndexAction;
  readonly Delete?: DeleteVectorIndexAction;
};

export const SourceTableFeatureDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocalSecondaryIndexes: Schema.optionalKey(
      Schema.Array(LocalSecondaryIndexInfo),
    ),
    GlobalSecondaryIndexes: Schema.optionalKey(
      Schema.Array(GlobalSecondaryIndexInfo),
    ),
    StreamDescription: Schema.optionalKey(StreamSpecification),
    TimeToLiveDescription: Schema.optionalKey(TimeToLiveDescription),
    SSEDescription: Schema.optionalKey(SSEDescription),
    VectorIndexes: Schema.optionalKey(Schema.Array(VectorIndexInfo)),
  }).annotate({ identifier: "SourceTableFeatureDetails" }),
);

export type SourceTableFeatureDetails = {
  readonly LocalSecondaryIndexes?: ReadonlyArray<LocalSecondaryIndexInfo>;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<GlobalSecondaryIndexInfo>;
  readonly StreamDescription?: StreamSpecification;
  readonly TimeToLiveDescription?: TimeToLiveDescription;
  readonly SSEDescription?: SSEDescription;
  readonly VectorIndexes?: ReadonlyArray<VectorIndexInfo>;
};

export const ReplicaDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.optionalKey(Schema.String),
    ReplicaStatus: Schema.optionalKey(ReplicaStatus),
    ReplicaArn: Schema.optionalKey(Schema.String),
    ReplicaStatusDescription: Schema.optionalKey(Schema.String),
    ReplicaStatusPercentProgress: Schema.optionalKey(Schema.String),
    KMSMasterKeyId: Schema.optionalKey(Schema.String),
    ProvisionedThroughputOverride: Schema.optionalKey(
      ProvisionedThroughputOverride,
    ),
    OnDemandThroughputOverride: Schema.optionalKey(OnDemandThroughputOverride),
    WarmThroughput: Schema.optionalKey(TableWarmThroughputDescription),
    GlobalSecondaryIndexes: Schema.optionalKey(
      Schema.Array(ReplicaGlobalSecondaryIndexDescription),
    ),
    ReplicaInaccessibleDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReplicaTableClassSummary: Schema.optionalKey(TableClassSummary),
    GlobalTableSettingsReplicationMode: Schema.optionalKey(
      GlobalTableSettingsReplicationMode,
    ),
  }).annotate({ identifier: "ReplicaDescription" }),
);

export type ReplicaDescription = {
  readonly RegionName?: typeof Schema.String.Type;
  readonly ReplicaStatus?: ReplicaStatus;
  readonly ReplicaArn?: typeof Schema.String.Type;
  readonly ReplicaStatusDescription?: typeof Schema.String.Type;
  readonly ReplicaStatusPercentProgress?: typeof Schema.String.Type;
  readonly KMSMasterKeyId?: typeof Schema.String.Type;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly WarmThroughput?: TableWarmThroughputDescription;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<ReplicaGlobalSecondaryIndexDescription>;
  readonly ReplicaInaccessibleDateTime?: typeof Schema.Number.Type;
  readonly ReplicaTableClassSummary?: TableClassSummary;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
};

export const DescribeContinuousBackupsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ContinuousBackupsDescription: Schema.optionalKey(
        ContinuousBackupsDescription,
      ),
    }),
);

export type DescribeContinuousBackupsOutput = {
  readonly ContinuousBackupsDescription?: ContinuousBackupsDescription;
};

export const UpdateContinuousBackupsOutput = DescribeContinuousBackupsOutput;

export type UpdateContinuousBackupsOutput = {
  readonly ContinuousBackupsDescription?: ContinuousBackupsDescription;
};

export const GlobalTableGlobalSecondaryIndexSettingsUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: IndexName,
      ProvisionedWriteCapacityUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ProvisionedWriteCapacityAutoScalingSettingsUpdate: Schema.optionalKey(
        AutoScalingSettingsUpdate,
      ),
    }).annotate({
      identifier: "GlobalTableGlobalSecondaryIndexSettingsUpdate",
    }),
  );

export type GlobalTableGlobalSecondaryIndexSettingsUpdate = {
  readonly IndexName: IndexName;
  readonly ProvisionedWriteCapacityUnits?: typeof Schema.Number.Type;
  readonly ProvisionedWriteCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
};

export const GlobalSecondaryIndexAutoScalingUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: Schema.optionalKey(IndexName),
      ProvisionedWriteCapacityAutoScalingUpdate: Schema.optionalKey(
        AutoScalingSettingsUpdate,
      ),
    }).annotate({ identifier: "GlobalSecondaryIndexAutoScalingUpdate" }),
  );

export type GlobalSecondaryIndexAutoScalingUpdate = {
  readonly IndexName?: IndexName;
  readonly ProvisionedWriteCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
};

export const ReplicaGlobalSecondaryIndexSettingsUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: IndexName,
      ProvisionedReadCapacityUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ProvisionedReadCapacityAutoScalingSettingsUpdate: Schema.optionalKey(
        AutoScalingSettingsUpdate,
      ),
    }).annotate({ identifier: "ReplicaGlobalSecondaryIndexSettingsUpdate" }),
  );

export type ReplicaGlobalSecondaryIndexSettingsUpdate = {
  readonly IndexName: IndexName;
  readonly ProvisionedReadCapacityUnits?: typeof Schema.Number.Type;
  readonly ProvisionedReadCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
};

export const ReplicaGlobalSecondaryIndexAutoScalingUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: Schema.optionalKey(IndexName),
      ProvisionedReadCapacityAutoScalingUpdate: Schema.optionalKey(
        AutoScalingSettingsUpdate,
      ),
    }).annotate({ identifier: "ReplicaGlobalSecondaryIndexAutoScalingUpdate" }),
  );

export type ReplicaGlobalSecondaryIndexAutoScalingUpdate = {
  readonly IndexName?: IndexName;
  readonly ProvisionedReadCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
};

export const ReplicaGlobalSecondaryIndexSettingsDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: IndexName,
      IndexStatus: Schema.optionalKey(IndexStatus),
      ProvisionedReadCapacityUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ProvisionedReadCapacityAutoScalingSettings: Schema.optionalKey(
        AutoScalingSettingsDescription,
      ),
      ProvisionedWriteCapacityUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ProvisionedWriteCapacityAutoScalingSettings: Schema.optionalKey(
        AutoScalingSettingsDescription,
      ),
    }).annotate({
      identifier: "ReplicaGlobalSecondaryIndexSettingsDescription",
    }),
  );

export type ReplicaGlobalSecondaryIndexSettingsDescription = {
  readonly IndexName: IndexName;
  readonly IndexStatus?: IndexStatus;
  readonly ProvisionedReadCapacityUnits?: typeof Schema.Number.Type;
  readonly ProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ProvisionedWriteCapacityUnits?: typeof Schema.Number.Type;
  readonly ProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
};

export const ReplicaGlobalSecondaryIndexAutoScalingDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IndexName: Schema.optionalKey(IndexName),
      IndexStatus: Schema.optionalKey(IndexStatus),
      ProvisionedReadCapacityAutoScalingSettings: Schema.optionalKey(
        AutoScalingSettingsDescription,
      ),
      ProvisionedWriteCapacityAutoScalingSettings: Schema.optionalKey(
        AutoScalingSettingsDescription,
      ),
    }).annotate({
      identifier: "ReplicaGlobalSecondaryIndexAutoScalingDescription",
    }),
  );

export type ReplicaGlobalSecondaryIndexAutoScalingDescription = {
  readonly IndexName?: IndexName;
  readonly IndexStatus?: IndexStatus;
  readonly ProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
};

export const BatchGetRequestMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, KeysAndAttributes).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ).annotate({
      identifier: "BatchGetRequestMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BatchGetRequestMap = Readonly<
  Record<typeof Schema.String.Type, KeysAndAttributes>
>;

export const TransactGetItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Get: Get,
  }).annotate({ identifier: "TransactGetItem" }),
);

export type TransactGetItem = {
  readonly Get: Get;
};

export const ExportTableToPointInTimeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TableArn: TableArn,
      ExportTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ClientToken: Schema.optionalKey(ClientToken),
      S3Bucket: S3Bucket,
      S3BucketOwner: Schema.optionalKey(S3BucketOwner),
      S3Prefix: Schema.optionalKey(S3Prefix),
      S3SseAlgorithm: Schema.optionalKey(S3SseAlgorithm),
      S3SseKmsKeyId: Schema.optionalKey(S3SseKmsKeyId),
      ExportFormat: Schema.optionalKey(ExportFormat),
      ExportType: Schema.optionalKey(ExportType),
      IncrementalExportSpecification: Schema.optionalKey(
        IncrementalExportSpecification,
      ),
      FilterSpecification: Schema.optionalKey(FilterSpecification),
    }),
);

export type ExportTableToPointInTimeInput = {
  readonly TableArn: TableArn;
  readonly ExportTime?: typeof Schema.Number.Type;
  readonly ClientToken?: ClientToken;
  readonly S3Bucket: S3Bucket;
  readonly S3BucketOwner?: S3BucketOwner;
  readonly S3Prefix?: S3Prefix;
  readonly S3SseAlgorithm?: S3SseAlgorithm;
  readonly S3SseKmsKeyId?: S3SseKmsKeyId;
  readonly ExportFormat?: ExportFormat;
  readonly ExportType?: ExportType;
  readonly IncrementalExportSpecification?: IncrementalExportSpecification;
  readonly FilterSpecification?: FilterSpecification;
};

export const ExportDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExportArn: Schema.optionalKey(ExportArn),
    ExportStatus: Schema.optionalKey(ExportStatus),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExportManifest: Schema.optionalKey(Schema.String),
    TableArn: Schema.optionalKey(TableArn),
    TableId: Schema.optionalKey(TableId),
    ExportTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ClientToken: Schema.optionalKey(ClientToken),
    S3Bucket: Schema.optionalKey(S3Bucket),
    S3BucketOwner: Schema.optionalKey(S3BucketOwner),
    S3Prefix: Schema.optionalKey(S3Prefix),
    S3SseAlgorithm: Schema.optionalKey(S3SseAlgorithm),
    S3SseKmsKeyId: Schema.optionalKey(S3SseKmsKeyId),
    FailureCode: Schema.optionalKey(Schema.String),
    FailureMessage: Schema.optionalKey(Schema.String),
    ExportFormat: Schema.optionalKey(ExportFormat),
    BilledSizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ItemCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ExportType: Schema.optionalKey(ExportType),
    IncrementalExportSpecification: Schema.optionalKey(
      IncrementalExportSpecification,
    ),
    FilterSpecification: Schema.optionalKey(FilterSpecification),
  }).annotate({ identifier: "ExportDescription" }),
);

export type ExportDescription = {
  readonly ExportArn?: ExportArn;
  readonly ExportStatus?: ExportStatus;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
  readonly ExportManifest?: typeof Schema.String.Type;
  readonly TableArn?: TableArn;
  readonly TableId?: TableId;
  readonly ExportTime?: typeof Schema.Number.Type;
  readonly ClientToken?: ClientToken;
  readonly S3Bucket?: S3Bucket;
  readonly S3BucketOwner?: S3BucketOwner;
  readonly S3Prefix?: S3Prefix;
  readonly S3SseAlgorithm?: S3SseAlgorithm;
  readonly S3SseKmsKeyId?: S3SseKmsKeyId;
  readonly FailureCode?: typeof Schema.String.Type;
  readonly FailureMessage?: typeof Schema.String.Type;
  readonly ExportFormat?: ExportFormat;
  readonly BilledSizeBytes?: typeof Schema.Number.Type;
  readonly ItemCount?: typeof Schema.Number.Type;
  readonly ExportType?: ExportType;
  readonly IncrementalExportSpecification?: IncrementalExportSpecification;
  readonly FilterSpecification?: FilterSpecification;
};

export const ExecuteTransactionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Responses: Schema.optionalKey(
      Schema.Array(ItemResponse).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
  }),
);

export type ExecuteTransactionOutput = {
  readonly Responses?: ReadonlyArray<ItemResponse>;
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
};

export const TransactGetItemsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
    Responses: Schema.optionalKey(
      Schema.Array(ItemResponse).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type TransactGetItemsOutput = {
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
  readonly Responses?: ReadonlyArray<ItemResponse>;
};

export const TransactionCanceledException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
      CancellationReasons: Schema.optionalKey(
        Schema.Array(CancellationReason).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    }),
);

export type TransactionCanceledException = {
  readonly Message?: typeof Schema.String.Type;
  readonly CancellationReasons?: ReadonlyArray<CancellationReason>;
};

export const SearchVectorsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConsumedCapacity: Schema.optionalKey(VectorCapacity),
    SearchResults: Schema.optionalKey(Schema.Array(SearchResultItem)),
  }),
);

export type SearchVectorsOutput = {
  readonly ConsumedCapacity?: VectorCapacity;
  readonly SearchResults?: ReadonlyArray<SearchResultItem>;
};

export const BatchStatementResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Error: Schema.optionalKey(BatchStatementError),
    TableName: Schema.optionalKey(TableName),
    Item: Schema.optionalKey(AttributeMap),
  }).annotate({ identifier: "BatchStatementResponse" }),
);

export type BatchStatementResponse = {
  readonly Error?: BatchStatementError;
  readonly TableName?: TableName;
  readonly Item?: AttributeMap;
};

export const TransactWriteItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConditionCheck: Schema.optionalKey(ConditionCheck),
    Put: Schema.optionalKey(Put),
    Delete: Schema.optionalKey(Delete),
    Update: Schema.optionalKey(Update),
  }).annotate({ identifier: "TransactWriteItem" }),
);

export type TransactWriteItem = {
  readonly ConditionCheck?: ConditionCheck;
  readonly Put?: Put;
  readonly Delete?: Delete;
  readonly Update?: Update;
};

export const WriteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PutRequest: Schema.optionalKey(PutRequest),
    DeleteRequest: Schema.optionalKey(DeleteRequest),
  }).annotate({ identifier: "WriteRequest" }),
);

export type WriteRequest = {
  readonly PutRequest?: PutRequest;
  readonly DeleteRequest?: DeleteRequest;
};

export const DeleteItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
    Key: Key,
    Expected: Schema.optionalKey(ExpectedAttributeMap),
    ConditionalOperator: Schema.optionalKey(ConditionalOperator),
    ReturnValues: Schema.optionalKey(ReturnValue),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: Schema.optionalKey(
      ReturnItemCollectionMetrics,
    ),
    ConditionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }),
);

export type DeleteItemInput = {
  readonly TableName: TableArn;
  readonly Key: Key;
  readonly Expected?: ExpectedAttributeMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ReturnValues?: ReturnValue;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  readonly ConditionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const PutItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
    Item: PutItemInputAttributeMap,
    Expected: Schema.optionalKey(ExpectedAttributeMap),
    ReturnValues: Schema.optionalKey(ReturnValue),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: Schema.optionalKey(
      ReturnItemCollectionMetrics,
    ),
    ConditionalOperator: Schema.optionalKey(ConditionalOperator),
    ConditionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }),
);

export type PutItemInput = {
  readonly TableName: TableArn;
  readonly Item: PutItemInputAttributeMap;
  readonly Expected?: ExpectedAttributeMap;
  readonly ReturnValues?: ReturnValue;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ConditionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const DeleteItemOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Attributes: Schema.optionalKey(AttributeMap),
    ConsumedCapacity: Schema.optionalKey(ConsumedCapacity),
    ItemCollectionMetrics: Schema.optionalKey(ItemCollectionMetrics),
  }),
);

export type DeleteItemOutput = {
  readonly Attributes?: AttributeMap;
  readonly ConsumedCapacity?: ConsumedCapacity;
  readonly ItemCollectionMetrics?: ItemCollectionMetrics;
};

export const PutItemOutput = DeleteItemOutput;

export type PutItemOutput = {
  readonly Attributes?: AttributeMap;
  readonly ConsumedCapacity?: ConsumedCapacity;
  readonly ItemCollectionMetrics?: ItemCollectionMetrics;
};

export const UpdateItemOutput = DeleteItemOutput;

export type UpdateItemOutput = {
  readonly Attributes?: AttributeMap;
  readonly ConsumedCapacity?: ConsumedCapacity;
  readonly ItemCollectionMetrics?: ItemCollectionMetrics;
};

export const ItemCollectionMetricsPerTable = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, Schema.Array(ItemCollectionMetrics)).check(
      Schema.isPropertyNames(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ).annotate({
        identifier: "ItemCollectionMetricsPerTable",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ItemCollectionMetricsPerTable = Readonly<
  Record<typeof Schema.String.Type, ReadonlyArray<ItemCollectionMetrics>>
>;

export const QueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
    IndexName: Schema.optionalKey(IndexName),
    Select: Schema.optionalKey(Select),
    AttributesToGet: Schema.optionalKey(
      Schema.Array(AttributeName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ConsistentRead: Schema.optionalKey(Schema.Boolean),
    KeyConditions: Schema.optionalKey(KeyConditions),
    QueryFilter: Schema.optionalKey(FilterConditionMap),
    ConditionalOperator: Schema.optionalKey(ConditionalOperator),
    ScanIndexForward: Schema.optionalKey(Schema.Boolean),
    ExclusiveStartKey: Schema.optionalKey(Key),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    ProjectionExpression: Schema.optionalKey(Schema.String),
    FilterExpression: Schema.optionalKey(Schema.String),
    KeyConditionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
  }),
);

export type QueryInput = {
  readonly TableName: TableArn;
  readonly IndexName?: IndexName;
  readonly Select?: Select;
  readonly AttributesToGet?: ReadonlyArray<AttributeName>;
  readonly Limit?: typeof Schema.Number.Type;
  readonly ConsistentRead?: typeof Schema.Boolean.Type;
  readonly KeyConditions?: KeyConditions;
  readonly QueryFilter?: FilterConditionMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ScanIndexForward?: typeof Schema.Boolean.Type;
  readonly ExclusiveStartKey?: Key;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ProjectionExpression?: typeof Schema.String.Type;
  readonly FilterExpression?: typeof Schema.String.Type;
  readonly KeyConditionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
};

export const ScanInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
    IndexName: Schema.optionalKey(IndexName),
    AttributesToGet: Schema.optionalKey(
      Schema.Array(AttributeName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Select: Schema.optionalKey(Select),
    ScanFilter: Schema.optionalKey(FilterConditionMap),
    ConditionalOperator: Schema.optionalKey(ConditionalOperator),
    ExclusiveStartKey: Schema.optionalKey(Key),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    TotalSegments: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    Segment: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(999999).annotate({
          expected: "a value less than or equal to 999999",
        }),
      ),
    ),
    ProjectionExpression: Schema.optionalKey(Schema.String),
    FilterExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
    ConsistentRead: Schema.optionalKey(Schema.Boolean),
  }),
);

export type ScanInput = {
  readonly TableName: TableArn;
  readonly IndexName?: IndexName;
  readonly AttributesToGet?: ReadonlyArray<AttributeName>;
  readonly Limit?: typeof Schema.Number.Type;
  readonly Select?: Select;
  readonly ScanFilter?: FilterConditionMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ExclusiveStartKey?: Key;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly TotalSegments?: typeof Schema.Number.Type;
  readonly Segment?: typeof Schema.Number.Type;
  readonly ProjectionExpression?: typeof Schema.String.Type;
  readonly FilterExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ConsistentRead?: typeof Schema.Boolean.Type;
};

export const UpdateItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableName: TableArn,
    Key: Key,
    AttributeUpdates: Schema.optionalKey(AttributeUpdates),
    Expected: Schema.optionalKey(ExpectedAttributeMap),
    ConditionalOperator: Schema.optionalKey(ConditionalOperator),
    ReturnValues: Schema.optionalKey(ReturnValue),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: Schema.optionalKey(
      ReturnItemCollectionMetrics,
    ),
    UpdateExpression: Schema.optionalKey(Schema.String),
    ConditionExpression: Schema.optionalKey(Schema.String),
    ExpressionAttributeNames: Schema.optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: Schema.optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: Schema.optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }),
);

export type UpdateItemInput = {
  readonly TableName: TableArn;
  readonly Key: Key;
  readonly AttributeUpdates?: AttributeUpdates;
  readonly Expected?: ExpectedAttributeMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ReturnValues?: ReturnValue;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  readonly UpdateExpression?: typeof Schema.String.Type;
  readonly ConditionExpression?: typeof Schema.String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const ImportTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ClientToken: Schema.optionalKey(ClientToken),
    S3BucketSource: S3BucketSource,
    InputFormat: InputFormat,
    InputFormatOptions: Schema.optionalKey(InputFormatOptions),
    InputCompressionType: Schema.optionalKey(InputCompressionType),
    TableCreationParameters: TableCreationParameters,
  }),
);

export type ImportTableInput = {
  readonly ClientToken?: ClientToken;
  readonly S3BucketSource: S3BucketSource;
  readonly InputFormat: InputFormat;
  readonly InputFormatOptions?: InputFormatOptions;
  readonly InputCompressionType?: InputCompressionType;
  readonly TableCreationParameters: TableCreationParameters;
};

export const ImportTableDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportArn: Schema.optionalKey(ImportArn),
    ImportStatus: Schema.optionalKey(ImportStatus),
    TableArn: Schema.optionalKey(TableArn),
    TableId: Schema.optionalKey(TableId),
    ClientToken: Schema.optionalKey(ClientToken),
    S3BucketSource: Schema.optionalKey(S3BucketSource),
    ErrorCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CloudWatchLogGroupArn: Schema.optionalKey(CloudWatchLogGroupArn),
    InputFormat: Schema.optionalKey(InputFormat),
    InputFormatOptions: Schema.optionalKey(InputFormatOptions),
    InputCompressionType: Schema.optionalKey(InputCompressionType),
    TableCreationParameters: Schema.optionalKey(TableCreationParameters),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ProcessedSizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ProcessedItemCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ImportedItemCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    FailureCode: Schema.optionalKey(Schema.String),
    FailureMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ImportTableDescription" }),
);

export type ImportTableDescription = {
  readonly ImportArn?: ImportArn;
  readonly ImportStatus?: ImportStatus;
  readonly TableArn?: TableArn;
  readonly TableId?: TableId;
  readonly ClientToken?: ClientToken;
  readonly S3BucketSource?: S3BucketSource;
  readonly ErrorCount?: typeof Schema.Number.Type;
  readonly CloudWatchLogGroupArn?: CloudWatchLogGroupArn;
  readonly InputFormat?: InputFormat;
  readonly InputFormatOptions?: InputFormatOptions;
  readonly InputCompressionType?: InputCompressionType;
  readonly TableCreationParameters?: TableCreationParameters;
  readonly StartTime?: typeof Schema.Number.Type;
  readonly EndTime?: typeof Schema.Number.Type;
  readonly ProcessedSizeBytes?: typeof Schema.Number.Type;
  readonly ProcessedItemCount?: typeof Schema.Number.Type;
  readonly ImportedItemCount?: typeof Schema.Number.Type;
  readonly FailureCode?: typeof Schema.String.Type;
  readonly FailureMessage?: typeof Schema.String.Type;
};

export const UpdateTableInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributeDefinitions: Schema.optionalKey(Schema.Array(AttributeDefinition)),
    TableName: TableArn,
    BillingMode: Schema.optionalKey(BillingMode),
    ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
    GlobalSecondaryIndexUpdates: Schema.optionalKey(
      Schema.Array(GlobalSecondaryIndexUpdate),
    ),
    StreamSpecification: Schema.optionalKey(StreamSpecification),
    SSESpecification: Schema.optionalKey(SSESpecification),
    ReplicaUpdates: Schema.optionalKey(
      Schema.Array(ReplicationGroupUpdate).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    TableClass: Schema.optionalKey(TableClass),
    DeletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    MultiRegionConsistency: Schema.optionalKey(MultiRegionConsistency),
    GlobalTableWitnessUpdates: Schema.optionalKey(
      Schema.Array(GlobalTableWitnessGroupUpdate).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
    WarmThroughput: Schema.optionalKey(WarmThroughput),
    GlobalTableSettingsReplicationMode: Schema.optionalKey(
      GlobalTableSettingsReplicationMode,
    ),
    DisassociationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    VectorIndexUpdates: Schema.optionalKey(Schema.Array(VectorIndexUpdate)),
  }),
);

export type UpdateTableInput = {
  readonly AttributeDefinitions?: ReadonlyArray<AttributeDefinition>;
  readonly TableName: TableArn;
  readonly BillingMode?: BillingMode;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly GlobalSecondaryIndexUpdates?: ReadonlyArray<GlobalSecondaryIndexUpdate>;
  readonly StreamSpecification?: StreamSpecification;
  readonly SSESpecification?: SSESpecification;
  readonly ReplicaUpdates?: ReadonlyArray<ReplicationGroupUpdate>;
  readonly TableClass?: TableClass;
  readonly DeletionProtectionEnabled?: typeof Schema.Boolean.Type;
  readonly MultiRegionConsistency?: MultiRegionConsistency;
  readonly GlobalTableWitnessUpdates?: ReadonlyArray<GlobalTableWitnessGroupUpdate>;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: WarmThroughput;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
  readonly DisassociationProtectionEnabled?: typeof Schema.Boolean.Type;
  readonly VectorIndexUpdates?: ReadonlyArray<VectorIndexUpdate>;
};

export const BackupDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupDetails: Schema.optionalKey(BackupDetails),
    SourceTableDetails: Schema.optionalKey(SourceTableDetails),
    SourceTableFeatureDetails: Schema.optionalKey(SourceTableFeatureDetails),
  }).annotate({ identifier: "BackupDescription" }),
);

export type BackupDescription = {
  readonly BackupDetails?: BackupDetails;
  readonly SourceTableDetails?: SourceTableDetails;
  readonly SourceTableFeatureDetails?: SourceTableFeatureDetails;
};

export const GlobalTableDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplicationGroup: Schema.optionalKey(Schema.Array(ReplicaDescription)),
    GlobalTableArn: Schema.optionalKey(Schema.String),
    CreationDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    GlobalTableStatus: Schema.optionalKey(GlobalTableStatus),
    GlobalTableName: Schema.optionalKey(TableName),
  }).annotate({ identifier: "GlobalTableDescription" }),
);

export type GlobalTableDescription = {
  readonly ReplicationGroup?: ReadonlyArray<ReplicaDescription>;
  readonly GlobalTableArn?: typeof Schema.String.Type;
  readonly CreationDateTime?: typeof Schema.Number.Type;
  readonly GlobalTableStatus?: GlobalTableStatus;
  readonly GlobalTableName?: TableName;
};

export const TableDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AttributeDefinitions: Schema.optionalKey(Schema.Array(AttributeDefinition)),
    TableName: Schema.optionalKey(TableName),
    KeySchema: Schema.optionalKey(
      Schema.Array(KeySchemaElement).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    TableStatus: Schema.optionalKey(TableStatus),
    CreationDateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughputDescription),
    TableSizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ItemCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    TableArn: Schema.optionalKey(Schema.String),
    TableId: Schema.optionalKey(TableId),
    BillingModeSummary: Schema.optionalKey(BillingModeSummary),
    LocalSecondaryIndexes: Schema.optionalKey(
      Schema.Array(LocalSecondaryIndexDescription),
    ),
    GlobalSecondaryIndexes: Schema.optionalKey(
      Schema.Array(GlobalSecondaryIndexDescription),
    ),
    StreamSpecification: Schema.optionalKey(StreamSpecification),
    LatestStreamLabel: Schema.optionalKey(Schema.String),
    LatestStreamArn: Schema.optionalKey(StreamArn),
    GlobalTableVersion: Schema.optionalKey(Schema.String),
    Replicas: Schema.optionalKey(Schema.Array(ReplicaDescription)),
    GlobalTableWitnesses: Schema.optionalKey(
      Schema.Array(GlobalTableWitnessDescription),
    ),
    GlobalTableSettingsReplicationMode: Schema.optionalKey(
      GlobalTableSettingsReplicationMode,
    ),
    RestoreSummary: Schema.optionalKey(RestoreSummary),
    SSEDescription: Schema.optionalKey(SSEDescription),
    ArchivalSummary: Schema.optionalKey(ArchivalSummary),
    TableClassSummary: Schema.optionalKey(TableClassSummary),
    DeletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    DisassociationProtectionEnabled: Schema.optionalKey(Schema.Boolean),
    OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
    WarmThroughput: Schema.optionalKey(TableWarmThroughputDescription),
    MultiRegionConsistency: Schema.optionalKey(MultiRegionConsistency),
    VectorIndexes: Schema.optionalKey(Schema.Array(VectorIndexDescription)),
  }).annotate({ identifier: "TableDescription" }),
);

export type TableDescription = {
  readonly AttributeDefinitions?: ReadonlyArray<AttributeDefinition>;
  readonly TableName?: TableName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly TableStatus?: TableStatus;
  readonly CreationDateTime?: typeof Schema.Number.Type;
  readonly ProvisionedThroughput?: ProvisionedThroughputDescription;
  readonly TableSizeBytes?: typeof Schema.Number.Type;
  readonly ItemCount?: typeof Schema.Number.Type;
  readonly TableArn?: typeof Schema.String.Type;
  readonly TableId?: TableId;
  readonly BillingModeSummary?: BillingModeSummary;
  readonly LocalSecondaryIndexes?: ReadonlyArray<LocalSecondaryIndexDescription>;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<GlobalSecondaryIndexDescription>;
  readonly StreamSpecification?: StreamSpecification;
  readonly LatestStreamLabel?: typeof Schema.String.Type;
  readonly LatestStreamArn?: StreamArn;
  readonly GlobalTableVersion?: typeof Schema.String.Type;
  readonly Replicas?: ReadonlyArray<ReplicaDescription>;
  readonly GlobalTableWitnesses?: ReadonlyArray<GlobalTableWitnessDescription>;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
  readonly RestoreSummary?: RestoreSummary;
  readonly SSEDescription?: SSEDescription;
  readonly ArchivalSummary?: ArchivalSummary;
  readonly TableClassSummary?: TableClassSummary;
  readonly DeletionProtectionEnabled?: typeof Schema.Boolean.Type;
  readonly DisassociationProtectionEnabled?: typeof Schema.Boolean.Type;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: TableWarmThroughputDescription;
  readonly MultiRegionConsistency?: MultiRegionConsistency;
  readonly VectorIndexes?: ReadonlyArray<VectorIndexDescription>;
};

export const ReplicaSettingsUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.String,
    ReplicaProvisionedReadCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate: Schema.optionalKey(
      AutoScalingSettingsUpdate,
    ),
    ReplicaGlobalSecondaryIndexSettingsUpdate: Schema.optionalKey(
      Schema.Array(ReplicaGlobalSecondaryIndexSettingsUpdate).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    ),
    ReplicaTableClass: Schema.optionalKey(TableClass),
  }).annotate({ identifier: "ReplicaSettingsUpdate" }),
);

export type ReplicaSettingsUpdate = {
  readonly RegionName: typeof Schema.String.Type;
  readonly ReplicaProvisionedReadCapacityUnits?: typeof Schema.Number.Type;
  readonly ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  readonly ReplicaGlobalSecondaryIndexSettingsUpdate?: ReadonlyArray<ReplicaGlobalSecondaryIndexSettingsUpdate>;
  readonly ReplicaTableClass?: TableClass;
};

export const ReplicaAutoScalingUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.String,
    ReplicaGlobalSecondaryIndexUpdates: Schema.optionalKey(
      Schema.Array(ReplicaGlobalSecondaryIndexAutoScalingUpdate),
    ),
    ReplicaProvisionedReadCapacityAutoScalingUpdate: Schema.optionalKey(
      AutoScalingSettingsUpdate,
    ),
  }).annotate({ identifier: "ReplicaAutoScalingUpdate" }),
);

export type ReplicaAutoScalingUpdate = {
  readonly RegionName: typeof Schema.String.Type;
  readonly ReplicaGlobalSecondaryIndexUpdates?: ReadonlyArray<ReplicaGlobalSecondaryIndexAutoScalingUpdate>;
  readonly ReplicaProvisionedReadCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
};

export const ReplicaSettingsDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RegionName: Schema.String,
    ReplicaStatus: Schema.optionalKey(ReplicaStatus),
    ReplicaBillingModeSummary: Schema.optionalKey(BillingModeSummary),
    ReplicaProvisionedReadCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettings: Schema.optionalKey(
      AutoScalingSettingsDescription,
    ),
    ReplicaProvisionedWriteCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ReplicaProvisionedWriteCapacityAutoScalingSettings: Schema.optionalKey(
      AutoScalingSettingsDescription,
    ),
    ReplicaGlobalSecondaryIndexSettings: Schema.optionalKey(
      Schema.Array(ReplicaGlobalSecondaryIndexSettingsDescription),
    ),
    ReplicaTableClassSummary: Schema.optionalKey(TableClassSummary),
  }).annotate({ identifier: "ReplicaSettingsDescription" }),
);

export type ReplicaSettingsDescription = {
  readonly RegionName: typeof Schema.String.Type;
  readonly ReplicaStatus?: ReplicaStatus;
  readonly ReplicaBillingModeSummary?: BillingModeSummary;
  readonly ReplicaProvisionedReadCapacityUnits?: typeof Schema.Number.Type;
  readonly ReplicaProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaProvisionedWriteCapacityUnits?: typeof Schema.Number.Type;
  readonly ReplicaProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaGlobalSecondaryIndexSettings?: ReadonlyArray<ReplicaGlobalSecondaryIndexSettingsDescription>;
  readonly ReplicaTableClassSummary?: TableClassSummary;
};

export const ReplicaAutoScalingDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RegionName: Schema.optionalKey(Schema.String),
      GlobalSecondaryIndexes: Schema.optionalKey(
        Schema.Array(ReplicaGlobalSecondaryIndexAutoScalingDescription),
      ),
      ReplicaProvisionedReadCapacityAutoScalingSettings: Schema.optionalKey(
        AutoScalingSettingsDescription,
      ),
      ReplicaProvisionedWriteCapacityAutoScalingSettings: Schema.optionalKey(
        AutoScalingSettingsDescription,
      ),
      ReplicaStatus: Schema.optionalKey(ReplicaStatus),
    }).annotate({ identifier: "ReplicaAutoScalingDescription" }),
);

export type ReplicaAutoScalingDescription = {
  readonly RegionName?: typeof Schema.String.Type;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<ReplicaGlobalSecondaryIndexAutoScalingDescription>;
  readonly ReplicaProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaStatus?: ReplicaStatus;
};

export const BatchGetItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RequestItems: BatchGetRequestMap,
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  }),
);

export type BatchGetItemInput = {
  readonly RequestItems: BatchGetRequestMap;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const BatchGetItemOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Responses: Schema.optionalKey(BatchGetResponseMap),
    UnprocessedKeys: Schema.optionalKey(BatchGetRequestMap),
    ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
  }),
);

export type BatchGetItemOutput = {
  readonly Responses?: BatchGetResponseMap;
  readonly UnprocessedKeys?: BatchGetRequestMap;
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
};

export const TransactGetItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TransactItems: Schema.Array(TransactGetItem).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
  }),
);

export type TransactGetItemsInput = {
  readonly TransactItems: ReadonlyArray<TransactGetItem>;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const DescribeExportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ExportDescription: Schema.optionalKey(ExportDescription),
  }),
);

export type DescribeExportOutput = {
  readonly ExportDescription?: ExportDescription;
};

export const ExportTableToPointInTimeOutput = DescribeExportOutput;

export type ExportTableToPointInTimeOutput = {
  readonly ExportDescription?: ExportDescription;
};

export const BatchExecuteStatementOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Responses: Schema.optionalKey(Schema.Array(BatchStatementResponse)),
      ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
    }),
);

export type BatchExecuteStatementOutput = {
  readonly Responses?: ReadonlyArray<BatchStatementResponse>;
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
};

export const TransactWriteItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TransactItems: Schema.Array(TransactWriteItem).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: Schema.optionalKey(
      ReturnItemCollectionMetrics,
    ),
    ClientRequestToken: Schema.optionalKey(ClientRequestToken),
  }),
);

export type TransactWriteItemsInput = {
  readonly TransactItems: ReadonlyArray<TransactWriteItem>;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const BatchWriteItemRequestMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Array(WriteRequest).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
  ).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ).annotate({
      identifier: "BatchWriteItemRequestMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BatchWriteItemRequestMap = Readonly<
  Record<typeof Schema.String.Type, ReadonlyArray<WriteRequest>>
>;

export const TransactWriteItemsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
    ItemCollectionMetrics: Schema.optionalKey(ItemCollectionMetricsPerTable),
  }),
);

export type TransactWriteItemsOutput = {
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
  readonly ItemCollectionMetrics?: ItemCollectionMetricsPerTable;
};

export const DescribeImportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ImportTableDescription: ImportTableDescription,
  }),
);

export type DescribeImportOutput = {
  readonly ImportTableDescription: ImportTableDescription;
};

export const ImportTableOutput = DescribeImportOutput;

export type ImportTableOutput = {
  readonly ImportTableDescription: ImportTableDescription;
};

export const DeleteBackupOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BackupDescription: Schema.optionalKey(BackupDescription),
  }),
);

export type DeleteBackupOutput = {
  readonly BackupDescription?: BackupDescription;
};

export const DescribeBackupOutput = DeleteBackupOutput;

export type DescribeBackupOutput = {
  readonly BackupDescription?: BackupDescription;
};

export const CreateGlobalTableOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GlobalTableDescription: Schema.optionalKey(GlobalTableDescription),
  }),
);

export type CreateGlobalTableOutput = {
  readonly GlobalTableDescription?: GlobalTableDescription;
};

export const DescribeGlobalTableOutput = CreateGlobalTableOutput;

export type DescribeGlobalTableOutput = {
  readonly GlobalTableDescription?: GlobalTableDescription;
};

export const UpdateGlobalTableOutput = CreateGlobalTableOutput;

export type UpdateGlobalTableOutput = {
  readonly GlobalTableDescription?: GlobalTableDescription;
};

export const CreateTableOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TableDescription: Schema.optionalKey(TableDescription),
  }),
);

export type CreateTableOutput = {
  readonly TableDescription?: TableDescription;
};

export const DeleteTableOutput = CreateTableOutput;

export type DeleteTableOutput = {
  readonly TableDescription?: TableDescription;
};

export const DescribeTableOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Table: Schema.optionalKey(TableDescription),
  }),
);

export type DescribeTableOutput = {
  readonly Table?: TableDescription;
};

export const RestoreTableFromBackupOutput = CreateTableOutput;

export type RestoreTableFromBackupOutput = {
  readonly TableDescription?: TableDescription;
};

export const RestoreTableToPointInTimeOutput = CreateTableOutput;

export type RestoreTableToPointInTimeOutput = {
  readonly TableDescription?: TableDescription;
};

export const UpdateTableOutput = CreateTableOutput;

export type UpdateTableOutput = {
  readonly TableDescription?: TableDescription;
};

export const UpdateGlobalTableSettingsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      GlobalTableName: TableName,
      GlobalTableBillingMode: Schema.optionalKey(BillingMode),
      GlobalTableProvisionedWriteCapacityUnits: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate:
        Schema.optionalKey(AutoScalingSettingsUpdate),
      GlobalTableGlobalSecondaryIndexSettingsUpdate: Schema.optionalKey(
        Schema.Array(GlobalTableGlobalSecondaryIndexSettingsUpdate).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      ReplicaSettingsUpdate: Schema.optionalKey(
        Schema.Array(ReplicaSettingsUpdate).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
);

export type UpdateGlobalTableSettingsInput = {
  readonly GlobalTableName: TableName;
  readonly GlobalTableBillingMode?: BillingMode;
  readonly GlobalTableProvisionedWriteCapacityUnits?: typeof Schema.Number.Type;
  readonly GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  readonly GlobalTableGlobalSecondaryIndexSettingsUpdate?: ReadonlyArray<GlobalTableGlobalSecondaryIndexSettingsUpdate>;
  readonly ReplicaSettingsUpdate?: ReadonlyArray<ReplicaSettingsUpdate>;
};

export const UpdateTableReplicaAutoScalingInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GlobalSecondaryIndexUpdates: Schema.optionalKey(
        Schema.Array(GlobalSecondaryIndexAutoScalingUpdate).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      TableName: TableArn,
      ProvisionedWriteCapacityAutoScalingUpdate: Schema.optionalKey(
        AutoScalingSettingsUpdate,
      ),
      ReplicaUpdates: Schema.optionalKey(
        Schema.Array(ReplicaAutoScalingUpdate).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
    }),
  );

export type UpdateTableReplicaAutoScalingInput = {
  readonly GlobalSecondaryIndexUpdates?: ReadonlyArray<GlobalSecondaryIndexAutoScalingUpdate>;
  readonly TableName: TableArn;
  readonly ProvisionedWriteCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
  readonly ReplicaUpdates?: ReadonlyArray<ReplicaAutoScalingUpdate>;
};

export const DescribeGlobalTableSettingsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GlobalTableName: Schema.optionalKey(TableName),
      ReplicaSettings: Schema.optionalKey(
        Schema.Array(ReplicaSettingsDescription),
      ),
    }),
  );

export type DescribeGlobalTableSettingsOutput = {
  readonly GlobalTableName?: TableName;
  readonly ReplicaSettings?: ReadonlyArray<ReplicaSettingsDescription>;
};

export const UpdateGlobalTableSettingsOutput =
  DescribeGlobalTableSettingsOutput;

export type UpdateGlobalTableSettingsOutput = {
  readonly GlobalTableName?: TableName;
  readonly ReplicaSettings?: ReadonlyArray<ReplicaSettingsDescription>;
};

export const TableAutoScalingDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TableName: Schema.optionalKey(TableName),
      TableStatus: Schema.optionalKey(TableStatus),
      Replicas: Schema.optionalKey(Schema.Array(ReplicaAutoScalingDescription)),
    }).annotate({ identifier: "TableAutoScalingDescription" }),
);

export type TableAutoScalingDescription = {
  readonly TableName?: TableName;
  readonly TableStatus?: TableStatus;
  readonly Replicas?: ReadonlyArray<ReplicaAutoScalingDescription>;
};

export const BatchWriteItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RequestItems: BatchWriteItemRequestMap,
    ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: Schema.optionalKey(
      ReturnItemCollectionMetrics,
    ),
  }),
);

export type BatchWriteItemInput = {
  readonly RequestItems: BatchWriteItemRequestMap;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
};

export const BatchWriteItemOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UnprocessedItems: Schema.optionalKey(BatchWriteItemRequestMap),
    ItemCollectionMetrics: Schema.optionalKey(ItemCollectionMetricsPerTable),
    ConsumedCapacity: Schema.optionalKey(Schema.Array(ConsumedCapacity)),
  }),
);

export type BatchWriteItemOutput = {
  readonly UnprocessedItems?: BatchWriteItemRequestMap;
  readonly ItemCollectionMetrics?: ItemCollectionMetricsPerTable;
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
};

export const DescribeTableReplicaAutoScalingOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TableAutoScalingDescription: Schema.optionalKey(
        TableAutoScalingDescription,
      ),
    }),
  );

export type DescribeTableReplicaAutoScalingOutput = {
  readonly TableAutoScalingDescription?: TableAutoScalingDescription;
};

export const UpdateTableReplicaAutoScalingOutput =
  DescribeTableReplicaAutoScalingOutput;

export type UpdateTableReplicaAutoScalingOutput = {
  readonly TableAutoScalingDescription?: TableAutoScalingDescription;
};
