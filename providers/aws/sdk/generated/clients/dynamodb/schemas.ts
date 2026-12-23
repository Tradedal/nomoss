// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  type Codec,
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
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][-A-Za-z0-9_.]{0,126}[A-Za-z0-9]$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\$]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9A-Z]+[\\.\\-\\w]*[a-z0-9A-Z]+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9a-f]{16})+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\r\\n\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[,;:|\\t ]$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\x20-\\x21\\x23-\\x2B\\x2D-\\x7E]*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

export const InternalServerError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type InternalServerError = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceNotFoundException = InternalServerError;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidEndpointException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type InvalidEndpointException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ItemCollectionSizeLimitExceededException = InternalServerError;

export type ItemCollectionSizeLimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const ReplicatedWriteConflictException = InternalServerError;

export type ReplicatedWriteConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const BackupInUseException = InternalServerError;

export type BackupInUseException = {
  readonly message?: typeof Schema_String.Type;
};

export const ContinuousBackupsUnavailableException = InternalServerError;

export type ContinuousBackupsUnavailableException = {
  readonly message?: typeof Schema_String.Type;
};

export const LimitExceededException = InternalServerError;

export type LimitExceededException = {
  readonly message?: typeof Schema_String.Type;
};

export const TableInUseException = InternalServerError;

export type TableInUseException = {
  readonly message?: typeof Schema_String.Type;
};

export const TableNotFoundException = InternalServerError;

export type TableNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const GlobalTableAlreadyExistsException = InternalServerError;

export type GlobalTableAlreadyExistsException = {
  readonly message?: typeof Schema_String.Type;
};

export const ResourceInUseException = InternalServerError;

export type ResourceInUseException = {
  readonly message?: typeof Schema_String.Type;
};

export const BackupNotFoundException = InternalServerError;

export type BackupNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const TransactionConflictException = InternalServerError;

export type TransactionConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const PolicyNotFoundException = InternalServerError;

export type PolicyNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const DescribeEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type DescribeEndpointsRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const ExportNotFoundException = InternalServerError;

export type ExportNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const GlobalTableNotFoundException = InternalServerError;

export type GlobalTableNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ImportNotFoundException = InternalServerError;

export type ImportNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const DescribeLimitsInput = DescribeEndpointsRequest;

export type DescribeLimitsInput = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const DescribeLimitsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountMaxReadCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AccountMaxWriteCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    TableMaxReadCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    TableMaxWriteCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type DescribeLimitsOutput = {
  readonly AccountMaxReadCapacityUnits?: typeof Schema_Number.Type;
  readonly AccountMaxWriteCapacityUnits?: typeof Schema_Number.Type;
  readonly TableMaxReadCapacityUnits?: typeof Schema_Number.Type;
  readonly TableMaxWriteCapacityUnits?: typeof Schema_Number.Type;
};

export const DuplicateItemException = InternalServerError;

export type DuplicateItemException = {
  readonly message?: typeof Schema_String.Type;
};

export const IdempotentParameterMismatchException = InvalidEndpointException;

export type IdempotentParameterMismatchException = {
  readonly Message?: typeof Schema_String.Type;
};

export const TransactionInProgressException = InvalidEndpointException;

export type TransactionInProgressException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ExportConflictException = InternalServerError;

export type ExportConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidExportTimeException = InternalServerError;

export type InvalidExportTimeException = {
  readonly message?: typeof Schema_String.Type;
};

export const PointInTimeRecoveryUnavailableException = InternalServerError;

export type PointInTimeRecoveryUnavailableException = {
  readonly message?: typeof Schema_String.Type;
};

export const ImportConflictException = InternalServerError;

export type ImportConflictException = {
  readonly message?: typeof Schema_String.Type;
};

export const TableAlreadyExistsException = InternalServerError;

export type TableAlreadyExistsException = {
  readonly message?: typeof Schema_String.Type;
};

export const InvalidRestoreTimeException = InternalServerError;

export type InvalidRestoreTimeException = {
  readonly message?: typeof Schema_String.Type;
};

export const ReplicaAlreadyExistsException = InternalServerError;

export type ReplicaAlreadyExistsException = {
  readonly message?: typeof Schema_String.Type;
};

export const ReplicaNotFoundException = InternalServerError;

export type ReplicaNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const IndexNotFoundException = InternalServerError;

export type IndexNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const ReturnConsumedCapacity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INDEXES"), Literal("TOTAL"), Literal("NONE")]).annotate({
    identifier: "ReturnConsumedCapacity",
  }),
);

export type ReturnConsumedCapacity = "INDEXES" | "TOTAL" | "NONE";

export const ThrottlingReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: optionalKey(Schema_String),
    resource: optionalKey(Schema_String),
  }).annotate({ identifier: "ThrottlingReason" }),
);

export type ThrottlingReason = {
  readonly reason?: typeof Schema_String.Type;
  readonly resource?: typeof Schema_String.Type;
};

export const ReturnItemCollectionMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("SIZE"), Literal("NONE")]).annotate({
      identifier: "ReturnItemCollectionMetrics",
    }),
);

export type ReturnItemCollectionMetrics = "SIZE" | "NONE";

export const BulkOperationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(37),
    isMaxCodePoints(1024).annotate({ identifier: "BulkOperationArn" }),
  ),
);

export type BulkOperationArn = typeof Schema_String.Type;

export const BulkOperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("COMPLETED_WITH_ERRORS"),
    Literal("CANCELLING"),
    Literal("CANCELLED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "BulkOperationStatus" }),
);

export type BulkOperationStatus =
  | "IN_PROGRESS"
  | "COMPLETED"
  | "COMPLETED_WITH_ERRORS"
  | "CANCELLING"
  | "CANCELLED"
  | "FAILED";

export const TableArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "TableArn" }),
  ),
);

export type TableArn = typeof Schema_String.Type;

export const BackupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "BackupName" }),
  ),
);

export type BackupName = typeof Schema_String.Type;

export const TableName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "TableName" }),
  ),
);

export type TableName = typeof Schema_String.Type;

export const Replica = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: optionalKey(Schema_String),
  }).annotate({ identifier: "Replica" }),
);

export type Replica = {
  readonly RegionName?: typeof Schema_String.Type;
};

export const BillingMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PROVISIONED"), Literal("PAY_PER_REQUEST")]).annotate({
    identifier: "BillingMode",
  }),
);

export type BillingMode = "PROVISIONED" | "PAY_PER_REQUEST";

export const ProvisionedThroughput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReadCapacityUnits: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    WriteCapacityUnits: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "ProvisionedThroughput" }),
);

export type ProvisionedThroughput = {
  readonly ReadCapacityUnits: typeof Schema_Number.Type;
  readonly WriteCapacityUnits: typeof Schema_Number.Type;
};

export const TableClass = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("STANDARD_INFREQUENT_ACCESS")]).annotate({
    identifier: "TableClass",
  }),
);

export type TableClass = "STANDARD" | "STANDARD_INFREQUENT_ACCESS";

export const WarmThroughput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReadUnitsPerSecond: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    WriteUnitsPerSecond: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "WarmThroughput" }),
);

export type WarmThroughput = {
  readonly ReadUnitsPerSecond?: typeof Schema_Number.Type;
  readonly WriteUnitsPerSecond?: typeof Schema_Number.Type;
};

export const OnDemandThroughput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxReadRequestUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    MaxWriteRequestUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "OnDemandThroughput" }),
);

export type OnDemandThroughput = {
  readonly MaxReadRequestUnits?: typeof Schema_Number.Type;
  readonly MaxWriteRequestUnits?: typeof Schema_Number.Type;
};

export const GlobalTableSettingsReplicationMode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ENABLED"),
      Literal("DISABLED"),
      Literal("ENABLED_WITH_OVERRIDES"),
    ]).annotate({ identifier: "GlobalTableSettingsReplicationMode" }),
  );

export type GlobalTableSettingsReplicationMode =
  | "ENABLED"
  | "DISABLED"
  | "ENABLED_WITH_OVERRIDES";

export const BackupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(37),
    isMaxCodePoints(1024).annotate({ identifier: "BackupArn" }),
  ),
);

export type BackupArn = typeof Schema_String.Type;

export const ConditionalOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AND"), Literal("OR")]).annotate({
    identifier: "ConditionalOperator",
  }),
);

export type ConditionalOperator = "AND" | "OR";

export const ReturnValue = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NONE"),
    Literal("ALL_OLD"),
    Literal("UPDATED_OLD"),
    Literal("ALL_NEW"),
    Literal("UPDATED_NEW"),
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
    Union([Literal("ALL_OLD"), Literal("NONE")]).annotate({
      identifier: "ReturnValuesOnConditionCheckFailure",
    }),
  );

export type ReturnValuesOnConditionCheckFailure = "ALL_OLD" | "NONE";

export const ResourceArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1283).annotate({ identifier: "ResourceArnString" }),
  ),
);

export type ResourceArnString = typeof Schema_String.Type;

export const PolicyRevisionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "PolicyRevisionId" }),
  ),
);

export type PolicyRevisionId = typeof Schema_String.Type;

export const IndexName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "IndexName" }),
  ),
);

export type IndexName = typeof Schema_String.Type;

export const ContributorInsightsRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "ContributorInsightsRule" }),
  ),
);

export type ContributorInsightsRule = typeof Schema_String.Type;

export const ContributorInsightsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLING"),
    Literal("ENABLED"),
    Literal("DISABLING"),
    Literal("DISABLED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ContributorInsightsStatus" }),
);

export type ContributorInsightsStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED"
  | "FAILED";

export const FailureException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExceptionName: optionalKey(Schema_String),
    ExceptionDescription: optionalKey(Schema_String),
  }).annotate({ identifier: "FailureException" }),
);

export type FailureException = {
  readonly ExceptionName?: typeof Schema_String.Type;
  readonly ExceptionDescription?: typeof Schema_String.Type;
};

export const ContributorInsightsMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCESSED_AND_THROTTLED_KEYS"),
    Literal("THROTTLED_KEYS"),
  ]).annotate({ identifier: "ContributorInsightsMode" }),
);

export type ContributorInsightsMode =
  | "ACCESSED_AND_THROTTLED_KEYS"
  | "THROTTLED_KEYS";

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address: Schema_String,
    CachePeriodInMinutes: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(isInt()),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = {
  readonly Address: typeof Schema_String.Type;
  readonly CachePeriodInMinutes: typeof Schema_Number.Type;
};

export const ExportArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(37),
    isMaxCodePoints(1024).annotate({ identifier: "ExportArn" }),
  ),
);

export type ExportArn = typeof Schema_String.Type;

export const ImportArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(37),
    isMaxCodePoints(1024).annotate({ identifier: "ImportArn" }),
  ),
);

export type ImportArn = typeof Schema_String.Type;

export const StreamArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(37),
    isMaxCodePoints(1024).annotate({ identifier: "StreamArn" }),
  ),
);

export type StreamArn = typeof Schema_String.Type;

export const DestinationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLING"),
    Literal("ACTIVE"),
    Literal("DISABLING"),
    Literal("DISABLED"),
    Literal("ENABLE_FAILED"),
    Literal("UPDATING"),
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
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192).annotate({ identifier: "PartiQLStatement" }),
  ),
);

export type PartiQLStatement = typeof Schema_String.Type;

export const PartiQLNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32768).annotate({ identifier: "PartiQLNextToken" }),
  ),
);

export type PartiQLNextToken = typeof Schema_String.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36).annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "ClientToken" })),
);

export type ClientToken = typeof Schema_String.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof Schema_String.Type;

export const S3BucketOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "S3BucketOwner" }),
  ),
);

export type S3BucketOwner = typeof Schema_String.Type;

export const S3Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "S3Prefix" }),
  ),
);

export type S3Prefix = typeof Schema_String.Type;

export const S3SseAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AES256"), Literal("KMS")]).annotate({
    identifier: "S3SseAlgorithm",
  }),
);

export type S3SseAlgorithm = "AES256" | "KMS";

export const S3SseKmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "S3SseKmsKeyId" }),
  ),
);

export type S3SseKmsKeyId = typeof Schema_String.Type;

export const ExportFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DYNAMODB_JSON"), Literal("ION")]).annotate({
    identifier: "ExportFormat",
  }),
);

export type ExportFormat = "DYNAMODB_JSON" | "ION";

export const ExportType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FULL_EXPORT"), Literal("INCREMENTAL_EXPORT")]).annotate({
    identifier: "ExportType",
  }),
);

export type ExportType = "FULL_EXPORT" | "INCREMENTAL_EXPORT";

export const AttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(65535).annotate({ identifier: "AttributeName" }),
  ),
);

export type AttributeName = typeof Schema_String.Type;

export const InputFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DYNAMODB_JSON"), Literal("ION"), Literal("CSV")]).annotate({
    identifier: "InputFormat",
  }),
);

export type InputFormat = "DYNAMODB_JSON" | "ION" | "CSV";

export const InputCompressionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("GZIP"), Literal("ZSTD"), Literal("NONE")]).annotate({
    identifier: "InputCompressionType",
  }),
);

export type InputCompressionType = "GZIP" | "ZSTD" | "NONE";

export const BackupTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("USER"),
    Literal("SYSTEM"),
    Literal("AWS_BACKUP"),
    Literal("ALL"),
  ]).annotate({ identifier: "BackupTypeFilter" }),
);

export type BackupTypeFilter = "USER" | "SYSTEM" | "AWS_BACKUP" | "ALL";

export const BulkOperationNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_6.annotate({ identifier: "BulkOperationNextToken" }),
  ),
);

export type BulkOperationNextToken = typeof Schema_String.Type;

export const ImportNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(112),
    isMaxCodePoints(1024),
    schemaPattern_6.annotate({ identifier: "ImportNextToken" }),
  ),
);

export type ImportNextToken = typeof Schema_String.Type;

export const Select = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALL_ATTRIBUTES"),
    Literal("ALL_PROJECTED_ATTRIBUTES"),
    Literal("SPECIFIC_ATTRIBUTES"),
    Literal("COUNT"),
  ]).annotate({ identifier: "Select" }),
);

export type Select =
  | "ALL_ATTRIBUTES"
  | "ALL_PROJECTED_ATTRIBUTES"
  | "SPECIFIC_ATTRIBUTES"
  | "COUNT";

export const VectorCapacity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VectorSearchRequestBytes: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    VectorWriteRequestBytes: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "VectorCapacity" }),
);

export type VectorCapacity = {
  readonly VectorSearchRequestBytes?: typeof Schema_Number.Type;
  readonly VectorWriteRequestBytes?: typeof Schema_Number.Type;
};

export const BulkOperationPerformanceTier = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("STANDARD"), Literal("ACCELERATED")]).annotate({
      identifier: "BulkOperationPerformanceTier",
    }),
);

export type BulkOperationPerformanceTier = "STANDARD" | "ACCELERATED";

export const TagKeyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKeyString" }),
  ),
);

export type TagKeyString = typeof Schema_String.Type;

export const PointInTimeRecoverySpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PointInTimeRecoveryEnabled: Schema_Boolean,
      RecoveryPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(35).annotate({
            expected: "a value less than or equal to 35",
          }),
        ),
      ),
    }).annotate({ identifier: "PointInTimeRecoverySpecification" }),
  );

export type PointInTimeRecoverySpecification = {
  readonly PointInTimeRecoveryEnabled: typeof Schema_Boolean.Type;
  readonly RecoveryPeriodInDays?: typeof Schema_Number.Type;
};

export const ContributorInsightsAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLE"), Literal("DISABLE")]).annotate({
    identifier: "ContributorInsightsAction",
  }),
);

export type ContributorInsightsAction = "ENABLE" | "DISABLE";

export const MultiRegionConsistency = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EVENTUAL"), Literal("STRONG")]).annotate({
    identifier: "MultiRegionConsistency",
  }),
);

export type MultiRegionConsistency = "EVENTUAL" | "STRONG";

export const Capacity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReadCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    WriteCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Capacity" }),
);

export type Capacity = {
  readonly ReadCapacityUnits?: typeof Schema_Number.Type;
  readonly WriteCapacityUnits?: typeof Schema_Number.Type;
  readonly CapacityUnits?: typeof Schema_Number.Type;
};

export const BackupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("DELETED"),
    Literal("AVAILABLE"),
  ]).annotate({ identifier: "BackupStatus" }),
);

export type BackupStatus = "CREATING" | "DELETED" | "AVAILABLE";

export const BackupType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USER"), Literal("SYSTEM"), Literal("AWS_BACKUP")]).annotate({
    identifier: "BackupType",
  }),
);

export type BackupType = "USER" | "SYSTEM" | "AWS_BACKUP";

export const GlobalTableStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("DELETING"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "GlobalTableStatus" }),
);

