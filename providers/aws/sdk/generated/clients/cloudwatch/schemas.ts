// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^:]", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(SampleCount|Average|Sum|Minimum|Maximum|IQM|(p|tc|tm|ts|wm)(\\d{1,2}(\\.\\d{0,10})?|100)|[ou]\\d+(\\.\\d*)?)(_E|_L|_H)?|(TM|TC|TS|WM)\\(((((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?:((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%|((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%:(((\\d{1,2})(\\.\\d{0,10})?|100(\\.0{0,10})?)%)?)\\)|(TM|TC|TS|WM|PR)\\(((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)):((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?|((\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))?:(\\d+(\\.\\d{0,10})?|(\\d+(\\.\\d{0,10})?[Ee][+-]?\\d+)))\\)$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(default|arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\\d{12}:key\\/[a-f0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_./:%()+-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^default$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:cloudwatch:[a-zA-Z0-9-]*:\\d{12}:dataset\\/default$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\x00-\\x7F]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9A-Za-z][-._0-9A-Za-z]{0,126}[0-9A-Za-z]$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp(".*", "u")),
);

export const KmsAccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.String,
  }),
);

export type KmsAccessDeniedException = typeof KmsAccessDeniedException.Type;

export const KmsKeyDisabledException = KmsAccessDeniedException;

export type KmsKeyDisabledException = typeof KmsKeyDisabledException.Type;

export const KmsKeyNotFoundException = KmsAccessDeniedException;

export type KmsKeyNotFoundException = typeof KmsKeyNotFoundException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(Schema.String),
    ResourceId: Schema.optionalKey(Schema.String),
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InvalidParameterCombinationException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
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
  Schema.Struct({
    Message: Schema.optionalKey(Schema.String),
  }),
);

export type InternalServiceFault = typeof InternalServiceFault.Type;

export const DeleteDashboardsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardNames: Schema.Array(Schema.String),
  }),
);

export type DeleteDashboardsInput = typeof DeleteDashboardsInput.Type;

export const DescribeInsightRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(500).annotate({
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
  Schema.Struct({
    DashboardName: Schema.String,
  }),
);

export type GetDashboardInput = typeof GetDashboardInput.Type;

export const GetDashboardOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardArn: Schema.optionalKey(Schema.String),
    DashboardBody: Schema.optionalKey(Schema.String),
    DashboardName: Schema.optionalKey(Schema.String),
  }),
);

export type GetDashboardOutput = typeof GetDashboardOutput.Type;

export const DashboardNotFoundError = InvalidParameterCombinationException;

export type DashboardNotFoundError = typeof DashboardNotFoundError.Type;

export const GetMetricWidgetImageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MetricWidget: Schema.String,
    OutputFormat: Schema.optionalKey(Schema.String),
  }),
);

export type GetMetricWidgetImageInput = typeof GetMetricWidgetImageInput.Type;

export const GetMetricWidgetImageOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MetricWidgetImage: Schema.optionalKey(Schema.String),
  }),
);

export type GetMetricWidgetImageOutput = typeof GetMetricWidgetImageOutput.Type;

export const GetOTelEnrichmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
);

export type GetOTelEnrichmentInput = typeof GetOTelEnrichmentInput.Type;

export const ListDashboardsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardNamePrefix: Schema.optionalKey(Schema.String),
    NextToken: Schema.optionalKey(Schema.String),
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_3.annotate({ identifier: "DatasetIdentifier" }),
  ),
);

export type DatasetIdentifier = typeof DatasetIdentifier.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_4.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "ErrorMessage",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_5.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const Name = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "Name",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type Name = typeof Name.Type;

export const AlarmName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "AlarmName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type AlarmName = typeof AlarmName.Type;

export const AnomalyDetectorId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_6.annotate({ identifier: "AnomalyDetectorId" }),
  ),
);

export type AnomalyDetectorId = typeof AnomalyDetectorId.Type;

export const InsightRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_7.annotate({ identifier: "InsightRuleName" }),
  ),
);

export type InsightRuleName = typeof InsightRuleName.Type;

export const PartialFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailureResource: Schema.optionalKey(Schema.String),
    ExceptionType: Schema.optionalKey(Schema.String),
    FailureCode: Schema.optionalKey(Schema.String),
    FailureDescription: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PartialFailure" }),
);

export type PartialFailure = typeof PartialFailure.Type;

export const MetricStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "MetricStreamName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type MetricStreamName = typeof MetricStreamName.Type;

export const ContributorId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(16).annotate({
      identifier: "ContributorId",
      expected: "a string with at most 16 code points",
    }),
  ),
);

export type ContributorId = typeof ContributorId.Type;

export const AlarmType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CompositeAlarm"),
    Schema.Literal("MetricAlarm"),
    Schema.Literal("LogAlarm"),
  ]).annotate({ identifier: "AlarmType" }),
);

export type AlarmType = typeof AlarmType.Type;

export const HistoryItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ConfigurationUpdate"),
    Schema.Literal("StateUpdate"),
    Schema.Literal("Action"),
    Schema.Literal("AlarmContributorStateUpdate"),
    Schema.Literal("AlarmContributorAction"),
  ]).annotate({ identifier: "HistoryItemType" }),
);

export type HistoryItemType = typeof HistoryItemType.Type;

export const ScanBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TimestampDescending"),
    Schema.Literal("TimestampAscending"),
  ]).annotate({ identifier: "ScanBy" }),
);

export type ScanBy = typeof ScanBy.Type;

export const AlarmNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "AlarmNamePrefix",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type AlarmNamePrefix = typeof AlarmNamePrefix.Type;

export const StateValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OK"),
    Schema.Literal("ALARM"),
    Schema.Literal("INSUFFICIENT_DATA"),
  ]).annotate({ identifier: "StateValue" }),
);

export type StateValue = typeof StateValue.Type;

export const ActionPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ActionPrefix",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ActionPrefix = typeof ActionPrefix.Type;

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "MetricName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type MetricName = typeof MetricName.Type;

export const Namespace = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern.annotate({ identifier: "Namespace" }),
  ),
);

export type Namespace = typeof Namespace.Type;

export const Statistic = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SampleCount"),
    Schema.Literal("Average"),
    Schema.Literal("Sum"),
    Schema.Literal("Minimum"),
    Schema.Literal("Maximum"),
  ]).annotate({ identifier: "Statistic" }),
);

export type Statistic = typeof Statistic.Type;

export const StandardUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Seconds"),
    Schema.Literal("Microseconds"),
    Schema.Literal("Milliseconds"),
    Schema.Literal("Bytes"),
    Schema.Literal("Kilobytes"),
    Schema.Literal("Megabytes"),
    Schema.Literal("Gigabytes"),
    Schema.Literal("Terabytes"),
    Schema.Literal("Bits"),
    Schema.Literal("Kilobits"),
    Schema.Literal("Megabits"),
    Schema.Literal("Gigabits"),
    Schema.Literal("Terabits"),
    Schema.Literal("Percent"),
    Schema.Literal("Count"),
    Schema.Literal("Bytes/Second"),
    Schema.Literal("Kilobytes/Second"),
    Schema.Literal("Megabytes/Second"),
    Schema.Literal("Gigabytes/Second"),
    Schema.Literal("Terabytes/Second"),
    Schema.Literal("Bits/Second"),
    Schema.Literal("Kilobits/Second"),
    Schema.Literal("Megabits/Second"),
    Schema.Literal("Gigabits/Second"),
    Schema.Literal("Terabits/Second"),
    Schema.Literal("Count/Second"),
    Schema.Literal("None"),
  ]).annotate({ identifier: "StandardUnit" }),
);

