// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:billing::[0-9]{12}:contract\\/[a-zA-Z0-9_\\+=\\.@-]{0,70}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:(billing)::[0-9]{12}:billingview\\/[a-zA-Z0-9/:_\\+=\\.\\-@]{0,75}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ a-zA-Z0-9_\\+=\\.\\-@]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([ a-zA-Z0-9_\\+=\\.\\-@]+)?$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9+=/_]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{4}-(0[1-9]|1[0-2])$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:(billing)::[0-9]{12}:[a-zA-Z0-9/:_\\+=\\.@-]{0,70}[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[^<>\"&%|'\\n\t]*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\x21-\\x7E\\xA1-\\xFF][\\x20-\\x7E\\xA1-\\xFF]*$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{1,25}(\\.[0-9]{1,6})?$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9._%+\\-]+@[A-Za-z0-9.\\-]+\\.[A-Za-z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-/]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-a-zA-Z0-9_\\/\\*: ]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\+=\\.\\-@ ]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?! )[\\p{L}\\p{N}\\p{Z}\\-_]*(?<! )$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+(\\.[0-9]+)?$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+(.[0-9]+)$", "u")),
);

export const GetCreditsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String,
    startDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    payerAccountFlag: optionalKey(Schema_Boolean),
  }),
);

export type GetCreditsRequest = typeof GetCreditsRequest.Type;

export const ArnString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(500),
    schemaPattern.annotate({ identifier: "ArnString" }),
  ),
);

export type ArnString = typeof ArnString.Type;

export const ContractDocumentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(36).annotate({ identifier: "ContractDocumentId" }),
  ),
);

export type ContractDocumentId = typeof ContractDocumentId.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(1024).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("unknownOperation"),
    Literal("cannotParse"),
    Literal("fieldValidationFailed"),
    Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ResourceType" }),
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
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ServiceCode" }),
  ),
);

export type ServiceCode = typeof ServiceCode.Type;

export const QuotaCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "QuotaCode" }),
  ),
);

export type QuotaCode = typeof QuotaCode.Type;

export const IdentifierString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36),
    schemaPattern_3.annotate({ identifier: "IdentifierString" }),
  ),
);

export type IdentifierString = typeof IdentifierString.Type;

export const CancellationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(80).annotate({ identifier: "CancellationReason" }),
  ),
);

export type CancellationReason = typeof CancellationReason.Type;

export const BillingViewName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_4.annotate({ identifier: "BillingViewName" }),
  ),
);

export type BillingViewName = typeof BillingViewName.Type;

export const BillingViewDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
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
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "AttestationClientToken" }),
  ),
);

export type AttestationClientToken = typeof AttestationClientToken.Type;

export const PageToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4095),
    schemaPattern_8.annotate({ identifier: "PageToken" }),
  ),
);

export type PageToken = typeof PageToken.Type;

export const BillingFeature = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RI_SHARING"),
    Literal("RI_SHARING_HISTORY"),
    Literal("CREDIT_SHARING"),
    Literal("CREDIT_SHARING_HISTORY"),
    Literal("CREDIT_LEVEL_SHARING"),
    Literal("BILLING_ALERTS"),
    Literal("CREDIT_PREFERENCE_OPTIONS"),
    Literal("BENEFIT_LEVEL_SHARING"),
  ]).annotate({ identifier: "BillingFeature" }),
);

export type BillingFeature = typeof BillingFeature.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const BillingMonth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(7).annotate({ identifier: "BillingMonth" }),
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
  Struct({
    description: Schema_String,
    amount: optionalKey(Schema_String),
    chargeType: optionalKey(Schema_String),
  }).annotate({ identifier: "AdditionalCharge" }),
);

export type AdditionalCharge = typeof AdditionalCharge.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_11.annotate({ identifier: "ResourceArn" })),
);

export type ResourceArn = typeof ResourceArn.Type;

export const BillingViewSegmentTimeRange = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      beginDateInclusive: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endDateExclusive: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "BillingViewSegmentTimeRange" }),
);

export type BillingViewSegmentTimeRange =
  typeof BillingViewSegmentTimeRange.Type;

export const ActiveTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Union([
    Literal("PRIMARY"),
    Literal("BILLING_GROUP"),
    Literal("CUSTOM"),
    Literal("BILLING_TRANSFER"),
    Literal("BILLING_TRANSFER_SHOWBACK"),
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
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "PromoCode" }),
  ),
);

export type PromoCode = typeof PromoCode.Type;

export const CreditId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_13.annotate({ identifier: "CreditId" }),
  ),
);

export type CreditId = typeof CreditId.Type;

export const DecimalAmountString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_15.annotate({ identifier: "DecimalAmountString" }),
  ),
);

export type DecimalAmountString = typeof DecimalAmountString.Type;

export const ResourceTagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ResourceTagKey" }),
  ),
);

export type ResourceTagKey = typeof ResourceTagKey.Type;

export const FieldName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(100).annotate({ identifier: "FieldName" }),
  ),
);

export type FieldName = typeof FieldName.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    beginDateInclusive: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endDateInclusive: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const ResourceTagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "ResourceTagValue" }),
  ),
);

export type ResourceTagValue = typeof ResourceTagValue.Type;

export const SensitiveString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "SensitiveString" }),
  ),
);