export type GlobalTableStatus = "CREATING" | "ACTIVE" | "DELETING" | "UPDATING";

export const KeySchemaAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "KeySchemaAttributeName" }),
  ),
);

export type KeySchemaAttributeName = typeof Schema_String.Type;

export const ScalarAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("S"), Literal("N"), Literal("B")]).annotate({
    identifier: "ScalarAttributeType",
  }),
);

export type ScalarAttributeType = "S" | "N" | "B";

export const KeyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HASH"), Literal("RANGE")]).annotate({
    identifier: "KeyType",
  }),
);

export type KeyType = "HASH" | "RANGE";

export const StreamViewType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NEW_IMAGE"),
    Literal("OLD_IMAGE"),
    Literal("NEW_AND_OLD_IMAGES"),
    Literal("KEYS_ONLY"),
  ]).annotate({ identifier: "StreamViewType" }),
);

export type StreamViewType =
  | "NEW_IMAGE"
  | "OLD_IMAGE"
  | "NEW_AND_OLD_IMAGES"
  | "KEYS_ONLY";

export const SSEType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AES256"), Literal("KMS")]).annotate({
    identifier: "SSEType",
  }),
);

export type SSEType = "AES256" | "KMS";

export const TagValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValueString" }),
  ),
);

export type TagValueString = typeof Schema_String.Type;

export const VectorDistanceFunction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COSINE"),
    Literal("DOT_PRODUCT"),
    Literal("EUCLIDEAN"),
  ]).annotate({ identifier: "VectorDistanceFunction" }),
);

export type VectorDistanceFunction = "COSINE" | "DOT_PRODUCT" | "EUCLIDEAN";

export const TableStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("ACTIVE"),
    Literal("INACCESSIBLE_ENCRYPTION_CREDENTIALS"),
    Literal("ARCHIVING"),
    Literal("ARCHIVED"),
    Literal("REPLICATION_NOT_AUTHORIZED"),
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
    Struct({
      LastIncreaseDateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastDecreaseDateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NumberOfDecreasesToday: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      ReadCapacityUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      WriteCapacityUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "ProvisionedThroughputDescription" }),
  );

export type ProvisionedThroughputDescription = {
  readonly LastIncreaseDateTime?: typeof Schema_Number.Type;
  readonly LastDecreaseDateTime?: typeof Schema_Number.Type;
  readonly NumberOfDecreasesToday?: typeof Schema_Number.Type;
  readonly ReadCapacityUnits?: typeof Schema_Number.Type;
  readonly WriteCapacityUnits?: typeof Schema_Number.Type;
};

export const TableId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "TableId" })),
);

export type TableId = typeof Schema_String.Type;

export const ContinuousBackupsStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ContinuousBackupsStatus",
  }),
);

export type ContinuousBackupsStatus = "ENABLED" | "DISABLED";

export const ExportStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ExportStatus" }),
);

export type ExportStatus = "IN_PROGRESS" | "COMPLETED" | "FAILED";

export const ReplicaStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATION_FAILED"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("ACTIVE"),
    Literal("REGION_DISABLED"),
    Literal("INACCESSIBLE_ENCRYPTION_CREDENTIALS"),
    Literal("ARCHIVING"),
    Literal("ARCHIVED"),
    Literal("REPLICATION_NOT_AUTHORIZED"),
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
  Union([
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("CANCELLING"),
    Literal("CANCELLED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "ImportStatus" }),
);

export type ImportStatus =
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLING"
  | "CANCELLED"
  | "FAILED";

export const CloudWatchLogGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "CloudWatchLogGroupArn" }),
  ),
);

export type CloudWatchLogGroupArn = typeof Schema_String.Type;

export const ApproximateCreationDateTimePrecision =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("MILLISECOND"), Literal("MICROSECOND")]).annotate({
      identifier: "ApproximateCreationDateTimePrecision",
    }),
  );

export type ApproximateCreationDateTimePrecision =
  | "MILLISECOND"
  | "MICROSECOND";

export const TimeToLiveStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLING"),
    Literal("DISABLING"),
    Literal("ENABLED"),
    Literal("DISABLED"),
  ]).annotate({ identifier: "TimeToLiveStatus" }),
);

export type TimeToLiveStatus =
  | "ENABLING"
  | "DISABLING"
  | "ENABLED"
  | "DISABLED";

export const TimeToLiveAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "TimeToLiveAttributeName" }),
  ),
);

export type TimeToLiveAttributeName = typeof Schema_String.Type;

export const MapAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    suspend((): Codec<AttributeValue> => AttributeValue),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "MapAttributeValue",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapAttributeValue = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const ExportViewType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NEW_IMAGE"), Literal("NEW_AND_OLD_IMAGES")]).annotate({
    identifier: "ExportViewType",
  }),
);

export type ExportViewType = "NEW_IMAGE" | "NEW_AND_OLD_IMAGES";

export const BulkOperationInputFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DYNAMODB_JSON"), Literal("ION")]).annotate({
    identifier: "BulkOperationInputFormat",
  }),
);

export type BulkOperationInputFormat = "DYNAMODB_JSON" | "ION";

export const OutputTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ERROR"), Literal("CONDITION_CHECK_FAILURE")]).annotate({
    identifier: "OutputTypeEnum",
  }),
);

export type OutputTypeEnum = "ERROR" | "CONDITION_CHECK_FAILURE";

export const CreateReplicaAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: Schema_String,
  }).annotate({ identifier: "CreateReplicaAction" }),
);

export type CreateReplicaAction = {
  readonly RegionName: typeof Schema_String.Type;
};

export const DeleteReplicaAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: Schema_String,
  }).annotate({ identifier: "DeleteReplicaAction" }),
);

export type DeleteReplicaAction = {
  readonly RegionName: typeof Schema_String.Type;
};

export const AutoScalingRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600),
    schemaPattern_8.annotate({ identifier: "AutoScalingRoleArn" }),
  ),
);

export type AutoScalingRoleArn = typeof Schema_String.Type;

export const DeleteReplicationGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegionName: Schema_String,
    }).annotate({ identifier: "DeleteReplicationGroupMemberAction" }),
  );

export type DeleteReplicationGroupMemberAction = {
  readonly RegionName: typeof Schema_String.Type;
};

export const CreateGlobalTableWitnessGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegionName: Schema_String,
    }).annotate({ identifier: "CreateGlobalTableWitnessGroupMemberAction" }),
  );

export type CreateGlobalTableWitnessGroupMemberAction = {
  readonly RegionName: typeof Schema_String.Type;
};

export const DeleteGlobalTableWitnessGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegionName: Schema_String,
    }).annotate({ identifier: "DeleteGlobalTableWitnessGroupMemberAction" }),
  );

export type DeleteGlobalTableWitnessGroupMemberAction = {
  readonly RegionName: typeof Schema_String.Type;
};

export const BatchStatementErrorCodeEnum = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("ConditionalCheckFailed"),
      Literal("ItemCollectionSizeLimitExceeded"),
      Literal("RequestLimitExceeded"),
      Literal("ValidationError"),
      Literal("ProvisionedThroughputExceeded"),
      Literal("TransactionConflict"),
      Literal("ThrottlingError"),
      Literal("InternalServerError"),
      Literal("ResourceNotFound"),
      Literal("AccessDenied"),
      Literal("DuplicateItem"),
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
    Struct({
      ReadCapacityUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "ProvisionedThroughputOverride" }),
);

export type ProvisionedThroughputOverride = {
  readonly ReadCapacityUnits?: typeof Schema_Number.Type;
};

export const OnDemandThroughputOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxReadRequestUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "OnDemandThroughputOverride" }),
);

export type OnDemandThroughputOverride = {
  readonly MaxReadRequestUnits?: typeof Schema_Number.Type;
};

export const ProjectionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL"), Literal("KEYS_ONLY"), Literal("INCLUDE")]).annotate({
    identifier: "ProjectionType",
  }),
);

export type ProjectionType = "ALL" | "KEYS_ONLY" | "INCLUDE";

export const NonKeyAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "NonKeyAttributeName" }),
  ),
);

export type NonKeyAttributeName = typeof Schema_String.Type;

export const VectorAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "VectorAttributeName" }),
  ),
);

export type VectorAttributeName = typeof Schema_String.Type;

export const SearchSchemaElementType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HASH"), Literal("INLINE_FILTER")]).annotate({
    identifier: "SearchSchemaElementType",
  }),
);

export type SearchSchemaElementType = "HASH" | "INLINE_FILTER";

export const IndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("ACTIVE"),
  ]).annotate({ identifier: "IndexStatus" }),
);

export type IndexStatus = "CREATING" | "UPDATING" | "DELETING" | "ACTIVE";

export const WitnessStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATING"), Literal("DELETING"), Literal("ACTIVE")]).annotate(
    { identifier: "WitnessStatus" },
  ),
);

export type WitnessStatus = "CREATING" | "DELETING" | "ACTIVE";

export const SSEStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLING"),
    Literal("ENABLED"),
    Literal("DISABLING"),
    Literal("DISABLED"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "SSEStatus" }),
);

export type SSEStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED"
  | "UPDATING";

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQ"),
    Literal("NE"),
    Literal("IN"),
    Literal("LE"),
    Literal("LT"),
    Literal("GE"),
    Literal("GT"),
    Literal("BETWEEN"),
    Literal("NOT_NULL"),
    Literal("NULL"),
    Literal("CONTAINS"),
    Literal("NOT_CONTAINS"),
    Literal("BEGINS_WITH"),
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

export const BulkOperationBytes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BulkPutBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "BulkOperationBytes" }),
);

export type BulkOperationBytes = {
  readonly BulkPutBytes?: typeof Schema_Number.Type;
};

export const PointInTimeRecoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "PointInTimeRecoveryStatus",
  }),
);

export type PointInTimeRecoveryStatus = "ENABLED" | "DISABLED";

export const CsvDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1),
    schemaPattern_9.annotate({ identifier: "CsvDelimiter" }),
  ),
);

export type CsvDelimiter = typeof Schema_String.Type;

export const CsvHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(65536),
    schemaPattern_10.annotate({ identifier: "CsvHeader" }),
  ),
);

export type CsvHeader = typeof Schema_String.Type;

export const AutoScalingPolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "AutoScalingPolicyName" }),
  ),
);

export type AutoScalingPolicyName = typeof Schema_String.Type;

export const AutoScalingTargetTrackingScalingPolicyConfigurationUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DisableScaleIn: optionalKey(Schema_Boolean),
      ScaleInCooldown: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      ScaleOutCooldown: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      TargetValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({
      identifier: "AutoScalingTargetTrackingScalingPolicyConfigurationUpdate",
    }),
  );

export type AutoScalingTargetTrackingScalingPolicyConfigurationUpdate = {
  readonly DisableScaleIn?: typeof Schema_Boolean.Type;
  readonly ScaleInCooldown?: typeof Schema_Number.Type;
  readonly ScaleOutCooldown?: typeof Schema_Number.Type;
  readonly TargetValue: typeof Schema_Number.Type;
};

export const AttributeAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ADD"), Literal("PUT"), Literal("DELETE")]).annotate({
    identifier: "AttributeAction",
  }),
);

export type AttributeAction = "ADD" | "PUT" | "DELETE";

export const DisassociationMode = /* @__PURE__ */ initializeSchema(() =>
  Literal("WAIT_FOR_REPLICATION").annotate({
    identifier: "DisassociationMode",
  }),
);

export type DisassociationMode = "WAIT_FOR_REPLICATION";

export const BulkOperationVectorBytes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BulkPutVectorBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "BulkOperationVectorBytes" }),
);

export type BulkOperationVectorBytes = {
  readonly BulkPutVectorBytes?: typeof Schema_Number.Type;
};

export const AutoScalingTargetTrackingScalingPolicyConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DisableScaleIn: optionalKey(Schema_Boolean),
      ScaleInCooldown: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      ScaleOutCooldown: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      TargetValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({
      identifier:
        "AutoScalingTargetTrackingScalingPolicyConfigurationDescription",
    }),
  );

export type AutoScalingTargetTrackingScalingPolicyConfigurationDescription = {
  readonly DisableScaleIn?: typeof Schema_Boolean.Type;
  readonly ScaleInCooldown?: typeof Schema_Number.Type;
  readonly ScaleOutCooldown?: typeof Schema_Number.Type;
  readonly TargetValue: typeof Schema_Number.Type;
};

export const RequestLimitExceeded = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    ThrottlingReasons: optionalKey(Schema_Array(ThrottlingReason)),
  }),
);

export type RequestLimitExceeded = {
  readonly message?: typeof Schema_String.Type;
  readonly ThrottlingReasons?: ReadonlyArray<ThrottlingReason>;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    throttlingReasons: optionalKey(Schema_Array(ThrottlingReason)),
  }),
);

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
  readonly throttlingReasons?: ReadonlyArray<ThrottlingReason>;
};

export const ProvisionedThroughputExceededException = RequestLimitExceeded;

export type ProvisionedThroughputExceededException = {
  readonly message?: typeof Schema_String.Type;
  readonly ThrottlingReasons?: ReadonlyArray<ThrottlingReason>;
};

export const CancelBulkOperationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BulkOperationArn: BulkOperationArn,
  }),
);

export type CancelBulkOperationInput = {
  readonly BulkOperationArn: BulkOperationArn;
};

export const DescribeBulkOperationInput = CancelBulkOperationInput;

export type DescribeBulkOperationInput = {
  readonly BulkOperationArn: BulkOperationArn;
};

export const CancelBulkOperationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BulkOperationArn: BulkOperationArn,
    BulkOperationStatus: BulkOperationStatus,
  }),
);

export type CancelBulkOperationOutput = {
  readonly BulkOperationArn: BulkOperationArn;
  readonly BulkOperationStatus: BulkOperationStatus;
};

export const BulkOperationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BulkOperationArn: BulkOperationArn,
    BulkOperationStatus: BulkOperationStatus,
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BulkOperationSummary" }),
);

export type BulkOperationSummary = {
  readonly BulkOperationArn: BulkOperationArn;
  readonly BulkOperationStatus: BulkOperationStatus;
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const DeleteTableInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      TableName: optionalKey(TableArn),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListContributorInsightsInput = {
  readonly TableName?: TableArn;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListExportsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableArn: optionalKey(TableArn),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListExportsInput = {
  readonly TableArn?: TableArn;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateBackupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableArn,
    BackupName: BackupName,
  }),
);

export type CreateBackupInput = {
  readonly TableName: TableArn;
  readonly BackupName: BackupName;
};

export const DescribeGlobalTableInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    ExclusiveStartGlobalTableName: optionalKey(TableName),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    RegionName: optionalKey(Schema_String),
  }),
);

export type ListGlobalTablesInput = {
  readonly ExclusiveStartGlobalTableName?: TableName;
  readonly Limit?: typeof Schema_Number.Type;
  readonly RegionName?: typeof Schema_String.Type;
};

export const ListTablesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExclusiveStartTableName: optionalKey(TableName),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListTablesInput = {
  readonly ExclusiveStartTableName?: TableName;
  readonly Limit?: typeof Schema_Number.Type;
};

export const ListTablesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableNames: optionalKey(Schema_Array(TableName)),
    LastEvaluatedTableName: optionalKey(TableName),
  }),
);

export type ListTablesOutput = {
  readonly TableNames?: ReadonlyArray<TableName>;
  readonly LastEvaluatedTableName?: TableName;
};

export const CreateGlobalTableInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalTableName: TableName,
    ReplicationGroup: Schema_Array(Replica),
  }),
);

export type CreateGlobalTableInput = {
  readonly GlobalTableName: TableName;
  readonly ReplicationGroup: ReadonlyArray<Replica>;
};

export const GlobalTable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalTableName: optionalKey(TableName),
    ReplicationGroup: optionalKey(Schema_Array(Replica)),
  }).annotate({ identifier: "GlobalTable" }),
);

export type GlobalTable = {
  readonly GlobalTableName?: TableName;
  readonly ReplicationGroup?: ReadonlyArray<Replica>;
};

export const BillingModeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BillingMode: optionalKey(BillingMode),
    LastUpdateToPayPerRequestDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BillingModeSummary" }),
);

export type BillingModeSummary = {
  readonly BillingMode?: BillingMode;
  readonly LastUpdateToPayPerRequestDateTime?: typeof Schema_Number.Type;
};

export const TableClassSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableClass: optionalKey(TableClass),
    LastUpdateDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TableClassSummary" }),
);

export type TableClassSummary = {
  readonly TableClass?: TableClass;
  readonly LastUpdateDateTime?: typeof Schema_Number.Type;
};

export const DeleteBackupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    SourceBackupArn: optionalKey(BackupArn),
    SourceTableArn: optionalKey(TableArn),
    RestoreDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RestoreInProgress: Schema_Boolean,
  }).annotate({ identifier: "RestoreSummary" }),
);