export type StandardUnit = typeof StandardUnit.Type;

export const AnomalyDetectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SINGLE_METRIC"),
    Schema.Literal("METRIC_MATH"),
  ]).annotate({ identifier: "AnomalyDetectorType" }),
);

export type AnomalyDetectorType = typeof AnomalyDetectorType.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      identifier: "Arn",
      expected: "a string with at most 1600 code points",
    }),
  ),
);

export type Arn = typeof Arn.Type;

export const AlarmDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "AlarmDescription",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type AlarmDescription = typeof AlarmDescription.Type;

export const AlarmMuteRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SCHEDULED"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("EXPIRED"),
  ]).annotate({ identifier: "AlarmMuteRuleStatus" }),
);

export type AlarmMuteRuleStatus = typeof AlarmMuteRuleStatus.Type;

export const DatasetId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
    Schema.isMaxCodePoints(7).annotate({
      expected: "a string with at most 7 code points",
    }),
    schemaPattern_8.annotate({ identifier: "DatasetId" }),
  ),
);

export type DatasetId = typeof DatasetId.Type;

export const DatasetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_9.annotate({ identifier: "DatasetArn" }),
  ),
);

export type DatasetArn = typeof DatasetArn.Type;

export const InsightRuleMetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_7.annotate({ identifier: "InsightRuleMetricName" }),
  ),
);

export type InsightRuleMetricName = typeof InsightRuleMetricName.Type;

export const InsightRuleOrderBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_7.annotate({ identifier: "InsightRuleOrderBy" }),
  ),
);

export type InsightRuleOrderBy = typeof InsightRuleOrderBy.Type;

export const InsightRuleMetricDatapoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Timestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    UniqueContributors: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MaxContributorValue: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    SampleCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Average: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Sum: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Minimum: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Maximum: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "InsightRuleMetricDatapoint" }),
);

export type InsightRuleMetricDatapoint = typeof InsightRuleMetricDatapoint.Type;

export const LabelOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Timezone: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "LabelOptions" }),
);

export type LabelOptions = typeof LabelOptions.Type;

export const MessageData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Code: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MessageData" }),
);

export type MessageData = typeof MessageData.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "AmazonResourceName",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const MetricStreamOutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("json"),
    Schema.Literal("opentelemetry0.7"),
    Schema.Literal("opentelemetry1.0"),
  ]).annotate({ identifier: "MetricStreamOutputFormat" }),
);

export type MetricStreamOutputFormat = typeof MetricStreamOutputFormat.Type;

export const OTelEnrichmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Running"), Schema.Literal("Stopped")]).annotate(
    { identifier: "OTelEnrichmentStatus" },
  ),
);

export type OTelEnrichmentStatus = typeof OTelEnrichmentStatus.Type;

export const DashboardEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardName: Schema.optionalKey(Schema.String),
    DashboardArn: Schema.optionalKey(Schema.String),
    LastModified: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Size: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "DashboardEntry" }),
);

export type DashboardEntry = typeof DashboardEntry.Type;

export const RecentlyActive = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("PT3H").annotate({ identifier: "RecentlyActive" }),
);

export type RecentlyActive = typeof RecentlyActive.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "AccountId",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const MetricCharacteristics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PeriodicSpikes: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "MetricCharacteristics" }),
);

export type MetricCharacteristics = typeof MetricCharacteristics.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ResourceName",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const AlarmRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10240).annotate({
      identifier: "AlarmRule",
      expected: "a string with at most 10240 code points",
    }),
  ),
);

export type AlarmRule = typeof AlarmRule.Type;

export const AlarmArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      identifier: "AlarmArn",
      expected: "a string with at most 1600 code points",
    }),
  ),
);

export type AlarmArn = typeof AlarmArn.Type;

export const DashboardValidationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DataPath: Schema.optionalKey(Schema.String),
    Message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DashboardValidationMessage" }),
);

export type DashboardValidationMessage = typeof DashboardValidationMessage.Type;

export const InsightRuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_7.annotate({ identifier: "InsightRuleState" }),
  ),
);

export type InsightRuleState = typeof InsightRuleState.Type;

export const InsightRuleDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      expected: "a string with at most 8192 code points",
    }),
    schemaPattern_10.annotate({ identifier: "InsightRuleDefinition" }),
  ),
);

export type InsightRuleDefinition = typeof InsightRuleDefinition.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GreaterThanOrEqualToThreshold"),
    Schema.Literal("GreaterThanThreshold"),
    Schema.Literal("LessThanThreshold"),
    Schema.Literal("LessThanOrEqualToThreshold"),
    Schema.Literal("LessThanLowerOrGreaterThanUpperThreshold"),
    Schema.Literal("LessThanLowerThreshold"),
    Schema.Literal("GreaterThanUpperThreshold"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const TreatMissingData = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "TreatMissingData",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type TreatMissingData = typeof TreatMissingData.Type;

export const WarmUpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    WarmUpPeriodDurationInMinutes: Schema.Number.annotate({
      format: "int32",
    }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(2880).annotate({
        expected: "a value less than or equal to 2880",
      }),
    ),
    OnlyStartEvaluatingAfterWarmUpPeriodEnds: Schema.optionalKey(
      Schema.Boolean,
    ),
  }).annotate({ identifier: "WarmUpConfiguration" }),
);

export type WarmUpConfiguration = typeof WarmUpConfiguration.Type;

export const EvaluateLowSampleCountPercentile =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        identifier: "EvaluateLowSampleCountPercentile",
        expected: "a string with at most 255 code points",
      }),
    ),
  );

export type EvaluateLowSampleCountPercentile =
  typeof EvaluateLowSampleCountPercentile.Type;

export const MetricId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "MetricId",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type MetricId = typeof MetricId.Type;

export const StateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1023).annotate({
      identifier: "StateReason",
      expected: "a string with at most 1023 code points",
    }),
  ),
);

export type StateReason = typeof StateReason.Type;

export const StateReasonData = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4000).annotate({
      identifier: "StateReasonData",
      expected: "a string with at most 4000 code points",
    }),
  ),
);

export type StateReasonData = typeof StateReasonData.Type;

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

export const DimensionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "DimensionName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type DimensionName = typeof DimensionName.Type;

export const DimensionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "DimensionValue",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type DimensionValue = typeof DimensionValue.Type;

export const AnomalyDetectorMetricStat = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern_2.annotate({ identifier: "AnomalyDetectorMetricStat" }),
  ),
);

export type AnomalyDetectorMetricStat = typeof AnomalyDetectorMetricStat.Type;

export const HistorySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "HistorySummary",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type HistorySummary = typeof HistorySummary.Type;

export const HistoryData = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4095).annotate({
      identifier: "HistoryData",
      expected: "a string with at most 4095 code points",
    }),
  ),
);

export type HistoryData = typeof HistoryData.Type;

export const ActionsSuppressedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("WaitPeriod"),
    Schema.Literal("ExtensionPeriod"),
    Schema.Literal("Alarm"),
  ]).annotate({ identifier: "ActionsSuppressedBy" }),
);

export type ActionsSuppressedBy = typeof ActionsSuppressedBy.Type;

export const ActionsSuppressedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ActionsSuppressedReason",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ActionsSuppressedReason = typeof ActionsSuppressedReason.Type;

export const EvaluationState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PARTIAL_DATA"),
    Schema.Literal("EVALUATION_FAILURE"),
    Schema.Literal("EVALUATION_ERROR"),
  ]).annotate({ identifier: "EvaluationState" }),
);

export type EvaluationState = typeof EvaluationState.Type;

