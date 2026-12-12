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
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?![^:\\\\]*\\/action\\/|(?i:.*<script>.*<\\/script>.*))[^:\\\\]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-eusc|-cn|-us-gov|-iso|-iso-[a-z]{1})?:iam::\\d{12}:role(\\u002F[\\u0021-\\u007F]+\\u002F|\\u002F)[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:(billing)::[0-9]{12}:billingview\\/[a-zA-Z0-9/:_\\+=\\.\\-@]{0,75}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(.*[\\n\\r\\t\\f ]?)*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9]*\\.)?[0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-eusc|-cn|-us-gov|-iso|-iso-[a-z]{1})?:iam::(\\d{12}|aws):policy(\\u002F[\\u0021-\\u007F]+\\u002F|\\u002F)[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\u0021-\\u007F]+\\u002F)?[\\w+=,.@-]+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)|(\\d{12})$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\w{2,4}-\\w+(-\\w+)?-\\d$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^i-(\\w{8}|\\w{17})$|^[a-zA-Z]([\\w-]{0,61}\\w)?$",
      "u",
    ),
  ),
);

export const BillingViewHealthStatusException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
    }),
  );

export type BillingViewHealthStatusException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidParameterException = BillingViewHealthStatusException;

export type InvalidParameterException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ThrottlingException = BillingViewHealthStatusException;

export type ThrottlingException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = BillingViewHealthStatusException;

export type ServiceQuotaExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccessDeniedException = BillingViewHealthStatusException;

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const NotFoundException = BillingViewHealthStatusException;

export type NotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const CreationLimitExceededException = BillingViewHealthStatusException;

export type CreationLimitExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DuplicateRecordException = BillingViewHealthStatusException;

export type DuplicateRecordException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InternalErrorException = BillingViewHealthStatusException;

export type InternalErrorException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ResourceLockedException = BillingViewHealthStatusException;

export type ResourceLockedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidNextTokenException = BillingViewHealthStatusException;

export type InvalidNextTokenException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ExpiredNextTokenException = BillingViewHealthStatusException;

export type ExpiredNextTokenException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema_String.Type;

export const BudgetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "BudgetName" }),
  ),
);

export type BudgetName = typeof Schema_String.Type;

export const NotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTUAL"),
    Schema_Literal("FORECASTED"),
  ]).annotate({ identifier: "NotificationType" }),
);

export type NotificationType = "ACTUAL" | "FORECASTED";

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("APPLY_IAM_POLICY"),
    Schema_Literal("APPLY_SCP_POLICY"),
    Schema_Literal("RUN_SSM_DOCUMENTS"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType =
  | "APPLY_IAM_POLICY"
  | "APPLY_SCP_POLICY"
  | "RUN_SSM_DOCUMENTS";

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(618),
    schemaPattern_3.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof Schema_String.Type;

export const ApprovalModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AUTOMATIC"),
    Schema_Literal("MANUAL"),
  ]).annotate({ identifier: "ApprovalModel" }),
);

export type ApprovalModel = "AUTOMATIC" | "MANUAL";

export const ActionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_4.annotate({ identifier: "ActionId" }),
  ),
);

export type ActionId = typeof Schema_String.Type;

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Start: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    End: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimePeriod" }),
);

export type TimePeriod = {
  readonly Start?: typeof Schema_Number.Type;
  readonly End?: typeof Schema_Number.Type;
};

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2147483647),
    schemaPattern_5.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof Schema_String.Type;

export const ExecutionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("APPROVE_BUDGET_ACTION"),
    Schema_Literal("RETRY_BUDGET_ACTION"),
    Schema_Literal("REVERSE_BUDGET_ACTION"),
    Schema_Literal("RESET_BUDGET_ACTION"),
  ]).annotate({ identifier: "ExecutionType" }),
);

export type ExecutionType =
  | "APPROVE_BUDGET_ACTION"
  | "RETRY_BUDGET_ACTION"
  | "REVERSE_BUDGET_ACTION"
  | "RESET_BUDGET_ACTION";

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof Schema_String.Type;

export const CostTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IncludeTax: Schema_optionalKey(Schema_Boolean),
    IncludeSubscription: Schema_optionalKey(Schema_Boolean),
    UseBlended: Schema_optionalKey(Schema_Boolean),
    IncludeRefund: Schema_optionalKey(Schema_Boolean),
    IncludeCredit: Schema_optionalKey(Schema_Boolean),
    IncludeUpfront: Schema_optionalKey(Schema_Boolean),
    IncludeRecurring: Schema_optionalKey(Schema_Boolean),
    IncludeOtherSubscription: Schema_optionalKey(Schema_Boolean),
    IncludeSupport: Schema_optionalKey(Schema_Boolean),
    IncludeDiscount: Schema_optionalKey(Schema_Boolean),
    UseAmortized: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "CostTypes" }),
);