export type RestoreSummary = {
  readonly SourceBackupArn?: BackupArn;
  readonly SourceTableArn?: TableArn;
  readonly RestoreDateTime: typeof Schema_Number.Type;
  readonly RestoreInProgress: typeof Schema_Boolean.Type;
};

export const ArchivalSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ArchivalDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ArchivalReason: optionalKey(Schema_String),
    ArchivalBackupArn: optionalKey(BackupArn),
  }).annotate({ identifier: "ArchivalSummary" }),
);

export type ArchivalSummary = {
  readonly ArchivalDateTime?: typeof Schema_Number.Type;
  readonly ArchivalReason?: typeof Schema_String.Type;
  readonly ArchivalBackupArn?: BackupArn;
};

export const GetResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArnString,
  }),
);

export type GetResourcePolicyInput = {
  readonly ResourceArn: ResourceArnString;
};

export const ListTagsOfResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArnString,
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTagsOfResourceInput = {
  readonly ResourceArn: ResourceArnString;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DeleteResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArnString,
    ExpectedRevisionId: optionalKey(PolicyRevisionId),
  }),
);

export type DeleteResourcePolicyInput = {
  readonly ResourceArn: ResourceArnString;
  readonly ExpectedRevisionId?: PolicyRevisionId;
};

export const DeleteResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RevisionId: optionalKey(PolicyRevisionId),
  }),
);

export type DeleteResourcePolicyOutput = {
  readonly RevisionId?: PolicyRevisionId;
};

export const GetResourcePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Policy: optionalKey(Schema_String),
    RevisionId: optionalKey(PolicyRevisionId),
  }),
);

export type GetResourcePolicyOutput = {
  readonly Policy?: typeof Schema_String.Type;
  readonly RevisionId?: PolicyRevisionId;
};

export const PutResourcePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArnString,
    Policy: Schema_String,
    ExpectedRevisionId: optionalKey(PolicyRevisionId),
    ConfirmRemoveSelfResourceAccess: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type PutResourcePolicyInput = {
  readonly ResourceArn: ResourceArnString;
  readonly Policy: typeof Schema_String.Type;
  readonly ExpectedRevisionId?: PolicyRevisionId;
  readonly ConfirmRemoveSelfResourceAccess?: typeof Schema_Boolean.Type;
};

export const PutResourcePolicyOutput = DeleteResourcePolicyOutput;

export type PutResourcePolicyOutput = {
  readonly RevisionId?: PolicyRevisionId;
};

export const DescribeContributorInsightsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableName: TableArn,
      IndexName: optionalKey(IndexName),
    }),
  );

export type DescribeContributorInsightsInput = {
  readonly TableName: TableArn;
  readonly IndexName?: IndexName;
};

export const UpdateGlobalSecondaryIndexAction =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IndexName: IndexName,
      ProvisionedThroughput: optionalKey(ProvisionedThroughput),
      OnDemandThroughput: optionalKey(OnDemandThroughput),
      WarmThroughput: optionalKey(WarmThroughput),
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
    Struct({
      IndexName: IndexName,
    }).annotate({ identifier: "DeleteGlobalSecondaryIndexAction" }),
  );

export type DeleteGlobalSecondaryIndexAction = {
  readonly IndexName: IndexName;
};

export const DeleteVectorIndexAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IndexName: IndexName,
  }).annotate({ identifier: "DeleteVectorIndexAction" }),
);

export type DeleteVectorIndexAction = {
  readonly IndexName: IndexName;
};

export const DescribeContributorInsightsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableName: optionalKey(TableName),
      IndexName: optionalKey(IndexName),
      ContributorInsightsRuleList: optionalKey(
        Schema_Array(ContributorInsightsRule),
      ),
      ContributorInsightsStatus: optionalKey(ContributorInsightsStatus),
      LastUpdateDateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureException: optionalKey(FailureException),
      ContributorInsightsMode: optionalKey(ContributorInsightsMode),
    }),
  );

export type DescribeContributorInsightsOutput = {
  readonly TableName?: TableName;
  readonly IndexName?: IndexName;
  readonly ContributorInsightsRuleList?: ReadonlyArray<ContributorInsightsRule>;
  readonly ContributorInsightsStatus?: ContributorInsightsStatus;
  readonly LastUpdateDateTime?: typeof Schema_Number.Type;
  readonly FailureException?: FailureException;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const UpdateContributorInsightsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TableName: optionalKey(TableName),
      IndexName: optionalKey(IndexName),
      ContributorInsightsStatus: optionalKey(ContributorInsightsStatus),
      ContributorInsightsMode: optionalKey(ContributorInsightsMode),
    }),
);

export type UpdateContributorInsightsOutput = {
  readonly TableName?: TableName;
  readonly IndexName?: IndexName;
  readonly ContributorInsightsStatus?: ContributorInsightsStatus;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const ContributorInsightsSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: optionalKey(TableName),
    IndexName: optionalKey(IndexName),
    ContributorInsightsStatus: optionalKey(ContributorInsightsStatus),
    ContributorInsightsMode: optionalKey(ContributorInsightsMode),
  }).annotate({ identifier: "ContributorInsightsSummary" }),
);

export type ContributorInsightsSummary = {
  readonly TableName?: TableName;
  readonly IndexName?: IndexName;
  readonly ContributorInsightsStatus?: ContributorInsightsStatus;
  readonly ContributorInsightsMode?: ContributorInsightsMode;
};

export const DescribeEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Endpoints: Schema_Array(Endpoint),
  }),
);

export type DescribeEndpointsResponse = {
  readonly Endpoints: ReadonlyArray<Endpoint>;
};

export const DescribeExportInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportArn: ExportArn,
  }),
);

export type DescribeExportInput = {
  readonly ExportArn: ExportArn;
};

export const DescribeImportInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImportArn: ImportArn,
  }),
);

export type DescribeImportInput = {
  readonly ImportArn: ImportArn;
};

export const S3BucketSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketOwner: optionalKey(S3BucketOwner),
    S3Bucket: S3Bucket,
    S3KeyPrefix: optionalKey(S3Prefix),
  }).annotate({ identifier: "S3BucketSource" }),
);

export type S3BucketSource = {
  readonly S3BucketOwner?: S3BucketOwner;
  readonly S3Bucket: S3Bucket;
  readonly S3KeyPrefix?: S3Prefix;
};

export const ExpressionAttributeNameMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeName).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "ExpressionAttributeNameMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExpressionAttributeNameMap = Readonly<
  Record<typeof Schema_String.Type, AttributeName>
>;

export const ListBackupsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: optionalKey(TableArn),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    TimeRangeLowerBound: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TimeRangeUpperBound: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExclusiveStartBackupArn: optionalKey(BackupArn),
    BackupType: optionalKey(BackupTypeFilter),
  }),
);

export type ListBackupsInput = {
  readonly TableName?: TableArn;
  readonly Limit?: typeof Schema_Number.Type;
  readonly TimeRangeLowerBound?: typeof Schema_Number.Type;
  readonly TimeRangeUpperBound?: typeof Schema_Number.Type;
  readonly ExclusiveStartBackupArn?: BackupArn;
  readonly BackupType?: BackupTypeFilter;
};

export const ListBulkOperationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    NextToken: optionalKey(BulkOperationNextToken),
  }),
);

export type ListBulkOperationsInput = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: BulkOperationNextToken;
};

export const ListImportsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableArn: optionalKey(TableArn),
    PageSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    NextToken: optionalKey(ImportNextToken),
  }),
);

export type ListImportsInput = {
  readonly TableArn?: TableArn;
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextToken?: ImportNextToken;
};

export const VectorIndexesCapacityMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, VectorCapacity).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(255),
        schemaPattern,
      ),
    ).annotate({
      identifier: "VectorIndexesCapacityMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VectorIndexesCapacityMap = Readonly<
  Record<typeof Schema_String.Type, VectorCapacity>
>;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArnString,
    TagKeys: Schema_Array(TagKeyString),
  }),
);

export type UntagResourceInput = {
  readonly ResourceArn: ResourceArnString;
  readonly TagKeys: ReadonlyArray<TagKeyString>;
};

export const UpdateContinuousBackupsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      TableName: TableArn,
      IndexName: optionalKey(IndexName),
      ContributorInsightsAction: ContributorInsightsAction,
      ContributorInsightsMode: optionalKey(ContributorInsightsMode),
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
    Schema_Record(Schema_String, Capacity).check(
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ).annotate({
        identifier: "SecondaryIndexesCapacityMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SecondaryIndexesCapacityMap = Readonly<
  Record<typeof Schema_String.Type, Capacity>
>;

export const BackupDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupArn: BackupArn,
    BackupName: BackupName,
    BackupSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BackupStatus: BackupStatus,
    BackupType: BackupType,
    BackupCreationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    BackupExpiryDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BackupDetails" }),
);

export type BackupDetails = {
  readonly BackupArn: BackupArn;
  readonly BackupName: BackupName;
  readonly BackupSizeBytes?: typeof Schema_Number.Type;
  readonly BackupStatus: BackupStatus;
  readonly BackupType: BackupType;
  readonly BackupCreationDateTime: typeof Schema_Number.Type;
  readonly BackupExpiryDateTime?: typeof Schema_Number.Type;
};

export const AttributeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeName: KeySchemaAttributeName,
    AttributeType: ScalarAttributeType,
  }).annotate({ identifier: "AttributeDefinition" }),
);

export type AttributeDefinition = {
  readonly AttributeName: KeySchemaAttributeName;
  readonly AttributeType: ScalarAttributeType;
};

export const KeySchemaElement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeName: KeySchemaAttributeName,
    KeyType: KeyType,
  }).annotate({ identifier: "KeySchemaElement" }),
);

export type KeySchemaElement = {
  readonly AttributeName: KeySchemaAttributeName;
  readonly KeyType: KeyType;
};

export const StreamSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StreamEnabled: Schema_Boolean,
    StreamViewType: optionalKey(StreamViewType),
  }).annotate({ identifier: "StreamSpecification" }),
);

export type StreamSpecification = {
  readonly StreamEnabled: typeof Schema_Boolean.Type;
  readonly StreamViewType?: StreamViewType;
};

export const SSESpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(Schema_Boolean),
    SSEType: optionalKey(SSEType),
    KMSMasterKeyId: optionalKey(Schema_String),
  }).annotate({ identifier: "SSESpecification" }),
);

export type SSESpecification = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly SSEType?: SSEType;
  readonly KMSMasterKeyId?: typeof Schema_String.Type;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      ReadUnitsPerSecond: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      WriteUnitsPerSecond: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Status: optionalKey(TableStatus),
    }).annotate({ identifier: "TableWarmThroughputDescription" }),
);

export type TableWarmThroughputDescription = {
  readonly ReadUnitsPerSecond?: typeof Schema_Number.Type;
  readonly WriteUnitsPerSecond?: typeof Schema_Number.Type;
  readonly Status?: TableStatus;
};

export const BackupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: optionalKey(TableName),
    TableId: optionalKey(TableId),
    TableArn: optionalKey(TableArn),
    BackupArn: optionalKey(BackupArn),
    BackupName: optionalKey(BackupName),
    BackupCreationDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BackupExpiryDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BackupStatus: optionalKey(BackupStatus),
    BackupType: optionalKey(BackupType),
    BackupSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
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
  readonly BackupCreationDateTime?: typeof Schema_Number.Type;
  readonly BackupExpiryDateTime?: typeof Schema_Number.Type;
  readonly BackupStatus?: BackupStatus;
  readonly BackupType?: BackupType;
  readonly BackupSizeBytes?: typeof Schema_Number.Type;
};

export const BulkOperationTableDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: optionalKey(TableArn),
    TableId: optionalKey(TableId),
  }).annotate({ identifier: "BulkOperationTableDetail" }),
);

export type BulkOperationTableDetail = {
  readonly TableName?: TableArn;
  readonly TableId?: TableId;
};

export const ExportSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportArn: optionalKey(ExportArn),
    ExportStatus: optionalKey(ExportStatus),
    ExportType: optionalKey(ExportType),
  }).annotate({ identifier: "ExportSummary" }),
);

export type ExportSummary = {
  readonly ExportArn?: ExportArn;
  readonly ExportStatus?: ExportStatus;
  readonly ExportType?: ExportType;
};

export const KinesisDataStreamDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StreamArn: optionalKey(StreamArn),
      DestinationStatus: optionalKey(DestinationStatus),
      DestinationStatusDescription: optionalKey(Schema_String),
      ApproximateCreationDateTimePrecision: optionalKey(
        ApproximateCreationDateTimePrecision,
      ),
    }).annotate({ identifier: "KinesisDataStreamDestination" }),
);

export type KinesisDataStreamDestination = {
  readonly StreamArn?: StreamArn;
  readonly DestinationStatus?: DestinationStatus;
  readonly DestinationStatusDescription?: typeof Schema_String.Type;
  readonly ApproximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
};

export const EnableKinesisStreamingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApproximateCreationDateTimePrecision: optionalKey(
        ApproximateCreationDateTimePrecision,
      ),
    }).annotate({ identifier: "EnableKinesisStreamingConfiguration" }),
  );

export type EnableKinesisStreamingConfiguration = {
  readonly ApproximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
};

export const UpdateKinesisStreamingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ApproximateCreationDateTimePrecision: optionalKey(
        ApproximateCreationDateTimePrecision,
      ),
    }).annotate({ identifier: "UpdateKinesisStreamingConfiguration" }),
  );

export type UpdateKinesisStreamingConfiguration = {
  readonly ApproximateCreationDateTimePrecision?: ApproximateCreationDateTimePrecision;
};

export const TimeToLiveDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimeToLiveStatus: optionalKey(TimeToLiveStatus),
    AttributeName: optionalKey(TimeToLiveAttributeName),
  }).annotate({ identifier: "TimeToLiveDescription" }),
);

export type TimeToLiveDescription = {
  readonly TimeToLiveStatus?: TimeToLiveStatus;
  readonly AttributeName?: TimeToLiveAttributeName;
};

export const TimeToLiveSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    AttributeName: TimeToLiveAttributeName,
  }).annotate({ identifier: "TimeToLiveSpecification" }),
);

export type TimeToLiveSpecification = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly AttributeName: TimeToLiveAttributeName;
};

export const AttributeValue: Codec<AttributeValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          S: Schema_String,
        }).annotate({ title: "S" }),
        Struct({
          N: Schema_String,
        }).annotate({ title: "N" }),
        Struct({
          B: Schema_String,
        }).annotate({ title: "B" }),
        Struct({
          SS: Schema_Array(Schema_String),
        }).annotate({ title: "SS" }),
        Struct({
          NS: Schema_Array(Schema_String),
        }).annotate({ title: "NS" }),
        Struct({
          BS: Schema_Array(Schema_String),
        }).annotate({ title: "BS" }),
        Struct({
          M: MapAttributeValue,
        }).annotate({ title: "M" }),
        Struct({
          L: Schema_Array(suspend((): Codec<AttributeValue> => AttributeValue)),
        }).annotate({ title: "L" }),
        Struct({
          NULL: Schema_Boolean,
        }).annotate({ title: "NULL" }),
        Struct({
          BOOL: Schema_Boolean,
        }).annotate({ title: "BOOL" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AttributeValue" }),
  );

export type AttributeValue =
  | {
      readonly S: typeof Schema_String.Type;
    }
  | {
      readonly N: typeof Schema_String.Type;
    }
  | {
      readonly B: typeof Schema_String.Type;
    }
  | {
      readonly SS: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly NS: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly BS: ReadonlyArray<typeof Schema_String.Type>;
    }
  | {
      readonly M: MapAttributeValue;
    }
  | {
      readonly L: ReadonlyArray<AttributeValue>;
    }
  | {
      readonly NULL: typeof Schema_Boolean.Type;
    }
  | {
      readonly BOOL: typeof Schema_Boolean.Type;
    };

export const IncrementalExportSpecification = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExportFromTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExportToTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExportViewType: optionalKey(ExportViewType),
    }).annotate({ identifier: "IncrementalExportSpecification" }),
);

export type IncrementalExportSpecification = {
  readonly ExportFromTime?: typeof Schema_Number.Type;
  readonly ExportToTime?: typeof Schema_Number.Type;
  readonly ExportViewType?: ExportViewType;
};

export const InputS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketOwner: optionalKey(S3BucketOwner),
    S3Bucket: S3Bucket,
    S3KeyPrefix: optionalKey(S3Prefix),
    InputFormat: BulkOperationInputFormat,
    InputCompressionType: optionalKey(InputCompressionType),
  }).annotate({ identifier: "InputS3Configuration" }),
);

