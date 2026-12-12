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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(^0?\\.\\d\\d?$|^mean$)$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^Y|M|W|D|H|30min|15min|10min|5min|1min$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:([a-z\\d-]+):forecast:.*:.*:.+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-:\\.,'\\s]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\/\\+\\-_]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^CSV|PARQUET$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.\\/\\[\\],\\\\]+$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:kms:.*:key\\/", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp('^[a-zA-Z0-9\\-_\\.\\/\\[\\],"\\\\\\s]+$', "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/[a-z0-9].+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const ResourceAlreadyExistsException = InvalidInputException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const ResourceNotFoundException = InvalidInputException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const LimitExceededException = InvalidInputException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceInUseException = InvalidInputException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const InvalidNextTokenException = InvalidInputException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern.annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const ForecastType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(4),
    schemaPattern_2.annotate({ identifier: "ForecastType" }),
  ),
);

export type ForecastType = typeof ForecastType.Type;

export const Frequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(5),
    schemaPattern_3.annotate({ identifier: "Frequency" }),
  ),
);

export type Frequency = typeof Frequency.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const OptimizationMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("WAPE"),
    Schema_Literal("RMSE"),
    Schema_Literal("AverageWeightedQuantileLoss"),
    Schema_Literal("MASE"),
    Schema_Literal("MAPE"),
  ]).annotate({ identifier: "OptimizationMetric" }),
);

export type OptimizationMetric = typeof OptimizationMetric.Type;

export const Domain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RETAIL"),
    Schema_Literal("CUSTOM"),
    Schema_Literal("INVENTORY_PLANNING"),
    Schema_Literal("EC2_CAPACITY"),
    Schema_Literal("WORK_FORCE"),
    Schema_Literal("WEB_TRAFFIC"),
    Schema_Literal("METRICS"),
  ]).annotate({ identifier: "Domain" }),
);

export type Domain = typeof Domain.Type;

export const DatasetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TARGET_TIME_SERIES"),
    Schema_Literal("RELATED_TIME_SERIES"),
    Schema_Literal("ITEM_METADATA"),
  ]).annotate({ identifier: "DatasetType" }),
);

export type DatasetType = typeof DatasetType.Type;

export const TimestampFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "TimestampFormat" }),
  ),
);

export type TimestampFormat = typeof TimestampFormat.Type;

export const TimeZone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "TimeZone" }),
  ),
);

export type TimeZone = typeof TimeZone.Type;

export const GeolocationFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "GeolocationFormat" }),
  ),
);

export type GeolocationFormat = typeof GeolocationFormat.Type;

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(7),
    schemaPattern_8.annotate({ identifier: "Format" }),
  ),
);

export type Format = typeof Format.Type;

export const ImportMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FULL"),
    Schema_Literal("INCREMENTAL"),
  ]).annotate({ identifier: "ImportMode" }),
);

export type ImportMode = typeof ImportMode.Type;

export const LocalDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(19),
    schemaPattern_9.annotate({ identifier: "LocalDateTime" }),
  ),
);

export type LocalDateTime = typeof LocalDateTime.Type;

export const AutoMLOverrideStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LatencyOptimized"),
    Schema_Literal("AccuracyOptimized"),
  ]).annotate({ identifier: "AutoMLOverrideStrategy" }),
);

export type AutoMLOverrideStrategy = typeof AutoMLOverrideStrategy.Type;

export const EvaluationParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfBacktestWindows: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    BackTestWindowOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "EvaluationParameters" }),
);

export type EvaluationParameters = typeof EvaluationParameters.Type;

export const LongArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(300),
    schemaPattern_4.annotate({ identifier: "LongArn" }),
  ),
);

export type LongArn = typeof LongArn.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Status" }),
  ),
);

export type Status = typeof Status.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof String1.Type;

export const EvaluationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "EvaluationState" }),
  ),
);

export type EvaluationState = typeof EvaluationState.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(3000),
    schemaPattern_11.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const KMSKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_13.annotate({ identifier: "KMSKeyArn" }),
  ),
);

export type KMSKeyArn = typeof KMSKeyArn.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const Month = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("JANUARY"),
    Schema_Literal("FEBRUARY"),
    Schema_Literal("MARCH"),
    Schema_Literal("APRIL"),
    Schema_Literal("MAY"),
    Schema_Literal("JUNE"),
    Schema_Literal("JULY"),
    Schema_Literal("AUGUST"),
    Schema_Literal("SEPTEMBER"),
    Schema_Literal("OCTOBER"),
    Schema_Literal("NOVEMBER"),
    Schema_Literal("DECEMBER"),
  ]).annotate({ identifier: "Month" }),
);

export type Month = typeof Month.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MONDAY"),
    Schema_Literal("TUESDAY"),
    Schema_Literal("WEDNESDAY"),
    Schema_Literal("THURSDAY"),
    Schema_Literal("FRIDAY"),
    Schema_Literal("SATURDAY"),
    Schema_Literal("SUNDAY"),
  ]).annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const TimeSeriesGranularity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALL"), Schema_Literal("SPECIFIC")]).annotate({
    identifier: "TimeSeriesGranularity",
  }),
);

export type TimeSeriesGranularity = typeof TimeSeriesGranularity.Type;

export const TimePointGranularity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALL"), Schema_Literal("SPECIFIC")]).annotate({
    identifier: "TimePointGranularity",
  }),
);

export type TimePointGranularity = typeof TimePointGranularity.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_14.annotate({ identifier: "ParameterValue" }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Active"), Schema_Literal("Deleted")]).annotate({
    identifier: "State",
  }),
);

export type State = typeof State.Type;

export const FilterConditionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IS"), Schema_Literal("IS_NOT")]).annotate({
    identifier: "FilterConditionString",
  }),
);

export type FilterConditionString = typeof FilterConditionString.Type;

export const AttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("string"),
    Schema_Literal("integer"),
    Schema_Literal("float"),
    Schema_Literal("timestamp"),
    Schema_Literal("geolocation"),
  ]).annotate({ identifier: "AttributeType" }),
);

export type AttributeType = typeof AttributeType.Type;

export const S3Path = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(7),
    Schema_isMaxCodePoints(4096),
    schemaPattern_15.annotate({ identifier: "S3Path" }),
  ),
);

export type S3Path = typeof S3Path.Type;

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_16.annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Value.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ADD"),
    Schema_Literal("SUBTRACT"),
    Schema_Literal("MULTIPLY"),
    Schema_Literal("DIVIDE"),
  ]).annotate({ identifier: "Operation" }),
);

export type Operation = typeof Operation.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "AttributeValue" }),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("NOT_EQUALS"),
    Schema_Literal("LESS_THAN"),
    Schema_Literal("GREATER_THAN"),
  ]).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const EvaluationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUMMARY"),
    Schema_Literal("COMPUTED"),
  ]).annotate({ identifier: "EvaluationType" }),
);

export type EvaluationType = typeof EvaluationType.Type;

export const Detail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Detail" }),
  ),
);

export type Detail = typeof Detail.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof MetricName.Type;

