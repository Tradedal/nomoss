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
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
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
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?![^:\\\\]*\\/action\\/|(?i:.*<script>.*<\\/script>.*))[^:\\\\]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-eusc|-cn|-us-gov|-iso|-iso-[a-z]{1})?:iam::\\d{12}:role(\\u002F[\\u0021-\\u007F]+\\u002F|\\u002F)[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=_-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:(billing)::[0-9]{12}:billingview\\/[a-zA-Z0-9/:_\\+=\\.\\-@]{0,75}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(.*[\\n\\r\\t\\f ]?)*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([0-9]*\\.)?[0-9]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([0-9a-f]{10}-)?[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}|arn:aws(-[a-z]+)*:(iam::[0-9]{12}:(root|(role|user)\\/([\\x21-\\x7E]{1,510}\\/)?[A-Za-z0-9+=,.@_-]{1,64})|sts::[0-9]{12}:(assumed-role\\/[A-Za-z0-9+=,.@_-]{1,64}\\/[A-Za-z0-9+=,.@_-]{2,64}|federated-user\\/[A-Za-z0-9+=,.@_-]{2,32})))$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-eusc|-cn|-us-gov|-iso|-iso-[a-z]{1})?:iam::(\\d{12}|aws):policy(\\u002F[\\u0021-\\u007F]+\\u002F|\\u002F)[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([\\u0021-\\u007F]+\\u002F)?[\\w+=,.@-]+$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)|(\\d{12})$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\w{2,4}-\\w+(-\\w+)?-\\d$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^i-(\\w{8}|\\w{17})$|^[a-zA-Z]([\\w-]{0,61}\\w)?$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F\\r\\n]*$", "u")),
);

export const BillingViewHealthStatusException =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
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
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema_String.Type;

export const BudgetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "BudgetName" }),
  ),
);

export type BudgetName = typeof Schema_String.Type;

export const NotificationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTUAL"), Literal("FORECASTED")]).annotate({
    identifier: "NotificationType",
  }),
);

export type NotificationType = "ACTUAL" | "FORECASTED";

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("APPLY_IAM_POLICY"),
    Literal("APPLY_SCP_POLICY"),
    Literal("RUN_SSM_DOCUMENTS"),
    Literal("BLOCK_SERVICE"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType =
  | "APPLY_IAM_POLICY"
  | "APPLY_SCP_POLICY"
  | "RUN_SSM_DOCUMENTS"
  | "BLOCK_SERVICE";

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(32),
    isMaxCodePoints(618),
    schemaPattern_3.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof Schema_String.Type;

export const ApprovalModel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AUTOMATIC"), Literal("MANUAL")]).annotate({
    identifier: "ApprovalModel",
  }),
);

export type ApprovalModel = "AUTOMATIC" | "MANUAL";

export const ActionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_4.annotate({ identifier: "ActionId" }),
  ),
);

export type ActionId = typeof Schema_String.Type;

export const TimePeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Start: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    End: optionalKey(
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
    isMinCodePoints(0),
    isMaxCodePoints(2147483647),
    schemaPattern_5.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof Schema_String.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BlendedCost"),
    Literal("UnblendedCost"),
    Literal("AmortizedCost"),
    Literal("NetUnblendedCost"),
    Literal("NetAmortizedCost"),
    Literal("UsageQuantity"),
    Literal("NormalizedUsageAmount"),
    Literal("Hours"),
    Literal("PublicOnDemandCost"),
    Literal("EstimatedContractedCost"),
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
  | "Hours"
  | "PublicOnDemandCost"
  | "EstimatedContractedCost";

export const SpendPaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_6.annotate({ identifier: "SpendPaginationToken" }),
  ),
);

export type SpendPaginationToken = typeof Schema_String.Type;

export const ExecutionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("APPROVE_BUDGET_ACTION"),
    Literal("RETRY_BUDGET_ACTION"),
    Literal("REVERSE_BUDGET_ACTION"),
    Literal("RESET_BUDGET_ACTION"),
  ]).annotate({ identifier: "ExecutionType" }),
);

export type ExecutionType =
  | "APPROVE_BUDGET_ACTION"
  | "RETRY_BUDGET_ACTION"
  | "REVERSE_BUDGET_ACTION"
  | "RESET_BUDGET_ACTION";

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof Schema_String.Type;

export const SpendAttribution = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IDENTITY_CENTER_USER"), Literal("IAM_PRINCIPAL")]).annotate({
    identifier: "SpendAttribution",
  }),
);

export type SpendAttribution = "IDENTITY_CENTER_USER" | "IAM_PRINCIPAL";

