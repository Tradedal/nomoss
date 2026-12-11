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
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?! )[\\p{L}\\p{N}\\p{Z}\\-_]*(?<! )$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d(([+-]\\d\\d:\\d\\d)|Z)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\S\\s]{8}-[\\S\\s]{4}-[\\S\\s]{4}-[\\S\\s]{4}-[\\S\\s]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:(billing)::[0-9]{12}:billingview\\/[-a-zA-Z0-9/:_+=.-@]{1,43}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[-a-zA-Z0-9/_]+:[-a-zA-Z0-9/_]+$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\d{4}-\\d{2}-\\d{2})(T\\d{2}:\\d{2}:\\d{2}Z)?$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^[a-zA-Z0-9.!#$%&'*+=?^_\u2018{|}~-]+@[a-zA-Z0-9_-]+(\\.[a-zA-Z0-9_-]+)+$)|(^arn:(aws[a-zA-Z-]*):sns:[a-zA-Z0-9-]+:[0-9]{12}:[a-zA-Z0-9_-]+(\\.fifo)?$)$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([a-zA-Z][a-zA-Z0-9]*)?$", "u")),
);

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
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
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type StartSavingsPlansPurchaseRecommendationGenerationRequest = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const GenericString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "GenericString" }),
  ),
);

export type GenericString = typeof Schema_String.Type;

export const CostCategoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_2.annotate({ identifier: "CostCategoryName" }),
  ),
);

export type CostCategoryName = typeof Schema_String.Type;

export const ZonedDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(25),
    schemaPattern_3.annotate({ identifier: "ZonedDateTime" }),
  ),
);

export type ZonedDateTime = typeof Schema_String.Type;

export const CostCategoryRuleVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CostCategoryExpression.v1").annotate({
    identifier: "CostCategoryRuleVersion",
  }),
);

export type CostCategoryRuleVersion = "CostCategoryExpression.v1";

export const CostCategoryValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_2.annotate({ identifier: "CostCategoryValue" }),
  ),
);

export type CostCategoryValue = typeof Schema_String.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Schema_String.Type;

export const AnomalyFeedbackType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("YES"),
    Schema_Literal("NO"),
    Schema_Literal("PLANNED_ACTIVITY"),
  ]).annotate({ identifier: "AnomalyFeedbackType" }),
);

export type AnomalyFeedbackType = "YES" | "NO" | "PLANNED_ACTIVITY";

export const NextPageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192),
    schemaPattern.annotate({ identifier: "NextPageToken" }),
  ),
);

export type NextPageToken = typeof Schema_String.Type;

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Schema_String.Type;

export const Granularity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DAILY"),
    Schema_Literal("MONTHLY"),
    Schema_Literal("HOURLY"),
  ]).annotate({ identifier: "Granularity" }),
);

export type Granularity = "DAILY" | "MONTHLY" | "HOURLY";

export const ApproximationDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVICE"),
    Schema_Literal("RESOURCE"),
  ]).annotate({ identifier: "ApproximationDimension" }),
);

export type ApproximationDimension = "SERVICE" | "RESOURCE";

export const ApproximateUsageRecordsPerService =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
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
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "AnalysisId" }),
  ),
);

export type AnalysisId = typeof Schema_String.Type;

export const AnalysisStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("PROCESSING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "AnalysisStatus" }),
);

export type AnalysisStatus = "SUCCEEDED" | "PROCESSING" | "FAILED";

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NO_USAGE_FOUND"),
    Schema_Literal("INTERNAL_FAILURE"),
    Schema_Literal("INVALID_SAVINGS_PLANS_TO_ADD"),
    Schema_Literal("INVALID_SAVINGS_PLANS_TO_EXCLUDE"),
    Schema_Literal("INVALID_ACCOUNT_ID"),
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "MetricName" }),
  ),
);

export type MetricName = typeof Schema_String.Type;

export const BillingViewArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "BillingViewArn" }),
  ),
);

export type BillingViewArn = typeof Schema_String.Type;

export const SearchString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "SearchString" }),
  ),
);

export type SearchString = typeof Schema_String.Type;

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BLENDED_COST"),
    Schema_Literal("UNBLENDED_COST"),
    Schema_Literal("AMORTIZED_COST"),
    Schema_Literal("NET_UNBLENDED_COST"),
    Schema_Literal("NET_AMORTIZED_COST"),
    Schema_Literal("USAGE_QUANTITY"),
    Schema_Literal("NORMALIZED_USAGE_AMOUNT"),
  ]).annotate({ identifier: "Metric" }),
);

export type Metric =
  | "BLENDED_COST"
  | "UNBLENDED_COST"
  | "AMORTIZED_COST"
  | "NET_UNBLENDED_COST"
  | "NET_AMORTIZED_COST"
  | "USAGE_QUANTITY"
  | "NORMALIZED_USAGE_AMOUNT";

export const MetricValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Amount: Schema_optionalKey(Schema_String),
    Unit: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MetricValue" }),
);

export type MetricValue = {
  readonly Amount?: typeof Schema_String.Type;
  readonly Unit?: typeof Schema_String.Type;
};

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AZ"),
    Schema_Literal("INSTANCE_TYPE"),
    Schema_Literal("LINKED_ACCOUNT"),
    Schema_Literal("PAYER_ACCOUNT"),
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
    Schema_Literal("AGREEMENT_END_DATE_TIME_AFTER"),
    Schema_Literal("AGREEMENT_END_DATE_TIME_BEFORE"),
    Schema_Literal("INVOICING_ENTITY"),
    Schema_Literal("ANOMALY_TOTAL_IMPACT_ABSOLUTE"),
    Schema_Literal("ANOMALY_TOTAL_IMPACT_PERCENTAGE"),
    Schema_Literal("PRODUCT_ATTRIBUTE"),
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
  | "PRODUCT_ATTRIBUTE";

export const DimensionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "DimensionKey" }),
  ),
);

export type DimensionKey = typeof Schema_String.Type;

export const Context = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COST_AND_USAGE"),
    Schema_Literal("RESERVATIONS"),
    Schema_Literal("SAVINGS_PLANS"),
  ]).annotate({ identifier: "Context" }),
);

export type Context = "COST_AND_USAGE" | "RESERVATIONS" | "SAVINGS_PLANS";

export const AccountScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("PAYER"), Schema_Literal("LINKED")]).annotate({
    identifier: "AccountScope",
  }),
);

export type AccountScope = "PAYER" | "LINKED";

export const LookbackPeriodInDays = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SEVEN_DAYS"),
    Schema_Literal("THIRTY_DAYS"),
    Schema_Literal("SIXTY_DAYS"),
  ]).annotate({ identifier: "LookbackPeriodInDays" }),
);

export type LookbackPeriodInDays = "SEVEN_DAYS" | "THIRTY_DAYS" | "SIXTY_DAYS";

export const TermInYears = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ONE_YEAR"),
    Schema_Literal("THREE_YEARS"),
  ]).annotate({ identifier: "TermInYears" }),
);

export type TermInYears = "ONE_YEAR" | "THREE_YEARS";

export const PaymentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NO_UPFRONT"),
    Schema_Literal("PARTIAL_UPFRONT"),
    Schema_Literal("ALL_UPFRONT"),
    Schema_Literal("LIGHT_UTILIZATION"),
    Schema_Literal("MEDIUM_UTILIZATION"),
    Schema_Literal("HEAVY_UTILIZATION"),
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
  Schema_Struct({
    UtilizationPercentage: Schema_optionalKey(Schema_String),
    UtilizationPercentageInUnits: Schema_optionalKey(Schema_String),
    PurchasedHours: Schema_optionalKey(Schema_String),
    PurchasedUnits: Schema_optionalKey(Schema_String),
    TotalActualHours: Schema_optionalKey(Schema_String),
    TotalActualUnits: Schema_optionalKey(Schema_String),
    UnusedHours: Schema_optionalKey(Schema_String),
    UnusedUnits: Schema_optionalKey(Schema_String),
    OnDemandCostOfRIHoursUsed: Schema_optionalKey(Schema_String),
    NetRISavings: Schema_optionalKey(Schema_String),
    TotalPotentialRISavings: Schema_optionalKey(Schema_String),
    AmortizedUpfrontFee: Schema_optionalKey(Schema_String),
    AmortizedRecurringFee: Schema_optionalKey(Schema_String),
    TotalAmortizedFee: Schema_optionalKey(Schema_String),
    RICostForUnusedHours: Schema_optionalKey(Schema_String),
    RealizedSavings: Schema_optionalKey(Schema_String),
    UnrealizedSavings: Schema_optionalKey(Schema_String),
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
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "RecommendationDetailId" }),
  ),
);

export type RecommendationDetailId = typeof Schema_String.Type;

export const SupportedSavingsPlansType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMPUTE_SP"),
    Schema_Literal("EC2_INSTANCE_SP"),
    Schema_Literal("SAGEMAKER_SP"),
    Schema_Literal("DATABASE_SP"),
  ]).annotate({ identifier: "SupportedSavingsPlansType" }),
);

export type SupportedSavingsPlansType =
  | "COMPUTE_SP"
  | "EC2_INSTANCE_SP"
  | "SAGEMAKER_SP"
  | "DATABASE_SP";

export const SavingsPlansDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ATTRIBUTES"),
    Schema_Literal("UTILIZATION"),
    Schema_Literal("AMORTIZED_COMMITMENT"),
    Schema_Literal("SAVINGS"),
  ]).annotate({ identifier: "SavingsPlansDataType" }),
);

export type SavingsPlansDataType =
  | "ATTRIBUTES"
  | "UTILIZATION"
  | "AMORTIZED_COMMITMENT"
  | "SAVINGS";

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const CostAllocationTagStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Active"), Schema_Literal("Inactive")]).annotate(
    { identifier: "CostAllocationTagStatus" },
  ),
);

export type CostAllocationTagStatus = "Active" | "Inactive";

export const CostAllocationTagType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWSGenerated"),
    Schema_Literal("UserDefined"),
  ]).annotate({ identifier: "CostAllocationTagType" }),
);

export type CostAllocationTagType = "AWSGenerated" | "UserDefined";

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "ResourceType" })),
);

export type ResourceType = typeof Schema_String.Type;

export const GenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("PROCESSING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "GenerationStatus" }),
);

export type GenerationStatus = "SUCCEEDED" | "PROCESSING" | "FAILED";

export const RecommendationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "RecommendationId" }),
  ),
);

export type RecommendationId = typeof Schema_String.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof Schema_String.Type;

export const AnomalySubscriptionFrequency = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("DAILY"),
      Schema_Literal("IMMEDIATE"),
      Schema_Literal("WEEKLY"),
    ]).annotate({ identifier: "AnomalySubscriptionFrequency" }),
);

export type AnomalySubscriptionFrequency = "DAILY" | "IMMEDIATE" | "WEEKLY";

export const YearMonthDay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(40),
    schemaPattern_9.annotate({ identifier: "YearMonthDay" }),
  ),
);

export type YearMonthDay = typeof Schema_String.Type;

export const MonitorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DIMENSIONAL"),
    Schema_Literal("CUSTOM"),
  ]).annotate({ identifier: "MonitorType" }),
);

export type MonitorType = "DIMENSIONAL" | "CUSTOM";

