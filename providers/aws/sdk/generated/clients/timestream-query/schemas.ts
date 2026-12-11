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
  Literal as Schema_Literal,
  Never as Schema_Never,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9|!\\-_*'\\(\\)]([a-zA-Z0-9]|[!\\-_*'\\(\\)\\/.])+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

export const CancelQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CancellationMessage: Schema_optionalKey(Schema_String),
  }),
);

export type CancelQueryResponse = {
  readonly CancellationMessage?: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type ValidationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidEndpointException = ValidationException;

export type InvalidEndpointException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ThrottlingException = ValidationException;

export type ThrottlingException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InternalServerException = ValidationException;

export type InternalServerException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ConflictException = ValidationException;

export type ConflictException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DescribeAccountSettingsRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type DescribeAccountSettingsRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const DescribeEndpointsRequest = DescribeAccountSettingsRequest;

export type DescribeEndpointsRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const ListScheduledQueriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListScheduledQueriesRequest = {
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const QueryExecutionException = ValidationException;

export type QueryExecutionException = {
  readonly Message?: typeof Schema_String.Type;
};

export const QueryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "QueryId" }),
  ),
);

export type QueryId = typeof Schema_String.Type;

export const ScheduledQueryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "ScheduledQueryName" }),
  ),
);

export type ScheduledQueryName = typeof Schema_String.Type;

export const QueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(262144).annotate({ identifier: "QueryString" }),
  ),
);

export type QueryString = typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof Schema_String.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const StringValue2048 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "StringValue2048" }),
  ),
);

export type StringValue2048 = typeof Schema_String.Type;

export const QueryPricingModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BYTES_SCANNED"),
    Schema_Literal("COMPUTE_UNITS"),
  ]).annotate({ identifier: "QueryPricingModel" }),
);

export type QueryPricingModel = "BYTES_SCANNED" | "COMPUTE_UNITS";

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_String,
    CachePeriodInMinutes: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema_isInt()),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = {
  readonly Address: typeof Schema_String.Type;
  readonly CachePeriodInMinutes: typeof Schema_Number.Type;
};

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof Schema_String.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof Schema_String.Type;

export const ColumnInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Type: Schema_suspend((): Schema_Codec<Type> => Type),
  }).annotate({ identifier: "ColumnInfo" }),
);

export type ColumnInfo = {
  readonly Name?: typeof Schema_String.Type;
  readonly Type: Type;
};

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProgressPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    CumulativeBytesScanned: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    CumulativeBytesMetered: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "QueryStatus" }),
);

export type QueryStatus = {
  readonly ProgressPercentage?: typeof Schema_Number.Type;
  readonly CumulativeBytesScanned?: typeof Schema_Number.Type;
  readonly CumulativeBytesMetered?: typeof Schema_Number.Type;
};

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const ScheduledQueryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "ScheduledQueryState" }),
);

export type ScheduledQueryState = "ENABLED" | "DISABLED";

export const ScheduleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ScheduleExpression" }),
  ),
);

export type ScheduleExpression = typeof Schema_String.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const ComputeMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ON_DEMAND"),
    Schema_Literal("PROVISIONED"),
  ]).annotate({ identifier: "ComputeMode" }),
);

export type ComputeMode = "ON_DEMAND" | "PROVISIONED";

export const ScheduledQueryInsightsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED_WITH_RATE_CONTROL"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "ScheduledQueryInsightsMode" }),
);

export type ScheduledQueryInsightsMode =
  | "ENABLED_WITH_RATE_CONTROL"
  | "DISABLED";

export const ScheduledQueryRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTO_TRIGGER_SUCCESS"),
    Schema_Literal("AUTO_TRIGGER_FAILURE"),
    Schema_Literal("MANUAL_TRIGGER_SUCCESS"),
    Schema_Literal("MANUAL_TRIGGER_FAILURE"),
  ]).annotate({ identifier: "ScheduledQueryRunStatus" }),
);

export type ScheduledQueryRunStatus =
  | "AUTO_TRIGGER_SUCCESS"
  | "AUTO_TRIGGER_FAILURE"
  | "MANUAL_TRIGGER_SUCCESS"
  | "MANUAL_TRIGGER_FAILURE";