export type SensitiveString = typeof SensitiveString.Type;

export const SensitiveEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinCodePoints(3),
    isMaxCodePoints(256),
    schemaPattern_16.annotate({ identifier: "SensitiveEmail" }),
  ),
);

export type SensitiveEmail = typeof SensitiveEmail.Type;

export const BillingFeatureFilterName = /* @__PURE__ */ initializeSchema(() =>
  Literal("PREFERENCE_KEY").annotate({
    identifier: "BillingFeatureFilterName",
  }),
);

export type BillingFeatureFilterName = typeof BillingFeatureFilterName.Type;

export const BillingFeatureFilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100),
    schemaPattern_17.annotate({ identifier: "BillingFeatureFilterValue" }),
  ),
);

export type BillingFeatureFilterValue = typeof BillingFeatureFilterValue.Type;

export const PreferenceKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2148),
    schemaPattern_18.annotate({ identifier: "PreferenceKey" }),
  ),
);

export type PreferenceKey = typeof PreferenceKey.Type;

export const PreferenceValue = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "PreferenceValue",
  }),
);

export type PreferenceValue = typeof PreferenceValue.Type;

export const AccountName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50).annotate({ identifier: "AccountName" }),
  ),
);

export type AccountName = typeof AccountName.Type;

export const BillingPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    year: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(2005).annotate({
        expected: "a value greater than or equal to 2005",
      }),
      isLessThanOrEqualTo(2120).annotate({
        expected: "a value less than or equal to 2120",
      }),
    ),
    month: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(12).annotate({
        expected: "a value less than or equal to 12",
      }),
    ),
  }).annotate({ identifier: "BillingPeriod" }),
);

export type BillingPeriod = typeof BillingPeriod.Type;

export const ProductName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ProductName" }),
  ),
);

export type ProductName = typeof ProductName.Type;

export const ApplicationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BEFORE_CROSS_SERVICE_DISCOUNTS"),
    Literal("AFTER_DISCOUNTS"),
  ]).annotate({ identifier: "ApplicationType" }),
);

export type ApplicationType = typeof ApplicationType.Type;

export const CreditSharingType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DEFAULT"),
    Literal("DISABLED"),
    Literal("CUSTOM"),
    Literal("COST_CATEGORY_RULE"),
  ]).annotate({ identifier: "CreditSharingType" }),
);

export type CreditSharingType = typeof CreditSharingType.Type;

export const CreditStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "CreditStatus",
  }),
);

export type CreditStatus = typeof CreditStatus.Type;

export const PurchaseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "PurchaseType" }),
  ),
);

export type PurchaseType = typeof PurchaseType.Type;

export const PricingPlanTier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tierMinimum: Schema_String,
    tierMaximum: optionalKey(Schema_String),
    baseCharge: Schema_String,
    additionalPercentageOfAggregateCharges: Schema_String,
    aggregateChargesAdjustment: Schema_String,
    incremental: Schema_Boolean,
    increment: optionalKey(Schema_String),
    incrementCharge: optionalKey(Schema_String),
  }).annotate({ identifier: "PricingPlanTier" }),
);

export type PricingPlanTier = typeof PricingPlanTier.Type;

export const BillingDomain = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BILLABLE"), Literal("PRO_FORMA")]).annotate({
    identifier: "BillingDomain",
  }),
);

export type BillingDomain = typeof BillingDomain.Type;

export const SearchOption = /* @__PURE__ */ initializeSchema(() =>
  Literal("STARTS_WITH").annotate({ identifier: "SearchOption" }),
);

export type SearchOption = typeof SearchOption.Type;

export const SearchValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_19.annotate({ identifier: "SearchValue" }),
  ),
);

export type SearchValue = typeof SearchValue.Type;

export const BusinessSupportTierCharge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tierDescription: Schema_String,
    tierRate: Schema_String,
    usageSlice: Schema_String,
    tierCharge: Schema_String,
    chargePeriodStartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    chargePeriodEndDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BusinessSupportTierCharge" }),
);

export type BusinessSupportTierCharge = typeof BusinessSupportTierCharge.Type;

export const BusinessSupportDiscount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    discountAmount: optionalKey(Schema_String),
    discountPercentage: optionalKey(Schema_String),
    discountType: optionalKey(Schema_String),
    discountSource: optionalKey(Schema_String),
  }).annotate({ identifier: "BusinessSupportDiscount" }),
);

export type BusinessSupportDiscount = typeof BusinessSupportDiscount.Type;

export const BusinessSupportServiceSpend = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      contributingService: Schema_String,
      itemType: Schema_String,
      description: optionalKey(Schema_String),
      chargeAmount: Schema_String,
      currency: Schema_String,
    }).annotate({ identifier: "BusinessSupportServiceSpend" }),
);

export type BusinessSupportServiceSpend =
  typeof BusinessSupportServiceSpend.Type;

export const Interval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Union([
    Literal("Cross-Service"),
    Literal("Service-Specific"),
    Literal("Other"),
  ]).annotate({ identifier: "ContractType" }),
);

export type ContractType = typeof ContractType.Type;

export const AssociationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASSOCIATED"), Literal("NOT_ASSOCIATED")]).annotate({
    identifier: "AssociationStatus",
  }),
);

export type AssociationStatus = typeof AssociationStatus.Type;

