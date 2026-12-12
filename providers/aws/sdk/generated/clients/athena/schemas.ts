// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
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
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_@:]{1,256}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]{1,128}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!.*[/:\\\\])[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(https|s3|S3):\\/\\/([^/]+)\\/?(.*)$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\w+\\/[-+.\\w]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:kms:([a-z0-9\\-]+):\\d{12}:key\\/?[a-zA-Z_0-9+=,.@\\-_/]+$|^arn:aws[a-z\\-]*:kms:([a-z0-9\\-]+):\\d{12}:alias\\/?[a-zA-Z_0-9+=,.@\\-_/]+$|^alias\\/[a-zA-Z0-9/_-]+$|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._/-]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^:*]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9\\-]*[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InternalServerException = {
  readonly Message?: typeof Schema_String.Type;
};

export const MetadataException = InternalServerException;

export type MetadataException = {
  readonly Message?: typeof Schema_String.Type;
};

export const GetResourceDashboardResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Url: Schema_String,
    }),
);

export type GetResourceDashboardResponse = {
  readonly Url: typeof Schema_String.Type;
};

export const GetSessionEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointUrl: Schema_String,
    AuthToken: Schema_String,
    AuthTokenExpirationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetSessionEndpointResponse = {
  readonly EndpointUrl: typeof Schema_String.Type;
  readonly AuthToken: typeof Schema_String.Type;
  readonly AuthTokenExpirationTime: typeof Schema_Number.Type;
};

export const SessionAlreadyExistsException = InternalServerException;

export type SessionAlreadyExistsException = {
  readonly Message?: typeof Schema_String.Type;
};

export const NamedQueryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "NamedQueryId" }),
  ),
);

export type NamedQueryId = typeof Schema_String.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ErrorCode" }),
  ),
);

export type ErrorCode = typeof Schema_String.Type;

export const StatementName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "StatementName" }),
  ),
);

export type StatementName = typeof Schema_String.Type;

export const WorkGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "WorkGroupName" }),
  ),
);

export type WorkGroupName = typeof Schema_String.Type;

export const QueryExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "QueryExecutionId" }),
  ),
);

export type QueryExecutionId = typeof Schema_String.Type;

export const CapacityReservationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "CapacityReservationName" }),
  ),
);

export type CapacityReservationName = typeof Schema_String.Type;

export const CatalogNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "CatalogNameString" }),
  ),
);

export type CatalogNameString = typeof Schema_String.Type;

export const DataCatalogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LAMBDA"),
    Schema_Literal("GLUE"),
    Schema_Literal("HIVE"),
    Schema_Literal("FEDERATED"),
  ]).annotate({ identifier: "DataCatalogType" }),
);

export type DataCatalogType = "LAMBDA" | "GLUE" | "HIVE" | "FEDERATED";

export const DescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "DescriptionString" }),
  ),
);

export type DescriptionString = typeof Schema_String.Type;

export const NameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "NameString" }),
  ),
);

export type NameString = typeof Schema_String.Type;

export const DatabaseString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "DatabaseString" }),
  ),
);

export type DatabaseString = typeof Schema_String.Type;

export const QueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(262144).annotate({ identifier: "QueryString" }),
  ),
);

export type QueryString = typeof Schema_String.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(128).annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof Schema_String.Type;

export const NotebookName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_6.annotate({ identifier: "NotebookName" }),
  ),
);

export type NotebookName = typeof Schema_String.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36),
    schemaPattern_7.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof Schema_String.Type;

export const NotebookId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36),
    schemaPattern_7.annotate({ identifier: "NotebookId" }),
  ),
);

export type NotebookId = typeof Schema_String.Type;

export const ThrottleReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CONCURRENT_QUERY_LIMIT_EXCEEDED").annotate({
    identifier: "ThrottleReason",
  }),
);

export type ThrottleReason = "CONCURRENT_QUERY_LIMIT_EXCEEDED";

export const SessionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "SessionId" }),
  ),
);

export type SessionId = typeof Schema_String.Type;

export const AuthToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "AuthToken" }),
  ),
);

export type AuthToken = typeof Schema_String.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const WorkGroupDescriptionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "WorkGroupDescriptionString",
    }),
  ),
);

export type WorkGroupDescriptionString = typeof Schema_String.Type;

export const Payload = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10485760).annotate({ identifier: "Payload" }),
  ),
);

export type Payload = typeof Schema_String.Type;

export const CalculationExecutionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36).annotate({
      identifier: "CalculationExecutionId",
    }),
  ),
);

export type CalculationExecutionId = typeof Schema_String.Type;

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_8.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof Schema_String.Type;

export const CodeBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(68000).annotate({ identifier: "CodeBlock" }),
  ),
);

export type CodeBlock = typeof Schema_String.Type;

export const Token = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "Token" }),
  ),
);

export type Token = typeof Schema_String.Type;

export const QueryResultType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DATA_MANIFEST"),
    Schema_Literal("DATA_ROWS"),
  ]).annotate({ identifier: "QueryResultType" }),
);

export type QueryResultType = "DATA_MANIFEST" | "DATA_ROWS";

export const SessionStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DpuExecutionInMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "SessionStatistics" }),
);

export type SessionStatistics = {
  readonly DpuExecutionInMillis?: typeof Schema_Number.Type;
};

export const NotebookType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("IPYNB").annotate({ identifier: "NotebookType" }),
);

export type NotebookType = "IPYNB";

export const CalculationExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("CREATED"),
    Schema_Literal("QUEUED"),
    Schema_Literal("RUNNING"),
    Schema_Literal("CANCELING"),
    Schema_Literal("CANCELED"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "CalculationExecutionState" }),
);

export type CalculationExecutionState =
  | "CREATING"
  | "CREATED"
  | "QUEUED"
  | "RUNNING"
  | "CANCELING"
  | "CANCELED"
  | "COMPLETED"
  | "FAILED";

export const SessionManagerToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({
      identifier: "SessionManagerToken",
    }),
  ),
);

export type SessionManagerToken = typeof Schema_String.Type;

export const ExecutorState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("CREATED"),
    Schema_Literal("REGISTERED"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ExecutorState" }),
);

export type ExecutorState =
  | "CREATING"
  | "CREATED"
  | "REGISTERED"
  | "TERMINATING"
  | "TERMINATED"
  | "FAILED";

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("CREATED"),
    Schema_Literal("IDLE"),
    Schema_Literal("BUSY"),
    Schema_Literal("TERMINATING"),
    Schema_Literal("TERMINATED"),
    Schema_Literal("DEGRADED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "SessionState" }),
);

export type SessionState =
  | "CREATING"
  | "CREATED"
  | "IDLE"
  | "BUSY"
  | "TERMINATING"
  | "TERMINATED"
  | "DEGRADED"
  | "FAILED";

export const ExpressionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ExpressionString" }),
  ),
);

export type ExpressionString = typeof Schema_String.Type;

export const ExecutionParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ExecutionParameter" }),
  ),
);

export type ExecutionParameter = typeof Schema_String.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_9.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const NamedQueryDescriptionString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024).annotate({
        identifier: "NamedQueryDescriptionString",
      }),
    ),
);

export type NamedQueryDescriptionString = typeof Schema_String.Type;

export const WorkGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "WorkGroupState" }),
);

export type WorkGroupState = "ENABLED" | "DISABLED";

export const StatementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DDL"),
    Schema_Literal("DML"),
    Schema_Literal("UTILITY"),
  ]).annotate({ identifier: "StatementType" }),
);

export type StatementType = "DDL" | "DML" | "UTILITY";

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const ParametersMapValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(51200).annotate({
      identifier: "ParametersMapValue",
    }),
  ),
);

export type ParametersMapValue = typeof Schema_String.Type;

export const DataCatalogStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_IN_PROGRESS"),
    Schema_Literal("CREATE_COMPLETE"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("CREATE_FAILED_CLEANUP_IN_PROGRESS"),
    Schema_Literal("CREATE_FAILED_CLEANUP_COMPLETE"),
    Schema_Literal("CREATE_FAILED_CLEANUP_FAILED"),
    Schema_Literal("DELETE_IN_PROGRESS"),
    Schema_Literal("DELETE_COMPLETE"),
    Schema_Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "DataCatalogStatus" }),
);

export type DataCatalogStatus =
  | "CREATE_IN_PROGRESS"
  | "CREATE_COMPLETE"
  | "CREATE_FAILED"
  | "CREATE_FAILED_CLEANUP_IN_PROGRESS"
  | "CREATE_FAILED_CLEANUP_COMPLETE"
  | "CREATE_FAILED_CLEANUP_FAILED"
  | "DELETE_IN_PROGRESS"
  | "DELETE_COMPLETE"
  | "DELETE_FAILED";

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DYNAMODB"),
    Schema_Literal("MYSQL"),
    Schema_Literal("POSTGRESQL"),
    Schema_Literal("REDSHIFT"),
    Schema_Literal("ORACLE"),
    Schema_Literal("SYNAPSE"),
    Schema_Literal("SQLSERVER"),
    Schema_Literal("DB2"),
    Schema_Literal("OPENSEARCH"),
    Schema_Literal("BIGQUERY"),
    Schema_Literal("GOOGLECLOUDSTORAGE"),
    Schema_Literal("HBASE"),
    Schema_Literal("DOCUMENTDB"),
    Schema_Literal("CMDB"),
    Schema_Literal("TPCDS"),
    Schema_Literal("TIMESTREAM"),
    Schema_Literal("SAPHANA"),
    Schema_Literal("SNOWFLAKE"),
    Schema_Literal("DATALAKEGEN2"),
    Schema_Literal("DB2AS400"),
  ]).annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType =
  | "DYNAMODB"
  | "MYSQL"
  | "POSTGRESQL"
  | "REDSHIFT"
  | "ORACLE"
  | "SYNAPSE"
  | "SQLSERVER"
  | "DB2"
  | "OPENSEARCH"
  | "BIGQUERY"
  | "GOOGLECLOUDSTORAGE"
  | "HBASE"
  | "DOCUMENTDB"
  | "CMDB"
  | "TPCDS"
  | "TIMESTREAM"
  | "SAPHANA"
  | "SNOWFLAKE"
  | "DATALAKEGEN2"
  | "DB2AS400";

export const CalculationResultType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "CalculationResultType" }),
  ),
);

export type CalculationResultType = typeof Schema_String.Type;

export const CapacityReservationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("CANCELLING"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("FAILED"),
    Schema_Literal("UPDATE_PENDING"),
  ]).annotate({ identifier: "CapacityReservationStatus" }),
);

export type CapacityReservationStatus =
  | "PENDING"
  | "ACTIVE"
  | "CANCELLING"
  | "CANCELLED"
  | "FAILED"
  | "UPDATE_PENDING";

export const QueryRuntimeStatisticsTimeline = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QueryQueueTimeInMillis: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      ServicePreProcessingTimeInMillis: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      QueryPlanningTimeInMillis: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      EngineExecutionTimeInMillis: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      ServiceProcessingTimeInMillis: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      TotalExecutionTimeInMillis: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "QueryRuntimeStatisticsTimeline" }),
);