export const ScalingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Auto"),
    Schema_Literal("Linear"),
    Schema_Literal("Logarithmic"),
    Schema_Literal("ReverseLogarithmic"),
  ]).annotate({ identifier: "ScalingType" }),
);

export type ScalingType = typeof ScalingType.Type;

export const FeaturizationMethodName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("filling").annotate({ identifier: "FeaturizationMethodName" }),
);

export type FeaturizationMethodName = typeof FeaturizationMethodName.Type;

export const WeightedQuantileLoss = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Quantile: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LossValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "WeightedQuantileLoss" }),
);

export type WeightedQuantileLoss = typeof WeightedQuantileLoss.Type;

export const MonitorConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Name,
  }).annotate({ identifier: "MonitorConfig" }),
);

export type MonitorConfig = typeof MonitorConfig.Type;

export const BaselineMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Name),
    Value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BaselineMetric" }),
);

export type BaselineMetric = typeof BaselineMetric.Type;

export const ErrorMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ForecastType: Schema_optionalKey(ForecastType),
    WAPE: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RMSE: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MASE: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MAPE: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ErrorMetric" }),
);

export type ErrorMetric = typeof ErrorMetric.Type;

export const CreateAutoPredictorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PredictorArn: Schema_optionalKey(Arn),
    }),
);

export type CreateAutoPredictorResponse =
  typeof CreateAutoPredictorResponse.Type;

export const CreateDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: Schema_optionalKey(Arn),
  }),
);

export type CreateDatasetResponse = typeof CreateDatasetResponse.Type;

export const CreateDatasetGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetGroupArn: Schema_optionalKey(Arn),
  }),
);

export type CreateDatasetGroupResponse = typeof CreateDatasetGroupResponse.Type;

export const CreateDatasetImportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasetImportJobArn: Schema_optionalKey(Arn),
    }),
);

export type CreateDatasetImportJobResponse =
  typeof CreateDatasetImportJobResponse.Type;

export const CreateExplainabilityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExplainabilityArn: Schema_optionalKey(Arn),
    }),
);

export type CreateExplainabilityResponse =
  typeof CreateExplainabilityResponse.Type;

export const CreateExplainabilityExportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExplainabilityExportArn: Schema_optionalKey(Arn),
    }),
  );

export type CreateExplainabilityExportResponse =
  typeof CreateExplainabilityExportResponse.Type;

export const CreateForecastResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ForecastArn: Schema_optionalKey(Arn),
  }),
);

export type CreateForecastResponse = typeof CreateForecastResponse.Type;

export const CreateForecastExportJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ForecastExportJobArn: Schema_optionalKey(Arn),
    }),
);

export type CreateForecastExportJobResponse =
  typeof CreateForecastExportJobResponse.Type;

export const CreateMonitorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorArn: Schema_optionalKey(Arn),
  }),
);

export type CreateMonitorResponse = typeof CreateMonitorResponse.Type;

export const CreatePredictorResponse = CreateAutoPredictorResponse;

export type CreatePredictorResponse = typeof CreatePredictorResponse.Type;

export const CreatePredictorBacktestExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredictorBacktestExportJobArn: Schema_optionalKey(Arn),
    }),
  );

export type CreatePredictorBacktestExportJobResponse =
  typeof CreatePredictorBacktestExportJobResponse.Type;

export const CreateWhatIfAnalysisResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfAnalysisArn: Schema_optionalKey(Arn),
    }),
);

export type CreateWhatIfAnalysisResponse =
  typeof CreateWhatIfAnalysisResponse.Type;

export const DeleteDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: Arn,
  }),
);

export type DeleteDatasetRequest = typeof DeleteDatasetRequest.Type;

export const DeleteDatasetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetGroupArn: Arn,
  }),
);

export type DeleteDatasetGroupRequest = typeof DeleteDatasetGroupRequest.Type;

export const DeleteDatasetImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasetImportJobArn: Arn,
    }),
);

export type DeleteDatasetImportJobRequest =
  typeof DeleteDatasetImportJobRequest.Type;

export const DeleteExplainabilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExplainabilityArn: Arn,
    }),
);

export type DeleteExplainabilityRequest =
  typeof DeleteExplainabilityRequest.Type;

export const DeleteExplainabilityExportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExplainabilityExportArn: Arn,
    }),
  );

export type DeleteExplainabilityExportRequest =
  typeof DeleteExplainabilityExportRequest.Type;

export const DeleteForecastRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ForecastArn: Arn,
  }),
);

export type DeleteForecastRequest = typeof DeleteForecastRequest.Type;

export const DeleteForecastExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ForecastExportJobArn: Arn,
    }),
);

export type DeleteForecastExportJobRequest =
  typeof DeleteForecastExportJobRequest.Type;

export const DeleteMonitorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorArn: Arn,
  }),
);

export type DeleteMonitorRequest = typeof DeleteMonitorRequest.Type;

export const DeletePredictorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PredictorArn: Arn,
  }),
);

export type DeletePredictorRequest = typeof DeletePredictorRequest.Type;

export const DeletePredictorBacktestExportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredictorBacktestExportJobArn: Arn,
    }),
  );

export type DeletePredictorBacktestExportJobRequest =
  typeof DeletePredictorBacktestExportJobRequest.Type;

export const DeleteResourceTreeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
  }),
);

export type DeleteResourceTreeRequest = typeof DeleteResourceTreeRequest.Type;

export const DeleteWhatIfAnalysisRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfAnalysisArn: Arn,
    }),
);

export type DeleteWhatIfAnalysisRequest =
  typeof DeleteWhatIfAnalysisRequest.Type;

export const DescribeAutoPredictorRequest = DeletePredictorRequest;

export type DescribeAutoPredictorRequest =
  typeof DescribeAutoPredictorRequest.Type;

export const DescribeDatasetRequest = DeleteDatasetRequest;

export type DescribeDatasetRequest = typeof DescribeDatasetRequest.Type;

export const DescribeDatasetGroupRequest = DeleteDatasetGroupRequest;

export type DescribeDatasetGroupRequest =
  typeof DescribeDatasetGroupRequest.Type;

export const DescribeDatasetImportJobRequest = DeleteDatasetImportJobRequest;

export type DescribeDatasetImportJobRequest =
  typeof DescribeDatasetImportJobRequest.Type;

export const DescribeExplainabilityRequest = DeleteExplainabilityRequest;

export type DescribeExplainabilityRequest =
  typeof DescribeExplainabilityRequest.Type;

export const DescribeExplainabilityExportRequest =
  DeleteExplainabilityExportRequest;

export type DescribeExplainabilityExportRequest =
  typeof DescribeExplainabilityExportRequest.Type;

export const DescribeForecastRequest = DeleteForecastRequest;

export type DescribeForecastRequest = typeof DescribeForecastRequest.Type;

export const DescribeForecastExportJobRequest = DeleteForecastExportJobRequest;

export type DescribeForecastExportJobRequest =
  typeof DescribeForecastExportJobRequest.Type;

export const DescribeMonitorRequest = DeleteMonitorRequest;

export type DescribeMonitorRequest = typeof DescribeMonitorRequest.Type;