export const AnomalyDetectorStateValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING_TRAINING"),
    Schema.Literal("TRAINED_INSUFFICIENT_DATA"),
    Schema.Literal("TRAINED"),
  ]).annotate({ identifier: "AnomalyDetectorStateValue" }),
);

export type AnomalyDetectorStateValue = typeof AnomalyDetectorStateValue.Type;

export const InsightRuleContributorDatapoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Timestamp: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      ApproximateValue: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }).annotate({ identifier: "InsightRuleContributorDatapoint" }),
);

export type InsightRuleContributorDatapoint =
  typeof InsightRuleContributorDatapoint.Type;

export const MetricExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "MetricExpression",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type MetricExpression = typeof MetricExpression.Type;

export const StatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Complete"),
    Schema.Literal("InternalError"),
    Schema.Literal("PartialData"),
    Schema.Literal("Forbidden"),
  ]).annotate({ identifier: "StatusCode" }),
);

export type StatusCode = typeof StatusCode.Type;

export const DatapointValueMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "DatapointValueMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DatapointValueMap = typeof DatapointValueMap.Type;

export const TemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_11.annotate({ identifier: "TemplateName" }),
  ),
);

export type TemplateName = typeof TemplateName.Type;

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

export const Range = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StartTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EndTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "Range" }),
);

export type Range = typeof Range.Type;

export const AnomalyDetectorMetricTimezone = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
      schemaPattern_12.annotate({
        identifier: "AnomalyDetectorMetricTimezone",
      }),
    ),
);

export type AnomalyDetectorMetricTimezone =
  typeof AnomalyDetectorMetricTimezone.Type;

export const AnomalyDetectorAdaptationSpeed = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("FAST"),
      Schema.Literal("NORMAL"),
      Schema.Literal("SLOW"),
    ]).annotate({ identifier: "AnomalyDetectorAdaptationSpeed" }),
);

export type AnomalyDetectorAdaptationSpeed =
  typeof AnomalyDetectorAdaptationSpeed.Type;

export const AnomalyDetectorOutlierFilteringStrength =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("MINIMAL"),
      Schema.Literal("MODERATE"),
      Schema.Literal("STRICT"),
    ]).annotate({ identifier: "AnomalyDetectorOutlierFilteringStrength" }),
  );

export type AnomalyDetectorOutlierFilteringStrength =
  typeof AnomalyDetectorOutlierFilteringStrength.Type;

export const QueryString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(10000).annotate({
      identifier: "QueryString",
      expected: "a string with at most 10000 code points",
    }),
  ),
);

export type QueryString = typeof QueryString.Type;

export const AggregationExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "AggregationExpression",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type AggregationExpression = typeof AggregationExpression.Type;

export const SlidingWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SlidingWindow" }),
);

export type SlidingWindow = typeof SlidingWindow.Type;

export const StatisticSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SampleCount: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Sum: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Minimum: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Maximum: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "StatisticSet" }),
);

export type StatisticSet = typeof StatisticSet.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "AttributeValue",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const Expression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "Expression",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type Expression = typeof Expression.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "Duration",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type Duration = typeof Duration.Type;

export const Timezone = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      identifier: "Timezone",
      expected: "a string with at most 50 code points",
    }),
  ),
);

export type Timezone = typeof Timezone.Type;

export const AlarmTagsPropagationTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "AlarmTagsPropagationTagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type AlarmTagsPropagationTagKey = typeof AlarmTagsPropagationTagKey.Type;

export const ScheduleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ScheduleExpression",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ScheduleExpression = typeof ScheduleExpression.Type;

export const Query = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(10000).annotate({
      identifier: "Query",
      expected: "a string with at most 10000 code points",
    }),
  ),
);

export type Query = typeof Query.Type;

export const EntityKeyAttributesMapValueString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        identifier: "EntityKeyAttributesMapValueString",
        expected: "a string with at most 2048 code points",
      }),
    ),
  );

export type EntityKeyAttributesMapValueString =
  typeof EntityKeyAttributesMapValueString.Type;

export const EntityAttributesMapValueString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        identifier: "EntityAttributesMapValueString",
        expected: "a string with at most 2048 code points",
      }),
    ),
);

export type EntityAttributesMapValueString =
  typeof EntityAttributesMapValueString.Type;

export const DisassociateDatasetKmsKeyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DatasetIdentifier: DatasetIdentifier,
    }),
);

export type DisassociateDatasetKmsKeyInput =
  typeof DisassociateDatasetKmsKeyInput.Type;

export const GetDatasetInput = DisassociateDatasetKmsKeyInput;

export type GetDatasetInput = typeof GetDatasetInput.Type;

export const AssociateDatasetKmsKeyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DatasetIdentifier: DatasetIdentifier,
      KmsKeyArn: KmsKeyArn,
    }),
);

export type AssociateDatasetKmsKeyInput =
  typeof AssociateDatasetKmsKeyInput.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.optionalKey(ErrorMessage),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFound = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(ErrorMessage),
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
    Schema.Struct({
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
  Schema.Struct({
    AlarmMuteRuleName: Name,
  }),
);

export type DeleteAlarmMuteRuleInput = typeof DeleteAlarmMuteRuleInput.Type;

export const GetAlarmMuteRuleInput = DeleteAlarmMuteRuleInput;

export type GetAlarmMuteRuleInput = typeof GetAlarmMuteRuleInput.Type;

export const MuteTargets = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmNames: Schema.Array(Name).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }).annotate({ identifier: "MuteTargets" }),
);

export type MuteTargets = typeof MuteTargets.Type;

export const DeleteAlarmsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmNames: Schema.Array(AlarmName).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type DeleteAlarmsInput = typeof DeleteAlarmsInput.Type;

export const DescribeAlarmContributorsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AlarmName: AlarmName,
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeAlarmContributorsInput =
  typeof DescribeAlarmContributorsInput.Type;

export const DisableAlarmActionsInput = DeleteAlarmsInput;

export type DisableAlarmActionsInput = typeof DisableAlarmActionsInput.Type;

export const EnableAlarmActionsInput = DeleteAlarmsInput;

export type EnableAlarmActionsInput = typeof EnableAlarmActionsInput.Type;

export const PutAnomalyDetectorOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AnomalyDetectorId: Schema.optionalKey(AnomalyDetectorId),
  }),
);

export type PutAnomalyDetectorOutput = typeof PutAnomalyDetectorOutput.Type;

export const DeleteInsightRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleNames: Schema.Array(InsightRuleName),
  }),
);

export type DeleteInsightRulesInput = typeof DeleteInsightRulesInput.Type;

export const DisableInsightRulesInput = DeleteInsightRulesInput;

export type DisableInsightRulesInput = typeof DisableInsightRulesInput.Type;

export const EnableInsightRulesInput = DeleteInsightRulesInput;

export type EnableInsightRulesInput = typeof EnableInsightRulesInput.Type;

export const DeleteInsightRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Failures: Schema.optionalKey(Schema.Array(PartialFailure)),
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

export const DeleteMetricStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: MetricStreamName,
  }),
);

export type DeleteMetricStreamInput = typeof DeleteMetricStreamInput.Type;

export const GetMetricStreamInput = DeleteMetricStreamInput;

export type GetMetricStreamInput = typeof GetMetricStreamInput.Type;

export const StartMetricStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Names: Schema.Array(MetricStreamName),
  }),
);

export type StartMetricStreamsInput = typeof StartMetricStreamsInput.Type;

export const StopMetricStreamsInput = StartMetricStreamsInput;

export type StopMetricStreamsInput = typeof StopMetricStreamsInput.Type;

