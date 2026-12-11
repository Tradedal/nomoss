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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:billing::[0-9]{12}:contract\\/[a-zA-Z0-9_\\+=\\.@-]{0,70}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:(billing)::[0-9]{12}:billingview\\/[a-zA-Z0-9/:_\\+=\\.\\-@]{0,75}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ a-zA-Z0-9_\\+=\\.\\-@]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([ a-zA-Z0-9_\\+=\\.\\-@]+)?$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-a-zA-Z0-9+=/_]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{4}-(0[1-9]|1[0-2])$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:(billing)::[0-9]{12}:[a-zA-Z0-9/:_\\+=\\.@-]{0,70}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[^<>\"&%|'\\n\t]*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9._%+\\-]+@[A-Za-z0-9.\\-]+\\.[A-Za-z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-/]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\/\\*: ]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\+=\\.\\-@ ]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?! )[\\p{L}\\p{N}\\p{Z}\\-_]*(?<! )$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+(\\.[0-9]+)?$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+(.[0-9]+)$", "u")),
);

export const GetCreditsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_String,
    startDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    payerAccountFlag: Schema_optionalKey(Schema_Boolean),
  }),
);

export type GetCreditsRequest = typeof GetCreditsRequest.Type;

export const ArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(500),
    schemaPattern.annotate({ identifier: "ArnString" }),
  ),
);

export type ArnString = typeof ArnString.Type;

export const ContractDocumentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36).annotate({ identifier: "ContractDocumentId" }),
  ),
);

export type ContractDocumentId = typeof ContractDocumentId.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ResourceType" }),
  ),
);

export type ResourceType = typeof ResourceType.Type;

export const BillingViewArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "BillingViewArn" }),
  ),
);

export type BillingViewArn = typeof BillingViewArn.Type;

export const ServiceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ServiceCode" }),
  ),
);

export type ServiceCode = typeof ServiceCode.Type;

export const QuotaCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "QuotaCode" }),
  ),
);

export type QuotaCode = typeof QuotaCode.Type;

export const IdentifierString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "IdentifierString" }),
  ),
);

export type IdentifierString = typeof IdentifierString.Type;

export const CancellationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(80).annotate({ identifier: "CancellationReason" }),
  ),
);

export type CancellationReason = typeof CancellationReason.Type;

export const BillingViewName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "BillingViewName" }),
  ),
);

export type BillingViewName = typeof BillingViewName.Type;

export const BillingViewDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "BillingViewDescription" }),
  ),
);

export type BillingViewDescription = typeof BillingViewDescription.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_6.annotate({ identifier: "ClientToken" })),
);

export type ClientToken = typeof ClientToken.Type;

export const AttestationClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "AttestationClientToken" }),
  ),
);

export type AttestationClientToken = typeof AttestationClientToken.Type;

export const PageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4095),
    schemaPattern_8.annotate({ identifier: "PageToken" }),
  ),
);

export type PageToken = typeof PageToken.Type;

export const BillingFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RI_SHARING"),
    Schema_Literal("RI_SHARING_HISTORY"),
    Schema_Literal("CREDIT_SHARING"),
    Schema_Literal("CREDIT_SHARING_HISTORY"),
    Schema_Literal("CREDIT_LEVEL_SHARING"),
    Schema_Literal("BILLING_ALERTS"),
    Schema_Literal("CREDIT_PREFERENCE_OPTIONS"),
  ]).annotate({ identifier: "BillingFeature" }),
);

export type BillingFeature = typeof BillingFeature.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const BillingMonth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(7).annotate({ identifier: "BillingMonth" }),
  ),
);

export type BillingMonth = typeof BillingMonth.Type;

export const EnterpriseSupportBillingMonth = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_10.annotate({
        identifier: "EnterpriseSupportBillingMonth",
      }),
    ),
);

export type EnterpriseSupportBillingMonth =
  typeof EnterpriseSupportBillingMonth.Type;

export const AdditionalCharge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_String,
    amount: Schema_optionalKey(Schema_String),
    chargeType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AdditionalCharge" }),
);

export type AdditionalCharge = typeof AdditionalCharge.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof ResourceArn.Type;

export const BillingViewSegmentTimeRange = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      beginDateInclusive: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endDateExclusive: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "BillingViewSegmentTimeRange" }),
);

export type BillingViewSegmentTimeRange =
  typeof BillingViewSegmentTimeRange.Type;

export const ActiveTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeAfterInclusive: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    activeBeforeInclusive: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ActiveTimeRange" }),
);

export type ActiveTimeRange = typeof ActiveTimeRange.Type;

export const BillingViewType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PRIMARY"),
    Schema_Literal("BILLING_GROUP"),
    Schema_Literal("CUSTOM"),
    Schema_Literal("BILLING_TRANSFER"),
    Schema_Literal("BILLING_TRANSFER_SHOWBACK"),
  ]).annotate({ identifier: "BillingViewType" }),
);

export type BillingViewType = typeof BillingViewType.Type;

export const BusinessSupportBillingMonth = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_10.annotate({ identifier: "BusinessSupportBillingMonth" }),
    ),
);

export type BusinessSupportBillingMonth =
  typeof BusinessSupportBillingMonth.Type;

export const PromoCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "PromoCode" }),
  ),
);

export type PromoCode = typeof PromoCode.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof ResourceTagKey.Type;

export const FieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(100).annotate({ identifier: "FieldName" }),
  ),
);

export type FieldName = typeof FieldName.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    beginDateInclusive: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endDateInclusive: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof ResourceTagValue.Type;