export const DescribePredictorRequest = DeletePredictorRequest;

export type DescribePredictorRequest = typeof DescribePredictorRequest.Type;

export const DescribePredictorBacktestExportJobRequest =
  DeletePredictorBacktestExportJobRequest;

export type DescribePredictorBacktestExportJobRequest =
  typeof DescribePredictorBacktestExportJobRequest.Type;

export const DescribeWhatIfAnalysisRequest = DeleteWhatIfAnalysisRequest;

export type DescribeWhatIfAnalysisRequest =
  typeof DescribeWhatIfAnalysisRequest.Type;

export const GetAccuracyMetricsRequest = DeletePredictorRequest;

export type GetAccuracyMetricsRequest = typeof GetAccuracyMetricsRequest.Type;

export const ListTagsForResourceRequest = DeleteResourceTreeRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ResumeResourceRequest = DeleteResourceTreeRequest;

export type ResumeResourceRequest = typeof ResumeResourceRequest.Type;

export const StopResourceRequest = DeleteResourceTreeRequest;

export type StopResourceRequest = typeof StopResourceRequest.Type;

export const UpdateDatasetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetGroupArn: Arn,
    DatasetArns: Schema_Array(Arn),
  }),
);

export type UpdateDatasetGroupRequest = typeof UpdateDatasetGroupRequest.Type;

export const DatasetGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetGroupArn: Schema_optionalKey(Arn),
    DatasetGroupName: Schema_optionalKey(Name),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatasetGroupSummary" }),
);

export type DatasetGroupSummary = typeof DatasetGroupSummary.Type;

export const MonitorDataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetImportJobArn: Schema_optionalKey(Arn),
    ForecastArn: Schema_optionalKey(Arn),
    PredictorArn: Schema_optionalKey(Arn),
  }).annotate({ identifier: "MonitorDataSource" }),
);

export type MonitorDataSource = typeof MonitorDataSource.Type;

export const DatasetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: Schema_optionalKey(Arn),
    DatasetName: Schema_optionalKey(Name),
    DatasetType: Schema_optionalKey(DatasetType),
    Domain: Schema_optionalKey(Domain),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatasetSummary" }),
);

export type DatasetSummary = typeof DatasetSummary.Type;

export const CreateWhatIfForecastResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfForecastArn: Schema_optionalKey(LongArn),
    }),
);

export type CreateWhatIfForecastResponse =
  typeof CreateWhatIfForecastResponse.Type;

export const CreateWhatIfForecastExportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WhatIfForecastExportArn: Schema_optionalKey(LongArn),
    }),
  );

export type CreateWhatIfForecastExportResponse =
  typeof CreateWhatIfForecastExportResponse.Type;

export const DeleteWhatIfForecastRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfForecastArn: LongArn,
    }),
);

export type DeleteWhatIfForecastRequest =
  typeof DeleteWhatIfForecastRequest.Type;

export const DeleteWhatIfForecastExportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WhatIfForecastExportArn: LongArn,
    }),
  );

export type DeleteWhatIfForecastExportRequest =
  typeof DeleteWhatIfForecastExportRequest.Type;

export const DescribeWhatIfForecastRequest = DeleteWhatIfForecastRequest;

export type DescribeWhatIfForecastRequest =
  typeof DescribeWhatIfForecastRequest.Type;

export const DescribeWhatIfForecastExportRequest =
  DeleteWhatIfForecastExportRequest;

export type DescribeWhatIfForecastExportRequest =
  typeof DescribeWhatIfForecastExportRequest.Type;

export const DescribeDatasetGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasetGroupName: Schema_optionalKey(Name),
      DatasetGroupArn: Schema_optionalKey(Arn),
      DatasetArns: Schema_optionalKey(Schema_Array(Arn)),
      Domain: Schema_optionalKey(Domain),
      Status: Schema_optionalKey(Status),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DescribeDatasetGroupResponse =
  typeof DescribeDatasetGroupResponse.Type;

export const ExplainabilityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExplainabilityArn: Schema_optionalKey(Arn),
    Status: Schema_optionalKey(Status),
  }).annotate({ identifier: "ExplainabilityInfo" }),
);

export type ExplainabilityInfo = typeof ExplainabilityInfo.Type;

export const MonitorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorArn: Schema_optionalKey(Arn),
    Status: Schema_optionalKey(Status),
  }).annotate({ identifier: "MonitorInfo" }),
);

export type MonitorInfo = typeof MonitorInfo.Type;

export const MonitorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorArn: Schema_optionalKey(Arn),
    MonitorName: Schema_optionalKey(Name),
    ResourceArn: Schema_optionalKey(Arn),
    Status: Schema_optionalKey(Status),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MonitorSummary" }),
);

export type MonitorSummary = typeof MonitorSummary.Type;

export const WhatIfAnalysisSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WhatIfAnalysisArn: Schema_optionalKey(Arn),
    WhatIfAnalysisName: Schema_optionalKey(Name),
    ForecastArn: Schema_optionalKey(Arn),
    Status: Schema_optionalKey(Status),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "WhatIfAnalysisSummary" }),
);

export type WhatIfAnalysisSummary = typeof WhatIfAnalysisSummary.Type;

export const WhatIfForecastSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WhatIfForecastArn: Schema_optionalKey(LongArn),
    WhatIfForecastName: Schema_optionalKey(Name),
    WhatIfAnalysisArn: Schema_optionalKey(Arn),
    Status: Schema_optionalKey(Status),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "WhatIfForecastSummary" }),
);

export type WhatIfForecastSummary = typeof WhatIfForecastSummary.Type;

export const TestWindowSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TestWindowStart: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TestWindowEnd: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(Status),
    Message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TestWindowSummary" }),
);

export type TestWindowSummary = typeof TestWindowSummary.Type;

export const ForecastSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ForecastArn: Schema_optionalKey(Arn),
    ForecastName: Schema_optionalKey(Name),
    PredictorArn: Schema_optionalKey(String1),
    CreatedUsingAutoPredictor: Schema_optionalKey(Schema_Boolean),
    DatasetGroupArn: Schema_optionalKey(String1),
    Status: Schema_optionalKey(Status),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ForecastSummary" }),
);

export type ForecastSummary = typeof ForecastSummary.Type;

export const Statistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    CountDistinct: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    CountNull: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    CountNan: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Min: Schema_optionalKey(String1),
    Max: Schema_optionalKey(String1),
    Avg: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Stddev: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CountLong: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    CountDistinctLong: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    CountNullLong: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    CountNanLong: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "Statistics" }),
);

export type Statistics = typeof Statistics.Type;

export const ListDatasetGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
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
  }),
);

export type ListDatasetGroupsRequest = typeof ListDatasetGroupsRequest.Type;

export const ListDatasetsRequest = ListDatasetGroupsRequest;

export type ListDatasetsRequest = typeof ListDatasetsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const EncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Arn,
    KMSKeyArn: KMSKeyArn,
  }).annotate({ identifier: "EncryptionConfig" }),
);