export const DescribeAlarmHistoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmName: Schema.optionalKey(AlarmName),
    AlarmContributorId: Schema.optionalKey(ContributorId),
    AlarmTypes: Schema.optionalKey(Schema.Array(AlarmType)),
    HistoryItemType: Schema.optionalKey(HistoryItemType),
    StartDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MaxRecords: Schema.optionalKey(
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
    NextToken: Schema.optionalKey(Schema.String),
    ScanBy: Schema.optionalKey(ScanBy),
  }),
);

export type DescribeAlarmHistoryInput = typeof DescribeAlarmHistoryInput.Type;

export const DescribeAlarmsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmNames: Schema.optionalKey(
      Schema.Array(AlarmName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    AlarmNamePrefix: Schema.optionalKey(AlarmNamePrefix),
    AlarmTypes: Schema.optionalKey(Schema.Array(AlarmType)),
    ChildrenOfAlarmName: Schema.optionalKey(AlarmName),
    ParentsOfAlarmName: Schema.optionalKey(AlarmName),
    StateValue: Schema.optionalKey(StateValue),
    ActionPrefix: Schema.optionalKey(ActionPrefix),
    MaxRecords: Schema.optionalKey(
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
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeAlarmsInput = typeof DescribeAlarmsInput.Type;

export const ResourceMetricSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IncludeMetrics: Schema.Array(MetricName).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(500).annotate({
        expected: "a value with a length of at most 500",
      }),
    ),
  }).annotate({ identifier: "ResourceMetricSelection" }),
);

export type ResourceMetricSelection = typeof ResourceMetricSelection.Type;

export const MetricStreamFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Namespace: Schema.optionalKey(Namespace),
    MetricNames: Schema.optionalKey(Schema.Array(MetricName)),
  }).annotate({ identifier: "MetricStreamFilter" }),
);

export type MetricStreamFilter = typeof MetricStreamFilter.Type;

export const OTelEnrichmentMetricSelector = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Namespace: Namespace,
      MetricNames: Schema.optionalKey(
        Schema.Array(MetricName).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    }).annotate({ identifier: "OTelEnrichmentMetricSelector" }),
);

export type OTelEnrichmentMetricSelector =
  typeof OTelEnrichmentMetricSelector.Type;

export const MetricStreamStatisticsMetric = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Namespace: Namespace,
      MetricName: MetricName,
    }).annotate({ identifier: "MetricStreamStatisticsMetric" }),
);

export type MetricStreamStatisticsMetric =
  typeof MetricStreamStatisticsMetric.Type;

export const ListAlarmMuteRulesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmName: Schema.optionalKey(Name),
    Statuses: Schema.optionalKey(Schema.Array(AlarmMuteRuleStatus)),
    MaxRecords: Schema.optionalKey(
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
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListAlarmMuteRulesInput = typeof ListAlarmMuteRulesInput.Type;

export const AlarmMuteRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmMuteRuleArn: Schema.optionalKey(Arn),
    ExpireDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(AlarmMuteRuleStatus),
    MuteType: Schema.optionalKey(Schema.String),
    LastUpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AlarmMuteRuleSummary" }),
);

export type AlarmMuteRuleSummary = typeof AlarmMuteRuleSummary.Type;

export const GetDatasetOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DatasetId: DatasetId,
    Arn: DatasetArn,
    KmsKeyArn: Schema.optionalKey(KmsKeyArn),
  }),
);

export type GetDatasetOutput = typeof GetDatasetOutput.Type;

export const GetInsightRuleReportInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleName: InsightRuleName,
    StartTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EndTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Period: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    MaxContributorCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Metrics: Schema.optionalKey(Schema.Array(InsightRuleMetricName)),
    OrderBy: Schema.optionalKey(InsightRuleOrderBy),
  }),
);

export type GetInsightRuleReportInput = typeof GetInsightRuleReportInput.Type;

export const ListManagedInsightRulesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceARN: AmazonResourceName,
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    }),
);

export type ListManagedInsightRulesInput =
  typeof ListManagedInsightRulesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const PutMetricStreamOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(AmazonResourceName),
  }),
);

export type PutMetricStreamOutput = typeof PutMetricStreamOutput.Type;

export const MetricStreamEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(AmazonResourceName),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastUpdateDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Name: Schema.optionalKey(MetricStreamName),
    FirehoseArn: Schema.optionalKey(AmazonResourceName),
    State: Schema.optionalKey(Schema.String),
    OutputFormat: Schema.optionalKey(MetricStreamOutputFormat),
  }).annotate({ identifier: "MetricStreamEntry" }),
);

export type MetricStreamEntry = typeof MetricStreamEntry.Type;

export const ListDashboardsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardEntries: Schema.optionalKey(Schema.Array(DashboardEntry)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDashboardsOutput = typeof ListDashboardsOutput.Type;

export const PutDashboardOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardValidationMessages: Schema.optionalKey(
      Schema.Array(DashboardValidationMessage),
    ),
  }),
);

export type PutDashboardOutput = typeof PutDashboardOutput.Type;

export const DashboardInvalidInputError = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
    dashboardValidationMessages: Schema.optionalKey(
      Schema.Array(DashboardValidationMessage),
    ),
  }),
);

export type DashboardInvalidInputError = typeof DashboardInvalidInputError.Type;

export const ManagedRuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleName: InsightRuleName,
    State: InsightRuleState,
  }).annotate({ identifier: "ManagedRuleState" }),
);

export type ManagedRuleState = typeof ManagedRuleState.Type;

export const InsightRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: InsightRuleName,
    State: InsightRuleState,
    Schema: Schema.String,
    Definition: InsightRuleDefinition,
    ManagedRule: Schema.optionalKey(Schema.Boolean),
    ApplyOnTransformedLogs: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "InsightRule" }),
);

export type InsightRule = typeof InsightRule.Type;

export const SetAlarmStateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmName: AlarmName,
    StateValue: StateValue,
    StateReason: StateReason,
    StateReasonData: Schema.optionalKey(StateReasonData),
  }),
);

export type SetAlarmStateInput = typeof SetAlarmStateInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema.Array(TagKey),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: DimensionName,
    Value: DimensionValue,
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const DimensionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: DimensionName,
    Value: Schema.optionalKey(DimensionValue),
  }).annotate({ identifier: "DimensionFilter" }),
);

export type DimensionFilter = typeof DimensionFilter.Type;

export const InsightRuleContributor = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Keys: Schema.Array(Schema.String),
    ApproximateAggregateValue: Schema.Number.annotate({
      format: "double",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    Datapoints: Schema.Array(InsightRuleContributorDatapoint),
  }).annotate({ identifier: "InsightRuleContributor" }),
);

export type InsightRuleContributor = typeof InsightRuleContributor.Type;

export const MetricDataResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(MetricId),
    Label: Schema.optionalKey(Schema.String),
    Timestamps: Schema.optionalKey(
      Schema.Array(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Values: Schema.optionalKey(
      Schema.Array(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    StatusCode: Schema.optionalKey(StatusCode),
    Messages: Schema.optionalKey(Schema.Array(MessageData)),
  }).annotate({ identifier: "MetricDataResult" }),
);

export type MetricDataResult = typeof MetricDataResult.Type;

export const Datapoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    SampleCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Average: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Sum: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Minimum: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Maximum: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Unit: Schema.optionalKey(StandardUnit),
    ExtendedStatistics: Schema.optionalKey(DatapointValueMap),
  }).annotate({ identifier: "Datapoint" }),
);