export type InputS3Configuration = {
  readonly S3BucketOwner?: S3BucketOwner;
  readonly S3Bucket: S3Bucket;
  readonly S3KeyPrefix?: S3Prefix;
  readonly InputFormat: BulkOperationInputFormat;
  readonly InputCompressionType?: InputCompressionType;
};

export const OutputS3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketOwner: optionalKey(S3BucketOwner),
    S3Bucket: optionalKey(S3Bucket),
    S3KeyPrefix: optionalKey(S3Prefix),
    S3SseAlgorithm: optionalKey(S3SseAlgorithm),
    S3SseKmsKeyId: optionalKey(S3SseKmsKeyId),
    OutputType: Schema_Array(OutputTypeEnum),
  }).annotate({ identifier: "OutputS3Configuration" }),
);

export type OutputS3Configuration = {
  readonly S3BucketOwner?: S3BucketOwner;
  readonly S3Bucket?: S3Bucket;
  readonly S3KeyPrefix?: S3Prefix;
  readonly S3SseAlgorithm?: S3SseAlgorithm;
  readonly S3SseKmsKeyId?: S3SseKmsKeyId;
  readonly OutputType: ReadonlyArray<OutputTypeEnum>;
};

export const ReplicaUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Create: optionalKey(CreateReplicaAction),
    Delete: optionalKey(DeleteReplicaAction),
  }).annotate({ identifier: "ReplicaUpdate" }),
);

export type ReplicaUpdate = {
  readonly Create?: CreateReplicaAction;
  readonly Delete?: DeleteReplicaAction;
};

export const GlobalTableWitnessGroupUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Create: optionalKey(CreateGlobalTableWitnessGroupMemberAction),
      Delete: optionalKey(DeleteGlobalTableWitnessGroupMemberAction),
    }).annotate({ identifier: "GlobalTableWitnessGroupUpdate" }),
);

export type GlobalTableWitnessGroupUpdate = {
  readonly Create?: CreateGlobalTableWitnessGroupMemberAction;
  readonly Delete?: DeleteGlobalTableWitnessGroupMemberAction;
};

export const ReplicaGlobalSecondaryIndex = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IndexName: IndexName,
      ProvisionedThroughputOverride: optionalKey(ProvisionedThroughputOverride),
      OnDemandThroughputOverride: optionalKey(OnDemandThroughputOverride),
    }).annotate({ identifier: "ReplicaGlobalSecondaryIndex" }),
);

export type ReplicaGlobalSecondaryIndex = {
  readonly IndexName: IndexName;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
};

export const Projection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectionType: optionalKey(ProjectionType),
    NonKeyAttributes: optionalKey(
      Schema_Array(NonKeyAttributeName).check(isMinLength(1), isMaxLength(20)),
    ),
  }).annotate({ identifier: "Projection" }),
);

export type Projection = {
  readonly ProjectionType?: ProjectionType;
  readonly NonKeyAttributes?: ReadonlyArray<NonKeyAttributeName>;
};

export const VectorAttributeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeName: VectorAttributeName,
  }).annotate({ identifier: "VectorAttributeDefinition" }),
);

export type VectorAttributeDefinition = {
  readonly AttributeName: VectorAttributeName;
};

export const SearchSchemaElement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      ReadUnitsPerSecond: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      WriteUnitsPerSecond: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Status: optionalKey(IndexStatus),
    }).annotate({
      identifier: "GlobalSecondaryIndexWarmThroughputDescription",
    }),
  );

export type GlobalSecondaryIndexWarmThroughputDescription = {
  readonly ReadUnitsPerSecond?: typeof Schema_Number.Type;
  readonly WriteUnitsPerSecond?: typeof Schema_Number.Type;
  readonly Status?: IndexStatus;
};

export const GlobalTableWitnessDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegionName: optionalKey(Schema_String),
      WitnessStatus: optionalKey(WitnessStatus),
    }).annotate({ identifier: "GlobalTableWitnessDescription" }),
);

export type GlobalTableWitnessDescription = {
  readonly RegionName?: typeof Schema_String.Type;
  readonly WitnessStatus?: WitnessStatus;
};

export const SSEDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(SSEStatus),
    SSEType: optionalKey(SSEType),
    KMSMasterKeyArn: optionalKey(Schema_String),
    InaccessibleEncryptionDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SSEDescription" }),
);

export type SSEDescription = {
  readonly Status?: SSEStatus;
  readonly SSEType?: SSEType;
  readonly KMSMasterKeyArn?: typeof Schema_String.Type;
  readonly InaccessibleEncryptionDateTime?: typeof Schema_Number.Type;
};

export const SecondaryIndexesBulkBytesMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, BulkOperationBytes).check(
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ).annotate({
        identifier: "SecondaryIndexesBulkBytesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SecondaryIndexesBulkBytesMap = Readonly<
  Record<typeof Schema_String.Type, BulkOperationBytes>
>;

export const PointInTimeRecoveryDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PointInTimeRecoveryStatus: optionalKey(PointInTimeRecoveryStatus),
      RecoveryPeriodInDays: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(35).annotate({
            expected: "a value less than or equal to 35",
          }),
        ),
      ),
      EarliestRestorableDateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LatestRestorableDateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "PointInTimeRecoveryDescription" }),
);

export type PointInTimeRecoveryDescription = {
  readonly PointInTimeRecoveryStatus?: PointInTimeRecoveryStatus;
  readonly RecoveryPeriodInDays?: typeof Schema_Number.Type;
  readonly EarliestRestorableDateTime?: typeof Schema_Number.Type;
  readonly LatestRestorableDateTime?: typeof Schema_Number.Type;
};

export const CsvOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Delimiter: optionalKey(CsvDelimiter),
    HeaderList: optionalKey(
      Schema_Array(CsvHeader).check(isMinLength(1), isMaxLength(255)),
    ),
  }).annotate({ identifier: "CsvOptions" }),
);

export type CsvOptions = {
  readonly Delimiter?: CsvDelimiter;
  readonly HeaderList?: ReadonlyArray<CsvHeader>;
};

export const AutoScalingPolicyUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyName: optionalKey(AutoScalingPolicyName),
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
    Struct({
      RegionName: Schema_String,
      DisassociationMode: DisassociationMode,
    }).annotate({ identifier: "DisassociateReplicationGroupMemberAction" }),
  );

export type DisassociateReplicationGroupMemberAction = {
  readonly RegionName: typeof Schema_String.Type;
  readonly DisassociationMode: DisassociationMode;
};

export const VectorIndexesBulkVectorBytesMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, BulkOperationVectorBytes).check(
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ).annotate({
        identifier: "VectorIndexesBulkVectorBytesMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type VectorIndexesBulkVectorBytesMap = Readonly<
  Record<typeof Schema_String.Type, BulkOperationVectorBytes>
>;

export const AutoScalingPolicyDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyName: optionalKey(AutoScalingPolicyName),
      TargetTrackingScalingPolicyConfiguration: optionalKey(
        AutoScalingTargetTrackingScalingPolicyConfigurationDescription,
      ),
    }).annotate({ identifier: "AutoScalingPolicyDescription" }),
);

export type AutoScalingPolicyDescription = {
  readonly PolicyName?: AutoScalingPolicyName;
  readonly TargetTrackingScalingPolicyConfiguration?: AutoScalingTargetTrackingScalingPolicyConfigurationDescription;
};

export const ListBulkOperationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BulkOperationsSummaryList: optionalKey(Schema_Array(BulkOperationSummary)),
    NextToken: optionalKey(BulkOperationNextToken),
  }),
);

export type ListBulkOperationsOutput = {
  readonly BulkOperationsSummaryList?: ReadonlyArray<BulkOperationSummary>;
  readonly NextToken?: BulkOperationNextToken;
};

export const ListGlobalTablesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalTables: optionalKey(Schema_Array(GlobalTable)),
    LastEvaluatedGlobalTableName: optionalKey(TableName),
  }),
);

export type ListGlobalTablesOutput = {
  readonly GlobalTables?: ReadonlyArray<GlobalTable>;
  readonly LastEvaluatedGlobalTableName?: TableName;
};

export const ListContributorInsightsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContributorInsightsSummaries: optionalKey(
        Schema_Array(ContributorInsightsSummary),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListContributorInsightsOutput = {
  readonly ContributorInsightsSummaries?: ReadonlyArray<ContributorInsightsSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ImportSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImportArn: optionalKey(ImportArn),
    ImportStatus: optionalKey(ImportStatus),
    TableArn: optionalKey(TableArn),
    S3BucketSource: optionalKey(S3BucketSource),
    CloudWatchLogGroupArn: optionalKey(CloudWatchLogGroupArn),
    InputFormat: optionalKey(InputFormat),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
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
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const ConsumedCapacity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: optionalKey(TableArn),
    CapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReadCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    WriteCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Table: optionalKey(Capacity),
    LocalSecondaryIndexes: optionalKey(SecondaryIndexesCapacityMap),
    GlobalSecondaryIndexes: optionalKey(SecondaryIndexesCapacityMap),
    VectorIndexes: optionalKey(VectorIndexesCapacityMap),
  }).annotate({ identifier: "ConsumedCapacity" }),
);

export type ConsumedCapacity = {
  readonly TableName?: TableArn;
  readonly CapacityUnits?: typeof Schema_Number.Type;
  readonly ReadCapacityUnits?: typeof Schema_Number.Type;
  readonly WriteCapacityUnits?: typeof Schema_Number.Type;
  readonly Table?: Capacity;
  readonly LocalSecondaryIndexes?: SecondaryIndexesCapacityMap;
  readonly GlobalSecondaryIndexes?: SecondaryIndexesCapacityMap;
  readonly VectorIndexes?: VectorIndexesCapacityMap;
};

export const CreateBackupOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupDetails: optionalKey(BackupDetails),
  }),
);

export type CreateBackupOutput = {
  readonly BackupDetails?: BackupDetails;
};

export const SourceTableDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableName,
    TableId: TableId,
    TableArn: optionalKey(TableArn),
    TableSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    KeySchema: Schema_Array(KeySchemaElement).check(isMinLength(1)),
    TableCreationDateTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ProvisionedThroughput: ProvisionedThroughput,
    OnDemandThroughput: optionalKey(OnDemandThroughput),
    ItemCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BillingMode: optionalKey(BillingMode),
  }).annotate({ identifier: "SourceTableDetails" }),
);

export type SourceTableDetails = {
  readonly TableName: TableName;
  readonly TableId: TableId;
  readonly TableArn?: TableArn;
  readonly TableSizeBytes?: typeof Schema_Number.Type;
  readonly KeySchema: ReadonlyArray<KeySchemaElement>;
  readonly TableCreationDateTime: typeof Schema_Number.Type;
  readonly ProvisionedThroughput: ProvisionedThroughput;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly BillingMode?: BillingMode;
};

export const ListTagsOfResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(Schema_Array(Tag)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTagsOfResourceOutput = {
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ResourceArnString,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceInput = {
  readonly ResourceArn: ResourceArnString;
  readonly Tags: ReadonlyArray<Tag>;
};

export const ListBackupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupSummaries: optionalKey(Schema_Array(BackupSummary)),
    LastEvaluatedBackupArn: optionalKey(BackupArn),
  }),
);

export type ListBackupsOutput = {
  readonly BackupSummaries?: ReadonlyArray<BackupSummary>;
  readonly LastEvaluatedBackupArn?: BackupArn;
};

export const ListExportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportSummaries: optionalKey(Schema_Array(ExportSummary)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListExportsOutput = {
  readonly ExportSummaries?: ReadonlyArray<ExportSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DescribeKinesisStreamingDestinationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableName: optionalKey(TableName),
      KinesisDataStreamDestinations: optionalKey(
        Schema_Array(KinesisDataStreamDestination),
      ),
    }),
  );

export type DescribeKinesisStreamingDestinationOutput = {
  readonly TableName?: TableName;
  readonly KinesisDataStreamDestinations?: ReadonlyArray<KinesisDataStreamDestination>;
};

export const KinesisStreamingDestinationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableName: TableArn,
      StreamArn: StreamArn,
      EnableKinesisStreamingConfiguration: optionalKey(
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
    Struct({
      TableName: optionalKey(TableName),
      StreamArn: optionalKey(StreamArn),
      DestinationStatus: optionalKey(DestinationStatus),
      EnableKinesisStreamingConfiguration: optionalKey(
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
    Struct({
      TableName: TableArn,
      StreamArn: StreamArn,
      UpdateKinesisStreamingConfiguration: optionalKey(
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
    Struct({
      TableName: optionalKey(TableName),
      StreamArn: optionalKey(StreamArn),
      DestinationStatus: optionalKey(DestinationStatus),
      UpdateKinesisStreamingConfiguration: optionalKey(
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
  Struct({
    TimeToLiveDescription: optionalKey(TimeToLiveDescription),
  }),
);

export type DescribeTimeToLiveOutput = {
  readonly TimeToLiveDescription?: TimeToLiveDescription;
};

export const UpdateTimeToLiveInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableArn,
    TimeToLiveSpecification: TimeToLiveSpecification,
  }),
);

export type UpdateTimeToLiveInput = {
  readonly TableName: TableArn;
  readonly TimeToLiveSpecification: TimeToLiveSpecification;
};

export const UpdateTimeToLiveOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimeToLiveSpecification: optionalKey(TimeToLiveSpecification),
  }),
);

export type UpdateTimeToLiveOutput = {
  readonly TimeToLiveSpecification?: TimeToLiveSpecification;
};

export const ExecuteStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statement: PartiQLStatement,
    Parameters: optionalKey(Schema_Array(AttributeValue).check(isMinLength(1))),
    ConsistentRead: optionalKey(Schema_Boolean),
    NextToken: optionalKey(PartiQLNextToken),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ReturnValuesOnConditionCheckFailure: optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }),
);

export type ExecuteStatementInput = {
  readonly Statement: PartiQLStatement;
  readonly Parameters?: ReadonlyArray<AttributeValue>;
  readonly ConsistentRead?: typeof Schema_Boolean.Type;
  readonly NextToken?: PartiQLNextToken;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly Limit?: typeof Schema_Number.Type;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const BatchStatementRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statement: PartiQLStatement,
    Parameters: optionalKey(Schema_Array(AttributeValue).check(isMinLength(1))),
    ConsistentRead: optionalKey(Schema_Boolean),
    ReturnValuesOnConditionCheckFailure: optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "BatchStatementRequest" }),
);

export type BatchStatementRequest = {
  readonly Statement: PartiQLStatement;
  readonly Parameters?: ReadonlyArray<AttributeValue>;
  readonly ConsistentRead?: typeof Schema_Boolean.Type;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "Key",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Key = Readonly<Record<typeof Schema_String.Type, AttributeValue>>;

export const ExpressionAttributeValueMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, AttributeValue).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "ExpressionAttributeValueMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ExpressionAttributeValueMap = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const AttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "AttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeMap = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const ParameterizedStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statement: PartiQLStatement,
    Parameters: optionalKey(Schema_Array(AttributeValue).check(isMinLength(1))),
    ReturnValuesOnConditionCheckFailure: optionalKey(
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
  Schema_Record(Schema_String, AttributeValue).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "PutItemInputAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PutItemInputAttributeMap = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const ExpectedAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(AttributeValue),
    Exists: optionalKey(Schema_Boolean),
    ComparisonOperator: optionalKey(ComparisonOperator),
    AttributeValueList: optionalKey(Schema_Array(AttributeValue)),
  }).annotate({ identifier: "ExpectedAttributeValue" }),
);

export type ExpectedAttributeValue = {
  readonly Value?: AttributeValue;
  readonly Exists?: typeof Schema_Boolean.Type;
  readonly ComparisonOperator?: ComparisonOperator;
  readonly AttributeValueList?: ReadonlyArray<AttributeValue>;
};

export const ItemCollectionKeyAttributeMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, AttributeValue).check(
      isPropertyNames(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
      ).annotate({
        identifier: "ItemCollectionKeyAttributeMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ItemCollectionKeyAttributeMap = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeValueList: optionalKey(Schema_Array(AttributeValue)),
    ComparisonOperator: ComparisonOperator,
  }).annotate({ identifier: "Condition" }),
);

export type Condition = {
  readonly AttributeValueList?: ReadonlyArray<AttributeValue>;
  readonly ComparisonOperator: ComparisonOperator;
};

export const AttributeValueUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(AttributeValue),
    Action: optionalKey(AttributeAction),
  }).annotate({ identifier: "AttributeValueUpdate" }),
);

export type AttributeValueUpdate = {
  readonly Value?: AttributeValue;
  readonly Action?: AttributeAction;
};