export const CostTypes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IncludeTax: optionalKey(Schema_Boolean),
    IncludeSubscription: optionalKey(Schema_Boolean),
    UseBlended: optionalKey(Schema_Boolean),
    IncludeRefund: optionalKey(Schema_Boolean),
    IncludeCredit: optionalKey(Schema_Boolean),
    IncludeUpfront: optionalKey(Schema_Boolean),
    IncludeRecurring: optionalKey(Schema_Boolean),
    IncludeOtherSubscription: optionalKey(Schema_Boolean),
    IncludeSupport: optionalKey(Schema_Boolean),
    IncludeDiscount: optionalKey(Schema_Boolean),
    UseAmortized: optionalKey(Schema_Boolean),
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
  Union([
    Literal("DAILY"),
    Literal("WEEKLY"),
    Literal("MONTHLY"),
    Literal("QUARTERLY"),
    Literal("ANNUALLY"),
    Literal("CUSTOM"),
  ]).annotate({ identifier: "TimeUnit" }),
);

export type TimeUnit =
  | "DAILY"
  | "WEEKLY"
  | "MONTHLY"
  | "QUARTERLY"
  | "ANNUALLY"
  | "CUSTOM";

export const BudgetType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("USAGE"),
    Literal("COST"),
    Literal("RI_UTILIZATION"),
    Literal("RI_COVERAGE"),
    Literal("SAVINGS_PLANS_UTILIZATION"),
    Literal("SAVINGS_PLANS_COVERAGE"),
  ]).annotate({ identifier: "BudgetType" }),
);

export type BudgetType =
  | "USAGE"
  | "COST"
  | "RI_UTILIZATION"
  | "RI_COVERAGE"
  | "SAVINGS_PLANS_UTILIZATION"
  | "SAVINGS_PLANS_COVERAGE";

export const BillingViewArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "BillingViewArn" }),
  ),
);

export type BillingViewArn = typeof Schema_String.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof Schema_String.Type;

export const ThresholdType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PERCENTAGE"), Literal("ABSOLUTE_VALUE")]).annotate({
    identifier: "ThresholdType",
  }),
);

export type ThresholdType = "PERCENTAGE" | "ABSOLUTE_VALUE";

export const SubscriptionType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SNS"), Literal("EMAIL")]).annotate({
    identifier: "SubscriptionType",
  }),
);

export type SubscriptionType = "SNS" | "EMAIL";

export const SubscriberAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(2147483647),
    schemaPattern_8.annotate({ identifier: "SubscriberAddress" }),
  ),
);

export type SubscriberAddress = typeof Schema_String.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GREATER_THAN"),
    Literal("LESS_THAN"),
    Literal("EQUAL_TO"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = "GREATER_THAN" | "LESS_THAN" | "EQUAL_TO";

export const NotificationState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OK"), Literal("ALARM")]).annotate({
    identifier: "NotificationState",
  }),
);

export type NotificationState = "OK" | "ALARM";

export const ActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STANDBY"),
    Literal("PENDING"),
    Literal("EXECUTION_IN_PROGRESS"),
    Literal("EXECUTION_SUCCESS"),
    Literal("EXECUTION_FAILURE"),
    Literal("REVERSE_IN_PROGRESS"),
    Literal("REVERSE_SUCCESS"),
    Literal("REVERSE_FAILURE"),
    Literal("RESET_IN_PROGRESS"),
    Literal("RESET_FAILURE"),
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
  Union([
    Literal("SYSTEM"),
    Literal("CREATE_ACTION"),
    Literal("DELETE_ACTION"),
    Literal("UPDATE_ACTION"),
    Literal("EXECUTE_ACTION"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType =
  | "SYSTEM"
  | "CREATE_ACTION"
  | "DELETE_ACTION"
  | "UPDATE_ACTION"
  | "EXECUTE_ACTION";

export const BudgetLimitDimensionType = /* @__PURE__ */ initializeSchema(() =>
  Literal("DIMENSION").annotate({ identifier: "BudgetLimitDimensionType" }),
);

export type BudgetLimitDimensionType = "DIMENSION";

export const BudgetLimitDimensionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "BudgetLimitDimensionKey" }),
  ),
);

export type BudgetLimitDimensionKey = typeof Schema_String.Type;

export const NumericValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2147483647),
    schemaPattern_9.annotate({ identifier: "NumericValue" }),
  ),
);

export type NumericValue = typeof Schema_String.Type;

export const UnitValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2147483647),
    schemaPattern_5.annotate({ identifier: "UnitValue" }),
  ),
);

export type UnitValue = typeof Schema_String.Type;

export const SpendGroupKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "SpendGroupKey" }),
  ),
);

export type SpendGroupKey = typeof Schema_String.Type;

export const LimitStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("WITHIN_LIMIT"), Literal("LIMIT_REACHED")]).annotate({
    identifier: "LimitStatus",
  }),
);

export type LimitStatus = "WITHIN_LIMIT" | "LIMIT_REACHED";

export const SpendPrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("IDENTITY_CENTER_USER"), Literal("IAM_PRINCIPAL")]).annotate({
    identifier: "SpendPrincipalType",
  }),
);

export type SpendPrincipalType = "IDENTITY_CENTER_USER" | "IAM_PRINCIPAL";

export const SpendPrincipalInputId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "SpendPrincipalInputId" }),
  ),
);