export type CostTypes = {
  readonly IncludeTax?: typeof Schema_Boolean.Type;
  readonly IncludeSubscription?: typeof Schema_Boolean.Type;
  readonly UseBlended?: typeof Schema_Boolean.Type;
  readonly IncludeRefund?: typeof Schema_Boolean.Type;
  readonly IncludeCredit?: typeof Schema_Boolean.Type;
  readonly IncludeUpfront?: typeof Schema_Boolean.Type;
  readonly IncludeRecurring?: typeof Schema_Boolean.Type;
  readonly IncludeOtherSubscription?: typeof Schema_Boolean.Type;
  readonly IncludeSupport?: typeof Schema_Boolean.Type;
  readonly IncludeDiscount?: typeof Schema_Boolean.Type;
  readonly UseAmortized?: typeof Schema_Boolean.Type;
};

export const TimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DAILY"),
    Schema_Literal("MONTHLY"),
    Schema_Literal("QUARTERLY"),
    Schema_Literal("ANNUALLY"),
    Schema_Literal("CUSTOM"),
  ]).annotate({ identifier: "TimeUnit" }),
);

export type TimeUnit =
  | "DAILY"
  | "MONTHLY"
  | "QUARTERLY"
  | "ANNUALLY"
  | "CUSTOM";

export const BudgetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("USAGE"),
    Schema_Literal("COST"),
    Schema_Literal("RI_UTILIZATION"),
    Schema_Literal("RI_COVERAGE"),
    Schema_Literal("SAVINGS_PLANS_UTILIZATION"),
    Schema_Literal("SAVINGS_PLANS_COVERAGE"),
  ]).annotate({ identifier: "BudgetType" }),
);

export type BudgetType =
  | "USAGE"
  | "COST"
  | "RI_UTILIZATION"
  | "RI_COVERAGE"
  | "SAVINGS_PLANS_UTILIZATION"
  | "SAVINGS_PLANS_COVERAGE";

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BlendedCost"),
    Schema_Literal("UnblendedCost"),
    Schema_Literal("AmortizedCost"),
    Schema_Literal("NetUnblendedCost"),
    Schema_Literal("NetAmortizedCost"),
    Schema_Literal("UsageQuantity"),
    Schema_Literal("NormalizedUsageAmount"),
    Schema_Literal("Hours"),
  ]).annotate({ identifier: "Metric" }),
);

export type Metric =
  | "BlendedCost"
  | "UnblendedCost"
  | "AmortizedCost"
  | "NetUnblendedCost"
  | "NetAmortizedCost"
  | "UsageQuantity"
  | "NormalizedUsageAmount"
  | "Hours";

export const BillingViewArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "BillingViewArn" }),
  ),
);

export type BillingViewArn = typeof Schema_String.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof Schema_String.Type;

export const ThresholdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PERCENTAGE"),
    Schema_Literal("ABSOLUTE_VALUE"),
  ]).annotate({ identifier: "ThresholdType" }),
);

export type ThresholdType = "PERCENTAGE" | "ABSOLUTE_VALUE";

export const SubscriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SNS"), Schema_Literal("EMAIL")]).annotate({
    identifier: "SubscriptionType",
  }),
);

export type SubscriptionType = "SNS" | "EMAIL";

export const SubscriberAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2147483647),
    schemaPattern_7.annotate({ identifier: "SubscriberAddress" }),
  ),
);

export type SubscriberAddress = typeof Schema_String.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GREATER_THAN"),
    Schema_Literal("LESS_THAN"),
    Schema_Literal("EQUAL_TO"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = "GREATER_THAN" | "LESS_THAN" | "EQUAL_TO";

export const NotificationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OK"), Schema_Literal("ALARM")]).annotate({
    identifier: "NotificationState",
  }),
);

export type NotificationState = "OK" | "ALARM";

export const ActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STANDBY"),
    Schema_Literal("PENDING"),
    Schema_Literal("EXECUTION_IN_PROGRESS"),
    Schema_Literal("EXECUTION_SUCCESS"),
    Schema_Literal("EXECUTION_FAILURE"),
    Schema_Literal("REVERSE_IN_PROGRESS"),
    Schema_Literal("REVERSE_SUCCESS"),
    Schema_Literal("REVERSE_FAILURE"),
    Schema_Literal("RESET_IN_PROGRESS"),
    Schema_Literal("RESET_FAILURE"),
  ]).annotate({ identifier: "ActionStatus" }),
);

export type ActionStatus =
  | "STANDBY"
  | "PENDING"
  | "EXECUTION_IN_PROGRESS"
  | "EXECUTION_SUCCESS"
  | "EXECUTION_FAILURE"
  | "REVERSE_IN_PROGRESS"
  | "REVERSE_SUCCESS"
  | "REVERSE_FAILURE"
  | "RESET_IN_PROGRESS"
  | "RESET_FAILURE";

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SYSTEM"),
    Schema_Literal("CREATE_ACTION"),
    Schema_Literal("DELETE_ACTION"),
    Schema_Literal("UPDATE_ACTION"),
    Schema_Literal("EXECUTE_ACTION"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType =
  | "SYSTEM"
  | "CREATE_ACTION"
  | "DELETE_ACTION"
  | "UPDATE_ACTION"
  | "EXECUTE_ACTION";

export const NumericValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2147483647),
    schemaPattern_8.annotate({ identifier: "NumericValue" }),
  ),
);