export const MonitorDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVICE"),
    Schema_Literal("LINKED_ACCOUNT"),
    Schema_Literal("TAG"),
    Schema_Literal("COST_CATEGORY"),
  ]).annotate({ identifier: "MonitorDimension" }),
);

export type MonitorDimension =
  | "SERVICE"
  | "LINKED_ACCOUNT"
  | "TAG"
  | "COST_CATEGORY";

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof Schema_String.Type;

export const CostCategoryRuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGULAR"),
    Schema_Literal("INHERITED_VALUE"),
  ]).annotate({ identifier: "CostCategoryRuleType" }),
);

export type CostCategoryRuleType = "REGULAR" | "INHERITED_VALUE";

export const CostCategorySplitChargeMethod = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("FIXED"),
      Schema_Literal("PROPORTIONAL"),
      Schema_Literal("EVEN"),
    ]).annotate({ identifier: "CostCategorySplitChargeMethod" }),
);

export type CostCategorySplitChargeMethod = "FIXED" | "PROPORTIONAL" | "EVEN";

export const NumericOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUAL"),
    Schema_Literal("GREATER_THAN_OR_EQUAL"),
    Schema_Literal("LESS_THAN_OR_EQUAL"),
    Schema_Literal("GREATER_THAN"),
    Schema_Literal("LESS_THAN"),
    Schema_Literal("BETWEEN"),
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
  Schema_Struct({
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
  Schema_Struct({
    MaxImpact: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    TotalImpact: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    TotalActualSpend: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalExpectedSpend: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    TotalImpactPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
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
  Schema_Union([
    Schema_Literal("DIMENSION"),
    Schema_Literal("TAG"),
    Schema_Literal("COST_CATEGORY"),
    Schema_Literal("PRODUCT_ATTRIBUTE"),
  ]).annotate({ identifier: "GroupDefinitionType" }),
);

export type GroupDefinitionType =
  | "DIMENSION"
  | "TAG"
  | "COST_CATEGORY"
  | "PRODUCT_ATTRIBUTE";

export const GroupDefinitionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "GroupDefinitionKey" }),
  ),
);

export type GroupDefinitionKey = typeof Schema_String.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern.annotate({ identifier: "SortDefinitionKey" }),
  ),
);

export type SortDefinitionKey = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASCENDING"),
    Schema_Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = "ASCENDING" | "DESCENDING";

export const CoverageHours = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OnDemandHours: Schema_optionalKey(Schema_String),
    ReservedHours: Schema_optionalKey(Schema_String),
    TotalRunningHours: Schema_optionalKey(Schema_String),
    CoverageHoursPercentage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CoverageHours" }),
);

export type CoverageHours = {
  readonly OnDemandHours?: typeof Schema_String.Type;
  readonly ReservedHours?: typeof Schema_String.Type;
  readonly TotalRunningHours?: typeof Schema_String.Type;
  readonly CoverageHoursPercentage?: typeof Schema_String.Type;
};

export const CoverageNormalizedUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OnDemandNormalizedUnits: Schema_optionalKey(Schema_String),
    ReservedNormalizedUnits: Schema_optionalKey(Schema_String),
    TotalRunningNormalizedUnits: Schema_optionalKey(Schema_String),
    CoverageNormalizedUnitsPercentage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CoverageNormalizedUnits" }),
);

export type CoverageNormalizedUnits = {
  readonly OnDemandNormalizedUnits?: typeof Schema_String.Type;
  readonly ReservedNormalizedUnits?: typeof Schema_String.Type;
  readonly TotalRunningNormalizedUnits?: typeof Schema_String.Type;
  readonly CoverageNormalizedUnitsPercentage?: typeof Schema_String.Type;
};

export const CoverageCost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OnDemandCost: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CoverageCost" }),
);

export type CoverageCost = {
  readonly OnDemandCost?: typeof Schema_String.Type;
};

export const RecommendationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SAME_INSTANCE_FAMILY"),
    Schema_Literal("CROSS_INSTANCE_FAMILY"),
  ]).annotate({ identifier: "RecommendationTarget" }),
);

export type RecommendationTarget =
  | "SAME_INSTANCE_FAMILY"
  | "CROSS_INSTANCE_FAMILY";

export const RightsizingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TERMINATE"),
    Schema_Literal("MODIFY"),
  ]).annotate({ identifier: "RightsizingType" }),
);

export type RightsizingType = "TERMINATE" | "MODIFY";

export const FindingReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CPU_OVER_PROVISIONED"),
    Schema_Literal("CPU_UNDER_PROVISIONED"),
    Schema_Literal("MEMORY_OVER_PROVISIONED"),
    Schema_Literal("MEMORY_UNDER_PROVISIONED"),
    Schema_Literal("EBS_THROUGHPUT_OVER_PROVISIONED"),
    Schema_Literal("EBS_THROUGHPUT_UNDER_PROVISIONED"),
    Schema_Literal("EBS_IOPS_OVER_PROVISIONED"),
    Schema_Literal("EBS_IOPS_UNDER_PROVISIONED"),
    Schema_Literal("NETWORK_BANDWIDTH_OVER_PROVISIONED"),
    Schema_Literal("NETWORK_BANDWIDTH_UNDER_PROVISIONED"),
    Schema_Literal("NETWORK_PPS_OVER_PROVISIONED"),
    Schema_Literal("NETWORK_PPS_UNDER_PROVISIONED"),
    Schema_Literal("DISK_IOPS_OVER_PROVISIONED"),
    Schema_Literal("DISK_IOPS_UNDER_PROVISIONED"),
    Schema_Literal("DISK_THROUGHPUT_OVER_PROVISIONED"),
    Schema_Literal("DISK_THROUGHPUT_UNDER_PROVISIONED"),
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
    Schema_Union([
      Schema_Literal("SUCCEEDED"),
      Schema_Literal("PROCESSING"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "CostAllocationTagBackfillStatus" }),
);

export type CostAllocationTagBackfillStatus =
  | "SUCCEEDED"
  | "PROCESSING"
  | "FAILED";

export const GenericArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "GenericArn" }),
  ),
);

export type GenericArn = typeof Schema_String.Type;

export const SubscriberAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(6),
    Schema_isMaxCodePoints(302),
    schemaPattern_10.annotate({ identifier: "SubscriberAddress" }),
  ),
);

export type SubscriberAddress = typeof Schema_String.Type;

export const SubscriberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("EMAIL"), Schema_Literal("SNS")]).annotate({
    identifier: "SubscriberType",
  }),
);

export type SubscriberType = "EMAIL" | "SNS";

export const SubscriberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONFIRMED"),
    Schema_Literal("DECLINED"),
  ]).annotate({ identifier: "SubscriberStatus" }),
);

export type SubscriberStatus = "CONFIRMED" | "DECLINED";

export const CostCategoryInheritedValueDimensionName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("LINKED_ACCOUNT_NAME"),
      Schema_Literal("TAG"),
    ]).annotate({ identifier: "CostCategoryInheritedValueDimensionName" }),
  );

export type CostCategoryInheritedValueDimensionName =
  | "LINKED_ACCOUNT_NAME"
  | "TAG";

export const CostCategorySplitChargeRuleParameterType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("ALLOCATION_PERCENTAGES").annotate({
      identifier: "CostCategorySplitChargeRuleParameterType",
    }),
  );

export type CostCategorySplitChargeRuleParameterType = "ALLOCATION_PERCENTAGES";

export const CostCategoryStatusComponent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("COST_EXPLORER").annotate({
      identifier: "CostCategoryStatusComponent",
    }),
);

export type CostCategoryStatusComponent = "COST_EXPLORER";

export const CostCategoryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROCESSING"),
    Schema_Literal("APPLIED"),
  ]).annotate({ identifier: "CostCategoryStatus" }),
);

export type CostCategoryStatus = "PROCESSING" | "APPLIED";

export const RootCauseImpact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_11.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof Schema_String.Type;

export const AnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MAX_SAVINGS"),
    Schema_Literal("CUSTOM_COMMITMENT"),
    Schema_Literal("TARGET_AVERAGE_COVERAGE"),
  ]).annotate({ identifier: "AnalysisType" }),
);

export type AnalysisType =
  | "MAX_SAVINGS"
  | "CUSTOM_COMMITMENT"
  | "TARGET_AVERAGE_COVERAGE";

export const SavingsPlansId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_5.annotate({ identifier: "SavingsPlansId" }),
  ),
);

export type SavingsPlansId = typeof Schema_String.Type;

export const MatchOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("ABSENT"),
    Schema_Literal("STARTS_WITH"),
    Schema_Literal("ENDS_WITH"),
    Schema_Literal("CONTAINS"),
    Schema_Literal("CASE_SENSITIVE"),
    Schema_Literal("CASE_INSENSITIVE"),
    Schema_Literal("GREATER_THAN_OR_EQUAL"),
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_12.annotate({ identifier: "ProductAttributeName" }),
  ),
);

export type ProductAttributeName = typeof Schema_String.Type;

export const OfferingClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STANDARD"),
    Schema_Literal("CONVERTIBLE"),
  ]).annotate({ identifier: "OfferingClass" }),
);

export type OfferingClass = "STANDARD" | "CONVERTIBLE";

export const PlatformDifference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HYPERVISOR"),
    Schema_Literal("NETWORK_INTERFACE"),
    Schema_Literal("STORAGE_INTERFACE"),
    Schema_Literal("INSTANCE_STORE_AVAILABILITY"),
    Schema_Literal("VIRTUALIZATION_TYPE"),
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
    Schema_Struct({
      MonitorArn: GenericString,
    }),
);

export type CreateAnomalyMonitorResponse = {
  readonly MonitorArn: GenericString;
};

export const CreateAnomalySubscriptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      AnomalyId: GenericString,
    }),
);

export type ProvideAnomalyFeedbackResponse = {
  readonly AnomalyId: GenericString;
};

export const UpdateAnomalyMonitorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitorArn: GenericString,
      MonitorName: Schema_optionalKey(GenericString),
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
    Schema_Struct({
      RecommendationId: Schema_optionalKey(GenericString),
      GenerationTimestamp: Schema_optionalKey(GenericString),
      AdditionalMetadata: Schema_optionalKey(GenericString),
    }).annotate({ identifier: "ReservationPurchaseRecommendationMetadata" }),
  );

export type ReservationPurchaseRecommendationMetadata = {
  readonly RecommendationId?: GenericString;
  readonly GenerationTimestamp?: GenericString;
  readonly AdditionalMetadata?: GenericString;
};

export const RightsizingRecommendationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TotalRecommendationCount: Schema_optionalKey(GenericString),
      EstimatedTotalMonthlySavingsAmount: Schema_optionalKey(GenericString),
      SavingsCurrencyCode: Schema_optionalKey(GenericString),
      SavingsPercentage: Schema_optionalKey(GenericString),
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
    Schema_Struct({
      RecommendationId: Schema_optionalKey(GenericString),
      GenerationTimestamp: Schema_optionalKey(GenericString),
      AdditionalMetadata: Schema_optionalKey(GenericString),
    }).annotate({ identifier: "SavingsPlansPurchaseRecommendationMetadata" }),
  );

export type SavingsPlansPurchaseRecommendationMetadata = {
  readonly RecommendationId?: GenericString;
  readonly GenerationTimestamp?: GenericString;
  readonly AdditionalMetadata?: GenericString;
};