export type SpendPrincipalInputId = typeof Schema_String.Type;

export const DimensionValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2147483647),
    schemaPattern_11.annotate({ identifier: "DimensionValue" }),
  ),
);

export type DimensionValue = typeof Schema_String.Type;

export const AutoAdjustType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HISTORICAL"), Literal("FORECAST")]).annotate({
    identifier: "AutoAdjustType",
  }),
);

export type AutoAdjustType = "HISTORICAL" | "FORECAST";

export const HistoricalOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BudgetAdjustmentPeriod: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
    LookBackAvailablePeriods: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(60).annotate({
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
  Union([Literal("HEALTHY"), Literal("UNHEALTHY")]).annotate({
    identifier: "HealthStatusValue",
  }),
);

export type HealthStatusValue = "HEALTHY" | "UNHEALTHY";

export const HealthStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BILLING_VIEW_NO_ACCESS"),
    Literal("BILLING_VIEW_UNHEALTHY"),
    Literal("FILTER_INVALID"),
    Literal("MULTI_YEAR_HISTORICAL_DATA_DISABLED"),
    Literal("IDENTITY_CENTER_PREFERENCE_CHANGED"),
  ]).annotate({ identifier: "HealthStatusReason" }),
);

export type HealthStatusReason =
  | "BILLING_VIEW_NO_ACCESS"
  | "BILLING_VIEW_UNHEALTHY"
  | "FILTER_INVALID"
  | "MULTI_YEAR_HISTORICAL_DATA_DISABLED"
  | "IDENTITY_CENTER_PREFERENCE_CHANGED";

export const PolicyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(25),
    isMaxCodePoints(684),
    schemaPattern_12.annotate({ identifier: "PolicyArn" }),
  ),
);

export type PolicyArn = typeof Schema_String.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(576),
    schemaPattern_13.annotate({ identifier: "Role" }),
  ),
);

export type Role = typeof Schema_String.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(640),
    schemaPattern_13.annotate({ identifier: "Group" }),
  ),
);

export type Group = typeof Schema_String.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(576),
    schemaPattern_13.annotate({ identifier: "User" }),
  ),
);

export type User = typeof Schema_String.Type;

export const PolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(10),
    isMaxCodePoints(130),
    schemaPattern_14.annotate({ identifier: "PolicyId" }),
  ),
);

export type PolicyId = typeof Schema_String.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(68),
    schemaPattern_15.annotate({ identifier: "TargetId" }),
  ),
);

export type TargetId = typeof Schema_String.Type;

export const ActionSubType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STOP_EC2_INSTANCES"),
    Literal("STOP_RDS_INSTANCES"),
  ]).annotate({ identifier: "ActionSubType" }),
);

export type ActionSubType = "STOP_EC2_INSTANCES" | "STOP_RDS_INSTANCES";

export const Region = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(9),
    isMaxCodePoints(20),
    schemaPattern_16.annotate({ identifier: "Region" }),
  ),
);

export type Region = typeof Schema_String.Type;

export const InstanceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_17.annotate({ identifier: "InstanceId" }),
  ),
);

export type InstanceId = typeof Schema_String.Type;

export const BlockedService = /* @__PURE__ */ initializeSchema(() =>
  Literal("BEDROCK").annotate({ identifier: "BlockedService" }),
);

export type BlockedService = "BEDROCK";

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AZ"),
    Literal("INSTANCE_TYPE"),
    Literal("LINKED_ACCOUNT"),
    Literal("LINKED_ACCOUNT_NAME"),
    Literal("OPERATION"),
    Literal("PURCHASE_TYPE"),
    Literal("REGION"),
    Literal("IDENTITY_CENTER_USER"),
    Literal("IDENTITY_CENTER_GROUP"),
    Literal("IAM_PRINCIPAL"),
    Literal("SERVICE"),
    Literal("SERVICE_CODE"),
    Literal("USAGE_TYPE"),
    Literal("USAGE_TYPE_GROUP"),
    Literal("RECORD_TYPE"),
    Literal("OPERATING_SYSTEM"),
    Literal("TENANCY"),
    Literal("SCOPE"),
    Literal("PLATFORM"),
    Literal("SUBSCRIPTION_ID"),
    Literal("LEGAL_ENTITY_NAME"),
    Literal("INVOICING_ENTITY"),
    Literal("DEPLOYMENT_OPTION"),
    Literal("DATABASE_ENGINE"),
    Literal("CACHE_ENGINE"),
    Literal("INSTANCE_TYPE_FAMILY"),
    Literal("BILLING_ENTITY"),
    Literal("RESERVATION_ID"),
    Literal("RESOURCE_ID"),
    Literal("RIGHTSIZING_TYPE"),
    Literal("SAVINGS_PLANS_TYPE"),
    Literal("SAVINGS_PLAN_ARN"),
    Literal("PAYMENT_OPTION"),
    Literal("RESERVATION_MODIFIED"),
    Literal("TAG_KEY"),
    Literal("COST_CATEGORY_NAME"),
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
  | "IDENTITY_CENTER_USER"
  | "IDENTITY_CENTER_GROUP"
  | "IAM_PRINCIPAL"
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
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Schema_String.Type;