export const StartBulkPutItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    InputS3Configuration: InputS3Configuration,
    OutputS3Configuration: OutputS3Configuration,
    TableName: TableArn,
    MaxWriteRequestUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
      ),
    ),
    PerformanceTier: optionalKey(BulkOperationPerformanceTier),
  }),
);

export type StartBulkPutItemsInput = {
  readonly ClientToken?: ClientToken;
  readonly InputS3Configuration: InputS3Configuration;
  readonly OutputS3Configuration: OutputS3Configuration;
  readonly TableName: TableArn;
  readonly MaxWriteRequestUnits?: typeof Schema_Number.Type;
  readonly PerformanceTier?: BulkOperationPerformanceTier;
};

export const UpdateGlobalTableInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalTableName: TableName,
    ReplicaUpdates: Schema_Array(ReplicaUpdate),
  }),
);

export type UpdateGlobalTableInput = {
  readonly GlobalTableName: TableName;
  readonly ReplicaUpdates: ReadonlyArray<ReplicaUpdate>;
};

export const CreateReplicationGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegionName: Schema_String,
      KMSMasterKeyId: optionalKey(Schema_String),
      ProvisionedThroughputOverride: optionalKey(ProvisionedThroughputOverride),
      OnDemandThroughputOverride: optionalKey(OnDemandThroughputOverride),
      GlobalSecondaryIndexes: optionalKey(
        Schema_Array(ReplicaGlobalSecondaryIndex).check(isMinLength(1)),
      ),
      TableClassOverride: optionalKey(TableClass),
    }).annotate({ identifier: "CreateReplicationGroupMemberAction" }),
  );

export type CreateReplicationGroupMemberAction = {
  readonly RegionName: typeof Schema_String.Type;
  readonly KMSMasterKeyId?: typeof Schema_String.Type;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<ReplicaGlobalSecondaryIndex>;
  readonly TableClassOverride?: TableClass;
};

export const UpdateReplicationGroupMemberAction =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RegionName: Schema_String,
      KMSMasterKeyId: optionalKey(Schema_String),
      ProvisionedThroughputOverride: optionalKey(ProvisionedThroughputOverride),
      OnDemandThroughputOverride: optionalKey(OnDemandThroughputOverride),
      GlobalSecondaryIndexes: optionalKey(
        Schema_Array(ReplicaGlobalSecondaryIndex).check(isMinLength(1)),
      ),
      TableClassOverride: optionalKey(TableClass),
    }).annotate({ identifier: "UpdateReplicationGroupMemberAction" }),
  );

export type UpdateReplicationGroupMemberAction = {
  readonly RegionName: typeof Schema_String.Type;
  readonly KMSMasterKeyId?: typeof Schema_String.Type;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<ReplicaGlobalSecondaryIndex>;
  readonly TableClassOverride?: TableClass;
};

export const LocalSecondaryIndex = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IndexName: IndexName,
    KeySchema: Schema_Array(KeySchemaElement).check(isMinLength(1)),
    Projection: Projection,
  }).annotate({ identifier: "LocalSecondaryIndex" }),
);

export type LocalSecondaryIndex = {
  readonly IndexName: IndexName;
  readonly KeySchema: ReadonlyArray<KeySchemaElement>;
  readonly Projection: Projection;
};

export const GlobalSecondaryIndex = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IndexName: IndexName,
    KeySchema: Schema_Array(KeySchemaElement).check(isMinLength(1)),
    Projection: Projection,
    ProvisionedThroughput: optionalKey(ProvisionedThroughput),
    OnDemandThroughput: optionalKey(OnDemandThroughput),
    WarmThroughput: optionalKey(WarmThroughput),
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
    Struct({
      IndexName: optionalKey(IndexName),
      KeySchema: optionalKey(
        Schema_Array(KeySchemaElement).check(isMinLength(1)),
      ),
      Projection: optionalKey(Projection),
      IndexSizeBytes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      ItemCount: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      IndexArn: optionalKey(Schema_String),
    }).annotate({ identifier: "LocalSecondaryIndexDescription" }),
);

export type LocalSecondaryIndexDescription = {
  readonly IndexName?: IndexName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
  readonly IndexSizeBytes?: typeof Schema_Number.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly IndexArn?: typeof Schema_String.Type;
};

export const CreateGlobalSecondaryIndexAction =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IndexName: IndexName,
      KeySchema: Schema_Array(KeySchemaElement).check(isMinLength(1)),
      Projection: Projection,
      ProvisionedThroughput: optionalKey(ProvisionedThroughput),
      OnDemandThroughput: optionalKey(OnDemandThroughput),
      WarmThroughput: optionalKey(WarmThroughput),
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
  Struct({
    IndexName: optionalKey(IndexName),
    KeySchema: optionalKey(
      Schema_Array(KeySchemaElement).check(isMinLength(1)),
    ),
    Projection: optionalKey(Projection),
  }).annotate({ identifier: "LocalSecondaryIndexInfo" }),
);

export type LocalSecondaryIndexInfo = {
  readonly IndexName?: IndexName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
};

export const GlobalSecondaryIndexInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IndexName: optionalKey(IndexName),
    KeySchema: optionalKey(
      Schema_Array(KeySchemaElement).check(isMinLength(1)),
    ),
    Projection: optionalKey(Projection),
    ProvisionedThroughput: optionalKey(ProvisionedThroughput),
    OnDemandThroughput: optionalKey(OnDemandThroughput),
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
  Struct({
    IndexName: IndexName,
    VectorAttribute: VectorAttributeDefinition,
    SearchSchema: optionalKey(
      Schema_Array(SearchSchemaElement).check(isMinLength(1)),
    ),
    Projection: Projection,
    Dimensions: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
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
  readonly Dimensions: typeof Schema_Number.Type;
  readonly DistanceFunction: VectorDistanceFunction;
};

export const VectorIndexDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IndexName: optionalKey(IndexName),
    SearchSchema: optionalKey(
      Schema_Array(SearchSchemaElement).check(isMinLength(1)),
    ),
    Projection: optionalKey(Projection),
    VectorAttribute: optionalKey(VectorAttributeDefinition),
    Dimensions: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DistanceFunction: optionalKey(VectorDistanceFunction),
    IndexStatus: optionalKey(IndexStatus),
    Backfilling: optionalKey(Schema_Boolean),
    IndexSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    ItemCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    IndexArn: optionalKey(Schema_String),
  }).annotate({ identifier: "VectorIndexDescription" }),
);

export type VectorIndexDescription = {
  readonly IndexName?: IndexName;
  readonly SearchSchema?: ReadonlyArray<SearchSchemaElement>;
  readonly Projection?: Projection;
  readonly VectorAttribute?: VectorAttributeDefinition;
  readonly Dimensions?: typeof Schema_Number.Type;
  readonly DistanceFunction?: VectorDistanceFunction;
  readonly IndexStatus?: IndexStatus;
  readonly Backfilling?: typeof Schema_Boolean.Type;
  readonly IndexSizeBytes?: typeof Schema_Number.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly IndexArn?: typeof Schema_String.Type;
};

export const CreateVectorIndexAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IndexName: IndexName,
    VectorAttribute: VectorAttributeDefinition,
    SearchSchema: optionalKey(
      Schema_Array(SearchSchemaElement).check(isMinLength(1)),
    ),
    Projection: Projection,
    Dimensions: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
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
  readonly Dimensions: typeof Schema_Number.Type;
  readonly DistanceFunction: VectorDistanceFunction;
};

export const VectorIndexInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IndexName: optionalKey(IndexName),
    VectorAttribute: optionalKey(VectorAttributeDefinition),
    SearchSchema: optionalKey(
      Schema_Array(SearchSchemaElement).check(isMinLength(1)),
    ),
    Projection: optionalKey(Projection),
    Dimensions: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DistanceFunction: optionalKey(VectorDistanceFunction),
  }).annotate({ identifier: "VectorIndexInfo" }),
);

export type VectorIndexInfo = {
  readonly IndexName?: IndexName;
  readonly VectorAttribute?: VectorAttributeDefinition;
  readonly SearchSchema?: ReadonlyArray<SearchSchemaElement>;
  readonly Projection?: Projection;
  readonly Dimensions?: typeof Schema_Number.Type;
  readonly DistanceFunction?: VectorDistanceFunction;
};

export const GlobalSecondaryIndexDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      IndexName: optionalKey(IndexName),
      KeySchema: optionalKey(
        Schema_Array(KeySchemaElement).check(isMinLength(1)),
      ),
      Projection: optionalKey(Projection),
      IndexStatus: optionalKey(IndexStatus),
      Backfilling: optionalKey(Schema_Boolean),
      ProvisionedThroughput: optionalKey(ProvisionedThroughputDescription),
      IndexSizeBytes: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      ItemCount: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      IndexArn: optionalKey(Schema_String),
      OnDemandThroughput: optionalKey(OnDemandThroughput),
      WarmThroughput: optionalKey(
        GlobalSecondaryIndexWarmThroughputDescription,
      ),
    }).annotate({ identifier: "GlobalSecondaryIndexDescription" }),
);

export type GlobalSecondaryIndexDescription = {
  readonly IndexName?: IndexName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly Projection?: Projection;
  readonly IndexStatus?: IndexStatus;
  readonly Backfilling?: typeof Schema_Boolean.Type;
  readonly ProvisionedThroughput?: ProvisionedThroughputDescription;
  readonly IndexSizeBytes?: typeof Schema_Number.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly IndexArn?: typeof Schema_String.Type;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: GlobalSecondaryIndexWarmThroughputDescription;
};

export const ReplicaGlobalSecondaryIndexDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IndexName: optionalKey(IndexName),
      ProvisionedThroughputOverride: optionalKey(ProvisionedThroughputOverride),
      OnDemandThroughputOverride: optionalKey(OnDemandThroughputOverride),
      WarmThroughput: optionalKey(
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
    Struct({
      ContinuousBackupsStatus: ContinuousBackupsStatus,
      PointInTimeRecoveryDescription: optionalKey(
        PointInTimeRecoveryDescription,
      ),
    }).annotate({ identifier: "ContinuousBackupsDescription" }),
);

export type ContinuousBackupsDescription = {
  readonly ContinuousBackupsStatus: ContinuousBackupsStatus;
  readonly PointInTimeRecoveryDescription?: PointInTimeRecoveryDescription;
};

export const InputFormatOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Csv: optionalKey(CsvOptions),
  }).annotate({ identifier: "InputFormatOptions" }),
);

export type InputFormatOptions = {
  readonly Csv?: CsvOptions;
};

export const AutoScalingSettingsUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MinimumUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MaximumUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AutoScalingDisabled: optionalKey(Schema_Boolean),
    AutoScalingRoleArn: optionalKey(AutoScalingRoleArn),
    ScalingPolicyUpdate: optionalKey(AutoScalingPolicyUpdate),
  }).annotate({ identifier: "AutoScalingSettingsUpdate" }),
);

export type AutoScalingSettingsUpdate = {
  readonly MinimumUnits?: typeof Schema_Number.Type;
  readonly MaximumUnits?: typeof Schema_Number.Type;
  readonly AutoScalingDisabled?: typeof Schema_Boolean.Type;
  readonly AutoScalingRoleArn?: AutoScalingRoleArn;
  readonly ScalingPolicyUpdate?: AutoScalingPolicyUpdate;
};

export const BulkOperationUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: optionalKey(TableArn),
    BulkPutBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Table: optionalKey(BulkOperationBytes),
    LocalSecondaryIndexes: optionalKey(SecondaryIndexesBulkBytesMap),
    GlobalSecondaryIndexes: optionalKey(SecondaryIndexesBulkBytesMap),
    VectorIndexes: optionalKey(VectorIndexesBulkVectorBytesMap),
  }).annotate({ identifier: "BulkOperationUsage" }),
);

export type BulkOperationUsage = {
  readonly TableName?: TableArn;
  readonly BulkPutBytes?: typeof Schema_Number.Type;
  readonly Table?: BulkOperationBytes;
  readonly LocalSecondaryIndexes?: SecondaryIndexesBulkBytesMap;
  readonly GlobalSecondaryIndexes?: SecondaryIndexesBulkBytesMap;
  readonly VectorIndexes?: VectorIndexesBulkVectorBytesMap;
};

export const AutoScalingSettingsDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MinimumUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      MaximumUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      AutoScalingDisabled: optionalKey(Schema_Boolean),
      AutoScalingRoleArn: optionalKey(Schema_String),
      ScalingPolicies: optionalKey(Schema_Array(AutoScalingPolicyDescription)),
    }).annotate({ identifier: "AutoScalingSettingsDescription" }),
);

export type AutoScalingSettingsDescription = {
  readonly MinimumUnits?: typeof Schema_Number.Type;
  readonly MaximumUnits?: typeof Schema_Number.Type;
  readonly AutoScalingDisabled?: typeof Schema_Boolean.Type;
  readonly AutoScalingRoleArn?: typeof Schema_String.Type;
  readonly ScalingPolicies?: ReadonlyArray<AutoScalingPolicyDescription>;
};

export const ListImportsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ImportSummaryList: optionalKey(Schema_Array(ImportSummary)),
    NextToken: optionalKey(ImportNextToken),
  }),
);

export type ListImportsOutput = {
  readonly ImportSummaryList?: ReadonlyArray<ImportSummary>;
  readonly NextToken?: ImportNextToken;
};

export const BatchExecuteStatementInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Statements: Schema_Array(BatchStatementRequest).check(
      isMinLength(1),
      isMaxLength(25),
    ),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
  }),
);

export type BatchExecuteStatementInput = {
  readonly Statements: ReadonlyArray<BatchStatementRequest>;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const GetItemInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableArn,
    Key: Key,
    AttributesToGet: optionalKey(
      Schema_Array(AttributeName).check(isMinLength(1)),
    ),
    ConsistentRead: optionalKey(Schema_Boolean),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    ProjectionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
  }),
);

export type GetItemInput = {
  readonly TableName: TableArn;
  readonly Key: Key;
  readonly AttributesToGet?: ReadonlyArray<AttributeName>;
  readonly ConsistentRead?: typeof Schema_Boolean.Type;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ProjectionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
};

export const KeysAndAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Keys: Schema_Array(Key).check(isMinLength(1), isMaxLength(100)),
    AttributesToGet: optionalKey(
      Schema_Array(AttributeName).check(isMinLength(1)),
    ),
    ConsistentRead: optionalKey(Schema_Boolean),
    ProjectionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
  }).annotate({ identifier: "KeysAndAttributes" }),
);

export type KeysAndAttributes = {
  readonly Keys: ReadonlyArray<Key>;
  readonly AttributesToGet?: ReadonlyArray<AttributeName>;
  readonly ConsistentRead?: typeof Schema_Boolean.Type;
  readonly ProjectionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
};

export const Get = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Key,
    TableName: TableArn,
    ProjectionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
  }).annotate({ identifier: "Get" }),
);

export type Get = {
  readonly Key: Key;
  readonly TableName: TableArn;
  readonly ProjectionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
};

export const DeleteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Key,
  }).annotate({ identifier: "DeleteRequest" }),
);

export type DeleteRequest = {
  readonly Key: Key;
};

export const SearchVectorsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableArn,
    IndexName: IndexName,
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
    ProjectionExpression: optionalKey(Schema_String),
    SearchVector: Schema_Array(AttributeValue).check(
      isMinLength(1),
      isMaxLength(4096),
    ),
    SearchConditionExpression: optionalKey(Schema_String),
    TopK: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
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
  readonly ProjectionExpression?: typeof Schema_String.Type;
  readonly SearchVector: ReadonlyArray<AttributeValue>;
  readonly SearchConditionExpression?: typeof Schema_String.Type;
  readonly TopK: typeof Schema_Number.Type;
};

export const FilterSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterExpression: optionalKey(Schema_String),
    ProjectionExpression: optionalKey(Schema_String),
    KeyConditionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
  }).annotate({ identifier: "FilterSpecification" }),
);

export type FilterSpecification = {
  readonly FilterExpression?: typeof Schema_String.Type;
  readonly ProjectionExpression?: typeof Schema_String.Type;
  readonly KeyConditionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
};

export const ConditionCheck = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Key,
    TableName: TableArn,
    ConditionExpression: Schema_String,
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "ConditionCheck" }),
);

export type ConditionCheck = {
  readonly Key: Key;
  readonly TableName: TableArn;
  readonly ConditionExpression: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const Delete = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Key,
    TableName: TableArn,
    ConditionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "Delete" }),
);

export type Delete = {
  readonly Key: Key;
  readonly TableName: TableArn;
  readonly ConditionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const Update = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Key,
    UpdateExpression: Schema_String,
    TableName: TableArn,
    ConditionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "Update" }),
);

export type Update = {
  readonly Key: Key;
  readonly UpdateExpression: typeof Schema_String.Type;
  readonly TableName: TableArn;
  readonly ConditionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const ConditionalCheckFailedException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
      Item: optionalKey(AttributeMap),
    }),
);