export const InvestmentAttestationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PENDING_REVIEW"),
      Literal("PENDING_C_LEVEL_APPROVAL"),
      Literal("PENDING_CANCELLATION"),
      Literal("REJECTED"),
      Literal("CANCELLED"),
      Literal("DISBURSED"),
    ]).annotate({ identifier: "InvestmentAttestationStatus" }),
);

export type InvestmentAttestationStatus =
  typeof InvestmentAttestationStatus.Type;

export const RejectionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300).annotate({ identifier: "RejectionReason" }),
  ),
);

export type RejectionReason = typeof RejectionReason.Type;

export const InvestmentType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MILESTONE_BASED"), Literal("OUTCOME_BASED")]).annotate({
    identifier: "InvestmentType",
  }),
);

export type InvestmentType = typeof InvestmentType.Type;

export const EnterpriseSupportTimePeriod = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      beginDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "EnterpriseSupportTimePeriod" }),
);

export type EnterpriseSupportTimePeriod =
  typeof EnterpriseSupportTimePeriod.Type;

export const ServiceLevelAccountUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceCode: optionalKey(Schema_String),
    totalSupportEligibleSpend: optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceLevelAccountUsage" }),
);

export type ServiceLevelAccountUsage = typeof ServiceLevelAccountUsage.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Literal("LINKED_ACCOUNT").annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_20.annotate({ identifier: "Value" }),
  ),
);

export type Value = typeof Value.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_20.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const CostCategoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_21.annotate({ identifier: "CostCategoryName" }),
  ),
);

export type CostCategoryName = typeof CostCategoryName.Type;

export const AttestationQuantity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attestationVolume: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_22,
    ),
    attestationUnit: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }).annotate({ identifier: "AttestationQuantity" }),
);

export type AttestationQuantity = typeof AttestationQuantity.Type;

export const BillingViewStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HEALTHY"),
    Literal("UNHEALTHY"),
    Literal("CREATING"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "BillingViewStatus" }),
);

export type BillingViewStatus = typeof BillingViewStatus.Type;

export const BillingViewStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SOURCE_VIEW_UNHEALTHY"),
    Literal("SOURCE_VIEW_UPDATING"),
    Literal("SOURCE_VIEW_ACCESS_DENIED"),
    Literal("SOURCE_VIEW_NOT_FOUND"),
    Literal("CYCLIC_DEPENDENCY"),
    Literal("SOURCE_VIEW_DEPTH_EXCEEDED"),
    Literal("AGGREGATE_SOURCE"),
    Literal("VIEW_OWNER_NOT_MANAGEMENT_ACCOUNT"),
  ]).annotate({ identifier: "BillingViewStatusReason" }),
);

export type BillingViewStatusReason = typeof BillingViewStatusReason.Type;

export const ContractRestriction = /* @__PURE__ */ initializeSchema(() =>
  Literal("ATTESTATION_SELF_SERVICE_BLOCKED").annotate({
    identifier: "ContractRestriction",
  }),
);

export type ContractRestriction = typeof ContractRestriction.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_23.annotate({ identifier: "CurrencyCode" }),
  ),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const CurrencyAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_24.annotate({ identifier: "CurrencyAmount" }),
  ),
);

export type CurrencyAmount = typeof CurrencyAmount.Type;

export const MultiplierType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PERCENTAGE"), Literal("CURRENCY_AMOUNT")]).annotate({
    identifier: "MultiplierType",
  }),
);

export type MultiplierType = typeof MultiplierType.Type;

export const DisassociateContractRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      contractArn: ArnString,
    }),
);

export type DisassociateContractRequest =
  typeof DisassociateContractRequest.Type;

export const GetContractInformationRequest = DisassociateContractRequest;

export type GetContractInformationRequest =
  typeof GetContractInformationRequest.Type;

export const AssociateContractRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contractArn: ArnString,
    contractDocumentId: ContractDocumentId,
  }),
);

export type AssociateContractRequest = typeof AssociateContractRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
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
    Struct({
      arn: BillingViewArn,
      sourceViews: Schema_Array(BillingViewArn).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }),
);

export type AssociateSourceViewsRequest =
  typeof AssociateSourceViewsRequest.Type;

export const AssociateSourceViewsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: BillingViewArn,
    }),
);

export type AssociateSourceViewsResponse =
  typeof AssociateSourceViewsResponse.Type;

export const CreateBillingViewResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: BillingViewArn,
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreateBillingViewResponse = typeof CreateBillingViewResponse.Type;

export const DeleteBillingViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: BillingViewArn,
    force: optionalKey(Schema_Boolean.annotate({ default: false })),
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
  Struct({
    arn: BillingViewArn,
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdateBillingViewResponse = typeof UpdateBillingViewResponse.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      attestationId: IdentifierString,
    }),
  );

export type CreateContractualInvestmentAttestationResponse =
  typeof CreateContractualInvestmentAttestationResponse.Type;

export const CancelContractualInvestmentAttestationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      attestationId: IdentifierString,
      contractArn: ArnString,
      reason: CancellationReason,
    }),
  );

export type CancelContractualInvestmentAttestationRequest =
  typeof CancelContractualInvestmentAttestationRequest.Type;