export type NumericValue = typeof Schema_String.Type;

export const UnitValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2147483647),
    schemaPattern_5.annotate({ identifier: "UnitValue" }),
  ),
);

export type UnitValue = typeof Schema_String.Type;

export const DimensionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2147483647),
    schemaPattern_9.annotate({ identifier: "DimensionValue" }),
  ),
);

export type DimensionValue = typeof Schema_String.Type;

export const AutoAdjustType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HISTORICAL"),
    Schema_Literal("FORECAST"),
  ]).annotate({ identifier: "AutoAdjustType" }),
);

export type AutoAdjustType = "HISTORICAL" | "FORECAST";

export const HistoricalOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BudgetAdjustmentPeriod: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
    LookBackAvailablePeriods: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
  }).annotate({ identifier: "HistoricalOptions" }),
);

export type HistoricalOptions = {
  readonly BudgetAdjustmentPeriod: typeof Schema_Number.Type;
  readonly LookBackAvailablePeriods?: typeof Schema_Number.Type;
};

export const HealthStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
  ]).annotate({ identifier: "HealthStatusValue" }),
);

export type HealthStatusValue = "HEALTHY" | "UNHEALTHY";

export const HealthStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BILLING_VIEW_NO_ACCESS"),
    Schema_Literal("BILLING_VIEW_UNHEALTHY"),
    Schema_Literal("FILTER_INVALID"),
    Schema_Literal("MULTI_YEAR_HISTORICAL_DATA_DISABLED"),
  ]).annotate({ identifier: "HealthStatusReason" }),
);

export type HealthStatusReason =
  | "BILLING_VIEW_NO_ACCESS"
  | "BILLING_VIEW_UNHEALTHY"
  | "FILTER_INVALID"
  | "MULTI_YEAR_HISTORICAL_DATA_DISABLED";

export const PolicyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(25),
    Schema_isMaxCodePoints(684),
    schemaPattern_10.annotate({ identifier: "PolicyArn" }),
  ),
);

export type PolicyArn = typeof Schema_String.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(576),
    schemaPattern_11.annotate({ identifier: "Role" }),
  ),
);

export type Role = typeof Schema_String.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(640),
    schemaPattern_11.annotate({ identifier: "Group" }),
  ),
);

export type Group = typeof Schema_String.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(576),
    schemaPattern_11.annotate({ identifier: "User" }),
  ),
);

export type User = typeof Schema_String.Type;

export const PolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(130),
    schemaPattern_12.annotate({ identifier: "PolicyId" }),
  ),
);

export type PolicyId = typeof Schema_String.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(68),
    schemaPattern_13.annotate({ identifier: "TargetId" }),
  ),
);

export type TargetId = typeof Schema_String.Type;

export const ActionSubType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STOP_EC2_INSTANCES"),
    Schema_Literal("STOP_RDS_INSTANCES"),
  ]).annotate({ identifier: "ActionSubType" }),
);

export type ActionSubType = "STOP_EC2_INSTANCES" | "STOP_RDS_INSTANCES";

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(9),
    Schema_isMaxCodePoints(20),
    schemaPattern_14.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Schema_String.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_15.annotate({ identifier: "InstanceId" }),
  ),
);

export type InstanceId = typeof Schema_String.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AZ"),
    Schema_Literal("INSTANCE_TYPE"),
    Schema_Literal("LINKED_ACCOUNT"),
    Schema_Literal("LINKED_ACCOUNT_NAME"),
    Schema_Literal("OPERATION"),
    Schema_Literal("PURCHASE_TYPE"),
    Schema_Literal("REGION"),
    Schema_Literal("SERVICE"),
    Schema_Literal("SERVICE_CODE"),
    Schema_Literal("USAGE_TYPE"),
    Schema_Literal("USAGE_TYPE_GROUP"),
    Schema_Literal("RECORD_TYPE"),
    Schema_Literal("OPERATING_SYSTEM"),
    Schema_Literal("TENANCY"),
    Schema_Literal("SCOPE"),
    Schema_Literal("PLATFORM"),
    Schema_Literal("SUBSCRIPTION_ID"),
    Schema_Literal("LEGAL_ENTITY_NAME"),
    Schema_Literal("INVOICING_ENTITY"),
    Schema_Literal("DEPLOYMENT_OPTION"),
    Schema_Literal("DATABASE_ENGINE"),
    Schema_Literal("CACHE_ENGINE"),
    Schema_Literal("INSTANCE_TYPE_FAMILY"),
    Schema_Literal("BILLING_ENTITY"),
    Schema_Literal("RESERVATION_ID"),
    Schema_Literal("RESOURCE_ID"),
    Schema_Literal("RIGHTSIZING_TYPE"),
    Schema_Literal("SAVINGS_PLANS_TYPE"),
    Schema_Literal("SAVINGS_PLAN_ARN"),
    Schema_Literal("PAYMENT_OPTION"),
    Schema_Literal("RESERVATION_MODIFIED"),
    Schema_Literal("TAG_KEY"),
    Schema_Literal("COST_CATEGORY_NAME"),
  ]).annotate({ identifier: "Dimension" }),
);