export type ConditionalCheckFailedException = {
  readonly message?: typeof Schema_String.Type;
  readonly Item?: AttributeMap;
};

export const ExecuteStatementOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(Schema_Array(AttributeMap)),
    NextToken: optionalKey(PartiQLNextToken),
    ConsumedCapacity: optionalKey(ConsumedCapacity),
    LastEvaluatedKey: optionalKey(Key),
  }),
);

export type ExecuteStatementOutput = {
  readonly Items?: ReadonlyArray<AttributeMap>;
  readonly NextToken?: PartiQLNextToken;
  readonly ConsumedCapacity?: ConsumedCapacity;
  readonly LastEvaluatedKey?: Key;
};

export const GetItemOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Item: optionalKey(AttributeMap),
    ConsumedCapacity: optionalKey(ConsumedCapacity),
  }),
);

export type GetItemOutput = {
  readonly Item?: AttributeMap;
  readonly ConsumedCapacity?: ConsumedCapacity;
};

export const QueryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Items: optionalKey(Schema_Array(AttributeMap)),
    Count: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    ScannedCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    LastEvaluatedKey: optionalKey(Key),
    ConsumedCapacity: optionalKey(ConsumedCapacity),
  }),
);

export type QueryOutput = {
  readonly Items?: ReadonlyArray<AttributeMap>;
  readonly Count?: typeof Schema_Number.Type;
  readonly ScannedCount?: typeof Schema_Number.Type;
  readonly LastEvaluatedKey?: Key;
  readonly ConsumedCapacity?: ConsumedCapacity;
};

export const ScanOutput = QueryOutput;

export type ScanOutput = {
  readonly Items?: ReadonlyArray<AttributeMap>;
  readonly Count?: typeof Schema_Number.Type;
  readonly ScannedCount?: typeof Schema_Number.Type;
  readonly LastEvaluatedKey?: Key;
  readonly ConsumedCapacity?: ConsumedCapacity;
};

export const BatchGetResponseMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(AttributeMap)).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).annotate({
      identifier: "BatchGetResponseMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BatchGetResponseMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<AttributeMap>>
>;

export const ItemResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Item: optionalKey(AttributeMap),
  }).annotate({ identifier: "ItemResponse" }),
);

export type ItemResponse = {
  readonly Item?: AttributeMap;
};

export const CancellationReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Item: optionalKey(AttributeMap),
    Code: optionalKey(Schema_String),
    Message: optionalKey(Schema_String),
  }).annotate({ identifier: "CancellationReason" }),
);

export type CancellationReason = {
  readonly Item?: AttributeMap;
  readonly Code?: typeof Schema_String.Type;
  readonly Message?: typeof Schema_String.Type;
};

export const SearchResultItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Item: optionalKey(AttributeMap),
    Score: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "SearchResultItem" }),
);

export type SearchResultItem = {
  readonly Item?: AttributeMap;
  readonly Score?: typeof Schema_Number.Type;
};

export const BatchStatementError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(BatchStatementErrorCodeEnum),
    Message: optionalKey(Schema_String),
    Item: optionalKey(AttributeMap),
  }).annotate({ identifier: "BatchStatementError" }),
);

export type BatchStatementError = {
  readonly Code?: BatchStatementErrorCodeEnum;
  readonly Message?: typeof Schema_String.Type;
  readonly Item?: AttributeMap;
};

export const ExecuteTransactionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransactStatements: Schema_Array(ParameterizedStatement).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    ClientRequestToken: optionalKey(ClientRequestToken),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
  }),
);

export type ExecuteTransactionInput = {
  readonly TransactStatements: ReadonlyArray<ParameterizedStatement>;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const Put = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Item: PutItemInputAttributeMap,
    TableName: TableArn,
    ConditionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: optionalKey(
      ReturnValuesOnConditionCheckFailure,
    ),
  }).annotate({ identifier: "Put" }),
);

export type Put = {
  readonly Item: PutItemInputAttributeMap;
  readonly TableName: TableArn;
  readonly ConditionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const PutRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Item: PutItemInputAttributeMap,
  }).annotate({ identifier: "PutRequest" }),
);

export type PutRequest = {
  readonly Item: PutItemInputAttributeMap;
};

export const ExpectedAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ExpectedAttributeValue).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "ExpectedAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExpectedAttributeMap = Readonly<
  Record<typeof Schema_String.Type, ExpectedAttributeValue>
>;

export const ItemCollectionMetrics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ItemCollectionKey: optionalKey(ItemCollectionKeyAttributeMap),
    SizeEstimateRangeGB: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ItemCollectionMetrics" }),
);

export type ItemCollectionMetrics = {
  readonly ItemCollectionKey?: ItemCollectionKeyAttributeMap;
  readonly SizeEstimateRangeGB?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const KeyConditions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Condition).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "KeyConditions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KeyConditions = Readonly<
  Record<typeof Schema_String.Type, Condition>
>;

export const FilterConditionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Condition).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "FilterConditionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FilterConditionMap = Readonly<
  Record<typeof Schema_String.Type, Condition>
>;

export const AttributeUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValueUpdate).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(65535)),
    ).annotate({
      identifier: "AttributeUpdates",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeUpdates = Readonly<
  Record<typeof Schema_String.Type, AttributeValueUpdate>
>;

export const ReplicationGroupUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Create: optionalKey(CreateReplicationGroupMemberAction),
    Update: optionalKey(UpdateReplicationGroupMemberAction),
    Delete: optionalKey(DeleteReplicationGroupMemberAction),
    Disassociate: optionalKey(DisassociateReplicationGroupMemberAction),
  }).annotate({ identifier: "ReplicationGroupUpdate" }),
);

export type ReplicationGroupUpdate = {
  readonly Create?: CreateReplicationGroupMemberAction;
  readonly Update?: UpdateReplicationGroupMemberAction;
  readonly Delete?: DeleteReplicationGroupMemberAction;
  readonly Disassociate?: DisassociateReplicationGroupMemberAction;
};

export const GlobalSecondaryIndexUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Update: optionalKey(UpdateGlobalSecondaryIndexAction),
    Create: optionalKey(CreateGlobalSecondaryIndexAction),
    Delete: optionalKey(DeleteGlobalSecondaryIndexAction),
  }).annotate({ identifier: "GlobalSecondaryIndexUpdate" }),
);

export type GlobalSecondaryIndexUpdate = {
  readonly Update?: UpdateGlobalSecondaryIndexAction;
  readonly Create?: CreateGlobalSecondaryIndexAction;
  readonly Delete?: DeleteGlobalSecondaryIndexAction;
};

export const CreateTableInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeDefinitions: optionalKey(Schema_Array(AttributeDefinition)),
    TableName: TableArn,
    KeySchema: optionalKey(
      Schema_Array(KeySchemaElement).check(isMinLength(1)),
    ),
    LocalSecondaryIndexes: optionalKey(Schema_Array(LocalSecondaryIndex)),
    GlobalSecondaryIndexes: optionalKey(Schema_Array(GlobalSecondaryIndex)),
    BillingMode: optionalKey(BillingMode),
    ProvisionedThroughput: optionalKey(ProvisionedThroughput),
    StreamSpecification: optionalKey(StreamSpecification),
    SSESpecification: optionalKey(SSESpecification),
    Tags: optionalKey(Schema_Array(Tag)),
    TableClass: optionalKey(TableClass),
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    WarmThroughput: optionalKey(WarmThroughput),
    ResourcePolicy: optionalKey(Schema_String),
    OnDemandThroughput: optionalKey(OnDemandThroughput),
    GlobalTableSourceArn: optionalKey(TableArn),
    GlobalTableSettingsReplicationMode: optionalKey(
      GlobalTableSettingsReplicationMode,
    ),
    VectorIndexes: optionalKey(Schema_Array(VectorIndex)),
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
  readonly DeletionProtectionEnabled?: typeof Schema_Boolean.Type;
  readonly WarmThroughput?: WarmThroughput;
  readonly ResourcePolicy?: typeof Schema_String.Type;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly GlobalTableSourceArn?: TableArn;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
  readonly VectorIndexes?: ReadonlyArray<VectorIndex>;
};

export const RestoreTableFromBackupInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TargetTableName: TableName,
      BackupArn: BackupArn,
      BillingModeOverride: optionalKey(BillingMode),
      GlobalSecondaryIndexOverride: optionalKey(
        Schema_Array(GlobalSecondaryIndex),
      ),
      LocalSecondaryIndexOverride: optionalKey(
        Schema_Array(LocalSecondaryIndex),
      ),
      ProvisionedThroughputOverride: optionalKey(ProvisionedThroughput),
      OnDemandThroughputOverride: optionalKey(OnDemandThroughput),
      SSESpecificationOverride: optionalKey(SSESpecification),
      VectorIndexOverride: optionalKey(Schema_Array(VectorIndex)),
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
    Struct({
      SourceTableArn: optionalKey(TableArn),
      SourceTableName: optionalKey(TableName),
      TargetTableName: TableName,
      UseLatestRestorableTime: optionalKey(Schema_Boolean),
      RestoreDateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      BillingModeOverride: optionalKey(BillingMode),
      GlobalSecondaryIndexOverride: optionalKey(
        Schema_Array(GlobalSecondaryIndex),
      ),
      LocalSecondaryIndexOverride: optionalKey(
        Schema_Array(LocalSecondaryIndex),
      ),
      ProvisionedThroughputOverride: optionalKey(ProvisionedThroughput),
      OnDemandThroughputOverride: optionalKey(OnDemandThroughput),
      SSESpecificationOverride: optionalKey(SSESpecification),
      VectorIndexOverride: optionalKey(Schema_Array(VectorIndex)),
    }),
);

export type RestoreTableToPointInTimeInput = {
  readonly SourceTableArn?: TableArn;
  readonly SourceTableName?: TableName;
  readonly TargetTableName: TableName;
  readonly UseLatestRestorableTime?: typeof Schema_Boolean.Type;
  readonly RestoreDateTime?: typeof Schema_Number.Type;
  readonly BillingModeOverride?: BillingMode;
  readonly GlobalSecondaryIndexOverride?: ReadonlyArray<GlobalSecondaryIndex>;
  readonly LocalSecondaryIndexOverride?: ReadonlyArray<LocalSecondaryIndex>;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughput;
  readonly OnDemandThroughputOverride?: OnDemandThroughput;
  readonly SSESpecificationOverride?: SSESpecification;
  readonly VectorIndexOverride?: ReadonlyArray<VectorIndex>;
};

export const TableCreationParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableName,
    AttributeDefinitions: Schema_Array(AttributeDefinition),
    KeySchema: Schema_Array(KeySchemaElement).check(isMinLength(1)),
    BillingMode: optionalKey(BillingMode),
    ProvisionedThroughput: optionalKey(ProvisionedThroughput),
    OnDemandThroughput: optionalKey(OnDemandThroughput),
    SSESpecification: optionalKey(SSESpecification),
    GlobalSecondaryIndexes: optionalKey(Schema_Array(GlobalSecondaryIndex)),
    VectorIndexes: optionalKey(Schema_Array(VectorIndex)),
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
  Struct({
    Create: optionalKey(CreateVectorIndexAction),
    Delete: optionalKey(DeleteVectorIndexAction),
  }).annotate({ identifier: "VectorIndexUpdate" }),
);

export type VectorIndexUpdate = {
  readonly Create?: CreateVectorIndexAction;
  readonly Delete?: DeleteVectorIndexAction;
};

export const SourceTableFeatureDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocalSecondaryIndexes: optionalKey(Schema_Array(LocalSecondaryIndexInfo)),
    GlobalSecondaryIndexes: optionalKey(Schema_Array(GlobalSecondaryIndexInfo)),
    StreamDescription: optionalKey(StreamSpecification),
    TimeToLiveDescription: optionalKey(TimeToLiveDescription),
    SSEDescription: optionalKey(SSEDescription),
    VectorIndexes: optionalKey(Schema_Array(VectorIndexInfo)),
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
  Struct({
    RegionName: optionalKey(Schema_String),
    ReplicaStatus: optionalKey(ReplicaStatus),
    ReplicaArn: optionalKey(Schema_String),
    ReplicaStatusDescription: optionalKey(Schema_String),
    ReplicaStatusPercentProgress: optionalKey(Schema_String),
    KMSMasterKeyId: optionalKey(Schema_String),
    ProvisionedThroughputOverride: optionalKey(ProvisionedThroughputOverride),
    OnDemandThroughputOverride: optionalKey(OnDemandThroughputOverride),
    WarmThroughput: optionalKey(TableWarmThroughputDescription),
    GlobalSecondaryIndexes: optionalKey(
      Schema_Array(ReplicaGlobalSecondaryIndexDescription),
    ),
    ReplicaInaccessibleDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplicaTableClassSummary: optionalKey(TableClassSummary),
    GlobalTableSettingsReplicationMode: optionalKey(
      GlobalTableSettingsReplicationMode,
    ),
  }).annotate({ identifier: "ReplicaDescription" }),
);

export type ReplicaDescription = {
  readonly RegionName?: typeof Schema_String.Type;
  readonly ReplicaStatus?: ReplicaStatus;
  readonly ReplicaArn?: typeof Schema_String.Type;
  readonly ReplicaStatusDescription?: typeof Schema_String.Type;
  readonly ReplicaStatusPercentProgress?: typeof Schema_String.Type;
  readonly KMSMasterKeyId?: typeof Schema_String.Type;
  readonly ProvisionedThroughputOverride?: ProvisionedThroughputOverride;
  readonly OnDemandThroughputOverride?: OnDemandThroughputOverride;
  readonly WarmThroughput?: TableWarmThroughputDescription;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<ReplicaGlobalSecondaryIndexDescription>;
  readonly ReplicaInaccessibleDateTime?: typeof Schema_Number.Type;
  readonly ReplicaTableClassSummary?: TableClassSummary;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
};

export const DescribeContinuousBackupsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContinuousBackupsDescription: optionalKey(ContinuousBackupsDescription),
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
    Struct({
      IndexName: IndexName,
      ProvisionedWriteCapacityUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ProvisionedWriteCapacityAutoScalingSettingsUpdate: optionalKey(
        AutoScalingSettingsUpdate,
      ),
    }).annotate({
      identifier: "GlobalTableGlobalSecondaryIndexSettingsUpdate",
    }),
  );

export type GlobalTableGlobalSecondaryIndexSettingsUpdate = {
  readonly IndexName: IndexName;
  readonly ProvisionedWriteCapacityUnits?: typeof Schema_Number.Type;
  readonly ProvisionedWriteCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
};

export const GlobalSecondaryIndexAutoScalingUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IndexName: optionalKey(IndexName),
      ProvisionedWriteCapacityAutoScalingUpdate: optionalKey(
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
    Struct({
      IndexName: IndexName,
      ProvisionedReadCapacityUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ProvisionedReadCapacityAutoScalingSettingsUpdate: optionalKey(
        AutoScalingSettingsUpdate,
      ),
    }).annotate({ identifier: "ReplicaGlobalSecondaryIndexSettingsUpdate" }),
  );

export type ReplicaGlobalSecondaryIndexSettingsUpdate = {
  readonly IndexName: IndexName;
  readonly ProvisionedReadCapacityUnits?: typeof Schema_Number.Type;
  readonly ProvisionedReadCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
};

export const ReplicaGlobalSecondaryIndexAutoScalingUpdate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IndexName: optionalKey(IndexName),
      ProvisionedReadCapacityAutoScalingUpdate: optionalKey(
        AutoScalingSettingsUpdate,
      ),
    }).annotate({ identifier: "ReplicaGlobalSecondaryIndexAutoScalingUpdate" }),
  );

export type ReplicaGlobalSecondaryIndexAutoScalingUpdate = {
  readonly IndexName?: IndexName;
  readonly ProvisionedReadCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
};

export const BulkOperationDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BulkOperationArn: optionalKey(BulkOperationArn),
    BulkOperationStatus: optionalKey(BulkOperationStatus),
    TableDetails: optionalKey(Schema_Array(BulkOperationTableDetail)),
    ClientToken: optionalKey(ClientToken),
    InputS3Configuration: optionalKey(InputS3Configuration),
    OutputS3Configuration: optionalKey(OutputS3Configuration),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ProcessedItemCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ProcessedInputBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalInputBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    BulkOperationUsage: optionalKey(Schema_Array(BulkOperationUsage)),
    FailedItemCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    FailureCode: optionalKey(Schema_String),
    FailureMessage: optionalKey(Schema_String),
    MaxWriteRequestUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1024).annotate({
          expected: "a value greater than or equal to 1024",
        }),
      ),
    ),
    PerformanceTier: optionalKey(BulkOperationPerformanceTier),
  }).annotate({ identifier: "BulkOperationDescription" }),
);