export type EncryptionConfig = typeof EncryptionConfig.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TimeAlignmentBoundary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Month: Schema_optionalKey(Month),
    DayOfMonth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(28).annotate({
          expected: "a value less than or equal to 28",
        }),
      ),
    ),
    DayOfWeek: Schema_optionalKey(DayOfWeek),
    Hour: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(23).annotate({
          expected: "a value less than or equal to 23",
        }),
      ),
    ),
  }).annotate({ identifier: "TimeAlignmentBoundary" }),
);

export type TimeAlignmentBoundary = typeof TimeAlignmentBoundary.Type;

export const ExplainabilityConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeSeriesGranularity: TimeSeriesGranularity,
    TimePointGranularity: TimePointGranularity,
  }).annotate({ identifier: "ExplainabilityConfig" }),
);

export type ExplainabilityConfig = typeof ExplainabilityConfig.Type;

export const TrainingParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ParameterValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "TrainingParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TrainingParameters = typeof TrainingParameters.Type;

export const FeaturizationMethodParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ParameterValue).check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_10,
        ),
      ).annotate({
        identifier: "FeaturizationMethodParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type FeaturizationMethodParameters =
  typeof FeaturizationMethodParameters.Type;

export const ReferencePredictorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Arn),
    State: Schema_optionalKey(State),
  }).annotate({ identifier: "ReferencePredictorSummary" }),
);

export type ReferencePredictorSummary = typeof ReferencePredictorSummary.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: String1,
    Value: Arn,
    Condition: FilterConditionString,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const SchemaAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Schema_optionalKey(Name),
    AttributeType: Schema_optionalKey(AttributeType),
  }).annotate({ identifier: "SchemaAttribute" }),
);

export type SchemaAttribute = typeof SchemaAttribute.Type;

export const S3Config = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Path: S3Path,
    RoleArn: Arn,
    KMSKeyArn: Schema_optionalKey(KMSKeyArn),
  }).annotate({ identifier: "S3Config" }),
);

export type S3Config = typeof S3Config.Type;

export const SupplementaryFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    Value: Value,
  }).annotate({ identifier: "SupplementaryFeature" }),
);

export type SupplementaryFeature = typeof SupplementaryFeature.Type;

export const Transformations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Value).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
    ).annotate({
      identifier: "Transformations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Transformations = typeof Transformations.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Value).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
    ).annotate({
      identifier: "Configuration",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Configuration = typeof Configuration.Type;

export const CategoricalParameterRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    Values: Schema_Array(Value).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }).annotate({ identifier: "CategoricalParameterRange" }),
);

export type CategoricalParameterRange = typeof CategoricalParameterRange.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Name,
    Operation: Operation,
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const TimeSeriesCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Name,
    AttributeValue: AttributeValue,
    Condition: Condition,
  }).annotate({ identifier: "TimeSeriesCondition" }),
);

export type TimeSeriesCondition = typeof TimeSeriesCondition.Type;

export const PredictorEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Detail: Schema_optionalKey(Detail),
    Datetime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PredictorEvent" }),
);

export type PredictorEvent = typeof PredictorEvent.Type;

export const MetricResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricName: Schema_optionalKey(MetricName),
    MetricValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MetricResult" }),
);

export type MetricResult = typeof MetricResult.Type;

export const ContinuousParameterRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    MaxValue: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    MinValue: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ScalingType: Schema_optionalKey(ScalingType),
  }).annotate({ identifier: "ContinuousParameterRange" }),
);

export type ContinuousParameterRange = typeof ContinuousParameterRange.Type;

export const IntegerParameterRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    MaxValue: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    MinValue: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ScalingType: Schema_optionalKey(ScalingType),
  }).annotate({ identifier: "IntegerParameterRange" }),
);

export type IntegerParameterRange = typeof IntegerParameterRange.Type;

export const PredictorBaseline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaselineMetrics: Schema_optionalKey(Schema_Array(BaselineMetric)),
  }).annotate({ identifier: "PredictorBaseline" }),
);

export type PredictorBaseline = typeof PredictorBaseline.Type;

export const Metrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RMSE: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    WeightedQuantileLosses: Schema_optionalKey(
      Schema_Array(WeightedQuantileLoss),
    ),
    ErrorMetrics: Schema_optionalKey(Schema_Array(ErrorMetric)),
    AverageWeightedQuantileLoss: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Metrics" }),
);

export type Metrics = typeof Metrics.Type;

export const ListDatasetGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetGroups: Schema_optionalKey(Schema_Array(DatasetGroupSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDatasetGroupsResponse = typeof ListDatasetGroupsResponse.Type;

export const ListDatasetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Datasets: Schema_optionalKey(Schema_Array(DatasetSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListDatasetsResponse = typeof ListDatasetsResponse.Type;

export const ListMonitorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Monitors: Schema_optionalKey(Schema_Array(MonitorSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListMonitorsResponse = typeof ListMonitorsResponse.Type;

export const ListWhatIfAnalysesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WhatIfAnalyses: Schema_optionalKey(Schema_Array(WhatIfAnalysisSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListWhatIfAnalysesResponse = typeof ListWhatIfAnalysesResponse.Type;

export const ListWhatIfForecastsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfForecasts: Schema_optionalKey(Schema_Array(WhatIfForecastSummary)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListWhatIfForecastsResponse =
  typeof ListWhatIfForecastsResponse.Type;

export const PredictorExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmArn: Schema_optionalKey(Arn),
    TestWindows: Schema_optionalKey(Schema_Array(TestWindowSummary)),
  }).annotate({ identifier: "PredictorExecution" }),
);

export type PredictorExecution = typeof PredictorExecution.Type;

export const ListForecastsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Forecasts: Schema_optionalKey(Schema_Array(ForecastSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListForecastsResponse = typeof ListForecastsResponse.Type;

export const FieldStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Statistics).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "FieldStatistics",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FieldStatistics = typeof FieldStatistics.Type;

export const CreateDatasetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetGroupName: Name,
    Domain: Domain,
    DatasetArns: Schema_optionalKey(Schema_Array(Arn)),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateDatasetGroupRequest = typeof CreateDatasetGroupRequest.Type;

export const CreateMonitorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Name,
    ResourceArn: Arn,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateMonitorRequest = typeof CreateMonitorRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Arn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ExplainabilitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExplainabilityArn: Schema_optionalKey(Arn),
    ExplainabilityName: Schema_optionalKey(Name),
    ResourceArn: Schema_optionalKey(Arn),
    ExplainabilityConfig: Schema_optionalKey(ExplainabilityConfig),
    Status: Schema_optionalKey(Status),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ExplainabilitySummary" }),
);

export type ExplainabilitySummary = typeof ExplainabilitySummary.Type;

export const FeaturizationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeaturizationMethodName: FeaturizationMethodName,
    FeaturizationMethodParameters: Schema_optionalKey(
      FeaturizationMethodParameters,
    ),
  }).annotate({ identifier: "FeaturizationMethod" }),
);

export type FeaturizationMethod = typeof FeaturizationMethod.Type;

export const PredictorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PredictorArn: Schema_optionalKey(Arn),
    PredictorName: Schema_optionalKey(Name),
    DatasetGroupArn: Schema_optionalKey(Arn),
    IsAutoPredictor: Schema_optionalKey(Schema_Boolean),
    ReferencePredictorSummary: Schema_optionalKey(ReferencePredictorSummary),
    Status: Schema_optionalKey(Status),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PredictorSummary" }),
);

export type PredictorSummary = typeof PredictorSummary.Type;

export const ListDatasetImportJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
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
      Filters: Schema_optionalKey(Schema_Array(Filter)),
    }),
);