export type Dimension =
  | "AZ"
  | "INSTANCE_TYPE"
  | "LINKED_ACCOUNT"
  | "LINKED_ACCOUNT_NAME"
  | "OPERATION"
  | "PURCHASE_TYPE"
  | "REGION"
  | "SERVICE"
  | "SERVICE_CODE"
  | "USAGE_TYPE"
  | "USAGE_TYPE_GROUP"
  | "RECORD_TYPE"
  | "OPERATING_SYSTEM"
  | "TENANCY"
  | "SCOPE"
  | "PLATFORM"
  | "SUBSCRIPTION_ID"
  | "LEGAL_ENTITY_NAME"
  | "INVOICING_ENTITY"
  | "DEPLOYMENT_OPTION"
  | "DATABASE_ENGINE"
  | "CACHE_ENGINE"
  | "INSTANCE_TYPE_FAMILY"
  | "BILLING_ENTITY"
  | "RESERVATION_ID"
  | "RESOURCE_ID"
  | "RIGHTSIZING_TYPE"
  | "SAVINGS_PLANS_TYPE"
  | "SAVINGS_PLAN_ARN"
  | "PAYMENT_OPTION"
  | "RESERVATION_MODIFIED"
  | "TAG_KEY"
  | "COST_CATEGORY_NAME";

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_9.annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Schema_String.Type;

export const MatchOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("ABSENT"),
    Schema_Literal("STARTS_WITH"),
    Schema_Literal("ENDS_WITH"),
    Schema_Literal("CONTAINS"),
    Schema_Literal("GREATER_THAN_OR_EQUAL"),
    Schema_Literal("CASE_SENSITIVE"),
    Schema_Literal("CASE_INSENSITIVE"),
  ]).annotate({ identifier: "MatchOption" }),
);

export type MatchOption =
  | "EQUALS"
  | "ABSENT"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "GREATER_THAN_OR_EQUAL"
  | "CASE_SENSITIVE"
  | "CASE_INSENSITIVE";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_9.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const ProductAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_9.annotate({ identifier: "ProductAttributeName" }),
  ),
);

export type ProductAttributeName = typeof Schema_String.Type;

export const DeleteBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
  }),
);

export type DeleteBudgetRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
};

export const DescribeBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    ShowFilterExpression: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeBudgetRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly ShowFilterExpression?: typeof Schema_Boolean.Type;
};

export const CreateBudgetActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    ActionId: ActionId,
  }),
);

export type CreateBudgetActionResponse = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly ActionId: ActionId;
};

export const DeleteBudgetActionRequest = CreateBudgetActionResponse;

export type DeleteBudgetActionRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly ActionId: ActionId;
};

export const DescribeBudgetActionRequest = CreateBudgetActionResponse;

export type DescribeBudgetActionRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly ActionId: ActionId;
};

export const DescribeBudgetActionHistoriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: AccountId,
      BudgetName: BudgetName,
      ActionId: ActionId,
      TimePeriod: Schema_optionalKey(TimePeriod),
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
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeBudgetActionHistoriesRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly ActionId: ActionId;
  readonly TimePeriod?: TimePeriod;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const DescribeBudgetActionsForAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: AccountId,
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
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeBudgetActionsForAccountRequest = {
  readonly AccountId: AccountId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const DescribeBudgetActionsForBudgetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: AccountId,
      BudgetName: BudgetName,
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
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeBudgetActionsForBudgetRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const DescribeBudgetNotificationsForAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: AccountId,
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
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeBudgetNotificationsForAccountRequest = {
  readonly AccountId: AccountId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const DescribeBudgetPerformanceHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: AccountId,
      BudgetName: BudgetName,
      TimePeriod: Schema_optionalKey(TimePeriod),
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
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeBudgetPerformanceHistoryRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly TimePeriod?: TimePeriod;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const DescribeBudgetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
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
    NextToken: Schema_optionalKey(GenericString),
    ShowFilterExpression: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeBudgetsRequest = {
  readonly AccountId: AccountId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
  readonly ShowFilterExpression?: typeof Schema_Boolean.Type;
};

export const DescribeNotificationsForBudgetRequest =
  DescribeBudgetActionsForBudgetRequest;

export type DescribeNotificationsForBudgetRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const ExecuteBudgetActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    ActionId: ActionId,
    ExecutionType: ExecutionType,
  }),
);

export type ExecuteBudgetActionRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly ActionId: ActionId;
  readonly ExecutionType: ExecutionType;
};

export const ExecuteBudgetActionResponse = ExecuteBudgetActionRequest;

export type ExecuteBudgetActionResponse = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly ActionId: ActionId;
  readonly ExecutionType: ExecutionType;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    ResourceTagKeys: Schema_Array(ResourceTagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly ResourceTagKeys: ReadonlyArray<ResourceTagKey>;
};

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: ResourceTagKey,
    Value: ResourceTagValue,
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = {
  readonly Key: ResourceTagKey;
  readonly Value: ResourceTagValue;
};