export const SensitiveString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "SensitiveString" }),
  ),
);

export type SensitiveString = typeof SensitiveString.Type;

export const SensitiveEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(256),
    schemaPattern_13.annotate({ identifier: "SensitiveEmail" }),
  ),
);

export type SensitiveEmail = typeof SensitiveEmail.Type;

export const BillingFeatureFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("PREFERENCE_KEY").annotate({
    identifier: "BillingFeatureFilterName",
  }),
);

export type BillingFeatureFilterName = typeof BillingFeatureFilterName.Type;

export const BillingFeatureFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_14.annotate({ identifier: "BillingFeatureFilterValue" }),
  ),
);

export type BillingFeatureFilterValue = typeof BillingFeatureFilterValue.Type;

export const PreferenceKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2148),
    schemaPattern_15.annotate({ identifier: "PreferenceKey" }),
  ),
);

export type PreferenceKey = typeof PreferenceKey.Type;

export const PreferenceValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "PreferenceValue" }),
);

export type PreferenceValue = typeof PreferenceValue.Type;

export const AccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50).annotate({ identifier: "AccountName" }),
  ),
);

export type AccountName = typeof AccountName.Type;

export const BillingPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    year: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(2005).annotate({
        expected: "a value greater than or equal to 2005",
      }),
      Schema_isLessThanOrEqualTo(2120).annotate({
        expected: "a value less than or equal to 2120",
      }),
    ),
    month: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(12).annotate({
        expected: "a value less than or equal to 12",
      }),
    ),
  }).annotate({ identifier: "BillingPeriod" }),
);

export type BillingPeriod = typeof BillingPeriod.Type;

export const CreditId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_16.annotate({ identifier: "CreditId" }),
  ),
);

export type CreditId = typeof CreditId.Type;

export const ProductName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ProductName" }),
  ),
);

export type ProductName = typeof ProductName.Type;

export const ApplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BEFORE_CROSS_SERVICE_DISCOUNTS"),
    Schema_Literal("AFTER_DISCOUNTS"),
  ]).annotate({ identifier: "ApplicationType" }),
);

export type ApplicationType = typeof ApplicationType.Type;

export const CreditSharingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEFAULT"),
    Schema_Literal("DISABLED"),
    Schema_Literal("CUSTOM"),
    Schema_Literal("COST_CATEGORY_RULE"),
  ]).annotate({ identifier: "CreditSharingType" }),
);

export type CreditSharingType = typeof CreditSharingType.Type;

export const CreditStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "CreditStatus" }),
);

export type CreditStatus = typeof CreditStatus.Type;

export const PurchaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "PurchaseType" }),
  ),
);

export type PurchaseType = typeof PurchaseType.Type;

export const PricingPlanTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tierMinimum: Schema_String,
    tierMaximum: Schema_optionalKey(Schema_String),
    baseCharge: Schema_String,
    additionalPercentageOfAggregateCharges: Schema_String,
    aggregateChargesAdjustment: Schema_String,
    incremental: Schema_Boolean,
    increment: Schema_optionalKey(Schema_String),
    incrementCharge: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "PricingPlanTier" }),
);

export type PricingPlanTier = typeof PricingPlanTier.Type;

export const BillingDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BILLABLE"),
    Schema_Literal("PRO_FORMA"),
  ]).annotate({ identifier: "BillingDomain" }),
);

export type BillingDomain = typeof BillingDomain.Type;

export const SearchOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("STARTS_WITH").annotate({ identifier: "SearchOption" }),
);

export type SearchOption = typeof SearchOption.Type;

export const SearchValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_17.annotate({ identifier: "SearchValue" }),
  ),
);

export type SearchValue = typeof SearchValue.Type;

export const BusinessSupportTierCharge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tierDescription: Schema_String,
    tierRate: Schema_String,
    usageSlice: Schema_String,
    tierCharge: Schema_String,
    chargePeriodStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    chargePeriodEndDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BusinessSupportTierCharge" }),
);

export type BusinessSupportTierCharge = typeof BusinessSupportTierCharge.Type;

export const BusinessSupportDiscount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    discountAmount: Schema_optionalKey(Schema_String),
    discountPercentage: Schema_optionalKey(Schema_String),
    discountType: Schema_optionalKey(Schema_String),
    discountSource: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BusinessSupportDiscount" }),
);

export type BusinessSupportDiscount = typeof BusinessSupportDiscount.Type;

export const BusinessSupportServiceSpend = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contributingService: Schema_String,
      itemType: Schema_String,
      description: Schema_optionalKey(Schema_String),
      chargeAmount: Schema_String,
      currency: Schema_String,
    }).annotate({ identifier: "BusinessSupportServiceSpend" }),
);

export type BusinessSupportServiceSpend =
  typeof BusinessSupportServiceSpend.Type;

export const Interval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startDateInclusive: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDateInclusive: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Interval" }),
);

export type Interval = typeof Interval.Type;

export const ContractType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Cross-Service"),
    Schema_Literal("Service-Specific"),
    Schema_Literal("Other"),
  ]).annotate({ identifier: "ContractType" }),
);

export type ContractType = typeof ContractType.Type;

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASSOCIATED"),
    Schema_Literal("NOT_ASSOCIATED"),
  ]).annotate({ identifier: "AssociationStatus" }),
);

export type AssociationStatus = typeof AssociationStatus.Type;

