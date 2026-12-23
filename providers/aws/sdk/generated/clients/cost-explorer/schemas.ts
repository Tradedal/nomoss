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
  isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?! )[\\p{L}\\p{N}\\p{Z}\\-_]*(?<! )$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d(([+-]\\d\\d:\\d\\d)|Z)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\S\\s]{8}-[\\S\\s]{4}-[\\S\\s]{4}-[\\S\\s]{4}-[\\S\\s]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:(billing)::[0-9]{12}:billingview\\/[-a-zA-Z0-9/:_+=.-@]{1,43}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9/_]+:[-a-zA-Z0-9/_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\d{4}-\\d{2}-\\d{2})(T\\d{2}:\\d{2}:\\d{2}Z)?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^[a-zA-Z0-9.!#$%&'*+=?^_\u2018{|}~-]+@[a-zA-Z0-9_-]+(\\.[a-zA-Z0-9_-]+)+$)|(^arn:(aws[a-zA-Z-]*):sns:[a-zA-Z0-9-]+:[0-9]{12}:[a-zA-Z0-9_-]+(\\.fifo)?$)$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([a-zA-Z][a-zA-Z0-9]*)?$", "u")),
);

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type LimitExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const UnknownMonitorException = LimitExceededException;

export type UnknownMonitorException = {
  readonly Message?: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = LimitExceededException;

export type ServiceQuotaExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const UnknownSubscriptionException = LimitExceededException;

export type UnknownSubscriptionException = {
  readonly Message?: typeof Schema_String.Type;
};

export const InvalidNextTokenException = LimitExceededException;

export type InvalidNextTokenException = {
  readonly Message?: typeof Schema_String.Type;
};

export const DataUnavailableException = LimitExceededException;

export type DataUnavailableException = {
  readonly Message?: typeof Schema_String.Type;
};

export const AnalysisNotFoundException = LimitExceededException;

export type AnalysisNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
};

export const BillExpirationException = LimitExceededException;

export type BillExpirationException = {
  readonly Message?: typeof Schema_String.Type;
};

export const BillingViewHealthStatusException = LimitExceededException;

export type BillingViewHealthStatusException = {
  readonly Message?: typeof Schema_String.Type;
};

export const RequestChangedException = LimitExceededException;

export type RequestChangedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const UnresolvableUsageUnitException = LimitExceededException;

export type UnresolvableUsageUnitException = {
  readonly Message?: typeof Schema_String.Type;
};

export const GenerationExistsException = LimitExceededException;

export type GenerationExistsException = {
  readonly Message?: typeof Schema_String.Type;
};

export const BackfillLimitExceededException = LimitExceededException;

export type BackfillLimitExceededException = {
  readonly Message?: typeof Schema_String.Type;
};

export const StartSavingsPlansPurchaseRecommendationGenerationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type StartSavingsPlansPurchaseRecommendationGenerationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Never.Type>
>;

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof Schema_String.Type;

export const CostCategoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_2.annotate({ identifier: "CostCategoryName" }),
  ),
);

export type CostCategoryName = typeof Schema_String.Type;

export const ZonedDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(25),
    schemaPattern_3.annotate({ identifier: "ZonedDateTime" }),
  ),
);

export type ZonedDateTime = typeof Schema_String.Type;

export const CostCategoryRuleVersion = /* @__PURE__ */ initializeSchema(() =>
  Literal("CostCategoryExpression.v1").annotate({
    identifier: "CostCategoryRuleVersion",
  }),
);

export type CostCategoryRuleVersion = "CostCategoryExpression.v1";

export const CostCategoryValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_2.annotate({ identifier: "CostCategoryValue" }),
  ),
);

export type CostCategoryValue = typeof Schema_String.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Schema_String.Type;

export const AnomalyFeedbackType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("YES"), Literal("NO"), Literal("PLANNED_ACTIVITY")]).annotate({
    identifier: "AnomalyFeedbackType",
  }),
);

export type AnomalyFeedbackType = "YES" | "NO" | "PLANNED_ACTIVITY";

export const NextPageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8192),
    schemaPattern.annotate({ identifier: "NextPageToken" }),
  ),
);

export type NextPageToken = typeof Schema_String.Type;

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Schema_String.Type;

export const Granularity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DAILY"), Literal("MONTHLY"), Literal("HOURLY")]).annotate({
    identifier: "Granularity",
  }),
);

export type Granularity = "DAILY" | "MONTHLY" | "HOURLY";

export const ApproximationDimension = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SERVICE"), Literal("RESOURCE")]).annotate({
    identifier: "ApproximationDimension",
  }),
);

export type ApproximationDimension = "SERVICE" | "RESOURCE";

export const ApproximateUsageRecordsPerService =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ).check(
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern,
        ),
      ).annotate({
        identifier: "ApproximateUsageRecordsPerService",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ApproximateUsageRecordsPerService = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const AnalysisId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "AnalysisId" }),
  ),
);

export type AnalysisId = typeof Schema_String.Type;

export const AnalysisStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUCCEEDED"),
    Literal("PROCESSING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "AnalysisStatus" }),
);

export type AnalysisStatus = "SUCCEEDED" | "PROCESSING" | "FAILED";

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NO_USAGE_FOUND"),
    Literal("INTERNAL_FAILURE"),
    Literal("INVALID_SAVINGS_PLANS_TO_ADD"),
    Literal("INVALID_SAVINGS_PLANS_TO_EXCLUDE"),
    Literal("INVALID_ACCOUNT_ID"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode =
  | "NO_USAGE_FOUND"
  | "INTERNAL_FAILURE"
  | "INVALID_SAVINGS_PLANS_TO_ADD"
  | "INVALID_SAVINGS_PLANS_TO_EXCLUDE"
  | "INVALID_ACCOUNT_ID";

export const MetricName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof Schema_String.Type;

export const BillingViewArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "BillingViewArn" }),
  ),
);

export type BillingViewArn = typeof Schema_String.Type;

export const SearchString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "SearchString" }),
  ),
);

export type SearchString = typeof Schema_String.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BLENDED_COST"),
    Literal("UNBLENDED_COST"),
    Literal("AMORTIZED_COST"),
    Literal("NET_UNBLENDED_COST"),
    Literal("NET_AMORTIZED_COST"),
    Literal("USAGE_QUANTITY"),
    Literal("NORMALIZED_USAGE_AMOUNT"),
    Literal("LIST_COST"),
    Literal("CONTRACTED_COST"),
    Literal("BILLED_COST"),
    Literal("PUBLIC_EQUIVALENT_BILLED_COST"),
    Literal("PUBLIC_ON_DEMAND_COST"),
    Literal("ESTIMATED_CONTRACTED_COST"),
  ]).annotate({ identifier: "Metric" }),
);

export type Metric =
  | "BLENDED_COST"
  | "UNBLENDED_COST"
  | "AMORTIZED_COST"
  | "NET_UNBLENDED_COST"
  | "NET_AMORTIZED_COST"
  | "USAGE_QUANTITY"
  | "NORMALIZED_USAGE_AMOUNT"
  | "LIST_COST"
  | "CONTRACTED_COST"
  | "BILLED_COST"
  | "PUBLIC_EQUIVALENT_BILLED_COST"
  | "PUBLIC_ON_DEMAND_COST"
  | "ESTIMATED_CONTRACTED_COST";

export const MetricValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Amount: optionalKey(Schema_String),
    Unit: optionalKey(Schema_String),
  }).annotate({ identifier: "MetricValue" }),
);

export type MetricValue = {
  readonly Amount?: typeof Schema_String.Type;
  readonly Unit?: typeof Schema_String.Type;
};

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AZ"),
    Literal("INSTANCE_TYPE"),
    Literal("LINKED_ACCOUNT"),
    Literal("PAYER_ACCOUNT"),
    Literal("LINKED_ACCOUNT_NAME"),
    Literal("OPERATION"),
    Literal("PURCHASE_TYPE"),
    Literal("REGION"),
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
    Literal("AGREEMENT_END_DATE_TIME_AFTER"),
    Literal("AGREEMENT_END_DATE_TIME_BEFORE"),
    Literal("INVOICING_ENTITY"),
    Literal("ANOMALY_TOTAL_IMPACT_ABSOLUTE"),
    Literal("ANOMALY_TOTAL_IMPACT_PERCENTAGE"),
    Literal("PRODUCT_ATTRIBUTE"),
    Literal("IDENTITY_CENTER_USER"),
    Literal("IAM_PRINCIPAL"),
    Literal("IDENTITY_CENTER_GROUP"),
  ]).annotate({ identifier: "Dimension" }),
);

export type Dimension =
  | "AZ"
  | "INSTANCE_TYPE"
  | "LINKED_ACCOUNT"
  | "PAYER_ACCOUNT"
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
  | "AGREEMENT_END_DATE_TIME_AFTER"
  | "AGREEMENT_END_DATE_TIME_BEFORE"
  | "INVOICING_ENTITY"
  | "ANOMALY_TOTAL_IMPACT_ABSOLUTE"
  | "ANOMALY_TOTAL_IMPACT_PERCENTAGE"
  | "PRODUCT_ATTRIBUTE"
  | "IDENTITY_CENTER_USER"
  | "IAM_PRINCIPAL"
  | "IDENTITY_CENTER_GROUP";

export const DimensionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "DimensionKey" }),
  ),
);

export type DimensionKey = typeof Schema_String.Type;

export const Context = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COST_AND_USAGE"),
    Literal("RESERVATIONS"),
    Literal("SAVINGS_PLANS"),
  ]).annotate({ identifier: "Context" }),
);

export type Context = "COST_AND_USAGE" | "RESERVATIONS" | "SAVINGS_PLANS";

export const AccountScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PAYER"), Literal("LINKED")]).annotate({
    identifier: "AccountScope",
  }),
);

export type AccountScope = "PAYER" | "LINKED";

export const LookbackPeriodInDays = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SEVEN_DAYS"),
    Literal("THIRTY_DAYS"),
    Literal("SIXTY_DAYS"),
  ]).annotate({ identifier: "LookbackPeriodInDays" }),
);

export type LookbackPeriodInDays = "SEVEN_DAYS" | "THIRTY_DAYS" | "SIXTY_DAYS";

export const TermInYears = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ONE_YEAR"), Literal("THREE_YEARS")]).annotate({
    identifier: "TermInYears",
  }),
);

export type TermInYears = "ONE_YEAR" | "THREE_YEARS";

export const PaymentOption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NO_UPFRONT"),
    Literal("PARTIAL_UPFRONT"),
    Literal("ALL_UPFRONT"),
    Literal("LIGHT_UTILIZATION"),
    Literal("MEDIUM_UTILIZATION"),
    Literal("HEAVY_UTILIZATION"),
  ]).annotate({ identifier: "PaymentOption" }),
);

export type PaymentOption =
  | "NO_UPFRONT"
  | "PARTIAL_UPFRONT"
  | "ALL_UPFRONT"
  | "LIGHT_UTILIZATION"
  | "MEDIUM_UTILIZATION"
  | "HEAVY_UTILIZATION";

export const ReservationAggregates = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UtilizationPercentage: optionalKey(Schema_String),
    UtilizationPercentageInUnits: optionalKey(Schema_String),
    PurchasedHours: optionalKey(Schema_String),
    PurchasedUnits: optionalKey(Schema_String),
    TotalActualHours: optionalKey(Schema_String),
    TotalActualUnits: optionalKey(Schema_String),
    UnusedHours: optionalKey(Schema_String),
    UnusedUnits: optionalKey(Schema_String),
    OnDemandCostOfRIHoursUsed: optionalKey(Schema_String),
    NetRISavings: optionalKey(Schema_String),
    TotalPotentialRISavings: optionalKey(Schema_String),
    AmortizedUpfrontFee: optionalKey(Schema_String),
    AmortizedRecurringFee: optionalKey(Schema_String),
    TotalAmortizedFee: optionalKey(Schema_String),
    RICostForUnusedHours: optionalKey(Schema_String),
    RealizedSavings: optionalKey(Schema_String),
    UnrealizedSavings: optionalKey(Schema_String),
  }).annotate({ identifier: "ReservationAggregates" }),
);

export type ReservationAggregates = {
  readonly UtilizationPercentage?: typeof Schema_String.Type;
  readonly UtilizationPercentageInUnits?: typeof Schema_String.Type;
  readonly PurchasedHours?: typeof Schema_String.Type;
  readonly PurchasedUnits?: typeof Schema_String.Type;
  readonly TotalActualHours?: typeof Schema_String.Type;
  readonly TotalActualUnits?: typeof Schema_String.Type;
  readonly UnusedHours?: typeof Schema_String.Type;
  readonly UnusedUnits?: typeof Schema_String.Type;
  readonly OnDemandCostOfRIHoursUsed?: typeof Schema_String.Type;
  readonly NetRISavings?: typeof Schema_String.Type;
  readonly TotalPotentialRISavings?: typeof Schema_String.Type;
  readonly AmortizedUpfrontFee?: typeof Schema_String.Type;
  readonly AmortizedRecurringFee?: typeof Schema_String.Type;
  readonly TotalAmortizedFee?: typeof Schema_String.Type;
  readonly RICostForUnusedHours?: typeof Schema_String.Type;
  readonly RealizedSavings?: typeof Schema_String.Type;
  readonly UnrealizedSavings?: typeof Schema_String.Type;
};

export const RecommendationDetailId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "RecommendationDetailId" }),
  ),
);

export type RecommendationDetailId = typeof Schema_String.Type;

export const SupportedSavingsPlansType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPUTE_SP"),
    Literal("EC2_INSTANCE_SP"),
    Literal("SAGEMAKER_SP"),
    Literal("DATABASE_SP"),
  ]).annotate({ identifier: "SupportedSavingsPlansType" }),
);

export type SupportedSavingsPlansType =
  | "COMPUTE_SP"
  | "EC2_INSTANCE_SP"
  | "SAGEMAKER_SP"
  | "DATABASE_SP";

export const SavingsPlansDataType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ATTRIBUTES"),
    Literal("UTILIZATION"),
    Literal("AMORTIZED_COMMITMENT"),
    Literal("SAVINGS"),
  ]).annotate({ identifier: "SavingsPlansDataType" }),
);

export type SavingsPlansDataType =
  | "ATTRIBUTES"
  | "UTILIZATION"
  | "AMORTIZED_COMMITMENT"
  | "SAVINGS";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const CostAllocationTagStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Active"), Literal("Inactive")]).annotate({
    identifier: "CostAllocationTagStatus",
  }),
);

export type CostAllocationTagStatus = "Active" | "Inactive";

export const CostAllocationTagType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AWSGenerated"), Literal("UserDefined")]).annotate({
    identifier: "CostAllocationTagType",
  }),
);

export type CostAllocationTagType = "AWSGenerated" | "UserDefined";

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "ResourceType" })),
);

export type ResourceType = typeof Schema_String.Type;

export const GenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUCCEEDED"),
    Literal("PROCESSING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "GenerationStatus" }),
);

export type GenerationStatus = "SUCCEEDED" | "PROCESSING" | "FAILED";

export const RecommendationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "RecommendationId" }),
  ),
);

export type RecommendationId = typeof Schema_String.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof Schema_String.Type;

export const AnomalySubscriptionFrequency = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("DAILY"), Literal("IMMEDIATE"), Literal("WEEKLY")]).annotate(
      { identifier: "AnomalySubscriptionFrequency" },
    ),
);

export type AnomalySubscriptionFrequency = "DAILY" | "IMMEDIATE" | "WEEKLY";

export const YearMonthDay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(40),
    schemaPattern_9.annotate({ identifier: "YearMonthDay" }),
  ),
);

export type YearMonthDay = typeof Schema_String.Type;

export const MonitorType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DIMENSIONAL"), Literal("CUSTOM")]).annotate({
    identifier: "MonitorType",
  }),
);

export type MonitorType = "DIMENSIONAL" | "CUSTOM";

export const MonitorDimension = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SERVICE"),
    Literal("LINKED_ACCOUNT"),
    Literal("TAG"),
    Literal("COST_CATEGORY"),
  ]).annotate({ identifier: "MonitorDimension" }),
);

export type MonitorDimension =
  | "SERVICE"
  | "LINKED_ACCOUNT"
  | "TAG"
  | "COST_CATEGORY";

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof Schema_String.Type;

export const CostCategoryRuleType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REGULAR"), Literal("INHERITED_VALUE")]).annotate({
    identifier: "CostCategoryRuleType",
  }),
);

export type CostCategoryRuleType = "REGULAR" | "INHERITED_VALUE";

export const CostCategorySplitChargeMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("FIXED"),
      Literal("PROPORTIONAL"),
      Literal("EVEN"),
    ]).annotate({ identifier: "CostCategorySplitChargeMethod" }),
);