export const ActionThreshold = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionThresholdValue: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(15000000000000).annotate({
        expected: "a value less than or equal to 15000000000000",
      }),
    ),
    ActionThresholdType: ThresholdType,
  }).annotate({ identifier: "ActionThreshold" }),
);

export type ActionThreshold = {
  readonly ActionThresholdValue: typeof Schema_Number.Type;
  readonly ActionThresholdType: ThresholdType;
};

export const Subscriber = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubscriptionType: SubscriptionType,
    Address: SubscriberAddress,
  }).annotate({ identifier: "Subscriber" }),
);

export type Subscriber = {
  readonly SubscriptionType: SubscriptionType;
  readonly Address: SubscriberAddress;
};

export const Notification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotificationType: NotificationType,
    ComparisonOperator: ComparisonOperator,
    Threshold: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(15000000000000).annotate({
        expected: "a value less than or equal to 15000000000000",
      }),
    ),
    ThresholdType: Schema_optionalKey(ThresholdType),
    NotificationState: Schema_optionalKey(NotificationState),
  }).annotate({ identifier: "Notification" }),
);

export type Notification = {
  readonly NotificationType: NotificationType;
  readonly ComparisonOperator: ComparisonOperator;
  readonly Threshold: typeof Schema_Number.Type;
  readonly ThresholdType?: ThresholdType;
  readonly NotificationState?: NotificationState;
};

export const Spend = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Amount: NumericValue,
    Unit: UnitValue,
  }).annotate({ identifier: "Spend" }),
);

export type Spend = {
  readonly Amount: NumericValue;
  readonly Unit: UnitValue;
};

export const CostFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(DimensionValue)).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2147483647),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "CostFilters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CostFilters = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<DimensionValue>>
>;

export const AutoAdjustData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoAdjustType: AutoAdjustType,
    HistoricalOptions: Schema_optionalKey(HistoricalOptions),
    LastAutoAdjustTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AutoAdjustData" }),
);

export type AutoAdjustData = {
  readonly AutoAdjustType: AutoAdjustType;
  readonly HistoricalOptions?: HistoricalOptions;
  readonly LastAutoAdjustTime?: typeof Schema_Number.Type;
};

export const HealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(HealthStatusValue),
    StatusReason: Schema_optionalKey(HealthStatusReason),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "HealthStatus" }),
);

export type HealthStatus = {
  readonly Status?: HealthStatusValue;
  readonly StatusReason?: HealthStatusReason;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
};

export const IamActionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyArn: PolicyArn,
    Roles: Schema_optionalKey(
      Schema_Array(Role).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    ),
    Groups: Schema_optionalKey(
      Schema_Array(Group).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    ),
    Users: Schema_optionalKey(
      Schema_Array(User).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    ),
  }).annotate({ identifier: "IamActionDefinition" }),
);

export type IamActionDefinition = {
  readonly PolicyArn: PolicyArn;
  readonly Roles?: ReadonlyArray<Role>;
  readonly Groups?: ReadonlyArray<Group>;
  readonly Users?: ReadonlyArray<User>;
};

export const ScpActionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyId: PolicyId,
    TargetIds: Schema_Array(TargetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "ScpActionDefinition" }),
);

export type ScpActionDefinition = {
  readonly PolicyId: PolicyId;
  readonly TargetIds: ReadonlyArray<TargetId>;
};

export const SsmActionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionSubType: ActionSubType,
    Region: Region,
    InstanceIds: Schema_Array(InstanceId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "SsmActionDefinition" }),
);

export type SsmActionDefinition = {
  readonly ActionSubType: ActionSubType;
  readonly Region: Region;
  readonly InstanceIds: ReadonlyArray<InstanceId>;
};

export const ExpressionDimensionValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Dimension,
    Values: Schema_Array(Value).check(Schema_isMinLength(1)),
    MatchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "ExpressionDimensionValues" }),
);

export type ExpressionDimensionValues = {
  readonly Key: Dimension;
  readonly Values: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const CostCategoryValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Values: Schema_optionalKey(
      Schema_Array(Value).check(Schema_isMinLength(1)),
    ),
    MatchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "CostCategoryValues" }),
);

export type CostCategoryValues = {
  readonly Key?: typeof Schema_String.Type;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const TagValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagKey),
    Values: Schema_optionalKey(
      Schema_Array(Value).check(Schema_isMinLength(1)),
    ),
    MatchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "TagValues" }),
);

export type TagValues = {
  readonly Key?: TagKey;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const ProductAttributeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: ProductAttributeName,
    Values: Schema_optionalKey(
      Schema_Array(Value).check(Schema_isMinLength(1)),
    ),
    MatchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "ProductAttributeValues" }),
);

export type ProductAttributeValues = {
  readonly Key: ProductAttributeName;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceTags: Schema_optionalKey(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    }),
);