export const MatchOption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQUALS"),
    Literal("ABSENT"),
    Literal("STARTS_WITH"),
    Literal("ENDS_WITH"),
    Literal("CONTAINS"),
    Literal("GREATER_THAN_OR_EQUAL"),
    Literal("CASE_SENSITIVE"),
    Literal("CASE_INSENSITIVE"),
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

export const IdentityCenterAttributeName = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("organization"),
      Literal("division"),
      Literal("department"),
      Literal("costCenter"),
    ]).annotate({ identifier: "IdentityCenterAttributeName" }),
);

export type IdentityCenterAttributeName =
  | "organization"
  | "division"
  | "department"
  | "costCenter";

export const IdentityCenterAttributeValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_18.annotate({ identifier: "IdentityCenterAttributeValue" }),
    ),
);

export type IdentityCenterAttributeValue = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const ProductAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "ProductAttributeName" }),
  ),
);

export type ProductAttributeName = typeof Schema_String.Type;

export const DeleteBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
  }),
);

export type DeleteBudgetRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
};

export const DescribeBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    ShowFilterExpression: optionalKey(Schema_Boolean),
  }),
);

export type DescribeBudgetRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly ShowFilterExpression?: typeof Schema_Boolean.Type;
};

export const CreateBudgetActionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      AccountId: AccountId,
      BudgetName: BudgetName,
      ActionId: ActionId,
      TimePeriod: optionalKey(TimePeriod),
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
      NextToken: optionalKey(GenericString),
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

export const DescribeBudgetActionsForBudgetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
      BudgetName: BudgetName,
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
      NextToken: optionalKey(GenericString),
    }),
  );

export type DescribeBudgetActionsForBudgetRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const DescribeBudgetPerformanceHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
      BudgetName: BudgetName,
      TimePeriod: optionalKey(TimePeriod),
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
      NextToken: optionalKey(GenericString),
    }),
  );

export type DescribeBudgetPerformanceHistoryRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly TimePeriod?: TimePeriod;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const DescribeNotificationsForBudgetRequest =
  DescribeBudgetActionsForBudgetRequest;

export type DescribeNotificationsForBudgetRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
};

export const DescribeBudgetActionsForAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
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
      NextToken: optionalKey(GenericString),
      Metrics: optionalKey(
        Schema_Array(Metric).check(isMinLength(1), isMaxLength(10)),
      ),
    }),
  );

export type DescribeBudgetActionsForAccountRequest = {
  readonly AccountId: AccountId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
  readonly Metrics?: ReadonlyArray<Metric>;
};

export const DescribeBudgetNotificationsForAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(GenericString),
      Metrics: optionalKey(
        Schema_Array(Metric).check(isMinLength(1), isMaxLength(10)),
      ),
    }),
  );

export type DescribeBudgetNotificationsForAccountRequest = {
  readonly AccountId: AccountId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
  readonly Metrics?: ReadonlyArray<Metric>;
};

export const DescribeBudgetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
    MaxResults: optionalKey(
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
    NextToken: optionalKey(GenericString),
    ShowFilterExpression: optionalKey(Schema_Boolean),
    Metrics: optionalKey(
      Schema_Array(Metric).check(isMinLength(1), isMaxLength(10)),
    ),
  }),
);

export type DescribeBudgetsRequest = {
  readonly AccountId: AccountId;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: GenericString;
  readonly ShowFilterExpression?: typeof Schema_Boolean.Type;
  readonly Metrics?: ReadonlyArray<Metric>;
};

export const ExecuteBudgetActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    ResourceTagKeys: Schema_Array(ResourceTagKey).check(
      isMinLength(0),
      isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly ResourceTagKeys: ReadonlyArray<ResourceTagKey>;
};

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: ResourceTagKey,
    Value: ResourceTagValue,
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = {
  readonly Key: ResourceTagKey;
  readonly Value: ResourceTagValue;
};

export const ActionThreshold = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionThresholdValue: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(15000000000000).annotate({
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
  Struct({
    SubscriptionType: SubscriptionType,
    Address: SubscriberAddress,
  }).annotate({ identifier: "Subscriber" }),
);

export type Subscriber = {
  readonly SubscriptionType: SubscriptionType;
  readonly Address: SubscriberAddress;
};

export const Notification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NotificationType: NotificationType,
    ComparisonOperator: ComparisonOperator,
    Threshold: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(15000000000000).annotate({
        expected: "a value less than or equal to 15000000000000",
      }),
    ),
    ThresholdType: optionalKey(ThresholdType),
    NotificationState: optionalKey(NotificationState),
    InAlarmCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "Notification" }),
);

