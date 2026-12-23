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
  Json,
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
  isPattern(new globalThis.RegExp("^[^:]", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(default|arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\\d{12}:key\\/[a-f0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_./:%()+-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,64}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^default$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{M}\\p{N}\\p{P}\\p{S}\\p{Zs}]+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x00-\\x7F]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[0-9A-Za-z][-._0-9A-Za-z]{0,126}[0-9A-Za-z]$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

export const KmsAccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type KmsAccessDeniedException = typeof KmsAccessDeniedException.Type;

export const KmsKeyDisabledException = KmsAccessDeniedException;

export type KmsKeyDisabledException = typeof KmsKeyDisabledException.Type;

export const KmsKeyNotFoundException = KmsAccessDeniedException;

export type KmsKeyNotFoundException = typeof KmsKeyNotFoundException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(Schema_String),
    ResourceId: optionalKey(Schema_String),
    Message: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InvalidParameterCombinationException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      message: optionalKey(Schema_String),
    }),
  );

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationException.Type;

export const InvalidParameterValueException =
  InvalidParameterCombinationException;

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const MissingRequiredParameterException =
  InvalidParameterCombinationException;

export type MissingRequiredParameterException =
  typeof MissingRequiredParameterException.Type;

export const InternalServiceFault = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type InternalServiceFault = typeof InternalServiceFault.Type;

export const DeleteDashboardsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardNames: Schema_Array(Schema_String),
  }),
);

export type DeleteDashboardsInput = typeof DeleteDashboardsInput.Type;

export const DescribeInsightRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  }),
);

export type DescribeInsightRulesInput = typeof DescribeInsightRulesInput.Type;

export const LimitExceededException = InternalServiceFault;

export type LimitExceededException = typeof LimitExceededException.Type;

export const GetDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardName: Schema_String,
  }),
);

export type GetDashboardInput = typeof GetDashboardInput.Type;

export const GetDashboardOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardArn: optionalKey(Schema_String),
    DashboardBody: optionalKey(Schema_String),
    DashboardName: optionalKey(Schema_String),
  }),
);

export type GetDashboardOutput = typeof GetDashboardOutput.Type;

export const DashboardNotFoundError = InvalidParameterCombinationException;

export type DashboardNotFoundError = typeof DashboardNotFoundError.Type;

export const GetMetricWidgetImageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricWidget: Schema_String,
    OutputFormat: optionalKey(Schema_String),
  }),
);

export type GetMetricWidgetImageInput = typeof GetMetricWidgetImageInput.Type;

export const GetMetricWidgetImageOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricWidgetImage: optionalKey(Schema_String),
  }),
);

export type GetMetricWidgetImageOutput = typeof GetMetricWidgetImageOutput.Type;

export const GetOTelEnrichmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetOTelEnrichmentInput = typeof GetOTelEnrichmentInput.Type;

export const ListDashboardsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardNamePrefix: optionalKey(Schema_String),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListDashboardsInput = typeof ListDashboardsInput.Type;

export const ListMetricStreamsInput = DescribeInsightRulesInput;

export type ListMetricStreamsInput = typeof ListMetricStreamsInput.Type;

export const ConcurrentModificationException = InternalServiceFault;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const ValidationException = InvalidParameterCombinationException;

export type ValidationException = typeof ValidationException.Type;

export const StopOTelEnrichmentInput = GetOTelEnrichmentInput;

export type StopOTelEnrichmentInput = typeof StopOTelEnrichmentInput.Type;

export const DatasetIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_3.annotate({ identifier: "DatasetIdentifier" }),
  ),
);

export type DatasetIdentifier = typeof DatasetIdentifier.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_5.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "Name" }),
  ),
);

export type Name = typeof Name.Type;

export const AlarmName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "AlarmName" }),
  ),
);

export type AlarmName = typeof AlarmName.Type;

export const AnomalyDetectorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "AnomalyDetectorId" }),
  ),
);

export type AnomalyDetectorId = typeof AnomalyDetectorId.Type;

export const InsightRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "InsightRuleName" }),
  ),
);

export type InsightRuleName = typeof InsightRuleName.Type;

export const PartialFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailureResource: optionalKey(Schema_String),
    ExceptionType: optionalKey(Schema_String),
    FailureCode: optionalKey(Schema_String),
    FailureDescription: optionalKey(Schema_String),
  }).annotate({ identifier: "PartialFailure" }),
);

export type PartialFailure = typeof PartialFailure.Type;

export const DefinitionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "DefinitionId" }),
  ),
);

export type DefinitionId = typeof DefinitionId.Type;

export const MetricStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "MetricStreamName" }),
  ),
);

export type MetricStreamName = typeof MetricStreamName.Type;

export const ContributorId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16).annotate({ identifier: "ContributorId" }),
  ),
);

export type ContributorId = typeof ContributorId.Type;

export const AlarmType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CompositeAlarm"),
    Literal("MetricAlarm"),
    Literal("LogAlarm"),
  ]).annotate({ identifier: "AlarmType" }),
);

export type AlarmType = typeof AlarmType.Type;

export const HistoryItemType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ConfigurationUpdate"),
    Literal("StateUpdate"),
    Literal("Action"),
    Literal("AlarmContributorStateUpdate"),
    Literal("AlarmContributorAction"),
  ]).annotate({ identifier: "HistoryItemType" }),
);

export type HistoryItemType = typeof HistoryItemType.Type;

export const ScanBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TimestampDescending"),
    Literal("TimestampAscending"),
  ]).annotate({ identifier: "ScanBy" }),
);

export type ScanBy = typeof ScanBy.Type;

export const AlarmNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "AlarmNamePrefix" }),
  ),
);

export type AlarmNamePrefix = typeof AlarmNamePrefix.Type;

export const StateValue = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OK"),
    Literal("ALARM"),
    Literal("INSUFFICIENT_DATA"),
  ]).annotate({ identifier: "StateValue" }),
);

export type StateValue = typeof StateValue.Type;

export const ActionPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ActionPrefix" }),
  ),
);

export type ActionPrefix = typeof ActionPrefix.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof MetricName.Type;

export const Namespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "Namespace" }),
  ),
);

export type Namespace = typeof Namespace.Type;

export const Statistic = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SampleCount"),
    Literal("Average"),
    Literal("Sum"),
    Literal("Minimum"),
    Literal("Maximum"),
  ]).annotate({ identifier: "Statistic" }),
);

export type Statistic = typeof Statistic.Type;

export const StandardUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Seconds"),
    Literal("Microseconds"),
    Literal("Milliseconds"),
    Literal("Bytes"),
    Literal("Kilobytes"),
    Literal("Megabytes"),
    Literal("Gigabytes"),
    Literal("Terabytes"),
    Literal("Bits"),
    Literal("Kilobits"),
    Literal("Megabits"),
    Literal("Gigabits"),
    Literal("Terabits"),
    Literal("Percent"),
    Literal("Count"),
    Literal("Bytes/Second"),
    Literal("Kilobytes/Second"),
    Literal("Megabytes/Second"),
    Literal("Gigabytes/Second"),
    Literal("Terabytes/Second"),
    Literal("Bits/Second"),
    Literal("Kilobits/Second"),
    Literal("Megabits/Second"),
    Literal("Gigabits/Second"),
    Literal("Terabits/Second"),
    Literal("Count/Second"),
    Literal("None"),
  ]).annotate({ identifier: "StandardUnit" }),
);

export type StandardUnit = typeof StandardUnit.Type;

export const AnomalyDetectorType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SINGLE_METRIC"), Literal("METRIC_MATH")]).annotate({
    identifier: "AnomalyDetectorType",
  }),
);

export type AnomalyDetectorType = typeof AnomalyDetectorType.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const AlarmDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "AlarmDescription" }),
  ),
);

export type AlarmDescription = typeof AlarmDescription.Type;