export type ListDatasetImportJobsRequest =
  typeof ListDatasetImportJobsRequest.Type;

export const ListExplainabilitiesRequest = ListDatasetImportJobsRequest;

export type ListExplainabilitiesRequest =
  typeof ListExplainabilitiesRequest.Type;

export const ListExplainabilityExportsRequest = ListDatasetImportJobsRequest;

export type ListExplainabilityExportsRequest =
  typeof ListExplainabilityExportsRequest.Type;

export const ListForecastExportJobsRequest = ListDatasetImportJobsRequest;

export type ListForecastExportJobsRequest =
  typeof ListForecastExportJobsRequest.Type;

export const ListForecastsRequest = ListDatasetImportJobsRequest;

export type ListForecastsRequest = typeof ListForecastsRequest.Type;

export const ListMonitorEvaluationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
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
      MonitorArn: Arn,
      Filters: Schema_optionalKey(Schema_Array(Filter)),
    }),
);

export type ListMonitorEvaluationsRequest =
  typeof ListMonitorEvaluationsRequest.Type;

export const ListMonitorsRequest = ListDatasetImportJobsRequest;

export type ListMonitorsRequest = typeof ListMonitorsRequest.Type;

export const ListPredictorBacktestExportJobsRequest =
  ListDatasetImportJobsRequest;

export type ListPredictorBacktestExportJobsRequest =
  typeof ListPredictorBacktestExportJobsRequest.Type;

export const ListPredictorsRequest = ListDatasetImportJobsRequest;

export type ListPredictorsRequest = typeof ListPredictorsRequest.Type;

export const ListWhatIfAnalysesRequest = ListDatasetImportJobsRequest;

export type ListWhatIfAnalysesRequest = typeof ListWhatIfAnalysesRequest.Type;

export const ListWhatIfForecastExportsRequest = ListDatasetImportJobsRequest;

export type ListWhatIfForecastExportsRequest =
  typeof ListWhatIfForecastExportsRequest.Type;

export const ListWhatIfForecastsRequest = ListDatasetImportJobsRequest;

export type ListWhatIfForecastsRequest = typeof ListWhatIfForecastsRequest.Type;

export const Schema1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attributes: Schema_optionalKey(
      Schema_Array(SchemaAttribute).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "Schema" }),
);

export type Schema1 = typeof Schema1.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Config: S3Config,
  }).annotate({ identifier: "DataSource" }),
);

export type DataSource = typeof DataSource.Type;

export const DataDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Config: S3Config,
  }).annotate({ identifier: "DataDestination" }),
);

export type DataDestination = typeof DataDestination.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetGroupArn: Arn,
    SupplementaryFeatures: Schema_optionalKey(
      Schema_Array(SupplementaryFeature).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    ),
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const AttributeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Name,
    Transformations: Transformations,
  }).annotate({ identifier: "AttributeConfig" }),
);

export type AttributeConfig = typeof AttributeConfig.Type;

export const AdditionalDataset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Name,
    Configuration: Schema_optionalKey(Configuration),
  }).annotate({ identifier: "AdditionalDataset" }),
);

export type AdditionalDataset = typeof AdditionalDataset.Type;

export const TimeSeriesTransformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(Action),
    TimeSeriesConditions: Schema_optionalKey(
      Schema_Array(TimeSeriesCondition).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "TimeSeriesTransformation" }),
);

export type TimeSeriesTransformation = typeof TimeSeriesTransformation.Type;

export const PredictorMonitorEvaluation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(Arn),
    MonitorArn: Schema_optionalKey(Arn),
    EvaluationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EvaluationState: Schema_optionalKey(EvaluationState),
    WindowStartDatetime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    WindowEndDatetime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PredictorEvent: Schema_optionalKey(PredictorEvent),
    MonitorDataSource: Schema_optionalKey(MonitorDataSource),
    MetricResults: Schema_optionalKey(Schema_Array(MetricResult)),
    NumItemsEvaluated: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "PredictorMonitorEvaluation" }),
);

export type PredictorMonitorEvaluation = typeof PredictorMonitorEvaluation.Type;

export const ParameterRanges = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CategoricalParameterRanges: Schema_optionalKey(
      Schema_Array(CategoricalParameterRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    ContinuousParameterRanges: Schema_optionalKey(
      Schema_Array(ContinuousParameterRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    IntegerParameterRanges: Schema_optionalKey(
      Schema_Array(IntegerParameterRange).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
  }).annotate({ identifier: "ParameterRanges" }),
);

export type ParameterRanges = typeof ParameterRanges.Type;

export const Baseline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PredictorBaseline: Schema_optionalKey(PredictorBaseline),
  }).annotate({ identifier: "Baseline" }),
);

export type Baseline = typeof Baseline.Type;

export const WindowSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TestWindowStart: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TestWindowEnd: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ItemCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EvaluationType: Schema_optionalKey(EvaluationType),
    Metrics: Schema_optionalKey(Metrics),
  }).annotate({ identifier: "WindowSummary" }),
);

export type WindowSummary = typeof WindowSummary.Type;

export const PredictorExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PredictorExecutions: Schema_optionalKey(
      Schema_Array(PredictorExecution).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "PredictorExecutionDetails" }),
);

export type PredictorExecutionDetails = typeof PredictorExecutionDetails.Type;

export const ListExplainabilitiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Explainabilities: Schema_optionalKey(Schema_Array(ExplainabilitySummary)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListExplainabilitiesResponse =
  typeof ListExplainabilitiesResponse.Type;

export const Featurization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeName: Name,
    FeaturizationPipeline: Schema_optionalKey(
      Schema_Array(FeaturizationMethod).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "Featurization" }),
);

export type Featurization = typeof Featurization.Type;

export const ListPredictorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Predictors: Schema_optionalKey(Schema_Array(PredictorSummary)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListPredictorsResponse = typeof ListPredictorsResponse.Type;

export const CreateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: Name,
    Domain: Domain,
    DatasetType: DatasetType,
    DataFrequency: Schema_optionalKey(Frequency),
    Schema: Schema1,
    EncryptionConfig: Schema_optionalKey(EncryptionConfig),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateDatasetRequest = typeof CreateDatasetRequest.Type;

export const DescribeDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: Schema_optionalKey(Arn),
    DatasetName: Schema_optionalKey(Name),
    Domain: Schema_optionalKey(Domain),
    DatasetType: Schema_optionalKey(DatasetType),
    DataFrequency: Schema_optionalKey(Frequency),
    Schema: Schema_optionalKey(Schema1),
    EncryptionConfig: Schema_optionalKey(EncryptionConfig),
    Status: Schema_optionalKey(Status),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribeDatasetResponse = typeof DescribeDatasetResponse.Type;

export const TimeSeriesReplacementsDataSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3Config: S3Config,
      Schema: Schema1,
      Format: Schema_optionalKey(Format),
      TimestampFormat: Schema_optionalKey(TimestampFormat),
    }).annotate({ identifier: "TimeSeriesReplacementsDataSource" }),
  );