export const InvestmentAttestationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PENDING_REVIEW"),
      Schema_Literal("PENDING_C_LEVEL_APPROVAL"),
      Schema_Literal("PENDING_CANCELLATION"),
      Schema_Literal("REJECTED"),
      Schema_Literal("CANCELLED"),
      Schema_Literal("DISBURSED"),
    ]).annotate({ identifier: "InvestmentAttestationStatus" }),
);

export type InvestmentAttestationStatus =
  typeof InvestmentAttestationStatus.Type;

export const RejectionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300).annotate({ identifier: "RejectionReason" }),
  ),
);

export type RejectionReason = typeof RejectionReason.Type;

export const InvestmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MILESTONE_BASED"),
    Schema_Literal("OUTCOME_BASED"),
  ]).annotate({ identifier: "InvestmentType" }),
);

export type InvestmentType = typeof InvestmentType.Type;

export const EnterpriseSupportTimePeriod = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      beginDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "EnterpriseSupportTimePeriod" }),
);

export type EnterpriseSupportTimePeriod =
  typeof EnterpriseSupportTimePeriod.Type;

export const ServiceLevelAccountUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceCode: Schema_optionalKey(Schema_String),
    totalSupportEligibleSpend: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceLevelAccountUsage" }),
);

export type ServiceLevelAccountUsage = typeof ServiceLevelAccountUsage.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("LINKED_ACCOUNT").annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_18.annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Value.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_18.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const CostCategoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50),
    schemaPattern_19.annotate({ identifier: "CostCategoryName" }),
  ),
);

export type CostCategoryName = typeof CostCategoryName.Type;

export const AttestationQuantity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attestationVolume: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_20,
    ),
    attestationUnit: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }).annotate({ identifier: "AttestationQuantity" }),
);

export type AttestationQuantity = typeof AttestationQuantity.Type;

export const BillingViewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HEALTHY"),
    Schema_Literal("UNHEALTHY"),
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "BillingViewStatus" }),
);

export type BillingViewStatus = typeof BillingViewStatus.Type;

export const BillingViewStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SOURCE_VIEW_UNHEALTHY"),
    Schema_Literal("SOURCE_VIEW_UPDATING"),
    Schema_Literal("SOURCE_VIEW_ACCESS_DENIED"),
    Schema_Literal("SOURCE_VIEW_NOT_FOUND"),
    Schema_Literal("CYCLIC_DEPENDENCY"),
    Schema_Literal("SOURCE_VIEW_DEPTH_EXCEEDED"),
    Schema_Literal("AGGREGATE_SOURCE"),
    Schema_Literal("VIEW_OWNER_NOT_MANAGEMENT_ACCOUNT"),
  ]).annotate({ identifier: "BillingViewStatusReason" }),
);

export type BillingViewStatusReason = typeof BillingViewStatusReason.Type;

export const ContractRestriction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ATTESTATION_SELF_SERVICE_BLOCKED").annotate({
    identifier: "ContractRestriction",
  }),
);

export type ContractRestriction = typeof ContractRestriction.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_21.annotate({ identifier: "CurrencyCode" }),
  ),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const CurrencyAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_22.annotate({ identifier: "CurrencyAmount" }),
  ),
);

export type CurrencyAmount = typeof CurrencyAmount.Type;

export const MultiplierType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PERCENTAGE"),
    Schema_Literal("CURRENCY_AMOUNT"),
  ]).annotate({ identifier: "MultiplierType" }),
);

export type MultiplierType = typeof MultiplierType.Type;

export const DisassociateContractRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contractArn: ArnString,
    }),
);

export type DisassociateContractRequest =
  typeof DisassociateContractRequest.Type;

export const GetContractInformationRequest = DisassociateContractRequest;

export type GetContractInformationRequest =
  typeof GetContractInformationRequest.Type;

export const AssociateContractRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contractArn: ArnString,
    contractDocumentId: ContractDocumentId,
  }),
);

export type AssociateContractRequest = typeof AssociateContractRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const BillingViewHealthStatusException = AccessDeniedException;

export type BillingViewHealthStatusException =
  typeof BillingViewHealthStatusException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
    resourceId: ResourceId,
    resourceType: ResourceType,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const AssociateSourceViewsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: BillingViewArn,
      sourceViews: Schema_Array(BillingViewArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
);

export type AssociateSourceViewsRequest =
  typeof AssociateSourceViewsRequest.Type;

export const AssociateSourceViewsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: BillingViewArn,
    }),
);

export type AssociateSourceViewsResponse =
  typeof AssociateSourceViewsResponse.Type;

export const CreateBillingViewResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: BillingViewArn,
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreateBillingViewResponse = typeof CreateBillingViewResponse.Type;

export const DeleteBillingViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: BillingViewArn,
    force: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteBillingViewRequest = typeof DeleteBillingViewRequest.Type;

export const DeleteBillingViewResponse = AssociateSourceViewsResponse;

export type DeleteBillingViewResponse = typeof DeleteBillingViewResponse.Type;

export const DisassociateSourceViewsRequest = AssociateSourceViewsRequest;

export type DisassociateSourceViewsRequest =
  typeof DisassociateSourceViewsRequest.Type;

export const DisassociateSourceViewsResponse = AssociateSourceViewsResponse;

export type DisassociateSourceViewsResponse =
  typeof DisassociateSourceViewsResponse.Type;

export const GetBillingViewRequest = AssociateSourceViewsResponse;

export type GetBillingViewRequest = typeof GetBillingViewRequest.Type;

export const UpdateBillingViewResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: BillingViewArn,
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdateBillingViewResponse = typeof UpdateBillingViewResponse.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: ErrorMessage,
      resourceId: ResourceId,
      resourceType: ResourceType,
      serviceCode: ServiceCode,
      quotaCode: QuotaCode,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateContractualInvestmentAttestationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attestationId: IdentifierString,
    }),
  );