export const QueryInsightsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED_WITH_RATE_CONTROL"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "QueryInsightsMode" }),
);

export type QueryInsightsMode = "ENABLED_WITH_RATE_CONTROL" | "DISABLED";

export const S3BucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "S3BucketName" }),
  ),
);

export type S3BucketName = typeof Schema_String.Type;

export const S3ObjectKeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(896),
    schemaPattern_2.annotate({ identifier: "S3ObjectKeyPrefix" }),
  ),
);

export type S3ObjectKeyPrefix = typeof Schema_String.Type;

export const S3EncryptionOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SSE_S3"), Schema_Literal("SSE_KMS")]).annotate({
    identifier: "S3EncryptionOption",
  }),
);

export type S3EncryptionOption = "SSE_S3" | "SSE_KMS";

export const ExecutionStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionTimeInMillis: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    DataWrites: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    BytesMetered: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    CumulativeBytesScanned: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    RecordsIngested: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    QueryResultRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "ExecutionStats" }),
);

export type ExecutionStats = {
  readonly ExecutionTimeInMillis?: typeof Schema_Number.Type;
  readonly DataWrites?: typeof Schema_Number.Type;
  readonly BytesMetered?: typeof Schema_Number.Type;
  readonly CumulativeBytesScanned?: typeof Schema_Number.Type;
  readonly RecordsIngested?: typeof Schema_Number.Type;
  readonly QueryResultRows?: typeof Schema_Number.Type;
};

export const TimestreamDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_optionalKey(Schema_String),
    TableName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TimestreamDestination" }),
);

export type TimestreamDestination = {
  readonly DatabaseName?: typeof Schema_String.Type;
  readonly TableName?: typeof Schema_String.Type;
};

export const ScalarType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VARCHAR"),
    Schema_Literal("BOOLEAN"),
    Schema_Literal("BIGINT"),
    Schema_Literal("DOUBLE"),
    Schema_Literal("TIMESTAMP"),
    Schema_Literal("DATE"),
    Schema_Literal("TIME"),
    Schema_Literal("INTERVAL_DAY_TO_SECOND"),
    Schema_Literal("INTERVAL_YEAR_TO_MONTH"),
    Schema_Literal("UNKNOWN"),
    Schema_Literal("INTEGER"),
  ]).annotate({ identifier: "ScalarType" }),
);

export type ScalarType =
  | "VARCHAR"
  | "BOOLEAN"
  | "BIGINT"
  | "DOUBLE"
  | "TIMESTAMP"
  | "DATE"
  | "TIME"
  | "INTERVAL_DAY_TO_SECOND"
  | "INTERVAL_YEAR_TO_MONTH"
  | "UNKNOWN"
  | "INTEGER";

export const TimeSeriesDataPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Time: Schema_String,
    Value: Schema_suspend((): Schema_Codec<Datum> => Datum),
  }).annotate({ identifier: "TimeSeriesDataPoint" }),
);

export type TimeSeriesDataPoint = {
  readonly Time: typeof Schema_String.Type;
  readonly Value: Datum;
};

export const DimensionValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("VARCHAR").annotate({ identifier: "DimensionValueType" }),
);

export type DimensionValueType = "VARCHAR";

export const MeasureValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BIGINT"),
    Schema_Literal("BOOLEAN"),
    Schema_Literal("DOUBLE"),
    Schema_Literal("VARCHAR"),
    Schema_Literal("MULTI"),
  ]).annotate({ identifier: "MeasureValueType" }),
);

export type MeasureValueType =
  | "BIGINT"
  | "BOOLEAN"
  | "DOUBLE"
  | "VARCHAR"
  | "MULTI";

export const LastUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("FAILED"),
    Schema_Literal("SUCCEEDED"),
  ]).annotate({ identifier: "LastUpdateStatus" }),
);

export type LastUpdateStatus = "PENDING" | "FAILED" | "SUCCEEDED";

export const ScalarMeasureValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BIGINT"),
    Schema_Literal("BOOLEAN"),
    Schema_Literal("DOUBLE"),
    Schema_Literal("VARCHAR"),
    Schema_Literal("TIMESTAMP"),
  ]).annotate({ identifier: "ScalarMeasureValueType" }),
);