export type TimeSeriesReplacementsDataSource =
  typeof TimeSeriesReplacementsDataSource.Type;

export const CreateDatasetImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasetImportJobName: Name,
      DatasetArn: Arn,
      DataSource: DataSource,
      TimestampFormat: Schema_optionalKey(TimestampFormat),
      TimeZone: Schema_optionalKey(TimeZone),
      UseGeolocationForTimeZone: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      GeolocationFormat: Schema_optionalKey(GeolocationFormat),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      Format: Schema_optionalKey(Format),
      ImportMode: Schema_optionalKey(ImportMode),
    }),
);

export type CreateDatasetImportJobRequest =
  typeof CreateDatasetImportJobRequest.Type;

export const CreateExplainabilityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExplainabilityName: Name,
      ResourceArn: Arn,
      ExplainabilityConfig: ExplainabilityConfig,
      DataSource: Schema_optionalKey(DataSource),
      Schema: Schema_optionalKey(Schema1),
      EnableVisualization: Schema_optionalKey(Schema_Boolean),
      StartDateTime: Schema_optionalKey(LocalDateTime),
      EndDateTime: Schema_optionalKey(LocalDateTime),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateExplainabilityRequest =
  typeof CreateExplainabilityRequest.Type;

export const DescribeDatasetImportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DatasetImportJobName: Schema_optionalKey(Name),
      DatasetImportJobArn: Schema_optionalKey(Arn),
      DatasetArn: Schema_optionalKey(Arn),
      TimestampFormat: Schema_optionalKey(TimestampFormat),
      TimeZone: Schema_optionalKey(TimeZone),
      UseGeolocationForTimeZone: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      GeolocationFormat: Schema_optionalKey(GeolocationFormat),
      DataSource: Schema_optionalKey(DataSource),
      EstimatedTimeRemainingInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      FieldStatistics: Schema_optionalKey(FieldStatistics),
      DataSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: Schema_optionalKey(Status),
      Message: Schema_optionalKey(Schema_String),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Format: Schema_optionalKey(Format),
      ImportMode: Schema_optionalKey(ImportMode),
    }),
  );

export type DescribeDatasetImportJobResponse =
  typeof DescribeDatasetImportJobResponse.Type;

export const DescribeExplainabilityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExplainabilityArn: Schema_optionalKey(Arn),
      ExplainabilityName: Schema_optionalKey(Name),
      ResourceArn: Schema_optionalKey(Arn),
      ExplainabilityConfig: Schema_optionalKey(ExplainabilityConfig),
      EnableVisualization: Schema_optionalKey(Schema_Boolean),
      DataSource: Schema_optionalKey(DataSource),
      Schema: Schema_optionalKey(Schema1),
      StartDateTime: Schema_optionalKey(LocalDateTime),
      EndDateTime: Schema_optionalKey(LocalDateTime),
      EstimatedTimeRemainingInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      Message: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Status),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DescribeExplainabilityResponse =
  typeof DescribeExplainabilityResponse.Type;

export const DatasetImportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetImportJobArn: Schema_optionalKey(Arn),
    DatasetImportJobName: Schema_optionalKey(Name),
    DataSource: Schema_optionalKey(DataSource),
    Status: Schema_optionalKey(Status),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImportMode: Schema_optionalKey(ImportMode),
  }).annotate({ identifier: "DatasetImportJobSummary" }),
);

export type DatasetImportJobSummary = typeof DatasetImportJobSummary.Type;

export const TimeSeriesIdentifiers = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataSource: Schema_optionalKey(DataSource),
    Schema: Schema_optionalKey(Schema1),
    Format: Schema_optionalKey(Format),
  }).annotate({ identifier: "TimeSeriesIdentifiers" }),
);

export type TimeSeriesIdentifiers = typeof TimeSeriesIdentifiers.Type;

export const CreateExplainabilityExportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExplainabilityExportName: Name,
      ExplainabilityArn: Arn,
      Destination: DataDestination,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      Format: Schema_optionalKey(Format),
    }),
  );

export type CreateExplainabilityExportRequest =
  typeof CreateExplainabilityExportRequest.Type;

export const CreateForecastExportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ForecastExportJobName: Name,
      ForecastArn: Arn,
      Destination: DataDestination,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      Format: Schema_optionalKey(Format),
    }),
);

export type CreateForecastExportJobRequest =
  typeof CreateForecastExportJobRequest.Type;

export const CreatePredictorBacktestExportJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredictorBacktestExportJobName: Name,
      PredictorArn: Arn,
      Destination: DataDestination,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      Format: Schema_optionalKey(Format),
    }),
  );

export type CreatePredictorBacktestExportJobRequest =
  typeof CreatePredictorBacktestExportJobRequest.Type;

export const CreateWhatIfForecastExportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WhatIfForecastExportName: Name,
      WhatIfForecastArns: Schema_Array(LongArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
      Destination: DataDestination,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
      Format: Schema_optionalKey(Format),
    }),
  );

export type CreateWhatIfForecastExportRequest =
  typeof CreateWhatIfForecastExportRequest.Type;

export const DescribeExplainabilityExportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExplainabilityExportArn: Schema_optionalKey(Arn),
      ExplainabilityExportName: Schema_optionalKey(Name),
      ExplainabilityArn: Schema_optionalKey(Arn),
      Destination: Schema_optionalKey(DataDestination),
      Message: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Status),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Format: Schema_optionalKey(Format),
    }),
  );

export type DescribeExplainabilityExportResponse =
  typeof DescribeExplainabilityExportResponse.Type;

export const DescribeForecastExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ForecastExportJobArn: Schema_optionalKey(Arn),
      ForecastExportJobName: Schema_optionalKey(Name),
      ForecastArn: Schema_optionalKey(Arn),
      Destination: Schema_optionalKey(DataDestination),
      Message: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Status),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Format: Schema_optionalKey(Format),
    }),
  );

export type DescribeForecastExportJobResponse =
  typeof DescribeForecastExportJobResponse.Type;

export const DescribePredictorBacktestExportJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredictorBacktestExportJobArn: Schema_optionalKey(Arn),
      PredictorBacktestExportJobName: Schema_optionalKey(Name),
      PredictorArn: Schema_optionalKey(Arn),
      Destination: Schema_optionalKey(DataDestination),
      Message: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Status),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Format: Schema_optionalKey(Format),
    }),
  );

export type DescribePredictorBacktestExportJobResponse =
  typeof DescribePredictorBacktestExportJobResponse.Type;

export const DescribeWhatIfForecastExportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WhatIfForecastExportArn: Schema_optionalKey(LongArn),
      WhatIfForecastExportName: Schema_optionalKey(Name),
      WhatIfForecastArns: Schema_optionalKey(Schema_Array(LongArn)),
      Destination: Schema_optionalKey(DataDestination),
      Message: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(Status),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EstimatedTimeRemainingInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Format: Schema_optionalKey(Format),
    }),
  );