export type ListTagsForResourceResponse = {
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    ResourceTags: Schema_Array(ResourceTag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly ResourceTags: ReadonlyArray<ResourceTag>;
};

export const DescribeSubscribersForNotificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Subscribers: Schema_optionalKey(
        Schema_Array(Subscriber).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(11),
        ),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeSubscribersForNotificationResponse = {
  readonly Subscribers?: ReadonlyArray<Subscriber>;
  readonly NextToken?: GenericString;
};

export const CreateNotificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    Notification: Notification,
    Subscribers: Schema_Array(Subscriber).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(11),
    ),
  }),
);

export type CreateNotificationRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly Notification: Notification;
  readonly Subscribers: ReadonlyArray<Subscriber>;
};

export const CreateSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    Notification: Notification,
    Subscriber: Subscriber,
  }),
);

export type CreateSubscriberRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly Notification: Notification;
  readonly Subscriber: Subscriber;
};

export const DeleteNotificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    Notification: Notification,
  }),
);

export type DeleteNotificationRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly Notification: Notification;
};

export const DeleteSubscriberRequest = CreateSubscriberRequest;

export type DeleteSubscriberRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly Notification: Notification;
  readonly Subscriber: Subscriber;
};

export const DescribeNotificationsForBudgetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Notifications: Schema_optionalKey(Schema_Array(Notification)),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeNotificationsForBudgetResponse = {
  readonly Notifications?: ReadonlyArray<Notification>;
  readonly NextToken?: GenericString;
};

export const DescribeSubscribersForNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: AccountId,
      BudgetName: BudgetName,
      Notification: Notification,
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
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeSubscribersForNotificationRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly Notification: Notification;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const UpdateNotificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    OldNotification: Notification,
    NewNotification: Notification,
  }),
);

export type UpdateNotificationRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly OldNotification: Notification;
  readonly NewNotification: Notification;
};

export const UpdateSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    Notification: Notification,
    OldSubscriber: Subscriber,
    NewSubscriber: Subscriber,
  }),
);

export type UpdateSubscriberRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly Notification: Notification;
  readonly OldSubscriber: Subscriber;
  readonly NewSubscriber: Subscriber;
};

export const NotificationWithSubscribers = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Notification: Notification,
      Subscribers: Schema_Array(Subscriber).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(11),
      ),
    }).annotate({ identifier: "NotificationWithSubscribers" }),
);

export type NotificationWithSubscribers = {
  readonly Notification: Notification;
  readonly Subscribers: ReadonlyArray<Subscriber>;
};

export const BudgetNotificationsForAccount = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Notifications: Schema_optionalKey(Schema_Array(Notification)),
      BudgetName: Schema_optionalKey(BudgetName),
    }).annotate({ identifier: "BudgetNotificationsForAccount" }),
);

export type BudgetNotificationsForAccount = {
  readonly Notifications?: ReadonlyArray<Notification>;
  readonly BudgetName?: BudgetName;
};

export const PlannedBudgetLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Spend).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2147483647),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "PlannedBudgetLimits",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PlannedBudgetLimits = Readonly<
  Record<typeof Schema_String.Type, Spend>
>;

export const CalculatedSpend = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActualSpend: Spend,
    ForecastedSpend: Schema_optionalKey(Spend),
  }).annotate({ identifier: "CalculatedSpend" }),
);

export type CalculatedSpend = {
  readonly ActualSpend: Spend;
  readonly ForecastedSpend?: Spend;
};

export const BudgetedAndActualAmounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BudgetedAmount: Schema_optionalKey(Spend),
    ActualAmount: Schema_optionalKey(Spend),
    TimePeriod: Schema_optionalKey(TimePeriod),
  }).annotate({ identifier: "BudgetedAndActualAmounts" }),
);

export type BudgetedAndActualAmounts = {
  readonly BudgetedAmount?: Spend;
  readonly ActualAmount?: Spend;
  readonly TimePeriod?: TimePeriod;
};

export const Definition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IamActionDefinition: Schema_optionalKey(IamActionDefinition),
    ScpActionDefinition: Schema_optionalKey(ScpActionDefinition),
    SsmActionDefinition: Schema_optionalKey(SsmActionDefinition),
  }).annotate({ identifier: "Definition" }),
);

export type Definition = {
  readonly IamActionDefinition?: IamActionDefinition;
  readonly ScpActionDefinition?: ScpActionDefinition;
  readonly SsmActionDefinition?: SsmActionDefinition;
};

export const Expression: Schema_Codec<Expression> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Or: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<Expression> => Expression),
        ),
      ),
      And: Schema_optionalKey(
        Schema_Array(
          Schema_suspend((): Schema_Codec<Expression> => Expression),
        ),
      ),
      Not: Schema_optionalKey(
        Schema_suspend((): Schema_Codec<Expression> => Expression),
      ),
      Dimensions: Schema_optionalKey(ExpressionDimensionValues),
      Tags: Schema_optionalKey(TagValues),
      CostCategories: Schema_optionalKey(CostCategoryValues),
      ProductAttributes: Schema_optionalKey(ProductAttributeValues),
    }).annotate({ identifier: "Expression" }),
  );