export type CostCategorySplitChargeMethod = "FIXED" | "PROPORTIONAL" | "EVEN";

export const NumericOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQUAL"),
    Literal("GREATER_THAN_OR_EQUAL"),
    Literal("LESS_THAN_OR_EQUAL"),
    Literal("GREATER_THAN"),
    Literal("LESS_THAN"),
    Literal("BETWEEN"),
  ]).annotate({ identifier: "NumericOperator" }),
);

export type NumericOperator =
  | "EQUAL"
  | "GREATER_THAN_OR_EQUAL"
  | "LESS_THAN_OR_EQUAL"
  | "GREATER_THAN"
  | "LESS_THAN"
  | "BETWEEN";

export const AnomalyScore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxScore: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    CurrentScore: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(Schema_isFinite()),
  }).annotate({ identifier: "AnomalyScore" }),
);

export type AnomalyScore = {
  readonly MaxScore: typeof Schema_Number.Type;
  readonly CurrentScore: typeof Schema_Number.Type;
};

export const Impact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxImpact: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    TotalImpact: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    TotalActualSpend: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalExpectedSpend: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalImpactPercentage: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "Impact" }),
);

export type Impact = {
  readonly MaxImpact: typeof Schema_Number.Type;
  readonly TotalImpact?: typeof Schema_Number.Type;
  readonly TotalActualSpend?: typeof Schema_Number.Type;
  readonly TotalExpectedSpend?: typeof Schema_Number.Type;
  readonly TotalImpactPercentage?: typeof Schema_Number.Type;
};

export const GroupDefinitionType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DIMENSION"),
    Literal("TAG"),
    Literal("COST_CATEGORY"),
    Literal("PRODUCT_ATTRIBUTE"),
  ]).annotate({ identifier: "GroupDefinitionType" }),
);

export type GroupDefinitionType =
  | "DIMENSION"
  | "TAG"
  | "COST_CATEGORY"
  | "PRODUCT_ATTRIBUTE";

export const GroupDefinitionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "GroupDefinitionKey" }),
  ),
);

export type GroupDefinitionKey = typeof Schema_String.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Attributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Attributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const SortDefinitionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "SortDefinitionKey" }),
  ),
);

export type SortDefinitionKey = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = "ASCENDING" | "DESCENDING";

export const CoverageHours = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OnDemandHours: optionalKey(Schema_String),
    ReservedHours: optionalKey(Schema_String),
    TotalRunningHours: optionalKey(Schema_String),
    CoverageHoursPercentage: optionalKey(Schema_String),
  }).annotate({ identifier: "CoverageHours" }),
);

export type CoverageHours = {
  readonly OnDemandHours?: typeof Schema_String.Type;
  readonly ReservedHours?: typeof Schema_String.Type;
  readonly TotalRunningHours?: typeof Schema_String.Type;
  readonly CoverageHoursPercentage?: typeof Schema_String.Type;
};

export const CoverageNormalizedUnits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OnDemandNormalizedUnits: optionalKey(Schema_String),
    ReservedNormalizedUnits: optionalKey(Schema_String),
    TotalRunningNormalizedUnits: optionalKey(Schema_String),
    CoverageNormalizedUnitsPercentage: optionalKey(Schema_String),
  }).annotate({ identifier: "CoverageNormalizedUnits" }),
);

export type CoverageNormalizedUnits = {
  readonly OnDemandNormalizedUnits?: typeof Schema_String.Type;
  readonly ReservedNormalizedUnits?: typeof Schema_String.Type;
  readonly TotalRunningNormalizedUnits?: typeof Schema_String.Type;
  readonly CoverageNormalizedUnitsPercentage?: typeof Schema_String.Type;
};

export const CoverageCost = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OnDemandCost: optionalKey(Schema_String),
  }).annotate({ identifier: "CoverageCost" }),
);

export type CoverageCost = {
  readonly OnDemandCost?: typeof Schema_String.Type;
};

export const RecommendationTarget = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SAME_INSTANCE_FAMILY"),
    Literal("CROSS_INSTANCE_FAMILY"),
  ]).annotate({ identifier: "RecommendationTarget" }),
);

export type RecommendationTarget =
  | "SAME_INSTANCE_FAMILY"
  | "CROSS_INSTANCE_FAMILY";

export const RightsizingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TERMINATE"), Literal("MODIFY")]).annotate({
    identifier: "RightsizingType",
  }),
);

export type RightsizingType = "TERMINATE" | "MODIFY";

export const FindingReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CPU_OVER_PROVISIONED"),
    Literal("CPU_UNDER_PROVISIONED"),
    Literal("MEMORY_OVER_PROVISIONED"),
    Literal("MEMORY_UNDER_PROVISIONED"),
    Literal("EBS_THROUGHPUT_OVER_PROVISIONED"),
    Literal("EBS_THROUGHPUT_UNDER_PROVISIONED"),
    Literal("EBS_IOPS_OVER_PROVISIONED"),
    Literal("EBS_IOPS_UNDER_PROVISIONED"),
    Literal("NETWORK_BANDWIDTH_OVER_PROVISIONED"),
    Literal("NETWORK_BANDWIDTH_UNDER_PROVISIONED"),
    Literal("NETWORK_PPS_OVER_PROVISIONED"),
    Literal("NETWORK_PPS_UNDER_PROVISIONED"),
    Literal("DISK_IOPS_OVER_PROVISIONED"),
    Literal("DISK_IOPS_UNDER_PROVISIONED"),
    Literal("DISK_THROUGHPUT_OVER_PROVISIONED"),
    Literal("DISK_THROUGHPUT_UNDER_PROVISIONED"),
  ]).annotate({ identifier: "FindingReasonCode" }),
);

export type FindingReasonCode =
  | "CPU_OVER_PROVISIONED"
  | "CPU_UNDER_PROVISIONED"
  | "MEMORY_OVER_PROVISIONED"
  | "MEMORY_UNDER_PROVISIONED"
  | "EBS_THROUGHPUT_OVER_PROVISIONED"
  | "EBS_THROUGHPUT_UNDER_PROVISIONED"
  | "EBS_IOPS_OVER_PROVISIONED"
  | "EBS_IOPS_UNDER_PROVISIONED"
  | "NETWORK_BANDWIDTH_OVER_PROVISIONED"
  | "NETWORK_BANDWIDTH_UNDER_PROVISIONED"
  | "NETWORK_PPS_OVER_PROVISIONED"
  | "NETWORK_PPS_UNDER_PROVISIONED"
  | "DISK_IOPS_OVER_PROVISIONED"
  | "DISK_IOPS_UNDER_PROVISIONED"
  | "DISK_THROUGHPUT_OVER_PROVISIONED"
  | "DISK_THROUGHPUT_UNDER_PROVISIONED";

export const CostAllocationTagBackfillStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("SUCCEEDED"),
      Literal("PROCESSING"),
      Literal("FAILED"),
    ]).annotate({ identifier: "CostAllocationTagBackfillStatus" }),
);

export type CostAllocationTagBackfillStatus =
  | "SUCCEEDED"
  | "PROCESSING"
  | "FAILED";

export const GenericArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "GenericArn" }),
  ),
);

export type GenericArn = typeof Schema_String.Type;

export const SubscriberAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(302),
    schemaPattern_10.annotate({ identifier: "SubscriberAddress" }),
  ),
);

export type SubscriberAddress = typeof Schema_String.Type;

export const SubscriberType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EMAIL"), Literal("SNS")]).annotate({
    identifier: "SubscriberType",
  }),
);

export type SubscriberType = "EMAIL" | "SNS";

export const SubscriberStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONFIRMED"), Literal("DECLINED")]).annotate({
    identifier: "SubscriberStatus",
  }),
);

export type SubscriberStatus = "CONFIRMED" | "DECLINED";

export const CostCategoryInheritedValueDimensionName =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("LINKED_ACCOUNT_NAME"), Literal("TAG")]).annotate({
      identifier: "CostCategoryInheritedValueDimensionName",
    }),
  );

export type CostCategoryInheritedValueDimensionName =
  | "LINKED_ACCOUNT_NAME"
  | "TAG";

export const CostCategorySplitChargeRuleParameterType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("ALLOCATION_PERCENTAGES").annotate({
      identifier: "CostCategorySplitChargeRuleParameterType",
    }),
  );

export type CostCategorySplitChargeRuleParameterType = "ALLOCATION_PERCENTAGES";

export const CostCategoryStatusComponent = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("COST_EXPLORER").annotate({
      identifier: "CostCategoryStatusComponent",
    }),
);

export type CostCategoryStatusComponent = "COST_EXPLORER";

export const CostCategoryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PROCESSING"), Literal("APPLIED")]).annotate({
    identifier: "CostCategoryStatus",
  }),
);

export type CostCategoryStatus = "PROCESSING" | "APPLIED";

export const RootCauseImpact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Contribution: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(Schema_isFinite()),
  }).annotate({ identifier: "RootCauseImpact" }),
);

export type RootCauseImpact = {
  readonly Contribution: typeof Schema_Number.Type;
};

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_11.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema_String.Type;

export const AnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MAX_SAVINGS"),
    Literal("CUSTOM_COMMITMENT"),
    Literal("TARGET_AVERAGE_COVERAGE"),
  ]).annotate({ identifier: "AnalysisType" }),
);

export type AnalysisType =
  | "MAX_SAVINGS"
  | "CUSTOM_COMMITMENT"
  | "TARGET_AVERAGE_COVERAGE";

export const SavingsPlansId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "SavingsPlansId" }),
  ),
);

export type SavingsPlansId = typeof Schema_String.Type;

export const MatchOption = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQUALS"),
    Literal("ABSENT"),
    Literal("STARTS_WITH"),
    Literal("ENDS_WITH"),
    Literal("CONTAINS"),
    Literal("CASE_SENSITIVE"),
    Literal("CASE_INSENSITIVE"),
    Literal("GREATER_THAN_OR_EQUAL"),
  ]).annotate({ identifier: "MatchOption" }),
);

export type MatchOption =
  | "EQUALS"
  | "ABSENT"
  | "STARTS_WITH"
  | "ENDS_WITH"
  | "CONTAINS"
  | "CASE_SENSITIVE"
  | "CASE_INSENSITIVE"
  | "GREATER_THAN_OR_EQUAL";

export const ProductAttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_12.annotate({ identifier: "ProductAttributeName" }),
  ),
);

export type ProductAttributeName = typeof Schema_String.Type;

export const OfferingClass = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("CONVERTIBLE")]).annotate({
    identifier: "OfferingClass",
  }),
);

export type OfferingClass = "STANDARD" | "CONVERTIBLE";

export const PlatformDifference = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HYPERVISOR"),
    Literal("NETWORK_INTERFACE"),
    Literal("STORAGE_INTERFACE"),
    Literal("INSTANCE_STORE_AVAILABILITY"),
    Literal("VIRTUALIZATION_TYPE"),
  ]).annotate({ identifier: "PlatformDifference" }),
);

export type PlatformDifference =
  | "HYPERVISOR"
  | "NETWORK_INTERFACE"
  | "STORAGE_INTERFACE"
  | "INSTANCE_STORE_AVAILABILITY"
  | "VIRTUALIZATION_TYPE";

export const CreateAnomalyMonitorResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MonitorArn: GenericString,
    }),
);

export type CreateAnomalyMonitorResponse = {
  readonly MonitorArn: GenericString;
};

export const CreateAnomalySubscriptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubscriptionArn: GenericString,
    }),
  );

export type CreateAnomalySubscriptionResponse = {
  readonly SubscriptionArn: GenericString;
};

export const DeleteAnomalyMonitorRequest = CreateAnomalyMonitorResponse;

export type DeleteAnomalyMonitorRequest = {
  readonly MonitorArn: GenericString;
};

export const DeleteAnomalySubscriptionRequest =
  CreateAnomalySubscriptionResponse;

export type DeleteAnomalySubscriptionRequest = {
  readonly SubscriptionArn: GenericString;
};

export const ProvideAnomalyFeedbackResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AnomalyId: GenericString,
    }),
);

export type ProvideAnomalyFeedbackResponse = {
  readonly AnomalyId: GenericString;
};

export const UpdateAnomalyMonitorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MonitorArn: GenericString,
      MonitorName: optionalKey(GenericString),
    }),
);

export type UpdateAnomalyMonitorRequest = {
  readonly MonitorArn: GenericString;
  readonly MonitorName?: GenericString;
};

export const UpdateAnomalyMonitorResponse = CreateAnomalyMonitorResponse;

export type UpdateAnomalyMonitorResponse = {
  readonly MonitorArn: GenericString;
};

export const UpdateAnomalySubscriptionResponse =
  CreateAnomalySubscriptionResponse;

export type UpdateAnomalySubscriptionResponse = {
  readonly SubscriptionArn: GenericString;
};

export const ReservationPurchaseRecommendationMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommendationId: optionalKey(GenericString),
      GenerationTimestamp: optionalKey(GenericString),
      AdditionalMetadata: optionalKey(GenericString),
    }).annotate({ identifier: "ReservationPurchaseRecommendationMetadata" }),
  );

export type ReservationPurchaseRecommendationMetadata = {
  readonly RecommendationId?: GenericString;
  readonly GenerationTimestamp?: GenericString;
  readonly AdditionalMetadata?: GenericString;
};

export const RightsizingRecommendationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TotalRecommendationCount: optionalKey(GenericString),
      EstimatedTotalMonthlySavingsAmount: optionalKey(GenericString),
      SavingsCurrencyCode: optionalKey(GenericString),
      SavingsPercentage: optionalKey(GenericString),
    }).annotate({ identifier: "RightsizingRecommendationSummary" }),
  );

export type RightsizingRecommendationSummary = {
  readonly TotalRecommendationCount?: GenericString;
  readonly EstimatedTotalMonthlySavingsAmount?: GenericString;
  readonly SavingsCurrencyCode?: GenericString;
  readonly SavingsPercentage?: GenericString;
};

export const SavingsPlansPurchaseRecommendationMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommendationId: optionalKey(GenericString),
      GenerationTimestamp: optionalKey(GenericString),
      AdditionalMetadata: optionalKey(GenericString),
    }).annotate({ identifier: "SavingsPlansPurchaseRecommendationMetadata" }),
  );

export type SavingsPlansPurchaseRecommendationMetadata = {
  readonly RecommendationId?: GenericString;
  readonly GenerationTimestamp?: GenericString;
  readonly AdditionalMetadata?: GenericString;
};

export const ComparisonMetricValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BaselineTimePeriodAmount: optionalKey(GenericString),
    ComparisonTimePeriodAmount: optionalKey(GenericString),
    Difference: optionalKey(GenericString),
    Unit: optionalKey(GenericString),
  }).annotate({ identifier: "ComparisonMetricValue" }),
);

export type ComparisonMetricValue = {
  readonly BaselineTimePeriodAmount?: GenericString;
  readonly ComparisonTimePeriodAmount?: GenericString;
  readonly Difference?: GenericString;
  readonly Unit?: GenericString;
};

export const ReservationPurchaseRecommendationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TotalEstimatedMonthlySavingsAmount: optionalKey(GenericString),
      TotalEstimatedMonthlySavingsPercentage: optionalKey(GenericString),
      CurrencyCode: optionalKey(GenericString),
    }).annotate({ identifier: "ReservationPurchaseRecommendationSummary" }),
  );

export type ReservationPurchaseRecommendationSummary = {
  readonly TotalEstimatedMonthlySavingsAmount?: GenericString;
  readonly TotalEstimatedMonthlySavingsPercentage?: GenericString;
  readonly CurrencyCode?: GenericString;
};

export const TerminateRecommendationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EstimatedMonthlySavings: optionalKey(GenericString),
      CurrencyCode: optionalKey(GenericString),
    }).annotate({ identifier: "TerminateRecommendationDetail" }),
);

export type TerminateRecommendationDetail = {
  readonly EstimatedMonthlySavings?: GenericString;
  readonly CurrencyCode?: GenericString;
};

export const SavingsPlansCoverageData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SpendCoveredBySavingsPlans: optionalKey(GenericString),
    OnDemandCost: optionalKey(GenericString),
    TotalCost: optionalKey(GenericString),
    CoveragePercentage: optionalKey(GenericString),
  }).annotate({ identifier: "SavingsPlansCoverageData" }),
);

export type SavingsPlansCoverageData = {
  readonly SpendCoveredBySavingsPlans?: GenericString;
  readonly OnDemandCost?: GenericString;
  readonly TotalCost?: GenericString;
  readonly CoveragePercentage?: GenericString;
};

export const SavingsPlansPurchaseRecommendationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EstimatedROI: optionalKey(GenericString),
      CurrencyCode: optionalKey(GenericString),
      EstimatedTotalCost: optionalKey(GenericString),
      CurrentOnDemandSpend: optionalKey(GenericString),
      EstimatedSavingsAmount: optionalKey(GenericString),
      TotalRecommendationCount: optionalKey(GenericString),
      DailyCommitmentToPurchase: optionalKey(GenericString),
      HourlyCommitmentToPurchase: optionalKey(GenericString),
      EstimatedSavingsPercentage: optionalKey(GenericString),
      EstimatedMonthlySavingsAmount: optionalKey(GenericString),
      EstimatedOnDemandCostWithCurrentCommitment: optionalKey(GenericString),
    }).annotate({ identifier: "SavingsPlansPurchaseRecommendationSummary" }),
  );

export type SavingsPlansPurchaseRecommendationSummary = {
  readonly EstimatedROI?: GenericString;
  readonly CurrencyCode?: GenericString;
  readonly EstimatedTotalCost?: GenericString;
  readonly CurrentOnDemandSpend?: GenericString;
  readonly EstimatedSavingsAmount?: GenericString;
  readonly TotalRecommendationCount?: GenericString;
  readonly DailyCommitmentToPurchase?: GenericString;
  readonly HourlyCommitmentToPurchase?: GenericString;
  readonly EstimatedSavingsPercentage?: GenericString;
  readonly EstimatedMonthlySavingsAmount?: GenericString;
  readonly EstimatedOnDemandCostWithCurrentCommitment?: GenericString;
};

export const SavingsPlansUtilization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TotalCommitment: optionalKey(GenericString),
    UsedCommitment: optionalKey(GenericString),
    UnusedCommitment: optionalKey(GenericString),
    UtilizationPercentage: optionalKey(GenericString),
  }).annotate({ identifier: "SavingsPlansUtilization" }),
);

export type SavingsPlansUtilization = {
  readonly TotalCommitment?: GenericString;
  readonly UsedCommitment?: GenericString;
  readonly UnusedCommitment?: GenericString;
  readonly UtilizationPercentage?: GenericString;
};

export const SavingsPlansSavings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetSavings: optionalKey(GenericString),
    OnDemandCostEquivalent: optionalKey(GenericString),
  }).annotate({ identifier: "SavingsPlansSavings" }),
);

export type SavingsPlansSavings = {
  readonly NetSavings?: GenericString;
  readonly OnDemandCostEquivalent?: GenericString;
};

export const SavingsPlansAmortizedCommitment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AmortizedRecurringCommitment: optionalKey(GenericString),
      AmortizedUpfrontCommitment: optionalKey(GenericString),
      TotalAmortizedCommitment: optionalKey(GenericString),
    }).annotate({ identifier: "SavingsPlansAmortizedCommitment" }),
);

export type SavingsPlansAmortizedCommitment = {
  readonly AmortizedRecurringCommitment?: GenericString;
  readonly AmortizedUpfrontCommitment?: GenericString;
  readonly TotalAmortizedCommitment?: GenericString;
};

export const SavingsPlansDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: optionalKey(GenericString),
    InstanceFamily: optionalKey(GenericString),
    OfferingId: optionalKey(GenericString),
  }).annotate({ identifier: "SavingsPlansDetails" }),
);

export type SavingsPlansDetails = {
  readonly Region?: GenericString;
  readonly InstanceFamily?: GenericString;
  readonly OfferingId?: GenericString;
};

export const EC2InstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Family: optionalKey(GenericString),
    InstanceType: optionalKey(GenericString),
    Region: optionalKey(GenericString),
    AvailabilityZone: optionalKey(GenericString),
    Platform: optionalKey(GenericString),
    Tenancy: optionalKey(GenericString),
    CurrentGeneration: optionalKey(Schema_Boolean.annotate({ default: false })),
    SizeFlexEligible: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "EC2InstanceDetails" }),
);

export type EC2InstanceDetails = {
  readonly Family?: GenericString;
  readonly InstanceType?: GenericString;
  readonly Region?: GenericString;
  readonly AvailabilityZone?: GenericString;
  readonly Platform?: GenericString;
  readonly Tenancy?: GenericString;
  readonly CurrentGeneration?: typeof Schema_Boolean.Type;
  readonly SizeFlexEligible?: typeof Schema_Boolean.Type;
};

export const RDSInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Family: optionalKey(GenericString),
    InstanceType: optionalKey(GenericString),
    Region: optionalKey(GenericString),
    DatabaseEngine: optionalKey(GenericString),
    DatabaseEdition: optionalKey(GenericString),
    DeploymentOption: optionalKey(GenericString),
    LicenseModel: optionalKey(GenericString),
    CurrentGeneration: optionalKey(Schema_Boolean.annotate({ default: false })),
    SizeFlexEligible: optionalKey(Schema_Boolean.annotate({ default: false })),
    DeploymentModel: optionalKey(GenericString),
  }).annotate({ identifier: "RDSInstanceDetails" }),
);

export type RDSInstanceDetails = {
  readonly Family?: GenericString;
  readonly InstanceType?: GenericString;
  readonly Region?: GenericString;
  readonly DatabaseEngine?: GenericString;
  readonly DatabaseEdition?: GenericString;
  readonly DeploymentOption?: GenericString;
  readonly LicenseModel?: GenericString;
  readonly CurrentGeneration?: typeof Schema_Boolean.Type;
  readonly SizeFlexEligible?: typeof Schema_Boolean.Type;
  readonly DeploymentModel?: GenericString;
};

export const RedshiftInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Family: optionalKey(GenericString),
    NodeType: optionalKey(GenericString),
    Region: optionalKey(GenericString),
    CurrentGeneration: optionalKey(Schema_Boolean.annotate({ default: false })),
    SizeFlexEligible: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "RedshiftInstanceDetails" }),
);

export type RedshiftInstanceDetails = {
  readonly Family?: GenericString;
  readonly NodeType?: GenericString;
  readonly Region?: GenericString;
  readonly CurrentGeneration?: typeof Schema_Boolean.Type;
  readonly SizeFlexEligible?: typeof Schema_Boolean.Type;
};

export const ElastiCacheInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Family: optionalKey(GenericString),
    NodeType: optionalKey(GenericString),
    Region: optionalKey(GenericString),
    ProductDescription: optionalKey(GenericString),
    CurrentGeneration: optionalKey(Schema_Boolean.annotate({ default: false })),
    SizeFlexEligible: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ElastiCacheInstanceDetails" }),
);

export type ElastiCacheInstanceDetails = {
  readonly Family?: GenericString;
  readonly NodeType?: GenericString;
  readonly Region?: GenericString;
  readonly ProductDescription?: GenericString;
  readonly CurrentGeneration?: typeof Schema_Boolean.Type;
  readonly SizeFlexEligible?: typeof Schema_Boolean.Type;
};

export const ESInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceClass: optionalKey(GenericString),
    InstanceSize: optionalKey(GenericString),
    Region: optionalKey(GenericString),
    CurrentGeneration: optionalKey(Schema_Boolean.annotate({ default: false })),
    SizeFlexEligible: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ESInstanceDetails" }),
);

export type ESInstanceDetails = {
  readonly InstanceClass?: GenericString;
  readonly InstanceSize?: GenericString;
  readonly Region?: GenericString;
  readonly CurrentGeneration?: typeof Schema_Boolean.Type;
  readonly SizeFlexEligible?: typeof Schema_Boolean.Type;
};

export const MemoryDBInstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Family: optionalKey(GenericString),
    NodeType: optionalKey(GenericString),
    Region: optionalKey(GenericString),
    CurrentGeneration: optionalKey(Schema_Boolean.annotate({ default: false })),
    SizeFlexEligible: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "MemoryDBInstanceDetails" }),
);

export type MemoryDBInstanceDetails = {
  readonly Family?: GenericString;
  readonly NodeType?: GenericString;
  readonly Region?: GenericString;
  readonly CurrentGeneration?: typeof Schema_Boolean.Type;
  readonly SizeFlexEligible?: typeof Schema_Boolean.Type;
};

export const DynamoDBCapacityDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapacityUnits: optionalKey(GenericString),
    Region: optionalKey(GenericString),
  }).annotate({ identifier: "DynamoDBCapacityDetails" }),
);

export type DynamoDBCapacityDetails = {
  readonly CapacityUnits?: GenericString;
  readonly Region?: GenericString;
};

export const EC2ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HourlyOnDemandRate: optionalKey(GenericString),
    InstanceType: optionalKey(GenericString),
    Platform: optionalKey(GenericString),
    Region: optionalKey(GenericString),
    Sku: optionalKey(GenericString),
    Memory: optionalKey(GenericString),
    NetworkPerformance: optionalKey(GenericString),
    Storage: optionalKey(GenericString),
    Vcpu: optionalKey(GenericString),
  }).annotate({ identifier: "EC2ResourceDetails" }),
);

export type EC2ResourceDetails = {
  readonly HourlyOnDemandRate?: GenericString;
  readonly InstanceType?: GenericString;
  readonly Platform?: GenericString;
  readonly Region?: GenericString;
  readonly Sku?: GenericString;
  readonly Memory?: GenericString;
  readonly NetworkPerformance?: GenericString;
  readonly Storage?: GenericString;
  readonly Vcpu?: GenericString;
};

export const EBSResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EbsReadOpsPerSecond: optionalKey(GenericString),
    EbsWriteOpsPerSecond: optionalKey(GenericString),
    EbsReadBytesPerSecond: optionalKey(GenericString),
    EbsWriteBytesPerSecond: optionalKey(GenericString),
  }).annotate({ identifier: "EBSResourceUtilization" }),
);

export type EBSResourceUtilization = {
  readonly EbsReadOpsPerSecond?: GenericString;
  readonly EbsWriteOpsPerSecond?: GenericString;
  readonly EbsReadBytesPerSecond?: GenericString;
  readonly EbsWriteBytesPerSecond?: GenericString;
};

export const DiskResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DiskReadOpsPerSecond: optionalKey(GenericString),
    DiskWriteOpsPerSecond: optionalKey(GenericString),
    DiskReadBytesPerSecond: optionalKey(GenericString),
    DiskWriteBytesPerSecond: optionalKey(GenericString),
  }).annotate({ identifier: "DiskResourceUtilization" }),
);

export type DiskResourceUtilization = {
  readonly DiskReadOpsPerSecond?: GenericString;
  readonly DiskWriteOpsPerSecond?: GenericString;
  readonly DiskReadBytesPerSecond?: GenericString;
  readonly DiskWriteBytesPerSecond?: GenericString;
};

export const NetworkResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetworkInBytesPerSecond: optionalKey(GenericString),
    NetworkOutBytesPerSecond: optionalKey(GenericString),
    NetworkPacketsInPerSecond: optionalKey(GenericString),
    NetworkPacketsOutPerSecond: optionalKey(GenericString),
  }).annotate({ identifier: "NetworkResourceUtilization" }),
);

export type NetworkResourceUtilization = {
  readonly NetworkInBytesPerSecond?: GenericString;
  readonly NetworkOutBytesPerSecond?: GenericString;
  readonly NetworkPacketsInPerSecond?: GenericString;
  readonly NetworkPacketsOutPerSecond?: GenericString;
};

export const StartCostAllocationTagBackfillRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackfillFrom: ZonedDateTime,
    }),
  );

export type StartCostAllocationTagBackfillRequest = {
  readonly BackfillFrom: ZonedDateTime;
};

export const RecommendationDetailHourlyMetrics =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      StartTime: optionalKey(ZonedDateTime),
      EstimatedOnDemandCost: optionalKey(GenericString),
      CurrentCoverage: optionalKey(GenericString),
      EstimatedCoverage: optionalKey(GenericString),
      EstimatedNewCommitmentUtilization: optionalKey(GenericString),
    }).annotate({ identifier: "RecommendationDetailHourlyMetrics" }),
  );

export type RecommendationDetailHourlyMetrics = {
  readonly StartTime?: ZonedDateTime;
  readonly EstimatedOnDemandCost?: GenericString;
  readonly CurrentCoverage?: GenericString;
  readonly EstimatedCoverage?: GenericString;
  readonly EstimatedNewCommitmentUtilization?: GenericString;
};

export const CreateCostCategoryDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostCategoryArn: optionalKey(Arn),
      EffectiveStart: optionalKey(ZonedDateTime),
    }),
  );

export type CreateCostCategoryDefinitionResponse = {
  readonly CostCategoryArn?: Arn;
  readonly EffectiveStart?: ZonedDateTime;
};

export const DeleteCostCategoryDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostCategoryArn: Arn,
    }),
  );

export type DeleteCostCategoryDefinitionRequest = {
  readonly CostCategoryArn: Arn;
};

export const DeleteCostCategoryDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostCategoryArn: optionalKey(Arn),
      EffectiveEnd: optionalKey(ZonedDateTime),
    }),
  );

export type DeleteCostCategoryDefinitionResponse = {
  readonly CostCategoryArn?: Arn;
  readonly EffectiveEnd?: ZonedDateTime;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    ResourceName: optionalKey(Arn),
  }),
);

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceName?: Arn;
};

export const DescribeCostCategoryDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostCategoryArn: Arn,
      EffectiveOn: optionalKey(ZonedDateTime),
    }),
  );

export type DescribeCostCategoryDefinitionRequest = {
  readonly CostCategoryArn: Arn;
  readonly EffectiveOn?: ZonedDateTime;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceArn: Arn;
};

export const TooManyTagsException = ResourceNotFoundException;

export type TooManyTagsException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceName?: Arn;
};

export const UpdateCostCategoryDefinitionResponse =
  CreateCostCategoryDefinitionResponse;

export type UpdateCostCategoryDefinitionResponse = {
  readonly CostCategoryArn?: Arn;
  readonly EffectiveStart?: ZonedDateTime;
};

export const ProvideAnomalyFeedbackRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AnomalyId: GenericString,
      Feedback: AnomalyFeedbackType,
    }),
);

export type ProvideAnomalyFeedbackRequest = {
  readonly AnomalyId: GenericString;
  readonly Feedback: AnomalyFeedbackType;
};

export const GetCostCategoriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextPageToken: optionalKey(NextPageToken),
    CostCategoryNames: optionalKey(Schema_Array(CostCategoryName)),
    CostCategoryValues: optionalKey(Schema_Array(CostCategoryValue)),
    ReturnSize: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    TotalSize: Schema_Number.annotate({ format: "int32" }).check(isInt()),
  }),
);

export type GetCostCategoriesResponse = {
  readonly NextPageToken?: NextPageToken;
  readonly CostCategoryNames?: ReadonlyArray<CostCategoryName>;
  readonly CostCategoryValues?: ReadonlyArray<CostCategoryValue>;
  readonly ReturnSize: typeof Schema_Number.Type;
  readonly TotalSize: typeof Schema_Number.Type;
};

export const GetTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextPageToken: optionalKey(NextPageToken),
    Tags: Schema_Array(Schema_String),
    ReturnSize: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    TotalSize: Schema_Number.annotate({ format: "int32" }).check(isInt()),
  }),
);

export type GetTagsResponse = {
  readonly NextPageToken?: NextPageToken;
  readonly Tags: ReadonlyArray<typeof Schema_String.Type>;
  readonly ReturnSize: typeof Schema_Number.Type;
  readonly TotalSize: typeof Schema_Number.Type;
};

export const ListCostAllocationTagBackfillHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(NextPageToken),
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
    }),
  );

export type ListCostAllocationTagBackfillHistoryRequest = {
  readonly NextToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListCostCategoryResourceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostCategoryArn: optionalKey(Arn),
      NextToken: optionalKey(NextPageToken),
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
    }),
  );

export type ListCostCategoryResourceAssociationsRequest = {
  readonly CostCategoryArn?: Arn;
  readonly NextToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetAnomalyMonitorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MonitorArnList: optionalKey(Schema_Array(Value)),
    NextPageToken: optionalKey(NextPageToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type GetAnomalyMonitorsRequest = {
  readonly MonitorArnList?: ReadonlyArray<Value>;
  readonly NextPageToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetAnomalySubscriptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubscriptionArnList: optionalKey(Schema_Array(Value)),
      MonitorArn: optionalKey(GenericString),
      NextPageToken: optionalKey(NextPageToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }),
);

export type GetAnomalySubscriptionsRequest = {
  readonly SubscriptionArnList?: ReadonlyArray<Value>;
  readonly MonitorArn?: GenericString;
  readonly NextPageToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetApproximateUsageRecordsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Granularity: Granularity,
      Services: optionalKey(Schema_Array(GenericString)),
      ApproximationDimension: ApproximationDimension,
    }),
  );

export type GetApproximateUsageRecordsRequest = {
  readonly Granularity: Granularity;
  readonly Services?: ReadonlyArray<GenericString>;
  readonly ApproximationDimension: ApproximationDimension;
};

export const GetCommitmentPurchaseAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AnalysisId: AnalysisId,
    }),
  );