export type ScalarMeasureValueType =
  | "BIGINT"
  | "BOOLEAN"
  | "DOUBLE"
  | "VARCHAR"
  | "TIMESTAMP";

export const CancelQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: QueryId,
  }),
);

export type CancelQueryRequest = {
  readonly QueryId: QueryId;
};

export const PrepareQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryString: QueryString,
    ValidateOnly: Schema_optionalKey(Schema_Boolean),
  }),
);

export type PrepareQueryRequest = {
  readonly QueryString: QueryString;
  readonly ValidateOnly?: typeof Schema_Boolean.Type;
};

export const CreateScheduledQueryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: AmazonResourceName,
    }),
);

export type CreateScheduledQueryResponse = {
  readonly Arn: AmazonResourceName;
};

export const DeleteScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduledQueryArn: AmazonResourceName,
    }),
);

export type DeleteScheduledQueryRequest = {
  readonly ScheduledQueryArn: AmazonResourceName;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    ScheduledQueryArn: Schema_optionalKey(AmazonResourceName),
  }),
);

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ScheduledQueryArn?: AmazonResourceName;
};

export const DescribeScheduledQueryRequest = DeleteScheduledQueryRequest;

export type DescribeScheduledQueryRequest = {
  readonly ScheduledQueryArn: AmazonResourceName;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(200).annotate({
          expected: "a value less than or equal to 200",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const SnsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: AmazonResourceName,
  }).annotate({ identifier: "SnsConfiguration" }),
);

export type SnsConfiguration = {
  readonly TopicArn: AmazonResourceName;
};

export const QuerySpatialCoverageMax = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    TableArn: Schema_optionalKey(AmazonResourceName),
    PartitionKey: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "QuerySpatialCoverageMax" }),
);

export type QuerySpatialCoverageMax = {
  readonly Value?: typeof Schema_Number.Type;
  readonly TableArn?: AmazonResourceName;
  readonly PartitionKey?: ReadonlyArray<typeof Schema_String.Type>;
};

export const QueryTemporalRangeMax = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    TableArn: Schema_optionalKey(AmazonResourceName),
  }).annotate({ identifier: "QueryTemporalRangeMax" }),
);

export type QueryTemporalRangeMax = {
  readonly Value?: typeof Schema_Number.Type;
  readonly TableArn?: AmazonResourceName;
};

export const DescribeEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoints: Schema_Array(Endpoint),
  }),
);

export type DescribeEndpointsResponse = {
  readonly Endpoints: ReadonlyArray<Endpoint>;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly TagKeys: ReadonlyArray<TagKey>;
};

export const UpdateScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduledQueryArn: AmazonResourceName,
      State: ScheduledQueryState,
    }),
);

export type UpdateScheduledQueryRequest = {
  readonly ScheduledQueryArn: AmazonResourceName;
  readonly State: ScheduledQueryState;
};

export const ScheduleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScheduleExpression: ScheduleExpression,
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = {
  readonly ScheduleExpression: ScheduleExpression;
};

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: TagKey;
  readonly Value: TagValue;
};

export const ScheduledQueryInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mode: ScheduledQueryInsightsMode,
  }).annotate({ identifier: "ScheduledQueryInsights" }),
);

export type ScheduledQueryInsights = {
  readonly Mode: ScheduledQueryInsightsMode;
};

export const QueryInsights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Mode: QueryInsightsMode,
  }).annotate({ identifier: "QueryInsights" }),
);

export type QueryInsights = {
  readonly Mode: QueryInsightsMode;
};

export const S3ReportLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: Schema_optionalKey(S3BucketName),
    ObjectKey: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "S3ReportLocation" }),
);

export type S3ReportLocation = {
  readonly BucketName?: S3BucketName;
  readonly ObjectKey?: typeof Schema_String.Type;
};

export const S3Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: S3BucketName,
    ObjectKeyPrefix: Schema_optionalKey(S3ObjectKeyPrefix),
    EncryptionOption: Schema_optionalKey(S3EncryptionOption),
  }).annotate({ identifier: "S3Configuration" }),
);