export type Expression = {
  readonly Or?: ReadonlyArray<Expression>;
  readonly And?: ReadonlyArray<Expression>;
  readonly Not?: Expression;
  readonly Dimensions?: ExpressionDimensionValues;
  readonly Tags?: TagValues;
  readonly CostCategories?: CostCategoryValues;
  readonly ProductAttributes?: ProductAttributeValues;
};

export const DescribeBudgetNotificationsForAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BudgetNotificationsForAccount: Schema_optionalKey(
        Schema_Array(BudgetNotificationsForAccount).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeBudgetNotificationsForAccountResponse = {
  readonly BudgetNotificationsForAccount?: ReadonlyArray<BudgetNotificationsForAccount>;
  readonly NextToken?: GenericString;
};

export const CreateBudgetActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    NotificationType: NotificationType,
    ActionType: ActionType,
    ActionThreshold: ActionThreshold,
    Definition: Definition,
    ExecutionRoleArn: RoleArn,
    ApprovalModel: ApprovalModel,
    Subscribers: Schema_Array(Subscriber).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(11),
    ),
    ResourceTags: Schema_optionalKey(
      Schema_Array(ResourceTag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(200),
      ),
    ),
  }),
);

export type CreateBudgetActionRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly NotificationType: NotificationType;
  readonly ActionType: ActionType;
  readonly ActionThreshold: ActionThreshold;
  readonly Definition: Definition;
  readonly ExecutionRoleArn: RoleArn;
  readonly ApprovalModel: ApprovalModel;
  readonly Subscribers: ReadonlyArray<Subscriber>;
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
};

export const UpdateBudgetActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    ActionId: ActionId,
    NotificationType: Schema_optionalKey(NotificationType),
    ActionThreshold: Schema_optionalKey(ActionThreshold),
    Definition: Schema_optionalKey(Definition),
    ExecutionRoleArn: Schema_optionalKey(RoleArn),
    ApprovalModel: Schema_optionalKey(ApprovalModel),
    Subscribers: Schema_optionalKey(
      Schema_Array(Subscriber).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(11),
      ),
    ),
  }),
);

export type UpdateBudgetActionRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly ActionId: ActionId;
  readonly NotificationType?: NotificationType;
  readonly ActionThreshold?: ActionThreshold;
  readonly Definition?: Definition;
  readonly ExecutionRoleArn?: RoleArn;
  readonly ApprovalModel?: ApprovalModel;
  readonly Subscribers?: ReadonlyArray<Subscriber>;
};

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionId: ActionId,
    BudgetName: BudgetName,
    NotificationType: NotificationType,
    ActionType: ActionType,
    ActionThreshold: ActionThreshold,
    Definition: Definition,
    ExecutionRoleArn: RoleArn,
    ApprovalModel: ApprovalModel,
    Status: ActionStatus,
    Subscribers: Schema_Array(Subscriber).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(11),
    ),
  }).annotate({ identifier: "Action" }),
);

export type Action = {
  readonly ActionId: ActionId;
  readonly BudgetName: BudgetName;
  readonly NotificationType: NotificationType;
  readonly ActionType: ActionType;
  readonly ActionThreshold: ActionThreshold;
  readonly Definition: Definition;
  readonly ExecutionRoleArn: RoleArn;
  readonly ApprovalModel: ApprovalModel;
  readonly Status: ActionStatus;
  readonly Subscribers: ReadonlyArray<Subscriber>;
};

export const Budget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BudgetName: BudgetName,
    BudgetLimit: Schema_optionalKey(Spend),
    PlannedBudgetLimits: Schema_optionalKey(PlannedBudgetLimits),
    CostFilters: Schema_optionalKey(CostFilters),
    CostTypes: Schema_optionalKey(CostTypes),
    TimeUnit: TimeUnit,
    TimePeriod: Schema_optionalKey(TimePeriod),
    CalculatedSpend: Schema_optionalKey(CalculatedSpend),
    BudgetType: BudgetType,
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AutoAdjustData: Schema_optionalKey(AutoAdjustData),
    FilterExpression: Schema_optionalKey(Expression),
    Metrics: Schema_optionalKey(
      Schema_Array(Metric).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
    ),
    BillingViewArn: Schema_optionalKey(BillingViewArn),
    HealthStatus: Schema_optionalKey(HealthStatus),
  }).annotate({ identifier: "Budget" }),
);

export type Budget = {
  readonly BudgetName: BudgetName;
  readonly BudgetLimit?: Spend;
  readonly PlannedBudgetLimits?: PlannedBudgetLimits;
  readonly CostFilters?: CostFilters;
  readonly CostTypes?: CostTypes;
  readonly TimeUnit: TimeUnit;
  readonly TimePeriod?: TimePeriod;
  readonly CalculatedSpend?: CalculatedSpend;
  readonly BudgetType: BudgetType;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly AutoAdjustData?: AutoAdjustData;
  readonly FilterExpression?: Expression;
  readonly Metrics?: ReadonlyArray<Metric>;
  readonly BillingViewArn?: BillingViewArn;
  readonly HealthStatus?: HealthStatus;
};