export const AlarmMuteRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SCHEDULED"), Literal("ACTIVE"), Literal("EXPIRED")]).annotate(
    { identifier: "AlarmMuteRuleStatus" },
  ),
);

export type AlarmMuteRuleStatus = typeof AlarmMuteRuleStatus.Type;

export const DatasetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(7),
    isMaxCodePoints(7),
    schemaPattern_9.annotate({ identifier: "DatasetId" }),
  ),
);

export type DatasetId = typeof DatasetId.Type;

export const DatasetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "DatasetArn" }),
  ),
);

export type DatasetArn = typeof DatasetArn.Type;

export const InsightRuleMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_7.annotate({ identifier: "InsightRuleMetricName" }),
  ),
);

export type InsightRuleMetricName = typeof InsightRuleMetricName.Type;

export const InsightRuleOrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_7.annotate({ identifier: "InsightRuleOrderBy" }),
  ),
);

export type InsightRuleOrderBy = typeof InsightRuleOrderBy.Type;

export const InsightRuleMetricDatapoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UniqueContributors: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxContributorValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SampleCount: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Average: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Sum: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Minimum: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Maximum: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "InsightRuleMetricDatapoint" }),
);

export type InsightRuleMetricDatapoint = typeof InsightRuleMetricDatapoint.Type;

export const LabelOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timezone: optionalKey(Schema_String),
  }).annotate({ identifier: "LabelOptions" }),
);

export type LabelOptions = typeof LabelOptions.Type;

export const MessageData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "MessageData" }),
);

export type MessageData = typeof MessageData.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const DefinitionPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "DefinitionPath" }),
  ),
);

export type DefinitionPath = typeof DefinitionPath.Type;

export const MetricExpressionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(65536).annotate({ identifier: "MetricExpressionString" }),
  ),
);

export type MetricExpressionString = typeof MetricExpressionString.Type;

export const QueryType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PROMQL"), Literal("SQL"), Literal("METRIC_MATH")]).annotate({
    identifier: "QueryType",
  }),
);

export type QueryType = typeof QueryType.Type;

export const MetricStreamOutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("json"),
    Literal("opentelemetry0.7"),
    Literal("opentelemetry1.0"),
  ]).annotate({ identifier: "MetricStreamOutputFormat" }),
);

export type MetricStreamOutputFormat = typeof MetricStreamOutputFormat.Type;

export const OTelEnrichmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Running"), Literal("Stopped")]).annotate({
    identifier: "OTelEnrichmentStatus",
  }),
);

export type OTelEnrichmentStatus = typeof OTelEnrichmentStatus.Type;

export const DashboardEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardName: optionalKey(Schema_String),
    DashboardArn: optionalKey(Schema_String),
    LastModified: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Size: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "DashboardEntry" }),
);

export type DashboardEntry = typeof DashboardEntry.Type;

export const MetricDataQueryDefinitionNextToken =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_12.annotate({
        identifier: "MetricDataQueryDefinitionNextToken",
      }),
    ),
  );

export type MetricDataQueryDefinitionNextToken =
  typeof MetricDataQueryDefinitionNextToken.Type;

export const RecentlyActive = /* @__PURE__ */ initializeSchema(() =>
  Literal("PT3H").annotate({ identifier: "RecentlyActive" }),
);

export type RecentlyActive = typeof RecentlyActive.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const MetricCharacteristics = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PeriodicSpikes: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "MetricCharacteristics" }),
);

export type MetricCharacteristics = typeof MetricCharacteristics.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const AlarmRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10240).annotate({ identifier: "AlarmRule" }),
  ),
);

export type AlarmRule = typeof AlarmRule.Type;

export const AlarmArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1600).annotate({ identifier: "AlarmArn" }),
  ),
);

export type AlarmArn = typeof AlarmArn.Type;

export const DashboardValidationMessage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataPath: optionalKey(Schema_String),
    Message: optionalKey(Schema_String),
  }).annotate({ identifier: "DashboardValidationMessage" }),
);

export type DashboardValidationMessage = typeof DashboardValidationMessage.Type;

export const InsightRuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_7.annotate({ identifier: "InsightRuleState" }),
  ),
);

export type InsightRuleState = typeof InsightRuleState.Type;

export const InsightRuleDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(8192),
    schemaPattern_13.annotate({ identifier: "InsightRuleDefinition" }),
  ),
);

export type InsightRuleDefinition = typeof InsightRuleDefinition.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GreaterThanOrEqualToThreshold"),
    Literal("GreaterThanThreshold"),
    Literal("LessThanThreshold"),
    Literal("LessThanOrEqualToThreshold"),
    Literal("LessThanLowerOrGreaterThanUpperThreshold"),
    Literal("LessThanLowerThreshold"),
    Literal("GreaterThanUpperThreshold"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const TreatMissingData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "TreatMissingData" }),
  ),
);

export type TreatMissingData = typeof TreatMissingData.Type;

export const WarmUpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WarmUpPeriodDurationInMinutes: Schema_Number.annotate({
      format: "int32",
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(2880).annotate({
        expected: "a value less than or equal to 2880",
      }),
    ),
    OnlyStartEvaluatingAfterWarmUpPeriodEnds: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "WarmUpConfiguration" }),
);

export type WarmUpConfiguration = typeof WarmUpConfiguration.Type;

export const EvaluateLowSampleCountPercentile =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255).annotate({
        identifier: "EvaluateLowSampleCountPercentile",
      }),
    ),
  );

export type EvaluateLowSampleCountPercentile =
  typeof EvaluateLowSampleCountPercentile.Type;

export const MetricId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "MetricId" }),
  ),
);

export type MetricId = typeof MetricId.Type;

export const StateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1023).annotate({ identifier: "StateReason" }),
  ),
);

export type StateReason = typeof StateReason.Type;

export const StateReasonData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4000).annotate({ identifier: "StateReasonData" }),
  ),
);

export type StateReasonData = typeof StateReasonData.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DimensionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "DimensionName" }),
  ),
);

export type DimensionName = typeof DimensionName.Type;

export const DimensionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "DimensionValue" }),
  ),
);

export type DimensionValue = typeof DimensionValue.Type;

export const AnomalyDetectorMetricStat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(50),
    schemaPattern_2.annotate({ identifier: "AnomalyDetectorMetricStat" }),
  ),
);

export type AnomalyDetectorMetricStat = typeof AnomalyDetectorMetricStat.Type;

export const HistorySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "HistorySummary" }),
  ),
);

export type HistorySummary = typeof HistorySummary.Type;

export const HistoryData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4095).annotate({ identifier: "HistoryData" }),
  ),
);

export type HistoryData = typeof HistoryData.Type;

export const ActionsSuppressedBy = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("WaitPeriod"),
    Literal("ExtensionPeriod"),
    Literal("Alarm"),
  ]).annotate({ identifier: "ActionsSuppressedBy" }),
);

export type ActionsSuppressedBy = typeof ActionsSuppressedBy.Type;

export const ActionsSuppressedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "ActionsSuppressedReason" }),
  ),
);

export type ActionsSuppressedReason = typeof ActionsSuppressedReason.Type;

export const EvaluationState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PARTIAL_DATA"),
    Literal("EVALUATION_FAILURE"),
    Literal("EVALUATION_ERROR"),
  ]).annotate({ identifier: "EvaluationState" }),
);

export type EvaluationState = typeof EvaluationState.Type;

export const AnomalyDetectorStateValue = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_TRAINING"),
    Literal("TRAINED_INSUFFICIENT_DATA"),
    Literal("TRAINED"),
  ]).annotate({ identifier: "AnomalyDetectorStateValue" }),
);

export type AnomalyDetectorStateValue = typeof AnomalyDetectorStateValue.Type;

export const InsightRuleContributorDatapoint = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Timestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ApproximateValue: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "InsightRuleContributorDatapoint" }),
);

export type InsightRuleContributorDatapoint =
  typeof InsightRuleContributorDatapoint.Type;