export type S3Configuration = {
  readonly BucketName: S3BucketName;
  readonly ObjectKeyPrefix?: S3ObjectKeyPrefix;
  readonly EncryptionOption?: S3EncryptionOption;
};

export const TargetDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimestreamDestination: Schema_optionalKey(TimestreamDestination),
  }).annotate({ identifier: "TargetDestination" }),
);

export type TargetDestination = {
  readonly TimestreamDestination?: TimestreamDestination;
};

export const Type: Schema_Codec<Type> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScalarType: Schema_optionalKey(ScalarType),
    ArrayColumnInfo: Schema_optionalKey(ColumnInfo),
    TimeSeriesMeasureValueColumnInfo: Schema_optionalKey(ColumnInfo),
    RowColumnInfo: Schema_optionalKey(Schema_Array(ColumnInfo)),
  }).annotate({ identifier: "Type" }),
);

export type Type = {
  readonly ScalarType?: ScalarType;
  readonly ArrayColumnInfo?: ColumnInfo;
  readonly TimeSeriesMeasureValueColumnInfo?: ColumnInfo;
  readonly RowColumnInfo?: ReadonlyArray<ColumnInfo>;
};

export const Datum: Schema_Codec<Datum> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScalarValue: Schema_optionalKey(Schema_String),
    TimeSeriesValue: Schema_optionalKey(Schema_Array(TimeSeriesDataPoint)),
    ArrayValue: Schema_optionalKey(
      Schema_Array(Schema_suspend((): Schema_Codec<Datum> => Datum)),
    ),
    RowValue: Schema_optionalKey(Schema_suspend((): Schema_Codec<Row> => Row)),
    NullValue: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Datum" }),
);

export type Datum = {
  readonly ScalarValue?: typeof Schema_String.Type;
  readonly TimeSeriesValue?: ReadonlyArray<TimeSeriesDataPoint>;
  readonly ArrayValue?: ReadonlyArray<Datum>;
  readonly RowValue?: Row;
  readonly NullValue?: typeof Schema_Boolean.Type;
};

export const DimensionMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    DimensionValueType: DimensionValueType,
  }).annotate({ identifier: "DimensionMapping" }),
);

export type DimensionMapping = {
  readonly Name: typeof Schema_String.Type;
  readonly DimensionValueType: DimensionValueType;
};

export const LastUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetQueryTCU: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Status: Schema_optionalKey(LastUpdateStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LastUpdate" }),
);

export type LastUpdate = {
  readonly TargetQueryTCU?: typeof Schema_Number.Type;
  readonly Status?: LastUpdateStatus;
  readonly StatusMessage?: typeof Schema_String.Type;
};

export const MultiMeasureAttributeMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SourceColumn: Schema_String,
      TargetMultiMeasureAttributeName: Schema_optionalKey(Schema_String),
      MeasureValueType: ScalarMeasureValueType,
    }).annotate({ identifier: "MultiMeasureAttributeMapping" }),
);

export type MultiMeasureAttributeMapping = {
  readonly SourceColumn: typeof Schema_String.Type;
  readonly TargetMultiMeasureAttributeName?: typeof Schema_String.Type;
  readonly MeasureValueType: ScalarMeasureValueType;
};

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnsConfiguration: SnsConfiguration,
  }).annotate({ identifier: "NotificationConfiguration" }),
);

export type NotificationConfiguration = {
  readonly SnsConfiguration: SnsConfiguration;
};

export const AccountSettingsNotificationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SnsConfiguration: Schema_optionalKey(SnsConfiguration),
      RoleArn: AmazonResourceName,
    }).annotate({ identifier: "AccountSettingsNotificationConfiguration" }),
  );

export type AccountSettingsNotificationConfiguration = {
  readonly SnsConfiguration?: SnsConfiguration;
  readonly RoleArn: AmazonResourceName;
};

export const QuerySpatialCoverage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Max: Schema_optionalKey(QuerySpatialCoverageMax),
  }).annotate({ identifier: "QuerySpatialCoverage" }),
);

export type QuerySpatialCoverage = {
  readonly Max?: QuerySpatialCoverageMax;
};

export const QueryTemporalRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Max: Schema_optionalKey(QueryTemporalRangeMax),
  }).annotate({ identifier: "QueryTemporalRange" }),
);