export const ListContractsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(PageToken),
    maxResults: optionalKey(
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

export type ListContractsRequest = typeof ListContractsRequest.Type;

export const ListContractualInvestmentAttestationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      contractArn: ArnString,
      investmentSummaryId: optionalKey(IdentifierString),
      nextToken: optionalKey(PageToken),
      maxResults: optionalKey(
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

export type ListContractualInvestmentAttestationsRequest =
  typeof ListContractualInvestmentAttestationsRequest.Type;

export const ListContractualInvestmentSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      contractArn: ArnString,
      nextToken: optionalKey(PageToken),
      maxResults: optionalKey(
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

export type ListContractualInvestmentSummariesRequest =
  typeof ListContractualInvestmentSummariesRequest.Type;

export const ListContractualInvestmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      contractArn: ArnString,
      investmentSummaryId: IdentifierString,
      nextToken: optionalKey(PageToken),
      maxResults: optionalKey(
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

export type ListContractualInvestmentsRequest =
  typeof ListContractualInvestmentsRequest.Type;

export const ListSourceViewsForBillingViewRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: BillingViewArn,
      maxResults: optionalKey(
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
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListSourceViewsForBillingViewRequest =
  typeof ListSourceViewsForBillingViewRequest.Type;

export const ListSourceViewsForBillingViewResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sourceViews: Schema_Array(BillingViewArn).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListSourceViewsForBillingViewResponse =
  typeof ListSourceViewsForBillingViewResponse.Type;

export const GetCreditAllocationHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountId: AccountId,
      creditId: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      startDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endDate: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      nextToken: optionalKey(PageToken),
      maxResults: optionalKey(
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

export type GetCreditAllocationHistoryRequest =
  typeof GetCreditAllocationHistoryRequest.Type;

export const ContractAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: AccountId,
    isGdn: Schema_Boolean,
  }).annotate({ identifier: "ContractAccount" }),
);

export type ContractAccount = typeof ContractAccount.Type;

export const ChargeAccount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: AccountId,
    chargePercentage: Schema_String,
  }).annotate({ identifier: "ChargeAccount" }),
);

export type ChargeAccount = typeof ChargeAccount.Type;

export const BusinessSupportSubscriptionContract =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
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
    Struct({
      billingMonth: EnterpriseSupportBillingMonth,
      accountId: optionalKey(AccountId),
      maxResults: optionalKey(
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
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListEnterpriseSupportLinkedAccountChargesRequest =
  typeof ListEnterpriseSupportLinkedAccountChargesRequest.Type;

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: ResourceArn,
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: ResourceArn,
    policy: optionalKey(Schema_String),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const ListTagsForResourceRequest = GetResourcePolicyRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListBillingViewSegmentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      timeRange: optionalKey(BillingViewSegmentTimeRange),
      arn: optionalKey(BillingViewArn),
      maxResults: optionalKey(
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
      nextToken: optionalKey(PageToken),
    }),
);

export type ListBillingViewSegmentsRequest =
  typeof ListBillingViewSegmentsRequest.Type;

export const ListBusinessSupportAccountChargesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      billingMonth: BusinessSupportBillingMonth,
      accountId: optionalKey(AccountId),
      maxResults: optionalKey(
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
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListBusinessSupportAccountChargesRequest =
  typeof ListBusinessSupportAccountChargesRequest.Type;

export const ListBusinessSupportSubscriptionHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      billingMonth: optionalKey(BusinessSupportBillingMonth),
      accountId: optionalKey(AccountId),
      startDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      endDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      maxResults: optionalKey(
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
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListBusinessSupportSubscriptionHistoryRequest =
  typeof ListBusinessSupportSubscriptionHistoryRequest.Type;

export const RedeemCreditsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    promoCode: PromoCode,
  }),
);

export type RedeemCreditsRequest = typeof RedeemCreditsRequest.Type;

export const TransferCreditRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creditId: CreditId,
    destinationAccountId: AccountId,
    clientToken: optionalKey(ClientToken),
    dryRun: optionalKey(Schema_Boolean),
  }),
);

export type TransferCreditRequest = typeof TransferCreditRequest.Type;

export const TransferCreditResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceCreditId: CreditId,
    newCreditId: optionalKey(CreditId),
    destinationAccountId: AccountId,
    amount: DecimalAmountString,
    dryRun: Schema_Boolean,
  }),
);

export type TransferCreditResponse = typeof TransferCreditResponse.Type;

export const SplitPortion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amount: DecimalAmountString,
    description: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
    ),
  }).annotate({ identifier: "SplitPortion" }),
);

export type SplitPortion = typeof SplitPortion.Type;

export const ChildCredit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creditId: optionalKey(CreditId),
    amount: DecimalAmountString,
  }).annotate({ identifier: "ChildCredit" }),
);

export type ChildCredit = typeof ChildCredit.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: ResourceArn,
    resourceTagKeys: Schema_Array(ResourceTagKey).check(
      isMinLength(0),
      isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: FieldName,
    message: ErrorMessage,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: ResourceTagKey,
    value: optionalKey(ResourceTagValue),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const LegalEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    legalEntityName: SensitiveString,
  }).annotate({ identifier: "LegalEntity" }),
);

export type LegalEntity = typeof LegalEntity.Type;

export const ApproverDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: SensitiveString,
    title: SensitiveString,
    email: SensitiveEmail,
  }).annotate({ identifier: "ApproverDetails" }),
);