export type BulkOperationDescription = {
  readonly BulkOperationArn?: BulkOperationArn;
  readonly BulkOperationStatus?: BulkOperationStatus;
  readonly TableDetails?: ReadonlyArray<BulkOperationTableDetail>;
  readonly ClientToken?: ClientToken;
  readonly InputS3Configuration?: InputS3Configuration;
  readonly OutputS3Configuration?: OutputS3Configuration;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly ProcessedItemCount?: typeof Schema_Number.Type;
  readonly ProcessedInputBytes?: typeof Schema_Number.Type;
  readonly TotalInputBytes?: typeof Schema_Number.Type;
  readonly BulkOperationUsage?: ReadonlyArray<BulkOperationUsage>;
  readonly FailedItemCount?: typeof Schema_Number.Type;
  readonly FailureCode?: typeof Schema_String.Type;
  readonly FailureMessage?: typeof Schema_String.Type;
  readonly MaxWriteRequestUnits?: typeof Schema_Number.Type;
  readonly PerformanceTier?: BulkOperationPerformanceTier;
};

export const ReplicaGlobalSecondaryIndexSettingsDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IndexName: IndexName,
      IndexStatus: optionalKey(IndexStatus),
      ProvisionedReadCapacityUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ProvisionedReadCapacityAutoScalingSettings: optionalKey(
        AutoScalingSettingsDescription,
      ),
      ProvisionedWriteCapacityUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ProvisionedWriteCapacityAutoScalingSettings: optionalKey(
        AutoScalingSettingsDescription,
      ),
    }).annotate({
      identifier: "ReplicaGlobalSecondaryIndexSettingsDescription",
    }),
  );

export type ReplicaGlobalSecondaryIndexSettingsDescription = {
  readonly IndexName: IndexName;
  readonly IndexStatus?: IndexStatus;
  readonly ProvisionedReadCapacityUnits?: typeof Schema_Number.Type;
  readonly ProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ProvisionedWriteCapacityUnits?: typeof Schema_Number.Type;
  readonly ProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
};

export const ReplicaGlobalSecondaryIndexAutoScalingDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IndexName: optionalKey(IndexName),
      IndexStatus: optionalKey(IndexStatus),
      ProvisionedReadCapacityAutoScalingSettings: optionalKey(
        AutoScalingSettingsDescription,
      ),
      ProvisionedWriteCapacityAutoScalingSettings: optionalKey(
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
  Schema_Record(Schema_String, KeysAndAttributes).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).annotate({
      identifier: "BatchGetRequestMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BatchGetRequestMap = Readonly<
  Record<typeof Schema_String.Type, KeysAndAttributes>
>;

export const TransactGetItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Get: Get,
  }).annotate({ identifier: "TransactGetItem" }),
);

export type TransactGetItem = {
  readonly Get: Get;
};

export const ExportTableToPointInTimeInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TableArn: TableArn,
      ExportTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ClientToken: optionalKey(ClientToken),
      S3Bucket: S3Bucket,
      S3BucketOwner: optionalKey(S3BucketOwner),
      S3Prefix: optionalKey(S3Prefix),
      S3SseAlgorithm: optionalKey(S3SseAlgorithm),
      S3SseKmsKeyId: optionalKey(S3SseKmsKeyId),
      ExportFormat: optionalKey(ExportFormat),
      ExportType: optionalKey(ExportType),
      IncrementalExportSpecification: optionalKey(
        IncrementalExportSpecification,
      ),
      FilterSpecification: optionalKey(FilterSpecification),
    }),
);

export type ExportTableToPointInTimeInput = {
  readonly TableArn: TableArn;
  readonly ExportTime?: typeof Schema_Number.Type;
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
  Struct({
    ExportArn: optionalKey(ExportArn),
    ExportStatus: optionalKey(ExportStatus),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExportManifest: optionalKey(Schema_String),
    TableArn: optionalKey(TableArn),
    TableId: optionalKey(TableId),
    ExportTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ClientToken: optionalKey(ClientToken),
    S3Bucket: optionalKey(S3Bucket),
    S3BucketOwner: optionalKey(S3BucketOwner),
    S3Prefix: optionalKey(S3Prefix),
    S3SseAlgorithm: optionalKey(S3SseAlgorithm),
    S3SseKmsKeyId: optionalKey(S3SseKmsKeyId),
    FailureCode: optionalKey(Schema_String),
    FailureMessage: optionalKey(Schema_String),
    ExportFormat: optionalKey(ExportFormat),
    BilledSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ItemCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ExportType: optionalKey(ExportType),
    IncrementalExportSpecification: optionalKey(IncrementalExportSpecification),
    FilterSpecification: optionalKey(FilterSpecification),
  }).annotate({ identifier: "ExportDescription" }),
);

export type ExportDescription = {
  readonly ExportArn?: ExportArn;
  readonly ExportStatus?: ExportStatus;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly ExportManifest?: typeof Schema_String.Type;
  readonly TableArn?: TableArn;
  readonly TableId?: TableId;
  readonly ExportTime?: typeof Schema_Number.Type;
  readonly ClientToken?: ClientToken;
  readonly S3Bucket?: S3Bucket;
  readonly S3BucketOwner?: S3BucketOwner;
  readonly S3Prefix?: S3Prefix;
  readonly S3SseAlgorithm?: S3SseAlgorithm;
  readonly S3SseKmsKeyId?: S3SseKmsKeyId;
  readonly FailureCode?: typeof Schema_String.Type;
  readonly FailureMessage?: typeof Schema_String.Type;
  readonly ExportFormat?: ExportFormat;
  readonly BilledSizeBytes?: typeof Schema_Number.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly ExportType?: ExportType;
  readonly IncrementalExportSpecification?: IncrementalExportSpecification;
  readonly FilterSpecification?: FilterSpecification;
};

export const ExecuteTransactionOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Responses: optionalKey(
      Schema_Array(ItemResponse).check(isMinLength(1), isMaxLength(100)),
    ),
    ConsumedCapacity: optionalKey(Schema_Array(ConsumedCapacity)),
  }),
);

export type ExecuteTransactionOutput = {
  readonly Responses?: ReadonlyArray<ItemResponse>;
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
};

export const TransactGetItemsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConsumedCapacity: optionalKey(Schema_Array(ConsumedCapacity)),
    Responses: optionalKey(
      Schema_Array(ItemResponse).check(isMinLength(1), isMaxLength(100)),
    ),
  }),
);

export type TransactGetItemsOutput = {
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
  readonly Responses?: ReadonlyArray<ItemResponse>;
};

export const TransactionCanceledException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
      CancellationReasons: optionalKey(
        Schema_Array(CancellationReason).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
    }),
);

export type TransactionCanceledException = {
  readonly Message?: typeof Schema_String.Type;
  readonly CancellationReasons?: ReadonlyArray<CancellationReason>;
};

export const SearchVectorsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConsumedCapacity: optionalKey(VectorCapacity),
    SearchResults: optionalKey(Schema_Array(SearchResultItem)),
  }),
);

export type SearchVectorsOutput = {
  readonly ConsumedCapacity?: VectorCapacity;
  readonly SearchResults?: ReadonlyArray<SearchResultItem>;
};

export const BatchStatementResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Error: optionalKey(BatchStatementError),
    TableName: optionalKey(TableName),
    Item: optionalKey(AttributeMap),
  }).annotate({ identifier: "BatchStatementResponse" }),
);

export type BatchStatementResponse = {
  readonly Error?: BatchStatementError;
  readonly TableName?: TableName;
  readonly Item?: AttributeMap;
};

export const TransactWriteItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConditionCheck: optionalKey(ConditionCheck),
    Put: optionalKey(Put),
    Delete: optionalKey(Delete),
    Update: optionalKey(Update),
  }).annotate({ identifier: "TransactWriteItem" }),
);

export type TransactWriteItem = {
  readonly ConditionCheck?: ConditionCheck;
  readonly Put?: Put;
  readonly Delete?: Delete;
  readonly Update?: Update;
};

export const WriteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PutRequest: optionalKey(PutRequest),
    DeleteRequest: optionalKey(DeleteRequest),
  }).annotate({ identifier: "WriteRequest" }),
);

export type WriteRequest = {
  readonly PutRequest?: PutRequest;
  readonly DeleteRequest?: DeleteRequest;
};

export const DeleteItemInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableArn,
    Key: Key,
    Expected: optionalKey(ExpectedAttributeMap),
    ConditionalOperator: optionalKey(ConditionalOperator),
    ReturnValues: optionalKey(ReturnValue),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: optionalKey(ReturnItemCollectionMetrics),
    ConditionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: optionalKey(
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
  readonly ConditionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const PutItemInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableArn,
    Item: PutItemInputAttributeMap,
    Expected: optionalKey(ExpectedAttributeMap),
    ReturnValues: optionalKey(ReturnValue),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: optionalKey(ReturnItemCollectionMetrics),
    ConditionalOperator: optionalKey(ConditionalOperator),
    ConditionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: optionalKey(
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
  readonly ConditionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const DeleteItemOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attributes: optionalKey(AttributeMap),
    ConsumedCapacity: optionalKey(ConsumedCapacity),
    ItemCollectionMetrics: optionalKey(ItemCollectionMetrics),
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
    Schema_Record(Schema_String, Schema_Array(ItemCollectionMetrics)).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ).annotate({
        identifier: "ItemCollectionMetricsPerTable",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ItemCollectionMetricsPerTable = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<ItemCollectionMetrics>>
>;

export const QueryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableArn,
    IndexName: optionalKey(IndexName),
    Select: optionalKey(Select),
    AttributesToGet: optionalKey(
      Schema_Array(AttributeName).check(isMinLength(1)),
    ),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ConsistentRead: optionalKey(Schema_Boolean),
    KeyConditions: optionalKey(KeyConditions),
    QueryFilter: optionalKey(FilterConditionMap),
    ConditionalOperator: optionalKey(ConditionalOperator),
    ScanIndexForward: optionalKey(Schema_Boolean),
    ExclusiveStartKey: optionalKey(Key),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    ProjectionExpression: optionalKey(Schema_String),
    FilterExpression: optionalKey(Schema_String),
    KeyConditionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
  }),
);

export type QueryInput = {
  readonly TableName: TableArn;
  readonly IndexName?: IndexName;
  readonly Select?: Select;
  readonly AttributesToGet?: ReadonlyArray<AttributeName>;
  readonly Limit?: typeof Schema_Number.Type;
  readonly ConsistentRead?: typeof Schema_Boolean.Type;
  readonly KeyConditions?: KeyConditions;
  readonly QueryFilter?: FilterConditionMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ScanIndexForward?: typeof Schema_Boolean.Type;
  readonly ExclusiveStartKey?: Key;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ProjectionExpression?: typeof Schema_String.Type;
  readonly FilterExpression?: typeof Schema_String.Type;
  readonly KeyConditionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
};

export const ScanInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableArn,
    IndexName: optionalKey(IndexName),
    AttributesToGet: optionalKey(
      Schema_Array(AttributeName).check(isMinLength(1)),
    ),
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Select: optionalKey(Select),
    ScanFilter: optionalKey(FilterConditionMap),
    ConditionalOperator: optionalKey(ConditionalOperator),
    ExclusiveStartKey: optionalKey(Key),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    TotalSegments: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000000).annotate({
          expected: "a value less than or equal to 1000000",
        }),
      ),
    ),
    Segment: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(999999).annotate({
          expected: "a value less than or equal to 999999",
        }),
      ),
    ),
    ProjectionExpression: optionalKey(Schema_String),
    FilterExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
    ConsistentRead: optionalKey(Schema_Boolean),
  }),
);

export type ScanInput = {
  readonly TableName: TableArn;
  readonly IndexName?: IndexName;
  readonly AttributesToGet?: ReadonlyArray<AttributeName>;
  readonly Limit?: typeof Schema_Number.Type;
  readonly Select?: Select;
  readonly ScanFilter?: FilterConditionMap;
  readonly ConditionalOperator?: ConditionalOperator;
  readonly ExclusiveStartKey?: Key;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly TotalSegments?: typeof Schema_Number.Type;
  readonly Segment?: typeof Schema_Number.Type;
  readonly ProjectionExpression?: typeof Schema_String.Type;
  readonly FilterExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ConsistentRead?: typeof Schema_Boolean.Type;
};

export const UpdateItemInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TableName: TableArn,
    Key: Key,
    AttributeUpdates: optionalKey(AttributeUpdates),
    Expected: optionalKey(ExpectedAttributeMap),
    ConditionalOperator: optionalKey(ConditionalOperator),
    ReturnValues: optionalKey(ReturnValue),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: optionalKey(ReturnItemCollectionMetrics),
    UpdateExpression: optionalKey(Schema_String),
    ConditionExpression: optionalKey(Schema_String),
    ExpressionAttributeNames: optionalKey(ExpressionAttributeNameMap),
    ExpressionAttributeValues: optionalKey(ExpressionAttributeValueMap),
    ReturnValuesOnConditionCheckFailure: optionalKey(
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
  readonly UpdateExpression?: typeof Schema_String.Type;
  readonly ConditionExpression?: typeof Schema_String.Type;
  readonly ExpressionAttributeNames?: ExpressionAttributeNameMap;
  readonly ExpressionAttributeValues?: ExpressionAttributeValueMap;
  readonly ReturnValuesOnConditionCheckFailure?: ReturnValuesOnConditionCheckFailure;
};

export const ImportTableInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    S3BucketSource: S3BucketSource,
    InputFormat: InputFormat,
    InputFormatOptions: optionalKey(InputFormatOptions),
    InputCompressionType: optionalKey(InputCompressionType),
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
  Struct({
    ImportArn: optionalKey(ImportArn),
    ImportStatus: optionalKey(ImportStatus),
    TableArn: optionalKey(TableArn),
    TableId: optionalKey(TableId),
    ClientToken: optionalKey(ClientToken),
    S3BucketSource: optionalKey(S3BucketSource),
    ErrorCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    CloudWatchLogGroupArn: optionalKey(CloudWatchLogGroupArn),
    InputFormat: optionalKey(InputFormat),
    InputFormatOptions: optionalKey(InputFormatOptions),
    InputCompressionType: optionalKey(InputCompressionType),
    TableCreationParameters: optionalKey(TableCreationParameters),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ProcessedSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    ProcessedItemCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ImportedItemCount: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    FailureCode: optionalKey(Schema_String),
    FailureMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "ImportTableDescription" }),
);

export type ImportTableDescription = {
  readonly ImportArn?: ImportArn;
  readonly ImportStatus?: ImportStatus;
  readonly TableArn?: TableArn;
  readonly TableId?: TableId;
  readonly ClientToken?: ClientToken;
  readonly S3BucketSource?: S3BucketSource;
  readonly ErrorCount?: typeof Schema_Number.Type;
  readonly CloudWatchLogGroupArn?: CloudWatchLogGroupArn;
  readonly InputFormat?: InputFormat;
  readonly InputFormatOptions?: InputFormatOptions;
  readonly InputCompressionType?: InputCompressionType;
  readonly TableCreationParameters?: TableCreationParameters;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly ProcessedSizeBytes?: typeof Schema_Number.Type;
  readonly ProcessedItemCount?: typeof Schema_Number.Type;
  readonly ImportedItemCount?: typeof Schema_Number.Type;
  readonly FailureCode?: typeof Schema_String.Type;
  readonly FailureMessage?: typeof Schema_String.Type;
};

export const UpdateTableInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeDefinitions: optionalKey(Schema_Array(AttributeDefinition)),
    TableName: TableArn,
    BillingMode: optionalKey(BillingMode),
    ProvisionedThroughput: optionalKey(ProvisionedThroughput),
    GlobalSecondaryIndexUpdates: optionalKey(
      Schema_Array(GlobalSecondaryIndexUpdate),
    ),
    StreamSpecification: optionalKey(StreamSpecification),
    SSESpecification: optionalKey(SSESpecification),
    ReplicaUpdates: optionalKey(
      Schema_Array(ReplicationGroupUpdate).check(isMinLength(1)),
    ),
    TableClass: optionalKey(TableClass),
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    MultiRegionConsistency: optionalKey(MultiRegionConsistency),
    GlobalTableWitnessUpdates: optionalKey(
      Schema_Array(GlobalTableWitnessGroupUpdate).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
    OnDemandThroughput: optionalKey(OnDemandThroughput),
    WarmThroughput: optionalKey(WarmThroughput),
    GlobalTableSettingsReplicationMode: optionalKey(
      GlobalTableSettingsReplicationMode,
    ),
    DisassociationProtectionEnabled: optionalKey(Schema_Boolean),
    VectorIndexUpdates: optionalKey(Schema_Array(VectorIndexUpdate)),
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
  readonly DeletionProtectionEnabled?: typeof Schema_Boolean.Type;
  readonly MultiRegionConsistency?: MultiRegionConsistency;
  readonly GlobalTableWitnessUpdates?: ReadonlyArray<GlobalTableWitnessGroupUpdate>;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: WarmThroughput;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
  readonly DisassociationProtectionEnabled?: typeof Schema_Boolean.Type;
  readonly VectorIndexUpdates?: ReadonlyArray<VectorIndexUpdate>;
};