export type QueryRuntimeStatisticsTimeline = {
  readonly QueryQueueTimeInMillis?: typeof Schema_Number.Type;
  readonly ServicePreProcessingTimeInMillis?: typeof Schema_Number.Type;
  readonly QueryPlanningTimeInMillis?: typeof Schema_Number.Type;
  readonly EngineExecutionTimeInMillis?: typeof Schema_Number.Type;
  readonly ServiceProcessingTimeInMillis?: typeof Schema_Number.Type;
  readonly TotalExecutionTimeInMillis?: typeof Schema_Number.Type;
};

export const QueryRuntimeStatisticsRows = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    InputBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    OutputBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    OutputRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "QueryRuntimeStatisticsRows" }),
);

export type QueryRuntimeStatisticsRows = {
  readonly InputRows?: typeof Schema_Number.Type;
  readonly InputBytes?: typeof Schema_Number.Type;
  readonly OutputBytes?: typeof Schema_Number.Type;
  readonly OutputRows?: typeof Schema_Number.Type;
};

export const TableTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({ identifier: "TableTypeString" }),
  ),
);

export type TableTypeString = typeof Schema_String.Type;

export const IdentityCenterApplicationArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_11.annotate({ identifier: "IdentityCenterApplicationArn" }),
    ),
);

export type IdentityCenterApplicationArn = typeof Schema_String.Type;

export const ExecutorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100000),
    schemaPattern_12.annotate({ identifier: "ExecutorId" }),
  ),
);

export type ExecutorId = typeof Schema_String.Type;

export const ExecutorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COORDINATOR"),
    Schema_Literal("GATEWAY"),
    Schema_Literal("WORKER"),
  ]).annotate({ identifier: "ExecutorType" }),
);

export type ExecutorType = "COORDINATOR" | "GATEWAY" | "WORKER";

export const AwsAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_13.annotate({ identifier: "AwsAccountId" }),
  ),
);

export type AwsAccountId = typeof Schema_String.Type;

export const ResultReuseByAgeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
      MaxAgeInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10080).annotate({
            expected: "a value less than or equal to 10080",
          }),
        ),
      ),
    }).annotate({ identifier: "ResultReuseByAgeConfiguration" }),
);

export type ResultReuseByAgeConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly MaxAgeInMinutes?: typeof Schema_Number.Type;
};

export const QueryExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUEUED"),
    Schema_Literal("RUNNING"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("CANCELLED"),
  ]).annotate({ identifier: "QueryExecutionState" }),
);

export type QueryExecutionState =
  | "QUEUED"
  | "RUNNING"
  | "SUCCEEDED"
  | "FAILED"
  | "CANCELLED";

export const AthenaError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCategory: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(3).annotate({
          expected: "a value less than or equal to 3",
        }),
      ),
    ),
    ErrorType: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(9999).annotate({
          expected: "a value less than or equal to 9999",
        }),
      ),
    ),
    Retryable: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AthenaError" }),
);

export type AthenaError = {
  readonly ErrorCategory?: typeof Schema_Number.Type;
  readonly ErrorType?: typeof Schema_Number.Type;
  readonly Retryable?: typeof Schema_Boolean.Type;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const ResultReuseInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReusedPreviousResult: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "ResultReuseInformation" }),
);

export type ResultReuseInformation = {
  readonly ReusedPreviousResult: typeof Schema_Boolean.Type;
};

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("DIRECTORY_IDENTITY").annotate({
    identifier: "AuthenticationType",
  }),
);

export type AuthenticationType = "DIRECTORY_IDENTITY";

export const KmsKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_14.annotate({ identifier: "KmsKey" }),
  ),
);

export type KmsKey = typeof Schema_String.Type;

export const IdentityCenterInstanceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_15.annotate({ identifier: "IdentityCenterInstanceArn" }),
  ),
);

export type IdentityCenterInstanceArn = typeof Schema_String.Type;

export const CapacityAllocationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "CapacityAllocationStatus" }),
);

export type CapacityAllocationStatus = "PENDING" | "SUCCEEDED" | "FAILED";

export const Datum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VarCharValue: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Datum" }),
);

export type Datum = {
  readonly VarCharValue?: typeof Schema_String.Type;
};

export const QueryStagePlanNode: Schema_Codec<QueryStagePlanNode> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      Identifier: Schema_optionalKey(Schema_String),
      Children: Schema_optionalKey(
        Schema_Array(
          Schema_suspend(
            (): Schema_Codec<QueryStagePlanNode> => QueryStagePlanNode,
          ),
        ),
      ),
      RemoteSources: Schema_optionalKey(Schema_Array(Schema_String)),
    }).annotate({ identifier: "QueryStagePlanNode" }),
  );

export type QueryStagePlanNode = {
  readonly Name?: typeof Schema_String.Type;
  readonly Identifier?: typeof Schema_String.Type;
  readonly Children?: ReadonlyArray<QueryStagePlanNode>;
  readonly RemoteSources?: ReadonlyArray<typeof Schema_String.Type>;
};

export const LogGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_16.annotate({ identifier: "LogGroupName" }),
  ),
);

export type LogGroupName = typeof Schema_String.Type;

export const LogStreamNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_17.annotate({ identifier: "LogStreamNamePrefix" }),
  ),
);

export type LogStreamNamePrefix = typeof Schema_String.Type;

export const LogTypesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LogTypesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LogTypesMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const S3OutputLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_18.annotate({ identifier: "S3OutputLocation" }),
  ),
);

export type S3OutputLocation = typeof Schema_String.Type;

export const EncryptionOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SSE_S3"),
    Schema_Literal("SSE_KMS"),
    Schema_Literal("CSE_KMS"),
  ]).annotate({ identifier: "EncryptionOption" }),
);

export type EncryptionOption = "SSE_S3" | "SSE_KMS" | "CSE_KMS";

export const TypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096),
    schemaPattern_5.annotate({ identifier: "TypeString" }),
  ),
);

export type TypeString = typeof Schema_String.Type;

export const CommentString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern_5.annotate({ identifier: "CommentString" }),
  ),
);

export type CommentString = typeof Schema_String.Type;

export const S3AclOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("BUCKET_OWNER_FULL_CONTROL").annotate({
    identifier: "S3AclOption",
  }),
);

export type S3AclOption = "BUCKET_OWNER_FULL_CONTROL";

export const ColumnNullable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NOT_NULL"),
    Schema_Literal("NULLABLE"),
    Schema_Literal("UNKNOWN"),
  ]).annotate({ identifier: "ColumnNullable" }),
);

export type ColumnNullable = "NOT_NULL" | "NULLABLE" | "UNKNOWN";

export const BatchGetNamedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamedQueryIds: Schema_Array(NamedQueryId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type BatchGetNamedQueryInput = {
  readonly NamedQueryIds: ReadonlyArray<NamedQueryId>;
};

export const CreateNamedQueryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamedQueryId: Schema_optionalKey(NamedQueryId),
  }),
);

export type CreateNamedQueryOutput = {
  readonly NamedQueryId?: NamedQueryId;
};

export const DeleteNamedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamedQueryId: NamedQueryId,
  }),
);

export type DeleteNamedQueryInput = {
  readonly NamedQueryId: NamedQueryId;
};

export const GetNamedQueryInput = DeleteNamedQueryInput;

export type GetNamedQueryInput = {
  readonly NamedQueryId: NamedQueryId;
};

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AthenaErrorCode: Schema_optionalKey(ErrorCode),
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidRequestException = {
  readonly AthenaErrorCode?: ErrorCode;
  readonly Message?: typeof Schema_String.Type;
};

export const UnprocessedNamedQueryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamedQueryId: Schema_optionalKey(NamedQueryId),
    ErrorCode: Schema_optionalKey(ErrorCode),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "UnprocessedNamedQueryId" }),
);

export type UnprocessedNamedQueryId = {
  readonly NamedQueryId?: NamedQueryId;
  readonly ErrorCode?: ErrorCode;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const UnprocessedPreparedStatementName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StatementName: Schema_optionalKey(StatementName),
      ErrorCode: Schema_optionalKey(ErrorCode),
      ErrorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "UnprocessedPreparedStatementName" }),
  );

export type UnprocessedPreparedStatementName = {
  readonly StatementName?: StatementName;
  readonly ErrorCode?: ErrorCode;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const PreparedStatementSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatementName: Schema_optionalKey(StatementName),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PreparedStatementSummary" }),
);

export type PreparedStatementSummary = {
  readonly StatementName?: StatementName;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const BatchGetPreparedStatementInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PreparedStatementNames: Schema_Array(StatementName),
      WorkGroup: WorkGroupName,
    }),
);

export type BatchGetPreparedStatementInput = {
  readonly PreparedStatementNames: ReadonlyArray<StatementName>;
  readonly WorkGroup: WorkGroupName;
};

export const DeletePreparedStatementInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StatementName: StatementName,
      WorkGroup: WorkGroupName,
    }),
);

export type DeletePreparedStatementInput = {
  readonly StatementName: StatementName;
  readonly WorkGroup: WorkGroupName;
};

export const DeleteWorkGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkGroup: WorkGroupName,
    RecursiveDeleteOption: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeleteWorkGroupInput = {
  readonly WorkGroup: WorkGroupName;
  readonly RecursiveDeleteOption?: typeof Schema_Boolean.Type;
};

export const GetPreparedStatementInput = DeletePreparedStatementInput;

export type GetPreparedStatementInput = {
  readonly StatementName: StatementName;
  readonly WorkGroup: WorkGroupName;
};

export const GetWorkGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkGroup: WorkGroupName,
  }),
);

export type GetWorkGroupInput = {
  readonly WorkGroup: WorkGroupName;
};

export const CapacityAssignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkGroupNames: Schema_optionalKey(Schema_Array(WorkGroupName)),
  }).annotate({ identifier: "CapacityAssignment" }),
);

export type CapacityAssignment = {
  readonly WorkGroupNames?: ReadonlyArray<WorkGroupName>;
};

export const BatchGetQueryExecutionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QueryExecutionIds: Schema_Array(QueryExecutionId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
);

export type BatchGetQueryExecutionInput = {
  readonly QueryExecutionIds: ReadonlyArray<QueryExecutionId>;
};

export const GetQueryExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryExecutionId: QueryExecutionId,
  }),
);

export type GetQueryExecutionInput = {
  readonly QueryExecutionId: QueryExecutionId;
};

export const GetQueryRuntimeStatisticsInput = GetQueryExecutionInput;

export type GetQueryRuntimeStatisticsInput = {
  readonly QueryExecutionId: QueryExecutionId;
};

export const StartQueryExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryExecutionId: Schema_optionalKey(QueryExecutionId),
  }),
);

export type StartQueryExecutionOutput = {
  readonly QueryExecutionId?: QueryExecutionId;
};

export const StopQueryExecutionInput = GetQueryExecutionInput;

export type StopQueryExecutionInput = {
  readonly QueryExecutionId: QueryExecutionId;
};

export const UnprocessedQueryExecutionId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QueryExecutionId: Schema_optionalKey(QueryExecutionId),
      ErrorCode: Schema_optionalKey(ErrorCode),
      ErrorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "UnprocessedQueryExecutionId" }),
);