export type Notification = {
  readonly NotificationType: NotificationType;
  readonly ComparisonOperator: ComparisonOperator;
  readonly Threshold: typeof Schema_Number.Type;
  readonly ThresholdType?: ThresholdType;
  readonly NotificationState?: NotificationState;
  readonly InAlarmCount?: typeof Schema_Number.Type;
};

export const GroupDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: BudgetLimitDimensionType,
    Key: BudgetLimitDimensionKey,
  }).annotate({ identifier: "GroupDefinition" }),
);

export type GroupDefinition = {
  readonly Type: BudgetLimitDimensionType;
  readonly Key: BudgetLimitDimensionKey;
};

export const BudgetLimitDimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: BudgetLimitDimensionType,
    Key: BudgetLimitDimensionKey,
  }).annotate({ identifier: "BudgetLimitDimension" }),
);

export type BudgetLimitDimension = {
  readonly Type: BudgetLimitDimensionType;
  readonly Key: BudgetLimitDimensionKey;
};

export const Spend = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Amount: NumericValue,
    Unit: UnitValue,
  }).annotate({ identifier: "Spend" }),
);

export type Spend = {
  readonly Amount: NumericValue;
  readonly Unit: UnitValue;
};

export const SpendPrincipal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: SpendPrincipalType,
    Id: SpendPrincipalInputId,
  }).annotate({ identifier: "SpendPrincipal" }),
);

export type SpendPrincipal = {
  readonly Type: SpendPrincipalType;
  readonly Id: SpendPrincipalInputId;
};

export const CostFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(DimensionValue)).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(2147483647),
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
  Struct({
    AutoAdjustType: AutoAdjustType,
    HistoricalOptions: optionalKey(HistoricalOptions),
    LastAutoAdjustTime: optionalKey(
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
  Struct({
    Status: optionalKey(HealthStatusValue),
    StatusReason: optionalKey(HealthStatusReason),
    LastUpdatedTime: optionalKey(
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
  Struct({
    PolicyArn: PolicyArn,
    Roles: optionalKey(
      Schema_Array(Role).check(isMinLength(1), isMaxLength(100)),
    ),
    Groups: optionalKey(
      Schema_Array(Group).check(isMinLength(1), isMaxLength(100)),
    ),
    Users: optionalKey(
      Schema_Array(User).check(isMinLength(1), isMaxLength(100)),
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
  Struct({
    PolicyId: PolicyId,
    TargetIds: Schema_Array(TargetId).check(isMinLength(1), isMaxLength(100)),
  }).annotate({ identifier: "ScpActionDefinition" }),
);

export type ScpActionDefinition = {
  readonly PolicyId: PolicyId;
  readonly TargetIds: ReadonlyArray<TargetId>;
};

export const SsmActionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActionSubType: ActionSubType,
    Region: Region,
    InstanceIds: Schema_Array(InstanceId).check(
      isMinLength(1),
      isMaxLength(100),
    ),
  }).annotate({ identifier: "SsmActionDefinition" }),
);

export type SsmActionDefinition = {
  readonly ActionSubType: ActionSubType;
  readonly Region: Region;
  readonly InstanceIds: ReadonlyArray<InstanceId>;
};

export const BlockServiceActionDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Service: BlockedService,
    }).annotate({ identifier: "BlockServiceActionDefinition" }),
);

export type BlockServiceActionDefinition = {
  readonly Service: BlockedService;
};

export const ExpressionDimensionValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Dimension,
    Values: Schema_Array(Value).check(isMinLength(1)),
    MatchOptions: optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "ExpressionDimensionValues" }),
);

export type ExpressionDimensionValues = {
  readonly Key: Dimension;
  readonly Values: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const CostCategoryValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Values: optionalKey(Schema_Array(Value).check(isMinLength(1))),
    MatchOptions: optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "CostCategoryValues" }),
);

export type CostCategoryValues = {
  readonly Key?: typeof Schema_String.Type;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const IdentityCenterAttributeValues = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: IdentityCenterAttributeName,
      Values: optionalKey(
        Schema_Array(IdentityCenterAttributeValue)
          .annotate({ format: "password" })
          .check(isMinLength(1), isMaxLength(200)),
      ),
      MatchOptions: optionalKey(Schema_Array(MatchOption)),
    }).annotate({ identifier: "IdentityCenterAttributeValues" }),
);

export type IdentityCenterAttributeValues = {
  readonly Key: IdentityCenterAttributeName;
  readonly Values?: ReadonlyArray<IdentityCenterAttributeValue>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const TagValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagKey),
    Values: optionalKey(Schema_Array(Value).check(isMinLength(1))),
    MatchOptions: optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "TagValues" }),
);

export type TagValues = {
  readonly Key?: TagKey;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const ProductAttributeValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: ProductAttributeName,
    Values: optionalKey(Schema_Array(Value).check(isMinLength(1))),
    MatchOptions: optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "ProductAttributeValues" }),
);