export type ApproverDetails = typeof ApproverDetails.Type;

export const AdditionalRecipient = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    email: SensitiveEmail,
  }).annotate({ identifier: "AdditionalRecipient" }),
);

export type AdditionalRecipient = typeof AdditionalRecipient.Type;

export const BillingFeatureFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(BillingFeatureFilterName),
    value: optionalKey(
      Schema_Array(BillingFeatureFilterValue).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "BillingFeatureFilter" }),
);

export type BillingFeatureFilter = typeof BillingFeatureFilter.Type;

export const BillingPreferenceForKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: PreferenceKey,
    value: PreferenceValue,
  }).annotate({ identifier: "BillingPreferenceForKey" }),
);

export type BillingPreferenceForKey = typeof BillingPreferenceForKey.Type;

export const BillingPreferenceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    feature: BillingFeature,
    key: PreferenceKey,
    value: PreferenceValue,
    accountName: optionalKey(AccountName),
    accountId: optionalKey(AccountId),
    billingPeriod: optionalKey(BillingPeriod),
  }).annotate({ identifier: "BillingPreferenceSummary" }),
);

export type BillingPreferenceSummary = typeof BillingPreferenceSummary.Type;

export const PricingPlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pricingPlanId: optionalKey(Schema_String),
    name: optionalKey(Schema_String),
    description: optionalKey(Schema_String),
    startDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    planDiscountPercent: optionalKey(Schema_String),
    discountAppliesToMinimumCharge: optionalKey(Schema_Boolean),
    minimumCharge: optionalKey(Schema_String),
    tiered: optionalKey(Schema_String),
    tiers: Schema_Array(PricingPlanTier).check(isMaxLength(20)),
  }).annotate({ identifier: "PricingPlan" }),
);

export type PricingPlan = typeof PricingPlan.Type;

export const BillingViewSegmentsListElement = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domain: optionalKey(BillingDomain),
      timeRange: optionalKey(BillingViewSegmentTimeRange),
      billingTransferAccountId: optionalKey(AccountId),
      managementAccountId: optionalKey(AccountId),
      billingGroupPrimaryAccountId: optionalKey(AccountId),
    }).annotate({ identifier: "BillingViewSegmentsListElement" }),
);

export type BillingViewSegmentsListElement =
  typeof BillingViewSegmentsListElement.Type;

export const StringSearch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    searchOption: SearchOption,
    searchValue: SearchValue,
  }).annotate({ identifier: "StringSearch" }),
);

export type StringSearch = typeof StringSearch.Type;

export const BusinessSupportAccountCharge = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountId: AccountId,
      supportPlanName: Schema_String,
      totalCharge: Schema_String,
      totalUsageBasis: Schema_String,
      tierCharges: optionalKey(
        Schema_Array(BusinessSupportTierCharge).check(isMaxLength(20)),
      ),
      supportDiscount: optionalKey(BusinessSupportDiscount),
      supportEligibleSpendByService: optionalKey(
        Schema_Array(BusinessSupportServiceSpend).check(isMaxLength(50)),
      ),
    }).annotate({ identifier: "BusinessSupportAccountCharge" }),
);

export type BusinessSupportAccountCharge =
  typeof BusinessSupportAccountCharge.Type;

export const ContractSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contractArn: ArnString,
    contractTerm: Interval,
    contractType: optionalKey(ContractType),
    associationStatus: AssociationStatus,
    lastUpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ContractSummary" }),
);

export type ContractSummary = typeof ContractSummary.Type;

export const LinkedAccountCharge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: AccountId,
    payerAccountId: AccountId,
    accountType: optionalKey(Schema_String),
    billableSeconds: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    totalSeconds: Schema_Number.annotate({ format: "int64" }).check(isInt()),
    totalSupportEligibleSpend: Schema_String,
    proratedTotalSupportEligibleSpend: Schema_String,
    linkedTimePeriods: optionalKey(
      Schema_Array(EnterpriseSupportTimePeriod).check(isMaxLength(500)),
    ),
    subscriptionTimePeriods: optionalKey(
      Schema_Array(EnterpriseSupportTimePeriod).check(isMaxLength(500)),
    ),
    totalSupportEligibleReservedInstanceSpend: optionalKey(Schema_String),
    totalSupportEligibleSavingsPlanSpend: optionalKey(Schema_String),
    supportEligibleSpendByService: optionalKey(
      Schema_Array(ServiceLevelAccountUsage).check(isMaxLength(200)),
    ),
  }).annotate({ identifier: "LinkedAccountCharge" }),
);

export type LinkedAccountCharge = typeof LinkedAccountCharge.Type;

export const DimensionValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Dimension,
    values: Schema_Array(Value).check(isMinLength(1), isMaxLength(200)),
  }).annotate({ identifier: "DimensionValues" }),
);

export type DimensionValues = typeof DimensionValues.Type;

export const TagValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: TagKey,
    values: Schema_Array(Value).check(isMinLength(1), isMaxLength(200)),
  }).annotate({ identifier: "TagValues" }),
);

export type TagValues = typeof TagValues.Type;

export const CostCategoryValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: CostCategoryName,
    values: Schema_Array(Value).check(isMinLength(1), isMaxLength(200)),
  }).annotate({ identifier: "CostCategoryValues" }),
);