export const BackupDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BackupDetails: optionalKey(BackupDetails),
    SourceTableDetails: optionalKey(SourceTableDetails),
    SourceTableFeatureDetails: optionalKey(SourceTableFeatureDetails),
  }).annotate({ identifier: "BackupDescription" }),
);

export type BackupDescription = {
  readonly BackupDetails?: BackupDetails;
  readonly SourceTableDetails?: SourceTableDetails;
  readonly SourceTableFeatureDetails?: SourceTableFeatureDetails;
};

export const GlobalTableDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReplicationGroup: optionalKey(Schema_Array(ReplicaDescription)),
    GlobalTableArn: optionalKey(Schema_String),
    CreationDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    GlobalTableStatus: optionalKey(GlobalTableStatus),
    GlobalTableName: optionalKey(TableName),
  }).annotate({ identifier: "GlobalTableDescription" }),
);

export type GlobalTableDescription = {
  readonly ReplicationGroup?: ReadonlyArray<ReplicaDescription>;
  readonly GlobalTableArn?: typeof Schema_String.Type;
  readonly CreationDateTime?: typeof Schema_Number.Type;
  readonly GlobalTableStatus?: GlobalTableStatus;
  readonly GlobalTableName?: TableName;
};

export const TableDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttributeDefinitions: optionalKey(Schema_Array(AttributeDefinition)),
    TableName: optionalKey(TableName),
    KeySchema: optionalKey(
      Schema_Array(KeySchemaElement).check(isMinLength(1)),
    ),
    TableStatus: optionalKey(TableStatus),
    CreationDateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ProvisionedThroughput: optionalKey(ProvisionedThroughputDescription),
    TableSizeBytes: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    ItemCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    TableArn: optionalKey(Schema_String),
    TableId: optionalKey(TableId),
    BillingModeSummary: optionalKey(BillingModeSummary),
    LocalSecondaryIndexes: optionalKey(
      Schema_Array(LocalSecondaryIndexDescription),
    ),
    GlobalSecondaryIndexes: optionalKey(
      Schema_Array(GlobalSecondaryIndexDescription),
    ),
    StreamSpecification: optionalKey(StreamSpecification),
    LatestStreamLabel: optionalKey(Schema_String),
    LatestStreamArn: optionalKey(StreamArn),
    GlobalTableVersion: optionalKey(Schema_String),
    Replicas: optionalKey(Schema_Array(ReplicaDescription)),
    GlobalTableWitnesses: optionalKey(
      Schema_Array(GlobalTableWitnessDescription),
    ),
    GlobalTableSettingsReplicationMode: optionalKey(
      GlobalTableSettingsReplicationMode,
    ),
    RestoreSummary: optionalKey(RestoreSummary),
    SSEDescription: optionalKey(SSEDescription),
    ArchivalSummary: optionalKey(ArchivalSummary),
    TableClassSummary: optionalKey(TableClassSummary),
    DeletionProtectionEnabled: optionalKey(Schema_Boolean),
    DisassociationProtectionEnabled: optionalKey(Schema_Boolean),
    OnDemandThroughput: optionalKey(OnDemandThroughput),
    WarmThroughput: optionalKey(TableWarmThroughputDescription),
    MultiRegionConsistency: optionalKey(MultiRegionConsistency),
    VectorIndexes: optionalKey(Schema_Array(VectorIndexDescription)),
  }).annotate({ identifier: "TableDescription" }),
);

export type TableDescription = {
  readonly AttributeDefinitions?: ReadonlyArray<AttributeDefinition>;
  readonly TableName?: TableName;
  readonly KeySchema?: ReadonlyArray<KeySchemaElement>;
  readonly TableStatus?: TableStatus;
  readonly CreationDateTime?: typeof Schema_Number.Type;
  readonly ProvisionedThroughput?: ProvisionedThroughputDescription;
  readonly TableSizeBytes?: typeof Schema_Number.Type;
  readonly ItemCount?: typeof Schema_Number.Type;
  readonly TableArn?: typeof Schema_String.Type;
  readonly TableId?: TableId;
  readonly BillingModeSummary?: BillingModeSummary;
  readonly LocalSecondaryIndexes?: ReadonlyArray<LocalSecondaryIndexDescription>;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<GlobalSecondaryIndexDescription>;
  readonly StreamSpecification?: StreamSpecification;
  readonly LatestStreamLabel?: typeof Schema_String.Type;
  readonly LatestStreamArn?: StreamArn;
  readonly GlobalTableVersion?: typeof Schema_String.Type;
  readonly Replicas?: ReadonlyArray<ReplicaDescription>;
  readonly GlobalTableWitnesses?: ReadonlyArray<GlobalTableWitnessDescription>;
  readonly GlobalTableSettingsReplicationMode?: GlobalTableSettingsReplicationMode;
  readonly RestoreSummary?: RestoreSummary;
  readonly SSEDescription?: SSEDescription;
  readonly ArchivalSummary?: ArchivalSummary;
  readonly TableClassSummary?: TableClassSummary;
  readonly DeletionProtectionEnabled?: typeof Schema_Boolean.Type;
  readonly DisassociationProtectionEnabled?: typeof Schema_Boolean.Type;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly WarmThroughput?: TableWarmThroughputDescription;
  readonly MultiRegionConsistency?: MultiRegionConsistency;
  readonly VectorIndexes?: ReadonlyArray<VectorIndexDescription>;
};

export const ReplicaSettingsUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: Schema_String,
    ReplicaProvisionedReadCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate: optionalKey(
      AutoScalingSettingsUpdate,
    ),
    ReplicaGlobalSecondaryIndexSettingsUpdate: optionalKey(
      Schema_Array(ReplicaGlobalSecondaryIndexSettingsUpdate).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    ),
    ReplicaTableClass: optionalKey(TableClass),
  }).annotate({ identifier: "ReplicaSettingsUpdate" }),
);

export type ReplicaSettingsUpdate = {
  readonly RegionName: typeof Schema_String.Type;
  readonly ReplicaProvisionedReadCapacityUnits?: typeof Schema_Number.Type;
  readonly ReplicaProvisionedReadCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  readonly ReplicaGlobalSecondaryIndexSettingsUpdate?: ReadonlyArray<ReplicaGlobalSecondaryIndexSettingsUpdate>;
  readonly ReplicaTableClass?: TableClass;
};

export const ReplicaAutoScalingUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: Schema_String,
    ReplicaGlobalSecondaryIndexUpdates: optionalKey(
      Schema_Array(ReplicaGlobalSecondaryIndexAutoScalingUpdate),
    ),
    ReplicaProvisionedReadCapacityAutoScalingUpdate: optionalKey(
      AutoScalingSettingsUpdate,
    ),
  }).annotate({ identifier: "ReplicaAutoScalingUpdate" }),
);

export type ReplicaAutoScalingUpdate = {
  readonly RegionName: typeof Schema_String.Type;
  readonly ReplicaGlobalSecondaryIndexUpdates?: ReadonlyArray<ReplicaGlobalSecondaryIndexAutoScalingUpdate>;
  readonly ReplicaProvisionedReadCapacityAutoScalingUpdate?: AutoScalingSettingsUpdate;
};

export const DescribeBulkOperationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BulkOperationDescription: BulkOperationDescription,
    }),
);

export type DescribeBulkOperationOutput = {
  readonly BulkOperationDescription: BulkOperationDescription;
};

export const StartBulkPutItemsOutput = DescribeBulkOperationOutput;

export type StartBulkPutItemsOutput = {
  readonly BulkOperationDescription: BulkOperationDescription;
};

export const ReplicaSettingsDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: Schema_String,
    ReplicaStatus: optionalKey(ReplicaStatus),
    ReplicaBillingModeSummary: optionalKey(BillingModeSummary),
    ReplicaProvisionedReadCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ReplicaProvisionedReadCapacityAutoScalingSettings: optionalKey(
      AutoScalingSettingsDescription,
    ),
    ReplicaProvisionedWriteCapacityUnits: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ReplicaProvisionedWriteCapacityAutoScalingSettings: optionalKey(
      AutoScalingSettingsDescription,
    ),
    ReplicaGlobalSecondaryIndexSettings: optionalKey(
      Schema_Array(ReplicaGlobalSecondaryIndexSettingsDescription),
    ),
    ReplicaTableClassSummary: optionalKey(TableClassSummary),
  }).annotate({ identifier: "ReplicaSettingsDescription" }),
);

export type ReplicaSettingsDescription = {
  readonly RegionName: typeof Schema_String.Type;
  readonly ReplicaStatus?: ReplicaStatus;
  readonly ReplicaBillingModeSummary?: BillingModeSummary;
  readonly ReplicaProvisionedReadCapacityUnits?: typeof Schema_Number.Type;
  readonly ReplicaProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaProvisionedWriteCapacityUnits?: typeof Schema_Number.Type;
  readonly ReplicaProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaGlobalSecondaryIndexSettings?: ReadonlyArray<ReplicaGlobalSecondaryIndexSettingsDescription>;
  readonly ReplicaTableClassSummary?: TableClassSummary;
};

export const ReplicaAutoScalingDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegionName: optionalKey(Schema_String),
      GlobalSecondaryIndexes: optionalKey(
        Schema_Array(ReplicaGlobalSecondaryIndexAutoScalingDescription),
      ),
      ReplicaProvisionedReadCapacityAutoScalingSettings: optionalKey(
        AutoScalingSettingsDescription,
      ),
      ReplicaProvisionedWriteCapacityAutoScalingSettings: optionalKey(
        AutoScalingSettingsDescription,
      ),
      ReplicaStatus: optionalKey(ReplicaStatus),
    }).annotate({ identifier: "ReplicaAutoScalingDescription" }),
);

export type ReplicaAutoScalingDescription = {
  readonly RegionName?: typeof Schema_String.Type;
  readonly GlobalSecondaryIndexes?: ReadonlyArray<ReplicaGlobalSecondaryIndexAutoScalingDescription>;
  readonly ReplicaProvisionedReadCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaProvisionedWriteCapacityAutoScalingSettings?: AutoScalingSettingsDescription;
  readonly ReplicaStatus?: ReplicaStatus;
};

export const BatchGetItemInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestItems: BatchGetRequestMap,
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
  }),
);

export type BatchGetItemInput = {
  readonly RequestItems: BatchGetRequestMap;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const BatchGetItemOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Responses: optionalKey(BatchGetResponseMap),
    UnprocessedKeys: optionalKey(BatchGetRequestMap),
    ConsumedCapacity: optionalKey(Schema_Array(ConsumedCapacity)),
  }),
);

export type BatchGetItemOutput = {
  readonly Responses?: BatchGetResponseMap;
  readonly UnprocessedKeys?: BatchGetRequestMap;
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
};

export const TransactGetItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransactItems: Schema_Array(TransactGetItem).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
  }),
);

export type TransactGetItemsInput = {
  readonly TransactItems: ReadonlyArray<TransactGetItem>;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
};

export const DescribeExportOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExportDescription: optionalKey(ExportDescription),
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
    Struct({
      Responses: optionalKey(Schema_Array(BatchStatementResponse)),
      ConsumedCapacity: optionalKey(Schema_Array(ConsumedCapacity)),
    }),
);

export type BatchExecuteStatementOutput = {
  readonly Responses?: ReadonlyArray<BatchStatementResponse>;
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
};

export const TransactWriteItemsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransactItems: Schema_Array(TransactWriteItem).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: optionalKey(ReturnItemCollectionMetrics),
    ClientRequestToken: optionalKey(ClientRequestToken),
  }),
);

export type TransactWriteItemsInput = {
  readonly TransactItems: ReadonlyArray<TransactWriteItem>;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const BatchWriteItemRequestMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(WriteRequest).check(isMinLength(1), isMaxLength(25)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).annotate({
      identifier: "BatchWriteItemRequestMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BatchWriteItemRequestMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<WriteRequest>>
>;

export const TransactWriteItemsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConsumedCapacity: optionalKey(Schema_Array(ConsumedCapacity)),
    ItemCollectionMetrics: optionalKey(ItemCollectionMetricsPerTable),
  }),
);

export type TransactWriteItemsOutput = {
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
  readonly ItemCollectionMetrics?: ItemCollectionMetricsPerTable;
};

export const DescribeImportOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    BackupDescription: optionalKey(BackupDescription),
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
  Struct({
    GlobalTableDescription: optionalKey(GlobalTableDescription),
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
  Struct({
    TableDescription: optionalKey(TableDescription),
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
  Struct({
    Table: optionalKey(TableDescription),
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
    Struct({
      GlobalTableName: TableName,
      GlobalTableBillingMode: optionalKey(BillingMode),
      GlobalTableProvisionedWriteCapacityUnits: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate: optionalKey(
        AutoScalingSettingsUpdate,
      ),
      GlobalTableGlobalSecondaryIndexSettingsUpdate: optionalKey(
        Schema_Array(GlobalTableGlobalSecondaryIndexSettingsUpdate).check(
          isMinLength(1),
          isMaxLength(20),
        ),
      ),
      ReplicaSettingsUpdate: optionalKey(
        Schema_Array(ReplicaSettingsUpdate).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
    }),
);

export type UpdateGlobalTableSettingsInput = {
  readonly GlobalTableName: TableName;
  readonly GlobalTableBillingMode?: BillingMode;
  readonly GlobalTableProvisionedWriteCapacityUnits?: typeof Schema_Number.Type;
  readonly GlobalTableProvisionedWriteCapacityAutoScalingSettingsUpdate?: AutoScalingSettingsUpdate;
  readonly GlobalTableGlobalSecondaryIndexSettingsUpdate?: ReadonlyArray<GlobalTableGlobalSecondaryIndexSettingsUpdate>;
  readonly ReplicaSettingsUpdate?: ReadonlyArray<ReplicaSettingsUpdate>;
};

export const UpdateTableReplicaAutoScalingInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalSecondaryIndexUpdates: optionalKey(
        Schema_Array(GlobalSecondaryIndexAutoScalingUpdate).check(
          isMinLength(1),
        ),
      ),
      TableName: TableArn,
      ProvisionedWriteCapacityAutoScalingUpdate: optionalKey(
        AutoScalingSettingsUpdate,
      ),
      ReplicaUpdates: optionalKey(
        Schema_Array(ReplicaAutoScalingUpdate).check(isMinLength(1)),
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
    Struct({
      GlobalTableName: optionalKey(TableName),
      ReplicaSettings: optionalKey(Schema_Array(ReplicaSettingsDescription)),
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
    Struct({
      TableName: optionalKey(TableName),
      TableStatus: optionalKey(TableStatus),
      Replicas: optionalKey(Schema_Array(ReplicaAutoScalingDescription)),
    }).annotate({ identifier: "TableAutoScalingDescription" }),
);

export type TableAutoScalingDescription = {
  readonly TableName?: TableName;
  readonly TableStatus?: TableStatus;
  readonly Replicas?: ReadonlyArray<ReplicaAutoScalingDescription>;
};

export const BatchWriteItemInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestItems: BatchWriteItemRequestMap,
    ReturnConsumedCapacity: optionalKey(ReturnConsumedCapacity),
    ReturnItemCollectionMetrics: optionalKey(ReturnItemCollectionMetrics),
  }),
);

export type BatchWriteItemInput = {
  readonly RequestItems: BatchWriteItemRequestMap;
  readonly ReturnConsumedCapacity?: ReturnConsumedCapacity;
  readonly ReturnItemCollectionMetrics?: ReturnItemCollectionMetrics;
};

export const BatchWriteItemOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UnprocessedItems: optionalKey(BatchWriteItemRequestMap),
    ItemCollectionMetrics: optionalKey(ItemCollectionMetricsPerTable),
    ConsumedCapacity: optionalKey(Schema_Array(ConsumedCapacity)),
  }),
);

export type BatchWriteItemOutput = {
  readonly UnprocessedItems?: BatchWriteItemRequestMap;
  readonly ItemCollectionMetrics?: ItemCollectionMetricsPerTable;
  readonly ConsumedCapacity?: ReadonlyArray<ConsumedCapacity>;
};

export const DescribeTableReplicaAutoScalingOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TableAutoScalingDescription: optionalKey(TableAutoScalingDescription),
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