export const ComparisonMetricValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaselineTimePeriodAmount: Schema_optionalKey(GenericString),
    ComparisonTimePeriodAmount: Schema_optionalKey(GenericString),
    Difference: Schema_optionalKey(GenericString),
    Unit: Schema_optionalKey(GenericString),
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
    Schema_Struct({
      TotalEstimatedMonthlySavingsAmount: Schema_optionalKey(GenericString),
      TotalEstimatedMonthlySavingsPercentage: Schema_optionalKey(GenericString),
      CurrencyCode: Schema_optionalKey(GenericString),
    }).annotate({ identifier: "ReservationPurchaseRecommendationSummary" }),
  );

export type ReservationPurchaseRecommendationSummary = {
  readonly TotalEstimatedMonthlySavingsAmount?: GenericString;
  readonly TotalEstimatedMonthlySavingsPercentage?: GenericString;
  readonly CurrencyCode?: GenericString;
};

export const TerminateRecommendationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EstimatedMonthlySavings: Schema_optionalKey(GenericString),
      CurrencyCode: Schema_optionalKey(GenericString),
    }).annotate({ identifier: "TerminateRecommendationDetail" }),
);

export type TerminateRecommendationDetail = {
  readonly EstimatedMonthlySavings?: GenericString;
  readonly CurrencyCode?: GenericString;
};

export const SavingsPlansCoverageData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SpendCoveredBySavingsPlans: Schema_optionalKey(GenericString),
    OnDemandCost: Schema_optionalKey(GenericString),
    TotalCost: Schema_optionalKey(GenericString),
    CoveragePercentage: Schema_optionalKey(GenericString),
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
    Schema_Struct({
      EstimatedROI: Schema_optionalKey(GenericString),
      CurrencyCode: Schema_optionalKey(GenericString),
      EstimatedTotalCost: Schema_optionalKey(GenericString),
      CurrentOnDemandSpend: Schema_optionalKey(GenericString),
      EstimatedSavingsAmount: Schema_optionalKey(GenericString),
      TotalRecommendationCount: Schema_optionalKey(GenericString),
      DailyCommitmentToPurchase: Schema_optionalKey(GenericString),
      HourlyCommitmentToPurchase: Schema_optionalKey(GenericString),
      EstimatedSavingsPercentage: Schema_optionalKey(GenericString),
      EstimatedMonthlySavingsAmount: Schema_optionalKey(GenericString),
      EstimatedOnDemandCostWithCurrentCommitment:
        Schema_optionalKey(GenericString),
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
  Schema_Struct({
    TotalCommitment: Schema_optionalKey(GenericString),
    UsedCommitment: Schema_optionalKey(GenericString),
    UnusedCommitment: Schema_optionalKey(GenericString),
    UtilizationPercentage: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "SavingsPlansUtilization" }),
);

export type SavingsPlansUtilization = {
  readonly TotalCommitment?: GenericString;
  readonly UsedCommitment?: GenericString;
  readonly UnusedCommitment?: GenericString;
  readonly UtilizationPercentage?: GenericString;
};

export const SavingsPlansSavings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetSavings: Schema_optionalKey(GenericString),
    OnDemandCostEquivalent: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "SavingsPlansSavings" }),
);

export type SavingsPlansSavings = {
  readonly NetSavings?: GenericString;
  readonly OnDemandCostEquivalent?: GenericString;
};

export const SavingsPlansAmortizedCommitment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AmortizedRecurringCommitment: Schema_optionalKey(GenericString),
      AmortizedUpfrontCommitment: Schema_optionalKey(GenericString),
      TotalAmortizedCommitment: Schema_optionalKey(GenericString),
    }).annotate({ identifier: "SavingsPlansAmortizedCommitment" }),
);

export type SavingsPlansAmortizedCommitment = {
  readonly AmortizedRecurringCommitment?: GenericString;
  readonly AmortizedUpfrontCommitment?: GenericString;
  readonly TotalAmortizedCommitment?: GenericString;
};

export const SavingsPlansDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Region: Schema_optionalKey(GenericString),
    InstanceFamily: Schema_optionalKey(GenericString),
    OfferingId: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "SavingsPlansDetails" }),
);

export type SavingsPlansDetails = {
  readonly Region?: GenericString;
  readonly InstanceFamily?: GenericString;
  readonly OfferingId?: GenericString;
};

export const EC2InstanceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Family: Schema_optionalKey(GenericString),
    InstanceType: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
    AvailabilityZone: Schema_optionalKey(GenericString),
    Platform: Schema_optionalKey(GenericString),
    Tenancy: Schema_optionalKey(GenericString),
    CurrentGeneration: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SizeFlexEligible: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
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
  Schema_Struct({
    Family: Schema_optionalKey(GenericString),
    InstanceType: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
    DatabaseEngine: Schema_optionalKey(GenericString),
    DatabaseEdition: Schema_optionalKey(GenericString),
    DeploymentOption: Schema_optionalKey(GenericString),
    LicenseModel: Schema_optionalKey(GenericString),
    CurrentGeneration: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SizeFlexEligible: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    DeploymentModel: Schema_optionalKey(GenericString),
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
  Schema_Struct({
    Family: Schema_optionalKey(GenericString),
    NodeType: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
    CurrentGeneration: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SizeFlexEligible: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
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
  Schema_Struct({
    Family: Schema_optionalKey(GenericString),
    NodeType: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
    ProductDescription: Schema_optionalKey(GenericString),
    CurrentGeneration: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SizeFlexEligible: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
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
  Schema_Struct({
    InstanceClass: Schema_optionalKey(GenericString),
    InstanceSize: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
    CurrentGeneration: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SizeFlexEligible: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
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
  Schema_Struct({
    Family: Schema_optionalKey(GenericString),
    NodeType: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
    CurrentGeneration: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    SizeFlexEligible: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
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
  Schema_Struct({
    CapacityUnits: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "DynamoDBCapacityDetails" }),
);

export type DynamoDBCapacityDetails = {
  readonly CapacityUnits?: GenericString;
  readonly Region?: GenericString;
};

export const EC2ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HourlyOnDemandRate: Schema_optionalKey(GenericString),
    InstanceType: Schema_optionalKey(GenericString),
    Platform: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
    Sku: Schema_optionalKey(GenericString),
    Memory: Schema_optionalKey(GenericString),
    NetworkPerformance: Schema_optionalKey(GenericString),
    Storage: Schema_optionalKey(GenericString),
    Vcpu: Schema_optionalKey(GenericString),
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
  Schema_Struct({
    EbsReadOpsPerSecond: Schema_optionalKey(GenericString),
    EbsWriteOpsPerSecond: Schema_optionalKey(GenericString),
    EbsReadBytesPerSecond: Schema_optionalKey(GenericString),
    EbsWriteBytesPerSecond: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "EBSResourceUtilization" }),
);

export type EBSResourceUtilization = {
  readonly EbsReadOpsPerSecond?: GenericString;
  readonly EbsWriteOpsPerSecond?: GenericString;
  readonly EbsReadBytesPerSecond?: GenericString;
  readonly EbsWriteBytesPerSecond?: GenericString;
};

export const DiskResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DiskReadOpsPerSecond: Schema_optionalKey(GenericString),
    DiskWriteOpsPerSecond: Schema_optionalKey(GenericString),
    DiskReadBytesPerSecond: Schema_optionalKey(GenericString),
    DiskWriteBytesPerSecond: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "DiskResourceUtilization" }),
);

export type DiskResourceUtilization = {
  readonly DiskReadOpsPerSecond?: GenericString;
  readonly DiskWriteOpsPerSecond?: GenericString;
  readonly DiskReadBytesPerSecond?: GenericString;
  readonly DiskWriteBytesPerSecond?: GenericString;
};

export const NetworkResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkInBytesPerSecond: Schema_optionalKey(GenericString),
    NetworkOutBytesPerSecond: Schema_optionalKey(GenericString),
    NetworkPacketsInPerSecond: Schema_optionalKey(GenericString),
    NetworkPacketsOutPerSecond: Schema_optionalKey(GenericString),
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
    Schema_Struct({
      BackfillFrom: ZonedDateTime,
    }),
  );

export type StartCostAllocationTagBackfillRequest = {
  readonly BackfillFrom: ZonedDateTime;
};

export const RecommendationDetailHourlyMetrics =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartTime: Schema_optionalKey(ZonedDateTime),
      EstimatedOnDemandCost: Schema_optionalKey(GenericString),
      CurrentCoverage: Schema_optionalKey(GenericString),
      EstimatedCoverage: Schema_optionalKey(GenericString),
      EstimatedNewCommitmentUtilization: Schema_optionalKey(GenericString),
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
    Schema_Struct({
      CostCategoryArn: Schema_optionalKey(Arn),
      EffectiveStart: Schema_optionalKey(ZonedDateTime),
    }),
  );

export type CreateCostCategoryDefinitionResponse = {
  readonly CostCategoryArn?: Arn;
  readonly EffectiveStart?: ZonedDateTime;
};

export const DeleteCostCategoryDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CostCategoryArn: Arn,
    }),
  );

export type DeleteCostCategoryDefinitionRequest = {
  readonly CostCategoryArn: Arn;
};

export const DeleteCostCategoryDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CostCategoryArn: Schema_optionalKey(Arn),
      EffectiveEnd: Schema_optionalKey(ZonedDateTime),
    }),
  );

export type DeleteCostCategoryDefinitionResponse = {
  readonly CostCategoryArn?: Arn;
  readonly EffectiveEnd?: ZonedDateTime;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    ResourceName: Schema_optionalKey(Arn),
  }),
);

export type ResourceNotFoundException = {
  readonly Message?: typeof Schema_String.Type;
  readonly ResourceName?: Arn;
};

export const DescribeCostCategoryDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CostCategoryArn: Arn,
      EffectiveOn: Schema_optionalKey(ZonedDateTime),
    }),
  );

export type DescribeCostCategoryDefinitionRequest = {
  readonly CostCategoryArn: Arn;
  readonly EffectiveOn?: ZonedDateTime;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      AnomalyId: GenericString,
      Feedback: AnomalyFeedbackType,
    }),
);

export type ProvideAnomalyFeedbackRequest = {
  readonly AnomalyId: GenericString;
  readonly Feedback: AnomalyFeedbackType;
};