export type CostCategoryValues = typeof CostCategoryValues.Type;

export const BillingViewHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: optionalKey(BillingViewStatus),
    statusReasons: optionalKey(Schema_Array(BillingViewStatusReason)),
  }).annotate({ identifier: "BillingViewHealthStatus" }),
);

export type BillingViewHealthStatus = typeof BillingViewHealthStatus.Type;

export const Amount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currencyCode: CurrencyCode,
    currencyAmount: CurrencyAmount,
  }).annotate({ identifier: "Amount" }),
);

export type Amount = typeof Amount.Type;

export const InvestmentMultiplier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
      schemaPattern_22,
    ),
    investmentAttestationInputUnit: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1000),
    ),
    multiplierType: MultiplierType,
  }).annotate({ identifier: "InvestmentMultiplier" }),
);

export type InvestmentMultiplier = typeof InvestmentMultiplier.Type;

export const ListBusinessSupportSubscriptionHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subscriptionContracts: Schema_Array(
        BusinessSupportSubscriptionContract,
      ).check(isMaxLength(1000)),
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListBusinessSupportSubscriptionHistoryResponse =
  typeof ListBusinessSupportSubscriptionHistoryResponse.Type;

export const SplitCreditRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creditId: CreditId,
    portions: Schema_Array(SplitPortion).check(isMinLength(2), isMaxLength(99)),
    clientToken: optionalKey(ClientToken),
    dryRun: optionalKey(Schema_Boolean),
  }),
);

export type SplitCreditRequest = typeof SplitCreditRequest.Type;

export const SplitCreditResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    parentCreditId: CreditId,
    childCredits: Schema_Array(ChildCredit).check(
      isMinLength(2),
      isMaxLength(99),
    ),
    dryRun: Schema_Boolean,
  }),
);

export type SplitCreditResponse = typeof SplitCreditResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: ErrorMessage,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceTags: optionalKey(
        Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: ResourceArn,
    resourceTags: Schema_Array(ResourceTag).check(
      isMinLength(0),
      isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PrivatePricingAddendum = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contractArn: ArnString,
    contractTerm: Interval,
    eligiblePayerAccounts: Schema_Array(AccountId).check(isMaxLength(100)),
    investmentAccounts: Schema_Array(AccountId).check(isMaxLength(100)),
    legalEntities: Schema_Array(LegalEntity).check(isMaxLength(10)),
    contractRestrictions: optionalKey(
      Schema_Array(ContractRestriction).check(isMaxLength(10)),
    ),
  }).annotate({ identifier: "PrivatePricingAddendum" }),
);

export type PrivatePricingAddendum = typeof PrivatePricingAddendum.Type;

export const GetBillingPreferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(PageToken),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      features: Schema_Array(BillingFeature).check(
        isMinLength(1),
        isMaxLength(1),
      ),
      filters: optionalKey(
        Schema_Array(BillingFeatureFilter).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    }),
);

export type GetBillingPreferencesRequest =
  typeof GetBillingPreferencesRequest.Type;

export const UpdateBillingPreferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      feature: BillingFeature,
      billingPreferencesPerKey: Schema_Array(BillingPreferenceForKey).check(
        isMinLength(1),
      ),
    }),
);

export type UpdateBillingPreferencesRequest =
  typeof UpdateBillingPreferencesRequest.Type;

export const GetBillingPreferencesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      billingPreferences: Schema_Array(BillingPreferenceSummary),
      nextToken: optionalKey(PageToken),
    }),
);

export type GetBillingPreferencesResponse =
  typeof GetBillingPreferencesResponse.Type;

export const GetEnterpriseSupportChargeSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      isContractActive: optionalKey(Schema_Boolean),
      supportAllocationMethod: Schema_String,
      supportReservedInstanceAmortizationStartDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      supportReservedInstanceTreatmentMethod: optionalKey(Schema_String),
      supportSavingsPlansAmortizationStartDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      supportSavingsPlansTreatmentMethod: optionalKey(Schema_String),
      supportProrateStartDate: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      contractPayerAccountIds: Schema_Array(ContractAccount).check(
        isMaxLength(2000),
      ),
      chargedPayerAccountIds: Schema_Array(ChargeAccount).check(
        isMaxLength(1000),
      ),
      additionalSupportCharge: optionalKey(
        Schema_Array(AdditionalCharge).check(isMaxLength(50)),
      ),
      additionalSupportEligibleUsageSpend: optionalKey(
        Schema_Array(AdditionalCharge).check(isMaxLength(50)),
      ),
      pricingPlans: Schema_Array(PricingPlan).check(isMaxLength(10)),
    }),
  );

export type GetEnterpriseSupportContractDetailsResponse =
  typeof GetEnterpriseSupportContractDetailsResponse.Type;

export const ListBillingViewSegmentsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(BillingViewSegmentsListElement),
      nextToken: optionalKey(PageToken),
    }),
);

export type ListBillingViewSegmentsResponse =
  typeof ListBillingViewSegmentsResponse.Type;