export type UnprocessedQueryExecutionId = {
  readonly QueryExecutionId?: QueryExecutionId;
  readonly ErrorCode?: ErrorCode;
  readonly ErrorMessage?: typeof Schema_String.Type;
};

export const CancelCapacityReservationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: CapacityReservationName,
    }),
);

export type CancelCapacityReservationInput = {
  readonly Name: CapacityReservationName;
};

export const DeleteCapacityReservationInput = CancelCapacityReservationInput;

export type DeleteCapacityReservationInput = {
  readonly Name: CapacityReservationName;
};

export const GetCapacityAssignmentConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CapacityReservationName: CapacityReservationName,
    }),
  );

export type GetCapacityAssignmentConfigurationInput = {
  readonly CapacityReservationName: CapacityReservationName;
};

export const GetCapacityReservationInput = CancelCapacityReservationInput;

export type GetCapacityReservationInput = {
  readonly Name: CapacityReservationName;
};

export const UpdateCapacityReservationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TargetDpus: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
      ),
      Name: CapacityReservationName,
    }),
);

export type UpdateCapacityReservationInput = {
  readonly TargetDpus: typeof Schema_Number.Type;
  readonly Name: CapacityReservationName;
};

export const DeleteDataCatalogInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: CatalogNameString,
    DeleteCatalogOnly: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type DeleteDataCatalogInput = {
  readonly Name: CatalogNameString;
  readonly DeleteCatalogOnly?: typeof Schema_Boolean.Type;
};

export const GetDataCatalogInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: CatalogNameString,
    WorkGroup: Schema_optionalKey(WorkGroupName),
  }),
);

export type GetDataCatalogInput = {
  readonly Name: CatalogNameString;
  readonly WorkGroup?: WorkGroupName;
};

export const CalculationStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DpuExecutionInMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Progress: Schema_optionalKey(DescriptionString),
  }).annotate({ identifier: "CalculationStatistics" }),
);

export type CalculationStatistics = {
  readonly DpuExecutionInMillis?: typeof Schema_Number.Type;
  readonly Progress?: DescriptionString;
};

export const GetDatabaseInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogName: CatalogNameString,
    DatabaseName: NameString,
    WorkGroup: Schema_optionalKey(WorkGroupName),
  }),
);

export type GetDatabaseInput = {
  readonly CatalogName: CatalogNameString;
  readonly DatabaseName: NameString;
  readonly WorkGroup?: WorkGroupName;
};

export const GetTableMetadataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogName: CatalogNameString,
    DatabaseName: NameString,
    TableName: NameString,
    WorkGroup: Schema_optionalKey(WorkGroupName),
  }),
);

export type GetTableMetadataInput = {
  readonly CatalogName: CatalogNameString;
  readonly DatabaseName: NameString;
  readonly TableName: NameString;
  readonly WorkGroup?: WorkGroupName;
};

export const ApplicationDPUSizes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApplicationRuntimeId: Schema_optionalKey(NameString),
    SupportedDPUSizes: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    ),
  }).annotate({ identifier: "ApplicationDPUSizes" }),
);

export type ApplicationDPUSizes = {
  readonly ApplicationRuntimeId?: NameString;
  readonly SupportedDPUSizes?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const EngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SelectedEngineVersion: Schema_optionalKey(NameString),
    EffectiveEngineVersion: Schema_optionalKey(NameString),
  }).annotate({ identifier: "EngineVersion" }),
);

export type EngineVersion = {
  readonly SelectedEngineVersion?: NameString;
  readonly EffectiveEngineVersion?: NameString;
};

export const QueryExecutionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Database: Schema_optionalKey(DatabaseString),
    Catalog: Schema_optionalKey(CatalogNameString),
  }).annotate({ identifier: "QueryExecutionContext" }),
);

export type QueryExecutionContext = {
  readonly Database?: DatabaseString;
  readonly Catalog?: CatalogNameString;
};

export const CreatePreparedStatementInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StatementName: StatementName,
      WorkGroup: WorkGroupName,
      QueryStatement: QueryString,
      Description: Schema_optionalKey(DescriptionString),
    }),
);

export type CreatePreparedStatementInput = {
  readonly StatementName: StatementName;
  readonly WorkGroup: WorkGroupName;
  readonly QueryStatement: QueryString;
  readonly Description?: DescriptionString;
};

export const UpdatePreparedStatementInput = CreatePreparedStatementInput;

export type UpdatePreparedStatementInput = {
  readonly StatementName: StatementName;
  readonly WorkGroup: WorkGroupName;
  readonly QueryStatement: QueryString;
  readonly Description?: DescriptionString;
};

export const NamedQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Description: Schema_optionalKey(DescriptionString),
    Database: DatabaseString,
    QueryString: QueryString,
    NamedQueryId: Schema_optionalKey(NamedQueryId),
    WorkGroup: Schema_optionalKey(WorkGroupName),
  }).annotate({ identifier: "NamedQuery" }),
);

export type NamedQuery = {
  readonly Name: NameString;
  readonly Description?: DescriptionString;
  readonly Database: DatabaseString;
  readonly QueryString: QueryString;
  readonly NamedQueryId?: NamedQueryId;
  readonly WorkGroup?: WorkGroupName;
};

export const PreparedStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatementName: Schema_optionalKey(StatementName),
    QueryStatement: Schema_optionalKey(QueryString),
    WorkGroupName: Schema_optionalKey(WorkGroupName),
    Description: Schema_optionalKey(DescriptionString),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PreparedStatement" }),
);

export type PreparedStatement = {
  readonly StatementName?: StatementName;
  readonly QueryStatement?: QueryString;
  readonly WorkGroupName?: WorkGroupName;
  readonly Description?: DescriptionString;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const CreateNamedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Description: Schema_optionalKey(DescriptionString),
    Database: DatabaseString,
    QueryString: QueryString,
    ClientRequestToken: Schema_optionalKey(IdempotencyToken),
    WorkGroup: Schema_optionalKey(WorkGroupName),
  }),
);

export type CreateNamedQueryInput = {
  readonly Name: NameString;
  readonly Description?: DescriptionString;
  readonly Database: DatabaseString;
  readonly QueryString: QueryString;
  readonly ClientRequestToken?: IdempotencyToken;
  readonly WorkGroup?: WorkGroupName;
};

export const FilterDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(NotebookName),
  }).annotate({ identifier: "FilterDefinition" }),
);

export type FilterDefinition = {
  readonly Name?: NotebookName;
};

export const CreateNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkGroup: WorkGroupName,
    Name: NotebookName,
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
  }),
);

export type CreateNotebookInput = {
  readonly WorkGroup: WorkGroupName;
  readonly Name: NotebookName;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const CreateNotebookOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotebookId: Schema_optionalKey(NotebookId),
  }),
);

export type CreateNotebookOutput = {
  readonly NotebookId?: NotebookId;
};

export const DeleteNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotebookId: NotebookId,
  }),
);

export type DeleteNotebookInput = {
  readonly NotebookId: NotebookId;
};

export const ExportNotebookInput = DeleteNotebookInput;

export type ExportNotebookInput = {
  readonly NotebookId: NotebookId;
};

export const GetNotebookMetadataInput = DeleteNotebookInput;

export type GetNotebookMetadataInput = {
  readonly NotebookId: NotebookId;
};

export const ImportNotebookOutput = CreateNotebookOutput;

export type ImportNotebookOutput = {
  readonly NotebookId?: NotebookId;
};

export const UpdateNotebookMetadataInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookId: NotebookId,
      ClientRequestToken: Schema_optionalKey(ClientRequestToken),
      Name: NotebookName,
    }),
);

export type UpdateNotebookMetadataInput = {
  readonly NotebookId: NotebookId;
  readonly ClientRequestToken?: ClientRequestToken;
  readonly Name: NotebookName;
};

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    Reason: Schema_optionalKey(ThrottleReason),
  }),
);

export type TooManyRequestsException = {
  readonly Message?: typeof Schema_String.Type;
  readonly Reason?: ThrottleReason;
};

export const CreatePresignedNotebookUrlRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SessionId: SessionId,
    }),
  );

export type CreatePresignedNotebookUrlRequest = {
  readonly SessionId: SessionId;
};

export const GetSessionRequest = CreatePresignedNotebookUrlRequest;

export type GetSessionRequest = {
  readonly SessionId: SessionId;
};

export const GetSessionEndpointRequest = CreatePresignedNotebookUrlRequest;

export type GetSessionEndpointRequest = {
  readonly SessionId: SessionId;
};

export const GetSessionStatusRequest = CreatePresignedNotebookUrlRequest;

export type GetSessionStatusRequest = {
  readonly SessionId: SessionId;
};

export const TerminateSessionRequest = CreatePresignedNotebookUrlRequest;

export type TerminateSessionRequest = {
  readonly SessionId: SessionId;
};

export const NotebookSessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: Schema_optionalKey(SessionId),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "NotebookSessionSummary" }),
);

export type NotebookSessionSummary = {
  readonly SessionId?: SessionId;
  readonly CreationTime?: typeof Schema_Number.Type;
};

export const CreatePresignedNotebookUrlResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotebookUrl: Schema_String,
      AuthToken: AuthToken,
      AuthTokenExpirationTime: Schema_Number.annotate({
        format: "int64",
      }).check(Schema_isInt()),
    }),
  );

export type CreatePresignedNotebookUrlResponse = {
  readonly NotebookUrl: typeof Schema_String.Type;
  readonly AuthToken: AuthToken;
  readonly AuthTokenExpirationTime: typeof Schema_Number.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    ResourceName: Schema_optionalKey(AmazonResourceName),
  }),
);

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceName?: AmazonResourceName;
};

export const GetResourceDashboardRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceARN: AmazonResourceName,
    }),
);

export type GetResourceDashboardRequest = {
  readonly ResourceARN: AmazonResourceName;
};

export const GetCalculationExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CalculationExecutionId: CalculationExecutionId,
    }),
);

export type GetCalculationExecutionRequest = {
  readonly CalculationExecutionId: CalculationExecutionId;
};

export const GetCalculationExecutionCodeRequest =
  GetCalculationExecutionRequest;

export type GetCalculationExecutionCodeRequest = {
  readonly CalculationExecutionId: CalculationExecutionId;
};

export const GetCalculationExecutionStatusRequest =
  GetCalculationExecutionRequest;

export type GetCalculationExecutionStatusRequest = {
  readonly CalculationExecutionId: CalculationExecutionId;
};

export const StopCalculationExecutionRequest = GetCalculationExecutionRequest;

export type StopCalculationExecutionRequest = {
  readonly CalculationExecutionId: CalculationExecutionId;
};

export const GetCalculationExecutionCodeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CodeBlock: Schema_optionalKey(CodeBlock),
    }),
  );

export type GetCalculationExecutionCodeResponse = {
  readonly CodeBlock?: CodeBlock;
};

export const CalculationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeBlock: Schema_optionalKey(CodeBlock),
  }).annotate({ identifier: "CalculationConfiguration" }),
);

export type CalculationConfiguration = {
  readonly CodeBlock?: CodeBlock;
};

export const ListApplicationDPUSizesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(Token),
    }),
);

export type ListApplicationDPUSizesInput = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: Token;
};