export type DescribeWhatIfForecastExportResponse =
  typeof DescribeWhatIfForecastExportResponse.Type;

export const ExplainabilityExportSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExplainabilityExportArn: Schema_optionalKey(Arn),
      ExplainabilityExportName: Schema_optionalKey(Name),
      Destination: Schema_optionalKey(DataDestination),
      Status: Schema_optionalKey(Status),
      Message: Schema_optionalKey(Schema_String),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ExplainabilityExportSummary" }),
);

export type ExplainabilityExportSummary =
  typeof ExplainabilityExportSummary.Type;

export const ForecastExportJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ForecastExportJobArn: Schema_optionalKey(Arn),
    ForecastExportJobName: Schema_optionalKey(Name),
    Destination: Schema_optionalKey(DataDestination),
    Status: Schema_optionalKey(Status),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ForecastExportJobSummary" }),
);

export type ForecastExportJobSummary = typeof ForecastExportJobSummary.Type;

export const PredictorBacktestExportJobSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredictorBacktestExportJobArn: Schema_optionalKey(Arn),
      PredictorBacktestExportJobName: Schema_optionalKey(Name),
      Destination: Schema_optionalKey(DataDestination),
      Status: Schema_optionalKey(Status),
      Message: Schema_optionalKey(Schema_String),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "PredictorBacktestExportJobSummary" }),
  );

export type PredictorBacktestExportJobSummary =
  typeof PredictorBacktestExportJobSummary.Type;

export const WhatIfForecastExportSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfForecastExportArn: Schema_optionalKey(LongArn),
      WhatIfForecastArns: Schema_optionalKey(
        Schema_Array(LongArn).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
      WhatIfForecastExportName: Schema_optionalKey(Name),
      Destination: Schema_optionalKey(DataDestination),
      Status: Schema_optionalKey(Status),
      Message: Schema_optionalKey(Schema_String),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "WhatIfForecastExportSummary" }),
);

export type WhatIfForecastExportSummary =
  typeof WhatIfForecastExportSummary.Type;

export const DataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetGroupArn: Arn,
    AttributeConfigs: Schema_optionalKey(
      Schema_Array(AttributeConfig).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
    AdditionalDatasets: Schema_optionalKey(
      Schema_Array(AdditionalDataset).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    ),
  }).annotate({ identifier: "DataConfig" }),
);

export type DataConfig = typeof DataConfig.Type;

export const ListMonitorEvaluationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      PredictorMonitorEvaluations: Schema_optionalKey(
        Schema_Array(PredictorMonitorEvaluation),
      ),
    }),
);

export type ListMonitorEvaluationsResponse =
  typeof ListMonitorEvaluationsResponse.Type;

export const HyperParameterTuningJobConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterRanges: Schema_optionalKey(ParameterRanges),
    }).annotate({ identifier: "HyperParameterTuningJobConfig" }),
);

export type HyperParameterTuningJobConfig =
  typeof HyperParameterTuningJobConfig.Type;

export const DescribeMonitorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_optionalKey(Name),
    MonitorArn: Schema_optionalKey(Arn),
    ResourceArn: Schema_optionalKey(Arn),
    Status: Schema_optionalKey(Status),
    LastEvaluationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastEvaluationState: Schema_optionalKey(EvaluationState),
    Baseline: Schema_optionalKey(Baseline),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EstimatedEvaluationTimeRemainingInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type DescribeMonitorResponse = typeof DescribeMonitorResponse.Type;

export const EvaluationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AlgorithmArn: Schema_optionalKey(Arn),
    TestWindows: Schema_optionalKey(Schema_Array(WindowSummary)),
  }).annotate({ identifier: "EvaluationResult" }),
);

export type EvaluationResult = typeof EvaluationResult.Type;

export const FeaturizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ForecastFrequency: Frequency,
    ForecastDimensions: Schema_optionalKey(
      Schema_Array(Name).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    ),
    Featurizations: Schema_optionalKey(
      Schema_Array(Featurization).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "FeaturizationConfig" }),
);

export type FeaturizationConfig = typeof FeaturizationConfig.Type;

export const CreateWhatIfForecastRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfForecastName: Name,
      WhatIfAnalysisArn: Arn,
      TimeSeriesTransformations: Schema_optionalKey(
        Schema_Array(TimeSeriesTransformation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
        ),
      ),
      TimeSeriesReplacementsDataSource: Schema_optionalKey(
        TimeSeriesReplacementsDataSource,
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateWhatIfForecastRequest =
  typeof CreateWhatIfForecastRequest.Type;

export const DescribeWhatIfForecastResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfForecastName: Schema_optionalKey(Name),
      WhatIfForecastArn: Schema_optionalKey(LongArn),
      WhatIfAnalysisArn: Schema_optionalKey(Arn),
      EstimatedTimeRemainingInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      Status: Schema_optionalKey(String1),
      Message: Schema_optionalKey(Schema_String),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TimeSeriesTransformations: Schema_optionalKey(
        Schema_Array(TimeSeriesTransformation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(30),
        ),
      ),
      TimeSeriesReplacementsDataSource: Schema_optionalKey(
        TimeSeriesReplacementsDataSource,
      ),
      ForecastTypes: Schema_optionalKey(
        Schema_Array(ForecastType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
    }),
);

export type DescribeWhatIfForecastResponse =
  typeof DescribeWhatIfForecastResponse.Type;

export const ListDatasetImportJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasetImportJobs: Schema_optionalKey(
        Schema_Array(DatasetImportJobSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListDatasetImportJobsResponse =
  typeof ListDatasetImportJobsResponse.Type;

export const TimeSeriesSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeSeriesIdentifiers: Schema_optionalKey(TimeSeriesIdentifiers),
  }).annotate({ identifier: "TimeSeriesSelector" }),
);

export type TimeSeriesSelector = typeof TimeSeriesSelector.Type;