export type QueryTemporalRange = {
  readonly Max?: QueryTemporalRangeMax;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_Array(Tag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(200),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListTagsForResourceResponse = {
  readonly Tags: ReadonlyArray<Tag>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly Tags: ReadonlyArray<Tag>;
};

export const ExecuteScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduledQueryArn: AmazonResourceName,
      InvocationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ClientToken: Schema_optionalKey(ClientToken),
      QueryInsights: Schema_optionalKey(ScheduledQueryInsights),
    }),
);

export type ExecuteScheduledQueryRequest = {
  readonly ScheduledQueryArn: AmazonResourceName;
  readonly InvocationTime: typeof Schema_Number.Type;
  readonly ClientToken?: ClientToken;
  readonly QueryInsights?: ScheduledQueryInsights;
};

export const QueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryString: QueryString,
    ClientToken: Schema_optionalKey(ClientRequestToken),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxRows: Schema_optionalKey(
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
    QueryInsights: Schema_optionalKey(QueryInsights),
  }),
);

export type QueryRequest = {
  readonly QueryString: QueryString;
  readonly ClientToken?: ClientRequestToken;
  readonly NextToken?: PaginationToken;
  readonly MaxRows?: typeof Schema_Number.Type;
  readonly QueryInsights?: QueryInsights;
};

export const ErrorReportLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3ReportLocation: Schema_optionalKey(S3ReportLocation),
  }).annotate({ identifier: "ErrorReportLocation" }),
);

export type ErrorReportLocation = {
  readonly S3ReportLocation?: S3ReportLocation;
};

export const ErrorReportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Configuration: S3Configuration,
  }).annotate({ identifier: "ErrorReportConfiguration" }),
);

export type ErrorReportConfiguration = {
  readonly S3Configuration: S3Configuration;
};

export const SelectColumn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Type: Schema_optionalKey(Type),
    DatabaseName: Schema_optionalKey(Schema_String),
    TableName: Schema_optionalKey(Schema_String),
    Aliased: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SelectColumn" }),
);

export type SelectColumn = {
  readonly Name?: typeof Schema_String.Type;
  readonly Type?: Type;
  readonly DatabaseName?: typeof Schema_String.Type;
  readonly TableName?: typeof Schema_String.Type;
  readonly Aliased?: typeof Schema_Boolean.Type;
};

export const ParameterMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Type: Type,
  }).annotate({ identifier: "ParameterMapping" }),
);

export type ParameterMapping = {
  readonly Name: typeof Schema_String.Type;
  readonly Type: Type;
};

export const Row: Schema_Codec<Row> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_Array(Datum),
  }).annotate({ identifier: "Row" }),
);

export type Row = {
  readonly Data: ReadonlyArray<Datum>;
};

export const MultiMeasureMappings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetMultiMeasureName: Schema_optionalKey(Schema_String),
    MultiMeasureAttributeMappings: Schema_Array(
      MultiMeasureAttributeMapping,
    ).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "MultiMeasureMappings" }),
);

export type MultiMeasureMappings = {
  readonly TargetMultiMeasureName?: typeof Schema_String.Type;
  readonly MultiMeasureAttributeMappings: ReadonlyArray<MultiMeasureAttributeMapping>;
};

export const MixedMeasureMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeasureName: Schema_optionalKey(Schema_String),
    SourceColumn: Schema_optionalKey(Schema_String),
    TargetMeasureName: Schema_optionalKey(Schema_String),
    MeasureValueType: MeasureValueType,
    MultiMeasureAttributeMappings: Schema_optionalKey(
      Schema_Array(MultiMeasureAttributeMapping).check(Schema_isMinLength(1)),
    ),
  }).annotate({ identifier: "MixedMeasureMapping" }),
);

export type MixedMeasureMapping = {
  readonly MeasureName?: typeof Schema_String.Type;
  readonly SourceColumn?: typeof Schema_String.Type;
  readonly TargetMeasureName?: typeof Schema_String.Type;
  readonly MeasureValueType: MeasureValueType;
  readonly MultiMeasureAttributeMappings?: ReadonlyArray<MultiMeasureAttributeMapping>;
};