export const GetCostCategoriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextPageToken: Schema_optionalKey(NextPageToken),
    CostCategoryNames: Schema_optionalKey(Schema_Array(CostCategoryName)),
    CostCategoryValues: Schema_optionalKey(Schema_Array(CostCategoryValue)),
    ReturnSize: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    TotalSize: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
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
  Schema_Struct({
    NextPageToken: Schema_optionalKey(NextPageToken),
    Tags: Schema_Array(Schema_String),
    ReturnSize: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    TotalSize: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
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
    Schema_Struct({
      NextToken: Schema_optionalKey(NextPageToken),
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
    }),
  );

export type ListCostAllocationTagBackfillHistoryRequest = {
  readonly NextToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListCostCategoryResourceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CostCategoryArn: Schema_optionalKey(Arn),
      NextToken: Schema_optionalKey(NextPageToken),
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

export type ListCostCategoryResourceAssociationsRequest = {
  readonly CostCategoryArn?: Arn;
  readonly NextToken?: NextPageToken;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const GetAnomalyMonitorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorArnList: Schema_optionalKey(Schema_Array(Value)),
    NextPageToken: Schema_optionalKey(NextPageToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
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
    Schema_Struct({
      SubscriptionArnList: Schema_optionalKey(Schema_Array(Value)),
      MonitorArn: Schema_optionalKey(GenericString),
      NextPageToken: Schema_optionalKey(NextPageToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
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
    Schema_Struct({
      Granularity: Granularity,
      Services: Schema_optionalKey(Schema_Array(GenericString)),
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
    Schema_Struct({
      AnalysisId: AnalysisId,
    }),
  );

export type GetCommitmentPurchaseAnalysisRequest = {
  readonly AnalysisId: AnalysisId;
};

export const StartCommitmentPurchaseAnalysisResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      AnalysisStatus: Schema_optionalKey(AnalysisStatus),
      NextPageToken: Schema_optionalKey(NextPageToken),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
      AnalysisIds: Schema_optionalKey(
        Schema_Array(AnalysisId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(600),
        ),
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
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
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
    Schema_Struct({
      RecommendationId: Schema_optionalKey(GenericString),
      GenerationTimestamp: Schema_optionalKey(GenericString),
      LookbackPeriodInDays: Schema_optionalKey(LookbackPeriodInDays),
      AdditionalMetadata: Schema_optionalKey(GenericString),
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
    Schema_Struct({
      RecommendationDetailId: RecommendationDetailId,
    }),
  );

export type GetSavingsPlanPurchaseRecommendationDetailsRequest = {
  readonly RecommendationDetailId: RecommendationDetailId;
};

export const SavingsPlans = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PaymentOption: Schema_optionalKey(PaymentOption),
    SavingsPlansType: Schema_optionalKey(SupportedSavingsPlansType),
    Region: Schema_optionalKey(GenericString),
    InstanceFamily: Schema_optionalKey(GenericString),
    TermInYears: Schema_optionalKey(TermInYears),
    SavingsPlansCommitment: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0.001).annotate({
          expected: "a value greater than or equal to 0.001",
        }),
        Schema_isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
    OfferingId: Schema_optionalKey(GenericString),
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
    Schema_Struct({
      TagKey: Schema_optionalKey(TagKey),
      Code: Schema_optionalKey(GenericString),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "UpdateCostAllocationTagsStatusError" }),
  );

export type UpdateCostAllocationTagsStatusError = {
  readonly TagKey?: TagKey;
  readonly Code?: GenericString;
  readonly Message?: typeof Schema_String.Type;
};

export const CostAllocationTagStatusEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    Schema_Struct({
      Status: Schema_optionalKey(CostAllocationTagStatus),
      TagKeys: Schema_optionalKey(
        Schema_Array(TagKey).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      Type: Schema_optionalKey(CostAllocationTagType),
      NextToken: Schema_optionalKey(NextPageToken),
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
  Schema_Struct({
    TagKey: TagKey,
    Type: CostAllocationTagType,
    Status: CostAllocationTagStatus,
    LastUpdatedDate: Schema_optionalKey(ZonedDateTime),
    LastUsedDate: Schema_optionalKey(ZonedDateTime),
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
    Schema_Struct({
      EffectiveOn: Schema_optionalKey(ZonedDateTime),
      NextToken: Schema_optionalKey(NextPageToken),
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
      SupportedResourceTypes: Schema_optionalKey(
        Schema_Array(ResourceType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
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
    Schema_Struct({
      GenerationStatus: Schema_optionalKey(GenerationStatus),
      RecommendationIds: Schema_optionalKey(Schema_Array(RecommendationId)),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(6000).annotate({
            expected: "a value less than or equal to 6000",
          }),
        ),
      ),
      NextPageToken: Schema_optionalKey(NextPageToken),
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
    Schema_Struct({
      RecommendationId: Schema_optionalKey(RecommendationId),
      GenerationStartedTime: Schema_optionalKey(ZonedDateTime),
      EstimatedCompletionTime: Schema_optionalKey(ZonedDateTime),
    }),
  );

export type StartSavingsPlansPurchaseRecommendationGenerationResponse = {
  readonly RecommendationId?: RecommendationId;
  readonly GenerationStartedTime?: ZonedDateTime;
  readonly EstimatedCompletionTime?: ZonedDateTime;
};

export const GenerationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecommendationId: Schema_optionalKey(RecommendationId),
    GenerationStatus: Schema_optionalKey(GenerationStatus),
    GenerationStartedTime: Schema_optionalKey(ZonedDateTime),
    GenerationCompletionTime: Schema_optionalKey(ZonedDateTime),
    EstimatedCompletionTime: Schema_optionalKey(ZonedDateTime),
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
  Schema_Struct({
    ResourceArn: Arn,
    ResourceTagKeys: Schema_Array(ResourceTagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: Arn;
  readonly ResourceTagKeys: ReadonlyArray<ResourceTagKey>;
};

export const AnomalyDateInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartDate: YearMonthDay,
    EndDate: Schema_optionalKey(YearMonthDay),
  }).annotate({ identifier: "AnomalyDateInterval" }),
);

export type AnomalyDateInterval = {
  readonly StartDate: YearMonthDay;
  readonly EndDate?: YearMonthDay;
};

export const DateInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Start: YearMonthDay,
    End: YearMonthDay,
  }).annotate({ identifier: "DateInterval" }),
);

export type DateInterval = {
  readonly Start: YearMonthDay;
  readonly End: YearMonthDay;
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

export const TotalImpactFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumericOperator: NumericOperator,
    StartValue: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    EndValue: Schema_optionalKey(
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
  Schema_Struct({
    Type: Schema_optionalKey(GroupDefinitionType),
    Key: Schema_optionalKey(GroupDefinitionKey),
  }).annotate({ identifier: "GroupDefinition" }),
);

export type GroupDefinition = {
  readonly Type?: GroupDefinitionType;
  readonly Key?: GroupDefinitionKey;
};

export const DimensionValuesWithAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Value: Schema_optionalKey(Value),
      Attributes: Schema_optionalKey(Attributes),
    }).annotate({ identifier: "DimensionValuesWithAttributes" }),
);

export type DimensionValuesWithAttributes = {
  readonly Value?: Value;
  readonly Attributes?: Attributes;
};

export const ReservationUtilizationGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Key: Schema_optionalKey(Schema_String),
      Value: Schema_optionalKey(Schema_String),
      Attributes: Schema_optionalKey(Attributes),
      Utilization: Schema_optionalKey(ReservationAggregates),
    }).annotate({ identifier: "ReservationUtilizationGroup" }),
);

export type ReservationUtilizationGroup = {
  readonly Key?: typeof Schema_String.Type;
  readonly Value?: typeof Schema_String.Type;
  readonly Attributes?: Attributes;
  readonly Utilization?: ReservationAggregates;
};

export const SortDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: SortDefinitionKey,
    SortOrder: Schema_optionalKey(SortOrder),
  }).annotate({ identifier: "SortDefinition" }),
);

export type SortDefinition = {
  readonly Key: SortDefinitionKey;
  readonly SortOrder?: SortOrder;
};

export const Coverage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoverageHours: Schema_optionalKey(CoverageHours),
    CoverageNormalizedUnits: Schema_optionalKey(CoverageNormalizedUnits),
    CoverageCost: Schema_optionalKey(CoverageCost),
  }).annotate({ identifier: "Coverage" }),
);

export type Coverage = {
  readonly CoverageHours?: CoverageHours;
  readonly CoverageNormalizedUnits?: CoverageNormalizedUnits;
  readonly CoverageCost?: CoverageCost;
};

export const RightsizingRecommendationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      BackfillFrom: Schema_optionalKey(ZonedDateTime),
      RequestedAt: Schema_optionalKey(ZonedDateTime),
      CompletedAt: Schema_optionalKey(ZonedDateTime),
      BackfillStatus: Schema_optionalKey(CostAllocationTagBackfillStatus),
      LastUpdatedAt: Schema_optionalKey(ZonedDateTime),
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
    Schema_Struct({
      ResourceArn: Schema_optionalKey(GenericArn),
      CostCategoryName: Schema_optionalKey(CostCategoryName),
      CostCategoryArn: Schema_optionalKey(Arn),
    }).annotate({ identifier: "CostCategoryResourceAssociation" }),
);

export type CostCategoryResourceAssociation = {
  readonly ResourceArn?: GenericArn;
  readonly CostCategoryName?: CostCategoryName;
  readonly CostCategoryArn?: Arn;
};

export const Subscriber = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(SubscriberAddress),
    Type: Schema_optionalKey(SubscriberType),
    Status: Schema_optionalKey(SubscriberStatus),
  }).annotate({ identifier: "Subscriber" }),
);

export type Subscriber = {
  readonly Address?: SubscriberAddress;
  readonly Type?: SubscriberType;
  readonly Status?: SubscriberStatus;
};

export const CostCategoryInheritedValueDimension =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DimensionName: Schema_optionalKey(
        CostCategoryInheritedValueDimensionName,
      ),
      DimensionKey: Schema_optionalKey(GenericString),
    }).annotate({ identifier: "CostCategoryInheritedValueDimension" }),
  );

export type CostCategoryInheritedValueDimension = {
  readonly DimensionName?: CostCategoryInheritedValueDimensionName;
  readonly DimensionKey?: GenericString;
};

export const CostCategorySplitChargeRuleParameter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: CostCategorySplitChargeRuleParameterType,
      Values: Schema_Array(GenericString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
    }).annotate({ identifier: "CostCategorySplitChargeRuleParameter" }),
  );

export type CostCategorySplitChargeRuleParameter = {
  readonly Type: CostCategorySplitChargeRuleParameterType;
  readonly Values: ReadonlyArray<GenericString>;
};

export const CostCategoryProcessingStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Component: Schema_optionalKey(CostCategoryStatusComponent),
      Status: Schema_optionalKey(CostCategoryStatus),
    }).annotate({ identifier: "CostCategoryProcessingStatus" }),
);

export type CostCategoryProcessingStatus = {
  readonly Component?: CostCategoryStatusComponent;
  readonly Status?: CostCategoryStatus;
};

export const RootCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
    LinkedAccount: Schema_optionalKey(GenericString),
    LinkedAccountName: Schema_optionalKey(GenericString),
    UsageType: Schema_optionalKey(GenericString),
    Impact: Schema_optionalKey(RootCauseImpact),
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
  Schema_Struct({
    Key: Schema_optionalKey(Dimension),
    Values: Schema_optionalKey(Schema_Array(Value)),
    MatchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "DimensionValues" }),
);

export type DimensionValues = {
  readonly Key?: Dimension;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const TagValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagKey),
    Values: Schema_optionalKey(Schema_Array(Value)),
    MatchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "TagValues" }),
);

export type TagValues = {
  readonly Key?: TagKey;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const CostCategoryValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(CostCategoryName),
    Values: Schema_optionalKey(Schema_Array(Value)),
    MatchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "CostCategoryValues" }),
);

export type CostCategoryValues = {
  readonly Key?: CostCategoryName;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const ProductAttributeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: ProductAttributeName,
    Values: Schema_optionalKey(
      Schema_Array(Value).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(6000),
      ),
    ),
    MatchOptions: Schema_optionalKey(Schema_Array(MatchOption)),
  }).annotate({ identifier: "ProductAttributeValues" }),
);