export const ListCapacityReservationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Token),
      MaxResults: Schema_optionalKey(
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

export type ListCapacityReservationsInput = {
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListDataCatalogsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Token),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    WorkGroup: Schema_optionalKey(WorkGroupName),
  }),
);

export type ListDataCatalogsInput = {
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: WorkGroupName;
};

export const ListDatabasesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogName: CatalogNameString,
    NextToken: Schema_optionalKey(Token),
    MaxResults: Schema_optionalKey(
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
    WorkGroup: Schema_optionalKey(WorkGroupName),
  }),
);

export type ListDatabasesInput = {
  readonly CatalogName: CatalogNameString;
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: WorkGroupName;
};

export const ListEngineVersionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Token),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  }),
);

export type ListEngineVersionsInput = {
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListNamedQueriesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Token),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
    WorkGroup: Schema_optionalKey(WorkGroupName),
  }),
);

export type ListNamedQueriesInput = {
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: WorkGroupName;
};

export const ListNamedQueriesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamedQueryIds: Schema_optionalKey(
      Schema_Array(NamedQueryId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
    NextToken: Schema_optionalKey(Token),
  }),
);

export type ListNamedQueriesOutput = {
  readonly NamedQueryIds?: ReadonlyArray<NamedQueryId>;
  readonly NextToken?: Token;
};

export const ListNotebookSessionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookId: NotebookId,
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(Token),
    }),
);

export type ListNotebookSessionsRequest = {
  readonly NotebookId: NotebookId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: Token;
};

export const ListPreparedStatementsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WorkGroup: WorkGroupName,
      NextToken: Schema_optionalKey(Token),
      MaxResults: Schema_optionalKey(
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

export type ListPreparedStatementsInput = {
  readonly WorkGroup: WorkGroupName;
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListQueryExecutionsInput = ListNamedQueriesInput;

export type ListQueryExecutionsInput = {
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: WorkGroupName;
};

export const ListQueryExecutionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryExecutionIds: Schema_optionalKey(
      Schema_Array(QueryExecutionId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
    NextToken: Schema_optionalKey(Token),
  }),
);

export type ListQueryExecutionsOutput = {
  readonly QueryExecutionIds?: ReadonlyArray<QueryExecutionId>;
  readonly NextToken?: Token;
};

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    NextToken: Schema_optionalKey(Token),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(75).annotate({
          expected: "a value greater than or equal to 75",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceInput = {
  readonly ResourceARN: AmazonResourceName;
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListWorkGroupsInput = ListCapacityReservationsInput;

export type ListWorkGroupsInput = {
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetQueryResultsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryExecutionId: QueryExecutionId,
    NextToken: Schema_optionalKey(Token),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
    QueryResultType: Schema_optionalKey(QueryResultType),
  }),
);

export type GetQueryResultsInput = {
  readonly QueryExecutionId: QueryExecutionId;
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly QueryResultType?: QueryResultType;
};

export const ImportNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkGroup: WorkGroupName,
    Name: NotebookName,
    Payload: Schema_optionalKey(Payload),
    Type: NotebookType,
    NotebookS3LocationUri: Schema_optionalKey(S3Uri),
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
  }),
);

export type ImportNotebookInput = {
  readonly WorkGroup: WorkGroupName;
  readonly Name: NotebookName;
  readonly Payload?: Payload;
  readonly Type: NotebookType;
  readonly NotebookS3LocationUri?: S3Uri;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const UpdateNotebookInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotebookId: NotebookId,
    Payload: Payload,
    Type: NotebookType,
    SessionId: Schema_optionalKey(SessionId),
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
  }),
);

export type UpdateNotebookInput = {
  readonly NotebookId: NotebookId;
  readonly Payload: Payload;
  readonly Type: NotebookType;
  readonly SessionId?: SessionId;
  readonly ClientRequestToken?: ClientRequestToken;
};

export const NotebookMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotebookId: Schema_optionalKey(NotebookId),
    Name: Schema_optionalKey(NotebookName),
    WorkGroup: Schema_optionalKey(WorkGroupName),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Type: Schema_optionalKey(NotebookType),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "NotebookMetadata" }),
);

export type NotebookMetadata = {
  readonly NotebookId?: NotebookId;
  readonly Name?: NotebookName;
  readonly WorkGroup?: WorkGroupName;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly Type?: NotebookType;
  readonly LastModifiedTime?: typeof Schema_Number.Type;
};

export const StartCalculationExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CalculationExecutionId: Schema_optionalKey(CalculationExecutionId),
      State: Schema_optionalKey(CalculationExecutionState),
    }),
  );

export type StartCalculationExecutionResponse = {
  readonly CalculationExecutionId?: CalculationExecutionId;
  readonly State?: CalculationExecutionState;
};

export const StopCalculationExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      State: Schema_optionalKey(CalculationExecutionState),
    }),
  );

export type StopCalculationExecutionResponse = {
  readonly State?: CalculationExecutionState;
};

export const CalculationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubmissionDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: Schema_optionalKey(CalculationExecutionState),
    StateChangeReason: Schema_optionalKey(DescriptionString),
  }).annotate({ identifier: "CalculationStatus" }),
);

export type CalculationStatus = {
  readonly SubmissionDateTime?: typeof Schema_Number.Type;
  readonly CompletionDateTime?: typeof Schema_Number.Type;
  readonly State?: CalculationExecutionState;
  readonly StateChangeReason?: DescriptionString;
};

export const ListCalculationExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SessionId: SessionId,
      StateFilter: Schema_optionalKey(CalculationExecutionState),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(SessionManagerToken),
    }),
  );

export type ListCalculationExecutionsRequest = {
  readonly SessionId: SessionId;
  readonly StateFilter?: CalculationExecutionState;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: SessionManagerToken;
};

export const ListExecutorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: SessionId,
    ExecutorStateFilter: Schema_optionalKey(ExecutorState),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(SessionManagerToken),
  }),
);

export type ListExecutorsRequest = {
  readonly SessionId: SessionId;
  readonly ExecutorStateFilter?: ExecutorState;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: SessionManagerToken;
};

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkGroup: WorkGroupName,
    StateFilter: Schema_optionalKey(SessionState),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(SessionManagerToken),
  }),
);

export type ListSessionsRequest = {
  readonly WorkGroup: WorkGroupName;
  readonly StateFilter?: SessionState;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: SessionManagerToken;
};

export const StartSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: Schema_optionalKey(SessionId),
    State: Schema_optionalKey(SessionState),
  }),
);

export type StartSessionResponse = {
  readonly SessionId?: SessionId;
  readonly State?: SessionState;
};

export const TerminateSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(SessionState),
  }),
);

export type TerminateSessionResponse = {
  readonly State?: SessionState;
};

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IdleSinceDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: Schema_optionalKey(SessionState),
    StateChangeReason: Schema_optionalKey(DescriptionString),
  }).annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = {
  readonly StartDateTime?: typeof Schema_Number.Type;
  readonly LastModifiedDateTime?: typeof Schema_Number.Type;
  readonly EndDateTime?: typeof Schema_Number.Type;
  readonly IdleSinceDateTime?: typeof Schema_Number.Type;
  readonly State?: SessionState;
  readonly StateChangeReason?: DescriptionString;
};

export const ListTableMetadataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogName: CatalogNameString,
    DatabaseName: NameString,
    Expression: Schema_optionalKey(ExpressionString),
    NextToken: Schema_optionalKey(Token),
    MaxResults: Schema_optionalKey(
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
    WorkGroup: Schema_optionalKey(WorkGroupName),
  }),
);

export type ListTableMetadataInput = {
  readonly CatalogName: CatalogNameString;
  readonly DatabaseName: NameString;
  readonly Expression?: ExpressionString;
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup?: WorkGroupName;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceInput = {
  readonly ResourceARN: AmazonResourceName;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const UpdateNamedQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamedQueryId: NamedQueryId,
    Name: NameString,
    Description: Schema_optionalKey(NamedQueryDescriptionString),
    QueryString: QueryString,
  }),
);

export type UpdateNamedQueryInput = {
  readonly NamedQueryId: NamedQueryId;
  readonly Name: NameString;
  readonly Description?: NamedQueryDescriptionString;
  readonly QueryString: QueryString;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagKey),
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key?: TagKey;
  readonly Value?: TagValue;
};

export const ParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ParametersMapValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "ParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParametersMap = Readonly<
  Record<typeof Schema_String.Type, ParametersMapValue>
>;

export const DataCatalogSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogName: Schema_optionalKey(CatalogNameString),
    Type: Schema_optionalKey(DataCatalogType),
    Status: Schema_optionalKey(DataCatalogStatus),
    ConnectionType: Schema_optionalKey(ConnectionType),
    Error: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DataCatalogSummary" }),
);

export type DataCatalogSummary = {
  readonly CatalogName?: CatalogNameString;
  readonly Type?: DataCatalogType;
  readonly Status?: DataCatalogStatus;
  readonly ConnectionType?: ConnectionType;
  readonly Error?: typeof Schema_String.Type;
};

export const CalculationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StdOutS3Uri: Schema_optionalKey(S3Uri),
    StdErrorS3Uri: Schema_optionalKey(S3Uri),
    ResultS3Uri: Schema_optionalKey(S3Uri),
    ResultType: Schema_optionalKey(CalculationResultType),
  }).annotate({ identifier: "CalculationResult" }),
);

export type CalculationResult = {
  readonly StdOutS3Uri?: S3Uri;
  readonly StdErrorS3Uri?: S3Uri;
  readonly ResultS3Uri?: S3Uri;
  readonly ResultType?: CalculationResultType;
};

export const ExecutorsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutorId: ExecutorId,
    ExecutorType: Schema_optionalKey(ExecutorType),
    StartDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    TerminationDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ExecutorState: Schema_optionalKey(ExecutorState),
    ExecutorSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ExecutorsSummary" }),
);

export type ExecutorsSummary = {
  readonly ExecutorId: ExecutorId;
  readonly ExecutorType?: ExecutorType;
  readonly StartDateTime?: typeof Schema_Number.Type;
  readonly TerminationDateTime?: typeof Schema_Number.Type;
  readonly ExecutorState?: ExecutorState;
  readonly ExecutorSize?: typeof Schema_Number.Type;
};

export const ResultReuseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultReuseByAgeConfiguration: Schema_optionalKey(
      ResultReuseByAgeConfiguration,
    ),
  }).annotate({ identifier: "ResultReuseConfiguration" }),
);

export type ResultReuseConfiguration = {
  readonly ResultReuseByAgeConfiguration?: ResultReuseByAgeConfiguration;
};

export const QueryExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(QueryExecutionState),
    StateChangeReason: Schema_optionalKey(Schema_String),
    SubmissionDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionDateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AthenaError: Schema_optionalKey(AthenaError),
  }).annotate({ identifier: "QueryExecutionStatus" }),
);

export type QueryExecutionStatus = {
  readonly State?: QueryExecutionState;
  readonly StateChangeReason?: typeof Schema_String.Type;
  readonly SubmissionDateTime?: typeof Schema_Number.Type;
  readonly CompletionDateTime?: typeof Schema_Number.Type;
  readonly AthenaError?: AthenaError;
};