export const MetricExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "MetricExpression" }),
  ),
);

export type MetricExpression = typeof MetricExpression.Type;

export const StatusCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Complete"),
    Literal("InternalError"),
    Literal("PartialData"),
    Literal("Forbidden"),
  ]).annotate({ identifier: "StatusCode" }),
);

export type StatusCode = typeof StatusCode.Type;

export const DatapointValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "DatapointValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DatapointValueMap = typeof DatapointValueMap.Type;

export const TemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_14.annotate({ identifier: "TemplateName" }),
  ),
);

export type TemplateName = typeof TemplateName.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Range" }),
);

export type Range = typeof Range.Type;

export const AnomalyDetectorMetricTimezone = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_15.annotate({
        identifier: "AnomalyDetectorMetricTimezone",
      }),
    ),
);

export type AnomalyDetectorMetricTimezone =
  typeof AnomalyDetectorMetricTimezone.Type;

export const AnomalyDetectorAdaptationSpeed = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("FAST"), Literal("NORMAL"), Literal("SLOW")]).annotate({
      identifier: "AnomalyDetectorAdaptationSpeed",
    }),
);

export type AnomalyDetectorAdaptationSpeed =
  typeof AnomalyDetectorAdaptationSpeed.Type;

export const AnomalyDetectorOutlierFilteringStrength =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("MINIMAL"),
      Literal("MODERATE"),
      Literal("STRICT"),
    ]).annotate({ identifier: "AnomalyDetectorOutlierFilteringStrength" }),
  );

export type AnomalyDetectorOutlierFilteringStrength =
  typeof AnomalyDetectorOutlierFilteringStrength.Type;

export const QueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10000).annotate({ identifier: "QueryString" }),
  ),
);

export type QueryString = typeof QueryString.Type;

export const AggregationExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "AggregationExpression" }),
  ),
);

export type AggregationExpression = typeof AggregationExpression.Type;

export const SlidingWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SlidingWindow" }),
);

export type SlidingWindow = typeof SlidingWindow.Type;

export const StatisticSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SampleCount: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Sum: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    Minimum: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Maximum: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "StatisticSet" }),
);

export type StatisticSet = typeof StatisticSet.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "AttributeValue" }),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const Expression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "Expression" }),
  ),
);

export type Expression = typeof Expression.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "Duration" }),
  ),
);

export type Duration = typeof Duration.Type;

export const Timezone = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "Timezone" }),
  ),
);

export type Timezone = typeof Timezone.Type;

export const AlarmTagsPropagationTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "AlarmTagsPropagationTagKey" }),
  ),
);

export type AlarmTagsPropagationTagKey = typeof AlarmTagsPropagationTagKey.Type;

export const ScheduleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ScheduleExpression" }),
  ),
);

export type ScheduleExpression = typeof ScheduleExpression.Type;

export const Query = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10000).annotate({ identifier: "Query" }),
  ),
);

export type Query = typeof Query.Type;

export const EntityKeyAttributesMapValueString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048).annotate({
        identifier: "EntityKeyAttributesMapValueString",
      }),
    ),
  );

export type EntityKeyAttributesMapValueString =
  typeof EntityKeyAttributesMapValueString.Type;

export const EntityAttributesMapValueString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048).annotate({
        identifier: "EntityAttributesMapValueString",
      }),
    ),
);

export type EntityAttributesMapValueString =
  typeof EntityAttributesMapValueString.Type;

export const DisassociateDatasetKmsKeyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DatasetIdentifier: DatasetIdentifier,
    }),
);

export type DisassociateDatasetKmsKeyInput =
  typeof DisassociateDatasetKmsKeyInput.Type;

export const GetDatasetInput = DisassociateDatasetKmsKeyInput;

export type GetDatasetInput = typeof GetDatasetInput.Type;

export const AssociateDatasetKmsKeyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DatasetIdentifier: DatasetIdentifier,
      KmsKeyArn: KmsKeyArn,
    }),
);

export type AssociateDatasetKmsKeyInput =
  typeof AssociateDatasetKmsKeyInput.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(ErrorMessage),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFound = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(ErrorMessage),
  }),
);

export type ResourceNotFound = typeof ResourceNotFound.Type;

export const ResourceConflict = ResourceNotFound;

export type ResourceConflict = typeof ResourceConflict.Type;

export const InvalidNextToken = ResourceNotFound;

export type InvalidNextToken = typeof InvalidNextToken.Type;

export const LimitExceededFault = ResourceNotFound;

export type LimitExceededFault = typeof LimitExceededFault.Type;

export const InvalidFormatFault = ResourceNotFound;

export type InvalidFormatFault = typeof InvalidFormatFault.Type;

export const DeleteResourceMetricsConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: ResourceArn,
    }),
  );

export type DeleteResourceMetricsConfigurationInput =
  typeof DeleteResourceMetricsConfigurationInput.Type;

export const GetResourceMetricsConfigurationInput =
  DeleteResourceMetricsConfigurationInput;

export type GetResourceMetricsConfigurationInput =
  typeof GetResourceMetricsConfigurationInput.Type;

export const DeleteAlarmMuteRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmMuteRuleName: Name,
  }),
);

export type DeleteAlarmMuteRuleInput = typeof DeleteAlarmMuteRuleInput.Type;

export const GetAlarmMuteRuleInput = DeleteAlarmMuteRuleInput;

export type GetAlarmMuteRuleInput = typeof GetAlarmMuteRuleInput.Type;

export const MuteTargets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmNames: Schema_Array(Name).check(isMinLength(0), isMaxLength(100)),
  }).annotate({ identifier: "MuteTargets" }),
);

export type MuteTargets = typeof MuteTargets.Type;

export const DeleteAlarmsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmNames: Schema_Array(AlarmName).check(isMinLength(0), isMaxLength(100)),
  }),
);

export type DeleteAlarmsInput = typeof DeleteAlarmsInput.Type;

export const DescribeAlarmContributorsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AlarmName: AlarmName,
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeAlarmContributorsInput =
  typeof DescribeAlarmContributorsInput.Type;

export const DisableAlarmActionsInput = DeleteAlarmsInput;

export type DisableAlarmActionsInput = typeof DisableAlarmActionsInput.Type;

export const EnableAlarmActionsInput = DeleteAlarmsInput;

export type EnableAlarmActionsInput = typeof EnableAlarmActionsInput.Type;

export const PutAnomalyDetectorOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnomalyDetectorId: optionalKey(AnomalyDetectorId),
  }),
);

export type PutAnomalyDetectorOutput = typeof PutAnomalyDetectorOutput.Type;

export const DeleteInsightRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleNames: Schema_Array(InsightRuleName),
  }),
);

export type DeleteInsightRulesInput = typeof DeleteInsightRulesInput.Type;

export const DisableInsightRulesInput = DeleteInsightRulesInput;

export type DisableInsightRulesInput = typeof DisableInsightRulesInput.Type;

export const EnableInsightRulesInput = DeleteInsightRulesInput;

export type EnableInsightRulesInput = typeof EnableInsightRulesInput.Type;

export const DeleteInsightRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Failures: optionalKey(Schema_Array(PartialFailure)),
  }),
);

export type DeleteInsightRulesOutput = typeof DeleteInsightRulesOutput.Type;

export const DisableInsightRulesOutput = DeleteInsightRulesOutput;

export type DisableInsightRulesOutput = typeof DisableInsightRulesOutput.Type;

export const EnableInsightRulesOutput = DeleteInsightRulesOutput;

export type EnableInsightRulesOutput = typeof EnableInsightRulesOutput.Type;

export const PutManagedInsightRulesOutput = DeleteInsightRulesOutput;

export type PutManagedInsightRulesOutput =
  typeof PutManagedInsightRulesOutput.Type;

export const DeleteMetricDataQueryDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: DefinitionId,
    }),
  );