export type ProductAttributeValues = {
  readonly Key: ProductAttributeName;
  readonly Values?: ReadonlyArray<Value>;
  readonly MatchOptions?: ReadonlyArray<MatchOption>;
};

export const EC2Specification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OfferingClass: Schema_optionalKey(OfferingClass),
  }).annotate({ identifier: "EC2Specification" }),
);

export type EC2Specification = {
  readonly OfferingClass?: OfferingClass;
};

export const ComparisonMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComparisonMetricValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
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
    Schema_Struct({
      Utilization: SavingsPlansUtilization,
      Savings: Schema_optionalKey(SavingsPlansSavings),
      AmortizedCommitment: Schema_optionalKey(SavingsPlansAmortizedCommitment),
    }).annotate({ identifier: "SavingsPlansUtilizationAggregates" }),
  );

export type SavingsPlansUtilizationAggregates = {
  readonly Utilization: SavingsPlansUtilization;
  readonly Savings?: SavingsPlansSavings;
  readonly AmortizedCommitment?: SavingsPlansAmortizedCommitment;
};

export const SavingsPlansUtilizationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SavingsPlanArn: Schema_optionalKey(Schema_String),
      Attributes: Schema_optionalKey(Attributes),
      Utilization: Schema_optionalKey(SavingsPlansUtilization),
      Savings: Schema_optionalKey(SavingsPlansSavings),
      AmortizedCommitment: Schema_optionalKey(SavingsPlansAmortizedCommitment),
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
    Schema_Struct({
      SavingsPlansDetails: Schema_optionalKey(SavingsPlansDetails),
      AccountId: Schema_optionalKey(GenericString),
      UpfrontCost: Schema_optionalKey(GenericString),
      EstimatedROI: Schema_optionalKey(GenericString),
      CurrencyCode: Schema_optionalKey(GenericString),
      EstimatedSPCost: Schema_optionalKey(GenericString),
      EstimatedOnDemandCost: Schema_optionalKey(GenericString),
      EstimatedOnDemandCostWithCurrentCommitment:
        Schema_optionalKey(GenericString),
      EstimatedSavingsAmount: Schema_optionalKey(GenericString),
      EstimatedSavingsPercentage: Schema_optionalKey(GenericString),
      HourlyCommitmentToPurchase: Schema_optionalKey(GenericString),
      EstimatedAverageUtilization: Schema_optionalKey(GenericString),
      EstimatedMonthlySavingsAmount: Schema_optionalKey(GenericString),
      CurrentMinimumHourlyOnDemandSpend: Schema_optionalKey(GenericString),
      CurrentMaximumHourlyOnDemandSpend: Schema_optionalKey(GenericString),
      CurrentAverageHourlyOnDemandSpend: Schema_optionalKey(GenericString),
      RecommendationDetailId: Schema_optionalKey(RecommendationDetailId),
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
  Schema_Struct({
    EC2InstanceDetails: Schema_optionalKey(EC2InstanceDetails),
    RDSInstanceDetails: Schema_optionalKey(RDSInstanceDetails),
    RedshiftInstanceDetails: Schema_optionalKey(RedshiftInstanceDetails),
    ElastiCacheInstanceDetails: Schema_optionalKey(ElastiCacheInstanceDetails),
    ESInstanceDetails: Schema_optionalKey(ESInstanceDetails),
    MemoryDBInstanceDetails: Schema_optionalKey(MemoryDBInstanceDetails),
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
  Schema_Struct({
    DynamoDBCapacityDetails: Schema_optionalKey(DynamoDBCapacityDetails),
  }).annotate({ identifier: "ReservedCapacityDetails" }),
);

export type ReservedCapacityDetails = {
  readonly DynamoDBCapacityDetails?: DynamoDBCapacityDetails;
};

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EC2ResourceDetails: Schema_optionalKey(EC2ResourceDetails),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = {
  readonly EC2ResourceDetails?: EC2ResourceDetails;
};

export const EC2ResourceUtilization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxCpuUtilizationPercentage: Schema_optionalKey(GenericString),
    MaxMemoryUtilizationPercentage: Schema_optionalKey(GenericString),
    MaxStorageUtilizationPercentage: Schema_optionalKey(GenericString),
    EBSResourceUtilization: Schema_optionalKey(EBSResourceUtilization),
    DiskResourceUtilization: Schema_optionalKey(DiskResourceUtilization),
    NetworkResourceUtilization: Schema_optionalKey(NetworkResourceUtilization),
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
  Schema_Struct({
    AccountScope: Schema_optionalKey(AccountScope),
    LookbackPeriodInDays: Schema_optionalKey(LookbackPeriodInDays),
    SavingsPlansType: Schema_optionalKey(SupportedSavingsPlansType),
    TermInYears: Schema_optionalKey(TermInYears),
    PaymentOption: Schema_optionalKey(PaymentOption),
    AccountId: Schema_optionalKey(GenericString),
    CurrencyCode: Schema_optionalKey(GenericString),
    InstanceFamily: Schema_optionalKey(GenericString),
    Region: Schema_optionalKey(GenericString),
    OfferingId: Schema_optionalKey(GenericString),
    GenerationTimestamp: Schema_optionalKey(ZonedDateTime),
    LatestUsageTimestamp: Schema_optionalKey(ZonedDateTime),
    CurrentAverageHourlyOnDemandSpend: Schema_optionalKey(GenericString),
    CurrentMaximumHourlyOnDemandSpend: Schema_optionalKey(GenericString),
    CurrentMinimumHourlyOnDemandSpend: Schema_optionalKey(GenericString),
    EstimatedAverageUtilization: Schema_optionalKey(GenericString),
    EstimatedMonthlySavingsAmount: Schema_optionalKey(GenericString),
    EstimatedOnDemandCost: Schema_optionalKey(GenericString),
    EstimatedOnDemandCostWithCurrentCommitment:
      Schema_optionalKey(GenericString),
    EstimatedROI: Schema_optionalKey(GenericString),
    EstimatedSPCost: Schema_optionalKey(GenericString),
    EstimatedSavingsAmount: Schema_optionalKey(GenericString),
    EstimatedSavingsPercentage: Schema_optionalKey(GenericString),
    ExistingHourlyCommitment: Schema_optionalKey(GenericString),
    HourlyCommitmentToPurchase: Schema_optionalKey(GenericString),
    UpfrontCost: Schema_optionalKey(GenericString),
    CurrentAverageCoverage: Schema_optionalKey(GenericString),
    EstimatedAverageCoverage: Schema_optionalKey(GenericString),
    MetricsOverLookbackPeriod: Schema_optionalKey(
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
    Schema_Struct({
      CurrencyCode: Schema_optionalKey(GenericString),
      LookbackPeriodInHours: Schema_optionalKey(GenericString),
      CurrentAverageCoverage: Schema_optionalKey(GenericString),
      CurrentAverageHourlyOnDemandSpend: Schema_optionalKey(GenericString),
      CurrentMaximumHourlyOnDemandSpend: Schema_optionalKey(GenericString),
      CurrentMinimumHourlyOnDemandSpend: Schema_optionalKey(GenericString),
      CurrentOnDemandSpend: Schema_optionalKey(GenericString),
      ExistingHourlyCommitment: Schema_optionalKey(GenericString),
      HourlyCommitmentToPurchase: Schema_optionalKey(GenericString),
      EstimatedAverageCoverage: Schema_optionalKey(GenericString),
      EstimatedAverageUtilization: Schema_optionalKey(GenericString),
      EstimatedMonthlySavingsAmount: Schema_optionalKey(GenericString),
      EstimatedOnDemandCost: Schema_optionalKey(GenericString),
      EstimatedOnDemandCostWithCurrentCommitment:
        Schema_optionalKey(GenericString),
      EstimatedROI: Schema_optionalKey(GenericString),
      EstimatedSavingsAmount: Schema_optionalKey(GenericString),
      EstimatedSavingsPercentage: Schema_optionalKey(GenericString),
      EstimatedCommitmentCost: Schema_optionalKey(GenericString),
      LatestUsageTimestamp: Schema_optionalKey(GenericString),
      UpfrontCost: Schema_optionalKey(GenericString),
      AdditionalMetadata: Schema_optionalKey(GenericString),
      MetricsOverLookbackPeriod: Schema_optionalKey(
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
  Schema_Struct({
    Keys: Schema_optionalKey(Schema_Array(Schema_String)),
    Metrics: Schema_optionalKey(Metrics),
  }).annotate({ identifier: "Group" }),
);

export type Group = {
  readonly Keys?: ReadonlyArray<typeof Schema_String.Type>;
  readonly Metrics?: Metrics;
};

export const UpdateCostAllocationTagsStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Errors: Schema_optionalKey(
        Schema_Array(UpdateCostAllocationTagsStatusError).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    }),
  );

export type UpdateCostAllocationTagsStatusResponse = {
  readonly Errors?: ReadonlyArray<UpdateCostAllocationTagsStatusError>;
};

export const UpdateCostAllocationTagsStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CostAllocationTagsStatus: Schema_Array(
        CostAllocationTagStatusEntry,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
    }),
  );

export type UpdateCostAllocationTagsStatusRequest = {
  readonly CostAllocationTagsStatus: ReadonlyArray<CostAllocationTagStatusEntry>;
};

export const ListCostAllocationTagsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CostAllocationTags: Schema_optionalKey(
        Schema_Array(CostAllocationTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
      NextToken: Schema_optionalKey(NextPageToken),
    }),
);

export type ListCostAllocationTagsResponse = {
  readonly CostAllocationTags?: ReadonlyArray<CostAllocationTag>;
  readonly NextToken?: NextPageToken;
};

export const ListSavingsPlansPurchaseRecommendationGenerationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GenerationSummaryList: Schema_optionalKey(
        Schema_Array(GenerationSummary),
      ),
      NextPageToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListSavingsPlansPurchaseRecommendationGenerationResponse = {
  readonly GenerationSummaryList?: ReadonlyArray<GenerationSummary>;
  readonly NextPageToken?: NextPageToken;
};

export const GetApproximateUsageRecordsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Services: Schema_optionalKey(ApproximateUsageRecordsPerService),
      TotalRecords: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      LookbackPeriod: Schema_optionalKey(DateInterval),
    }),
  );

export type GetApproximateUsageRecordsResponse = {
  readonly Services?: ApproximateUsageRecordsPerService;
  readonly TotalRecords?: typeof Schema_Number.Type;
  readonly LookbackPeriod?: DateInterval;
};

export const ForecastResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimePeriod: Schema_optionalKey(DateInterval),
    MeanValue: Schema_optionalKey(GenericString),
    PredictionIntervalLowerBound: Schema_optionalKey(GenericString),
    PredictionIntervalUpperBound: Schema_optionalKey(GenericString),
  }).annotate({ identifier: "ForecastResult" }),
);

export type ForecastResult = {
  readonly TimePeriod?: DateInterval;
  readonly MeanValue?: GenericString;
  readonly PredictionIntervalLowerBound?: GenericString;
  readonly PredictionIntervalUpperBound?: GenericString;
};

export const SavingsPlansCoverage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attributes: Schema_optionalKey(Attributes),
    Coverage: Schema_optionalKey(SavingsPlansCoverageData),
    TimePeriod: Schema_optionalKey(DateInterval),
  }).annotate({ identifier: "SavingsPlansCoverage" }),
);