export type CreateContractualInvestmentAttestationResponse =
  typeof CreateContractualInvestmentAttestationResponse.Type;

export const CancelContractualInvestmentAttestationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      attestationId: IdentifierString,
      contractArn: ArnString,
      reason: CancellationReason,
    }),
  );

export type CancelContractualInvestmentAttestationRequest =
  typeof CancelContractualInvestmentAttestationRequest.Type;

export const ListContractsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(PageToken),
    maxResults: Schema_optionalKey(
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

export type ListContractsRequest = typeof ListContractsRequest.Type;

export const ListContractualInvestmentAttestationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      contractArn: ArnString,
      investmentSummaryId: Schema_optionalKey(IdentifierString),
      nextToken: Schema_optionalKey(PageToken),
      maxResults: Schema_optionalKey(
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

export type ListContractualInvestmentAttestationsRequest =
  typeof ListContractualInvestmentAttestationsRequest.Type;

export const ListContractualInvestmentSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      contractArn: ArnString,
      nextToken: Schema_optionalKey(PageToken),
      maxResults: Schema_optionalKey(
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

export type ListContractualInvestmentSummariesRequest =
  typeof ListContractualInvestmentSummariesRequest.Type;

export const ListContractualInvestmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      contractArn: ArnString,
      investmentSummaryId: IdentifierString,
      nextToken: Schema_optionalKey(PageToken),
      maxResults: Schema_optionalKey(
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

export type ListContractualInvestmentsRequest =
  typeof ListContractualInvestmentsRequest.Type;

export const ListSourceViewsForBillingViewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: BillingViewArn,
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListSourceViewsForBillingViewRequest =
  typeof ListSourceViewsForBillingViewRequest.Type;

export const ListSourceViewsForBillingViewResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sourceViews: Schema_Array(BillingViewArn).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListSourceViewsForBillingViewResponse =
  typeof ListSourceViewsForBillingViewResponse.Type;

export const GetCreditAllocationHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: AccountId,
      creditId: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      startDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      nextToken: Schema_optionalKey(PageToken),
      maxResults: Schema_optionalKey(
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

export type GetCreditAllocationHistoryRequest =
  typeof GetCreditAllocationHistoryRequest.Type;

export const ContractAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: AccountId,
    isGdn: Schema_Boolean,
  }).annotate({ identifier: "ContractAccount" }),
);

export type ContractAccount = typeof ContractAccount.Type;

export const ChargeAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: AccountId,
    chargePercentage: Schema_String,
  }).annotate({ identifier: "ChargeAccount" }),
);

export type ChargeAccount = typeof ChargeAccount.Type;

export const BusinessSupportSubscriptionContract =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: AccountId,
      planName: Schema_String,
      contractStartDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      contractEndDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "BusinessSupportSubscriptionContract" }),
  );

export type BusinessSupportSubscriptionContract =
  typeof BusinessSupportSubscriptionContract.Type;

export const GetEnterpriseSupportChargeSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingMonth: EnterpriseSupportBillingMonth,
    }),
  );

export type GetEnterpriseSupportChargeSummaryRequest =
  typeof GetEnterpriseSupportChargeSummaryRequest.Type;

export const GetEnterpriseSupportContractDetailsRequest =
  GetEnterpriseSupportChargeSummaryRequest;

export type GetEnterpriseSupportContractDetailsRequest =
  typeof GetEnterpriseSupportContractDetailsRequest.Type;

export const ListEnterpriseSupportLinkedAccountChargesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingMonth: EnterpriseSupportBillingMonth,
      accountId: Schema_optionalKey(AccountId),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListEnterpriseSupportLinkedAccountChargesRequest =
  typeof ListEnterpriseSupportLinkedAccountChargesRequest.Type;

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
    policy: Schema_optionalKey(Schema_String),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const ListTagsForResourceRequest = GetResourcePolicyRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListBillingViewSegmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeRange: Schema_optionalKey(BillingViewSegmentTimeRange),
      arn: Schema_optionalKey(BillingViewArn),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(PageToken),
    }),
);

export type ListBillingViewSegmentsRequest =
  typeof ListBillingViewSegmentsRequest.Type;

export const ListBusinessSupportAccountChargesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingMonth: BusinessSupportBillingMonth,
      accountId: Schema_optionalKey(AccountId),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListBusinessSupportAccountChargesRequest =
  typeof ListBusinessSupportAccountChargesRequest.Type;

export const ListBusinessSupportSubscriptionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingMonth: Schema_optionalKey(BusinessSupportBillingMonth),
      accountId: Schema_optionalKey(AccountId),
      startDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListBusinessSupportSubscriptionHistoryRequest =
  typeof ListBusinessSupportSubscriptionHistoryRequest.Type;

export const RedeemCreditsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    promoCode: PromoCode,
  }),
);

export type RedeemCreditsRequest = typeof RedeemCreditsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
    resourceTagKeys: Schema_Array(ResourceTagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: FieldName,
    message: ErrorMessage,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: ResourceTagKey,
    value: Schema_optionalKey(ResourceTagValue),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const LegalEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    legalEntityName: SensitiveString,
  }).annotate({ identifier: "LegalEntity" }),
);

export type LegalEntity = typeof LegalEntity.Type;

export const ApproverDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: SensitiveString,
    title: SensitiveString,
    email: SensitiveEmail,
  }).annotate({ identifier: "ApproverDetails" }),
);