export const QueryExecutionStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineExecutionTimeInMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    DataScannedInBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    DataManifestLocation: Schema_optionalKey(Schema_String),
    TotalExecutionTimeInMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    QueryQueueTimeInMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ServicePreProcessingTimeInMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    QueryPlanningTimeInMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ServiceProcessingTimeInMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ResultReuseInformation: Schema_optionalKey(ResultReuseInformation),
    DpuCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "QueryExecutionStatistics" }),
);

export type QueryExecutionStatistics = {
  readonly EngineExecutionTimeInMillis?: typeof Schema_Number.Type;
  readonly DataScannedInBytes?: typeof Schema_Number.Type;
  readonly DataManifestLocation?: typeof Schema_String.Type;
  readonly TotalExecutionTimeInMillis?: typeof Schema_Number.Type;
  readonly QueryQueueTimeInMillis?: typeof Schema_Number.Type;
  readonly ServicePreProcessingTimeInMillis?: typeof Schema_Number.Type;
  readonly QueryPlanningTimeInMillis?: typeof Schema_Number.Type;
  readonly ServiceProcessingTimeInMillis?: typeof Schema_Number.Type;
  readonly ResultReuseInformation?: ResultReuseInformation;
  readonly DpuCount?: typeof Schema_Number.Type;
};

export const QueryResultsS3AccessGrantsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnableS3AccessGrants: Schema_Boolean,
      CreateUserLevelPrefix: Schema_optionalKey(Schema_Boolean),
      AuthenticationType: AuthenticationType,
    }).annotate({ identifier: "QueryResultsS3AccessGrantsConfiguration" }),
  );

export type QueryResultsS3AccessGrantsConfiguration = {
  readonly EnableS3AccessGrants: typeof Schema_Boolean.Type;
  readonly CreateUserLevelPrefix?: typeof Schema_Boolean.Type;
  readonly AuthenticationType: AuthenticationType;
};

export const CustomerContentEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KmsKey: KmsKey,
    }).annotate({ identifier: "CustomerContentEncryptionConfiguration" }),
  );

export type CustomerContentEncryptionConfiguration = {
  readonly KmsKey: KmsKey;
};

export const ManagedLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean,
      KmsKey: Schema_optionalKey(KmsKey),
    }).annotate({ identifier: "ManagedLoggingConfiguration" }),
);

export type ManagedLoggingConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly KmsKey?: KmsKey;
};

export const ManagedQueryResultsEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KmsKey: KmsKey,
    }).annotate({ identifier: "ManagedQueryResultsEncryptionConfiguration" }),
  );

export type ManagedQueryResultsEncryptionConfiguration = {
  readonly KmsKey: KmsKey;
};

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnableIdentityCenter: Schema_optionalKey(Schema_Boolean),
      IdentityCenterInstanceArn: Schema_optionalKey(IdentityCenterInstanceArn),
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration = {
  readonly EnableIdentityCenter?: typeof Schema_Boolean.Type;
  readonly IdentityCenterInstanceArn?: IdentityCenterInstanceArn;
};

export const CapacityAllocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: CapacityAllocationStatus,
    StatusMessage: Schema_optionalKey(Schema_String),
    RequestTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RequestCompletionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "CapacityAllocation" }),
);

export type CapacityAllocation = {
  readonly Status: CapacityAllocationStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
  readonly RequestTime: typeof Schema_Number.Type;
  readonly RequestCompletionTime?: typeof Schema_Number.Type;
};

export const Row = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_optionalKey(Schema_Array(Datum)),
  }).annotate({ identifier: "Row" }),
);

export type Row = {
  readonly Data?: ReadonlyArray<Datum>;
};

export const QueryStage: Schema_Codec<QueryStage> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StageId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      State: Schema_optionalKey(Schema_String),
      OutputBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      OutputRows: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      InputBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      InputRows: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      ExecutionTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      QueryStagePlan: Schema_optionalKey(QueryStagePlanNode),
      SubStages: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<QueryStage> => QueryStage),
        ),
      ),
    }).annotate({ identifier: "QueryStage" }),
  );

export type QueryStage = {
  readonly StageId?: typeof Schema_Number.Type;
  readonly State?: typeof Schema_String.Type;
  readonly OutputBytes?: typeof Schema_Number.Type;
  readonly OutputRows?: typeof Schema_Number.Type;
  readonly InputBytes?: typeof Schema_Number.Type;
  readonly InputRows?: typeof Schema_Number.Type;
  readonly ExecutionTime?: typeof Schema_Number.Type;
  readonly QueryStagePlan?: QueryStagePlanNode;
  readonly SubStages?: ReadonlyArray<QueryStage>;
};

export const CloudWatchLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean,
      LogGroup: Schema_optionalKey(LogGroupName),
      LogStreamNamePrefix: Schema_optionalKey(LogStreamNamePrefix),
      LogTypes: Schema_optionalKey(LogTypesMap),
    }).annotate({ identifier: "CloudWatchLoggingConfiguration" }),
);

export type CloudWatchLoggingConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly LogGroup?: LogGroupName;
  readonly LogStreamNamePrefix?: LogStreamNamePrefix;
  readonly LogTypes?: LogTypesMap;
};

export const S3LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
    KmsKey: Schema_optionalKey(KmsKey),
    LogLocation: Schema_optionalKey(S3OutputLocation),
  }).annotate({ identifier: "S3LoggingConfiguration" }),
);

export type S3LoggingConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly KmsKey?: KmsKey;
  readonly LogLocation?: S3OutputLocation;
};

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EncryptionOption: EncryptionOption,
    KmsKey: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = {
  readonly EncryptionOption: EncryptionOption;
  readonly KmsKey?: typeof Schema_String.Type;
};

export const Column = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Type: Schema_optionalKey(TypeString),
    Comment: Schema_optionalKey(CommentString),
  }).annotate({ identifier: "Column" }),
);

export type Column = {
  readonly Name: NameString;
  readonly Type?: TypeString;
  readonly Comment?: CommentString;
};

export const AclConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3AclOption: S3AclOption,
  }).annotate({ identifier: "AclConfiguration" }),
);

export type AclConfiguration = {
  readonly S3AclOption: S3AclOption;
};

export const ColumnInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CatalogName: Schema_optionalKey(Schema_String),
    SchemaName: Schema_optionalKey(Schema_String),
    TableName: Schema_optionalKey(Schema_String),
    Name: Schema_String,
    Label: Schema_optionalKey(Schema_String),
    Type: Schema_String,
    Precision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Scale: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Nullable: Schema_optionalKey(ColumnNullable),
    CaseSensitive: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ColumnInfo" }),
);

export type ColumnInfo = {
  readonly CatalogName?: typeof Schema_String.Type;
  readonly SchemaName?: typeof Schema_String.Type;
  readonly TableName?: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Label?: typeof Schema_String.Type;
  readonly Type: typeof Schema_String.Type;
  readonly Precision?: typeof Schema_Number.Type;
  readonly Scale?: typeof Schema_Number.Type;
  readonly Nullable?: ColumnNullable;
  readonly CaseSensitive?: typeof Schema_Boolean.Type;
};

export const ListPreparedStatementsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PreparedStatements: Schema_optionalKey(
        Schema_Array(PreparedStatementSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
      NextToken: Schema_optionalKey(Token),
    }),
);

export type ListPreparedStatementsOutput = {
  readonly PreparedStatements?: ReadonlyArray<PreparedStatementSummary>;
  readonly NextToken?: Token;
};

export const PutCapacityAssignmentConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CapacityReservationName: CapacityReservationName,
      CapacityAssignments: Schema_Array(CapacityAssignment),
    }),
  );

export type PutCapacityAssignmentConfigurationInput = {
  readonly CapacityReservationName: CapacityReservationName;
  readonly CapacityAssignments: ReadonlyArray<CapacityAssignment>;
};

export const CapacityAssignmentConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CapacityReservationName: Schema_optionalKey(CapacityReservationName),
      CapacityAssignments: Schema_optionalKey(Schema_Array(CapacityAssignment)),
    }).annotate({ identifier: "CapacityAssignmentConfiguration" }),
);

export type CapacityAssignmentConfiguration = {
  readonly CapacityReservationName?: CapacityReservationName;
  readonly CapacityAssignments?: ReadonlyArray<CapacityAssignment>;
};

export const ListApplicationDPUSizesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApplicationDPUSizes: Schema_optionalKey(
        Schema_Array(ApplicationDPUSizes),
      ),
      NextToken: Schema_optionalKey(Token),
    }),
);

export type ListApplicationDPUSizesOutput = {
  readonly ApplicationDPUSizes?: ReadonlyArray<ApplicationDPUSizes>;
  readonly NextToken?: Token;
};

export const ListEngineVersionsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineVersions: Schema_optionalKey(
      Schema_Array(EngineVersion).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    NextToken: Schema_optionalKey(Token),
  }),
);

export type ListEngineVersionsOutput = {
  readonly EngineVersions?: ReadonlyArray<EngineVersion>;
  readonly NextToken?: Token;
};

export const WorkGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(WorkGroupName),
    State: Schema_optionalKey(WorkGroupState),
    Description: Schema_optionalKey(WorkGroupDescriptionString),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EngineVersion: Schema_optionalKey(EngineVersion),
    IdentityCenterApplicationArn: Schema_optionalKey(
      IdentityCenterApplicationArn,
    ),
  }).annotate({ identifier: "WorkGroupSummary" }),
);

export type WorkGroupSummary = {
  readonly Name?: WorkGroupName;
  readonly State?: WorkGroupState;
  readonly Description?: WorkGroupDescriptionString;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly EngineVersion?: EngineVersion;
  readonly IdentityCenterApplicationArn?: IdentityCenterApplicationArn;
};

export const BatchGetNamedQueryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamedQueries: Schema_optionalKey(Schema_Array(NamedQuery)),
    UnprocessedNamedQueryIds: Schema_optionalKey(
      Schema_Array(UnprocessedNamedQueryId),
    ),
  }),
);

export type BatchGetNamedQueryOutput = {
  readonly NamedQueries?: ReadonlyArray<NamedQuery>;
  readonly UnprocessedNamedQueryIds?: ReadonlyArray<UnprocessedNamedQueryId>;
};

export const GetNamedQueryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamedQuery: Schema_optionalKey(NamedQuery),
  }),
);

export type GetNamedQueryOutput = {
  readonly NamedQuery?: NamedQuery;
};

export const BatchGetPreparedStatementOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PreparedStatements: Schema_optionalKey(Schema_Array(PreparedStatement)),
      UnprocessedPreparedStatementNames: Schema_optionalKey(
        Schema_Array(UnprocessedPreparedStatementName),
      ),
    }),
);

export type BatchGetPreparedStatementOutput = {
  readonly PreparedStatements?: ReadonlyArray<PreparedStatement>;
  readonly UnprocessedPreparedStatementNames?: ReadonlyArray<UnprocessedPreparedStatementName>;
};

export const GetPreparedStatementOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PreparedStatement: Schema_optionalKey(PreparedStatement),
  }),
);

export type GetPreparedStatementOutput = {
  readonly PreparedStatement?: PreparedStatement;
};