export const ListBillingViewsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    activeTimeRange: optionalKey(ActiveTimeRange),
    arns: optionalKey(
      Schema_Array(BillingViewArn).check(isMinLength(0), isMaxLength(10)),
    ),
    billingViewTypes: optionalKey(Schema_Array(BillingViewType)),
    names: optionalKey(
      Schema_Array(StringSearch).check(isMinLength(1), isMaxLength(1)),
    ),
    ownerAccountId: optionalKey(AccountId),
    sourceAccountId: optionalKey(AccountId),
    maxResults: optionalKey(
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
    nextToken: optionalKey(PageToken),
  }),
);

export type ListBillingViewsRequest = typeof ListBillingViewsRequest.Type;

export const ListBusinessSupportAccountChargesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      billingMonth: BusinessSupportBillingMonth,
      isEstimated: Schema_Boolean,
      totalSupportCharge: Schema_String,
      totalSupportEligibleSpend: Schema_String,
      accountCount: Schema_Number.annotate({ format: "int32" }).check(isInt()),
      accountCharges: Schema_Array(BusinessSupportAccountCharge).check(
        isMaxLength(100),
      ),
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListBusinessSupportAccountChargesResponse =
  typeof ListBusinessSupportAccountChargesResponse.Type;

export const ListContractsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(ContractSummary),
    nextToken: optionalKey(PageToken),
  }),
);

export type ListContractsResponse = typeof ListContractsResponse.Type;

export const ListEnterpriseSupportLinkedAccountChargesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      linkedAccount: Schema_Array(LinkedAccountCharge).check(isMaxLength(100)),
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListEnterpriseSupportLinkedAccountChargesResponse =
  typeof ListEnterpriseSupportLinkedAccountChargesResponse.Type;

export const Expression = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimensions: optionalKey(DimensionValues),
    tags: optionalKey(TagValues),
    costCategories: optionalKey(CostCategoryValues),
    timeRange: optionalKey(TimeRange),
  }).annotate({ identifier: "Expression" }),
);

export type Expression = typeof Expression.Type;

export const BillingViewListElement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(BillingViewArn),
    name: optionalKey(BillingViewName),
    description: optionalKey(BillingViewDescription),
    ownerAccountId: optionalKey(AccountId),
    sourceAccountId: optionalKey(AccountId),
    billingViewType: optionalKey(BillingViewType),
    healthStatus: optionalKey(BillingViewHealthStatus),
  }).annotate({ identifier: "BillingViewListElement" }),
);

export type BillingViewListElement = typeof BillingViewListElement.Type;

export const CreditAllocationHistoryEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      creditId: CreditId,
      creditAmount: Amount,
      description: optionalKey(Schema_String),
      accountId: AccountId,
      appliedServiceName: Schema_String,
      billingMonth: BillingMonth,
      isEstimatedBill: Schema_Boolean,
    }).annotate({ identifier: "CreditAllocationHistoryEntry" }),
);

export type CreditAllocationHistoryEntry =
  typeof CreditAllocationHistoryEntry.Type;

export const CreditData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    creditId: CreditId,
    accountId: AccountId,
    creditType: Schema_String,
    initialAmount: Amount,
    remainingAmount: Amount,
    estimatedAmount: optionalKey(Amount),
    applicableProductNames: optionalKey(
      Schema_Array(ProductName).check(isMaxLength(1000)),
    ),
    description: Schema_String,
    startDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    exhaustDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    applicationType: optionalKey(ApplicationType),
    shareableAccounts: optionalKey(Schema_Array(AccountId)),
    accountHasCreditSharingEnabled: optionalKey(Schema_Boolean),
    creditConsoleVisibility: optionalKey(Schema_String),
    creditSharingType: optionalKey(CreditSharingType),
    costCategoryArn: optionalKey(Schema_String),
    ruleName: optionalKey(Schema_String),
    creditStatus: optionalKey(CreditStatus),
    purchaseTypeApplications: optionalKey(
      Schema_Array(PurchaseType).check(isMaxLength(50)),
    ),
  }).annotate({ identifier: "CreditData" }),
);

export type CreditData = typeof CreditData.Type;

export const InvestmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    investmentSummaryId: IdentifierString,
    investmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(400)),
    investmentType: InvestmentType,
    maxAllowedInvestmentDisbursementValue: optionalKey(Amount),
  }).annotate({ identifier: "InvestmentSummary" }),
);

export type InvestmentSummary = typeof InvestmentSummary.Type;

export const AttestationValue = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        attestationAmount: Amount,
      }).annotate({ title: "attestationAmount" }),
      Struct({
        attestationQuantities: Schema_Array(AttestationQuantity).check(
          isMaxLength(50),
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
  Struct({
    accountId: AccountId,
    investmentAmount: Amount,
  }).annotate({ identifier: "InvestmentDistribution" }),
);

export type InvestmentDistribution = typeof InvestmentDistribution.Type;

export const MilestoneBasedInvestment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    investmentId: IdentifierString,
    investmentValue: Amount,
    investmentDisbursedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "MilestoneBasedInvestment" }),
);

export type MilestoneBasedInvestment = typeof MilestoneBasedInvestment.Type;

export const InvestmentRestriction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amount: Amount,
  }).annotate({ identifier: "InvestmentRestriction" }),
);

export type InvestmentRestriction = typeof InvestmentRestriction.Type;