export type ApproverDetails = typeof ApproverDetails.Type;

export const AdditionalRecipient = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    email: SensitiveEmail,
  }).annotate({ identifier: "AdditionalRecipient" }),
);

export type AdditionalRecipient = typeof AdditionalRecipient.Type;

export const BillingFeatureFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(BillingFeatureFilterName),
    value: Schema_optionalKey(
      Schema_Array(BillingFeatureFilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "BillingFeatureFilter" }),
);

export type BillingFeatureFilter = typeof BillingFeatureFilter.Type;

export const BillingPreferenceForKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: PreferenceKey,
    value: PreferenceValue,
  }).annotate({ identifier: "BillingPreferenceForKey" }),
);

export type BillingPreferenceForKey = typeof BillingPreferenceForKey.Type;

export const BillingPreferenceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    feature: BillingFeature,
    key: PreferenceKey,
    value: PreferenceValue,
    accountName: Schema_optionalKey(AccountName),
    accountId: Schema_optionalKey(AccountId),
    billingPeriod: Schema_optionalKey(BillingPeriod),
  }).annotate({ identifier: "BillingPreferenceSummary" }),
);

export type BillingPreferenceSummary = typeof BillingPreferenceSummary.Type;

export const PricingPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pricingPlanId: Schema_optionalKey(Schema_String),
    name: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Schema_String),
    startDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    planDiscountPercent: Schema_optionalKey(Schema_String),
    discountAppliesToMinimumCharge: Schema_optionalKey(Schema_Boolean),
    minimumCharge: Schema_optionalKey(Schema_String),
    tiered: Schema_optionalKey(Schema_String),
    tiers: Schema_Array(PricingPlanTier).check(Schema_isMaxLength(20)),
  }).annotate({ identifier: "PricingPlan" }),
);

export type PricingPlan = typeof PricingPlan.Type;

export const BillingViewSegmentsListElement = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domain: Schema_optionalKey(BillingDomain),
      timeRange: Schema_optionalKey(BillingViewSegmentTimeRange),
      billingTransferAccountId: Schema_optionalKey(AccountId),
      managementAccountId: Schema_optionalKey(AccountId),
      billingGroupPrimaryAccountId: Schema_optionalKey(AccountId),
    }).annotate({ identifier: "BillingViewSegmentsListElement" }),
);

export type BillingViewSegmentsListElement =
  typeof BillingViewSegmentsListElement.Type;

export const StringSearch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    searchOption: SearchOption,
    searchValue: SearchValue,
  }).annotate({ identifier: "StringSearch" }),
);

export type StringSearch = typeof StringSearch.Type;

export const BusinessSupportAccountCharge = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountId: AccountId,
      supportPlanName: Schema_String,
      totalCharge: Schema_String,
      totalUsageBasis: Schema_String,
      tierCharges: Schema_optionalKey(
        Schema_Array(BusinessSupportTierCharge).check(Schema_isMaxLength(20)),
      ),
      supportDiscount: Schema_optionalKey(BusinessSupportDiscount),
      supportEligibleSpendByService: Schema_optionalKey(
        Schema_Array(BusinessSupportServiceSpend).check(Schema_isMaxLength(50)),
      ),
    }).annotate({ identifier: "BusinessSupportAccountCharge" }),
);

export type BusinessSupportAccountCharge =
  typeof BusinessSupportAccountCharge.Type;

export const ContractSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contractArn: ArnString,
    contractTerm: Interval,
    contractType: Schema_optionalKey(ContractType),
    associationStatus: AssociationStatus,
    lastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ContractSummary" }),
);

export type ContractSummary = typeof ContractSummary.Type;

export const LinkedAccountCharge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: AccountId,
    payerAccountId: AccountId,
    accountType: Schema_optionalKey(Schema_String),
    billableSeconds: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
    totalSeconds: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
    totalSupportEligibleSpend: Schema_String,
    proratedTotalSupportEligibleSpend: Schema_String,
    linkedTimePeriods: Schema_optionalKey(
      Schema_Array(EnterpriseSupportTimePeriod).check(Schema_isMaxLength(500)),
    ),
    subscriptionTimePeriods: Schema_optionalKey(
      Schema_Array(EnterpriseSupportTimePeriod).check(Schema_isMaxLength(500)),
    ),
    totalSupportEligibleReservedInstanceSpend:
      Schema_optionalKey(Schema_String),
    totalSupportEligibleSavingsPlanSpend: Schema_optionalKey(Schema_String),
    supportEligibleSpendByService: Schema_optionalKey(
      Schema_Array(ServiceLevelAccountUsage).check(Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "LinkedAccountCharge" }),
);

export type LinkedAccountCharge = typeof LinkedAccountCharge.Type;

export const DimensionValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Dimension,
    values: Schema_Array(Value).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }).annotate({ identifier: "DimensionValues" }),
);

export type DimensionValues = typeof DimensionValues.Type;

export const TagValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    values: Schema_Array(Value).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }).annotate({ identifier: "TagValues" }),
);

export type TagValues = typeof TagValues.Type;

export const CostCategoryValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: CostCategoryName,
    values: Schema_Array(Value).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }).annotate({ identifier: "CostCategoryValues" }),
);

export type CostCategoryValues = typeof CostCategoryValues.Type;

export const BillingViewHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: Schema_optionalKey(BillingViewStatus),
    statusReasons: Schema_optionalKey(Schema_Array(BillingViewStatusReason)),
  }).annotate({ identifier: "BillingViewHealthStatus" }),
);