export const ListExplainabilityExportsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExplainabilityExports: Schema_optionalKey(
        Schema_Array(ExplainabilityExportSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListExplainabilityExportsResponse =
  typeof ListExplainabilityExportsResponse.Type;

export const ListForecastExportJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ForecastExportJobs: Schema_optionalKey(
        Schema_Array(ForecastExportJobSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListForecastExportJobsResponse =
  typeof ListForecastExportJobsResponse.Type;

export const ListPredictorBacktestExportJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PredictorBacktestExportJobs: Schema_optionalKey(
        Schema_Array(PredictorBacktestExportJobSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListPredictorBacktestExportJobsResponse =
  typeof ListPredictorBacktestExportJobsResponse.Type;

export const ListWhatIfForecastExportsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WhatIfForecastExports: Schema_optionalKey(
        Schema_Array(WhatIfForecastExportSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListWhatIfForecastExportsResponse =
  typeof ListWhatIfForecastExportsResponse.Type;

export const CreateAutoPredictorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PredictorName: Name,
    ForecastHorizon: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ForecastTypes: Schema_optionalKey(
      Schema_Array(ForecastType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    ForecastDimensions: Schema_optionalKey(
      Schema_Array(Name).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    ),
    ForecastFrequency: Schema_optionalKey(Frequency),
    DataConfig: Schema_optionalKey(DataConfig),
    EncryptionConfig: Schema_optionalKey(EncryptionConfig),
    ReferencePredictorArn: Schema_optionalKey(Arn),
    OptimizationMetric: Schema_optionalKey(OptimizationMetric),
    ExplainPredictor: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    MonitorConfig: Schema_optionalKey(MonitorConfig),
    TimeAlignmentBoundary: Schema_optionalKey(TimeAlignmentBoundary),
  }),
);

export type CreateAutoPredictorRequest = typeof CreateAutoPredictorRequest.Type;

export const DescribeAutoPredictorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PredictorArn: Schema_optionalKey(Arn),
      PredictorName: Schema_optionalKey(Name),
      ForecastHorizon: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      ForecastTypes: Schema_optionalKey(
        Schema_Array(ForecastType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(20),
        ),
      ),
      ForecastFrequency: Schema_optionalKey(Frequency),
      ForecastDimensions: Schema_optionalKey(
        Schema_Array(Name).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
      DatasetImportJobArns: Schema_optionalKey(Schema_Array(Arn)),
      DataConfig: Schema_optionalKey(DataConfig),
      EncryptionConfig: Schema_optionalKey(EncryptionConfig),
      ReferencePredictorSummary: Schema_optionalKey(ReferencePredictorSummary),
      EstimatedTimeRemainingInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      Status: Schema_optionalKey(Status),
      Message: Schema_optionalKey(Schema_String),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      OptimizationMetric: Schema_optionalKey(OptimizationMetric),
      ExplainabilityInfo: Schema_optionalKey(ExplainabilityInfo),
      MonitorInfo: Schema_optionalKey(MonitorInfo),
      TimeAlignmentBoundary: Schema_optionalKey(TimeAlignmentBoundary),
    }),
);

export type DescribeAutoPredictorResponse =
  typeof DescribeAutoPredictorResponse.Type;

export const GetAccuracyMetricsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PredictorEvaluationResults: Schema_optionalKey(
      Schema_Array(EvaluationResult),
    ),
    IsAutoPredictor: Schema_optionalKey(Schema_Boolean),
    AutoMLOverrideStrategy: Schema_optionalKey(AutoMLOverrideStrategy),
    OptimizationMetric: Schema_optionalKey(OptimizationMetric),
  }),
);

export type GetAccuracyMetricsResponse = typeof GetAccuracyMetricsResponse.Type;

export const CreatePredictorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PredictorName: Name,
    AlgorithmArn: Schema_optionalKey(Arn),
    ForecastHorizon: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    ForecastTypes: Schema_optionalKey(
      Schema_Array(ForecastType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    PerformAutoML: Schema_optionalKey(Schema_Boolean),
    AutoMLOverrideStrategy: Schema_optionalKey(AutoMLOverrideStrategy),
    PerformHPO: Schema_optionalKey(Schema_Boolean),
    TrainingParameters: Schema_optionalKey(TrainingParameters),
    EvaluationParameters: Schema_optionalKey(EvaluationParameters),
    HPOConfig: Schema_optionalKey(HyperParameterTuningJobConfig),
    InputDataConfig: InputDataConfig,
    FeaturizationConfig: FeaturizationConfig,
    EncryptionConfig: Schema_optionalKey(EncryptionConfig),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    OptimizationMetric: Schema_optionalKey(OptimizationMetric),
  }),
);

export type CreatePredictorRequest = typeof CreatePredictorRequest.Type;

export const DescribePredictorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PredictorArn: Schema_optionalKey(Name),
    PredictorName: Schema_optionalKey(Name),
    AlgorithmArn: Schema_optionalKey(Arn),
    AutoMLAlgorithmArns: Schema_optionalKey(Schema_Array(Arn)),
    ForecastHorizon: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ForecastTypes: Schema_optionalKey(
      Schema_Array(ForecastType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    PerformAutoML: Schema_optionalKey(Schema_Boolean),
    AutoMLOverrideStrategy: Schema_optionalKey(AutoMLOverrideStrategy),
    PerformHPO: Schema_optionalKey(Schema_Boolean),
    TrainingParameters: Schema_optionalKey(TrainingParameters),
    EvaluationParameters: Schema_optionalKey(EvaluationParameters),
    HPOConfig: Schema_optionalKey(HyperParameterTuningJobConfig),
    InputDataConfig: Schema_optionalKey(InputDataConfig),
    FeaturizationConfig: Schema_optionalKey(FeaturizationConfig),
    EncryptionConfig: Schema_optionalKey(EncryptionConfig),
    PredictorExecutionDetails: Schema_optionalKey(PredictorExecutionDetails),
    EstimatedTimeRemainingInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    IsAutoPredictor: Schema_optionalKey(Schema_Boolean),
    DatasetImportJobArns: Schema_optionalKey(Schema_Array(Arn)),
    Status: Schema_optionalKey(Status),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OptimizationMetric: Schema_optionalKey(OptimizationMetric),
  }),
);

export type DescribePredictorResponse = typeof DescribePredictorResponse.Type;

export const CreateForecastRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ForecastName: Name,
    PredictorArn: Arn,
    ForecastTypes: Schema_optionalKey(
      Schema_Array(ForecastType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    TimeSeriesSelector: Schema_optionalKey(TimeSeriesSelector),
  }),
);

export type CreateForecastRequest = typeof CreateForecastRequest.Type;

export const CreateWhatIfAnalysisRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfAnalysisName: Name,
      ForecastArn: Arn,
      TimeSeriesSelector: Schema_optionalKey(TimeSeriesSelector),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateWhatIfAnalysisRequest =
  typeof CreateWhatIfAnalysisRequest.Type;

export const DescribeForecastResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ForecastArn: Schema_optionalKey(Arn),
    ForecastName: Schema_optionalKey(Name),
    ForecastTypes: Schema_optionalKey(
      Schema_Array(ForecastType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    ),
    PredictorArn: Schema_optionalKey(Arn),
    DatasetGroupArn: Schema_optionalKey(Arn),
    EstimatedTimeRemainingInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Status: Schema_optionalKey(String1),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModificationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TimeSeriesSelector: Schema_optionalKey(TimeSeriesSelector),
  }),
);

export type DescribeForecastResponse = typeof DescribeForecastResponse.Type;

export const DescribeWhatIfAnalysisResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      WhatIfAnalysisName: Schema_optionalKey(Name),
      WhatIfAnalysisArn: Schema_optionalKey(Arn),
      ForecastArn: Schema_optionalKey(Arn),
      EstimatedTimeRemainingInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      Status: Schema_optionalKey(String1),
      Message: Schema_optionalKey(Schema_String),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModificationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TimeSeriesSelector: Schema_optionalKey(TimeSeriesSelector),
    }),
);

export type DescribeWhatIfAnalysisResponse =
  typeof DescribeWhatIfAnalysisResponse.Type;