export type ProductAttributeValues = {
  readonly Key: ProductAttributeName;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceTags: optionalKey(
        Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse = {
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    ResourceTags: Schema_Array(ResourceTag).check(
      isMinLength(0),
      isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceARN: AmazonResourceName;
  readonly ResourceTags: ReadonlyArray<ResourceTag>;
};

export const DescribeSubscribersForNotificationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Subscribers: optionalKey(
        Schema_Array(Subscriber).check(isMinLength(1), isMaxLength(11)),
      ),
      NextToken: optionalKey(GenericString),
    }),
  );

export type DescribeSubscribersForNotificationResponse = {
  readonly Subscribers?: ReadonlyArray<Subscriber>;
  readonly NextToken?: GenericString;
};

export const CreateNotificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    Notification: Notification,
    Subscribers: Schema_Array(Subscriber).check(
      isMinLength(1),
      isMaxLength(11),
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
  Struct({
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
  Struct({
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
    Struct({
      Notifications: optionalKey(Schema_Array(Notification)),
      NextToken: optionalKey(GenericString),
    }),
  );

export type DescribeNotificationsForBudgetResponse = {
  readonly Notifications?: ReadonlyArray<Notification>;
  readonly NextToken?: GenericString;
};

export const DescribeSubscribersForNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
      BudgetName: BudgetName,
      Notification: Notification,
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
      NextToken: optionalKey(GenericString),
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
  Struct({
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
  Struct({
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
    Struct({
      Notification: Notification,
      Subscribers: Schema_Array(Subscriber).check(
        isMinLength(1),
        isMaxLength(11),
      ),
    }).annotate({ identifier: "NotificationWithSubscribers" }),
);

export type NotificationWithSubscribers = {
  readonly Notification: Notification;
  readonly Subscribers: ReadonlyArray<Subscriber>;
};

export const BudgetNotificationsForAccount = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Notifications: optionalKey(Schema_Array(Notification)),
      BudgetName: optionalKey(BudgetName),
    }).annotate({ identifier: "BudgetNotificationsForAccount" }),
);

export type BudgetNotificationsForAccount = {
  readonly Notifications?: ReadonlyArray<Notification>;
  readonly BudgetName?: BudgetName;
};

export const SpendGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Keys: optionalKey(
      Schema_Array(SpendGroupKey)
        .annotate({ format: "password" })
        .check(isMinLength(0), isMaxLength(2)),
    ),
    Spend: optionalKey(Spend),
    LimitStatus: optionalKey(LimitStatus),
    LastUsageTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SpendGroup" }),
);

export type SpendGroup = {
  readonly Keys?: ReadonlyArray<SpendGroupKey>;
  readonly Spend?: Spend;
  readonly LimitStatus?: LimitStatus;
  readonly LastUsageTime?: typeof Schema_Number.Type;
};

export const PerBudgetSpendItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BudgetName: optionalKey(BudgetName),
    BudgetLimit: optionalKey(Spend),
    TimePeriod: optionalKey(TimePeriod),
    Spend: optionalKey(Spend),
    LimitStatus: optionalKey(LimitStatus),
    LastUsageTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BudgetLimitDimensions: optionalKey(
      Schema_Array(BudgetLimitDimension).check(isMinLength(0), isMaxLength(1)),
    ),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Keys: optionalKey(
      Schema_Array(SpendGroupKey)
        .annotate({ format: "password" })
        .check(isMinLength(0), isMaxLength(2)),
    ),
  }).annotate({ identifier: "PerBudgetSpendItem" }),
);

export type PerBudgetSpendItem = {
  readonly BudgetName?: BudgetName;
  readonly BudgetLimit?: Spend;
  readonly TimePeriod?: TimePeriod;
  readonly Spend?: Spend;
  readonly LimitStatus?: LimitStatus;
  readonly LastUsageTime?: typeof Schema_Number.Type;
  readonly BudgetLimitDimensions?: ReadonlyArray<BudgetLimitDimension>;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly Keys?: ReadonlyArray<SpendGroupKey>;
};

export const PlannedBudgetLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Spend).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(2147483647),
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
  Struct({
    ActualSpend: Spend,
    ForecastedSpend: optionalKey(Spend),
  }).annotate({ identifier: "CalculatedSpend" }),
);

export type CalculatedSpend = {
  readonly ActualSpend: Spend;
  readonly ForecastedSpend?: Spend;
};

export const SpendSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PrincipalsWithSpend: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    LimitsReached: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalSpend: optionalKey(Spend),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SpendSummary" }),
);

export type SpendSummary = {
  readonly PrincipalsWithSpend?: typeof Schema_Number.Type;
  readonly LimitsReached?: typeof Schema_Number.Type;
  readonly TotalSpend?: Spend;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
};

export const BudgetedAndActualAmounts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BudgetedAmount: optionalKey(Spend),
    ActualAmount: optionalKey(Spend),
    TimePeriod: optionalKey(TimePeriod),
  }).annotate({ identifier: "BudgetedAndActualAmounts" }),
);

export type BudgetedAndActualAmounts = {
  readonly BudgetedAmount?: Spend;
  readonly ActualAmount?: Spend;
  readonly TimePeriod?: TimePeriod;
};

export const DescribeBudgetSpendForPrincipalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
      Principal: SpendPrincipal,
      MaxResults: optionalKey(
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
      NextToken: optionalKey(SpendPaginationToken),
    }),
  );

export type DescribeBudgetSpendForPrincipalRequest = {
  readonly AccountId: AccountId;
  readonly Principal: SpendPrincipal;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: SpendPaginationToken;
};

export const Definition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IamActionDefinition: optionalKey(IamActionDefinition),
    ScpActionDefinition: optionalKey(ScpActionDefinition),
    SsmActionDefinition: optionalKey(SsmActionDefinition),
    BlockServiceActionDefinition: optionalKey(BlockServiceActionDefinition),
  }).annotate({ identifier: "Definition" }),
);

export type Definition = {
  readonly IamActionDefinition?: IamActionDefinition;
  readonly ScpActionDefinition?: ScpActionDefinition;
  readonly SsmActionDefinition?: SsmActionDefinition;
  readonly BlockServiceActionDefinition?: BlockServiceActionDefinition;
};

export const Expression: Codec<Expression> = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Or: optionalKey(
        Schema_Array(suspend((): Codec<Expression> => Expression)),
      ),
      And: optionalKey(
        Schema_Array(suspend((): Codec<Expression> => Expression)),
      ),
      Not: optionalKey(suspend((): Codec<Expression> => Expression)),
      Dimensions: optionalKey(ExpressionDimensionValues),
      IdentityCenterAttributes: optionalKey(IdentityCenterAttributeValues),
      Tags: optionalKey(TagValues),
      CostCategories: optionalKey(CostCategoryValues),
      ProductAttributes: optionalKey(ProductAttributeValues),
    }).annotate({ identifier: "Expression" }),
);

export type Expression = {
  readonly Or?: ReadonlyArray<Expression>;
  readonly And?: ReadonlyArray<Expression>;
  readonly Not?: Expression;
  readonly Dimensions?: ExpressionDimensionValues;
  readonly IdentityCenterAttributes?: IdentityCenterAttributeValues;
  readonly Tags?: TagValues;
  readonly CostCategories?: CostCategoryValues;
  readonly ProductAttributes?: ProductAttributeValues;
};

export const DescribeBudgetNotificationsForAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BudgetNotificationsForAccount: optionalKey(
        Schema_Array(BudgetNotificationsForAccount).check(
          isMinLength(0),
          isMaxLength(1000),
        ),
      ),
      NextToken: optionalKey(GenericString),
    }),
  );

export type DescribeBudgetNotificationsForAccountResponse = {
  readonly BudgetNotificationsForAccount?: ReadonlyArray<BudgetNotificationsForAccount>;
  readonly NextToken?: GenericString;
};

export const DescribeBudgetSpendResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BudgetLimit: optionalKey(Spend),
      BudgetLimitDimensions: optionalKey(
        Schema_Array(BudgetLimitDimension).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      GroupDefinitions: optionalKey(
        Schema_Array(GroupDefinition).check(isMinLength(0), isMaxLength(2)),
      ),
      SpendByGroup: optionalKey(Schema_Array(SpendGroup)),
      TimePeriod: optionalKey(TimePeriod),
      LastUpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      NextToken: optionalKey(SpendPaginationToken),
    }),
);

export type DescribeBudgetSpendResponse = {
  readonly BudgetLimit?: Spend;
  readonly BudgetLimitDimensions?: ReadonlyArray<BudgetLimitDimension>;
  readonly GroupDefinitions?: ReadonlyArray<GroupDefinition>;
  readonly SpendByGroup?: ReadonlyArray<SpendGroup>;
  readonly TimePeriod?: TimePeriod;
  readonly LastUpdatedTime?: typeof Schema_Number.Type;
  readonly NextToken?: SpendPaginationToken;
};

export const DescribeBudgetSpendForPrincipalResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SpendByBudget: Schema_Array(PerBudgetSpendItem),
      NextToken: optionalKey(SpendPaginationToken),
    }),
  );

export type DescribeBudgetSpendForPrincipalResponse = {
  readonly SpendByBudget: ReadonlyArray<PerBudgetSpendItem>;
  readonly NextToken?: SpendPaginationToken;
};