export const BudgetPerformanceHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BudgetName: Schema_optionalKey(BudgetName),
    BudgetType: Schema_optionalKey(BudgetType),
    CostFilters: Schema_optionalKey(CostFilters),
    CostTypes: Schema_optionalKey(CostTypes),
    TimeUnit: Schema_optionalKey(TimeUnit),
    BillingViewArn: Schema_optionalKey(BillingViewArn),
    BudgetedAndActualAmountsList: Schema_optionalKey(
      Schema_Array(BudgetedAndActualAmounts),
    ),
    FilterExpression: Schema_optionalKey(Expression),
    Metrics: Schema_optionalKey(
      Schema_Array(Metric).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
    ),
  }).annotate({ identifier: "BudgetPerformanceHistory" }),
);

export type BudgetPerformanceHistory = {
  readonly BudgetName?: BudgetName;
  readonly BudgetType?: BudgetType;
  readonly CostFilters?: CostFilters;
  readonly CostTypes?: CostTypes;
  readonly TimeUnit?: TimeUnit;
  readonly BillingViewArn?: BillingViewArn;
  readonly BudgetedAndActualAmountsList?: ReadonlyArray<BudgetedAndActualAmounts>;
  readonly FilterExpression?: Expression;
  readonly Metrics?: ReadonlyArray<Metric>;
};

export const DeleteBudgetActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    Action: Action,
  }),
);

export type DeleteBudgetActionResponse = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly Action: Action;
};

export const DescribeBudgetActionResponse = DeleteBudgetActionResponse;

export type DescribeBudgetActionResponse = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly Action: Action;
};

export const DescribeBudgetActionsForAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Actions: Schema_Array(Action).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeBudgetActionsForAccountResponse = {
  readonly Actions: ReadonlyArray<Action>;
  readonly NextToken?: GenericString;
};

export const DescribeBudgetActionsForBudgetResponse =
  DescribeBudgetActionsForAccountResponse;

export type DescribeBudgetActionsForBudgetResponse = {
  readonly Actions: ReadonlyArray<Action>;
  readonly NextToken?: GenericString;
};

export const UpdateBudgetActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    OldAction: Action,
    NewAction: Action,
  }),
);

export type UpdateBudgetActionResponse = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly OldAction: Action;
  readonly NewAction: Action;
};

export const ActionHistoryDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: GenericString,
    Action: Action,
  }).annotate({ identifier: "ActionHistoryDetails" }),
);

export type ActionHistoryDetails = {
  readonly Message: GenericString;
  readonly Action: Action;
};

export const CreateBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    Budget: Budget,
    NotificationsWithSubscribers: Schema_optionalKey(
      Schema_Array(NotificationWithSubscribers).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    ResourceTags: Schema_optionalKey(
      Schema_Array(ResourceTag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(200),
      ),
    ),
  }),
);

export type CreateBudgetRequest = {
  readonly AccountId: AccountId;
  readonly Budget: Budget;
  readonly NotificationsWithSubscribers?: ReadonlyArray<NotificationWithSubscribers>;
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
};

export const DescribeBudgetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Budget: Schema_optionalKey(Budget),
  }),
);

export type DescribeBudgetResponse = {
  readonly Budget?: Budget;
};

export const DescribeBudgetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Budgets: Schema_optionalKey(Schema_Array(Budget)),
    NextToken: Schema_optionalKey(GenericString),
  }),
);

export type DescribeBudgetsResponse = {
  readonly Budgets?: ReadonlyArray<Budget>;
  readonly NextToken?: GenericString;
};

export const UpdateBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: AccountId,
    NewBudget: Budget,
  }),
);

export type UpdateBudgetRequest = {
  readonly AccountId: AccountId;
  readonly NewBudget: Budget;
};

export const DescribeBudgetPerformanceHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BudgetPerformanceHistory: Schema_optionalKey(BudgetPerformanceHistory),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeBudgetPerformanceHistoryResponse = {
  readonly BudgetPerformanceHistory?: BudgetPerformanceHistory;
  readonly NextToken?: GenericString;
};

export const ActionHistory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Status: ActionStatus,
    EventType: EventType,
    ActionHistoryDetails: ActionHistoryDetails,
  }).annotate({ identifier: "ActionHistory" }),
);

export type ActionHistory = {
  readonly Timestamp: typeof Schema_Number.Type;
  readonly Status: ActionStatus;
  readonly EventType: EventType;
  readonly ActionHistoryDetails: ActionHistoryDetails;
};

export const DescribeBudgetActionHistoriesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ActionHistories: Schema_Array(ActionHistory).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      NextToken: Schema_optionalKey(GenericString),
    }),
  );

export type DescribeBudgetActionHistoriesResponse = {
  readonly ActionHistories: ReadonlyArray<ActionHistory>;
  readonly NextToken?: GenericString;
};