export type BillingViewHealthStatus = typeof BillingViewHealthStatus.Type;

export const Amount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currencyCode: CurrencyCode,
    currencyAmount: CurrencyAmount,
  }).annotate({ identifier: "Amount" }),
);

export type Amount = typeof Amount.Type;

export const InvestmentMultiplier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
      schemaPattern_20,
    ),
    investmentAttestationInputUnit: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    multiplierType: MultiplierType,
  }).annotate({ identifier: "InvestmentMultiplier" }),
);

export type InvestmentMultiplier = typeof InvestmentMultiplier.Type;

export const ListBusinessSupportSubscriptionHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriptionContracts: Schema_Array(
        BusinessSupportSubscriptionContract,
      ).check(Schema_isMaxLength(1000)),
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListBusinessSupportSubscriptionHistoryResponse =
  typeof ListBusinessSupportSubscriptionHistoryResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: ErrorMessage,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceTags: Schema_optionalKey(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: ResourceArn,
    resourceTags: Schema_Array(ResourceTag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PrivatePricingAddendum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contractArn: ArnString,
    contractTerm: Interval,
    eligiblePayerAccounts: Schema_Array(AccountId).check(
      Schema_isMaxLength(100),
    ),
    investmentAccounts: Schema_Array(AccountId).check(Schema_isMaxLength(100)),
    legalEntities: Schema_Array(LegalEntity).check(Schema_isMaxLength(10)),
    contractRestrictions: Schema_optionalKey(
      Schema_Array(ContractRestriction).check(Schema_isMaxLength(10)),
    ),
  }).annotate({ identifier: "PrivatePricingAddendum" }),
);

export type PrivatePricingAddendum = typeof PrivatePricingAddendum.Type;

export const GetBillingPreferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(PageToken),
      maxResults: Schema_optionalKey(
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
      features: Schema_Array(BillingFeature).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      filters: Schema_optionalKey(
        Schema_Array(BillingFeatureFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    }),
);

export type GetBillingPreferencesRequest =
  typeof GetBillingPreferencesRequest.Type;

export const UpdateBillingPreferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      feature: BillingFeature,
      billingPreferencesPerKey: Schema_Array(BillingPreferenceForKey).check(
        Schema_isMinLength(1),
      ),
    }),
);

export type UpdateBillingPreferencesRequest =
  typeof UpdateBillingPreferencesRequest.Type;

export const GetBillingPreferencesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      billingPreferences: Schema_Array(BillingPreferenceSummary),
      nextToken: Schema_optionalKey(PageToken),
    }),
);

export type GetBillingPreferencesResponse =
  typeof GetBillingPreferencesResponse.Type;

export const GetEnterpriseSupportChargeSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      payerAccountId: AccountId,
      billingMonth: EnterpriseSupportBillingMonth,
      billingPeriodStartDate: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      billingPeriodEndDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      isEstimated: Schema_Boolean,
      billDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      supportCharge: Schema_String,
      totalSupportCharge: Schema_String,
      supportDiscount: Schema_String,
      totalSupportEligibleSpend: Schema_String,
      totalSupportEligibleUsageSpend: Schema_String,
      totalSupportEligibleReservedInstanceSpend: Schema_String,
      totalSupportEligibleSavingsPlanSpend: Schema_String,
      supportChargePercentage: Schema_String,
      supportEffectivePricingPlan: PricingPlan,
    }),
  );

export type GetEnterpriseSupportChargeSummaryResponse =
  typeof GetEnterpriseSupportChargeSummaryResponse.Type;

export const GetEnterpriseSupportContractDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isContractActive: Schema_optionalKey(Schema_Boolean),
      supportAllocationMethod: Schema_String,
      supportReservedInstanceAmortizationStartDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      supportReservedInstanceTreatmentMethod: Schema_optionalKey(Schema_String),
      supportSavingsPlansAmortizationStartDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      supportSavingsPlansTreatmentMethod: Schema_optionalKey(Schema_String),
      supportProrateStartDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      contractPayerAccountIds: Schema_Array(ContractAccount).check(
        Schema_isMaxLength(2000),
      ),
      chargedPayerAccountIds: Schema_Array(ChargeAccount).check(
        Schema_isMaxLength(1000),
      ),
      additionalSupportCharge: Schema_optionalKey(
        Schema_Array(AdditionalCharge).check(Schema_isMaxLength(50)),
      ),
      additionalSupportEligibleUsageSpend: Schema_optionalKey(
        Schema_Array(AdditionalCharge).check(Schema_isMaxLength(50)),
      ),
      pricingPlans: Schema_Array(PricingPlan).check(Schema_isMaxLength(10)),
    }),
  );

export type GetEnterpriseSupportContractDetailsResponse =
  typeof GetEnterpriseSupportContractDetailsResponse.Type;

export const ListBillingViewSegmentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_Array(BillingViewSegmentsListElement),
      nextToken: Schema_optionalKey(PageToken),
    }),
);

export type ListBillingViewSegmentsResponse =
  typeof ListBillingViewSegmentsResponse.Type;

export const ListBillingViewsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    activeTimeRange: Schema_optionalKey(ActiveTimeRange),
    arns: Schema_optionalKey(
      Schema_Array(BillingViewArn).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    billingViewTypes: Schema_optionalKey(Schema_Array(BillingViewType)),
    names: Schema_optionalKey(
      Schema_Array(StringSearch).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
    ownerAccountId: Schema_optionalKey(AccountId),
    sourceAccountId: Schema_optionalKey(AccountId),
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(PageToken),
  }),
);