export type SavingsPlansCoverage = {
  readonly Attributes?: Attributes;
  readonly Coverage?: SavingsPlansCoverageData;
  readonly TimePeriod?: DateInterval;
};

export const SavingsPlansUtilizationByTime = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TimePeriod: DateInterval,
      Utilization: SavingsPlansUtilization,
      Savings: Schema_optionalKey(SavingsPlansSavings),
      AmortizedCommitment: Schema_optionalKey(SavingsPlansAmortizedCommitment),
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
    Schema_Struct({
      AccountScope: Schema_optionalKey(AccountScope),
      AccountId: Schema_optionalKey(AccountId),
      AnalysisType: AnalysisType,
      SavingsPlansToAdd: Schema_Array(SavingsPlans).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      SavingsPlansToExclude: Schema_optionalKey(
        Schema_Array(SavingsPlansId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
      LookBackTimePeriod: DateInterval,
      SavingsPlansTargetCoverage: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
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
    ResourceArn: Arn,
    ResourceTags: Schema_Array(ResourceTag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: Arn;
  readonly ResourceTags: ReadonlyArray<ResourceTag>;
};

export const GetAnomaliesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorArn: Schema_optionalKey(GenericString),
    DateInterval: AnomalyDateInterval,
    Feedback: Schema_optionalKey(AnomalyFeedbackType),
    TotalImpact: Schema_optionalKey(TotalImpactFilter),
    NextPageToken: Schema_optionalKey(NextPageToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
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
  Schema_Struct({
    DimensionValues: Schema_Array(DimensionValuesWithAttributes),
    ReturnSize: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    TotalSize: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    NextPageToken: Schema_optionalKey(NextPageToken),
  }),
);

export type GetDimensionValuesResponse = {
  readonly DimensionValues: ReadonlyArray<DimensionValuesWithAttributes>;
  readonly ReturnSize: typeof Schema_Number.Type;
  readonly TotalSize: typeof Schema_Number.Type;
  readonly NextPageToken?: NextPageToken;
};

export const UtilizationByTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimePeriod: Schema_optionalKey(DateInterval),
    Groups: Schema_optionalKey(Schema_Array(ReservationUtilizationGroup)),
    Total: Schema_optionalKey(ReservationAggregates),
  }).annotate({ identifier: "UtilizationByTime" }),
);

export type UtilizationByTime = {
  readonly TimePeriod?: DateInterval;
  readonly Groups?: ReadonlyArray<ReservationUtilizationGroup>;
  readonly Total?: ReservationAggregates;
};

export const ReservationCoverageGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attributes: Schema_optionalKey(Attributes),
    Coverage: Schema_optionalKey(Coverage),
  }).annotate({ identifier: "ReservationCoverageGroup" }),
);

export type ReservationCoverageGroup = {
  readonly Attributes?: Attributes;
  readonly Coverage?: Coverage;
};

export const ListCostAllocationTagBackfillHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BackfillRequests: Schema_optionalKey(
        Schema_Array(CostAllocationTagBackfillRequest).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
      NextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListCostAllocationTagBackfillHistoryResponse = {
  readonly BackfillRequests?: ReadonlyArray<CostAllocationTagBackfillRequest>;
  readonly NextToken?: NextPageToken;
};

export const StartCostAllocationTagBackfillResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BackfillRequest: Schema_optionalKey(CostAllocationTagBackfillRequest),
    }),
  );

export type StartCostAllocationTagBackfillResponse = {
  readonly BackfillRequest?: CostAllocationTagBackfillRequest;
};

export const ListCostCategoryResourceAssociationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CostCategoryResourceAssociations: Schema_optionalKey(
        Schema_Array(CostCategoryResourceAssociation),
      ),
      NextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListCostCategoryResourceAssociationsResponse = {
  readonly CostCategoryResourceAssociations?: ReadonlyArray<CostCategoryResourceAssociation>;
  readonly NextToken?: NextPageToken;
};

export const CostCategorySplitChargeRule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Source: GenericString,
      Targets: Schema_Array(GenericString).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
      Method: CostCategorySplitChargeMethod,
      Parameters: Schema_optionalKey(
        Schema_Array(CostCategorySplitChargeRuleParameter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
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
  Schema_Struct({
    CostCategoryArn: Schema_optionalKey(Arn),
    Name: Schema_optionalKey(CostCategoryName),
    EffectiveStart: Schema_optionalKey(ZonedDateTime),
    EffectiveEnd: Schema_optionalKey(ZonedDateTime),
    NumberOfRules: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ProcessingStatus: Schema_optionalKey(
      Schema_Array(CostCategoryProcessingStatus),
    ),
    Values: Schema_optionalKey(Schema_Array(CostCategoryValue)),
    DefaultValue: Schema_optionalKey(CostCategoryValue),
    SupportedResourceTypes: Schema_optionalKey(Schema_Array(ResourceType)),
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
  Schema_Struct({
    AnomalyId: GenericString,
    AnomalyStartDate: Schema_optionalKey(YearMonthDay),
    AnomalyEndDate: Schema_optionalKey(YearMonthDay),
    DimensionValue: Schema_optionalKey(GenericString),
    RootCauses: Schema_optionalKey(Schema_Array(RootCause)),
    AnomalyScore: AnomalyScore,
    Impact: Impact,
    MonitorArn: GenericString,
    Feedback: Schema_optionalKey(AnomalyFeedbackType),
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
      Dimensions: Schema_optionalKey(DimensionValues),
      Tags: Schema_optionalKey(TagValues),
      CostCategories: Schema_optionalKey(CostCategoryValues),
      ProductAttributes: Schema_optionalKey(ProductAttributeValues),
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
  Schema_Struct({
    EC2Specification: Schema_optionalKey(EC2Specification),
  }).annotate({ identifier: "ServiceSpecification" }),
);

export type ServiceSpecification = {
  readonly EC2Specification?: EC2Specification;
};

export const CostDriver = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(GenericString),
    Name: Schema_optionalKey(GenericString),
    Metrics: Schema_optionalKey(ComparisonMetrics),
  }).annotate({ identifier: "CostDriver" }),
);

export type CostDriver = {
  readonly Type?: GenericString;
  readonly Name?: GenericString;
  readonly Metrics?: ComparisonMetrics;
};

export const GetSavingsPlansUtilizationDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SavingsPlansUtilizationDetails: Schema_Array(
        SavingsPlansUtilizationDetail,
      ),
      Total: Schema_optionalKey(SavingsPlansUtilizationAggregates),
      TimePeriod: DateInterval,
      NextToken: Schema_optionalKey(NextPageToken),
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
    Schema_Struct({
      AccountScope: Schema_optionalKey(AccountScope),
      SavingsPlansType: Schema_optionalKey(SupportedSavingsPlansType),
      TermInYears: Schema_optionalKey(TermInYears),
      PaymentOption: Schema_optionalKey(PaymentOption),
      LookbackPeriodInDays: Schema_optionalKey(LookbackPeriodInDays),
      SavingsPlansPurchaseRecommendationDetails: Schema_optionalKey(
        Schema_Array(SavingsPlansPurchaseRecommendationDetail),
      ),
      SavingsPlansPurchaseRecommendationSummary: Schema_optionalKey(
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
    Schema_Struct({
      AccountId: Schema_optionalKey(GenericString),
      InstanceDetails: Schema_optionalKey(InstanceDetails),
      RecommendedNumberOfInstancesToPurchase: Schema_optionalKey(GenericString),
      RecommendedNormalizedUnitsToPurchase: Schema_optionalKey(GenericString),
      MinimumNumberOfInstancesUsedPerHour: Schema_optionalKey(GenericString),
      MinimumNormalizedUnitsUsedPerHour: Schema_optionalKey(GenericString),
      MaximumNumberOfInstancesUsedPerHour: Schema_optionalKey(GenericString),
      MaximumNormalizedUnitsUsedPerHour: Schema_optionalKey(GenericString),
      AverageNumberOfInstancesUsedPerHour: Schema_optionalKey(GenericString),
      AverageNormalizedUnitsUsedPerHour: Schema_optionalKey(GenericString),
      AverageUtilization: Schema_optionalKey(GenericString),
      EstimatedBreakEvenInMonths: Schema_optionalKey(GenericString),
      CurrencyCode: Schema_optionalKey(GenericString),
      EstimatedMonthlySavingsAmount: Schema_optionalKey(GenericString),
      EstimatedMonthlySavingsPercentage: Schema_optionalKey(GenericString),
      EstimatedMonthlyOnDemandCost: Schema_optionalKey(GenericString),
      EstimatedReservationCostForLookbackPeriod:
        Schema_optionalKey(GenericString),
      UpfrontCost: Schema_optionalKey(GenericString),
      RecurringStandardMonthlyCost: Schema_optionalKey(GenericString),
      ReservedCapacityDetails: Schema_optionalKey(ReservedCapacityDetails),
      RecommendedNumberOfCapacityUnitsToPurchase:
        Schema_optionalKey(GenericString),
      MinimumNumberOfCapacityUnitsUsedPerHour:
        Schema_optionalKey(GenericString),
      MaximumNumberOfCapacityUnitsUsedPerHour:
        Schema_optionalKey(GenericString),
      AverageNumberOfCapacityUnitsUsedPerHour:
        Schema_optionalKey(GenericString),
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
  Schema_Struct({
    EC2ResourceUtilization: Schema_optionalKey(EC2ResourceUtilization),
  }).annotate({ identifier: "ResourceUtilization" }),
);

export type ResourceUtilization = {
  readonly EC2ResourceUtilization?: EC2ResourceUtilization;
};

export const GetSavingsPlanPurchaseRecommendationDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RecommendationDetailId: Schema_optionalKey(RecommendationDetailId),
      RecommendationDetailData: Schema_optionalKey(RecommendationDetailData),
    }),
  );

export type GetSavingsPlanPurchaseRecommendationDetailsResponse = {
  readonly RecommendationDetailId?: RecommendationDetailId;
  readonly RecommendationDetailData?: RecommendationDetailData;
};

export const AnalysisDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SavingsPlansPurchaseAnalysisDetails: Schema_optionalKey(
      SavingsPlansPurchaseAnalysisDetails,
    ),
  }).annotate({ identifier: "AnalysisDetails" }),
);

export type AnalysisDetails = {
  readonly SavingsPlansPurchaseAnalysisDetails?: SavingsPlansPurchaseAnalysisDetails;
};

export const ResultByTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimePeriod: Schema_optionalKey(DateInterval),
    Total: Schema_optionalKey(Metrics),
    Groups: Schema_optionalKey(Schema_Array(Group)),
    Estimated: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ResultByTime" }),
);

export type ResultByTime = {
  readonly TimePeriod?: DateInterval;
  readonly Total?: Metrics;
  readonly Groups?: ReadonlyArray<Group>;
  readonly Estimated?: typeof Schema_Boolean.Type;
};

export const GetCostForecastResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Total: Schema_optionalKey(MetricValue),
    ForecastResultsByTime: Schema_optionalKey(Schema_Array(ForecastResult)),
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
    Schema_Struct({
      SavingsPlansCoverages: Schema_Array(SavingsPlansCoverage),
      NextToken: Schema_optionalKey(NextPageToken),
    }),
);

export type GetSavingsPlansCoverageResponse = {
  readonly SavingsPlansCoverages: ReadonlyArray<SavingsPlansCoverage>;
  readonly NextToken?: NextPageToken;
};

export const GetSavingsPlansUtilizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SavingsPlansUtilizationsByTime: Schema_optionalKey(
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
    Schema_Struct({
      SavingsPlansPurchaseAnalysisConfiguration: Schema_optionalKey(
        SavingsPlansPurchaseAnalysisConfiguration,
      ),
    }).annotate({ identifier: "CommitmentPurchaseAnalysisConfiguration" }),
  );

export type CommitmentPurchaseAnalysisConfiguration = {
  readonly SavingsPlansPurchaseAnalysisConfiguration?: SavingsPlansPurchaseAnalysisConfiguration;
};

export const GetReservationUtilizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      UtilizationsByTime: Schema_Array(UtilizationByTime),
      Total: Schema_optionalKey(ReservationAggregates),
      NextPageToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type GetReservationUtilizationResponse = {
  readonly UtilizationsByTime: ReadonlyArray<UtilizationByTime>;
  readonly Total?: ReservationAggregates;
  readonly NextPageToken?: NextPageToken;
};

export const CoverageByTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimePeriod: Schema_optionalKey(DateInterval),
    Groups: Schema_optionalKey(Schema_Array(ReservationCoverageGroup)),
    Total: Schema_optionalKey(Coverage),
  }).annotate({ identifier: "CoverageByTime" }),
);

export type CoverageByTime = {
  readonly TimePeriod?: DateInterval;
  readonly Groups?: ReadonlyArray<ReservationCoverageGroup>;
  readonly Total?: Coverage;
};

export const ListCostCategoryDefinitionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CostCategoryReferences: Schema_optionalKey(
        Schema_Array(CostCategoryReference),
      ),
      NextToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListCostCategoryDefinitionsResponse = {
  readonly CostCategoryReferences?: ReadonlyArray<CostCategoryReference>;
  readonly NextToken?: NextPageToken;
};

export const GetAnomaliesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Anomalies: Schema_Array(Anomaly),
    NextPageToken: Schema_optionalKey(NextPageToken),
  }),
);

export type GetAnomaliesResponse = {
  readonly Anomalies: ReadonlyArray<Anomaly>;
  readonly NextPageToken?: NextPageToken;
};