export type DeleteMetricDataQueryDefinitionInput =
  typeof DeleteMetricDataQueryDefinitionInput.Type;

export const GetMetricDataQueryDefinitionInput =
  DeleteMetricDataQueryDefinitionInput;

export type GetMetricDataQueryDefinitionInput =
  typeof GetMetricDataQueryDefinitionInput.Type;

export const DeleteMetricStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: MetricStreamName,
  }),
);

export type DeleteMetricStreamInput = typeof DeleteMetricStreamInput.Type;

export const GetMetricStreamInput = DeleteMetricStreamInput;

export type GetMetricStreamInput = typeof GetMetricStreamInput.Type;

export const StartMetricStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Names: Schema_Array(MetricStreamName),
  }),
);

export type StartMetricStreamsInput = typeof StartMetricStreamsInput.Type;

export const StopMetricStreamsInput = StartMetricStreamsInput;

export type StopMetricStreamsInput = typeof StopMetricStreamsInput.Type;

export const DescribeAlarmHistoryInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmName: optionalKey(AlarmName),
    AlarmContributorId: optionalKey(ContributorId),
    AlarmTypes: optionalKey(Schema_Array(AlarmType)),
    HistoryItemType: optionalKey(HistoryItemType),
    StartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxRecords: optionalKey(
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
    NextToken: optionalKey(Schema_String),
    ScanBy: optionalKey(ScanBy),
  }),
);

export type DescribeAlarmHistoryInput = typeof DescribeAlarmHistoryInput.Type;

export const DescribeAlarmsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmNames: optionalKey(
      Schema_Array(AlarmName).check(isMinLength(0), isMaxLength(100)),
    ),
    AlarmNamePrefix: optionalKey(AlarmNamePrefix),
    AlarmTypes: optionalKey(Schema_Array(AlarmType)),
    ChildrenOfAlarmName: optionalKey(AlarmName),
    ParentsOfAlarmName: optionalKey(AlarmName),
    StateValue: optionalKey(StateValue),
    ActionPrefix: optionalKey(ActionPrefix),
    MaxRecords: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeAlarmsInput = typeof DescribeAlarmsInput.Type;

export const ResourceMetricSelection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncludeMetrics: Schema_Array(MetricName).check(
      isMinLength(1),
      isMaxLength(500),
    ),
  }).annotate({ identifier: "ResourceMetricSelection" }),
);

export type ResourceMetricSelection = typeof ResourceMetricSelection.Type;

export const MetricStreamFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespace: optionalKey(Namespace),
    MetricNames: optionalKey(Schema_Array(MetricName)),
  }).annotate({ identifier: "MetricStreamFilter" }),
);

export type MetricStreamFilter = typeof MetricStreamFilter.Type;

export const OTelEnrichmentMetricSelector = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Namespace: Namespace,
      MetricNames: optionalKey(
        Schema_Array(MetricName).check(isMinLength(0), isMaxLength(100)),
      ),
    }).annotate({ identifier: "OTelEnrichmentMetricSelector" }),
);

export type OTelEnrichmentMetricSelector =
  typeof OTelEnrichmentMetricSelector.Type;

export const MetricStreamStatisticsMetric = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Namespace: Namespace,
      MetricName: MetricName,
    }).annotate({ identifier: "MetricStreamStatisticsMetric" }),
);

export type MetricStreamStatisticsMetric =
  typeof MetricStreamStatisticsMetric.Type;

export const ListAlarmMuteRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmName: optionalKey(Name),
    Statuses: optionalKey(Schema_Array(AlarmMuteRuleStatus)),
    MaxRecords: optionalKey(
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
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListAlarmMuteRulesInput = typeof ListAlarmMuteRulesInput.Type;

export const AlarmMuteRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmMuteRuleArn: optionalKey(Arn),
    ExpireDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(AlarmMuteRuleStatus),
    MuteType: optionalKey(Schema_String),
    LastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AlarmMuteRuleSummary" }),
);

export type AlarmMuteRuleSummary = typeof AlarmMuteRuleSummary.Type;

export const GetDatasetOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatasetId: DatasetId,
    Arn: DatasetArn,
    KmsKeyArn: optionalKey(KmsKeyArn),
  }),
);

export type GetDatasetOutput = typeof GetDatasetOutput.Type;

export const GetInsightRuleReportInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleName: InsightRuleName,
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Period: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    MaxContributorCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Metrics: optionalKey(Schema_Array(InsightRuleMetricName)),
    OrderBy: optionalKey(InsightRuleOrderBy),
  }),
);

export type GetInsightRuleReportInput = typeof GetInsightRuleReportInput.Type;

export const ListManagedInsightRulesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceARN: AmazonResourceName,
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    }),
);

export type ListManagedInsightRulesInput =
  typeof ListManagedInsightRulesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const PutMetricStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(AmazonResourceName),
  }),
);

export type PutMetricStreamOutput = typeof PutMetricStreamOutput.Type;

export const GetMetricDataQueryDefinitionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: DefinitionId,
      Arn: AmazonResourceName,
      Path: DefinitionPath,
      Expression: MetricExpressionString,
      Type: QueryType,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetMetricDataQueryDefinitionOutput =
  typeof GetMetricDataQueryDefinitionOutput.Type;

export const PutMetricDataQueryDefinitionOutput =
  GetMetricDataQueryDefinitionOutput;

export type PutMetricDataQueryDefinitionOutput =
  typeof PutMetricDataQueryDefinitionOutput.Type;

export const MetricDataQueryDefinitionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: DefinitionId,
      Path: DefinitionPath,
      Type: QueryType,
      UpdatedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "MetricDataQueryDefinitionSummary" }),
  );

export type MetricDataQueryDefinitionSummary =
  typeof MetricDataQueryDefinitionSummary.Type;

export const MetricStreamEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(AmazonResourceName),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: optionalKey(MetricStreamName),
    FirehoseArn: optionalKey(AmazonResourceName),
    State: optionalKey(Schema_String),
    OutputFormat: optionalKey(MetricStreamOutputFormat),
  }).annotate({ identifier: "MetricStreamEntry" }),
);

export type MetricStreamEntry = typeof MetricStreamEntry.Type;

export const ListDashboardsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardEntries: optionalKey(Schema_Array(DashboardEntry)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListDashboardsOutput = typeof ListDashboardsOutput.Type;

export const ListMetricDataQueryDefinitionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MaxResults: optionalKey(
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
      NextToken: optionalKey(MetricDataQueryDefinitionNextToken),
    }),
  );

export type ListMetricDataQueryDefinitionsInput =
  typeof ListMetricDataQueryDefinitionsInput.Type;

export const PutDashboardOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardValidationMessages: optionalKey(
      Schema_Array(DashboardValidationMessage),
    ),
  }),
);

export type PutDashboardOutput = typeof PutDashboardOutput.Type;

export const DashboardInvalidInputError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
    dashboardValidationMessages: optionalKey(
      Schema_Array(DashboardValidationMessage),
    ),
  }),
);

export type DashboardInvalidInputError = typeof DashboardInvalidInputError.Type;

export const ManagedRuleState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleName: InsightRuleName,
    State: InsightRuleState,
  }).annotate({ identifier: "ManagedRuleState" }),
);

export type ManagedRuleState = typeof ManagedRuleState.Type;

export const InsightRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: InsightRuleName,
    State: InsightRuleState,
    Schema: Schema_String,
    Definition: InsightRuleDefinition,
    ManagedRule: optionalKey(Schema_Boolean),
    ApplyOnTransformedLogs: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "InsightRule" }),
);

export type InsightRule = typeof InsightRule.Type;

export const SetAlarmStateInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmName: AlarmName,
    StateValue: StateValue,
    StateReason: StateReason,
    StateReasonData: optionalKey(StateReasonData),
  }),
);