export const ProvisionedCapacityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ActiveQueryTCU: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NotificationConfiguration: Schema_optionalKey(
        AccountSettingsNotificationConfiguration,
      ),
      LastUpdate: Schema_optionalKey(LastUpdate),
    }).annotate({ identifier: "ProvisionedCapacityResponse" }),
);

export type ProvisionedCapacityResponse = {
  readonly ActiveQueryTCU?: typeof Schema_Number.Type;
  readonly NotificationConfiguration?: AccountSettingsNotificationConfiguration;
  readonly LastUpdate?: LastUpdate;
};

export const ProvisionedCapacityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetQueryTCU: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    NotificationConfiguration: Schema_optionalKey(
      AccountSettingsNotificationConfiguration,
    ),
  }).annotate({ identifier: "ProvisionedCapacityRequest" }),
);

export type ProvisionedCapacityRequest = {
  readonly TargetQueryTCU: typeof Schema_Number.Type;
  readonly NotificationConfiguration?: AccountSettingsNotificationConfiguration;
};

export const QueryInsightsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QuerySpatialCoverage: Schema_optionalKey(QuerySpatialCoverage),
    QueryTemporalRange: Schema_optionalKey(QueryTemporalRange),
    QueryTableCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    OutputRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    OutputBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    UnloadPartitionCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    UnloadWrittenRows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    UnloadWrittenBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "QueryInsightsResponse" }),
);

export type QueryInsightsResponse = {
  readonly QuerySpatialCoverage?: QuerySpatialCoverage;
  readonly QueryTemporalRange?: QueryTemporalRange;
  readonly QueryTableCount?: typeof Schema_Number.Type;
  readonly OutputRows?: typeof Schema_Number.Type;
  readonly OutputBytes?: typeof Schema_Number.Type;
  readonly UnloadPartitionCount?: typeof Schema_Number.Type;
  readonly UnloadWrittenRows?: typeof Schema_Number.Type;
  readonly UnloadWrittenBytes?: typeof Schema_Number.Type;
};

export const ScheduledQueryInsightsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QuerySpatialCoverage: Schema_optionalKey(QuerySpatialCoverage),
      QueryTemporalRange: Schema_optionalKey(QueryTemporalRange),
      QueryTableCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      OutputRows: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      OutputBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "ScheduledQueryInsightsResponse" }),
);

export type ScheduledQueryInsightsResponse = {
  readonly QuerySpatialCoverage?: QuerySpatialCoverage;
  readonly QueryTemporalRange?: QueryTemporalRange;
  readonly QueryTableCount?: typeof Schema_Number.Type;
  readonly OutputRows?: typeof Schema_Number.Type;
  readonly OutputBytes?: typeof Schema_Number.Type;
};

export const ScheduledQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: AmazonResourceName,
    Name: ScheduledQueryName,
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: ScheduledQueryState,
    PreviousInvocationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NextInvocationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ErrorReportConfiguration: Schema_optionalKey(ErrorReportConfiguration),
    TargetDestination: Schema_optionalKey(TargetDestination),
    LastRunStatus: Schema_optionalKey(ScheduledQueryRunStatus),
  }).annotate({ identifier: "ScheduledQuery" }),
);

export type ScheduledQuery = {
  readonly Arn: AmazonResourceName;
  readonly Name: ScheduledQueryName;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly State: ScheduledQueryState;
  readonly PreviousInvocationTime?: typeof Schema_Number.Type;
  readonly NextInvocationTime?: typeof Schema_Number.Type;
  readonly ErrorReportConfiguration?: ErrorReportConfiguration;
  readonly TargetDestination?: TargetDestination;
  readonly LastRunStatus?: ScheduledQueryRunStatus;
};

export const PrepareQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryString: QueryString,
    Columns: Schema_Array(SelectColumn),
    Parameters: Schema_Array(ParameterMapping),
  }),
);

export type PrepareQueryResponse = {
  readonly QueryString: QueryString;
  readonly Columns: ReadonlyArray<SelectColumn>;
  readonly Parameters: ReadonlyArray<ParameterMapping>;
};