export type ListBillingViewsRequest = typeof ListBillingViewsRequest.Type;

export const ListBusinessSupportAccountChargesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingMonth: BusinessSupportBillingMonth,
      isEstimated: Schema_Boolean,
      totalSupportCharge: Schema_String,
      totalSupportEligibleSpend: Schema_String,
      accountCount: Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
      ),
      accountCharges: Schema_Array(BusinessSupportAccountCharge).check(
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListBusinessSupportAccountChargesResponse =
  typeof ListBusinessSupportAccountChargesResponse.Type;

export const ListContractsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_Array(ContractSummary),
    nextToken: Schema_optionalKey(PageToken),
  }),
);

export type ListContractsResponse = typeof ListContractsResponse.Type;

export const ListEnterpriseSupportLinkedAccountChargesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      linkedAccount: Schema_Array(LinkedAccountCharge).check(
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListEnterpriseSupportLinkedAccountChargesResponse =
  typeof ListEnterpriseSupportLinkedAccountChargesResponse.Type;

export const Expression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensions: Schema_optionalKey(DimensionValues),
    tags: Schema_optionalKey(TagValues),
    costCategories: Schema_optionalKey(CostCategoryValues),
    timeRange: Schema_optionalKey(TimeRange),
  }).annotate({ identifier: "Expression" }),
);

export type Expression = typeof Expression.Type;

export const BillingViewListElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(BillingViewArn),
    name: Schema_optionalKey(BillingViewName),
    description: Schema_optionalKey(BillingViewDescription),
    ownerAccountId: Schema_optionalKey(AccountId),
    sourceAccountId: Schema_optionalKey(AccountId),
    billingViewType: Schema_optionalKey(BillingViewType),
    healthStatus: Schema_optionalKey(BillingViewHealthStatus),
  }).annotate({ identifier: "BillingViewListElement" }),
);

export type BillingViewListElement = typeof BillingViewListElement.Type;

export const CreditAllocationHistoryEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      creditId: CreditId,
      creditAmount: Amount,
      description: Schema_optionalKey(Schema_String),
      accountId: AccountId,
      appliedServiceName: Schema_String,
      billingMonth: BillingMonth,
      isEstimatedBill: Schema_Boolean,
    }).annotate({ identifier: "CreditAllocationHistoryEntry" }),
);

export type CreditAllocationHistoryEntry =
  typeof CreditAllocationHistoryEntry.Type;

export const CreditData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creditId: CreditId,
    accountId: AccountId,
    creditType: Schema_String,
    initialAmount: Amount,
    remainingAmount: Amount,
    estimatedAmount: Schema_optionalKey(Amount),
    applicableProductNames: Schema_optionalKey(
      Schema_Array(ProductName).check(Schema_isMaxLength(1000)),
    ),
    description: Schema_String,
    startDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    exhaustDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    applicationType: Schema_optionalKey(ApplicationType),
    shareableAccounts: Schema_optionalKey(Schema_Array(AccountId)),
    accountHasCreditSharingEnabled: Schema_optionalKey(Schema_Boolean),
    creditConsoleVisibility: Schema_optionalKey(Schema_String),
    creditSharingType: Schema_optionalKey(CreditSharingType),
    costCategoryArn: Schema_optionalKey(Schema_String),
    ruleName: Schema_optionalKey(Schema_String),
    creditStatus: Schema_optionalKey(CreditStatus),
    purchaseTypeApplications: Schema_optionalKey(
      Schema_Array(PurchaseType).check(Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "CreditData" }),
);

export type CreditData = typeof CreditData.Type;

export const InvestmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    investmentSummaryId: IdentifierString,
    investmentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(400),
    ),
    investmentType: InvestmentType,
    maxAllowedInvestmentDisbursementValue: Schema_optionalKey(Amount),
  }).annotate({ identifier: "InvestmentSummary" }),
);

export type InvestmentSummary = typeof InvestmentSummary.Type;

export const AttestationValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        attestationAmount: Amount,
      }).annotate({ title: "attestationAmount" }),
      Schema_Struct({
        attestationQuantities: Schema_Array(AttestationQuantity).check(
          Schema_isMaxLength(50),
        ),
      }).annotate({ title: "attestationQuantities" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AttestationValue" }),
);

export type AttestationValue = typeof AttestationValue.Type;

export const InvestmentDistribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: AccountId,
    investmentAmount: Amount,
  }).annotate({ identifier: "InvestmentDistribution" }),
);

export type InvestmentDistribution = typeof InvestmentDistribution.Type;

export const MilestoneBasedInvestment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    investmentId: IdentifierString,
    investmentValue: Amount,
    investmentDisbursedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MilestoneBasedInvestment" }),
);

export type MilestoneBasedInvestment = typeof MilestoneBasedInvestment.Type;

export const InvestmentRestriction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amount: Amount,
  }).annotate({ identifier: "InvestmentRestriction" }),
);

export type InvestmentRestriction = typeof InvestmentRestriction.Type;

export const ContractDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        privatePricingAddendum: PrivatePricingAddendum,
      }).annotate({ title: "privatePricingAddendum" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContractDetails" }),
);

export type ContractDetails = typeof ContractDetails.Type;

export const CreateBillingViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: BillingViewName,
    description: Schema_optionalKey(BillingViewDescription),
    sourceViews: Schema_Array(BillingViewArn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    dataFilterExpression: Schema_optionalKey(Expression),
    clientToken: Schema_optionalKey(ClientToken),
    resourceTags: Schema_optionalKey(
      Schema_Array(ResourceTag).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(200),
      ),
    ),
  }),
);