export type GetCommitmentPurchaseAnalysisRequest = {
  readonly AnalysisId: AnalysisId;
};

export const StartCommitmentPurchaseAnalysisResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AnalysisId: AnalysisId,
      AnalysisStartedTime: ZonedDateTime,
      EstimatedCompletionTime: ZonedDateTime,
    }),
  );

export type StartCommitmentPurchaseAnalysisResponse = {
  readonly AnalysisId: AnalysisId;
  readonly AnalysisStartedTime: ZonedDateTime;
  readonly EstimatedCompletionTime: ZonedDateTime;
};

export const ListCommitmentPurchaseAnalysesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AnalysisStatus: optionalKey(AnalysisStatus),
      NextPageToken: optionalKey(NextPageToken),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      AnalysisIds: optionalKey(
        Schema_Array(AnalysisId).check(isMinLength(0), isMaxLength(600)),
      ),
    }),
  );

export type ListCommitmentPurchaseAnalysesRequest = {
  readonly AnalysisStatus?: AnalysisStatus;
  readonly NextPageToken?: NextPageToken;
  readonly PageSize?: typeof Schema_Number.Type;
  readonly AnalysisIds?: ReadonlyArray<AnalysisId>;
};

export const Metrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MetricValue).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern,
      ),
    ).annotate({
      identifier: "Metrics",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Metrics = Readonly<Record<typeof Schema_String.Type, MetricValue>>;

export const RightsizingRecommendationMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommendationId: optionalKey(GenericString),
      GenerationTimestamp: optionalKey(GenericString),
      LookbackPeriodInDays: optionalKey(LookbackPeriodInDays),
      AdditionalMetadata: optionalKey(GenericString),
    }).annotate({ identifier: "RightsizingRecommendationMetadata" }),
  );

export type RightsizingRecommendationMetadata = {
  readonly RecommendationId?: GenericString;
  readonly GenerationTimestamp?: GenericString;
  readonly LookbackPeriodInDays?: LookbackPeriodInDays;
  readonly AdditionalMetadata?: GenericString;
};

export const GetSavingsPlanPurchaseRecommendationDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommendationDetailId: RecommendationDetailId,
    }),
  );

export type GetSavingsPlanPurchaseRecommendationDetailsRequest = {
  readonly RecommendationDetailId: RecommendationDetailId;
};

export const SavingsPlans = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PaymentOption: optionalKey(PaymentOption),
    SavingsPlansType: optionalKey(SupportedSavingsPlansType),
    Region: optionalKey(GenericString),
    InstanceFamily: optionalKey(GenericString),
    TermInYears: optionalKey(TermInYears),
    SavingsPlansCommitment: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0.001).annotate({
          expected: "a value greater than or equal to 0.001",
        }),
        isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    OfferingId: optionalKey(GenericString),
  }).annotate({ identifier: "SavingsPlans" }),
);

export type SavingsPlans = {
  readonly PaymentOption?: PaymentOption;
  readonly SavingsPlansType?: SupportedSavingsPlansType;
  readonly Region?: GenericString;
  readonly InstanceFamily?: GenericString;
  readonly TermInYears?: TermInYears;
  readonly SavingsPlansCommitment?: typeof Schema_Number.Type;
  readonly OfferingId?: GenericString;
};

export const UpdateCostAllocationTagsStatusError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TagKey: optionalKey(TagKey),
      Code: optionalKey(GenericString),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "UpdateCostAllocationTagsStatusError" }),
  );

export type UpdateCostAllocationTagsStatusError = {
  readonly TagKey?: TagKey;
  readonly Code?: GenericString;
  readonly Message?: typeof Schema_String.Type;
};

export const CostAllocationTagStatusEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TagKey: TagKey,
      Status: CostAllocationTagStatus,
    }).annotate({ identifier: "CostAllocationTagStatusEntry" }),
);

export type CostAllocationTagStatusEntry = {
  readonly TagKey: TagKey;
  readonly Status: CostAllocationTagStatus;
};

export const ListCostAllocationTagsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(CostAllocationTagStatus),
      TagKeys: optionalKey(
        Schema_Array(TagKey).check(isMinLength(1), isMaxLength(100)),
      ),
      Type: optionalKey(CostAllocationTagType),
      NextToken: optionalKey(NextPageToken),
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
    }),
);

export type ListCostAllocationTagsRequest = {
  readonly Status?: CostAllocationTagStatus;
  readonly TagKeys?: ReadonlyArray<TagKey>;
  readonly Type?: CostAllocationTagType;
  readonly NextToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const CostAllocationTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagKey: TagKey,
    Type: CostAllocationTagType,
    Status: CostAllocationTagStatus,
    LastUpdatedDate: optionalKey(ZonedDateTime),
    LastUsedDate: optionalKey(ZonedDateTime),
  }).annotate({ identifier: "CostAllocationTag" }),
);

export type CostAllocationTag = {
  readonly TagKey: TagKey;
  readonly Type: CostAllocationTagType;
  readonly Status: CostAllocationTagStatus;
  readonly LastUpdatedDate?: ZonedDateTime;
  readonly LastUsedDate?: ZonedDateTime;
};

export const ListCostCategoryDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EffectiveOn: optionalKey(ZonedDateTime),
      NextToken: optionalKey(NextPageToken),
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
      SupportedResourceTypes: optionalKey(
        Schema_Array(ResourceType).check(isMinLength(0), isMaxLength(5)),
      ),
    }),
  );

export type ListCostCategoryDefinitionsRequest = {
  readonly EffectiveOn?: ZonedDateTime;
  readonly NextToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly SupportedResourceTypes?: ReadonlyArray<ResourceType>;
};

export const ListSavingsPlansPurchaseRecommendationGenerationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GenerationStatus: optionalKey(GenerationStatus),
      RecommendationIds: optionalKey(Schema_Array(RecommendationId)),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(6000).annotate({
            expected: "a value less than or equal to 6000",
          }),
        ),
      ),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type ListSavingsPlansPurchaseRecommendationGenerationRequest = {
  readonly GenerationStatus?: GenerationStatus;
  readonly RecommendationIds?: ReadonlyArray<RecommendationId>;
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const StartSavingsPlansPurchaseRecommendationGenerationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommendationId: optionalKey(RecommendationId),
      GenerationStartedTime: optionalKey(ZonedDateTime),
      EstimatedCompletionTime: optionalKey(ZonedDateTime),
    }),
  );

export type StartSavingsPlansPurchaseRecommendationGenerationResponse = {
  readonly RecommendationId?: RecommendationId;
  readonly GenerationStartedTime?: ZonedDateTime;
  readonly EstimatedCompletionTime?: ZonedDateTime;
};

export const GenerationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecommendationId: optionalKey(RecommendationId),
    GenerationStatus: optionalKey(GenerationStatus),
    GenerationStartedTime: optionalKey(ZonedDateTime),
    GenerationCompletionTime: optionalKey(ZonedDateTime),
    EstimatedCompletionTime: optionalKey(ZonedDateTime),
  }).annotate({ identifier: "GenerationSummary" }),
);

export type GenerationSummary = {
  readonly RecommendationId?: RecommendationId;
  readonly GenerationStatus?: GenerationStatus;
  readonly GenerationStartedTime?: ZonedDateTime;
  readonly GenerationCompletionTime?: ZonedDateTime;
  readonly EstimatedCompletionTime?: ZonedDateTime;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
    ResourceTagKeys: Schema_Array(ResourceTagKey).check(
      isMinLength(0),
      isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: Arn;
  readonly ResourceTagKeys: ReadonlyArray<ResourceTagKey>;
};

export const AnomalyDateInterval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartDate: YearMonthDay,
    EndDate: optionalKey(YearMonthDay),
  }).annotate({ identifier: "AnomalyDateInterval" }),
);

export type AnomalyDateInterval = {
  readonly StartDate: YearMonthDay;
  readonly EndDate?: YearMonthDay;
};

export const DateInterval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Start: YearMonthDay,
    End: YearMonthDay,
  }).annotate({ identifier: "DateInterval" }),
);

export type DateInterval = {
  readonly Start: YearMonthDay;
  readonly End: YearMonthDay;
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

export const TotalImpactFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumericOperator: NumericOperator,
    StartValue: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    EndValue: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "TotalImpactFilter" }),
);

export type TotalImpactFilter = {
  readonly NumericOperator: NumericOperator;
  readonly StartValue: typeof Schema_Number.Type;
  readonly EndValue?: typeof Schema_Number.Type;
};

export const GroupDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(GroupDefinitionType),
    Key: optionalKey(GroupDefinitionKey),
  }).annotate({ identifier: "GroupDefinition" }),
);

export type GroupDefinition = {
  readonly Type?: GroupDefinitionType;
  readonly Key?: GroupDefinitionKey;
};

export const DimensionValuesWithAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Value: optionalKey(Value),
      Attributes: optionalKey(Attributes),
    }).annotate({ identifier: "DimensionValuesWithAttributes" }),
);

export type DimensionValuesWithAttributes = {
  readonly Value?: Value;
  readonly Attributes?: Attributes;
};

export const ReservationUtilizationGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Key: optionalKey(Schema_String),
      Value: optionalKey(Schema_String),
      Attributes: optionalKey(Attributes),
      Utilization: optionalKey(ReservationAggregates),
    }).annotate({ identifier: "ReservationUtilizationGroup" }),
);

export type ReservationUtilizationGroup = {
  readonly Key?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly Attributes?: Attributes;
  readonly Utilization?: ReservationAggregates;
};

export const SortDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: SortDefinitionKey,
    SortOrder: optionalKey(SortOrder),
  }).annotate({ identifier: "SortDefinition" }),
);

export type SortDefinition = {
  readonly Key: SortDefinitionKey;
  readonly SortOrder?: SortOrder;
};

export const Coverage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoverageHours: optionalKey(CoverageHours),
    CoverageNormalizedUnits: optionalKey(CoverageNormalizedUnits),
    CoverageCost: optionalKey(CoverageCost),
  }).annotate({ identifier: "Coverage" }),
);

export type Coverage = {
  readonly CoverageHours?: CoverageHours;
  readonly CoverageNormalizedUnits?: CoverageNormalizedUnits;
  readonly CoverageCost?: CoverageCost;
};

export const RightsizingRecommendationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommendationTarget: RecommendationTarget,
      BenefitsConsidered: Schema_Boolean.annotate({ default: false }),
    }).annotate({ identifier: "RightsizingRecommendationConfiguration" }),
  );

export type RightsizingRecommendationConfiguration = {
  readonly RecommendationTarget: RecommendationTarget;
  readonly BenefitsConsidered: typeof Schema_Boolean.Type;
};

export const CostAllocationTagBackfillRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackfillFrom: optionalKey(ZonedDateTime),
      RequestedAt: optionalKey(ZonedDateTime),
      CompletedAt: optionalKey(ZonedDateTime),
      BackfillStatus: optionalKey(CostAllocationTagBackfillStatus),
      LastUpdatedAt: optionalKey(ZonedDateTime),
    }).annotate({ identifier: "CostAllocationTagBackfillRequest" }),
  );

export type CostAllocationTagBackfillRequest = {
  readonly BackfillFrom?: ZonedDateTime;
  readonly RequestedAt?: ZonedDateTime;
  readonly CompletedAt?: ZonedDateTime;
  readonly BackfillStatus?: CostAllocationTagBackfillStatus;
  readonly LastUpdatedAt?: ZonedDateTime;
};

export const CostCategoryResourceAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: optionalKey(GenericArn),
      CostCategoryName: optionalKey(CostCategoryName),
      CostCategoryArn: optionalKey(Arn),
    }).annotate({ identifier: "CostCategoryResourceAssociation" }),
);

export type CostCategoryResourceAssociation = {
  readonly ResourceArn?: GenericArn;
  readonly CostCategoryName?: CostCategoryName;
  readonly CostCategoryArn?: Arn;
};

export const Subscriber = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address: optionalKey(SubscriberAddress),
    Type: optionalKey(SubscriberType),
    Status: optionalKey(SubscriberStatus),
  }).annotate({ identifier: "Subscriber" }),
);

export type Subscriber = {
  readonly Address?: SubscriberAddress;
  readonly Type?: SubscriberType;
  readonly Status?: SubscriberStatus;
};

export const CostCategoryInheritedValueDimension =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DimensionName: optionalKey(CostCategoryInheritedValueDimensionName),
      DimensionKey: optionalKey(GenericString),
    }).annotate({ identifier: "CostCategoryInheritedValueDimension" }),
  );

export type CostCategoryInheritedValueDimension = {
  readonly DimensionName?: CostCategoryInheritedValueDimensionName;
  readonly DimensionKey?: GenericString;
};

export const CostCategorySplitChargeRuleParameter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: CostCategorySplitChargeRuleParameterType,
      Values: Schema_Array(GenericString).check(
        isMinLength(1),
        isMaxLength(500),
      ),
    }).annotate({ identifier: "CostCategorySplitChargeRuleParameter" }),
  );

export type CostCategorySplitChargeRuleParameter = {
  readonly Type: CostCategorySplitChargeRuleParameterType;
  readonly Values: ReadonlyArray<GenericString>;
};

export const CostCategoryProcessingStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Component: optionalKey(CostCategoryStatusComponent),
      Status: optionalKey(CostCategoryStatus),
    }).annotate({ identifier: "CostCategoryProcessingStatus" }),
);

export type CostCategoryProcessingStatus = {
  readonly Component?: CostCategoryStatusComponent;
  readonly Status?: CostCategoryStatus;
};

export const RootCause = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Service: optionalKey(GenericString),
    Region: optionalKey(GenericString),
    LinkedAccount: optionalKey(GenericString),
    LinkedAccountName: optionalKey(GenericString),
    UsageType: optionalKey(GenericString),
    Impact: optionalKey(RootCauseImpact),
  }).annotate({ identifier: "RootCause" }),
);

export type RootCause = {
  readonly Service?: GenericString;
  readonly Region?: GenericString;
  readonly LinkedAccount?: GenericString;
  readonly LinkedAccountName?: GenericString;
  readonly UsageType?: GenericString;
  readonly Impact?: RootCauseImpact;
};

export const DimensionValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Dimension),
    Values: optionalKey(Schema_Array(Value)),
    MatchOptions: optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "DimensionValues" }),
);

export type DimensionValues = {
  readonly Key?: Dimension;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const TagValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagKey),
    Values: optionalKey(Schema_Array(Value)),
    MatchOptions: optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "TagValues" }),
);

export type TagValues = {
  readonly Key?: TagKey;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const CostCategoryValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(CostCategoryName),
    Values: optionalKey(Schema_Array(Value)),
    MatchOptions: optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "CostCategoryValues" }),
);

export type CostCategoryValues = {
  readonly Key?: CostCategoryName;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const ProductAttributeValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: ProductAttributeName,
    Values: optionalKey(
      Schema_Array(Value).check(isMinLength(1), isMaxLength(6000)),
    ),
    MatchOptions: optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "ProductAttributeValues" }),
);

export type ProductAttributeValues = {
  readonly Key: ProductAttributeName;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const EC2Specification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OfferingClass: optionalKey(OfferingClass),
  }).annotate({ identifier: "EC2Specification" }),
);

export type EC2Specification = {
  readonly OfferingClass?: OfferingClass;
};

export const ComparisonMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComparisonMetricValue).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern,
      ),
    ).annotate({
      identifier: "ComparisonMetrics",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ComparisonMetrics = Readonly<
  Record<typeof Schema_String.Type, ComparisonMetricValue>
>;

export const SavingsPlansUtilizationAggregates =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Utilization: SavingsPlansUtilization,
      Savings: optionalKey(SavingsPlansSavings),
      AmortizedCommitment: optionalKey(SavingsPlansAmortizedCommitment),
    }).annotate({ identifier: "SavingsPlansUtilizationAggregates" }),
  );

export type SavingsPlansUtilizationAggregates = {
  readonly Utilization: SavingsPlansUtilization;
  readonly Savings?: SavingsPlansSavings;
  readonly AmortizedCommitment?: SavingsPlansAmortizedCommitment;
};

export const SavingsPlansUtilizationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SavingsPlanArn: optionalKey(Schema_String),
      Attributes: optionalKey(Attributes),
      Utilization: optionalKey(SavingsPlansUtilization),
      Savings: optionalKey(SavingsPlansSavings),
      AmortizedCommitment: optionalKey(SavingsPlansAmortizedCommitment),
    }).annotate({ identifier: "SavingsPlansUtilizationDetail" }),
);

export type SavingsPlansUtilizationDetail = {
  readonly SavingsPlanArn?: typeof Schema_String.Type;
  readonly Attributes?: Attributes;
  readonly Utilization?: SavingsPlansUtilization;
  readonly Savings?: SavingsPlansSavings;
  readonly AmortizedCommitment?: SavingsPlansAmortizedCommitment;
};

export const SavingsPlansPurchaseRecommendationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SavingsPlansDetails: optionalKey(SavingsPlansDetails),
      AccountId: optionalKey(GenericString),
      UpfrontCost: optionalKey(GenericString),
      EstimatedROI: optionalKey(GenericString),
      CurrencyCode: optionalKey(GenericString),
      EstimatedSPCost: optionalKey(GenericString),
      EstimatedOnDemandCost: optionalKey(GenericString),
      EstimatedOnDemandCostWithCurrentCommitment: optionalKey(GenericString),
      EstimatedSavingsAmount: optionalKey(GenericString),
      EstimatedSavingsPercentage: optionalKey(GenericString),
      HourlyCommitmentToPurchase: optionalKey(GenericString),
      EstimatedAverageUtilization: optionalKey(GenericString),
      EstimatedMonthlySavingsAmount: optionalKey(GenericString),
      CurrentMinimumHourlyOnDemandSpend: optionalKey(GenericString),
      CurrentMaximumHourlyOnDemandSpend: optionalKey(GenericString),
      CurrentAverageHourlyOnDemandSpend: optionalKey(GenericString),
      RecommendationDetailId: optionalKey(RecommendationDetailId),
    }).annotate({ identifier: "SavingsPlansPurchaseRecommendationDetail" }),
  );

export type SavingsPlansPurchaseRecommendationDetail = {
  readonly SavingsPlansDetails?: SavingsPlansDetails;
  readonly AccountId?: GenericString;
  readonly UpfrontCost?: GenericString;
  readonly EstimatedROI?: GenericString;
  readonly CurrencyCode?: GenericString;
  readonly EstimatedSPCost?: GenericString;
  readonly EstimatedOnDemandCost?: GenericString;
  readonly EstimatedOnDemandCostWithCurrentCommitment?: GenericString;
  readonly EstimatedSavingsAmount?: GenericString;
  readonly EstimatedSavingsPercentage?: GenericString;
  readonly HourlyCommitmentToPurchase?: GenericString;
  readonly EstimatedAverageUtilization?: GenericString;
  readonly EstimatedMonthlySavingsAmount?: GenericString;
  readonly CurrentMinimumHourlyOnDemandSpend?: GenericString;
  readonly CurrentMaximumHourlyOnDemandSpend?: GenericString;
  readonly CurrentAverageHourlyOnDemandSpend?: GenericString;
  readonly RecommendationDetailId?: RecommendationDetailId;
};

export const InstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EC2InstanceDetails: optionalKey(EC2InstanceDetails),
    RDSInstanceDetails: optionalKey(RDSInstanceDetails),
    RedshiftInstanceDetails: optionalKey(RedshiftInstanceDetails),
    ElastiCacheInstanceDetails: optionalKey(ElastiCacheInstanceDetails),
    ESInstanceDetails: optionalKey(ESInstanceDetails),
    MemoryDBInstanceDetails: optionalKey(MemoryDBInstanceDetails),
  }).annotate({ identifier: "InstanceDetails" }),
);

export type InstanceDetails = {
  readonly EC2InstanceDetails?: EC2InstanceDetails;
  readonly RDSInstanceDetails?: RDSInstanceDetails;
  readonly RedshiftInstanceDetails?: RedshiftInstanceDetails;
  readonly ElastiCacheInstanceDetails?: ElastiCacheInstanceDetails;
  readonly ESInstanceDetails?: ESInstanceDetails;
  readonly MemoryDBInstanceDetails?: MemoryDBInstanceDetails;
};

export const ReservedCapacityDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DynamoDBCapacityDetails: optionalKey(DynamoDBCapacityDetails),
  }).annotate({ identifier: "ReservedCapacityDetails" }),
);

export type ReservedCapacityDetails = {
  readonly DynamoDBCapacityDetails?: DynamoDBCapacityDetails;
};

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EC2ResourceDetails: optionalKey(EC2ResourceDetails),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = {
  readonly EC2ResourceDetails?: EC2ResourceDetails;
};

export const EC2ResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxCpuUtilizationPercentage: optionalKey(GenericString),
    MaxMemoryUtilizationPercentage: optionalKey(GenericString),
    MaxStorageUtilizationPercentage: optionalKey(GenericString),
    EBSResourceUtilization: optionalKey(EBSResourceUtilization),
    DiskResourceUtilization: optionalKey(DiskResourceUtilization),
    NetworkResourceUtilization: optionalKey(NetworkResourceUtilization),
  }).annotate({ identifier: "EC2ResourceUtilization" }),
);

export type EC2ResourceUtilization = {
  readonly MaxCpuUtilizationPercentage?: GenericString;
  readonly MaxMemoryUtilizationPercentage?: GenericString;
  readonly MaxStorageUtilizationPercentage?: GenericString;
  readonly EBSResourceUtilization?: EBSResourceUtilization;
  readonly DiskResourceUtilization?: DiskResourceUtilization;
  readonly NetworkResourceUtilization?: NetworkResourceUtilization;
};

export const RecommendationDetailData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountScope: optionalKey(AccountScope),
    LookbackPeriodInDays: optionalKey(LookbackPeriodInDays),
    SavingsPlansType: optionalKey(SupportedSavingsPlansType),
    TermInYears: optionalKey(TermInYears),
    PaymentOption: optionalKey(PaymentOption),
    AccountId: optionalKey(GenericString),
    CurrencyCode: optionalKey(GenericString),
    InstanceFamily: optionalKey(GenericString),
    Region: optionalKey(GenericString),
    OfferingId: optionalKey(GenericString),
    GenerationTimestamp: optionalKey(ZonedDateTime),
    LatestUsageTimestamp: optionalKey(ZonedDateTime),
    CurrentAverageHourlyOnDemandSpend: optionalKey(GenericString),
    CurrentMaximumHourlyOnDemandSpend: optionalKey(GenericString),
    CurrentMinimumHourlyOnDemandSpend: optionalKey(GenericString),
    EstimatedAverageUtilization: optionalKey(GenericString),
    EstimatedMonthlySavingsAmount: optionalKey(GenericString),
    EstimatedOnDemandCost: optionalKey(GenericString),
    EstimatedOnDemandCostWithCurrentCommitment: optionalKey(GenericString),
    EstimatedROI: optionalKey(GenericString),
    EstimatedSPCost: optionalKey(GenericString),
    EstimatedSavingsAmount: optionalKey(GenericString),
    EstimatedSavingsPercentage: optionalKey(GenericString),
    ExistingHourlyCommitment: optionalKey(GenericString),
    HourlyCommitmentToPurchase: optionalKey(GenericString),
    UpfrontCost: optionalKey(GenericString),
    CurrentAverageCoverage: optionalKey(GenericString),
    EstimatedAverageCoverage: optionalKey(GenericString),
    MetricsOverLookbackPeriod: optionalKey(
      Schema_Array(RecommendationDetailHourlyMetrics),
    ),
  }).annotate({ identifier: "RecommendationDetailData" }),
);

export type RecommendationDetailData = {
  readonly AccountScope?: AccountScope;
  readonly LookbackPeriodInDays?: LookbackPeriodInDays;
  readonly SavingsPlansType?: SupportedSavingsPlansType;
  readonly TermInYears?: TermInYears;
  readonly PaymentOption?: PaymentOption;
  readonly AccountId?: GenericString;
  readonly CurrencyCode?: GenericString;
  readonly InstanceFamily?: GenericString;
  readonly Region?: GenericString;
  readonly OfferingId?: GenericString;
  readonly GenerationTimestamp?: ZonedDateTime;
  readonly LatestUsageTimestamp?: ZonedDateTime;
  readonly CurrentAverageHourlyOnDemandSpend?: GenericString;
  readonly CurrentMaximumHourlyOnDemandSpend?: GenericString;
  readonly CurrentMinimumHourlyOnDemandSpend?: GenericString;
  readonly EstimatedAverageUtilization?: GenericString;
  readonly EstimatedMonthlySavingsAmount?: GenericString;
  readonly EstimatedOnDemandCost?: GenericString;
  readonly EstimatedOnDemandCostWithCurrentCommitment?: GenericString;
  readonly EstimatedROI?: GenericString;
  readonly EstimatedSPCost?: GenericString;
  readonly EstimatedSavingsAmount?: GenericString;
  readonly EstimatedSavingsPercentage?: GenericString;
  readonly ExistingHourlyCommitment?: GenericString;
  readonly HourlyCommitmentToPurchase?: GenericString;
  readonly UpfrontCost?: GenericString;
  readonly CurrentAverageCoverage?: GenericString;
  readonly EstimatedAverageCoverage?: GenericString;
  readonly MetricsOverLookbackPeriod?: ReadonlyArray<RecommendationDetailHourlyMetrics>;
};

export const SavingsPlansPurchaseAnalysisDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CurrencyCode: optionalKey(GenericString),
      LookbackPeriodInHours: optionalKey(GenericString),
      CurrentAverageCoverage: optionalKey(GenericString),
      CurrentAverageHourlyOnDemandSpend: optionalKey(GenericString),
      CurrentMaximumHourlyOnDemandSpend: optionalKey(GenericString),
      CurrentMinimumHourlyOnDemandSpend: optionalKey(GenericString),
      CurrentOnDemandSpend: optionalKey(GenericString),
      ExistingHourlyCommitment: optionalKey(GenericString),
      HourlyCommitmentToPurchase: optionalKey(GenericString),
      EstimatedAverageCoverage: optionalKey(GenericString),
      EstimatedAverageUtilization: optionalKey(GenericString),
      EstimatedMonthlySavingsAmount: optionalKey(GenericString),
      EstimatedOnDemandCost: optionalKey(GenericString),
      EstimatedOnDemandCostWithCurrentCommitment: optionalKey(GenericString),
      EstimatedROI: optionalKey(GenericString),
      EstimatedSavingsAmount: optionalKey(GenericString),
      EstimatedSavingsPercentage: optionalKey(GenericString),
      EstimatedCommitmentCost: optionalKey(GenericString),
      LatestUsageTimestamp: optionalKey(GenericString),
      UpfrontCost: optionalKey(GenericString),
      AdditionalMetadata: optionalKey(GenericString),
      MetricsOverLookbackPeriod: optionalKey(
        Schema_Array(RecommendationDetailHourlyMetrics),
      ),
    }).annotate({ identifier: "SavingsPlansPurchaseAnalysisDetails" }),
  );

export type SavingsPlansPurchaseAnalysisDetails = {
  readonly CurrencyCode?: GenericString;
  readonly LookbackPeriodInHours?: GenericString;
  readonly CurrentAverageCoverage?: GenericString;
  readonly CurrentAverageHourlyOnDemandSpend?: GenericString;
  readonly CurrentMaximumHourlyOnDemandSpend?: GenericString;
  readonly CurrentMinimumHourlyOnDemandSpend?: GenericString;
  readonly CurrentOnDemandSpend?: GenericString;
  readonly ExistingHourlyCommitment?: GenericString;
  readonly HourlyCommitmentToPurchase?: GenericString;
  readonly EstimatedAverageCoverage?: GenericString;
  readonly EstimatedAverageUtilization?: GenericString;
  readonly EstimatedMonthlySavingsAmount?: GenericString;
  readonly EstimatedOnDemandCost?: GenericString;
  readonly EstimatedOnDemandCostWithCurrentCommitment?: GenericString;
  readonly EstimatedROI?: GenericString;
  readonly EstimatedSavingsAmount?: GenericString;
  readonly EstimatedSavingsPercentage?: GenericString;
  readonly EstimatedCommitmentCost?: GenericString;
  readonly LatestUsageTimestamp?: GenericString;
  readonly UpfrontCost?: GenericString;
  readonly AdditionalMetadata?: GenericString;
  readonly MetricsOverLookbackPeriod?: ReadonlyArray<RecommendationDetailHourlyMetrics>;
};

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Keys: optionalKey(Schema_Array(Schema_String)),
    Metrics: optionalKey(Metrics),
  }).annotate({ identifier: "Group" }),
);

export type Group = {
  readonly Keys?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Metrics?: Metrics;
};

export const UpdateCostAllocationTagsStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Errors: optionalKey(
        Schema_Array(UpdateCostAllocationTagsStatusError).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    }),
  );

export type UpdateCostAllocationTagsStatusResponse = {
  readonly Errors?: ReadonlyArray<UpdateCostAllocationTagsStatusError>;
};

export const UpdateCostAllocationTagsStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostAllocationTagsStatus: Schema_Array(
        CostAllocationTagStatusEntry,
      ).check(isMinLength(1), isMaxLength(20)),
    }),
  );

export type UpdateCostAllocationTagsStatusRequest = {
  readonly CostAllocationTagsStatus: ReadonlyArray<CostAllocationTagStatusEntry>;
};

export const ListCostAllocationTagsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CostAllocationTags: optionalKey(
        Schema_Array(CostAllocationTag).check(isMinLength(0), isMaxLength(100)),
      ),
      NextToken: optionalKey(NextPageToken),
    }),
);

export type ListCostAllocationTagsResponse = {
  readonly CostAllocationTags?: ReadonlyArray<CostAllocationTag>;
  readonly NextToken?: NextPageToken;
};

export const ListSavingsPlansPurchaseRecommendationGenerationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GenerationSummaryList: optionalKey(Schema_Array(GenerationSummary)),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type ListSavingsPlansPurchaseRecommendationGenerationResponse = {
  readonly GenerationSummaryList?: ReadonlyArray<GenerationSummary>;
  readonly NextPageToken?: NextPageToken;
};

export const GetApproximateUsageRecordsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Services: optionalKey(ApproximateUsageRecordsPerService),
      TotalRecords: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      LookbackPeriod: optionalKey(DateInterval),
    }),
  );

export type GetApproximateUsageRecordsResponse = {
  readonly Services?: ApproximateUsageRecordsPerService;
  readonly TotalRecords?: typeof Schema_Number.Type;
  readonly LookbackPeriod?: DateInterval;
};

export const ForecastResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimePeriod: optionalKey(DateInterval),
    MeanValue: optionalKey(GenericString),
    PredictionIntervalLowerBound: optionalKey(GenericString),
    PredictionIntervalUpperBound: optionalKey(GenericString),
  }).annotate({ identifier: "ForecastResult" }),
);

export type ForecastResult = {
  readonly TimePeriod?: DateInterval;
  readonly MeanValue?: GenericString;
  readonly PredictionIntervalLowerBound?: GenericString;
  readonly PredictionIntervalUpperBound?: GenericString;
};

export const SavingsPlansCoverage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attributes: optionalKey(Attributes),
    Coverage: optionalKey(SavingsPlansCoverageData),
    TimePeriod: optionalKey(DateInterval),
  }).annotate({ identifier: "SavingsPlansCoverage" }),
);

export type SavingsPlansCoverage = {
  readonly Attributes?: Attributes;
  readonly Coverage?: SavingsPlansCoverageData;
  readonly TimePeriod?: DateInterval;
};

export const SavingsPlansUtilizationByTime = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TimePeriod: DateInterval,
      Utilization: SavingsPlansUtilization,
      Savings: optionalKey(SavingsPlansSavings),
      AmortizedCommitment: optionalKey(SavingsPlansAmortizedCommitment),
    }).annotate({ identifier: "SavingsPlansUtilizationByTime" }),
);

export type SavingsPlansUtilizationByTime = {
  readonly TimePeriod: DateInterval;
  readonly Utilization: SavingsPlansUtilization;
  readonly Savings?: SavingsPlansSavings;
  readonly AmortizedCommitment?: SavingsPlansAmortizedCommitment;
};

export const SavingsPlansPurchaseAnalysisConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountScope: optionalKey(AccountScope),
      AccountId: optionalKey(AccountId),
      AnalysisType: AnalysisType,
      SavingsPlansToAdd: Schema_Array(SavingsPlans).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      SavingsPlansToExclude: optionalKey(
        Schema_Array(SavingsPlansId).check(isMinLength(0), isMaxLength(1000)),
      ),
      LookBackTimePeriod: DateInterval,
      SavingsPlansTargetCoverage: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }).annotate({ identifier: "SavingsPlansPurchaseAnalysisConfiguration" }),
  );