export type SetAlarmStateInput = typeof SetAlarmStateInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: DimensionName,
    Value: DimensionValue,
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const DimensionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: DimensionName,
    Value: optionalKey(DimensionValue),
  }).annotate({ identifier: "DimensionFilter" }),
);

export type DimensionFilter = typeof DimensionFilter.Type;

export const InsightRuleContributor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Keys: Schema_Array(Schema_String),
    ApproximateAggregateValue: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    Datapoints: Schema_Array(InsightRuleContributorDatapoint),
  }).annotate({ identifier: "InsightRuleContributor" }),
);

export type InsightRuleContributor = typeof InsightRuleContributor.Type;

export const MetricDataResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(MetricId),
    Label: optionalKey(Schema_String),
    Timestamps: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Values: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StatusCode: optionalKey(StatusCode),
    Messages: optionalKey(Schema_Array(MessageData)),
  }).annotate({ identifier: "MetricDataResult" }),
);

export type MetricDataResult = typeof MetricDataResult.Type;

export const Datapoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SampleCount: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Average: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Sum: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Minimum: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Maximum: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Unit: optionalKey(StandardUnit),
    ExtendedStatistics: optionalKey(DatapointValueMap),
  }).annotate({ identifier: "Datapoint" }),
);

export type Datapoint = typeof Datapoint.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AnomalyDetectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ExcludedTimeRanges: optionalKey(Schema_Array(Range)),
      MetricTimezone: optionalKey(AnomalyDetectorMetricTimezone),
      AdaptationSpeed: optionalKey(AnomalyDetectorAdaptationSpeed),
      OutlierFilteringStrength: optionalKey(
        AnomalyDetectorOutlierFilteringStrength,
      ),
    }).annotate({ identifier: "AnomalyDetectorConfiguration" }),
);

export type AnomalyDetectorConfiguration =
  typeof AnomalyDetectorConfiguration.Type;

export const ContributorAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(150).annotate({
      expected: "a value with at most 150 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ).annotate({
      identifier: "ContributorAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContributorAttributes = typeof ContributorAttributes.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Expression: Expression,
    Duration: Duration,
    Timezone: optionalKey(Timezone),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const WallClockWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Timezone: optionalKey(Timezone),
  }).annotate({ identifier: "WallClockWindow" }),
);

export type WallClockWindow = typeof WallClockWindow.Type;

export const AlarmTagsPropagation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: Schema_Boolean,
    IncludedTagKeys: optionalKey(
      Schema_Array(AlarmTagsPropagationTagKey).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    ),
    ExcludedTagKeys: optionalKey(
      Schema_Array(AlarmTagsPropagationTagKey).check(
        isMinLength(1),
        isMaxLength(50),
      ),
    ),
  }).annotate({ identifier: "AlarmTagsPropagation" }),
);

export type AlarmTagsPropagation = typeof AlarmTagsPropagation.Type;

export const ScheduleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScheduleExpression: ScheduleExpression,
    StartTimeOffset: Schema_Number.annotate({ format: "int64" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(2592000).annotate({
        expected: "a value less than or equal to 2592000",
      }),
    ),
    EndTimeOffset: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
    ),
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = typeof ScheduleConfiguration.Type;

export const AlarmPromQLCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Query: Query,
    PendingPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    RecoveryPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
  }).annotate({ identifier: "AlarmPromQLCriteria" }),
);

export type AlarmPromQLCriteria = typeof AlarmPromQLCriteria.Type;

export const EntityKeyAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EntityKeyAttributesMapValueString).check(
    isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
    }),
    isMaxProperties(4).annotate({ expected: "a value with at most 4 entries" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
    ).annotate({
      identifier: "EntityKeyAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityKeyAttributesMap = typeof EntityKeyAttributesMap.Type;

export const EntityAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EntityAttributesMapValueString).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).annotate({
      identifier: "EntityAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityAttributesMap = typeof EntityAttributesMap.Type;

export const CreateResourceMetricsConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: ResourceArn,
      MetricSelections: optionalKey(
        Schema_Array(ResourceMetricSelection).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    }),
  );

export type CreateResourceMetricsConfigurationInput =
  typeof CreateResourceMetricsConfigurationInput.Type;

export const UpdateResourceMetricsConfigurationInput =
  CreateResourceMetricsConfigurationInput;

export type UpdateResourceMetricsConfigurationInput =
  typeof UpdateResourceMetricsConfigurationInput.Type;

export const ResourceMetricsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: ResourceArn,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      MetricSelections: optionalKey(
        Schema_Array(ResourceMetricSelection).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    }).annotate({ identifier: "ResourceMetricsConfiguration" }),
);

export type ResourceMetricsConfiguration =
  typeof ResourceMetricsConfiguration.Type;

export const GetOTelEnrichmentOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: OTelEnrichmentStatus,
    IncludeFilters: optionalKey(
      Schema_Array(OTelEnrichmentMetricSelector).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    ExcludeFilters: optionalKey(
      Schema_Array(OTelEnrichmentMetricSelector).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EnableTagEnrichment: optionalKey(Schema_Boolean),
  }),
);

export type GetOTelEnrichmentOutput = typeof GetOTelEnrichmentOutput.Type;

export const StartOTelEnrichmentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncludeFilters: optionalKey(
      Schema_Array(OTelEnrichmentMetricSelector).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    ExcludeFilters: optionalKey(
      Schema_Array(OTelEnrichmentMetricSelector).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    EnableTagEnrichment: optionalKey(Schema_Boolean),
  }),
);

export type StartOTelEnrichmentInput = typeof StartOTelEnrichmentInput.Type;

export const StartOTelEnrichmentOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncludeFilters: optionalKey(
      Schema_Array(OTelEnrichmentMetricSelector).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    ExcludeFilters: optionalKey(
      Schema_Array(OTelEnrichmentMetricSelector).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    CreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EnableTagEnrichment: optionalKey(Schema_Boolean),
  }),
);

export type StartOTelEnrichmentOutput = typeof StartOTelEnrichmentOutput.Type;

export const UpdateOTelEnrichmentInput = StartOTelEnrichmentInput;

export type UpdateOTelEnrichmentInput = typeof UpdateOTelEnrichmentInput.Type;

export const UpdateOTelEnrichmentOutput = StartOTelEnrichmentOutput;

export type UpdateOTelEnrichmentOutput = typeof UpdateOTelEnrichmentOutput.Type;

export const MetricStreamStatisticsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      IncludeMetrics: Schema_Array(MetricStreamStatisticsMetric),
      AdditionalStatistics: Schema_Array(Schema_String),
    }).annotate({ identifier: "MetricStreamStatisticsConfiguration" }),
  );

export type MetricStreamStatisticsConfiguration =
  typeof MetricStreamStatisticsConfiguration.Type;

export const ListAlarmMuteRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmMuteRuleSummaries: optionalKey(Schema_Array(AlarmMuteRuleSummary)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListAlarmMuteRulesOutput = typeof ListAlarmMuteRulesOutput.Type;

export const ListMetricDataQueryDefinitionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: Schema_Array(MetricDataQueryDefinitionSummary),
      NextToken: optionalKey(MetricDataQueryDefinitionNextToken),
    }),
  );

export type ListMetricDataQueryDefinitionsOutput =
  typeof ListMetricDataQueryDefinitionsOutput.Type;

export const ListMetricStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    Entries: optionalKey(Schema_Array(MetricStreamEntry)),
  }),
);

export type ListMetricStreamsOutput = typeof ListMetricStreamsOutput.Type;

export const ManagedRuleDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateName: optionalKey(TemplateName),
    ResourceARN: optionalKey(AmazonResourceName),
    RuleState: optionalKey(ManagedRuleState),
  }).annotate({ identifier: "ManagedRuleDescription" }),
);

export type ManagedRuleDescription = typeof ManagedRuleDescription.Type;

export const DescribeInsightRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    InsightRules: optionalKey(Schema_Array(InsightRule)),
  }),
);