export const ListNotebookMetadataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filters: Schema_optionalKey(FilterDefinition),
    NextToken: Schema_optionalKey(Token),
    MaxResults: Schema_optionalKey(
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
    WorkGroup: WorkGroupName,
  }),
);

export type ListNotebookMetadataInput = {
  readonly Filters?: FilterDefinition;
  readonly NextToken?: Token;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly WorkGroup: WorkGroupName;
};

export const ListNotebookSessionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotebookSessionsList: Schema_Array(NotebookSessionSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      NextToken: Schema_optionalKey(Token),
    }),
);

export type ListNotebookSessionsResponse = {
  readonly NotebookSessionsList: ReadonlyArray<NotebookSessionSummary>;
  readonly NextToken?: Token;
};

export const StartCalculationExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SessionId: SessionId,
      Description: Schema_optionalKey(DescriptionString),
      CalculationConfiguration: Schema_optionalKey(CalculationConfiguration),
      CodeBlock: Schema_optionalKey(CodeBlock),
      ClientRequestToken: Schema_optionalKey(IdempotencyToken),
    }),
  );

export type StartCalculationExecutionRequest = {
  readonly SessionId: SessionId;
  readonly Description?: DescriptionString;
  readonly CalculationConfiguration?: CalculationConfiguration;
  readonly CodeBlock?: CodeBlock;
  readonly ClientRequestToken?: IdempotencyToken;
};

export const ExportNotebookOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotebookMetadata: Schema_optionalKey(NotebookMetadata),
    Payload: Schema_optionalKey(Payload),
  }),
);

export type ExportNotebookOutput = {
  readonly NotebookMetadata?: NotebookMetadata;
  readonly Payload?: Payload;
};

export const GetNotebookMetadataOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotebookMetadata: Schema_optionalKey(NotebookMetadata),
  }),
);

export type GetNotebookMetadataOutput = {
  readonly NotebookMetadata?: NotebookMetadata;
};

export const ListNotebookMetadataOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Token),
    NotebookMetadataList: Schema_optionalKey(Schema_Array(NotebookMetadata)),
  }),
);

export type ListNotebookMetadataOutput = {
  readonly NextToken?: Token;
  readonly NotebookMetadataList?: ReadonlyArray<NotebookMetadata>;
};

export const GetCalculationExecutionStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(CalculationStatus),
      Statistics: Schema_optionalKey(CalculationStatistics),
    }),
  );

export type GetCalculationExecutionStatusResponse = {
  readonly Status?: CalculationStatus;
  readonly Statistics?: CalculationStatistics;
};

export const CalculationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CalculationExecutionId: Schema_optionalKey(CalculationExecutionId),
    Description: Schema_optionalKey(DescriptionString),
    Status: Schema_optionalKey(CalculationStatus),
  }).annotate({ identifier: "CalculationSummary" }),
);

export type CalculationSummary = {
  readonly CalculationExecutionId?: CalculationExecutionId;
  readonly Description?: DescriptionString;
  readonly Status?: CalculationStatus;
};

export const GetSessionStatusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: Schema_optionalKey(SessionId),
    Status: Schema_optionalKey(SessionStatus),
  }),
);

export type GetSessionStatusResponse = {
  readonly SessionId?: SessionId;
  readonly Status?: SessionStatus;
};

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: Schema_optionalKey(SessionId),
    Description: Schema_optionalKey(DescriptionString),
    EngineVersion: Schema_optionalKey(EngineVersion),
    NotebookVersion: Schema_optionalKey(NameString),
    Status: Schema_optionalKey(SessionStatus),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = {
  readonly SessionId?: SessionId;
  readonly Description?: DescriptionString;
  readonly EngineVersion?: EngineVersion;
  readonly NotebookVersion?: NameString;
  readonly Status?: SessionStatus;
};

export const CreateCapacityReservationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TargetDpus: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(4).annotate({
          expected: "a value greater than or equal to 4",
        }),
      ),
      Name: CapacityReservationName,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateCapacityReservationInput = {
  readonly TargetDpus: typeof Schema_Number.Type;
  readonly Name: CapacityReservationName;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    NextToken: Schema_optionalKey(Token),
  }),
);

export type ListTagsForResourceOutput = {
  readonly Tags?: ReadonlyArray<Tag>;
  readonly NextToken?: Token;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceInput = {
  readonly ResourceARN: AmazonResourceName;
  readonly Tags: ReadonlyArray<Tag>;
};

export const CreateDataCatalogInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: CatalogNameString,
    Type: DataCatalogType,
    Description: Schema_optionalKey(DescriptionString),
    Parameters: Schema_optionalKey(ParametersMap),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateDataCatalogInput = {
  readonly Name: CatalogNameString;
  readonly Type: DataCatalogType;
  readonly Description?: DescriptionString;
  readonly Parameters?: ParametersMap;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const UpdateDataCatalogInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: CatalogNameString,
    Type: DataCatalogType,
    Description: Schema_optionalKey(DescriptionString),
    Parameters: Schema_optionalKey(ParametersMap),
  }),
);

export type UpdateDataCatalogInput = {
  readonly Name: CatalogNameString;
  readonly Type: DataCatalogType;
  readonly Description?: DescriptionString;
  readonly Parameters?: ParametersMap;
};

export const DataCatalog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: CatalogNameString,
    Description: Schema_optionalKey(DescriptionString),
    Type: DataCatalogType,
    Parameters: Schema_optionalKey(ParametersMap),
    Status: Schema_optionalKey(DataCatalogStatus),
    ConnectionType: Schema_optionalKey(ConnectionType),
    Error: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "DataCatalog" }),
);

export type DataCatalog = {
  readonly Name: CatalogNameString;
  readonly Description?: DescriptionString;
  readonly Type: DataCatalogType;
  readonly Parameters?: ParametersMap;
  readonly Status?: DataCatalogStatus;
  readonly ConnectionType?: ConnectionType;
  readonly Error?: typeof Schema_String.Type;
};

export const Database = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    Description: Schema_optionalKey(DescriptionString),
    Parameters: Schema_optionalKey(ParametersMap),
  }).annotate({ identifier: "Database" }),
);

export type Database = {
  readonly Name: NameString;
  readonly Description?: DescriptionString;
  readonly Parameters?: ParametersMap;
};

export const Classification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(NameString),
    Properties: Schema_optionalKey(ParametersMap),
  }).annotate({ identifier: "Classification" }),
);

export type Classification = {
  readonly Name?: NameString;
  readonly Properties?: ParametersMap;
};

export const ListDataCatalogsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataCatalogsSummary: Schema_optionalKey(Schema_Array(DataCatalogSummary)),
    NextToken: Schema_optionalKey(Token),
  }),
);

export type ListDataCatalogsOutput = {
  readonly DataCatalogsSummary?: ReadonlyArray<DataCatalogSummary>;
  readonly NextToken?: Token;
};

export const GetCalculationExecutionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CalculationExecutionId: Schema_optionalKey(CalculationExecutionId),
      SessionId: Schema_optionalKey(SessionId),
      Description: Schema_optionalKey(DescriptionString),
      WorkingDirectory: Schema_optionalKey(S3Uri),
      Status: Schema_optionalKey(CalculationStatus),
      Statistics: Schema_optionalKey(CalculationStatistics),
      Result: Schema_optionalKey(CalculationResult),
    }),
);

export type GetCalculationExecutionResponse = {
  readonly CalculationExecutionId?: CalculationExecutionId;
  readonly SessionId?: SessionId;
  readonly Description?: DescriptionString;
  readonly WorkingDirectory?: S3Uri;
  readonly Status?: CalculationStatus;
  readonly Statistics?: CalculationStatistics;
  readonly Result?: CalculationResult;
};

export const ListExecutorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: SessionId,
    NextToken: Schema_optionalKey(SessionManagerToken),
    ExecutorsSummary: Schema_optionalKey(Schema_Array(ExecutorsSummary)),
  }),
);

export type ListExecutorsResponse = {
  readonly SessionId: SessionId;
  readonly NextToken?: SessionManagerToken;
  readonly ExecutorsSummary?: ReadonlyArray<ExecutorsSummary>;
};

export const ManagedQueryResultsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_Boolean.annotate({ default: false }),
      EncryptionConfiguration: Schema_optionalKey(
        ManagedQueryResultsEncryptionConfiguration,
      ),
    }).annotate({ identifier: "ManagedQueryResultsConfiguration" }),
  );

export type ManagedQueryResultsConfiguration = {
  readonly Enabled: typeof Schema_Boolean.Type;
  readonly EncryptionConfiguration?: ManagedQueryResultsEncryptionConfiguration;
};

export const ManagedQueryResultsConfigurationUpdates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Enabled: Schema_optionalKey(Schema_Boolean),
      EncryptionConfiguration: Schema_optionalKey(
        ManagedQueryResultsEncryptionConfiguration,
      ),
      RemoveEncryptionConfiguration: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "ManagedQueryResultsConfigurationUpdates" }),
  );

export type ManagedQueryResultsConfigurationUpdates = {
  readonly Enabled?: typeof Schema_Boolean.Type;
  readonly EncryptionConfiguration?: ManagedQueryResultsEncryptionConfiguration;
  readonly RemoveEncryptionConfiguration?: typeof Schema_Boolean.Type;
};

export const CapacityReservation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: CapacityReservationName,
    Status: CapacityReservationStatus,
    TargetDpus: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(4).annotate({
        expected: "a value greater than or equal to 4",
      }),
    ),
    AllocatedDpus: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    LastAllocation: Schema_optionalKey(CapacityAllocation),
    LastSuccessfulAllocationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CapacityReservation" }),
);

export type CapacityReservation = {
  readonly Name: CapacityReservationName;
  readonly Status: CapacityReservationStatus;
  readonly TargetDpus: typeof Schema_Number.Type;
  readonly AllocatedDpus: typeof Schema_Number.Type;
  readonly LastAllocation?: CapacityAllocation;
  readonly LastSuccessfulAllocationTime?: typeof Schema_Number.Type;
  readonly CreationTime: typeof Schema_Number.Type;
};

export const QueryRuntimeStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timeline: Schema_optionalKey(QueryRuntimeStatisticsTimeline),
    Rows: Schema_optionalKey(QueryRuntimeStatisticsRows),
    OutputStage: Schema_optionalKey(QueryStage),
  }).annotate({ identifier: "QueryRuntimeStatistics" }),
);

export type QueryRuntimeStatistics = {
  readonly Timeline?: QueryRuntimeStatisticsTimeline;
  readonly Rows?: QueryRuntimeStatisticsRows;
  readonly OutputStage?: QueryStage;
};

export const MonitoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CloudWatchLoggingConfiguration: Schema_optionalKey(
      CloudWatchLoggingConfiguration,
    ),
    ManagedLoggingConfiguration: Schema_optionalKey(
      ManagedLoggingConfiguration,
    ),
    S3LoggingConfiguration: Schema_optionalKey(S3LoggingConfiguration),
  }).annotate({ identifier: "MonitoringConfiguration" }),
);

export type MonitoringConfiguration = {
  readonly CloudWatchLoggingConfiguration?: CloudWatchLoggingConfiguration;
  readonly ManagedLoggingConfiguration?: ManagedLoggingConfiguration;
  readonly S3LoggingConfiguration?: S3LoggingConfiguration;
};