export type SavingsPlansPurchaseAnalysisConfiguration = {
  readonly AccountScope?: AccountScope;
  readonly AccountId?: AccountId;
  readonly AnalysisType: AnalysisType;
  readonly SavingsPlansToAdd: ReadonlyArray<SavingsPlans>;
  readonly SavingsPlansToExclude?: ReadonlyArray<SavingsPlansId>;
  readonly LookBackTimePeriod: DateInterval;
  readonly SavingsPlansTargetCoverage?: typeof Schema_Number.Type;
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
    ResourceArn: Arn,
    ResourceTags: Schema_Array(ResourceTag).check(
      isMinLength(0),
      isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: Arn;
  readonly ResourceTags: ReadonlyArray<ResourceTag>;
};

export const GetAnomaliesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MonitorArn: optionalKey(GenericString),
    DateInterval: AnomalyDateInterval,
    Feedback: optionalKey(AnomalyFeedbackType),
    TotalImpact: optionalKey(TotalImpactFilter),
    NextPageToken: optionalKey(NextPageToken),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type GetAnomaliesRequest = {
  readonly MonitorArn?: GenericString;
  readonly DateInterval: AnomalyDateInterval;
  readonly Feedback?: AnomalyFeedbackType;
  readonly TotalImpact?: TotalImpactFilter;
  readonly NextPageToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetDimensionValuesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DimensionValues: Schema_Array(DimensionValuesWithAttributes),
    ReturnSize: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    TotalSize: Schema_Number.annotate({ format: "int32" }).check(isInt()),
    NextPageToken: optionalKey(NextPageToken),
  }),
);

export type GetDimensionValuesResponse = {
  readonly DimensionValues: ReadonlyArray<DimensionValuesWithAttributes>;
  readonly ReturnSize: typeof Schema_Number.Type;
  readonly TotalSize: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const UtilizationByTime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimePeriod: optionalKey(DateInterval),
    Groups: optionalKey(Schema_Array(ReservationUtilizationGroup)),
    Total: optionalKey(ReservationAggregates),
  }).annotate({ identifier: "UtilizationByTime" }),
);

export type UtilizationByTime = {
  readonly TimePeriod?: DateInterval;
  readonly Groups?: ReadonlyArray<ReservationUtilizationGroup>;
  readonly Total?: ReservationAggregates;
};

export const ReservationCoverageGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attributes: optionalKey(Attributes),
    Coverage: optionalKey(Coverage),
  }).annotate({ identifier: "ReservationCoverageGroup" }),
);

export type ReservationCoverageGroup = {
  readonly Attributes?: Attributes;
  readonly Coverage?: Coverage;
};

export const ListCostAllocationTagBackfillHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackfillRequests: optionalKey(
        Schema_Array(CostAllocationTagBackfillRequest).check(
          isMinLength(0),
          isMaxLength(1000),
        ),
      ),
      NextToken: optionalKey(NextPageToken),
    }),
  );

export type ListCostAllocationTagBackfillHistoryResponse = {
  readonly BackfillRequests?: ReadonlyArray<CostAllocationTagBackfillRequest>;
  readonly NextToken?: NextPageToken;
};

export const StartCostAllocationTagBackfillResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BackfillRequest: optionalKey(CostAllocationTagBackfillRequest),
    }),
  );

export type StartCostAllocationTagBackfillResponse = {
  readonly BackfillRequest?: CostAllocationTagBackfillRequest;
};

export const ListCostCategoryResourceAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostCategoryResourceAssociations: optionalKey(
        Schema_Array(CostCategoryResourceAssociation),
      ),
      NextToken: optionalKey(NextPageToken),
    }),
  );

export type ListCostCategoryResourceAssociationsResponse = {
  readonly CostCategoryResourceAssociations?: ReadonlyArray<CostCategoryResourceAssociation>;
  readonly NextToken?: NextPageToken;
};

export const CostCategorySplitChargeRule = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Source: GenericString,
      Targets: Schema_Array(GenericString).check(
        isMinLength(1),
        isMaxLength(500),
      ),
      Method: CostCategorySplitChargeMethod,
      Parameters: optionalKey(
        Schema_Array(CostCategorySplitChargeRuleParameter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    }).annotate({ identifier: "CostCategorySplitChargeRule" }),
);

export type CostCategorySplitChargeRule = {
  readonly Source: GenericString;
  readonly Targets: ReadonlyArray<GenericString>;
  readonly Method: CostCategorySplitChargeMethod;
  readonly Parameters?: ReadonlyArray<CostCategorySplitChargeRuleParameter>;
};

export const CostCategoryReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CostCategoryArn: optionalKey(Arn),
    Name: optionalKey(CostCategoryName),
    EffectiveStart: optionalKey(ZonedDateTime),
    EffectiveEnd: optionalKey(ZonedDateTime),
    NumberOfRules: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ProcessingStatus: optionalKey(Schema_Array(CostCategoryProcessingStatus)),
    Values: optionalKey(Schema_Array(CostCategoryValue)),
    DefaultValue: optionalKey(CostCategoryValue),
    SupportedResourceTypes: optionalKey(Schema_Array(ResourceType)),
  }).annotate({ identifier: "CostCategoryReference" }),
);

export type CostCategoryReference = {
  readonly CostCategoryArn?: Arn;
  readonly Name?: CostCategoryName;
  readonly EffectiveStart?: ZonedDateTime;
  readonly EffectiveEnd?: ZonedDateTime;
  readonly NumberOfRules?: typeof Schema_Number.Type;
  readonly ProcessingStatus?: ReadonlyArray<CostCategoryProcessingStatus>;
  readonly Values?: ReadonlyArray<CostCategoryValue>;
  readonly DefaultValue?: CostCategoryValue;
  readonly SupportedResourceTypes?: ReadonlyArray<ResourceType>;
};

export const Anomaly = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnomalyId: GenericString,
    AnomalyStartDate: optionalKey(YearMonthDay),
    AnomalyEndDate: optionalKey(YearMonthDay),
    DimensionValue: optionalKey(GenericString),
    RootCauses: optionalKey(Schema_Array(RootCause)),
    AnomalyScore: AnomalyScore,
    Impact: Impact,
    MonitorArn: GenericString,
    Feedback: optionalKey(AnomalyFeedbackType),
  }).annotate({ identifier: "Anomaly" }),
);

export type Anomaly = {
  readonly AnomalyId: GenericString;
  readonly AnomalyStartDate?: YearMonthDay;
  readonly AnomalyEndDate?: YearMonthDay;
  readonly DimensionValue?: GenericString;
  readonly RootCauses?: ReadonlyArray<RootCause>;
  readonly AnomalyScore: AnomalyScore;
  readonly Impact: Impact;
  readonly MonitorArn: GenericString;
  readonly Feedback?: AnomalyFeedbackType;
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
      Dimensions: optionalKey(DimensionValues),
      Tags: optionalKey(TagValues),
      CostCategories: optionalKey(CostCategoryValues),
      ProductAttributes: optionalKey(ProductAttributeValues),
    }).annotate({ identifier: "Expression" }),
);

export type Expression = {
  readonly Or?: ReadonlyArray<Expression>;
  readonly And?: ReadonlyArray<Expression>;
  readonly Not?: Expression;
  readonly Dimensions?: DimensionValues;
  readonly Tags?: TagValues;
  readonly CostCategories?: CostCategoryValues;
  readonly ProductAttributes?: ProductAttributeValues;
};

export const ServiceSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EC2Specification: optionalKey(EC2Specification),
  }).annotate({ identifier: "ServiceSpecification" }),
);

export type ServiceSpecification = {
  readonly EC2Specification?: EC2Specification;
};

export const CostDriver = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(GenericString),
    Name: optionalKey(GenericString),
    Metrics: optionalKey(ComparisonMetrics),
  }).annotate({ identifier: "CostDriver" }),
);

export type CostDriver = {
  readonly Type?: GenericString;
  readonly Name?: GenericString;
  readonly Metrics?: ComparisonMetrics;
};

export const GetSavingsPlansUtilizationDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SavingsPlansUtilizationDetails: Schema_Array(
        SavingsPlansUtilizationDetail,
      ),
      Total: optionalKey(SavingsPlansUtilizationAggregates),
      TimePeriod: DateInterval,
      NextToken: optionalKey(NextPageToken),
    }),
  );

export type GetSavingsPlansUtilizationDetailsResponse = {
  readonly SavingsPlansUtilizationDetails: ReadonlyArray<SavingsPlansUtilizationDetail>;
  readonly Total?: SavingsPlansUtilizationAggregates;
  readonly TimePeriod: DateInterval;
  readonly NextToken?: NextPageToken;
};

export const SavingsPlansPurchaseRecommendation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountScope: optionalKey(AccountScope),
      SavingsPlansType: optionalKey(SupportedSavingsPlansType),
      TermInYears: optionalKey(TermInYears),
      PaymentOption: optionalKey(PaymentOption),
      LookbackPeriodInDays: optionalKey(LookbackPeriodInDays),
      SavingsPlansPurchaseRecommendationDetails: optionalKey(
        Schema_Array(SavingsPlansPurchaseRecommendationDetail),
      ),
      SavingsPlansPurchaseRecommendationSummary: optionalKey(
        SavingsPlansPurchaseRecommendationSummary,
      ),
    }).annotate({ identifier: "SavingsPlansPurchaseRecommendation" }),
  );

export type SavingsPlansPurchaseRecommendation = {
  readonly AccountScope?: AccountScope;
  readonly SavingsPlansType?: SupportedSavingsPlansType;
  readonly TermInYears?: TermInYears;
  readonly PaymentOption?: PaymentOption;
  readonly LookbackPeriodInDays?: LookbackPeriodInDays;
  readonly SavingsPlansPurchaseRecommendationDetails?: ReadonlyArray<SavingsPlansPurchaseRecommendationDetail>;
  readonly SavingsPlansPurchaseRecommendationSummary?: SavingsPlansPurchaseRecommendationSummary;
};

export const ReservationPurchaseRecommendationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: optionalKey(GenericString),
      InstanceDetails: optionalKey(InstanceDetails),
      RecommendedNumberOfInstancesToPurchase: optionalKey(GenericString),
      RecommendedNormalizedUnitsToPurchase: optionalKey(GenericString),
      MinimumNumberOfInstancesUsedPerHour: optionalKey(GenericString),
      MinimumNormalizedUnitsUsedPerHour: optionalKey(GenericString),
      MaximumNumberOfInstancesUsedPerHour: optionalKey(GenericString),
      MaximumNormalizedUnitsUsedPerHour: optionalKey(GenericString),
      AverageNumberOfInstancesUsedPerHour: optionalKey(GenericString),
      AverageNormalizedUnitsUsedPerHour: optionalKey(GenericString),
      AverageUtilization: optionalKey(GenericString),
      EstimatedBreakEvenInMonths: optionalKey(GenericString),
      CurrencyCode: optionalKey(GenericString),
      EstimatedMonthlySavingsAmount: optionalKey(GenericString),
      EstimatedMonthlySavingsPercentage: optionalKey(GenericString),
      EstimatedMonthlyOnDemandCost: optionalKey(GenericString),
      EstimatedReservationCostForLookbackPeriod: optionalKey(GenericString),
      UpfrontCost: optionalKey(GenericString),
      RecurringStandardMonthlyCost: optionalKey(GenericString),
      ReservedCapacityDetails: optionalKey(ReservedCapacityDetails),
      RecommendedNumberOfCapacityUnitsToPurchase: optionalKey(GenericString),
      MinimumNumberOfCapacityUnitsUsedPerHour: optionalKey(GenericString),
      MaximumNumberOfCapacityUnitsUsedPerHour: optionalKey(GenericString),
      AverageNumberOfCapacityUnitsUsedPerHour: optionalKey(GenericString),
    }).annotate({ identifier: "ReservationPurchaseRecommendationDetail" }),
  );

export type ReservationPurchaseRecommendationDetail = {
  readonly AccountId?: GenericString;
  readonly InstanceDetails?: InstanceDetails;
  readonly RecommendedNumberOfInstancesToPurchase?: GenericString;
  readonly RecommendedNormalizedUnitsToPurchase?: GenericString;
  readonly MinimumNumberOfInstancesUsedPerHour?: GenericString;
  readonly MinimumNormalizedUnitsUsedPerHour?: GenericString;
  readonly MaximumNumberOfInstancesUsedPerHour?: GenericString;
  readonly MaximumNormalizedUnitsUsedPerHour?: GenericString;
  readonly AverageNumberOfInstancesUsedPerHour?: GenericString;
  readonly AverageNormalizedUnitsUsedPerHour?: GenericString;
  readonly AverageUtilization?: GenericString;
  readonly EstimatedBreakEvenInMonths?: GenericString;
  readonly CurrencyCode?: GenericString;
  readonly EstimatedMonthlySavingsAmount?: GenericString;
  readonly EstimatedMonthlySavingsPercentage?: GenericString;
  readonly EstimatedMonthlyOnDemandCost?: GenericString;
  readonly EstimatedReservationCostForLookbackPeriod?: GenericString;
  readonly UpfrontCost?: GenericString;
  readonly RecurringStandardMonthlyCost?: GenericString;
  readonly ReservedCapacityDetails?: ReservedCapacityDetails;
  readonly RecommendedNumberOfCapacityUnitsToPurchase?: GenericString;
  readonly MinimumNumberOfCapacityUnitsUsedPerHour?: GenericString;
  readonly MaximumNumberOfCapacityUnitsUsedPerHour?: GenericString;
  readonly AverageNumberOfCapacityUnitsUsedPerHour?: GenericString;
};

export const ResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EC2ResourceUtilization: optionalKey(EC2ResourceUtilization),
  }).annotate({ identifier: "ResourceUtilization" }),
);

export type ResourceUtilization = {
  readonly EC2ResourceUtilization?: EC2ResourceUtilization;
};

export const GetSavingsPlanPurchaseRecommendationDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecommendationDetailId: optionalKey(RecommendationDetailId),
      RecommendationDetailData: optionalKey(RecommendationDetailData),
    }),
  );

export type GetSavingsPlanPurchaseRecommendationDetailsResponse = {
  readonly RecommendationDetailId?: RecommendationDetailId;
  readonly RecommendationDetailData?: RecommendationDetailData;
};

export const AnalysisDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SavingsPlansPurchaseAnalysisDetails: optionalKey(
      SavingsPlansPurchaseAnalysisDetails,
    ),
  }).annotate({ identifier: "AnalysisDetails" }),
);

export type AnalysisDetails = {
  readonly SavingsPlansPurchaseAnalysisDetails?: SavingsPlansPurchaseAnalysisDetails;
};

export const ResultByTime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimePeriod: optionalKey(DateInterval),
    Total: optionalKey(Metrics),
    Groups: optionalKey(Schema_Array(Group)),
    Estimated: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ResultByTime" }),
);

export type ResultByTime = {
  readonly TimePeriod?: DateInterval;
  readonly Total?: Metrics;
  readonly Groups?: ReadonlyArray<Group>;
  readonly Estimated?: typeof Schema_Boolean.Type;
};

export const GetCostForecastResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Total: optionalKey(MetricValue),
    ForecastResultsByTime: optionalKey(Schema_Array(ForecastResult)),
  }),
);

export type GetCostForecastResponse = {
  readonly Total?: MetricValue;
  readonly ForecastResultsByTime?: ReadonlyArray<ForecastResult>;
};

export const GetUsageForecastResponse = GetCostForecastResponse;

export type GetUsageForecastResponse = {
  readonly Total?: MetricValue;
  readonly ForecastResultsByTime?: ReadonlyArray<ForecastResult>;
};

export const GetSavingsPlansCoverageResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SavingsPlansCoverages: Schema_Array(SavingsPlansCoverage),
      NextToken: optionalKey(NextPageToken),
    }),
);

export type GetSavingsPlansCoverageResponse = {
  readonly SavingsPlansCoverages: ReadonlyArray<SavingsPlansCoverage>;
  readonly NextToken?: NextPageToken;
};

export const GetSavingsPlansUtilizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SavingsPlansUtilizationsByTime: optionalKey(
        Schema_Array(SavingsPlansUtilizationByTime),
      ),
      Total: SavingsPlansUtilizationAggregates,
    }),
  );

export type GetSavingsPlansUtilizationResponse = {
  readonly SavingsPlansUtilizationsByTime?: ReadonlyArray<SavingsPlansUtilizationByTime>;
  readonly Total: SavingsPlansUtilizationAggregates;
};

export const CommitmentPurchaseAnalysisConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SavingsPlansPurchaseAnalysisConfiguration: optionalKey(
        SavingsPlansPurchaseAnalysisConfiguration,
      ),
    }).annotate({ identifier: "CommitmentPurchaseAnalysisConfiguration" }),
  );

export type CommitmentPurchaseAnalysisConfiguration = {
  readonly SavingsPlansPurchaseAnalysisConfiguration?: SavingsPlansPurchaseAnalysisConfiguration;
};

export const GetReservationUtilizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UtilizationsByTime: Schema_Array(UtilizationByTime),
      Total: optionalKey(ReservationAggregates),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type GetReservationUtilizationResponse = {
  readonly UtilizationsByTime: ReadonlyArray<UtilizationByTime>;
  readonly Total?: ReservationAggregates;
  readonly NextPageToken?: NextPageToken;
};