export const GetCostAndUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimePeriod: DateInterval,
    Granularity: Granularity,
    Filter: Schema_optionalKey(Expression),
    Metrics: Schema_Array(MetricName),
    GroupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
    BillingViewArn: Schema_optionalKey(BillingViewArn),
    NextPageToken: Schema_optionalKey(NextPageToken),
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
    Schema_Struct({
      BillingViewArn: Schema_optionalKey(BillingViewArn),
      BaselineTimePeriod: DateInterval,
      ComparisonTimePeriod: DateInterval,
      MetricForComparison: MetricName,
      Filter: Schema_optionalKey(Expression),
      GroupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
      NextPageToken: Schema_optionalKey(NextPageToken),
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
    Schema_Struct({
      TimePeriod: DateInterval,
      Granularity: Granularity,
      Filter: Expression,
      Metrics: Schema_optionalKey(Schema_Array(MetricName)),
      GroupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
      BillingViewArn: Schema_optionalKey(BillingViewArn),
      NextPageToken: Schema_optionalKey(NextPageToken),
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
  Schema_Struct({
    SearchString: Schema_optionalKey(SearchString),
    TimePeriod: DateInterval,
    CostCategoryName: Schema_optionalKey(CostCategoryName),
    Filter: Schema_optionalKey(Expression),
    SortBy: Schema_optionalKey(Schema_Array(SortDefinition)),
    BillingViewArn: Schema_optionalKey(BillingViewArn),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextPageToken: Schema_optionalKey(NextPageToken),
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
    Schema_Struct({
      BillingViewArn: Schema_optionalKey(BillingViewArn),
      BaselineTimePeriod: DateInterval,
      ComparisonTimePeriod: DateInterval,
      MetricForComparison: MetricName,
      Filter: Schema_optionalKey(Expression),
      GroupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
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
      NextPageToken: Schema_optionalKey(NextPageToken),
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
  Schema_Struct({
    TimePeriod: DateInterval,
    Metric: Metric,
    Granularity: Granularity,
    Filter: Schema_optionalKey(Expression),
    BillingViewArn: Schema_optionalKey(BillingViewArn),
    PredictionIntervalLevel: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(51).annotate({
          expected: "a value greater than or equal to 51",
        }),
        Schema_isLessThanOrEqualTo(99).annotate({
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
  Schema_Struct({
    SearchString: Schema_optionalKey(SearchString),
    TimePeriod: DateInterval,
    Dimension: Dimension,
    DimensionKey: Schema_optionalKey(DimensionKey),
    Context: Schema_optionalKey(Context),
    Filter: Schema_optionalKey(Expression),
    SortBy: Schema_optionalKey(Schema_Array(SortDefinition)),
    BillingViewArn: Schema_optionalKey(BillingViewArn),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextPageToken: Schema_optionalKey(NextPageToken),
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
    Schema_Struct({
      TimePeriod: DateInterval,
      GroupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
      Granularity: Schema_optionalKey(Granularity),
      Filter: Schema_optionalKey(Expression),
      Metrics: Schema_optionalKey(Schema_Array(MetricName)),
      NextPageToken: Schema_optionalKey(NextPageToken),
      SortBy: Schema_optionalKey(SortDefinition),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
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
    Schema_Struct({
      TimePeriod: DateInterval,
      GroupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
      Granularity: Schema_optionalKey(Granularity),
      Filter: Schema_optionalKey(Expression),
      SortBy: Schema_optionalKey(SortDefinition),
      NextPageToken: Schema_optionalKey(NextPageToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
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
    Schema_Struct({
      Filter: Schema_optionalKey(Expression),
      Configuration: Schema_optionalKey(RightsizingRecommendationConfiguration),
      Service: GenericString,
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(6000).annotate({
            expected: "a value less than or equal to 6000",
          }),
        ),
      ),
      NextPageToken: Schema_optionalKey(NextPageToken),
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
    Schema_Struct({
      TimePeriod: DateInterval,
      GroupBy: Schema_optionalKey(Schema_Array(GroupDefinition)),
      Granularity: Schema_optionalKey(Granularity),
      Filter: Schema_optionalKey(Expression),
      Metrics: Schema_optionalKey(Schema_Array(MetricName)),
      NextToken: Schema_optionalKey(NextPageToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      SortBy: Schema_optionalKey(SortDefinition),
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
    Schema_Struct({
      SavingsPlansType: SupportedSavingsPlansType,
      TermInYears: TermInYears,
      PaymentOption: PaymentOption,
      AccountScope: Schema_optionalKey(AccountScope),
      NextPageToken: Schema_optionalKey(NextPageToken),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(6000).annotate({
            expected: "a value less than or equal to 6000",
          }),
        ),
      ),
      LookbackPeriodInDays: LookbackPeriodInDays,
      Filter: Schema_optionalKey(Expression),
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
    Schema_Struct({
      TimePeriod: DateInterval,
      Granularity: Schema_optionalKey(Granularity),
      Filter: Schema_optionalKey(Expression),
      SortBy: Schema_optionalKey(SortDefinition),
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
    Schema_Struct({
      TimePeriod: DateInterval,
      Filter: Schema_optionalKey(Expression),
      DataType: Schema_optionalKey(Schema_Array(SavingsPlansDataType)),
      NextToken: Schema_optionalKey(NextPageToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      SortBy: Schema_optionalKey(SortDefinition),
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
  Schema_Struct({
    SearchString: Schema_optionalKey(SearchString),
    TimePeriod: DateInterval,
    TagKey: Schema_optionalKey(TagKey),
    Filter: Schema_optionalKey(Expression),
    SortBy: Schema_optionalKey(Schema_Array(SortDefinition)),
    BillingViewArn: Schema_optionalKey(BillingViewArn),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextPageToken: Schema_optionalKey(NextPageToken),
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
    Schema_Struct({
      SubscriptionArn: GenericString,
      Threshold: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      Frequency: Schema_optionalKey(AnomalySubscriptionFrequency),
      MonitorArnList: Schema_optionalKey(Schema_Array(Arn)),
      Subscribers: Schema_optionalKey(Schema_Array(Subscriber)),
      SubscriptionName: Schema_optionalKey(GenericString),
      ThresholdExpression: Schema_optionalKey(Expression),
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
  Schema_Struct({
    MonitorArn: Schema_optionalKey(GenericString),
    MonitorName: GenericString,
    CreationDate: Schema_optionalKey(YearMonthDay),
    LastUpdatedDate: Schema_optionalKey(YearMonthDay),
    LastEvaluatedDate: Schema_optionalKey(YearMonthDay),
    MonitorType: MonitorType,
    MonitorDimension: Schema_optionalKey(MonitorDimension),
    MonitorSpecification: Schema_optionalKey(Expression),
    DimensionalValueCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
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
  Schema_Struct({
    SubscriptionArn: Schema_optionalKey(GenericString),
    AccountId: Schema_optionalKey(GenericString),
    MonitorArnList: Schema_Array(Arn),
    Subscribers: Schema_Array(Subscriber),
    Threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Frequency: AnomalySubscriptionFrequency,
    SubscriptionName: GenericString,
    ThresholdExpression: Schema_optionalKey(Expression),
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
  Schema_Struct({
    Value: Schema_optionalKey(CostCategoryValue),
    Rule: Schema_optionalKey(Expression),
    InheritedValue: Schema_optionalKey(CostCategoryInheritedValueDimension),
    Type: Schema_optionalKey(CostCategoryRuleType),
  }).annotate({ identifier: "CostCategoryRule" }),
);

export type CostCategoryRule = {
  readonly Value?: CostCategoryValue;
  readonly Rule?: Expression;
  readonly InheritedValue?: CostCategoryInheritedValueDimension;
  readonly Type?: CostCategoryRuleType;
};

export const CostAndUsageComparison = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CostAndUsageSelector: Schema_optionalKey(Expression),
    Metrics: Schema_optionalKey(ComparisonMetrics),
  }).annotate({ identifier: "CostAndUsageComparison" }),
);

export type CostAndUsageComparison = {
  readonly CostAndUsageSelector?: Expression;
  readonly Metrics?: ComparisonMetrics;
};

export const GetReservationPurchaseRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountId: Schema_optionalKey(GenericString),
      Service: GenericString,
      Filter: Schema_optionalKey(Expression),
      AccountScope: Schema_optionalKey(AccountScope),
      LookbackPeriodInDays: Schema_optionalKey(LookbackPeriodInDays),
      TermInYears: Schema_optionalKey(TermInYears),
      PaymentOption: Schema_optionalKey(PaymentOption),
      ServiceSpecification: Schema_optionalKey(ServiceSpecification),
      PageSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(6000).annotate({
            expected: "a value less than or equal to 6000",
          }),
        ),
      ),
      NextPageToken: Schema_optionalKey(NextPageToken),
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
  Schema_Struct({
    CostSelector: Schema_optionalKey(Expression),
    Metrics: Schema_optionalKey(ComparisonMetrics),
    CostDrivers: Schema_optionalKey(Schema_Array(CostDriver)),
  }).annotate({ identifier: "CostComparisonDriver" }),
);

export type CostComparisonDriver = {
  readonly CostSelector?: Expression;
  readonly Metrics?: ComparisonMetrics;
  readonly CostDrivers?: ReadonlyArray<CostDriver>;
};

export const GetSavingsPlansPurchaseRecommendationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Metadata: Schema_optionalKey(SavingsPlansPurchaseRecommendationMetadata),
      SavingsPlansPurchaseRecommendation: Schema_optionalKey(
        SavingsPlansPurchaseRecommendation,
      ),
      NextPageToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type GetSavingsPlansPurchaseRecommendationResponse = {
  readonly Metadata?: SavingsPlansPurchaseRecommendationMetadata;
  readonly SavingsPlansPurchaseRecommendation?: SavingsPlansPurchaseRecommendation;
  readonly NextPageToken?: NextPageToken;
};

export const ReservationPurchaseRecommendation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountScope: Schema_optionalKey(AccountScope),
      LookbackPeriodInDays: Schema_optionalKey(LookbackPeriodInDays),
      TermInYears: Schema_optionalKey(TermInYears),
      PaymentOption: Schema_optionalKey(PaymentOption),
      ServiceSpecification: Schema_optionalKey(ServiceSpecification),
      RecommendationDetails: Schema_optionalKey(
        Schema_Array(ReservationPurchaseRecommendationDetail),
      ),
      RecommendationSummary: Schema_optionalKey(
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
  Schema_Struct({
    ResourceId: Schema_optionalKey(GenericString),
    InstanceName: Schema_optionalKey(GenericString),
    Tags: Schema_optionalKey(Schema_Array(TagValues)),
    ResourceDetails: Schema_optionalKey(ResourceDetails),
    ResourceUtilization: Schema_optionalKey(ResourceUtilization),
    ReservationCoveredHoursInLookbackPeriod: Schema_optionalKey(GenericString),
    SavingsPlansCoveredHoursInLookbackPeriod: Schema_optionalKey(GenericString),
    OnDemandHoursInLookbackPeriod: Schema_optionalKey(GenericString),
    TotalRunningHoursInLookbackPeriod: Schema_optionalKey(GenericString),
    MonthlyCost: Schema_optionalKey(GenericString),
    CurrencyCode: Schema_optionalKey(GenericString),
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
  Schema_Struct({
    EstimatedMonthlyCost: Schema_optionalKey(GenericString),
    EstimatedMonthlySavings: Schema_optionalKey(GenericString),
    CurrencyCode: Schema_optionalKey(GenericString),
    DefaultTargetInstance: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ResourceDetails: Schema_optionalKey(ResourceDetails),
    ExpectedResourceUtilization: Schema_optionalKey(ResourceUtilization),
    PlatformDifferences: Schema_optionalKey(Schema_Array(PlatformDifference)),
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
  Schema_Struct({
    NextPageToken: Schema_optionalKey(NextPageToken),
    GroupDefinitions: Schema_optionalKey(Schema_Array(GroupDefinition)),
    ResultsByTime: Schema_optionalKey(Schema_Array(ResultByTime)),
    DimensionValueAttributes: Schema_optionalKey(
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
    Schema_Struct({
      EstimatedCompletionTime: ZonedDateTime,
      AnalysisCompletionTime: Schema_optionalKey(ZonedDateTime),
      AnalysisStartedTime: ZonedDateTime,
      AnalysisId: AnalysisId,
      AnalysisStatus: AnalysisStatus,
      ErrorCode: Schema_optionalKey(ErrorCode),
      AnalysisDetails: Schema_optionalKey(AnalysisDetails),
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
    Schema_Struct({
      CommitmentPurchaseAnalysisConfiguration:
        CommitmentPurchaseAnalysisConfiguration,
    }),
  );

export type StartCommitmentPurchaseAnalysisRequest = {
  readonly CommitmentPurchaseAnalysisConfiguration: CommitmentPurchaseAnalysisConfiguration;
};

export const AnalysisSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EstimatedCompletionTime: Schema_optionalKey(ZonedDateTime),
    AnalysisCompletionTime: Schema_optionalKey(ZonedDateTime),
    AnalysisStartedTime: Schema_optionalKey(ZonedDateTime),
    AnalysisStatus: Schema_optionalKey(AnalysisStatus),
    ErrorCode: Schema_optionalKey(ErrorCode),
    AnalysisId: Schema_optionalKey(AnalysisId),
    CommitmentPurchaseAnalysisConfiguration: Schema_optionalKey(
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
    Schema_Struct({
      CoveragesByTime: Schema_Array(CoverageByTime),
      Total: Schema_optionalKey(Coverage),
      NextPageToken: Schema_optionalKey(NextPageToken),
    }),
);

export type GetReservationCoverageResponse = {
  readonly CoveragesByTime: ReadonlyArray<CoverageByTime>;
  readonly Total?: Coverage;
  readonly NextPageToken?: NextPageToken;
};

export const CreateAnomalyMonitorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AnomalyMonitor: AnomalyMonitor,
      ResourceTags: Schema_optionalKey(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    }),
);

export type CreateAnomalyMonitorRequest = {
  readonly AnomalyMonitor: AnomalyMonitor;
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
};

export const GetAnomalyMonitorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AnomalyMonitors: Schema_Array(AnomalyMonitor),
    NextPageToken: Schema_optionalKey(NextPageToken),
  }),
);

export type GetAnomalyMonitorsResponse = {
  readonly AnomalyMonitors: ReadonlyArray<AnomalyMonitor>;
  readonly NextPageToken?: NextPageToken;
};

export const CreateAnomalySubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AnomalySubscription: AnomalySubscription,
      ResourceTags: Schema_optionalKey(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    }),
  );

export type CreateAnomalySubscriptionRequest = {
  readonly AnomalySubscription: AnomalySubscription;
  readonly ResourceTags?: ReadonlyArray<ResourceTag>;
};

export const GetAnomalySubscriptionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AnomalySubscriptions: Schema_Array(AnomalySubscription),
      NextPageToken: Schema_optionalKey(NextPageToken),
    }),
);

export type GetAnomalySubscriptionsResponse = {
  readonly AnomalySubscriptions: ReadonlyArray<AnomalySubscription>;
  readonly NextPageToken?: NextPageToken;
};

export const CreateCostCategoryDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: CostCategoryName,
      EffectiveStart: Schema_optionalKey(ZonedDateTime),
      RuleVersion: CostCategoryRuleVersion,
      Rules: Schema_Array(CostCategoryRule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
      DefaultValue: Schema_optionalKey(CostCategoryValue),
      SplitChargeRules: Schema_optionalKey(
        Schema_Array(CostCategorySplitChargeRule).check(
          Schema_isMinLength(1),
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
    Schema_Struct({
      CostCategoryArn: Arn,
      EffectiveStart: Schema_optionalKey(ZonedDateTime),
      RuleVersion: CostCategoryRuleVersion,
      Rules: Schema_Array(CostCategoryRule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(500),
      ),
      DefaultValue: Schema_optionalKey(CostCategoryValue),
      SplitChargeRules: Schema_optionalKey(
        Schema_Array(CostCategorySplitChargeRule).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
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
  Schema_Struct({
    CostCategoryArn: Arn,
    EffectiveStart: ZonedDateTime,
    EffectiveEnd: Schema_optionalKey(ZonedDateTime),
    Name: CostCategoryName,
    RuleVersion: CostCategoryRuleVersion,
    Rules: Schema_Array(CostCategoryRule).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(500),
    ),
    SplitChargeRules: Schema_optionalKey(
      Schema_Array(CostCategorySplitChargeRule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
    ProcessingStatus: Schema_optionalKey(
      Schema_Array(CostCategoryProcessingStatus),
    ),
    DefaultValue: Schema_optionalKey(CostCategoryValue),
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
    Schema_Struct({
      CostAndUsageComparisons: Schema_optionalKey(
        Schema_Array(CostAndUsageComparison),
      ),
      TotalCostAndUsage: Schema_optionalKey(ComparisonMetrics),
      NextPageToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type GetCostAndUsageComparisonsResponse = {
  readonly CostAndUsageComparisons?: ReadonlyArray<CostAndUsageComparison>;
  readonly TotalCostAndUsage?: ComparisonMetrics;
  readonly NextPageToken?: NextPageToken;
};

export const GetCostComparisonDriversResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CostComparisonDrivers: Schema_optionalKey(
        Schema_Array(CostComparisonDriver),
      ),
      NextPageToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type GetCostComparisonDriversResponse = {
  readonly CostComparisonDrivers?: ReadonlyArray<CostComparisonDriver>;
  readonly NextPageToken?: NextPageToken;
};

export const GetReservationPurchaseRecommendationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Metadata: Schema_optionalKey(ReservationPurchaseRecommendationMetadata),
      Recommendations: Schema_optionalKey(
        Schema_Array(ReservationPurchaseRecommendation),
      ),
      NextPageToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type GetReservationPurchaseRecommendationResponse = {
  readonly Metadata?: ReservationPurchaseRecommendationMetadata;
  readonly Recommendations?: ReadonlyArray<ReservationPurchaseRecommendation>;
  readonly NextPageToken?: NextPageToken;
};

export const ModifyRecommendationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetInstances: Schema_optionalKey(Schema_Array(TargetInstance)),
  }).annotate({ identifier: "ModifyRecommendationDetail" }),
);

export type ModifyRecommendationDetail = {
  readonly TargetInstances?: ReadonlyArray<TargetInstance>;
};

export const ListCommitmentPurchaseAnalysesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AnalysisSummaryList: Schema_optionalKey(Schema_Array(AnalysisSummary)),
      NextPageToken: Schema_optionalKey(NextPageToken),
    }),
  );

export type ListCommitmentPurchaseAnalysesResponse = {
  readonly AnalysisSummaryList?: ReadonlyArray<AnalysisSummary>;
  readonly NextPageToken?: NextPageToken;
};

export const DescribeCostCategoryDefinitionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CostCategory: Schema_optionalKey(CostCategory),
    }),
  );

export type DescribeCostCategoryDefinitionResponse = {
  readonly CostCategory?: CostCategory;
};

export const RightsizingRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(GenericString),
    CurrentInstance: Schema_optionalKey(CurrentInstance),
    RightsizingType: Schema_optionalKey(RightsizingType),
    ModifyRecommendationDetail: Schema_optionalKey(ModifyRecommendationDetail),
    TerminateRecommendationDetail: Schema_optionalKey(
      TerminateRecommendationDetail,
    ),
    FindingReasonCodes: Schema_optionalKey(Schema_Array(FindingReasonCode)),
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
    Schema_Struct({
      Metadata: Schema_optionalKey(RightsizingRecommendationMetadata),
      Summary: Schema_optionalKey(RightsizingRecommendationSummary),
      RightsizingRecommendations: Schema_optionalKey(
        Schema_Array(RightsizingRecommendation),
      ),
      NextPageToken: Schema_optionalKey(NextPageToken),
      Configuration: Schema_optionalKey(RightsizingRecommendationConfiguration),
    }),
  );

export type GetRightsizingRecommendationResponse = {
  readonly Metadata?: RightsizingRecommendationMetadata;
  readonly Summary?: RightsizingRecommendationSummary;
  readonly RightsizingRecommendations?: ReadonlyArray<RightsizingRecommendation>;
  readonly NextPageToken?: NextPageToken;
  readonly Configuration?: RightsizingRecommendationConfiguration;
};