export type Datapoint = typeof Datapoint.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AnomalyDetectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ExcludedTimeRanges: Schema.optionalKey(Schema.Array(Range)),
      MetricTimezone: Schema.optionalKey(AnomalyDetectorMetricTimezone),
      AdaptationSpeed: Schema.optionalKey(AnomalyDetectorAdaptationSpeed),
      OutlierFilteringStrength: Schema.optionalKey(
        AnomalyDetectorOutlierFilteringStrength,
      ),
    }).annotate({ identifier: "AnomalyDetectorConfiguration" }),
);

export type AnomalyDetectorConfiguration =
  typeof AnomalyDetectorConfiguration.Type;

export const ContributorAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AttributeValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(150).annotate({
      expected: "a value with at most 150 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ).annotate({
      identifier: "ContributorAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ContributorAttributes = typeof ContributorAttributes.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Expression: Expression,
    Duration: Duration,
    Timezone: Schema.optionalKey(Timezone),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const WallClockWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Timezone: Schema.optionalKey(Timezone),
  }).annotate({ identifier: "WallClockWindow" }),
);

export type WallClockWindow = typeof WallClockWindow.Type;

export const AlarmTagsPropagation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Enabled: Schema.Boolean,
    IncludedTagKeys: Schema.optionalKey(
      Schema.Array(AlarmTagsPropagationTagKey).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
    ExcludedTagKeys: Schema.optionalKey(
      Schema.Array(AlarmTagsPropagationTagKey).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }).annotate({ identifier: "AlarmTagsPropagation" }),
);

export type AlarmTagsPropagation = typeof AlarmTagsPropagation.Type;

export const ScheduleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ScheduleExpression: ScheduleExpression,
    StartTimeOffset: Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(2592000).annotate({
        expected: "a value less than or equal to 2592000",
      }),
    ),
    EndTimeOffset: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
    ),
  }).annotate({ identifier: "ScheduleConfiguration" }),
);

export type ScheduleConfiguration = typeof ScheduleConfiguration.Type;

export const AlarmPromQLCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Query: Query,
    PendingPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    RecoveryPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
  }).annotate({ identifier: "AlarmPromQLCriteria" }),
);

export type AlarmPromQLCriteria = typeof AlarmPromQLCriteria.Type;

export const EntityKeyAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, EntityKeyAttributesMapValueString).check(
    Schema.isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
    }),
    Schema.isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
    ).annotate({
      identifier: "EntityKeyAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityKeyAttributesMap = typeof EntityKeyAttributesMap.Type;

export const EntityAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, EntityAttributesMapValueString).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ).annotate({
      identifier: "EntityAttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityAttributesMap = typeof EntityAttributesMap.Type;

export const CreateResourceMetricsConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceArn: ResourceArn,
      MetricSelections: Schema.optionalKey(
        Schema.Array(ResourceMetricSelection).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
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
    Schema.Struct({
      ResourceArn: ResourceArn,
      CreatedAt: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      UpdatedAt: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      MetricSelections: Schema.optionalKey(
        Schema.Array(ResourceMetricSelection).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
    }).annotate({ identifier: "ResourceMetricsConfiguration" }),
);

export type ResourceMetricsConfiguration =
  typeof ResourceMetricsConfiguration.Type;

export const GetOTelEnrichmentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: OTelEnrichmentStatus,
    IncludeFilters: Schema.optionalKey(
      Schema.Array(OTelEnrichmentMetricSelector).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ExcludeFilters: Schema.optionalKey(
      Schema.Array(OTelEnrichmentMetricSelector).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type GetOTelEnrichmentOutput = typeof GetOTelEnrichmentOutput.Type;

export const StartOTelEnrichmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IncludeFilters: Schema.optionalKey(
      Schema.Array(OTelEnrichmentMetricSelector).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ExcludeFilters: Schema.optionalKey(
      Schema.Array(OTelEnrichmentMetricSelector).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type StartOTelEnrichmentInput = typeof StartOTelEnrichmentInput.Type;

export const StartOTelEnrichmentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IncludeFilters: Schema.optionalKey(
      Schema.Array(OTelEnrichmentMetricSelector).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ExcludeFilters: Schema.optionalKey(
      Schema.Array(OTelEnrichmentMetricSelector).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type StartOTelEnrichmentOutput = typeof StartOTelEnrichmentOutput.Type;

export const UpdateOTelEnrichmentInput = StartOTelEnrichmentInput;

export type UpdateOTelEnrichmentInput = typeof UpdateOTelEnrichmentInput.Type;

export const UpdateOTelEnrichmentOutput = StartOTelEnrichmentOutput;

export type UpdateOTelEnrichmentOutput = typeof UpdateOTelEnrichmentOutput.Type;

export const MetricStreamStatisticsConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IncludeMetrics: Schema.Array(MetricStreamStatisticsMetric),
      AdditionalStatistics: Schema.Array(Schema.String),
    }).annotate({ identifier: "MetricStreamStatisticsConfiguration" }),
  );

export type MetricStreamStatisticsConfiguration =
  typeof MetricStreamStatisticsConfiguration.Type;

export const ListAlarmMuteRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmMuteRuleSummaries: Schema.optionalKey(
      Schema.Array(AlarmMuteRuleSummary),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListAlarmMuteRulesOutput = typeof ListAlarmMuteRulesOutput.Type;

export const ListMetricStreamsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    Entries: Schema.optionalKey(Schema.Array(MetricStreamEntry)),
  }),
);

export type ListMetricStreamsOutput = typeof ListMetricStreamsOutput.Type;

export const ManagedRuleDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TemplateName: Schema.optionalKey(TemplateName),
    ResourceARN: Schema.optionalKey(AmazonResourceName),
    RuleState: Schema.optionalKey(ManagedRuleState),
  }).annotate({ identifier: "ManagedRuleDescription" }),
);

export type ManagedRuleDescription = typeof ManagedRuleDescription.Type;

export const DescribeInsightRulesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    InsightRules: Schema.optionalKey(Schema.Array(InsightRule)),
  }),
);

export type DescribeInsightRulesOutput = typeof DescribeInsightRulesOutput.Type;

export const DescribeAlarmsForMetricInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MetricName: MetricName,
      Namespace: Namespace,
      Statistic: Schema.optionalKey(Statistic),
      ExtendedStatistic: Schema.optionalKey(Schema.String),
      Dimensions: Schema.optionalKey(
        Schema.Array(Dimension).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(30).annotate({
            expected: "a value with a length of at most 30",
          }),
        ),
      ),
      Period: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Unit: Schema.optionalKey(StandardUnit),
    }),
);

export type DescribeAlarmsForMetricInput =
  typeof DescribeAlarmsForMetricInput.Type;

export const DescribeAnomalyDetectorsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AnomalyDetectorIds: Schema.optionalKey(
        Schema.Array(AnomalyDetectorId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Namespace: Schema.optionalKey(Namespace),
      MetricName: Schema.optionalKey(MetricName),
      Dimensions: Schema.optionalKey(
        Schema.Array(Dimension).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(30).annotate({
            expected: "a value with a length of at most 30",
          }),
        ),
      ),
      AnomalyDetectorTypes: Schema.optionalKey(
        Schema.Array(AnomalyDetectorType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(2).annotate({
            expected: "a value with a length of at most 2",
          }),
        ),
      ),
    }),
);

export type DescribeAnomalyDetectorsInput =
  typeof DescribeAnomalyDetectorsInput.Type;

export const GetMetricStatisticsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Namespace: Namespace,
    MetricName: MetricName,
    Dimensions: Schema.optionalKey(
      Schema.Array(Dimension).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
    ),
    StartTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EndTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Period: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Statistics: Schema.optionalKey(
      Schema.Array(Statistic).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    ExtendedStatistics: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    Unit: Schema.optionalKey(StandardUnit),
  }),
);