export const CoverageByTime = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimePeriod: optionalKey(DateInterval),
    Groups: optionalKey(Schema_Array(ReservationCoverageGroup)),
    Total: optionalKey(Coverage),
  }).annotate({ identifier: "CoverageByTime" }),
);

export type CoverageByTime = {
  readonly TimePeriod?: DateInterval;
  readonly Groups?: ReadonlyArray<ReservationCoverageGroup>;
  readonly Total?: Coverage;
};

export const ListCostCategoryDefinitionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostCategoryReferences: optionalKey(Schema_Array(CostCategoryReference)),
      NextToken: optionalKey(NextPageToken),
    }),
  );

export type ListCostCategoryDefinitionsResponse = {
  readonly CostCategoryReferences?: ReadonlyArray<CostCategoryReference>;
  readonly NextToken?: NextPageToken;
};

export const GetAnomaliesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Anomalies: Schema_Array(Anomaly),
    NextPageToken: optionalKey(NextPageToken),
  }),
);

export type GetAnomaliesResponse = {
  readonly Anomalies: ReadonlyArray<Anomaly>;
  readonly NextPageToken?: NextPageToken;
};

export const GetCostAndUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimePeriod: DateInterval,
    Granularity: Granularity,
    Filter: optionalKey(Expression),
    Metrics: Schema_Array(MetricName),
    GroupBy: optionalKey(Schema_Array(GroupDefinition)),
    BillingViewArn: optionalKey(BillingViewArn),
    NextPageToken: optionalKey(NextPageToken),
  }),
);

export type GetCostAndUsageRequest = {
  readonly TimePeriod: DateInterval;
  readonly Granularity: Granularity;
  readonly Filter?: Expression;
  readonly Metrics: ReadonlyArray<MetricName>;
  readonly GroupBy?: ReadonlyArray<GroupDefinition>;
  readonly BillingViewArn?: BillingViewArn;
  readonly NextPageToken?: NextPageToken;
};

export const GetCostAndUsageComparisonsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BillingViewArn: optionalKey(BillingViewArn),
      BaselineTimePeriod: DateInterval,
      ComparisonTimePeriod: DateInterval,
      MetricForComparison: MetricName,
      Filter: optionalKey(Expression),
      GroupBy: optionalKey(Schema_Array(GroupDefinition)),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type GetCostAndUsageComparisonsRequest = {
  readonly BillingViewArn?: BillingViewArn;
  readonly BaselineTimePeriod: DateInterval;
  readonly ComparisonTimePeriod: DateInterval;
  readonly MetricForComparison: MetricName;
  readonly Filter?: Expression;
  readonly GroupBy?: ReadonlyArray<GroupDefinition>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const GetCostAndUsageWithResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TimePeriod: DateInterval,
      Granularity: Granularity,
      Filter: Expression,
      Metrics: optionalKey(Schema_Array(MetricName)),
      GroupBy: optionalKey(Schema_Array(GroupDefinition)),
      BillingViewArn: optionalKey(BillingViewArn),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type GetCostAndUsageWithResourcesRequest = {
  readonly TimePeriod: DateInterval;
  readonly Granularity: Granularity;
  readonly Filter: Expression;
  readonly Metrics?: ReadonlyArray<MetricName>;
  readonly GroupBy?: ReadonlyArray<GroupDefinition>;
  readonly BillingViewArn?: BillingViewArn;
  readonly NextPageToken?: NextPageToken;
};

export const GetCostCategoriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SearchString: optionalKey(SearchString),
    TimePeriod: DateInterval,
    CostCategoryName: optionalKey(CostCategoryName),
    Filter: optionalKey(Expression),
    SortBy: optionalKey(Schema_Array(SortDefinition)),
    BillingViewArn: optionalKey(BillingViewArn),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextPageToken: optionalKey(NextPageToken),
  }),
);

export type GetCostCategoriesRequest = {
  readonly SearchString?: SearchString;
  readonly TimePeriod: DateInterval;
  readonly CostCategoryName?: CostCategoryName;
  readonly Filter?: Expression;
  readonly SortBy?: ReadonlyArray<SortDefinition>;
  readonly BillingViewArn?: BillingViewArn;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const GetCostComparisonDriversRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BillingViewArn: optionalKey(BillingViewArn),
      BaselineTimePeriod: DateInterval,
      ComparisonTimePeriod: DateInterval,
      MetricForComparison: MetricName,
      Filter: optionalKey(Expression),
      GroupBy: optionalKey(Schema_Array(GroupDefinition)),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      NextPageToken: optionalKey(NextPageToken),
    }),
);

export type GetCostComparisonDriversRequest = {
  readonly BillingViewArn?: BillingViewArn;
  readonly BaselineTimePeriod: DateInterval;
  readonly ComparisonTimePeriod: DateInterval;
  readonly MetricForComparison: MetricName;
  readonly Filter?: Expression;
  readonly GroupBy?: ReadonlyArray<GroupDefinition>;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const GetCostForecastRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimePeriod: DateInterval,
    Metric: Metric,
    Granularity: Granularity,
    Filter: optionalKey(Expression),
    BillingViewArn: optionalKey(BillingViewArn),
    PredictionIntervalLevel: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(51).annotate({
          expected: "a value greater than or equal to 51",
        }),
        isLessThanOrEqualTo(99).annotate({
          expected: "a value less than or equal to 99",
        }),
      ),
    ),
  }),
);

export type GetCostForecastRequest = {
  readonly TimePeriod: DateInterval;
  readonly Metric: Metric;
  readonly Granularity: Granularity;
  readonly Filter?: Expression;
  readonly BillingViewArn?: BillingViewArn;
  readonly PredictionIntervalLevel?: typeof Schema_Number.Type;
};

export const GetDimensionValuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SearchString: optionalKey(SearchString),
    TimePeriod: DateInterval,
    Dimension: Dimension,
    DimensionKey: optionalKey(DimensionKey),
    Context: optionalKey(Context),
    Filter: optionalKey(Expression),
    SortBy: optionalKey(Schema_Array(SortDefinition)),
    BillingViewArn: optionalKey(BillingViewArn),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextPageToken: optionalKey(NextPageToken),
  }),
);

export type GetDimensionValuesRequest = {
  readonly SearchString?: SearchString;
  readonly TimePeriod: DateInterval;
  readonly Dimension: Dimension;
  readonly DimensionKey?: DimensionKey;
  readonly Context?: Context;
  readonly Filter?: Expression;
  readonly SortBy?: ReadonlyArray<SortDefinition>;
  readonly BillingViewArn?: BillingViewArn;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const GetReservationCoverageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TimePeriod: DateInterval,
      GroupBy: optionalKey(Schema_Array(GroupDefinition)),
      Granularity: optionalKey(Granularity),
      Filter: optionalKey(Expression),
      Metrics: optionalKey(Schema_Array(MetricName)),
      NextPageToken: optionalKey(NextPageToken),
      SortBy: optionalKey(SortDefinition),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
);

export type GetReservationCoverageRequest = {
  readonly TimePeriod: DateInterval;
  readonly GroupBy?: ReadonlyArray<GroupDefinition>;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression;
  readonly Metrics?: ReadonlyArray<MetricName>;
  readonly NextPageToken?: NextPageToken;
  readonly SortBy?: SortDefinition;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetReservationUtilizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TimePeriod: DateInterval,
      GroupBy: optionalKey(Schema_Array(GroupDefinition)),
      Granularity: optionalKey(Granularity),
      Filter: optionalKey(Expression),
      SortBy: optionalKey(SortDefinition),
      NextPageToken: optionalKey(NextPageToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
  );

export type GetReservationUtilizationRequest = {
  readonly TimePeriod: DateInterval;
  readonly GroupBy?: ReadonlyArray<GroupDefinition>;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression;
  readonly SortBy?: SortDefinition;
  readonly NextPageToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetRightsizingRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filter: optionalKey(Expression),
      Configuration: optionalKey(RightsizingRecommendationConfiguration),
      Service: GenericString,
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(6000).annotate({
            expected: "a value less than or equal to 6000",
          }),
        ),
      ),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type GetRightsizingRecommendationRequest = {
  readonly Filter?: Expression;
  readonly Configuration?: RightsizingRecommendationConfiguration;
  readonly Service: GenericString;
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const GetSavingsPlansCoverageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TimePeriod: DateInterval,
      GroupBy: optionalKey(Schema_Array(GroupDefinition)),
      Granularity: optionalKey(Granularity),
      Filter: optionalKey(Expression),
      Metrics: optionalKey(Schema_Array(MetricName)),
      NextToken: optionalKey(NextPageToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      SortBy: optionalKey(SortDefinition),
    }),
);

export type GetSavingsPlansCoverageRequest = {
  readonly TimePeriod: DateInterval;
  readonly GroupBy?: ReadonlyArray<GroupDefinition>;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression;
  readonly Metrics?: ReadonlyArray<MetricName>;
  readonly NextToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly SortBy?: SortDefinition;
};

export const GetSavingsPlansPurchaseRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SavingsPlansType: SupportedSavingsPlansType,
      TermInYears: TermInYears,
      PaymentOption: PaymentOption,
      AccountScope: optionalKey(AccountScope),
      NextPageToken: optionalKey(NextPageToken),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(6000).annotate({
            expected: "a value less than or equal to 6000",
          }),
        ),
      ),
      LookbackPeriodInDays: LookbackPeriodInDays,
      Filter: optionalKey(Expression),
    }),
  );

export type GetSavingsPlansPurchaseRecommendationRequest = {
  readonly SavingsPlansType: SupportedSavingsPlansType;
  readonly TermInYears: TermInYears;
  readonly PaymentOption: PaymentOption;
  readonly AccountScope?: AccountScope;
  readonly NextPageToken?: NextPageToken;
  readonly PageSize?: typeof Schema_Number.Type;
  readonly LookbackPeriodInDays: LookbackPeriodInDays;
  readonly Filter?: Expression;
};

export const GetSavingsPlansUtilizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TimePeriod: DateInterval,
      Granularity: optionalKey(Granularity),
      Filter: optionalKey(Expression),
      SortBy: optionalKey(SortDefinition),
    }),
  );

export type GetSavingsPlansUtilizationRequest = {
  readonly TimePeriod: DateInterval;
  readonly Granularity?: Granularity;
  readonly Filter?: Expression;
  readonly SortBy?: SortDefinition;
};

export const GetSavingsPlansUtilizationDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TimePeriod: DateInterval,
      Filter: optionalKey(Expression),
      DataType: optionalKey(Schema_Array(SavingsPlansDataType)),
      NextToken: optionalKey(NextPageToken),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      SortBy: optionalKey(SortDefinition),
    }),
  );

export type GetSavingsPlansUtilizationDetailsRequest = {
  readonly TimePeriod: DateInterval;
  readonly Filter?: Expression;
  readonly DataType?: ReadonlyArray<SavingsPlansDataType>;
  readonly NextToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly SortBy?: SortDefinition;
};

export const GetTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SearchString: optionalKey(SearchString),
    TimePeriod: DateInterval,
    TagKey: optionalKey(TagKey),
    Filter: optionalKey(Expression),
    SortBy: optionalKey(Schema_Array(SortDefinition)),
    BillingViewArn: optionalKey(BillingViewArn),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextPageToken: optionalKey(NextPageToken),
  }),
);

export type GetTagsRequest = {
  readonly SearchString?: SearchString;
  readonly TimePeriod: DateInterval;
  readonly TagKey?: TagKey;
  readonly Filter?: Expression;
  readonly SortBy?: ReadonlyArray<SortDefinition>;
  readonly BillingViewArn?: BillingViewArn;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const GetUsageForecastRequest = GetCostForecastRequest;

export type GetUsageForecastRequest = {
  readonly TimePeriod: DateInterval;
  readonly Metric: Metric;
  readonly Granularity: Granularity;
  readonly Filter?: Expression;
  readonly BillingViewArn?: BillingViewArn;
  readonly PredictionIntervalLevel?: typeof Schema_Number.Type;
};

export const UpdateAnomalySubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SubscriptionArn: GenericString,
      Threshold: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Frequency: optionalKey(AnomalySubscriptionFrequency),
      MonitorArnList: optionalKey(Schema_Array(Arn)),
      Subscribers: optionalKey(Schema_Array(Subscriber)),
      SubscriptionName: optionalKey(GenericString),
      ThresholdExpression: optionalKey(Expression),
    }),
  );

export type UpdateAnomalySubscriptionRequest = {
  readonly SubscriptionArn: GenericString;
  readonly Threshold?: typeof Schema_Number.Type;
  readonly Frequency?: AnomalySubscriptionFrequency;
  readonly MonitorArnList?: ReadonlyArray<Arn>;
  readonly Subscribers?: ReadonlyArray<Subscriber>;
  readonly SubscriptionName?: GenericString;
  readonly ThresholdExpression?: Expression;
};

export const AnomalyMonitor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MonitorArn: optionalKey(GenericString),
    MonitorName: GenericString,
    CreationDate: optionalKey(YearMonthDay),
    LastUpdatedDate: optionalKey(YearMonthDay),
    LastEvaluatedDate: optionalKey(YearMonthDay),
    MonitorType: MonitorType,
    MonitorDimension: optionalKey(MonitorDimension),
    MonitorSpecification: optionalKey(Expression),
    DimensionalValueCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "AnomalyMonitor" }),
);

export type AnomalyMonitor = {
  readonly MonitorArn?: GenericString;
  readonly MonitorName: GenericString;
  readonly CreationDate?: YearMonthDay;
  readonly LastUpdatedDate?: YearMonthDay;
  readonly LastEvaluatedDate?: YearMonthDay;
  readonly MonitorType: MonitorType;
  readonly MonitorDimension?: MonitorDimension;
  readonly MonitorSpecification?: Expression;
  readonly DimensionalValueCount?: typeof Schema_Number.Type;
};

export const AnomalySubscription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubscriptionArn: optionalKey(GenericString),
    AccountId: optionalKey(GenericString),
    MonitorArnList: Schema_Array(Arn),
    Subscribers: Schema_Array(Subscriber),
    Threshold: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Frequency: AnomalySubscriptionFrequency,
    SubscriptionName: GenericString,
    ThresholdExpression: optionalKey(Expression),
  }).annotate({ identifier: "AnomalySubscription" }),
);

export type AnomalySubscription = {
  readonly SubscriptionArn?: GenericString;
  readonly AccountId?: GenericString;
  readonly MonitorArnList: ReadonlyArray<Arn>;
  readonly Subscribers: ReadonlyArray<Subscriber>;
  readonly Threshold?: typeof Schema_Number.Type;
  readonly Frequency: AnomalySubscriptionFrequency;
  readonly SubscriptionName: GenericString;
  readonly ThresholdExpression?: Expression;
};

export const CostCategoryRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(CostCategoryValue),
    Rule: optionalKey(Expression),
    InheritedValue: optionalKey(CostCategoryInheritedValueDimension),
    Type: optionalKey(CostCategoryRuleType),
  }).annotate({ identifier: "CostCategoryRule" }),
);

export type CostCategoryRule = {
  readonly Value?: CostCategoryValue;
  readonly Rule?: Expression;
  readonly InheritedValue?: CostCategoryInheritedValueDimension;
  readonly Type?: CostCategoryRuleType;
};

export const CostAndUsageComparison = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CostAndUsageSelector: optionalKey(Expression),
    Metrics: optionalKey(ComparisonMetrics),
  }).annotate({ identifier: "CostAndUsageComparison" }),
);

export type CostAndUsageComparison = {
  readonly CostAndUsageSelector?: Expression;
  readonly Metrics?: ComparisonMetrics;
};

export const GetReservationPurchaseRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: optionalKey(GenericString),
      Service: GenericString,
      Filter: optionalKey(Expression),
      AccountScope: optionalKey(AccountScope),
      LookbackPeriodInDays: optionalKey(LookbackPeriodInDays),
      TermInYears: optionalKey(TermInYears),
      PaymentOption: optionalKey(PaymentOption),
      ServiceSpecification: optionalKey(ServiceSpecification),
      PageSize: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(6000).annotate({
            expected: "a value less than or equal to 6000",
          }),
        ),
      ),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type GetReservationPurchaseRecommendationRequest = {
  readonly AccountId?: GenericString;
  readonly Service: GenericString;
  readonly Filter?: Expression;
  readonly AccountScope?: AccountScope;
  readonly LookbackPeriodInDays?: LookbackPeriodInDays;
  readonly TermInYears?: TermInYears;
  readonly PaymentOption?: PaymentOption;
  readonly ServiceSpecification?: ServiceSpecification;
  readonly PageSize?: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const CostComparisonDriver = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CostSelector: optionalKey(Expression),
    Metrics: optionalKey(ComparisonMetrics),
    CostDrivers: optionalKey(Schema_Array(CostDriver)),
  }).annotate({ identifier: "CostComparisonDriver" }),
);