export type DescribeInsightRulesOutput = typeof DescribeInsightRulesOutput.Type;

export const DescribeAlarmsForMetricInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetricName: MetricName,
      Namespace: Namespace,
      Statistic: optionalKey(Statistic),
      ExtendedStatistic: optionalKey(Schema_String),
      Dimensions: optionalKey(
        Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
      ),
      Period: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Unit: optionalKey(StandardUnit),
    }),
);

export type DescribeAlarmsForMetricInput =
  typeof DescribeAlarmsForMetricInput.Type;

export const DescribeAnomalyDetectorsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AnomalyDetectorIds: optionalKey(
        Schema_Array(AnomalyDetectorId).check(isMinLength(0), isMaxLength(50)),
      ),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Namespace: optionalKey(Namespace),
      MetricName: optionalKey(MetricName),
      Dimensions: optionalKey(
        Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
      ),
      AnomalyDetectorTypes: optionalKey(
        Schema_Array(AnomalyDetectorType).check(isMinLength(0), isMaxLength(2)),
      ),
    }),
);

export type DescribeAnomalyDetectorsInput =
  typeof DescribeAnomalyDetectorsInput.Type;

export const GetMetricStatisticsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespace: Namespace,
    MetricName: MetricName,
    Dimensions: optionalKey(
      Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
    ),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Period: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Statistics: optionalKey(
      Schema_Array(Statistic).check(isMinLength(1), isMaxLength(5)),
    ),
    ExtendedStatistics: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
    ),
    Unit: optionalKey(StandardUnit),
  }),
);

export type GetMetricStatisticsInput = typeof GetMetricStatisticsInput.Type;

export const SingleMetricAnomalyDetector = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccountId: optionalKey(AccountId),
      Namespace: optionalKey(Namespace),
      MetricName: optionalKey(MetricName),
      Dimensions: optionalKey(
        Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
      ),
      Stat: optionalKey(AnomalyDetectorMetricStat),
    }).annotate({ identifier: "SingleMetricAnomalyDetector" }),
);

export type SingleMetricAnomalyDetector =
  typeof SingleMetricAnomalyDetector.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespace: optionalKey(Namespace),
    MetricName: optionalKey(MetricName),
    Dimensions: optionalKey(
      Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
    ),
  }).annotate({ identifier: "Metric" }),
);

export type Metric = typeof Metric.Type;

export const MetricDatum = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricName: MetricName,
    Dimensions: optionalKey(
      Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
    ),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Value: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StatisticValues: optionalKey(StatisticSet),
    Values: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Counts: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Unit: optionalKey(StandardUnit),
    StorageResolution: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "MetricDatum" }),
);

export type MetricDatum = typeof MetricDatum.Type;

export const ListMetricsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespace: optionalKey(Namespace),
    MetricName: optionalKey(MetricName),
    Dimensions: optionalKey(
      Schema_Array(DimensionFilter).check(isMinLength(0), isMaxLength(10)),
    ),
    NextToken: optionalKey(Schema_String),
    RecentlyActive: optionalKey(RecentlyActive),
    IncludeLinkedAccounts: optionalKey(Schema_Boolean),
    OwningAccount: optionalKey(AccountId),
  }),
);

export type ListMetricsInput = typeof ListMetricsInput.Type;

export const GetInsightRuleReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyLabels: optionalKey(Schema_Array(Schema_String)),
    AggregationStatistic: optionalKey(Schema_String),
    AggregateValue: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ApproximateUniqueCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    Contributors: optionalKey(Schema_Array(InsightRuleContributor)),
    MetricDatapoints: optionalKey(Schema_Array(InsightRuleMetricDatapoint)),
  }),
);

export type GetInsightRuleReportOutput = typeof GetInsightRuleReportOutput.Type;

export const GetMetricDataOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricDataResults: optionalKey(Schema_Array(MetricDataResult)),
    NextToken: optionalKey(Schema_String),
    Messages: optionalKey(Schema_Array(MessageData)),
  }),
);

export type GetMetricDataOutput = typeof GetMetricDataOutput.Type;

export const GetMetricStatisticsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Label: optionalKey(Schema_String),
    Datapoints: optionalKey(Schema_Array(Datapoint)),
  }),
);

export type GetMetricStatisticsOutput = typeof GetMetricStatisticsOutput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const PutDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DashboardName: Schema_String,
    DashboardBody: Schema_String,
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type PutDashboardInput = typeof PutDashboardInput.Type;

export const PutInsightRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleName: InsightRuleName,
    RuleState: optionalKey(InsightRuleState),
    RuleDefinition: InsightRuleDefinition,
    Tags: optionalKey(Schema_Array(Tag)),
    ApplyOnTransformedLogs: optionalKey(Schema_Boolean),
  }),
);

export type PutInsightRuleInput = typeof PutInsightRuleInput.Type;

export const PutMetricDataQueryDefinitionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: optionalKey(DefinitionId),
      Path: DefinitionPath,
      Expression: MetricExpressionString,
      Type: QueryType,
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type PutMetricDataQueryDefinitionInput =
  typeof PutMetricDataQueryDefinitionInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ManagedRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateName: TemplateName,
    ResourceARN: AmazonResourceName,
    Tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "ManagedRule" }),
);

export type ManagedRule = typeof ManagedRule.Type;

export const AlarmContributor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContributorId: ContributorId,
    ContributorAttributes: ContributorAttributes,
    StateReason: StateReason,
    StateTransitionedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AlarmContributor" }),
);

export type AlarmContributor = typeof AlarmContributor.Type;

export const AlarmHistoryItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmName: optionalKey(AlarmName),
    AlarmContributorId: optionalKey(ContributorId),
    AlarmType: optionalKey(AlarmType),
    Timestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    HistoryItemType: optionalKey(HistoryItemType),
    HistorySummary: optionalKey(HistorySummary),
    HistoryData: optionalKey(HistoryData),
    AlarmContributorAttributes: optionalKey(ContributorAttributes),
  }).annotate({ identifier: "AlarmHistoryItem" }),
);

export type AlarmHistoryItem = typeof AlarmHistoryItem.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Schedule: Schedule,
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const EvaluationWindow = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        WallClockWindow: WallClockWindow,
      }).annotate({ title: "WallClockWindow" }),
      Struct({
        SlidingWindow: SlidingWindow,
      }).annotate({ title: "SlidingWindow" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationWindow" }),
);

export type EvaluationWindow = typeof EvaluationWindow.Type;

export const ActionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmTagsPropagation: optionalKey(AlarmTagsPropagation),
  }).annotate({ identifier: "ActionConfiguration" }),
);

export type ActionConfiguration = typeof ActionConfiguration.Type;

export const ScheduledQueryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      QueryString: QueryString,
      LogGroupIdentifiers: optionalKey(
        Schema_Array(AmazonResourceName).check(isMinLength(1), isMaxLength(50)),
      ),
      QueryARN: optionalKey(AmazonResourceName),
      ScheduledQueryRoleARN: AmazonResourceName,
      ScheduleConfiguration: ScheduleConfiguration,
      AggregationExpression: AggregationExpression,
      Tags: optionalKey(Schema_Array(Tag)),
    }).annotate({ identifier: "ScheduledQueryConfiguration" }),
);

export type ScheduledQueryConfiguration =
  typeof ScheduledQueryConfiguration.Type;

export const EvaluationCriteria = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PromQLCriteria: AlarmPromQLCriteria,
      }).annotate({ title: "PromQLCriteria" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EvaluationCriteria" }),
);

export type EvaluationCriteria = typeof EvaluationCriteria.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyAttributes: optionalKey(EntityKeyAttributesMap),
    Attributes: optionalKey(EntityAttributesMap),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const CreateResourceMetricsConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceMetricsConfiguration: ResourceMetricsConfiguration,
    }),
  );

export type CreateResourceMetricsConfigurationOutput =
  typeof CreateResourceMetricsConfigurationOutput.Type;