export type GetMetricStatisticsInput = typeof GetMetricStatisticsInput.Type;

export const SingleMetricAnomalyDetector = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccountId: Schema.optionalKey(AccountId),
      Namespace: Schema.optionalKey(Namespace),
      MetricName: Schema.optionalKey(MetricName),
      Dimensions: Schema.optionalKey(
        Schema.Array(Dimension).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(30).annotate({
            expected: "a value with a length of at most 30",
          }),
        ),
      ),
      Stat: Schema.optionalKey(AnomalyDetectorMetricStat),
    }).annotate({ identifier: "SingleMetricAnomalyDetector" }),
);

export type SingleMetricAnomalyDetector =
  typeof SingleMetricAnomalyDetector.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Namespace: Schema.optionalKey(Namespace),
    MetricName: Schema.optionalKey(MetricName),
    Dimensions: Schema.optionalKey(
      Schema.Array(Dimension).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
    ),
  }).annotate({ identifier: "Metric" }),
);

export type Metric = typeof Metric.Type;

export const MetricDatum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MetricName: MetricName,
    Dimensions: Schema.optionalKey(
      Schema.Array(Dimension).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
    ),
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Value: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StatisticValues: Schema.optionalKey(StatisticSet),
    Values: Schema.optionalKey(
      Schema.Array(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Counts: Schema.optionalKey(
      Schema.Array(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Unit: Schema.optionalKey(StandardUnit),
    StorageResolution: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "MetricDatum" }),
);

export type MetricDatum = typeof MetricDatum.Type;

export const ListMetricsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Namespace: Schema.optionalKey(Namespace),
    MetricName: Schema.optionalKey(MetricName),
    Dimensions: Schema.optionalKey(
      Schema.Array(DimensionFilter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    RecentlyActive: Schema.optionalKey(RecentlyActive),
    IncludeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
    OwningAccount: Schema.optionalKey(AccountId),
  }),
);

export type ListMetricsInput = typeof ListMetricsInput.Type;

export const GetInsightRuleReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    KeyLabels: Schema.optionalKey(Schema.Array(Schema.String)),
    AggregationStatistic: Schema.optionalKey(Schema.String),
    AggregateValue: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ApproximateUniqueCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Contributors: Schema.optionalKey(Schema.Array(InsightRuleContributor)),
    MetricDatapoints: Schema.optionalKey(
      Schema.Array(InsightRuleMetricDatapoint),
    ),
  }),
);

export type GetInsightRuleReportOutput = typeof GetInsightRuleReportOutput.Type;

export const GetMetricDataOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MetricDataResults: Schema.optionalKey(Schema.Array(MetricDataResult)),
    NextToken: Schema.optionalKey(Schema.String),
    Messages: Schema.optionalKey(Schema.Array(MessageData)),
  }),
);

export type GetMetricDataOutput = typeof GetMetricDataOutput.Type;

export const GetMetricStatisticsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Label: Schema.optionalKey(Schema.String),
    Datapoints: Schema.optionalKey(Schema.Array(Datapoint)),
  }),
);

export type GetMetricStatisticsOutput = typeof GetMetricStatisticsOutput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const PutDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DashboardName: Schema.String,
    DashboardBody: Schema.String,
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type PutDashboardInput = typeof PutDashboardInput.Type;

export const PutInsightRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleName: InsightRuleName,
    RuleState: Schema.optionalKey(InsightRuleState),
    RuleDefinition: InsightRuleDefinition,
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    ApplyOnTransformedLogs: Schema.optionalKey(Schema.Boolean),
  }),
);

export type PutInsightRuleInput = typeof PutInsightRuleInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: AmazonResourceName,
    Tags: Schema.Array(Tag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ManagedRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TemplateName: TemplateName,
    ResourceARN: AmazonResourceName,
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }).annotate({ identifier: "ManagedRule" }),
);

export type ManagedRule = typeof ManagedRule.Type;

export const AlarmContributor = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ContributorId: ContributorId,
    ContributorAttributes: ContributorAttributes,
    StateReason: StateReason,
    StateTransitionedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AlarmContributor" }),
);

export type AlarmContributor = typeof AlarmContributor.Type;

export const AlarmHistoryItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmName: Schema.optionalKey(AlarmName),
    AlarmContributorId: Schema.optionalKey(ContributorId),
    AlarmType: Schema.optionalKey(AlarmType),
    Timestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    HistoryItemType: Schema.optionalKey(HistoryItemType),
    HistorySummary: Schema.optionalKey(HistorySummary),
    HistoryData: Schema.optionalKey(HistoryData),
    AlarmContributorAttributes: Schema.optionalKey(ContributorAttributes),
  }).annotate({ identifier: "AlarmHistoryItem" }),
);

export type AlarmHistoryItem = typeof AlarmHistoryItem.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Schedule: Schedule,
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const EvaluationWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        WallClockWindow: WallClockWindow,
      }).annotate({ title: "WallClockWindow" }),
      Schema.Struct({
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
  Schema.Struct({
    AlarmTagsPropagation: Schema.optionalKey(AlarmTagsPropagation),
  }).annotate({ identifier: "ActionConfiguration" }),
);

export type ActionConfiguration = typeof ActionConfiguration.Type;

export const ScheduledQueryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      QueryString: QueryString,
      LogGroupIdentifiers: Schema.optionalKey(
        Schema.Array(AmazonResourceName).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      QueryARN: Schema.optionalKey(AmazonResourceName),
      ScheduledQueryRoleARN: AmazonResourceName,
      ScheduleConfiguration: ScheduleConfiguration,
      AggregationExpression: AggregationExpression,
      Tags: Schema.optionalKey(Schema.Array(Tag)),
    }).annotate({ identifier: "ScheduledQueryConfiguration" }),
);

export type ScheduledQueryConfiguration =
  typeof ScheduledQueryConfiguration.Type;

export const EvaluationCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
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
  Schema.Struct({
    KeyAttributes: Schema.optionalKey(EntityKeyAttributesMap),
    Attributes: Schema.optionalKey(EntityAttributesMap),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const CreateResourceMetricsConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
  Schema.Struct({
    Arn: Schema.optionalKey(AmazonResourceName),
    Name: Schema.optionalKey(MetricStreamName),
    IncludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilter)),
    ExcludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilter)),
    FirehoseArn: Schema.optionalKey(AmazonResourceName),
    RoleArn: Schema.optionalKey(AmazonResourceName),
    State: Schema.optionalKey(Schema.String),
    CreationDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastUpdateDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OutputFormat: Schema.optionalKey(MetricStreamOutputFormat),
    StatisticsConfigurations: Schema.optionalKey(
      Schema.Array(MetricStreamStatisticsConfiguration),
    ),
    IncludeLinkedAccountsMetrics: Schema.optionalKey(Schema.Boolean),
  }),
);

export type GetMetricStreamOutput = typeof GetMetricStreamOutput.Type;

export const PutMetricStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: MetricStreamName,
    IncludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilter)),
    ExcludeFilters: Schema.optionalKey(Schema.Array(MetricStreamFilter)),
    FirehoseArn: AmazonResourceName,
    RoleArn: AmazonResourceName,
    OutputFormat: MetricStreamOutputFormat,
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    StatisticsConfigurations: Schema.optionalKey(
      Schema.Array(MetricStreamStatisticsConfiguration),
    ),
    IncludeLinkedAccountsMetrics: Schema.optionalKey(Schema.Boolean),
  }),
);