export const SessionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionRole: Schema_optionalKey(RoleArn),
    WorkingDirectory: Schema_optionalKey(Schema_String),
    IdleTimeoutSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    SessionIdleTimeoutInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
  }).annotate({ identifier: "SessionConfiguration" }),
);

export type SessionConfiguration = {
  readonly ExecutionRole?: RoleArn;
  readonly WorkingDirectory?: typeof Schema_String.Type;
  readonly IdleTimeoutSeconds?: typeof Schema_Number.Type;
  readonly SessionIdleTimeoutInMinutes?: typeof Schema_Number.Type;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
};

export const TableMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: NameString,
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastAccessTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TableType: Schema_optionalKey(TableTypeString),
    Columns: Schema_optionalKey(Schema_Array(Column)),
    PartitionKeys: Schema_optionalKey(Schema_Array(Column)),
    Parameters: Schema_optionalKey(ParametersMap),
  }).annotate({ identifier: "TableMetadata" }),
);

export type TableMetadata = {
  readonly Name: NameString;
  readonly CreateTime?: typeof Schema_Number.Type;
  readonly LastAccessTime?: typeof Schema_Number.Type;
  readonly TableType?: TableTypeString;
  readonly Columns?: ReadonlyArray<Column>;
  readonly PartitionKeys?: ReadonlyArray<Column>;
  readonly Parameters?: ParametersMap;
};

export const ResultConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputLocation: Schema_optionalKey(Schema_String),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    ExpectedBucketOwner: Schema_optionalKey(AwsAccountId),
    AclConfiguration: Schema_optionalKey(AclConfiguration),
  }).annotate({ identifier: "ResultConfiguration" }),
);

export type ResultConfiguration = {
  readonly OutputLocation?: typeof Schema_String.Type;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
  readonly ExpectedBucketOwner?: AwsAccountId;
  readonly AclConfiguration?: AclConfiguration;
};

export const ResultConfigurationUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputLocation: Schema_optionalKey(Schema_String),
    RemoveOutputLocation: Schema_optionalKey(Schema_Boolean),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    RemoveEncryptionConfiguration: Schema_optionalKey(Schema_Boolean),
    ExpectedBucketOwner: Schema_optionalKey(AwsAccountId),
    RemoveExpectedBucketOwner: Schema_optionalKey(Schema_Boolean),
    AclConfiguration: Schema_optionalKey(AclConfiguration),
    RemoveAclConfiguration: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "ResultConfigurationUpdates" }),
);

export type ResultConfigurationUpdates = {
  readonly OutputLocation?: typeof Schema_String.Type;
  readonly RemoveOutputLocation?: typeof Schema_Boolean.Type;
  readonly EncryptionConfiguration?: EncryptionConfiguration;
  readonly RemoveEncryptionConfiguration?: typeof Schema_Boolean.Type;
  readonly ExpectedBucketOwner?: AwsAccountId;
  readonly RemoveExpectedBucketOwner?: typeof Schema_Boolean.Type;
  readonly AclConfiguration?: AclConfiguration;
  readonly RemoveAclConfiguration?: typeof Schema_Boolean.Type;
};

export const ResultSetMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ColumnInfo: Schema_optionalKey(Schema_Array(ColumnInfo)),
  }).annotate({ identifier: "ResultSetMetadata" }),
);

export type ResultSetMetadata = {
  readonly ColumnInfo?: ReadonlyArray<ColumnInfo>;
};

export const GetCapacityAssignmentConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CapacityAssignmentConfiguration: CapacityAssignmentConfiguration,
    }),
  );

export type GetCapacityAssignmentConfigurationOutput = {
  readonly CapacityAssignmentConfiguration: CapacityAssignmentConfiguration;
};

export const ListWorkGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkGroups: Schema_optionalKey(
      Schema_Array(WorkGroupSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    NextToken: Schema_optionalKey(Token),
  }),
);

export type ListWorkGroupsOutput = {
  readonly WorkGroups?: ReadonlyArray<WorkGroupSummary>;
  readonly NextToken?: Token;
};

export const ListCalculationExecutionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(SessionManagerToken),
      Calculations: Schema_optionalKey(
        Schema_Array(CalculationSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    }),
  );

export type ListCalculationExecutionsResponse = {
  readonly NextToken?: SessionManagerToken;
  readonly Calculations?: ReadonlyArray<CalculationSummary>;
};

export const ListSessionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(SessionManagerToken),
    Sessions: Schema_optionalKey(
      Schema_Array(SessionSummary).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }),
);

export type ListSessionsResponse = {
  readonly NextToken?: SessionManagerToken;
  readonly Sessions?: ReadonlyArray<SessionSummary>;
};

export const CreateDataCatalogOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataCatalog: Schema_optionalKey(DataCatalog),
  }),
);

export type CreateDataCatalogOutput = {
  readonly DataCatalog?: DataCatalog;
};

export const DeleteDataCatalogOutput = CreateDataCatalogOutput;

export type DeleteDataCatalogOutput = {
  readonly DataCatalog?: DataCatalog;
};

export const GetDataCatalogOutput = CreateDataCatalogOutput;

export type GetDataCatalogOutput = {
  readonly DataCatalog?: DataCatalog;
};

export const GetDatabaseOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Database: Schema_optionalKey(Database),
  }),
);

export type GetDatabaseOutput = {
  readonly Database?: Database;
};

export const ListDatabasesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseList: Schema_optionalKey(Schema_Array(Database)),
    NextToken: Schema_optionalKey(Token),
  }),
);

export type ListDatabasesOutput = {
  readonly DatabaseList?: ReadonlyArray<Database>;
  readonly NextToken?: Token;
};

export const EngineConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoordinatorDpuSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    MaxConcurrentDpus: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    DefaultExecutorDpuSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    AdditionalConfigs: Schema_optionalKey(ParametersMap),
    SparkProperties: Schema_optionalKey(ParametersMap),
    Classifications: Schema_optionalKey(Schema_Array(Classification)),
  }).annotate({ identifier: "EngineConfiguration" }),
);

export type EngineConfiguration = {
  readonly CoordinatorDpuSize?: typeof Schema_Number.Type;
  readonly MaxConcurrentDpus?: typeof Schema_Number.Type;
  readonly DefaultExecutorDpuSize?: typeof Schema_Number.Type;
  readonly AdditionalConfigs?: ParametersMap;
  readonly SparkProperties?: ParametersMap;
  readonly Classifications?: ReadonlyArray<Classification>;
};

export const GetCapacityReservationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CapacityReservation: CapacityReservation,
    }),
);

export type GetCapacityReservationOutput = {
  readonly CapacityReservation: CapacityReservation;
};

export const ListCapacityReservationsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Token),
      CapacityReservations: Schema_Array(CapacityReservation),
    }),
);

export type ListCapacityReservationsOutput = {
  readonly NextToken?: Token;
  readonly CapacityReservations: ReadonlyArray<CapacityReservation>;
};

export const GetQueryRuntimeStatisticsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QueryRuntimeStatistics: Schema_optionalKey(QueryRuntimeStatistics),
    }),
);

export type GetQueryRuntimeStatisticsOutput = {
  readonly QueryRuntimeStatistics?: QueryRuntimeStatistics;
};

export const GetTableMetadataOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableMetadata: Schema_optionalKey(TableMetadata),
  }),
);

export type GetTableMetadataOutput = {
  readonly TableMetadata?: TableMetadata;
};

export const ListTableMetadataOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TableMetadataList: Schema_optionalKey(Schema_Array(TableMetadata)),
    NextToken: Schema_optionalKey(Token),
  }),
);

export type ListTableMetadataOutput = {
  readonly TableMetadataList?: ReadonlyArray<TableMetadata>;
  readonly NextToken?: Token;
};

export const QueryExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryExecutionId: Schema_optionalKey(QueryExecutionId),
    Query: Schema_optionalKey(QueryString),
    StatementType: Schema_optionalKey(StatementType),
    ManagedQueryResultsConfiguration: Schema_optionalKey(
      ManagedQueryResultsConfiguration,
    ),
    ResultConfiguration: Schema_optionalKey(ResultConfiguration),
    ResultReuseConfiguration: Schema_optionalKey(ResultReuseConfiguration),
    QueryExecutionContext: Schema_optionalKey(QueryExecutionContext),
    Status: Schema_optionalKey(QueryExecutionStatus),
    Statistics: Schema_optionalKey(QueryExecutionStatistics),
    WorkGroup: Schema_optionalKey(WorkGroupName),
    EngineVersion: Schema_optionalKey(EngineVersion),
    ExecutionParameters: Schema_optionalKey(
      Schema_Array(ExecutionParameter).check(Schema_isMinLength(1)),
    ),
    SubstatementType: Schema_optionalKey(Schema_String),
    QueryResultsS3AccessGrantsConfiguration: Schema_optionalKey(
      QueryResultsS3AccessGrantsConfiguration,
    ),
  }).annotate({ identifier: "QueryExecution" }),
);

export type QueryExecution = {
  readonly QueryExecutionId?: QueryExecutionId;
  readonly Query?: QueryString;
  readonly StatementType?: StatementType;
  readonly ManagedQueryResultsConfiguration?: ManagedQueryResultsConfiguration;
  readonly ResultConfiguration?: ResultConfiguration;
  readonly ResultReuseConfiguration?: ResultReuseConfiguration;
  readonly QueryExecutionContext?: QueryExecutionContext;
  readonly Status?: QueryExecutionStatus;
  readonly Statistics?: QueryExecutionStatistics;
  readonly WorkGroup?: WorkGroupName;
  readonly EngineVersion?: EngineVersion;
  readonly ExecutionParameters?: ReadonlyArray<ExecutionParameter>;
  readonly SubstatementType?: typeof Schema_String.Type;
  readonly QueryResultsS3AccessGrantsConfiguration?: QueryResultsS3AccessGrantsConfiguration;
};

export const ResultSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rows: Schema_optionalKey(Schema_Array(Row)),
    ResultSetMetadata: Schema_optionalKey(ResultSetMetadata),
  }).annotate({ identifier: "ResultSet" }),
);

export type ResultSet = {
  readonly Rows?: ReadonlyArray<Row>;
  readonly ResultSetMetadata?: ResultSetMetadata;
};

export const GetSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: Schema_optionalKey(SessionId),
    Description: Schema_optionalKey(DescriptionString),
    WorkGroup: Schema_optionalKey(WorkGroupName),
    EngineVersion: Schema_optionalKey(NameString),
    EngineConfiguration: Schema_optionalKey(EngineConfiguration),
    NotebookVersion: Schema_optionalKey(NameString),
    MonitoringConfiguration: Schema_optionalKey(MonitoringConfiguration),
    SessionConfiguration: Schema_optionalKey(SessionConfiguration),
    Status: Schema_optionalKey(SessionStatus),
    Statistics: Schema_optionalKey(SessionStatistics),
  }),
);

export type GetSessionResponse = {
  readonly SessionId?: SessionId;
  readonly Description?: DescriptionString;
  readonly WorkGroup?: WorkGroupName;
  readonly EngineVersion?: NameString;
  readonly EngineConfiguration?: EngineConfiguration;
  readonly NotebookVersion?: NameString;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly SessionConfiguration?: SessionConfiguration;
  readonly Status?: SessionStatus;
  readonly Statistics?: SessionStatistics;
};