export const CreateBudgetActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    NotificationType: NotificationType,
    ActionType: ActionType,
    ActionThreshold: ActionThreshold,
    Definition: Definition,
    ExecutionRoleArn: RoleArn,
    ApprovalModel: ApprovalModel,
    Subscribers: Schema_Array(Subscriber).check(
      isMinLength(1),
      isMaxLength(11),
    ),
    ResourceTags: optionalKey(
      Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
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
  Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    ActionId: ActionId,
    NotificationType: optionalKey(NotificationType),
    ActionThreshold: optionalKey(ActionThreshold),
    Definition: optionalKey(Definition),
    ExecutionRoleArn: optionalKey(RoleArn),
    ApprovalModel: optionalKey(ApprovalModel),
    Subscribers: optionalKey(
      Schema_Array(Subscriber).check(isMinLength(1), isMaxLength(11)),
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
  Struct({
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
      isMinLength(1),
      isMaxLength(11),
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

export const DescribeBudgetSpendRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
    BudgetName: BudgetName,
    GroupBy: optionalKey(
      Schema_Array(GroupDefinition).check(isMinLength(0), isMaxLength(2)),
    ),
    FilterExpression: optionalKey(Expression),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(SpendPaginationToken),
  }),
);

export type DescribeBudgetSpendRequest = {
  readonly AccountId: AccountId;
  readonly BudgetName: BudgetName;
  readonly GroupBy?: ReadonlyArray<GroupDefinition>;
  readonly FilterExpression?: Expression;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: SpendPaginationToken;
};

export const Budget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BudgetName: BudgetName,
    BudgetLimit: optionalKey(Spend),
    BudgetLimitDimensions: optionalKey(
      Schema_Array(BudgetLimitDimension).check(isMinLength(0), isMaxLength(1)),
    ),
    SpendAttributions: optionalKey(
      Schema_Array(SpendAttribution).check(isMinLength(1), isMaxLength(1)),
    ),
    PlannedBudgetLimits: optionalKey(PlannedBudgetLimits),
    CostFilters: optionalKey(CostFilters),
    CostTypes: optionalKey(CostTypes),
    TimeUnit: TimeUnit,
    TimePeriod: optionalKey(TimePeriod),
    CalculatedSpend: optionalKey(CalculatedSpend),
    BudgetType: BudgetType,
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AutoAdjustData: optionalKey(AutoAdjustData),
    FilterExpression: optionalKey(Expression),
    Metrics: optionalKey(
      Schema_Array(Metric).check(isMinLength(0), isMaxLength(1)),
    ),
    BillingViewArn: optionalKey(BillingViewArn),
    HealthStatus: optionalKey(HealthStatus),
    SpendSummary: optionalKey(SpendSummary),
  }).annotate({ identifier: "Budget" }),
);

export type Budget = {
  readonly BudgetName: BudgetName;
  readonly BudgetLimit?: Spend;
  readonly BudgetLimitDimensions?: ReadonlyArray<BudgetLimitDimension>;
  readonly SpendAttributions?: ReadonlyArray<SpendAttribution>;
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
  readonly SpendSummary?: SpendSummary;
};

export const BudgetPerformanceHistory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BudgetName: optionalKey(BudgetName),
    BudgetType: optionalKey(BudgetType),
    CostFilters: optionalKey(CostFilters),
    CostTypes: optionalKey(CostTypes),
    TimeUnit: optionalKey(TimeUnit),
    BillingViewArn: optionalKey(BillingViewArn),
    BudgetedAndActualAmountsList: optionalKey(
      Schema_Array(BudgetedAndActualAmounts),
    ),
    FilterExpression: optionalKey(Expression),
    Metrics: optionalKey(
      Schema_Array(Metric).check(isMinLength(0), isMaxLength(1)),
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
  Struct({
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
    Struct({
      Actions: Schema_Array(Action).check(isMinLength(0), isMaxLength(100)),
      NextToken: optionalKey(GenericString),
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
  Struct({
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
  Struct({
    Message: GenericString,
    Action: Action,
  }).annotate({ identifier: "ActionHistoryDetails" }),
);

export type ActionHistoryDetails = {
  readonly Message: GenericString;
  readonly Action: Action;
};

export const CreateBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
    Budget: Budget,
    NotificationsWithSubscribers: optionalKey(
      Schema_Array(NotificationWithSubscribers).check(
        isMinLength(0),
        isMaxLength(10),
      ),
    ),
    ResourceTags: optionalKey(
      Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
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
  Struct({
    Budget: optionalKey(Budget),
  }),
);

export type DescribeBudgetResponse = {
  readonly Budget?: Budget;
};

export const DescribeBudgetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Budgets: optionalKey(Schema_Array(Budget)),
    NextToken: optionalKey(GenericString),
  }),
);

export type DescribeBudgetsResponse = {
  readonly Budgets?: ReadonlyArray<Budget>;
  readonly NextToken?: GenericString;
};

export const UpdateBudgetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      BudgetPerformanceHistory: optionalKey(BudgetPerformanceHistory),
      NextToken: optionalKey(GenericString),
    }),
  );

export type DescribeBudgetPerformanceHistoryResponse = {
  readonly BudgetPerformanceHistory?: BudgetPerformanceHistory;
  readonly NextToken?: GenericString;
};

export const ActionHistory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      ActionHistories: Schema_Array(ActionHistory).check(
        isMinLength(0),
        isMaxLength(100),
      ),
      NextToken: optionalKey(GenericString),
    }),
  );

export type DescribeBudgetActionHistoriesResponse = {
  readonly ActionHistories: ReadonlyArray<ActionHistory>;
  readonly NextToken?: GenericString;
};