export type PutMetricStreamInput = typeof PutMetricStreamInput.Type;

export const ListManagedInsightRulesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ManagedRules: Schema.optionalKey(Schema.Array(ManagedRuleDescription)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListManagedInsightRulesOutput =
  typeof ListManagedInsightRulesOutput.Type;

export const ListMetricsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Metrics: Schema.optionalKey(Schema.Array(Metric)),
    NextToken: Schema.optionalKey(Schema.String),
    OwningAccounts: Schema.optionalKey(Schema.Array(AccountId)),
  }),
);

export type ListMetricsOutput = typeof ListMetricsOutput.Type;

export const MetricStat = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Metric: Metric,
    Period: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Stat: Schema.String,
    Unit: Schema.optionalKey(StandardUnit),
  }).annotate({ identifier: "MetricStat" }),
);

export type MetricStat = typeof MetricStat.Type;

export const PutManagedInsightRulesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ManagedRules: Schema.Array(ManagedRule),
    }),
);

export type PutManagedInsightRulesInput =
  typeof PutManagedInsightRulesInput.Type;

export const DescribeAlarmContributorsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AlarmContributors: Schema.Array(AlarmContributor),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeAlarmContributorsOutput =
  typeof DescribeAlarmContributorsOutput.Type;

export const DescribeAlarmHistoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmHistoryItems: Schema.optionalKey(Schema.Array(AlarmHistoryItem)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeAlarmHistoryOutput = typeof DescribeAlarmHistoryOutput.Type;

export const GetAlarmMuteRuleOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Name),
    AlarmMuteRuleArn: Schema.optionalKey(Arn),
    Description: Schema.optionalKey(AlarmDescription),
    Rule: Schema.optionalKey(Rule),
    MuteTargets: Schema.optionalKey(MuteTargets),
    StartDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExpireDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Status: Schema.optionalKey(AlarmMuteRuleStatus),
    LastUpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MuteType: Schema.optionalKey(Schema.String),
  }),
);

export type GetAlarmMuteRuleOutput = typeof GetAlarmMuteRuleOutput.Type;

export const PutAlarmMuteRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Name,
    Description: Schema.optionalKey(AlarmDescription),
    Rule: Rule,
    MuteTargets: Schema.optionalKey(MuteTargets),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    StartDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExpireDate: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type PutAlarmMuteRuleInput = typeof PutAlarmMuteRuleInput.Type;

export const PutCompositeAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActionsEnabled: Schema.optionalKey(Schema.Boolean),
    AlarmActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    AlarmDescription: Schema.optionalKey(AlarmDescription),
    AlarmName: AlarmName,
    AlarmRule: AlarmRule,
    InsufficientDataActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    OKActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    ActionsSuppressor: Schema.optionalKey(AlarmArn),
    ActionsSuppressorWaitPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ActionsSuppressorExtensionPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ActionConfiguration: Schema.optionalKey(ActionConfiguration),
  }),
);

export type PutCompositeAlarmInput = typeof PutCompositeAlarmInput.Type;

export const CompositeAlarm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ActionsEnabled: Schema.optionalKey(Schema.Boolean),
    AlarmActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    AlarmArn: Schema.optionalKey(AlarmArn),
    AlarmConfigurationUpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    AlarmDescription: Schema.optionalKey(AlarmDescription),
    AlarmName: Schema.optionalKey(AlarmName),
    AlarmRule: Schema.optionalKey(AlarmRule),
    InsufficientDataActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    OKActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    StateReason: Schema.optionalKey(StateReason),
    StateReasonData: Schema.optionalKey(StateReasonData),
    StateUpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StateValue: Schema.optionalKey(StateValue),
    StateTransitionedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ActionsSuppressedBy: Schema.optionalKey(ActionsSuppressedBy),
    ActionsSuppressedReason: Schema.optionalKey(ActionsSuppressedReason),
    ActionsSuppressor: Schema.optionalKey(AlarmArn),
    ActionsSuppressorWaitPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ActionsSuppressorExtensionPeriod: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ActionConfiguration: Schema.optionalKey(ActionConfiguration),
  }).annotate({ identifier: "CompositeAlarm" }),
);

export type CompositeAlarm = typeof CompositeAlarm.Type;

export const PutLogAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmName: AlarmName,
    AlarmDescription: Schema.optionalKey(AlarmDescription),
    ScheduledQueryConfiguration: ScheduledQueryConfiguration,
    ActionLogLineCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ActionLogLineRoleArn: Schema.optionalKey(Schema.String),
    ActionsEnabled: Schema.optionalKey(Schema.Boolean),
    OKActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    AlarmActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    InsufficientDataActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    QueryResultsToEvaluate: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    QueryResultsToAlarm: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Threshold: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    ComparisonOperator: ComparisonOperator,
    TreatMissingData: Schema.optionalKey(TreatMissingData),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    WarmUpConfiguration: Schema.optionalKey(WarmUpConfiguration),
    ActionConfiguration: Schema.optionalKey(ActionConfiguration),
  }),
);

export type PutLogAlarmInput = typeof PutLogAlarmInput.Type;

export const LogAlarm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmName: Schema.optionalKey(AlarmName),
    AlarmArn: Schema.optionalKey(AlarmArn),
    AlarmDescription: Schema.optionalKey(AlarmDescription),
    AlarmConfigurationUpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ActionsEnabled: Schema.optionalKey(Schema.Boolean),
    OKActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    AlarmActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    InsufficientDataActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    StateValue: Schema.optionalKey(StateValue),
    StateReason: Schema.optionalKey(StateReason),
    StateReasonData: Schema.optionalKey(StateReasonData),
    StateUpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ScheduledQueryConfiguration: Schema.optionalKey(
      ScheduledQueryConfiguration,
    ),
    QueryResultsToEvaluate: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    QueryResultsToAlarm: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Threshold: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ComparisonOperator: Schema.optionalKey(ComparisonOperator),
    TreatMissingData: Schema.optionalKey(TreatMissingData),
    StateTransitionedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EvaluationState: Schema.optionalKey(EvaluationState),
    ActionLogLineCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    ActionLogLineRoleArn: Schema.optionalKey(Schema.String),
    WarmUpConfiguration: Schema.optionalKey(WarmUpConfiguration),
    ActionConfiguration: Schema.optionalKey(ActionConfiguration),
  }).annotate({ identifier: "LogAlarm" }),
);

export type LogAlarm = typeof LogAlarm.Type;

export const EntityMetricData = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Entity: Schema.optionalKey(Entity),
    MetricData: Schema.optionalKey(Schema.Array(MetricDatum)),
  }).annotate({ identifier: "EntityMetricData" }),
);

export type EntityMetricData = typeof EntityMetricData.Type;

export const MetricDataQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: MetricId,
    MetricStat: Schema.optionalKey(MetricStat),
    Expression: Schema.optionalKey(MetricExpression),
    Label: Schema.optionalKey(Schema.String),
    ReturnData: Schema.optionalKey(Schema.Boolean),
    Period: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    AccountId: Schema.optionalKey(AccountId),
  }).annotate({ identifier: "MetricDataQuery" }),
);

export type MetricDataQuery = typeof MetricDataQuery.Type;

export const PutMetricDataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Namespace: Namespace,
    MetricData: Schema.optionalKey(Schema.Array(MetricDatum)),
    EntityMetricData: Schema.optionalKey(Schema.Array(EntityMetricData)),
    StrictEntityValidation: Schema.optionalKey(Schema.Boolean),
  }),
);

export type PutMetricDataInput = typeof PutMetricDataInput.Type;