export const TimestreamConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatabaseName: Schema_String,
    TableName: Schema_String,
    TimeColumn: Schema_String,
    DimensionMappings: Schema_Array(DimensionMapping),
    MultiMeasureMappings: Schema_optionalKey(MultiMeasureMappings),
    MixedMeasureMappings: Schema_optionalKey(
      Schema_Array(MixedMeasureMapping).check(Schema_isMinLength(1)),
    ),
    MeasureNameColumn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TimestreamConfiguration" }),
);

export type TimestreamConfiguration = {
  readonly DatabaseName: typeof Schema_String.Type;
  readonly TableName: typeof Schema_String.Type;
  readonly TimeColumn: typeof Schema_String.Type;
  readonly DimensionMappings: ReadonlyArray<DimensionMapping>;
  readonly MultiMeasureMappings?: MultiMeasureMappings;
  readonly MixedMeasureMappings?: ReadonlyArray<MixedMeasureMapping>;
  readonly MeasureNameColumn?: typeof Schema_String.Type;
};

export const QueryComputeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputeMode: Schema_optionalKey(ComputeMode),
    ProvisionedCapacity: Schema_optionalKey(ProvisionedCapacityResponse),
  }).annotate({ identifier: "QueryComputeResponse" }),
);

export type QueryComputeResponse = {
  readonly ComputeMode?: ComputeMode;
  readonly ProvisionedCapacity?: ProvisionedCapacityResponse;
};

export const QueryComputeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComputeMode: Schema_optionalKey(ComputeMode),
    ProvisionedCapacity: Schema_optionalKey(ProvisionedCapacityRequest),
  }).annotate({ identifier: "QueryComputeRequest" }),
);

export type QueryComputeRequest = {
  readonly ComputeMode?: ComputeMode;
  readonly ProvisionedCapacity?: ProvisionedCapacityRequest;
};

export const QueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: QueryId,
    NextToken: Schema_optionalKey(PaginationToken),
    Rows: Schema_Array(Row),
    ColumnInfo: Schema_Array(ColumnInfo),
    QueryStatus: Schema_optionalKey(QueryStatus),
    QueryInsightsResponse: Schema_optionalKey(QueryInsightsResponse),
  }),
);

export type QueryResponse = {
  readonly QueryId: QueryId;
  readonly NextToken?: PaginationToken;
  readonly Rows: ReadonlyArray<Row>;
  readonly ColumnInfo: ReadonlyArray<ColumnInfo>;
  readonly QueryStatus?: QueryStatus;
  readonly QueryInsightsResponse?: QueryInsightsResponse;
};

export const ScheduledQueryRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvocationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TriggerTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RunStatus: Schema_optionalKey(ScheduledQueryRunStatus),
    ExecutionStats: Schema_optionalKey(ExecutionStats),
    QueryInsightsResponse: Schema_optionalKey(ScheduledQueryInsightsResponse),
    ErrorReportLocation: Schema_optionalKey(ErrorReportLocation),
    FailureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ScheduledQueryRunSummary" }),
);

export type ScheduledQueryRunSummary = {
  readonly InvocationTime?: typeof Schema_Number.Type;
  readonly TriggerTime?: typeof Schema_Number.Type;
  readonly RunStatus?: ScheduledQueryRunStatus;
  readonly ExecutionStats?: ExecutionStats;
  readonly QueryInsightsResponse?: ScheduledQueryInsightsResponse;
  readonly ErrorReportLocation?: ErrorReportLocation;
  readonly FailureReason?: typeof Schema_String.Type;
};

export const ListScheduledQueriesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduledQueries: Schema_Array(ScheduledQuery),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListScheduledQueriesResponse = {
  readonly ScheduledQueries: ReadonlyArray<ScheduledQuery>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const TargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimestreamConfiguration: TimestreamConfiguration,
  }).annotate({ identifier: "TargetConfiguration" }),
);

export type TargetConfiguration = {
  readonly TimestreamConfiguration: TimestreamConfiguration;
};

export const DescribeAccountSettingsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxQueryTCU: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      QueryPricingModel: Schema_optionalKey(QueryPricingModel),
      QueryCompute: Schema_optionalKey(QueryComputeResponse),
    }),
);

export type DescribeAccountSettingsResponse = {
  readonly MaxQueryTCU?: typeof Schema_Number.Type;
  readonly QueryPricingModel?: QueryPricingModel;
  readonly QueryCompute?: QueryComputeResponse;
};