export type CreateBillingViewRequest = typeof CreateBillingViewRequest.Type;

export const UpdateBillingViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: BillingViewArn,
    name: Schema_optionalKey(BillingViewName),
    description: Schema_optionalKey(BillingViewDescription),
    dataFilterExpression: Schema_optionalKey(Expression),
  }),
);

export type UpdateBillingViewRequest = typeof UpdateBillingViewRequest.Type;

export const BillingViewElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(BillingViewArn),
    name: Schema_optionalKey(BillingViewName),
    description: Schema_optionalKey(BillingViewDescription),
    billingViewType: Schema_optionalKey(BillingViewType),
    ownerAccountId: Schema_optionalKey(AccountId),
    sourceAccountId: Schema_optionalKey(AccountId),
    dataFilterExpression: Schema_optionalKey(Expression),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    derivedViewCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    sourceViewCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    viewDefinitionLastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    healthStatus: Schema_optionalKey(BillingViewHealthStatus),
  }).annotate({ identifier: "BillingViewElement" }),
);

export type BillingViewElement = typeof BillingViewElement.Type;

export const ListBillingViewsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billingViews: Schema_Array(BillingViewListElement),
    nextToken: Schema_optionalKey(PageToken),
  }),
);

export type ListBillingViewsResponse = typeof ListBillingViewsResponse.Type;

export const GetCreditAllocationHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      creditAllocationHistoryList: Schema_optionalKey(
        Schema_Array(CreditAllocationHistoryEntry),
      ),
      partialResults: Schema_Boolean,
      failedMonths: Schema_optionalKey(Schema_Array(BillingMonth)),
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type GetCreditAllocationHistoryResponse =
  typeof GetCreditAllocationHistoryResponse.Type;

export const GetCreditsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    credits: Schema_optionalKey(Schema_Array(CreditData)),
  }),
);

export type GetCreditsResponse = typeof GetCreditsResponse.Type;

export const ListContractualInvestmentSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(InvestmentSummary),
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListContractualInvestmentSummariesResponse =
  typeof ListContractualInvestmentSummariesResponse.Type;

export const AttestationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attestationValue: AttestationValue,
    investmentDistributions: Schema_optionalKey(
      Schema_Array(InvestmentDistribution).check(Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "AttestationDetails" }),
);

export type AttestationDetails = typeof AttestationDetails.Type;

export const InvestmentAttestation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attestationId: IdentifierString,
    investmentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(400),
    ),
    outcomeDescription: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    investmentSummaryId: IdentifierString,
    investmentId: IdentifierString,
    attestedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    attestationStatus: InvestmentAttestationStatus,
    investmentDisbursedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    attestedValue: Schema_optionalKey(Amount),
    investmentDistributions: Schema_optionalKey(
      Schema_Array(InvestmentDistribution).check(Schema_isMaxLength(200)),
    ),
    rejectionReasons: Schema_optionalKey(
      Schema_Array(RejectionReason).check(Schema_isMaxLength(30)),
    ),
    isCancellable: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "InvestmentAttestation" }),
);

export type InvestmentAttestation = typeof InvestmentAttestation.Type;

export const OutcomeBasedInvestment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    investmentId: IdentifierString,
    outcomeDescription: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    attestationWindow: Interval,
    investmentRestrictions: Schema_optionalKey(
      Schema_Array(InvestmentRestriction).check(Schema_isMaxLength(10)),
    ),
    investmentMultipliers: Schema_optionalKey(
      Schema_Array(InvestmentMultiplier).check(Schema_isMaxLength(200)),
    ),
    disbursedValue: Amount,
  }).annotate({ identifier: "OutcomeBasedInvestment" }),
);

export type OutcomeBasedInvestment = typeof OutcomeBasedInvestment.Type;

export const GetContractInformationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      contract: ContractDetails,
    }),
);

export type GetContractInformationResponse =
  typeof GetContractInformationResponse.Type;

export const GetBillingViewResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billingView: BillingViewElement,
  }),
);

export type GetBillingViewResponse = typeof GetBillingViewResponse.Type;

export const CreateContractualInvestmentAttestationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      contractArn: ArnString,
      investmentSummaryId: IdentifierString,
      investmentId: IdentifierString,
      contractDocumentId: ContractDocumentId,
      approverDetails: ApproverDetails,
      investmentDisbursedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      attestationDetails: AttestationDetails,
      additionalRecipients: Schema_optionalKey(
        Schema_Array(AdditionalRecipient).check(Schema_isMaxLength(10)),
      ),
      clientToken: Schema_optionalKey(AttestationClientToken),
    }),
  );

export type CreateContractualInvestmentAttestationRequest =
  typeof CreateContractualInvestmentAttestationRequest.Type;

export const ListContractualInvestmentAttestationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(InvestmentAttestation),
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListContractualInvestmentAttestationsResponse =
  typeof ListContractualInvestmentAttestationsResponse.Type;

export const Investment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        milestoneBasedInvestment: MilestoneBasedInvestment,
      }).annotate({ title: "milestoneBasedInvestment" }),
      Schema_Struct({
        outcomeBasedInvestment: OutcomeBasedInvestment,
      }).annotate({ title: "outcomeBasedInvestment" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Investment" }),
);

export type Investment = typeof Investment.Type;

export const ListContractualInvestmentsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(Investment),
      nextToken: Schema_optionalKey(PageToken),
    }),
  );

export type ListContractualInvestmentsResponse =
  typeof ListContractualInvestmentsResponse.Type;