export const ContractDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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
  Struct({
    name: BillingViewName,
    description: optionalKey(BillingViewDescription),
    sourceViews: Schema_Array(BillingViewArn).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    dataFilterExpression: optionalKey(Expression),
    clientToken: optionalKey(ClientToken),
    resourceTags: optionalKey(
      Schema_Array(ResourceTag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateBillingViewRequest = typeof CreateBillingViewRequest.Type;

export const UpdateBillingViewRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: BillingViewArn,
    name: optionalKey(BillingViewName),
    description: optionalKey(BillingViewDescription),
    dataFilterExpression: optionalKey(Expression),
  }),
);

export type UpdateBillingViewRequest = typeof UpdateBillingViewRequest.Type;

export const BillingViewElement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(BillingViewArn),
    name: optionalKey(BillingViewName),
    description: optionalKey(BillingViewDescription),
    billingViewType: optionalKey(BillingViewType),
    ownerAccountId: optionalKey(AccountId),
    sourceAccountId: optionalKey(AccountId),
    dataFilterExpression: optionalKey(Expression),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    derivedViewCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    sourceViewCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    viewDefinitionLastUpdatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    healthStatus: optionalKey(BillingViewHealthStatus),
  }).annotate({ identifier: "BillingViewElement" }),
);

export type BillingViewElement = typeof BillingViewElement.Type;

export const ListBillingViewsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    billingViews: Schema_Array(BillingViewListElement),
    nextToken: optionalKey(PageToken),
  }),
);

export type ListBillingViewsResponse = typeof ListBillingViewsResponse.Type;

export const GetCreditAllocationHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      creditAllocationHistoryList: optionalKey(
        Schema_Array(CreditAllocationHistoryEntry),
      ),
      partialResults: Schema_Boolean,
      failedMonths: optionalKey(Schema_Array(BillingMonth)),
      nextToken: optionalKey(PageToken),
    }),
  );

export type GetCreditAllocationHistoryResponse =
  typeof GetCreditAllocationHistoryResponse.Type;

export const GetCreditsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credits: optionalKey(Schema_Array(CreditData)),
  }),
);

export type GetCreditsResponse = typeof GetCreditsResponse.Type;

export const ListContractualInvestmentSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(InvestmentSummary),
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListContractualInvestmentSummariesResponse =
  typeof ListContractualInvestmentSummariesResponse.Type;

export const AttestationDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attestationValue: AttestationValue,
    investmentDistributions: optionalKey(
      Schema_Array(InvestmentDistribution).check(isMaxLength(200)),
    ),
  }).annotate({ identifier: "AttestationDetails" }),
);

export type AttestationDetails = typeof AttestationDetails.Type;

export const InvestmentAttestation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attestationId: IdentifierString,
    investmentName: Schema_String.check(isMinLength(1), isMaxCodePoints(400)),
    outcomeDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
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
    investmentDisbursedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    attestedValue: optionalKey(Amount),
    investmentDistributions: optionalKey(
      Schema_Array(InvestmentDistribution).check(isMaxLength(200)),
    ),
    rejectionReasons: optionalKey(
      Schema_Array(RejectionReason).check(isMaxLength(30)),
    ),
    isCancellable: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "InvestmentAttestation" }),
);

export type InvestmentAttestation = typeof InvestmentAttestation.Type;

export const OutcomeBasedInvestment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    investmentId: IdentifierString,
    outcomeDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
    attestationWindow: Interval,
    investmentRestrictions: optionalKey(
      Schema_Array(InvestmentRestriction).check(isMaxLength(10)),
    ),
    investmentMultipliers: optionalKey(
      Schema_Array(InvestmentMultiplier).check(isMaxLength(200)),
    ),
    disbursedValue: Amount,
  }).annotate({ identifier: "OutcomeBasedInvestment" }),
);

export type OutcomeBasedInvestment = typeof OutcomeBasedInvestment.Type;

export const GetContractInformationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      contract: ContractDetails,
    }),
);

export type GetContractInformationResponse =
  typeof GetContractInformationResponse.Type;

export const GetBillingViewResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    billingView: BillingViewElement,
  }),
);

export type GetBillingViewResponse = typeof GetBillingViewResponse.Type;

export const CreateContractualInvestmentAttestationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      contractArn: ArnString,
      investmentSummaryId: IdentifierString,
      investmentId: IdentifierString,
      contractDocumentId: ContractDocumentId,
      approverDetails: ApproverDetails,
      investmentDisbursedAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      attestationDetails: AttestationDetails,
      additionalRecipients: optionalKey(
        Schema_Array(AdditionalRecipient).check(isMaxLength(10)),
      ),
      clientToken: optionalKey(AttestationClientToken),
    }),
  );

export type CreateContractualInvestmentAttestationRequest =
  typeof CreateContractualInvestmentAttestationRequest.Type;

export const ListContractualInvestmentAttestationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(InvestmentAttestation),
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListContractualInvestmentAttestationsResponse =
  typeof ListContractualInvestmentAttestationsResponse.Type;

export const Investment = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        milestoneBasedInvestment: MilestoneBasedInvestment,
      }).annotate({ title: "milestoneBasedInvestment" }),
      Struct({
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
    Struct({
      items: Schema_Array(Investment),
      nextToken: optionalKey(PageToken),
    }),
  );

export type ListContractualInvestmentsResponse =
  typeof ListContractualInvestmentsResponse.Type;