export const GetMetricDataInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MetricDataQueries: Schema.Array(MetricDataQuery),
    StartTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EndTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    ScanBy: Schema.optionalKey(ScanBy),
    MaxDatapoints: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    LabelOptions: Schema.optionalKey(LabelOptions),
  }),
);

export type GetMetricDataInput = typeof GetMetricDataInput.Type;

export const PutMetricAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmName: AlarmName,
    AlarmDescription: Schema.optionalKey(AlarmDescription),
    ActionsEnabled: Schema.optionalKey(Schema.Boolean),
    OKActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    AlarmActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    InsufficientDataActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    MetricName: Schema.optionalKey(MetricName),
    Namespace: Schema.optionalKey(Namespace),
    Statistic: Schema.optionalKey(Statistic),
    ExtendedStatistic: Schema.optionalKey(Schema.String),
    Dimensions: Schema.optionalKey(
      Schema.Array(Dimension).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
    ),
    Period: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Unit: Schema.optionalKey(StandardUnit),
    EvaluationPeriods: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DatapointsToAlarm: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Threshold: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ComparisonOperator: Schema.optionalKey(ComparisonOperator),
    TreatMissingData: Schema.optionalKey(TreatMissingData),
    EvaluateLowSampleCountPercentile: Schema.optionalKey(
      EvaluateLowSampleCountPercentile,
    ),
    Metrics: Schema.optionalKey(Schema.Array(MetricDataQuery)),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    ThresholdMetricId: Schema.optionalKey(MetricId),
    EvaluationWindow: Schema.optionalKey(EvaluationWindow),
    WarmUpConfiguration: Schema.optionalKey(WarmUpConfiguration),
    EvaluationCriteria: Schema.optionalKey(EvaluationCriteria),
    EvaluationInterval: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
    ActionConfiguration: Schema.optionalKey(ActionConfiguration),
  }),
);

export type PutMetricAlarmInput = typeof PutMetricAlarmInput.Type;

export const MetricMathAnomalyDetector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MetricDataQueries: Schema.optionalKey(Schema.Array(MetricDataQuery)),
  }).annotate({ identifier: "MetricMathAnomalyDetector" }),
);

export type MetricMathAnomalyDetector = typeof MetricMathAnomalyDetector.Type;

export const MetricAlarm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AlarmName: Schema.optionalKey(AlarmName),
    AlarmArn: Schema.optionalKey(AlarmArn),
    AlarmDescription: Schema.optionalKey(AlarmDescription),
    AlarmConfigurationUpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ActionsEnabled: Schema.optionalKey(Schema.Boolean),
    OKActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    AlarmActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    InsufficientDataActions: Schema.optionalKey(
      Schema.Array(ResourceName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    StateValue: Schema.optionalKey(StateValue),
    StateReason: Schema.optionalKey(StateReason),
    StateReasonData: Schema.optionalKey(StateReasonData),
    StateUpdatedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    MetricName: Schema.optionalKey(MetricName),
    Namespace: Schema.optionalKey(Namespace),
    Statistic: Schema.optionalKey(Statistic),
    ExtendedStatistic: Schema.optionalKey(Schema.String),
    Dimensions: Schema.optionalKey(
      Schema.Array(Dimension).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
    ),
    Period: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Unit: Schema.optionalKey(StandardUnit),
    EvaluationPeriods: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DatapointsToAlarm: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Threshold: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ComparisonOperator: Schema.optionalKey(ComparisonOperator),
    TreatMissingData: Schema.optionalKey(TreatMissingData),
    EvaluateLowSampleCountPercentile: Schema.optionalKey(
      EvaluateLowSampleCountPercentile,
    ),
    Metrics: Schema.optionalKey(Schema.Array(MetricDataQuery)),
    ThresholdMetricId: Schema.optionalKey(MetricId),
    EvaluationState: Schema.optionalKey(EvaluationState),
    StateTransitionedTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EvaluationWindow: Schema.optionalKey(EvaluationWindow),
    WarmUpConfiguration: Schema.optionalKey(WarmUpConfiguration),
    EvaluationCriteria: Schema.optionalKey(EvaluationCriteria),
    EvaluationInterval: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
    ),
    ActionConfiguration: Schema.optionalKey(ActionConfiguration),
  }).annotate({ identifier: "MetricAlarm" }),
);

export type MetricAlarm = typeof MetricAlarm.Type;

export const DeleteAnomalyDetectorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AnomalyDetectorId: Schema.optionalKey(AnomalyDetectorId),
    Namespace: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern,
      ),
    ),
    MetricName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    Dimensions: Schema.optionalKey(
      Schema.Array(Dimension).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
    ),
    Stat: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_2,
      ),
    ),
    SingleMetricAnomalyDetector: Schema.optionalKey(
      SingleMetricAnomalyDetector,
    ),
    MetricMathAnomalyDetector: Schema.optionalKey(MetricMathAnomalyDetector),
  }),
);

export type DeleteAnomalyDetectorInput = typeof DeleteAnomalyDetectorInput.Type;

export const PutAnomalyDetectorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Namespace: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern,
      ),
    ),
    MetricName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    Dimensions: Schema.optionalKey(
      Schema.Array(Dimension).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
    ),
    Stat: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_2,
      ),
    ),
    Configuration: Schema.optionalKey(AnomalyDetectorConfiguration),
    MetricCharacteristics: Schema.optionalKey(MetricCharacteristics),
    SingleMetricAnomalyDetector: Schema.optionalKey(
      SingleMetricAnomalyDetector,
    ),
    MetricMathAnomalyDetector: Schema.optionalKey(MetricMathAnomalyDetector),
  }),
);

export type PutAnomalyDetectorInput = typeof PutAnomalyDetectorInput.Type;

export const AnomalyDetector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AnomalyDetectorId: Schema.optionalKey(AnomalyDetectorId),
    Namespace: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
        schemaPattern,
      ),
    ),
    MetricName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    Dimensions: Schema.optionalKey(
      Schema.Array(Dimension).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(30).annotate({
          expected: "a value with a length of at most 30",
        }),
      ),
    ),
    Stat: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_2,
      ),
    ),
    Configuration: Schema.optionalKey(AnomalyDetectorConfiguration),
    StateValue: Schema.optionalKey(AnomalyDetectorStateValue),
    MetricCharacteristics: Schema.optionalKey(MetricCharacteristics),
    SingleMetricAnomalyDetector: Schema.optionalKey(
      SingleMetricAnomalyDetector,
    ),
    MetricMathAnomalyDetector: Schema.optionalKey(MetricMathAnomalyDetector),
  }).annotate({ identifier: "AnomalyDetector" }),
);

export type AnomalyDetector = typeof AnomalyDetector.Type;

export const DescribeAlarmsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CompositeAlarms: Schema.optionalKey(Schema.Array(CompositeAlarm)),
    MetricAlarms: Schema.optionalKey(Schema.Array(MetricAlarm)),
    LogAlarms: Schema.optionalKey(Schema.Array(LogAlarm)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeAlarmsOutput = typeof DescribeAlarmsOutput.Type;

export const DescribeAlarmsForMetricOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MetricAlarms: Schema.optionalKey(Schema.Array(MetricAlarm)),
    }),
);

export type DescribeAlarmsForMetricOutput =
  typeof DescribeAlarmsForMetricOutput.Type;

export const DescribeAnomalyDetectorsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AnomalyDetectors: Schema.optionalKey(Schema.Array(AnomalyDetector)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeAnomalyDetectorsOutput =
  typeof DescribeAnomalyDetectorsOutput.Type;