export type CostComparisonDriver = {
  readonly CostSelector?: Expression;
  readonly Metrics?: ComparisonMetrics;
  readonly CostDrivers?: ReadonlyArray<CostDriver>;
};

export const GetSavingsPlansPurchaseRecommendationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Metadata: optionalKey(SavingsPlansPurchaseRecommendationMetadata),
      SavingsPlansPurchaseRecommendation: optionalKey(
        SavingsPlansPurchaseRecommendation,
      ),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type GetSavingsPlansPurchaseRecommendationResponse = {
  readonly Metadata?: SavingsPlansPurchaseRecommendationMetadata;
  readonly SavingsPlansPurchaseRecommendation?: SavingsPlansPurchaseRecommendation;
  readonly NextPageToken?: NextPageToken;
};

export const ReservationPurchaseRecommendation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountScope: optionalKey(AccountScope),
      LookbackPeriodInDays: optionalKey(LookbackPeriodInDays),
      TermInYears: optionalKey(TermInYears),
      PaymentOption: optionalKey(PaymentOption),
      ServiceSpecification: optionalKey(ServiceSpecification),
      RecommendationDetails: optionalKey(
        Schema_Array(ReservationPurchaseRecommendationDetail),
      ),
      RecommendationSummary: optionalKey(
        ReservationPurchaseRecommendationSummary,
      ),
    }).annotate({ identifier: "ReservationPurchaseRecommendation" }),
  );

export type ReservationPurchaseRecommendation = {
  readonly AccountScope?: AccountScope;
  readonly LookbackPeriodInDays?: LookbackPeriodInDays;
  readonly TermInYears?: TermInYears;
  readonly PaymentOption?: PaymentOption;
  readonly ServiceSpecification?: ServiceSpecification;
  readonly RecommendationDetails?: ReadonlyArray<ReservationPurchaseRecommendationDetail>;
  readonly RecommendationSummary?: ReservationPurchaseRecommendationSummary;
};

export const CurrentInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: optionalKey(GenericString),
    InstanceName: optionalKey(GenericString),
    Tags: optionalKey(Schema_Array(TagValues)),
    ResourceDetails: optionalKey(ResourceDetails),
    ResourceUtilization: optionalKey(ResourceUtilization),
    ReservationCoveredHoursInLookbackPeriod: optionalKey(GenericString),
    SavingsPlansCoveredHoursInLookbackPeriod: optionalKey(GenericString),
    OnDemandHoursInLookbackPeriod: optionalKey(GenericString),
    TotalRunningHoursInLookbackPeriod: optionalKey(GenericString),
    MonthlyCost: optionalKey(GenericString),
    CurrencyCode: optionalKey(GenericString),
  }).annotate({ identifier: "CurrentInstance" }),
);

export type CurrentInstance = {
  readonly ResourceId?: GenericString;
  readonly InstanceName?: GenericString;
  readonly Tags?: ReadonlyArray<TagValues>;
  readonly ResourceDetails?: ResourceDetails;
  readonly ResourceUtilization?: ResourceUtilization;
  readonly ReservationCoveredHoursInLookbackPeriod?: GenericString;
  readonly SavingsPlansCoveredHoursInLookbackPeriod?: GenericString;
  readonly OnDemandHoursInLookbackPeriod?: GenericString;
  readonly TotalRunningHoursInLookbackPeriod?: GenericString;
  readonly MonthlyCost?: GenericString;
  readonly CurrencyCode?: GenericString;
};

export const TargetInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EstimatedMonthlyCost: optionalKey(GenericString),
    EstimatedMonthlySavings: optionalKey(GenericString),
    CurrencyCode: optionalKey(GenericString),
    DefaultTargetInstance: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ResourceDetails: optionalKey(ResourceDetails),
    ExpectedResourceUtilization: optionalKey(ResourceUtilization),
    PlatformDifferences: optionalKey(Schema_Array(PlatformDifference)),
  }).annotate({ identifier: "TargetInstance" }),
);

export type TargetInstance = {
  readonly EstimatedMonthlyCost?: GenericString;
  readonly EstimatedMonthlySavings?: GenericString;
  readonly CurrencyCode?: GenericString;
  readonly DefaultTargetInstance?: typeof Schema_Boolean.Type;
  readonly ResourceDetails?: ResourceDetails;
  readonly ExpectedResourceUtilization?: ResourceUtilization;
  readonly PlatformDifferences?: ReadonlyArray<PlatformDifference>;
};

export const GetCostAndUsageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextPageToken: optionalKey(NextPageToken),
    GroupDefinitions: optionalKey(Schema_Array(GroupDefinition)),
    ResultsByTime: optionalKey(Schema_Array(ResultByTime)),
    DimensionValueAttributes: optionalKey(
      Schema_Array(DimensionValuesWithAttributes),
    ),
  }),
);

export type GetCostAndUsageResponse = {
  readonly NextPageToken?: NextPageToken;
  readonly GroupDefinitions?: ReadonlyArray<GroupDefinition>;
  readonly ResultsByTime?: ReadonlyArray<ResultByTime>;
  readonly DimensionValueAttributes?: ReadonlyArray<DimensionValuesWithAttributes>;
};

export const GetCostAndUsageWithResourcesResponse = GetCostAndUsageResponse;

export type GetCostAndUsageWithResourcesResponse = {
  readonly NextPageToken?: NextPageToken;
  readonly GroupDefinitions?: ReadonlyArray<GroupDefinition>;
  readonly ResultsByTime?: ReadonlyArray<ResultByTime>;
  readonly DimensionValueAttributes?: ReadonlyArray<DimensionValuesWithAttributes>;
};

export const GetCommitmentPurchaseAnalysisResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EstimatedCompletionTime: ZonedDateTime,
      AnalysisCompletionTime: optionalKey(ZonedDateTime),
      AnalysisStartedTime: ZonedDateTime,
      AnalysisId: AnalysisId,
      AnalysisStatus: AnalysisStatus,
      ErrorCode: optionalKey(ErrorCode),
      AnalysisDetails: optionalKey(AnalysisDetails),
      CommitmentPurchaseAnalysisConfiguration:
        CommitmentPurchaseAnalysisConfiguration,
    }),
  );

export type GetCommitmentPurchaseAnalysisResponse = {
  readonly EstimatedCompletionTime: ZonedDateTime;
  readonly AnalysisCompletionTime?: ZonedDateTime;
  readonly AnalysisStartedTime: ZonedDateTime;
  readonly AnalysisId: AnalysisId;
  readonly AnalysisStatus: AnalysisStatus;
  readonly ErrorCode?: ErrorCode;
  readonly AnalysisDetails?: AnalysisDetails;
  readonly CommitmentPurchaseAnalysisConfiguration: CommitmentPurchaseAnalysisConfiguration;
};

export const StartCommitmentPurchaseAnalysisRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CommitmentPurchaseAnalysisConfiguration:
        CommitmentPurchaseAnalysisConfiguration,
    }),
  );

export type StartCommitmentPurchaseAnalysisRequest = {
  readonly CommitmentPurchaseAnalysisConfiguration: CommitmentPurchaseAnalysisConfiguration;
};

export const AnalysisSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EstimatedCompletionTime: optionalKey(ZonedDateTime),
    AnalysisCompletionTime: optionalKey(ZonedDateTime),
    AnalysisStartedTime: optionalKey(ZonedDateTime),
    AnalysisStatus: optionalKey(AnalysisStatus),
    ErrorCode: optionalKey(ErrorCode),
    AnalysisId: optionalKey(AnalysisId),
    CommitmentPurchaseAnalysisConfiguration: optionalKey(
      CommitmentPurchaseAnalysisConfiguration,
    ),
  }).annotate({ identifier: "AnalysisSummary" }),
);

export type AnalysisSummary = {
  readonly EstimatedCompletionTime?: ZonedDateTime;
  readonly AnalysisCompletionTime?: ZonedDateTime;
  readonly AnalysisStartedTime?: ZonedDateTime;
  readonly AnalysisStatus?: AnalysisStatus;
  readonly ErrorCode?: ErrorCode;
  readonly AnalysisId?: AnalysisId;
  readonly CommitmentPurchaseAnalysisConfiguration?: CommitmentPurchaseAnalysisConfiguration;
};

export const GetReservationCoverageResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CoveragesByTime: Schema_Array(CoverageByTime),
      Total: optionalKey(Coverage),
      NextPageToken: optionalKey(NextPageToken),
    }),
);

export type GetReservationCoverageResponse = {
  readonly CoveragesByTime: ReadonlyArray<CoverageByTime>;
  readonly Total?: Coverage;
  readonly NextPageToken?: NextPageToken;
};

export const CreateAnomalyMonitorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AnomalyMonitor: AnomalyMonitor,
      ResourceTags: optionalKey(
        Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type CreateAnomalyMonitorRequest = {
  readonly AnomalyMonitor: AnomalyMonitor;
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
};

export const GetAnomalyMonitorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AnomalyMonitors: Schema_Array(AnomalyMonitor),
    NextPageToken: optionalKey(NextPageToken),
  }),
);

export type GetAnomalyMonitorsResponse = {
  readonly AnomalyMonitors: ReadonlyArray<AnomalyMonitor>;
  readonly NextPageToken?: NextPageToken;
};

export const CreateAnomalySubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AnomalySubscription: AnomalySubscription,
      ResourceTags: optionalKey(
        Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
  );

export type CreateAnomalySubscriptionRequest = {
  readonly AnomalySubscription: AnomalySubscription;
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
};

export const GetAnomalySubscriptionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AnomalySubscriptions: Schema_Array(AnomalySubscription),
      NextPageToken: optionalKey(NextPageToken),
    }),
);

export type GetAnomalySubscriptionsResponse = {
  readonly AnomalySubscriptions: ReadonlyArray<AnomalySubscription>;
  readonly NextPageToken?: NextPageToken;
};

export const CreateCostCategoryDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: CostCategoryName,
      EffectiveStart: optionalKey(ZonedDateTime),
      RuleVersion: CostCategoryRuleVersion,
      Rules: Schema_Array(CostCategoryRule).check(
        isMinLength(1),
        isMaxLength(500),
      ),
      DefaultValue: optionalKey(CostCategoryValue),
      SplitChargeRules: optionalKey(
        Schema_Array(CostCategorySplitChargeRule).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
      ResourceTags: optionalKey(
        Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
  );

export type CreateCostCategoryDefinitionRequest = {
  readonly Name: CostCategoryName;
  readonly EffectiveStart?: ZonedDateTime;
  readonly RuleVersion: CostCategoryRuleVersion;
  readonly Rules: ReadonlyArray<CostCategoryRule>;
  readonly DefaultValue?: CostCategoryValue;
  readonly SplitChargeRules?: ReadonlyArray<CostCategorySplitChargeRule>;
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
};

export const UpdateCostCategoryDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostCategoryArn: Arn,
      EffectiveStart: optionalKey(ZonedDateTime),
      RuleVersion: CostCategoryRuleVersion,
      Rules: Schema_Array(CostCategoryRule).check(
        isMinLength(1),
        isMaxLength(500),
      ),
      DefaultValue: optionalKey(CostCategoryValue),
      SplitChargeRules: optionalKey(
        Schema_Array(CostCategorySplitChargeRule).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    }),
  );

export type UpdateCostCategoryDefinitionRequest = {
  readonly CostCategoryArn: Arn;
  readonly EffectiveStart?: ZonedDateTime;
  readonly RuleVersion: CostCategoryRuleVersion;
  readonly Rules: ReadonlyArray<CostCategoryRule>;
  readonly DefaultValue?: CostCategoryValue;
  readonly SplitChargeRules?: ReadonlyArray<CostCategorySplitChargeRule>;
};

export const CostCategory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CostCategoryArn: Arn,
    EffectiveStart: ZonedDateTime,
    EffectiveEnd: optionalKey(ZonedDateTime),
    Name: CostCategoryName,
    RuleVersion: CostCategoryRuleVersion,
    Rules: Schema_Array(CostCategoryRule).check(
      isMinLength(1),
      isMaxLength(500),
    ),
    SplitChargeRules: optionalKey(
      Schema_Array(CostCategorySplitChargeRule).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    ),
    ProcessingStatus: optionalKey(Schema_Array(CostCategoryProcessingStatus)),
    DefaultValue: optionalKey(CostCategoryValue),
  }).annotate({ identifier: "CostCategory" }),
);

export type CostCategory = {
  readonly CostCategoryArn: Arn;
  readonly EffectiveStart: ZonedDateTime;
  readonly EffectiveEnd?: ZonedDateTime;
  readonly Name: CostCategoryName;
  readonly RuleVersion: CostCategoryRuleVersion;
  readonly Rules: ReadonlyArray<CostCategoryRule>;
  readonly SplitChargeRules?: ReadonlyArray<CostCategorySplitChargeRule>;
  readonly ProcessingStatus?: ReadonlyArray<CostCategoryProcessingStatus>;
  readonly DefaultValue?: CostCategoryValue;
};

export const GetCostAndUsageComparisonsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostAndUsageComparisons: optionalKey(
        Schema_Array(CostAndUsageComparison),
      ),
      TotalCostAndUsage: optionalKey(ComparisonMetrics),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type GetCostAndUsageComparisonsResponse = {
  readonly CostAndUsageComparisons?: ReadonlyArray<CostAndUsageComparison>;
  readonly TotalCostAndUsage?: ComparisonMetrics;
  readonly NextPageToken?: NextPageToken;
};

export const GetCostComparisonDriversResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostComparisonDrivers: optionalKey(Schema_Array(CostComparisonDriver)),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type GetCostComparisonDriversResponse = {
  readonly CostComparisonDrivers?: ReadonlyArray<CostComparisonDriver>;
  readonly NextPageToken?: NextPageToken;
};

export const GetReservationPurchaseRecommendationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Metadata: optionalKey(ReservationPurchaseRecommendationMetadata),
      Recommendations: optionalKey(
        Schema_Array(ReservationPurchaseRecommendation),
      ),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type GetReservationPurchaseRecommendationResponse = {
  readonly Metadata?: ReservationPurchaseRecommendationMetadata;
  readonly Recommendations?: ReadonlyArray<ReservationPurchaseRecommendation>;
  readonly NextPageToken?: NextPageToken;
};

export const ModifyRecommendationDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TargetInstances: optionalKey(Schema_Array(TargetInstance)),
  }).annotate({ identifier: "ModifyRecommendationDetail" }),
);

export type ModifyRecommendationDetail = {
  readonly TargetInstances?: ReadonlyArray<TargetInstance>;
};

export const ListCommitmentPurchaseAnalysesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AnalysisSummaryList: optionalKey(Schema_Array(AnalysisSummary)),
      NextPageToken: optionalKey(NextPageToken),
    }),
  );

export type ListCommitmentPurchaseAnalysesResponse = {
  readonly AnalysisSummaryList?: ReadonlyArray<AnalysisSummary>;
  readonly NextPageToken?: NextPageToken;
};

export const DescribeCostCategoryDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CostCategory: optionalKey(CostCategory),
    }),
  );

export type DescribeCostCategoryDefinitionResponse = {
  readonly CostCategory?: CostCategory;
};

export const RightsizingRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(GenericString),
    CurrentInstance: optionalKey(CurrentInstance),
    RightsizingType: optionalKey(RightsizingType),
    ModifyRecommendationDetail: optionalKey(ModifyRecommendationDetail),
    TerminateRecommendationDetail: optionalKey(TerminateRecommendationDetail),
    FindingReasonCodes: optionalKey(Schema_Array(FindingReasonCode)),
  }).annotate({ identifier: "RightsizingRecommendation" }),
);

export type RightsizingRecommendation = {
  readonly AccountId?: GenericString;
  readonly CurrentInstance?: CurrentInstance;
  readonly RightsizingType?: RightsizingType;
  readonly ModifyRecommendationDetail?: ModifyRecommendationDetail;
  readonly TerminateRecommendationDetail?: TerminateRecommendationDetail;
  readonly FindingReasonCodes?: ReadonlyArray<FindingReasonCode>;
};

export const GetRightsizingRecommendationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Metadata: optionalKey(RightsizingRecommendationMetadata),
      Summary: optionalKey(RightsizingRecommendationSummary),
      RightsizingRecommendations: optionalKey(
        Schema_Array(RightsizingRecommendation),
      ),
      NextPageToken: optionalKey(NextPageToken),
      Configuration: optionalKey(RightsizingRecommendationConfiguration),
    }),
  );

export type GetRightsizingRecommendationResponse = {
  readonly Metadata?: RightsizingRecommendationMetadata;
  readonly Summary?: RightsizingRecommendationSummary;
  readonly RightsizingRecommendations?: ReadonlyArray<RightsizingRecommendation>;
  readonly NextPageToken?: NextPageToken;
  readonly Configuration?: RightsizingRecommendationConfiguration;
};