export const GetResourceMetricsConfigurationOutput =
  CreateResourceMetricsConfigurationOutput;

export type GetResourceMetricsConfigurationOutput =
  typeof GetResourceMetricsConfigurationOutput.Type;

export const UpdateResourceMetricsConfigurationOutput =
  CreateResourceMetricsConfigurationOutput;

export type UpdateResourceMetricsConfigurationOutput =
  typeof UpdateResourceMetricsConfigurationOutput.Type;

export const GetMetricStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(AmazonResourceName),
    Name: optionalKey(MetricStreamName),
    IncludeFilters: optionalKey(Schema_Array(MetricStreamFilter)),
    ExcludeFilters: optionalKey(Schema_Array(MetricStreamFilter)),
    FirehoseArn: optionalKey(AmazonResourceName),
    RoleArn: optionalKey(AmazonResourceName),
    State: optionalKey(Schema_String),
    CreationDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OutputFormat: optionalKey(MetricStreamOutputFormat),
    StatisticsConfigurations: optionalKey(
      Schema_Array(MetricStreamStatisticsConfiguration),
    ),
    IncludeLinkedAccountsMetrics: optionalKey(Schema_Boolean),
  }),
);

export type GetMetricStreamOutput = typeof GetMetricStreamOutput.Type;

export const PutMetricStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: MetricStreamName,
    IncludeFilters: optionalKey(Schema_Array(MetricStreamFilter)),
    ExcludeFilters: optionalKey(Schema_Array(MetricStreamFilter)),
    FirehoseArn: AmazonResourceName,
    RoleArn: AmazonResourceName,
    OutputFormat: MetricStreamOutputFormat,
    Tags: optionalKey(Schema_Array(Tag)),
    StatisticsConfigurations: optionalKey(
      Schema_Array(MetricStreamStatisticsConfiguration),
    ),
    IncludeLinkedAccountsMetrics: optionalKey(Schema_Boolean),
  }),
);

export type PutMetricStreamInput = typeof PutMetricStreamInput.Type;

export const ListManagedInsightRulesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManagedRules: optionalKey(Schema_Array(ManagedRuleDescription)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListManagedInsightRulesOutput =
  typeof ListManagedInsightRulesOutput.Type;

export const ListMetricsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Metrics: optionalKey(Schema_Array(Metric)),
    NextToken: optionalKey(Schema_String),
    OwningAccounts: optionalKey(Schema_Array(AccountId)),
  }),
);

export type ListMetricsOutput = typeof ListMetricsOutput.Type;

export const MetricStat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Metric: Metric,
    Period: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Stat: Schema_String,
    Unit: optionalKey(StandardUnit),
  }).annotate({ identifier: "MetricStat" }),
);

export type MetricStat = typeof MetricStat.Type;

export const PutManagedInsightRulesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManagedRules: Schema_Array(ManagedRule),
    }),
);

export type PutManagedInsightRulesInput =
  typeof PutManagedInsightRulesInput.Type;

export const DescribeAlarmContributorsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AlarmContributors: Schema_Array(AlarmContributor),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeAlarmContributorsOutput =
  typeof DescribeAlarmContributorsOutput.Type;

export const DescribeAlarmHistoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmHistoryItems: optionalKey(Schema_Array(AlarmHistoryItem)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeAlarmHistoryOutput = typeof DescribeAlarmHistoryOutput.Type;

export const GetAlarmMuteRuleOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Name),
    AlarmMuteRuleArn: optionalKey(Arn),
    Description: optionalKey(AlarmDescription),
    Rule: optionalKey(Rule),
    MuteTargets: optionalKey(MuteTargets),
    StartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpireDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: optionalKey(AlarmMuteRuleStatus),
    LastUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MuteType: optionalKey(Schema_String),
  }),
);

export type GetAlarmMuteRuleOutput = typeof GetAlarmMuteRuleOutput.Type;

export const PutAlarmMuteRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Name,
    Description: optionalKey(AlarmDescription),
    Rule: Rule,
    MuteTargets: optionalKey(MuteTargets),
    Tags: optionalKey(Schema_Array(Tag)),
    StartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpireDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type PutAlarmMuteRuleInput = typeof PutAlarmMuteRuleInput.Type;

export const PutCompositeAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionsEnabled: optionalKey(Schema_Boolean),
    AlarmActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    AlarmDescription: optionalKey(AlarmDescription),
    AlarmName: AlarmName,
    AlarmRule: AlarmRule,
    InsufficientDataActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    OKActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    Tags: optionalKey(Schema_Array(Tag)),
    ActionsSuppressor: optionalKey(AlarmArn),
    ActionsSuppressorWaitPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ActionsSuppressorExtensionPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ActionConfiguration: optionalKey(ActionConfiguration),
  }),
);

export type PutCompositeAlarmInput = typeof PutCompositeAlarmInput.Type;

export const CompositeAlarm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionsEnabled: optionalKey(Schema_Boolean),
    AlarmActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    AlarmArn: optionalKey(AlarmArn),
    AlarmConfigurationUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AlarmDescription: optionalKey(AlarmDescription),
    AlarmName: optionalKey(AlarmName),
    AlarmRule: optionalKey(AlarmRule),
    InsufficientDataActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    OKActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    StateReason: optionalKey(StateReason),
    StateReasonData: optionalKey(StateReasonData),
    StateUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StateValue: optionalKey(StateValue),
    StateTransitionedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActionsSuppressedBy: optionalKey(ActionsSuppressedBy),
    ActionsSuppressedReason: optionalKey(ActionsSuppressedReason),
    ActionsSuppressor: optionalKey(AlarmArn),
    ActionsSuppressorWaitPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ActionsSuppressorExtensionPeriod: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ActionConfiguration: optionalKey(ActionConfiguration),
  }).annotate({ identifier: "CompositeAlarm" }),
);

export type CompositeAlarm = typeof CompositeAlarm.Type;

export const PutLogAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmName: AlarmName,
    AlarmDescription: optionalKey(AlarmDescription),
    ScheduledQueryConfiguration: ScheduledQueryConfiguration,
    ActionLogLineCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ActionLogLineRoleArn: optionalKey(Schema_String),
    ActionsEnabled: optionalKey(Schema_Boolean),
    OKActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    AlarmActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    InsufficientDataActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    QueryResultsToEvaluate: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    QueryResultsToAlarm: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Threshold: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ComparisonOperator: ComparisonOperator,
    TreatMissingData: optionalKey(TreatMissingData),
    Tags: optionalKey(Schema_Array(Tag)),
    WarmUpConfiguration: optionalKey(WarmUpConfiguration),
    ActionConfiguration: optionalKey(ActionConfiguration),
  }),
);

export type PutLogAlarmInput = typeof PutLogAlarmInput.Type;

export const LogAlarm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmName: optionalKey(AlarmName),
    AlarmArn: optionalKey(AlarmArn),
    AlarmDescription: optionalKey(AlarmDescription),
    AlarmConfigurationUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActionsEnabled: optionalKey(Schema_Boolean),
    OKActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    AlarmActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    InsufficientDataActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    StateValue: optionalKey(StateValue),
    StateReason: optionalKey(StateReason),
    StateReasonData: optionalKey(StateReasonData),
    StateUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ScheduledQueryConfiguration: optionalKey(ScheduledQueryConfiguration),
    QueryResultsToEvaluate: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    QueryResultsToAlarm: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Threshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ComparisonOperator: optionalKey(ComparisonOperator),
    TreatMissingData: optionalKey(TreatMissingData),
    StateTransitionedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EvaluationState: optionalKey(EvaluationState),
    ActionLogLineCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ActionLogLineRoleArn: optionalKey(Schema_String),
    WarmUpConfiguration: optionalKey(WarmUpConfiguration),
    ActionConfiguration: optionalKey(ActionConfiguration),
  }).annotate({ identifier: "LogAlarm" }),
);