export const UpdateAccountSettingsResponse = DescribeAccountSettingsResponse;

export type UpdateAccountSettingsResponse = {
  readonly MaxQueryTCU?: typeof Schema_Number.Type;
  readonly QueryPricingModel?: QueryPricingModel;
  readonly QueryCompute?: QueryComputeResponse;
};

export const UpdateAccountSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxQueryTCU: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      QueryPricingModel: Schema_optionalKey(QueryPricingModel),
      QueryCompute: Schema_optionalKey(QueryComputeRequest),
    }),
);

export type UpdateAccountSettingsRequest = {
  readonly MaxQueryTCU?: typeof Schema_Number.Type;
  readonly QueryPricingModel?: QueryPricingModel;
  readonly QueryCompute?: QueryComputeRequest;
};

export const CreateScheduledQueryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: ScheduledQueryName,
      QueryString: QueryString,
      ScheduleConfiguration: ScheduleConfiguration,
      NotificationConfiguration: NotificationConfiguration,
      TargetConfiguration: Schema_optionalKey(TargetConfiguration),
      ClientToken: Schema_optionalKey(ClientToken),
      ScheduledQueryExecutionRoleArn: AmazonResourceName,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      KmsKeyId: Schema_optionalKey(StringValue2048),
      ErrorReportConfiguration: ErrorReportConfiguration,
    }),
);

export type CreateScheduledQueryRequest = {
  readonly Name: ScheduledQueryName;
  readonly QueryString: QueryString;
  readonly ScheduleConfiguration: ScheduleConfiguration;
  readonly NotificationConfiguration: NotificationConfiguration;
  readonly TargetConfiguration?: TargetConfiguration;
  readonly ClientToken?: ClientToken;
  readonly ScheduledQueryExecutionRoleArn: AmazonResourceName;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly KmsKeyId?: StringValue2048;
  readonly ErrorReportConfiguration: ErrorReportConfiguration;
};

export const ScheduledQueryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: AmazonResourceName,
    Name: ScheduledQueryName,
    QueryString: QueryString,
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: ScheduledQueryState,
    PreviousInvocationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NextInvocationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ScheduleConfiguration: ScheduleConfiguration,
    NotificationConfiguration: NotificationConfiguration,
    TargetConfiguration: Schema_optionalKey(TargetConfiguration),
    ScheduledQueryExecutionRoleArn: Schema_optionalKey(AmazonResourceName),
    KmsKeyId: Schema_optionalKey(StringValue2048),
    ErrorReportConfiguration: Schema_optionalKey(ErrorReportConfiguration),
    LastRunSummary: Schema_optionalKey(ScheduledQueryRunSummary),
    RecentlyFailedRuns: Schema_optionalKey(
      Schema_Array(ScheduledQueryRunSummary),
    ),
  }).annotate({ identifier: "ScheduledQueryDescription" }),
);

export type ScheduledQueryDescription = {
  readonly Arn: AmazonResourceName;
  readonly Name: ScheduledQueryName;
  readonly QueryString: QueryString;
  readonly CreationTime?: typeof Schema_Number.Type;
  readonly State: ScheduledQueryState;
  readonly PreviousInvocationTime?: typeof Schema_Number.Type;
  readonly NextInvocationTime?: typeof Schema_Number.Type;
  readonly ScheduleConfiguration: ScheduleConfiguration;
  readonly NotificationConfiguration: NotificationConfiguration;
  readonly TargetConfiguration?: TargetConfiguration;
  readonly ScheduledQueryExecutionRoleArn?: AmazonResourceName;
  readonly KmsKeyId?: StringValue2048;
  readonly ErrorReportConfiguration?: ErrorReportConfiguration;
  readonly LastRunSummary?: ScheduledQueryRunSummary;
  readonly RecentlyFailedRuns?: ReadonlyArray<ScheduledQueryRunSummary>;
};

export const DescribeScheduledQueryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ScheduledQuery: ScheduledQueryDescription,
    }),
);

export type DescribeScheduledQueryResponse = {
  readonly ScheduledQuery: ScheduledQueryDescription;
};