export const StartQueryExecutionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryString: QueryString,
    ClientRequestToken: Schema_optionalKey(IdempotencyToken),
    QueryExecutionContext: Schema_optionalKey(QueryExecutionContext),
    ResultConfiguration: Schema_optionalKey(ResultConfiguration),
    WorkGroup: Schema_optionalKey(WorkGroupName),
    ExecutionParameters: Schema_optionalKey(
      Schema_Array(ExecutionParameter).check(Schema_isMinLength(1)),
    ),
    ResultReuseConfiguration: Schema_optionalKey(ResultReuseConfiguration),
    EngineConfiguration: Schema_optionalKey(EngineConfiguration),
  }),
);

export type StartQueryExecutionInput = {
  readonly QueryString: QueryString;
  readonly ClientRequestToken?: IdempotencyToken;
  readonly QueryExecutionContext?: QueryExecutionContext;
  readonly ResultConfiguration?: ResultConfiguration;
  readonly WorkGroup?: WorkGroupName;
  readonly ExecutionParameters?: ReadonlyArray<ExecutionParameter>;
  readonly ResultReuseConfiguration?: ResultReuseConfiguration;
  readonly EngineConfiguration?: EngineConfiguration;
};

export const StartSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(DescriptionString),
    WorkGroup: WorkGroupName,
    EngineConfiguration: EngineConfiguration,
    ExecutionRole: Schema_optionalKey(RoleArn),
    MonitoringConfiguration: Schema_optionalKey(MonitoringConfiguration),
    NotebookVersion: Schema_optionalKey(NameString),
    SessionIdleTimeoutInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(480).annotate({
          expected: "a value less than or equal to 480",
        }),
      ),
    ),
    ClientRequestToken: Schema_optionalKey(IdempotencyToken),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    CopyWorkGroupTags: Schema_optionalKey(Schema_Boolean),
  }),
);

export type StartSessionRequest = {
  readonly Description?: DescriptionString;
  readonly WorkGroup: WorkGroupName;
  readonly EngineConfiguration: EngineConfiguration;
  readonly ExecutionRole?: RoleArn;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly NotebookVersion?: NameString;
  readonly SessionIdleTimeoutInMinutes?: typeof Schema_Number.Type;
  readonly ClientRequestToken?: IdempotencyToken;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly CopyWorkGroupTags?: typeof Schema_Boolean.Type;
};

export const WorkGroupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultConfiguration: Schema_optionalKey(ResultConfiguration),
    ManagedQueryResultsConfiguration: Schema_optionalKey(
      ManagedQueryResultsConfiguration,
    ),
    EnforceWorkGroupConfiguration: Schema_optionalKey(Schema_Boolean),
    PublishCloudWatchMetricsEnabled: Schema_optionalKey(Schema_Boolean),
    BytesScannedCutoffPerQuery: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(10000000).annotate({
          expected: "a value greater than or equal to 10000000",
        }),
      ),
    ),
    RequesterPaysEnabled: Schema_optionalKey(Schema_Boolean),
    EngineVersion: Schema_optionalKey(EngineVersion),
    AdditionalConfiguration: Schema_optionalKey(NameString),
    ExecutionRole: Schema_optionalKey(RoleArn),
    MonitoringConfiguration: Schema_optionalKey(MonitoringConfiguration),
    EngineConfiguration: Schema_optionalKey(EngineConfiguration),
    CustomerContentEncryptionConfiguration: Schema_optionalKey(
      CustomerContentEncryptionConfiguration,
    ),
    EnableMinimumEncryptionConfiguration: Schema_optionalKey(Schema_Boolean),
    IdentityCenterConfiguration: Schema_optionalKey(
      IdentityCenterConfiguration,
    ),
    QueryResultsS3AccessGrantsConfiguration: Schema_optionalKey(
      QueryResultsS3AccessGrantsConfiguration,
    ),
  }).annotate({ identifier: "WorkGroupConfiguration" }),
);

export type WorkGroupConfiguration = {
  readonly ResultConfiguration?: ResultConfiguration;
  readonly ManagedQueryResultsConfiguration?: ManagedQueryResultsConfiguration;
  readonly EnforceWorkGroupConfiguration?: typeof Schema_Boolean.Type;
  readonly PublishCloudWatchMetricsEnabled?: typeof Schema_Boolean.Type;
  readonly BytesScannedCutoffPerQuery?: typeof Schema_Number.Type;
  readonly RequesterPaysEnabled?: typeof Schema_Boolean.Type;
  readonly EngineVersion?: EngineVersion;
  readonly AdditionalConfiguration?: NameString;
  readonly ExecutionRole?: RoleArn;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly EngineConfiguration?: EngineConfiguration;
  readonly CustomerContentEncryptionConfiguration?: CustomerContentEncryptionConfiguration;
  readonly EnableMinimumEncryptionConfiguration?: typeof Schema_Boolean.Type;
  readonly IdentityCenterConfiguration?: IdentityCenterConfiguration;
  readonly QueryResultsS3AccessGrantsConfiguration?: QueryResultsS3AccessGrantsConfiguration;
};

export const WorkGroupConfigurationUpdates = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnforceWorkGroupConfiguration: Schema_optionalKey(Schema_Boolean),
      ResultConfigurationUpdates: Schema_optionalKey(
        ResultConfigurationUpdates,
      ),
      ManagedQueryResultsConfigurationUpdates: Schema_optionalKey(
        ManagedQueryResultsConfigurationUpdates,
      ),
      PublishCloudWatchMetricsEnabled: Schema_optionalKey(Schema_Boolean),
      BytesScannedCutoffPerQuery: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(10000000).annotate({
            expected: "a value greater than or equal to 10000000",
          }),
        ),
      ),
      RemoveBytesScannedCutoffPerQuery: Schema_optionalKey(Schema_Boolean),
      RequesterPaysEnabled: Schema_optionalKey(Schema_Boolean),
      EngineVersion: Schema_optionalKey(EngineVersion),
      RemoveCustomerContentEncryptionConfiguration:
        Schema_optionalKey(Schema_Boolean),
      AdditionalConfiguration: Schema_optionalKey(NameString),
      ExecutionRole: Schema_optionalKey(RoleArn),
      CustomerContentEncryptionConfiguration: Schema_optionalKey(
        CustomerContentEncryptionConfiguration,
      ),
      EnableMinimumEncryptionConfiguration: Schema_optionalKey(Schema_Boolean),
      QueryResultsS3AccessGrantsConfiguration: Schema_optionalKey(
        QueryResultsS3AccessGrantsConfiguration,
      ),
      MonitoringConfiguration: Schema_optionalKey(MonitoringConfiguration),
      EngineConfiguration: Schema_optionalKey(EngineConfiguration),
    }).annotate({ identifier: "WorkGroupConfigurationUpdates" }),
);

export type WorkGroupConfigurationUpdates = {
  readonly EnforceWorkGroupConfiguration?: typeof Schema_Boolean.Type;
  readonly ResultConfigurationUpdates?: ResultConfigurationUpdates;
  readonly ManagedQueryResultsConfigurationUpdates?: ManagedQueryResultsConfigurationUpdates;
  readonly PublishCloudWatchMetricsEnabled?: typeof Schema_Boolean.Type;
  readonly BytesScannedCutoffPerQuery?: typeof Schema_Number.Type;
  readonly RemoveBytesScannedCutoffPerQuery?: typeof Schema_Boolean.Type;
  readonly RequesterPaysEnabled?: typeof Schema_Boolean.Type;
  readonly EngineVersion?: EngineVersion;
  readonly RemoveCustomerContentEncryptionConfiguration?: typeof Schema_Boolean.Type;
  readonly AdditionalConfiguration?: NameString;
  readonly ExecutionRole?: RoleArn;
  readonly CustomerContentEncryptionConfiguration?: CustomerContentEncryptionConfiguration;
  readonly EnableMinimumEncryptionConfiguration?: typeof Schema_Boolean.Type;
  readonly QueryResultsS3AccessGrantsConfiguration?: QueryResultsS3AccessGrantsConfiguration;
  readonly MonitoringConfiguration?: MonitoringConfiguration;
  readonly EngineConfiguration?: EngineConfiguration;
};

export const BatchGetQueryExecutionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QueryExecutions: Schema_optionalKey(Schema_Array(QueryExecution)),
      UnprocessedQueryExecutionIds: Schema_optionalKey(
        Schema_Array(UnprocessedQueryExecutionId),
      ),
    }),
);

export type BatchGetQueryExecutionOutput = {
  readonly QueryExecutions?: ReadonlyArray<QueryExecution>;
  readonly UnprocessedQueryExecutionIds?: ReadonlyArray<UnprocessedQueryExecutionId>;
};

export const GetQueryExecutionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryExecution: Schema_optionalKey(QueryExecution),
  }),
);

export type GetQueryExecutionOutput = {
  readonly QueryExecution?: QueryExecution;
};

export const GetQueryResultsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ResultSet: Schema_optionalKey(ResultSet),
    NextToken: Schema_optionalKey(Token),
  }),
);

export type GetQueryResultsOutput = {
  readonly UpdateCount?: typeof Schema_Number.Type;
  readonly ResultSet?: ResultSet;
  readonly NextToken?: Token;
};

export const CreateWorkGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: WorkGroupName,
    Configuration: Schema_optionalKey(WorkGroupConfiguration),
    Description: Schema_optionalKey(WorkGroupDescriptionString),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateWorkGroupInput = {
  readonly Name: WorkGroupName;
  readonly Configuration?: WorkGroupConfiguration;
  readonly Description?: WorkGroupDescriptionString;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const WorkGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: WorkGroupName,
    State: Schema_optionalKey(WorkGroupState),
    Configuration: Schema_optionalKey(WorkGroupConfiguration),
    Description: Schema_optionalKey(WorkGroupDescriptionString),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IdentityCenterApplicationArn: Schema_optionalKey(
      IdentityCenterApplicationArn,
    ),
  }).annotate({ identifier: "WorkGroup" }),
);

export type WorkGroup = {
  readonly Name: WorkGroupName;
  readonly State?: WorkGroupState;
  readonly Configuration?: WorkGroupConfiguration;
  readonly Description?: WorkGroupDescriptionString;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly IdentityCenterApplicationArn?: IdentityCenterApplicationArn;
};

export const UpdateWorkGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkGroup: WorkGroupName,
    Description: Schema_optionalKey(WorkGroupDescriptionString),
    ConfigurationUpdates: Schema_optionalKey(WorkGroupConfigurationUpdates),
    State: Schema_optionalKey(WorkGroupState),
  }),
);

export type UpdateWorkGroupInput = {
  readonly WorkGroup: WorkGroupName;
  readonly Description?: WorkGroupDescriptionString;
  readonly ConfigurationUpdates?: WorkGroupConfigurationUpdates;
  readonly State?: WorkGroupState;
};

export const GetWorkGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkGroup: Schema_optionalKey(WorkGroup),
  }),
);

export type GetWorkGroupOutput = {
  readonly WorkGroup?: WorkGroup;
};