export type LogAlarm = typeof LogAlarm.Type;

export const EntityMetricData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entity: optionalKey(Entity),
    MetricData: optionalKey(Schema_Array(MetricDatum)),
  }).annotate({ identifier: "EntityMetricData" }),
);

export type EntityMetricData = typeof EntityMetricData.Type;

export const MetricDataQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: MetricId,
    MetricStat: optionalKey(MetricStat),
    Expression: optionalKey(MetricExpression),
    Label: optionalKey(Schema_String),
    ReturnData: optionalKey(Schema_Boolean),
    Period: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AccountId: optionalKey(AccountId),
  }).annotate({ identifier: "MetricDataQuery" }),
);

export type MetricDataQuery = typeof MetricDataQuery.Type;

export const PutMetricDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespace: Namespace,
    MetricData: optionalKey(Schema_Array(MetricDatum)),
    EntityMetricData: optionalKey(Schema_Array(EntityMetricData)),
    StrictEntityValidation: optionalKey(Schema_Boolean),
  }),
);

export type PutMetricDataInput = typeof PutMetricDataInput.Type;

export const GetMetricDataInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricDataQueries: Schema_Array(MetricDataQuery),
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    NextToken: optionalKey(Schema_String),
    ScanBy: optionalKey(ScanBy),
    MaxDatapoints: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    LabelOptions: optionalKey(LabelOptions),
  }),
);

export type GetMetricDataInput = typeof GetMetricDataInput.Type;

export const PutMetricAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmName: AlarmName,
    AlarmDescription: optionalKey(AlarmDescription),
    ActionsEnabled: optionalKey(Schema_Boolean),
    OKActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    AlarmActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    InsufficientDataActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    MetricName: optionalKey(MetricName),
    Namespace: optionalKey(Namespace),
    Statistic: optionalKey(Statistic),
    ExtendedStatistic: optionalKey(Schema_String),
    Dimensions: optionalKey(
      Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
    ),
    Period: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Unit: optionalKey(StandardUnit),
    EvaluationPeriods: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DatapointsToAlarm: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Threshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ComparisonOperator: optionalKey(ComparisonOperator),
    TreatMissingData: optionalKey(TreatMissingData),
    EvaluateLowSampleCountPercentile: optionalKey(
      EvaluateLowSampleCountPercentile,
    ),
    Metrics: optionalKey(Schema_Array(MetricDataQuery)),
    Tags: optionalKey(Schema_Array(Tag)),
    ThresholdMetricId: optionalKey(MetricId),
    EvaluationWindow: optionalKey(EvaluationWindow),
    WarmUpConfiguration: optionalKey(WarmUpConfiguration),
    EvaluationCriteria: optionalKey(EvaluationCriteria),
    EvaluationInterval: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
    ActionConfiguration: optionalKey(ActionConfiguration),
  }),
);

export type PutMetricAlarmInput = typeof PutMetricAlarmInput.Type;

export const MetricMathAnomalyDetector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricDataQueries: optionalKey(Schema_Array(MetricDataQuery)),
  }).annotate({ identifier: "MetricMathAnomalyDetector" }),
);

export type MetricMathAnomalyDetector = typeof MetricMathAnomalyDetector.Type;

export const MetricAlarm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AlarmName: optionalKey(AlarmName),
    AlarmArn: optionalKey(AlarmArn),
    AlarmDescription: optionalKey(AlarmDescription),
    AlarmConfigurationUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActionsEnabled: optionalKey(Schema_Boolean),
    OKActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    AlarmActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    InsufficientDataActions: optionalKey(
      Schema_Array(ResourceName).check(isMinLength(0), isMaxLength(5)),
    ),
    StateValue: optionalKey(StateValue),
    StateReason: optionalKey(StateReason),
    StateReasonData: optionalKey(StateReasonData),
    StateUpdatedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MetricName: optionalKey(MetricName),
    Namespace: optionalKey(Namespace),
    Statistic: optionalKey(Statistic),
    ExtendedStatistic: optionalKey(Schema_String),
    Dimensions: optionalKey(
      Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
    ),
    Period: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Unit: optionalKey(StandardUnit),
    EvaluationPeriods: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DatapointsToAlarm: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Threshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ComparisonOperator: optionalKey(ComparisonOperator),
    TreatMissingData: optionalKey(TreatMissingData),
    EvaluateLowSampleCountPercentile: optionalKey(
      EvaluateLowSampleCountPercentile,
    ),
    Metrics: optionalKey(Schema_Array(MetricDataQuery)),
    ThresholdMetricId: optionalKey(MetricId),
    EvaluationState: optionalKey(EvaluationState),
    StateTransitionedTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EvaluationWindow: optionalKey(EvaluationWindow),
    WarmUpConfiguration: optionalKey(WarmUpConfiguration),
    EvaluationCriteria: optionalKey(EvaluationCriteria),
    EvaluationInterval: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
    ActionConfiguration: optionalKey(ActionConfiguration),
  }).annotate({ identifier: "MetricAlarm" }),
);

export type MetricAlarm = typeof MetricAlarm.Type;

export const DeleteAnomalyDetectorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnomalyDetectorId: optionalKey(AnomalyDetectorId),
    Namespace: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255), schemaPattern),
    ),
    MetricName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    Dimensions: optionalKey(
      Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
    ),
    Stat: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
    ),
    SingleMetricAnomalyDetector: optionalKey(SingleMetricAnomalyDetector),
    MetricMathAnomalyDetector: optionalKey(MetricMathAnomalyDetector),
  }),
);

export type DeleteAnomalyDetectorInput = typeof DeleteAnomalyDetectorInput.Type;

export const PutAnomalyDetectorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Namespace: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255), schemaPattern),
    ),
    MetricName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    Dimensions: optionalKey(
      Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
    ),
    Stat: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
    ),
    Configuration: optionalKey(AnomalyDetectorConfiguration),
    MetricCharacteristics: optionalKey(MetricCharacteristics),
    SingleMetricAnomalyDetector: optionalKey(SingleMetricAnomalyDetector),
    MetricMathAnomalyDetector: optionalKey(MetricMathAnomalyDetector),
  }),
);

export type PutAnomalyDetectorInput = typeof PutAnomalyDetectorInput.Type;

export const AnomalyDetector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnomalyDetectorId: optionalKey(AnomalyDetectorId),
    Namespace: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255), schemaPattern),
    ),
    MetricName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    Dimensions: optionalKey(
      Schema_Array(Dimension).check(isMinLength(0), isMaxLength(30)),
    ),
    Stat: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
    ),
    Configuration: optionalKey(AnomalyDetectorConfiguration),
    StateValue: optionalKey(AnomalyDetectorStateValue),
    MetricCharacteristics: optionalKey(MetricCharacteristics),
    SingleMetricAnomalyDetector: optionalKey(SingleMetricAnomalyDetector),
    MetricMathAnomalyDetector: optionalKey(MetricMathAnomalyDetector),
  }).annotate({ identifier: "AnomalyDetector" }),
);

export type AnomalyDetector = typeof AnomalyDetector.Type;

export const DescribeAlarmsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompositeAlarms: optionalKey(Schema_Array(CompositeAlarm)),
    MetricAlarms: optionalKey(Schema_Array(MetricAlarm)),
    LogAlarms: optionalKey(Schema_Array(LogAlarm)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeAlarmsOutput = typeof DescribeAlarmsOutput.Type;

export const DescribeAlarmsForMetricOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MetricAlarms: optionalKey(Schema_Array(MetricAlarm)),
    }),
);

export type DescribeAlarmsForMetricOutput =
  typeof DescribeAlarmsForMetricOutput.Type;

export const DescribeAnomalyDetectorsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AnomalyDetectors: optionalKey(Schema_Array(AnomalyDetector)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeAnomalyDetectorsOutput =
  typeof DescribeAnomalyDetectorsOutput.Type;
