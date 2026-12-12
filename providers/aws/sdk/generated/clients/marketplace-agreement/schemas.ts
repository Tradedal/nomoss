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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_/-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^acr-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^pr-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]*(\\.[0-9]{0,8})?$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ar-[A-Za-z0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(at-|ap-)[A-Za-z0-9]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(.)+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=_-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ch-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ba-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+=;,.@\\-_]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,64}$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,50}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z:]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=.:_-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z_]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9.,+:/_-]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^P([1-9]\\d{0,6}D)$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([-+]?)P(?:([-+]?[0-9]+)D)?(T(?:([-+]?[0-9]+)H)?(?:([-+]?[0-9]+)M)?(?:([-+]?[0-9]+)(?:[.,]([0-9]{0,9}))?S)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(100(\\.0{1,2})?|[1-9]\\d?(\\.\\d{1,2})?|0(\\.\\d{1,2})?)$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^P(\\d{1,4}M|\\d{1,4}D)$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(100(\\.0{1,2})?|[1-9]\\d?(\\.\\d{1,2})?|0\\.(0[1-9]|[1-9]\\d?))$",
      "u",
    ),
  ),
);

export const AgreementId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "AgreementId" }),
  ),
);

export type AgreementId = typeof Schema_String.Type;

export const AgreementCancellationRequestId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2.annotate({
        identifier: "AgreementCancellationRequestId",
      }),
    ),
);

export type AgreementCancellationRequestId = typeof Schema_String.Type;

export const AgreementCancellationRequestStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PENDING_APPROVAL"),
      Schema_Literal("APPROVED"),
      Schema_Literal("REJECTED"),
      Schema_Literal("CANCELLED"),
      Schema_Literal("VALIDATION_FAILED"),
    ]).annotate({ identifier: "AgreementCancellationRequestStatus" }),
  );

export type AgreementCancellationRequestStatus =
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "CANCELLED"
  | "VALIDATION_FAILED";

export const AgreementCancellationRequestReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("INCORRECT_TERMS_ACCEPTED"),
      Schema_Literal("REPLACING_AGREEMENT"),
      Schema_Literal("TEST_AGREEMENT"),
      Schema_Literal("ALTERNATIVE_PROCUREMENT_CHANNEL"),
      Schema_Literal("PRODUCT_DISCONTINUED"),
      Schema_Literal("UNINTENDED_RENEWAL"),
      Schema_Literal("BUYER_DISSATISFACTION"),
      Schema_Literal("OTHER"),
    ]).annotate({ identifier: "AgreementCancellationRequestReasonCode" }),
  );

export type AgreementCancellationRequestReasonCode =
  | "INCORRECT_TERMS_ACCEPTED"
  | "REPLACING_AGREEMENT"
  | "TEST_AGREEMENT"
  | "ALTERNATIVE_PROCUREMENT_CHANNEL"
  | "PRODUCT_DISCONTINUED"
  | "UNINTENDED_RENEWAL"
  | "BUYER_DISSATISFACTION"
  | "OTHER";

export const AgreementCancellationRequestDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000).annotate({
        identifier: "AgreementCancellationRequestDescription",
      }),
    ),
  );

export type AgreementCancellationRequestDescription = typeof Schema_String.Type;

export const RequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "RequestId" }),
  ),
);

export type RequestId = typeof Schema_String.Type;

export const ExceptionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ExceptionMessage" }),
  ),
);

export type ExceptionMessage = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MISSING_BILLING_ADJUSTMENTS"),
    Schema_Literal("BILLING_ADJUSTMENTS_LIMIT_EXCEEDED"),
    Schema_Literal("MISSING_INVOICE_ID"),
    Schema_Literal("INVALID_ADJUSTMENT_AMOUNT"),
    Schema_Literal("MISSING_ADJUSTMENT_AMOUNT"),
    Schema_Literal("INVALID_REASON_CODE"),
    Schema_Literal("MISSING_REASON_CODE"),
    Schema_Literal("MISSING_DESCRIPTION"),
    Schema_Literal("INVALID_INVOICE_ADJUSTMENT_PERIOD"),
    Schema_Literal("INVALID_CURRENCY_CODE"),
    Schema_Literal("MISSING_CURRENCY_CODE"),
    Schema_Literal("EXCEEDED_MAXIMUM_ADJUSTMENT_AMOUNT"),
    Schema_Literal("MISSING_BILLING_ADJUSTMENT_REQUEST_ENTRY"),
    Schema_Literal("MULTIPLE_AGREEMENT_IDS"),
    Schema_Literal("INVALID_AGREEMENT_CANCELLATION_REQUEST_ID"),
    Schema_Literal("MISSING_AGREEMENT_CANCELLATION_REQUEST_ID"),
    Schema_Literal("MISSING_REASON"),
    Schema_Literal("INVALID_REASON"),
    Schema_Literal("INVALID_STATUS"),
    Schema_Literal("INVALID_AGREEMENT_ID"),
    Schema_Literal("MISSING_AGREEMENT_ID"),
    Schema_Literal("INVALID_CATALOG"),
    Schema_Literal("INVALID_FILTERS"),
    Schema_Literal("INVALID_FILTER_NAME"),
    Schema_Literal("MISSING_FILTER_NAME"),
    Schema_Literal("INVALID_FILTER_VALUES"),
    Schema_Literal("MISSING_FILTER_VALUES"),
    Schema_Literal("INVALID_SORT_BY"),
    Schema_Literal("INVALID_SORT_ORDER"),
    Schema_Literal("INVALID_NEXT_TOKEN"),
    Schema_Literal("INVALID_MAX_RESULTS"),
    Schema_Literal("INVALID_TERM_ID"),
    Schema_Literal("MISSING_TERM_ID"),
    Schema_Literal("MISSING_NAME"),
    Schema_Literal("INVALID_NAME"),
    Schema_Literal("INVALID_DESCRIPTION"),
    Schema_Literal("MISSING_CHARGE_AMOUNT"),
    Schema_Literal("INVALID_CHARGE_AMOUNT"),
    Schema_Literal("MISSING_PAYMENT_REQUEST_ID"),
    Schema_Literal("INVALID_PAYMENT_REQUEST_ID"),
    Schema_Literal("MISSING_PARTY_TYPE"),
    Schema_Literal("INVALID_PARTY_TYPE"),
    Schema_Literal("UNSUPPORTED_FILTERS"),
    Schema_Literal("INVALID_CLIENT_TOKEN"),
    Schema_Literal("INVALID_INTENT"),
    Schema_Literal("MISSING_INTENT"),
    Schema_Literal("INVALID_SOURCE_AGREEMENT_IDENTIFIER"),
    Schema_Literal("MISSING_SOURCE_AGREEMENT_IDENTIFIER"),
    Schema_Literal("INVALID_AGREEMENT_PROPOSAL_IDENTIFIER"),
    Schema_Literal("MISSING_AGREEMENT_PROPOSAL_IDENTIFIER"),
    Schema_Literal("INVALID_REQUESTED_TERMS"),
    Schema_Literal("MISSING_REQUESTED_TERMS"),
    Schema_Literal("INVALID_REQUESTED_TERM_ID"),
    Schema_Literal("MISSING_REQUESTED_TERM_ID"),
    Schema_Literal("INVALID_REQUESTED_TERM_CONFIGURATION"),
    Schema_Literal("MISSING_REQUESTED_TERM_CONFIGURATION"),
    Schema_Literal("INVALID_AGREEMENT_REQUEST_ID"),
    Schema_Literal("MISSING_AGREEMENT_REQUEST_ID"),
    Schema_Literal("INVALID_PURCHASE_ORDERS"),
    Schema_Literal("MISSING_PURCHASE_ORDERS"),
    Schema_Literal("INVALID_CHARGE_ID"),
    Schema_Literal("MISSING_CHARGE_ID"),
    Schema_Literal("INVALID_CHARGE_REVISION"),
    Schema_Literal("MISSING_CHARGE_REVISION"),
    Schema_Literal("INVALID_AGREEMENT_TYPE"),
    Schema_Literal("INVALID_PURCHASE_ORDER_REFERENCE"),
    Schema_Literal("INACTIVE_AGREEMENT"),
    Schema_Literal("SUPERSEDED_AGREEMENT_PROPOSAL"),
    Schema_Literal("EXPIRED_AGREEMENT_PROPOSAL"),
    Schema_Literal("MISSING_MANDATORY_TERMS"),
    Schema_Literal("INCOMPATIBLE_TERMS"),
    Schema_Literal("MISSING_USAGE_AGREEMENT"),
    Schema_Literal("INVALID_INCREMENTAL_CHARGE"),
    Schema_Literal("MISSING_ACCOUNT_ADDRESS"),
    Schema_Literal("UNSUPPORTED_ACTION"),
    Schema_Literal("INVALID_REJECTION_REASON"),
    Schema_Literal("INVALID_PAYMENT_REQUEST_STATUS"),
    Schema_Literal("OTHER"),
    Schema_Literal("DUPLICATE_CHARGES"),
    Schema_Literal("UNSUPPORTED_ACCOUNT_PLAN"),
    Schema_Literal("DUPLICATE_AGREEMENT_IN_ORGANIZATION"),
    Schema_Literal("MISSING_PURCHASE_ORDER_REFERENCE"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason =
  | "MISSING_BILLING_ADJUSTMENTS"
  | "BILLING_ADJUSTMENTS_LIMIT_EXCEEDED"
  | "MISSING_INVOICE_ID"
  | "INVALID_ADJUSTMENT_AMOUNT"
  | "MISSING_ADJUSTMENT_AMOUNT"
  | "INVALID_REASON_CODE"
  | "MISSING_REASON_CODE"
  | "MISSING_DESCRIPTION"
  | "INVALID_INVOICE_ADJUSTMENT_PERIOD"
  | "INVALID_CURRENCY_CODE"
  | "MISSING_CURRENCY_CODE"
  | "EXCEEDED_MAXIMUM_ADJUSTMENT_AMOUNT"
  | "MISSING_BILLING_ADJUSTMENT_REQUEST_ENTRY"
  | "MULTIPLE_AGREEMENT_IDS"
  | "INVALID_AGREEMENT_CANCELLATION_REQUEST_ID"
  | "MISSING_AGREEMENT_CANCELLATION_REQUEST_ID"
  | "MISSING_REASON"
  | "INVALID_REASON"
  | "INVALID_STATUS"
  | "INVALID_AGREEMENT_ID"
  | "MISSING_AGREEMENT_ID"
  | "INVALID_CATALOG"
  | "INVALID_FILTERS"
  | "INVALID_FILTER_NAME"
  | "MISSING_FILTER_NAME"
  | "INVALID_FILTER_VALUES"
  | "MISSING_FILTER_VALUES"
  | "INVALID_SORT_BY"
  | "INVALID_SORT_ORDER"
  | "INVALID_NEXT_TOKEN"
  | "INVALID_MAX_RESULTS"
  | "INVALID_TERM_ID"
  | "MISSING_TERM_ID"
  | "MISSING_NAME"
  | "INVALID_NAME"
  | "INVALID_DESCRIPTION"
  | "MISSING_CHARGE_AMOUNT"
  | "INVALID_CHARGE_AMOUNT"
  | "MISSING_PAYMENT_REQUEST_ID"
  | "INVALID_PAYMENT_REQUEST_ID"
  | "MISSING_PARTY_TYPE"
  | "INVALID_PARTY_TYPE"
  | "UNSUPPORTED_FILTERS"
  | "INVALID_CLIENT_TOKEN"
  | "INVALID_INTENT"
  | "MISSING_INTENT"
  | "INVALID_SOURCE_AGREEMENT_IDENTIFIER"
  | "MISSING_SOURCE_AGREEMENT_IDENTIFIER"
  | "INVALID_AGREEMENT_PROPOSAL_IDENTIFIER"
  | "MISSING_AGREEMENT_PROPOSAL_IDENTIFIER"
  | "INVALID_REQUESTED_TERMS"
  | "MISSING_REQUESTED_TERMS"
  | "INVALID_REQUESTED_TERM_ID"
  | "MISSING_REQUESTED_TERM_ID"
  | "INVALID_REQUESTED_TERM_CONFIGURATION"
  | "MISSING_REQUESTED_TERM_CONFIGURATION"
  | "INVALID_AGREEMENT_REQUEST_ID"
  | "MISSING_AGREEMENT_REQUEST_ID"
  | "INVALID_PURCHASE_ORDERS"
  | "MISSING_PURCHASE_ORDERS"
  | "INVALID_CHARGE_ID"
  | "MISSING_CHARGE_ID"
  | "INVALID_CHARGE_REVISION"
  | "MISSING_CHARGE_REVISION"
  | "INVALID_AGREEMENT_TYPE"
  | "INVALID_PURCHASE_ORDER_REFERENCE"
  | "INACTIVE_AGREEMENT"
  | "SUPERSEDED_AGREEMENT_PROPOSAL"
  | "EXPIRED_AGREEMENT_PROPOSAL"
  | "MISSING_MANDATORY_TERMS"
  | "INCOMPATIBLE_TERMS"
  | "MISSING_USAGE_AGREEMENT"
  | "INVALID_INCREMENTAL_CHARGE"
  | "MISSING_ACCOUNT_ADDRESS"
  | "UNSUPPORTED_ACTION"
  | "INVALID_REJECTION_REASON"
  | "INVALID_PAYMENT_REQUEST_STATUS"
  | "OTHER"
  | "DUPLICATE_CHARGES"
  | "UNSUPPORTED_ACCOUNT_PLAN"
  | "DUPLICATE_AGREEMENT_IN_ORGANIZATION"
  | "MISSING_PURCHASE_ORDER_REFERENCE";

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INVALID_ACCOUNT_STATE"),
      Schema_Literal("DENIED_BY_PRIVATE_MARKETPLACE_POLICY"),
      Schema_Literal("FAILED_KYC_COMPLIANCE"),
      Schema_Literal("MISSING_MFA"),
      Schema_Literal("INVALID_ACCESS"),
    ]).annotate({ identifier: "AccessDeniedExceptionReason" }),
);

export type AccessDeniedExceptionReason =
  | "INVALID_ACCOUNT_STATE"
  | "DENIED_BY_PRIVATE_MARKETPLACE_POLICY"
  | "FAILED_KYC_COMPLIANCE"
  | "MISSING_MFA"
  | "INVALID_ACCESS";

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Agreement"),
    Schema_Literal("AgreementRequest"),
    Schema_Literal("AgreementProposal"),
    Schema_Literal("Charge"),
    Schema_Literal("PaymentRequest"),
    Schema_Literal("Invoice"),
    Schema_Literal("AgreementCancellationRequest"),
    Schema_Literal("BillingAdjustmentRequest"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType =
  | "Agreement"
  | "AgreementRequest"
  | "AgreementProposal"
  | "Charge"
  | "PaymentRequest"
  | "Invoice"
  | "AgreementCancellationRequest"
  | "BillingAdjustmentRequest";

export const PaymentRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "PaymentRequestId" }),
  ),
);

export type PaymentRequestId = typeof Schema_String.Type;

export const PurchaseOrderReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "PurchaseOrderReference" }),
  ),
);

export type PurchaseOrderReference = typeof Schema_String.Type;

export const PaymentRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VALIDATING"),
    Schema_Literal("VALIDATION_FAILED"),
    Schema_Literal("PENDING_APPROVAL"),
    Schema_Literal("APPROVED"),
    Schema_Literal("REJECTED"),
    Schema_Literal("CANCELLED"),
  ]).annotate({ identifier: "PaymentRequestStatus" }),
);

export type PaymentRequestStatus =
  | "VALIDATING"
  | "VALIDATION_FAILED"
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "CANCELLED";

export const PaymentRequestName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(5),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "PaymentRequestName" }),
  ),
);

export type PaymentRequestName = typeof Schema_String.Type;

export const PaymentRequestDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000).annotate({
      identifier: "PaymentRequestDescription",
    }),
  ),
);

export type PaymentRequestDescription = typeof Schema_String.Type;

export const PositiveAmountUpto8Decimals = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern_6.annotate({ identifier: "PositiveAmountUpto8Decimals" }),
    ),
);

export type PositiveAmountUpto8Decimals = typeof Schema_String.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(3),
    schemaPattern_7.annotate({ identifier: "CurrencyCode" }),
  ),
);

export type CurrencyCode = typeof Schema_String.Type;

export const AgreementRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "AgreementRequestId" }),
  ),
);

export type AgreementRequestId = typeof Schema_String.Type;

export const AgreementCancellationRequestCancellationReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000).annotate({
        identifier: "AgreementCancellationRequestCancellationReason",
      }),
    ),
  );

export type AgreementCancellationRequestCancellationReason =
  typeof Schema_String.Type;

export const AgreementCancellationRequestStatusMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000).annotate({
        identifier: "AgreementCancellationRequestStatusMessage",
      }),
    ),
  );

export type AgreementCancellationRequestStatusMessage =
  typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_9.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof Schema_String.Type;

export const Intent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEW"),
    Schema_Literal("AMEND"),
    Schema_Literal("REPLACE"),
  ]).annotate({ identifier: "Intent" }),
);

export type Intent = "NEW" | "AMEND" | "REPLACE";

export const AgreementProposalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_10.annotate({ identifier: "AgreementProposalId" }),
  ),
);

export type AgreementProposalId = typeof Schema_String.Type;

export const TaxConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taxEstimation: Schema_optionalKey(
      Schema_suspend((): Schema_Codec<TaxEstimation> => TaxEstimation).annotate(
        { default: "DISABLED" },
      ),
    ),
  }).annotate({ identifier: "TaxConfiguration" }),
);

export type TaxConfiguration = {
  readonly taxEstimation?: TaxEstimation;
};

export const BoundedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_11.annotate({ identifier: "BoundedString" }),
  ),
);

export type BoundedString = typeof Schema_String.Type;

export const AgreementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_12.annotate({ identifier: "AgreementType" }),
  ),
);

export type AgreementType = typeof Schema_String.Type;

export const AgreementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("ARCHIVED"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("EXPIRED"),
    Schema_Literal("RENEWED"),
    Schema_Literal("REPLACED"),
    Schema_Literal("ROLLED_BACK"),
    Schema_Literal("SUPERSEDED"),
    Schema_Literal("TERMINATED"),
  ]).annotate({ identifier: "AgreementStatus" }),
);

export type AgreementStatus =
  | "ACTIVE"
  | "ARCHIVED"
  | "CANCELLED"
  | "EXPIRED"
  | "RENEWED"
  | "REPLACED"
  | "ROLLED_BACK"
  | "SUPERSEDED"
  | "TERMINATED";

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(8192),
    schemaPattern_13.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const ChargeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_14.annotate({ identifier: "ChargeId" }),
  ),
);

export type ChargeId = typeof Schema_String.Type;

export const BillingAdjustmentRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "BillingAdjustmentRequestId" }),
  ),
);

export type BillingAdjustmentRequestId = typeof Schema_String.Type;

export const BillingAdjustmentReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INCORRECT_TERMS_ACCEPTED"),
      Schema_Literal("INCORRECT_METERING"),
      Schema_Literal("TEST_ENVIRONMENT_CHARGES"),
      Schema_Literal("ALTERNATIVE_PROCUREMENT_CHANNEL"),
      Schema_Literal("UNINTENDED_RENEWAL"),
      Schema_Literal("BUYER_DISSATISFACTION"),
      Schema_Literal("OTHER"),
    ]).annotate({ identifier: "BillingAdjustmentReasonCode" }),
);

export type BillingAdjustmentReasonCode =
  | "INCORRECT_TERMS_ACCEPTED"
  | "INCORRECT_METERING"
  | "TEST_ENVIRONMENT_CHARGES"
  | "ALTERNATIVE_PROCUREMENT_CHANNEL"
  | "UNINTENDED_RENEWAL"
  | "BUYER_DISSATISFACTION"
  | "OTHER";

export const InvoiceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "InvoiceId" }),
  ),
);

export type InvoiceId = typeof Schema_String.Type;

export const BillingAdjustmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("VALIDATION_FAILED"),
    Schema_Literal("COMPLETED"),
  ]).annotate({ identifier: "BillingAdjustmentStatus" }),
);

export type BillingAdjustmentStatus =
  | "PENDING"
  | "VALIDATION_FAILED"
  | "COMPLETED";

export const BillingAdjustmentStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMaxCodePoints(500).annotate({
        identifier: "BillingAdjustmentStatusMessage",
      }),
    ),
);

export type BillingAdjustmentStatusMessage = typeof Schema_String.Type;

export const PartyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_12.annotate({ identifier: "PartyType" }),
  ),
);

export type PartyType = typeof Schema_String.Type;

export const Catalog = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_16.annotate({ identifier: "Catalog" }),
  ),
);

export type Catalog = typeof Schema_String.Type;

export const LineItemGroupBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("INVOICE_ID").annotate({ identifier: "LineItemGroupBy" }),
);

export type LineItemGroupBy = "INVOICE_ID";

export const InvoiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INVOICE"),
    Schema_Literal("CREDIT_MEMO"),
  ]).annotate({ identifier: "InvoiceType" }),
);

export type InvoiceType = "INVOICE" | "CREDIT_MEMO";

export const InvoiceBillingPeriod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    month: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(12).annotate({
        expected: "a value less than or equal to 12",
      }),
    ),
    year: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(2023).annotate({
        expected: "a value greater than or equal to 2023",
      }),
      Schema_isLessThanOrEqualTo(2050).annotate({
        expected: "a value less than or equal to 2050",
      }),
    ),
  }).annotate({ identifier: "InvoiceBillingPeriod" }),
);

export type InvoiceBillingPeriod = {
  readonly month: typeof Schema_Number.Type;
  readonly year: typeof Schema_Number.Type;
};

export const AgreementCancellationRequestRejectionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000).annotate({
        identifier: "AgreementCancellationRequestRejectionReason",
      }),
    ),
  );

export type AgreementCancellationRequestRejectionReason =
  typeof Schema_String.Type;

export const PaymentRequestRejectionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250).annotate({
        identifier: "PaymentRequestRejectionReason",
      }),
    ),
);

export type PaymentRequestRejectionReason = typeof Schema_String.Type;

export const TermId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_17.annotate({ identifier: "TermId" }),
  ),
);

export type TermId = typeof Schema_String.Type;

export const BillingAdjustmentDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500).annotate({
        identifier: "BillingAdjustmentDescription",
      }),
    ),
);

export type BillingAdjustmentDescription = typeof Schema_String.Type;

export const BillingAdjustmentErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONFLICT_EXCEPTION"),
    Schema_Literal("VALIDATION_EXCEPTION"),
    Schema_Literal("RESOURCE_NOT_FOUND_EXCEPTION"),
    Schema_Literal("INTERNAL_FAILURE"),
  ]).annotate({ identifier: "BillingAdjustmentErrorCode" }),
);

export type BillingAdjustmentErrorCode =
  | "CONFLICT_EXCEPTION"
  | "VALIDATION_EXCEPTION"
  | "RESOURCE_NOT_FOUND_EXCEPTION"
  | "INTERNAL_FAILURE";

export const TaxEstimation: Schema_Codec<TaxEstimation> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("DISABLED"),
      Schema_Literal("ENABLED"),
    ]).annotate({ identifier: "TaxEstimation" }),
  );

export type TaxEstimation = "DISABLED" | "ENABLED";

export const AWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_18.annotate({ identifier: "AWSAccountId" }),
  ),
);

export type AWSAccountId = typeof Schema_String.Type;

export const OfferId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_19.annotate({ identifier: "OfferId" }),
  ),
);

export type OfferId = typeof Schema_String.Type;

export const OfferSetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_20.annotate({ identifier: "OfferSetId" })),
);

export type OfferSetId = typeof Schema_String.Type;

export const EndTimeBehaviorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RENEW"),
    Schema_Literal("REPLACE"),
    Schema_Literal("EXPIRE"),
  ]).annotate({ identifier: "EndTimeBehaviorType" }),
);

export type EndTimeBehaviorType = "RENEW" | "REPLACE" | "EXPIRE";

export const EndTimeBehaviorReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROPOSER_RENEW_OPTED_OUT"),
    Schema_Literal("ACCEPTOR_RENEW_OPTED_OUT"),
    Schema_Literal("NO_RENEWAL_TERM"),
    Schema_Literal("RENEWAL_LIMIT_EXHAUSTED"),
  ]).annotate({ identifier: "EndTimeBehaviorReasonCode" }),
);

export type EndTimeBehaviorReasonCode =
  | "PROPOSER_RENEW_OPTED_OUT"
  | "ACCEPTOR_RENEW_OPTED_OUT"
  | "NO_RENEWAL_TERM"
  | "RENEWAL_LIMIT_EXHAUSTED";

export const EntitlementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_21.annotate({ identifier: "EntitlementType" }),
  ),
);

export type EntitlementType = typeof Schema_String.Type;

export const RegistrationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_22.annotate({ identifier: "RegistrationToken" }),
  ),
);

export type RegistrationToken = typeof Schema_String.Type;

export const AgreementEntitlementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROVISIONED"),
    Schema_Literal("SCHEDULED"),
    Schema_Literal("PENDING"),
    Schema_Literal("FAILED"),
    Schema_Literal("DEPROVISIONED"),
  ]).annotate({ identifier: "AgreementEntitlementStatus" }),
);

export type AgreementEntitlementStatus =
  | "PROVISIONED"
  | "SCHEDULED"
  | "PENDING"
  | "FAILED"
  | "DEPROVISIONED";

export const AgreementEntitlementStatusReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PROVISIONING_IN_PROGRESS"),
      Schema_Literal("FUTURE_START_DATE"),
      Schema_Literal("INVALID_PAYMENT_INSTRUMENT"),
      Schema_Literal("INCOMPATIBLE_CURRENCY"),
      Schema_Literal("ACCOUNT_SUSPENDED"),
      Schema_Literal("UNSUPPORTED_OPERATION"),
      Schema_Literal("AGREEMENT_INACTIVE"),
      Schema_Literal("AGREEMENT_ACTIVE"),
      Schema_Literal("PRODUCT_RESTRICTED"),
    ]).annotate({ identifier: "AgreementEntitlementStatusReasonCode" }),
  );

export type AgreementEntitlementStatusReasonCode =
  | "PROVISIONING_IN_PROGRESS"
  | "FUTURE_START_DATE"
  | "INVALID_PAYMENT_INSTRUMENT"
  | "INCOMPATIBLE_CURRENCY"
  | "ACCOUNT_SUSPENDED"
  | "UNSUPPORTED_OPERATION"
  | "AGREEMENT_INACTIVE"
  | "AGREEMENT_ACTIVE"
  | "PRODUCT_RESTRICTED";

export const AwsArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_23.annotate({ identifier: "AwsArn" }),
  ),
);

export type AwsArn = typeof Schema_String.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_24.annotate({ identifier: "FilterName" }),
  ),
);

export type FilterName = typeof Schema_String.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_25.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof Schema_String.Type;

export const SortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_24.annotate({ identifier: "SortBy" }),
  ),
);

export type SortBy = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASCENDING"),
    Schema_Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = "ASCENDING" | "DESCENDING";

export const Entitlement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    licenseArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Entitlement" }),
);

export type Entitlement = {
  readonly licenseArn?: typeof Schema_String.Type;
};

export const RenewalTermConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enableAutoRenew: Schema_Boolean,
  }).annotate({ identifier: "RenewalTermConfiguration" }),
);

export type RenewalTermConfiguration = {
  readonly enableAutoRenew: typeof Schema_Boolean.Type;
};

export const Timing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ON_ACCEPTANCE"),
    Schema_Literal("SCHEDULED"),
    Schema_Literal("BILLING_PERIOD"),
  ]).annotate({ identifier: "Timing" }),
);

export type Timing = "ON_ACCEPTANCE" | "SCHEDULED" | "BILLING_PERIOD";

export const AgreementResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_26.annotate({ identifier: "AgreementResourceType" }),
  ),
);

export type AgreementResourceType = typeof Schema_String.Type;

export const UnversionedTermType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_12.annotate({ identifier: "UnversionedTermType" }),
  ),
);

export type UnversionedTermType = typeof Schema_String.Type;

export const DayDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(9),
    schemaPattern_27.annotate({ identifier: "DayDuration" }),
  ),
);

export type DayDuration = typeof Schema_String.Type;

export const PaymentRequestApprovalStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("AUTO_APPROVE_ON_EXPIRATION"),
      Schema_Literal("WAIT_FOR_APPROVAL"),
    ]).annotate({ identifier: "PaymentRequestApprovalStrategy" }),
);

export type PaymentRequestApprovalStrategy =
  | "AUTO_APPROVE_ON_EXPIRATION"
  | "WAIT_FOR_APPROVAL";

export const ISO8601Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_28.annotate({ identifier: "ISO8601Duration" }),
  ),
);

export type ISO8601Duration = typeof Schema_String.Type;

export const PriceIncreasePercentage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(6),
    schemaPattern_29.annotate({ identifier: "PriceIncreasePercentage" }),
  ),
);

export type PriceIncreasePercentage = typeof Schema_String.Type;

export const OffsetDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(6),
    schemaPattern_30.annotate({ identifier: "OffsetDuration" }),
  ),
);

export type OffsetDuration = typeof Schema_String.Type;

export const ChargePercentage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(6),
    schemaPattern_31.annotate({ identifier: "ChargePercentage" }),
  ),
);

export type ChargePercentage = typeof Schema_String.Type;

export const AcceptAgreementCancellationRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: AgreementId,
      agreementCancellationRequestId: AgreementCancellationRequestId,
    }),
  );

export type AcceptAgreementCancellationRequestInput = {
  readonly agreementId: AgreementId;
  readonly agreementCancellationRequestId: AgreementCancellationRequestId;
};

export const GetAgreementCancellationRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementCancellationRequestId: AgreementCancellationRequestId,
      agreementId: AgreementId,
    }),
  );

export type GetAgreementCancellationRequestInput = {
  readonly agreementCancellationRequestId: AgreementCancellationRequestId;
  readonly agreementId: AgreementId;
};

export const AcceptAgreementCancellationRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: Schema_optionalKey(AgreementId),
      agreementCancellationRequestId: Schema_optionalKey(
        AgreementCancellationRequestId,
      ),
      status: Schema_optionalKey(AgreementCancellationRequestStatus),
      reasonCode: Schema_optionalKey(AgreementCancellationRequestReasonCode),
      description: Schema_optionalKey(AgreementCancellationRequestDescription),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type AcceptAgreementCancellationRequestOutput = {
  readonly agreementId?: AgreementId;
  readonly agreementCancellationRequestId?: AgreementCancellationRequestId;
  readonly status?: AgreementCancellationRequestStatus;
  readonly reasonCode?: AgreementCancellationRequestReasonCode;
  readonly description?: AgreementCancellationRequestDescription;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const SendAgreementCancellationRequestOutput =
  AcceptAgreementCancellationRequestOutput;

export type SendAgreementCancellationRequestOutput = {
  readonly agreementId?: AgreementId;
  readonly agreementCancellationRequestId?: AgreementCancellationRequestId;
  readonly status?: AgreementCancellationRequestStatus;
  readonly reasonCode?: AgreementCancellationRequestReasonCode;
  readonly description?: AgreementCancellationRequestDescription;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestId: Schema_optionalKey(RequestId),
    message: Schema_optionalKey(ExceptionMessage),
  }),
);

export type ThrottlingException = {
  readonly requestId?: RequestId;
  readonly message?: ExceptionMessage;
};

export const InternalServerException = ThrottlingException;

export type InternalServerException = {
  readonly requestId?: RequestId;
  readonly message?: ExceptionMessage;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestId: Schema_optionalKey(RequestId),
    message: Schema_optionalKey(ExceptionMessage),
    reason: Schema_optionalKey(AccessDeniedExceptionReason),
  }),
);

export type AccessDeniedException = {
  readonly requestId?: RequestId;
  readonly message?: ExceptionMessage;
  readonly reason?: AccessDeniedExceptionReason;
};

export const AcceptAgreementRequestOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agreementId: Schema_optionalKey(ResourceId),
    }),
);

export type AcceptAgreementRequestOutput = {
  readonly agreementId?: ResourceId;
};

export const CancelAgreementInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agreementId: ResourceId,
  }),
);

export type CancelAgreementInput = {
  readonly agreementId: ResourceId;
};

export const DescribeAgreementInput = CancelAgreementInput;

export type DescribeAgreementInput = {
  readonly agreementId: ResourceId;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestId: Schema_optionalKey(RequestId),
    message: Schema_optionalKey(ExceptionMessage),
    resourceId: Schema_optionalKey(ResourceId),
    resourceType: Schema_optionalKey(ResourceType),
  }),
);

export type ResourceNotFoundException = {
  readonly requestId?: RequestId;
  readonly message?: ExceptionMessage;
  readonly resourceId?: ResourceId;
  readonly resourceType?: ResourceType;
};

export const ConflictException = ResourceNotFoundException;

export type ConflictException = {
  readonly requestId?: RequestId;
  readonly message?: ExceptionMessage;
  readonly resourceId?: ResourceId;
  readonly resourceType?: ResourceType;
};

export const CancelAgreementPaymentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentRequestId: PaymentRequestId,
      agreementId: AgreementId,
    }),
  );

export type CancelAgreementPaymentRequestInput = {
  readonly paymentRequestId: PaymentRequestId;
  readonly agreementId: AgreementId;
};

export const GetAgreementPaymentRequestInput =
  CancelAgreementPaymentRequestInput;

export type GetAgreementPaymentRequestInput = {
  readonly paymentRequestId: PaymentRequestId;
  readonly agreementId: AgreementId;
};

export const AcceptAgreementPaymentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentRequestId: PaymentRequestId,
      agreementId: AgreementId,
      purchaseOrderReference: Schema_optionalKey(PurchaseOrderReference),
    }),
  );

export type AcceptAgreementPaymentRequestInput = {
  readonly paymentRequestId: PaymentRequestId;
  readonly agreementId: AgreementId;
  readonly purchaseOrderReference?: PurchaseOrderReference;
};

export const PurchaseOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    chargeId: ResourceId,
    chargeRevision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    agreementId: Schema_optionalKey(ResourceId),
    purchaseOrderReference: Schema_optionalKey(PurchaseOrderReference),
  }).annotate({ identifier: "PurchaseOrder" }),
);

export type PurchaseOrder = {
  readonly chargeId: ResourceId;
  readonly chargeRevision?: typeof Schema_Number.Type;
  readonly agreementId?: ResourceId;
  readonly purchaseOrderReference?: PurchaseOrderReference;
};

export const AcceptAgreementPaymentRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentRequestId: Schema_optionalKey(PaymentRequestId),
      agreementId: Schema_optionalKey(AgreementId),
      status: Schema_optionalKey(PaymentRequestStatus),
      name: Schema_optionalKey(PaymentRequestName),
      description: Schema_optionalKey(PaymentRequestDescription),
      chargeAmount: Schema_optionalKey(PositiveAmountUpto8Decimals),
      currencyCode: Schema_optionalKey(CurrencyCode),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type AcceptAgreementPaymentRequestOutput = {
  readonly paymentRequestId?: PaymentRequestId;
  readonly agreementId?: AgreementId;
  readonly status?: PaymentRequestStatus;
  readonly name?: PaymentRequestName;
  readonly description?: PaymentRequestDescription;
  readonly chargeAmount?: PositiveAmountUpto8Decimals;
  readonly currencyCode?: CurrencyCode;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const CancelAgreementPaymentRequestOutput =
  AcceptAgreementPaymentRequestOutput;

export type CancelAgreementPaymentRequestOutput = {
  readonly paymentRequestId?: PaymentRequestId;
  readonly agreementId?: AgreementId;
  readonly status?: PaymentRequestStatus;
  readonly name?: PaymentRequestName;
  readonly description?: PaymentRequestDescription;
  readonly chargeAmount?: PositiveAmountUpto8Decimals;
  readonly currencyCode?: CurrencyCode;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const RejectAgreementPaymentRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentRequestId: Schema_optionalKey(PaymentRequestId),
      agreementId: Schema_optionalKey(AgreementId),
      status: Schema_optionalKey(PaymentRequestStatus),
      statusMessage: Schema_optionalKey(Schema_String),
      name: Schema_optionalKey(PaymentRequestName),
      description: Schema_optionalKey(PaymentRequestDescription),
      chargeAmount: Schema_optionalKey(PositiveAmountUpto8Decimals),
      currencyCode: Schema_optionalKey(CurrencyCode),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type RejectAgreementPaymentRequestOutput = {
  readonly paymentRequestId?: PaymentRequestId;
  readonly agreementId?: AgreementId;
  readonly status?: PaymentRequestStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly name?: PaymentRequestName;
  readonly description?: PaymentRequestDescription;
  readonly chargeAmount?: PositiveAmountUpto8Decimals;
  readonly currencyCode?: CurrencyCode;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const SendAgreementPaymentRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentRequestId: Schema_optionalKey(PaymentRequestId),
      agreementId: Schema_optionalKey(AgreementId),
      status: Schema_optionalKey(PaymentRequestStatus),
      name: Schema_optionalKey(PaymentRequestName),
      description: Schema_optionalKey(PaymentRequestDescription),
      chargeAmount: Schema_optionalKey(PositiveAmountUpto8Decimals),
      currencyCode: Schema_optionalKey(CurrencyCode),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type SendAgreementPaymentRequestOutput = {
  readonly paymentRequestId?: PaymentRequestId;
  readonly agreementId?: AgreementId;
  readonly status?: PaymentRequestStatus;
  readonly name?: PaymentRequestName;
  readonly description?: PaymentRequestDescription;
  readonly chargeAmount?: PositiveAmountUpto8Decimals;
  readonly currencyCode?: CurrencyCode;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const CancelAgreementCancellationRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: AgreementId,
      agreementCancellationRequestId: AgreementCancellationRequestId,
      cancellationReason: AgreementCancellationRequestCancellationReason,
    }),
  );

export type CancelAgreementCancellationRequestInput = {
  readonly agreementId: AgreementId;
  readonly agreementCancellationRequestId: AgreementCancellationRequestId;
  readonly cancellationReason: AgreementCancellationRequestCancellationReason;
};

export const CancelAgreementCancellationRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementCancellationRequestId: Schema_optionalKey(
        AgreementCancellationRequestId,
      ),
      agreementId: Schema_optionalKey(AgreementId),
      reasonCode: Schema_optionalKey(AgreementCancellationRequestReasonCode),
      description: Schema_optionalKey(AgreementCancellationRequestDescription),
      status: Schema_optionalKey(AgreementCancellationRequestStatus),
      statusMessage: Schema_optionalKey(
        AgreementCancellationRequestStatusMessage,
      ),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type CancelAgreementCancellationRequestOutput = {
  readonly agreementCancellationRequestId?: AgreementCancellationRequestId;
  readonly agreementId?: AgreementId;
  readonly reasonCode?: AgreementCancellationRequestReasonCode;
  readonly description?: AgreementCancellationRequestDescription;
  readonly status?: AgreementCancellationRequestStatus;
  readonly statusMessage?: AgreementCancellationRequestStatusMessage;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const GetAgreementCancellationRequestOutput =
  CancelAgreementCancellationRequestOutput;

export type GetAgreementCancellationRequestOutput = {
  readonly agreementCancellationRequestId?: AgreementCancellationRequestId;
  readonly agreementId?: AgreementId;
  readonly reasonCode?: AgreementCancellationRequestReasonCode;
  readonly description?: AgreementCancellationRequestDescription;
  readonly status?: AgreementCancellationRequestStatus;
  readonly statusMessage?: AgreementCancellationRequestStatusMessage;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const RejectAgreementCancellationRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: Schema_optionalKey(AgreementId),
      agreementCancellationRequestId: Schema_optionalKey(
        AgreementCancellationRequestId,
      ),
      status: Schema_optionalKey(AgreementCancellationRequestStatus),
      statusMessage: Schema_optionalKey(
        AgreementCancellationRequestStatusMessage,
      ),
      reasonCode: Schema_optionalKey(AgreementCancellationRequestReasonCode),
      description: Schema_optionalKey(AgreementCancellationRequestDescription),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type RejectAgreementCancellationRequestOutput = {
  readonly agreementId?: AgreementId;
  readonly agreementCancellationRequestId?: AgreementCancellationRequestId;
  readonly status?: AgreementCancellationRequestStatus;
  readonly statusMessage?: AgreementCancellationRequestStatusMessage;
  readonly reasonCode?: AgreementCancellationRequestReasonCode;
  readonly description?: AgreementCancellationRequestDescription;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const SendAgreementCancellationRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: AgreementId,
      reasonCode: AgreementCancellationRequestReasonCode,
      clientToken: Schema_optionalKey(ClientToken),
      description: Schema_optionalKey(AgreementCancellationRequestDescription),
    }),
  );

export type SendAgreementCancellationRequestInput = {
  readonly agreementId: AgreementId;
  readonly reasonCode: AgreementCancellationRequestReasonCode;
  readonly clientToken?: ClientToken;
  readonly description?: AgreementCancellationRequestDescription;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(RequestId),
      message: Schema_optionalKey(ExceptionMessage),
      quotaCode: Schema_optionalKey(BoundedString),
      serviceCode: Schema_optionalKey(BoundedString),
      resourceType: Schema_optionalKey(BoundedString),
      resourceId: Schema_optionalKey(ResourceId),
    }),
);

export type ServiceQuotaExceededException = {
  readonly requestId?: RequestId;
  readonly message?: ExceptionMessage;
  readonly quotaCode?: BoundedString;
  readonly serviceCode?: BoundedString;
  readonly resourceType?: BoundedString;
  readonly resourceId?: ResourceId;
};

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: BoundedString,
    message: BoundedString,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: BoundedString;
  readonly message: BoundedString;
};

export const EstimatedCharges = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currencyCode: Schema_optionalKey(CurrencyCode),
    agreementValue: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "EstimatedCharges" }),
);

export type EstimatedCharges = {
  readonly currencyCode?: CurrencyCode;
  readonly agreementValue?: BoundedString;
};

export const ItemizedCharge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensionKey: Schema_optionalKey(BoundedString),
    newQuantity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    oldQuantity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    chargeReference: Schema_optionalKey(ResourceId),
    incrementalChargeAmount: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "ItemizedCharge" }),
);

export type ItemizedCharge = {
  readonly dimensionKey?: BoundedString;
  readonly newQuantity?: typeof Schema_Number.Type;
  readonly oldQuantity?: typeof Schema_Number.Type;
  readonly chargeReference?: ResourceId;
  readonly incrementalChargeAmount?: BoundedString;
};

export const InvoicingEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    legalName: Schema_optionalKey(BoundedString),
    branchName: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "InvoicingEntity" }),
);

export type InvoicingEntity = {
  readonly legalName?: BoundedString;
  readonly branchName?: BoundedString;
};

export const PricingCurrencyAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amount: Schema_optionalKey(BoundedString),
    maxAdjustmentAmount: Schema_optionalKey(BoundedString),
    currencyCode: Schema_optionalKey(CurrencyCode),
  }).annotate({ identifier: "PricingCurrencyAmount" }),
);

export type PricingCurrencyAmount = {
  readonly amount?: BoundedString;
  readonly maxAdjustmentAmount?: BoundedString;
  readonly currencyCode?: CurrencyCode;
};

export const TaxBreakdownItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amount: Schema_optionalKey(BoundedString),
    rate: Schema_optionalKey(BoundedString),
    type: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "TaxBreakdownItem" }),
);

export type TaxBreakdownItem = {
  readonly amount?: BoundedString;
  readonly rate?: BoundedString;
  readonly type?: BoundedString;
};

export const DocumentItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(BoundedString),
    url: Schema_optionalKey(BoundedString),
    version: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "DocumentItem" }),
);

export type DocumentItem = {
  readonly type?: BoundedString;
  readonly url?: BoundedString;
  readonly version?: BoundedString;
};

export const ScheduleItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    chargeDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    chargeAmount: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "ScheduleItem" }),
);

export type ScheduleItem = {
  readonly chargeDate?: typeof Schema_Number.Type;
  readonly chargeAmount?: BoundedString;
};

export const GrantItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensionKey: Schema_optionalKey(BoundedString),
    maxQuantity: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 1 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "GrantItem" }),
);

export type GrantItem = {
  readonly dimensionKey?: BoundedString;
  readonly maxQuantity?: typeof Schema_Number.Type;
};

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensionKey: BoundedString,
    dimensionValue: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = {
  readonly dimensionKey: BoundedString;
  readonly dimensionValue: typeof Schema_Number.Type;
};

export const RateCardItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensionKey: Schema_optionalKey(BoundedString),
    price: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "RateCardItem" }),
);

export type RateCardItem = {
  readonly dimensionKey?: BoundedString;
  readonly price?: BoundedString;
};

export const Selector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(BoundedString),
    value: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "Selector" }),
);

export type Selector = {
  readonly type?: BoundedString;
  readonly value?: BoundedString;
};

export const Constraints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    multipleDimensionSelection: Schema_optionalKey(BoundedString),
    quantityConfiguration: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "Constraints" }),
);

export type Constraints = {
  readonly multipleDimensionSelection?: BoundedString;
  readonly quantityConfiguration?: BoundedString;
};

export const Charge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(ResourceId),
    revision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    agreementId: Schema_optionalKey(ResourceId),
    agreementType: Schema_optionalKey(AgreementType),
    purchaseOrderReference: Schema_optionalKey(PurchaseOrderReference),
    currencyCode: Schema_optionalKey(CurrencyCode),
    amount: Schema_optionalKey(BoundedString),
    time: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Charge" }),
);

export type Charge = {
  readonly id?: ResourceId;
  readonly revision?: typeof Schema_Number.Type;
  readonly agreementId?: ResourceId;
  readonly agreementType?: AgreementType;
  readonly purchaseOrderReference?: PurchaseOrderReference;
  readonly currencyCode?: CurrencyCode;
  readonly amount?: BoundedString;
  readonly time?: typeof Schema_Number.Type;
};

export const GetAgreementEntitlementsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agreementId: ResourceId,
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
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type GetAgreementEntitlementsInput = {
  readonly agreementId: ResourceId;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const GetAgreementTermsInput = GetAgreementEntitlementsInput;

export type GetAgreementTermsInput = {
  readonly agreementId: ResourceId;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const GetAgreementPaymentRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentRequestId: Schema_optionalKey(PaymentRequestId),
      agreementId: Schema_optionalKey(AgreementId),
      status: Schema_optionalKey(PaymentRequestStatus),
      statusMessage: Schema_optionalKey(Schema_String),
      name: Schema_optionalKey(PaymentRequestName),
      description: Schema_optionalKey(PaymentRequestDescription),
      chargeId: Schema_optionalKey(ChargeId),
      chargeAmount: Schema_optionalKey(PositiveAmountUpto8Decimals),
      currencyCode: Schema_optionalKey(CurrencyCode),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetAgreementPaymentRequestOutput = {
  readonly paymentRequestId?: PaymentRequestId;
  readonly agreementId?: AgreementId;
  readonly status?: PaymentRequestStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly name?: PaymentRequestName;
  readonly description?: PaymentRequestDescription;
  readonly chargeId?: ChargeId;
  readonly chargeAmount?: PositiveAmountUpto8Decimals;
  readonly currencyCode?: CurrencyCode;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const PaymentRequestSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    paymentRequestId: Schema_optionalKey(PaymentRequestId),
    agreementId: Schema_optionalKey(AgreementId),
    status: Schema_optionalKey(PaymentRequestStatus),
    name: Schema_optionalKey(PaymentRequestName),
    chargeId: Schema_optionalKey(ChargeId),
    chargeAmount: Schema_optionalKey(PositiveAmountUpto8Decimals),
    currencyCode: Schema_optionalKey(CurrencyCode),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PaymentRequestSummary" }),
);

export type PaymentRequestSummary = {
  readonly paymentRequestId?: PaymentRequestId;
  readonly agreementId?: AgreementId;
  readonly status?: PaymentRequestStatus;
  readonly name?: PaymentRequestName;
  readonly chargeId?: ChargeId;
  readonly chargeAmount?: PositiveAmountUpto8Decimals;
  readonly currencyCode?: CurrencyCode;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const GetBillingAdjustmentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: AgreementId,
      billingAdjustmentRequestId: BillingAdjustmentRequestId,
    }),
  );

export type GetBillingAdjustmentRequestInput = {
  readonly agreementId: AgreementId;
  readonly billingAdjustmentRequestId: BillingAdjustmentRequestId;
};

export const BatchCreateBillingAdjustmentItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingAdjustmentRequestId: BillingAdjustmentRequestId,
      clientToken: ClientToken,
    }).annotate({ identifier: "BatchCreateBillingAdjustmentItem" }),
  );

export type BatchCreateBillingAdjustmentItem = {
  readonly billingAdjustmentRequestId: BillingAdjustmentRequestId;
  readonly clientToken: ClientToken;
};

export const GetBillingAdjustmentRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingAdjustmentRequestId: BillingAdjustmentRequestId,
      agreementId: AgreementId,
      adjustmentReasonCode: BillingAdjustmentReasonCode,
      description: Schema_optionalKey(Schema_String),
      originalInvoiceId: InvoiceId,
      adjustmentAmount: PositiveAmountUpto8Decimals,
      currencyCode: CurrencyCode,
      status: BillingAdjustmentStatus,
      statusMessage: Schema_optionalKey(BillingAdjustmentStatusMessage),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetBillingAdjustmentRequestOutput = {
  readonly billingAdjustmentRequestId: BillingAdjustmentRequestId;
  readonly agreementId: AgreementId;
  readonly adjustmentReasonCode: BillingAdjustmentReasonCode;
  readonly description?: typeof Schema_String.Type;
  readonly originalInvoiceId: InvoiceId;
  readonly adjustmentAmount: PositiveAmountUpto8Decimals;
  readonly currencyCode: CurrencyCode;
  readonly status: BillingAdjustmentStatus;
  readonly statusMessage?: BillingAdjustmentStatusMessage;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const ListAgreementCancellationRequestsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      partyType: PartyType,
      agreementId: Schema_optionalKey(AgreementId),
      status: Schema_optionalKey(AgreementCancellationRequestStatus),
      agreementType: Schema_optionalKey(AgreementType),
      catalog: Schema_optionalKey(Catalog),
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
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAgreementCancellationRequestsInput = {
  readonly partyType: PartyType;
  readonly agreementId?: AgreementId;
  readonly status?: AgreementCancellationRequestStatus;
  readonly agreementType?: AgreementType;
  readonly catalog?: Catalog;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListAgreementChargesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    catalog: Schema_optionalKey(Catalog),
    agreementId: Schema_optionalKey(ResourceId),
    agreementType: Schema_optionalKey(AgreementType),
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
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAgreementChargesInput = {
  readonly catalog?: Catalog;
  readonly agreementId?: ResourceId;
  readonly agreementType?: AgreementType;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListAgreementPaymentRequestsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      partyType: PartyType,
      agreementType: Schema_optionalKey(AgreementType),
      catalog: Schema_optionalKey(Catalog),
      agreementId: Schema_optionalKey(AgreementId),
      status: Schema_optionalKey(PaymentRequestStatus),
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
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAgreementPaymentRequestsInput = {
  readonly partyType: PartyType;
  readonly agreementType?: AgreementType;
  readonly catalog?: Catalog;
  readonly agreementId?: AgreementId;
  readonly status?: PaymentRequestStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListBillingAdjustmentRequestsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: Schema_optionalKey(AgreementId),
      status: Schema_optionalKey(BillingAdjustmentStatus),
      createdAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      createdBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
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
      catalog: Schema_optionalKey(Catalog),
      agreementType: Schema_optionalKey(AgreementType),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListBillingAdjustmentRequestsInput = {
  readonly agreementId?: AgreementId;
  readonly status?: BillingAdjustmentStatus;
  readonly createdAfter?: typeof Schema_Number.Type;
  readonly createdBefore?: typeof Schema_Number.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly catalog?: Catalog;
  readonly agreementType?: AgreementType;
  readonly nextToken?: NextToken;
};

export const AgreementCancellationRequestSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementCancellationRequestId: Schema_optionalKey(
        AgreementCancellationRequestId,
      ),
      agreementId: Schema_optionalKey(AgreementId),
      status: Schema_optionalKey(AgreementCancellationRequestStatus),
      reasonCode: Schema_optionalKey(AgreementCancellationRequestReasonCode),
      agreementType: Schema_optionalKey(AgreementType),
      catalog: Schema_optionalKey(Catalog),
      createdAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "AgreementCancellationRequestSummary" }),
  );

export type AgreementCancellationRequestSummary = {
  readonly agreementCancellationRequestId?: AgreementCancellationRequestId;
  readonly agreementId?: AgreementId;
  readonly status?: AgreementCancellationRequestStatus;
  readonly reasonCode?: AgreementCancellationRequestReasonCode;
  readonly agreementType?: AgreementType;
  readonly catalog?: Catalog;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const BillingAdjustmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billingAdjustmentRequestId: BillingAdjustmentRequestId,
    originalInvoiceId: InvoiceId,
    adjustmentAmount: PositiveAmountUpto8Decimals,
    currencyCode: CurrencyCode,
    status: BillingAdjustmentStatus,
    agreementId: AgreementId,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    agreementType: AgreementType,
    catalog: Catalog,
  }).annotate({ identifier: "BillingAdjustmentSummary" }),
);

export type BillingAdjustmentSummary = {
  readonly billingAdjustmentRequestId: BillingAdjustmentRequestId;
  readonly originalInvoiceId: InvoiceId;
  readonly adjustmentAmount: PositiveAmountUpto8Decimals;
  readonly currencyCode: CurrencyCode;
  readonly status: BillingAdjustmentStatus;
  readonly agreementId: AgreementId;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly agreementType: AgreementType;
  readonly catalog: Catalog;
};

export const ListAgreementInvoiceLineItemsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: ResourceId,
      groupBy: LineItemGroupBy,
      invoiceId: Schema_optionalKey(ResourceId),
      invoiceType: Schema_optionalKey(InvoiceType),
      invoiceBillingPeriod: Schema_optionalKey(InvoiceBillingPeriod),
      beforeIssuedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      afterIssuedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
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
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAgreementInvoiceLineItemsInput = {
  readonly agreementId: ResourceId;
  readonly groupBy: LineItemGroupBy;
  readonly invoiceId?: ResourceId;
  readonly invoiceType?: InvoiceType;
  readonly invoiceBillingPeriod?: InvoiceBillingPeriod;
  readonly beforeIssuedTime?: typeof Schema_Number.Type;
  readonly afterIssuedTime?: typeof Schema_Number.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const RejectAgreementCancellationRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: AgreementId,
      agreementCancellationRequestId: AgreementCancellationRequestId,
      rejectionReason: AgreementCancellationRequestRejectionReason,
    }),
  );

export type RejectAgreementCancellationRequestInput = {
  readonly agreementId: AgreementId;
  readonly agreementCancellationRequestId: AgreementCancellationRequestId;
  readonly rejectionReason: AgreementCancellationRequestRejectionReason;
};

export const RejectAgreementPaymentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentRequestId: PaymentRequestId,
      agreementId: AgreementId,
      rejectionReason: Schema_optionalKey(PaymentRequestRejectionReason),
    }),
  );

export type RejectAgreementPaymentRequestInput = {
  readonly paymentRequestId: PaymentRequestId;
  readonly agreementId: AgreementId;
  readonly rejectionReason?: PaymentRequestRejectionReason;
};

export const SendAgreementPaymentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(ClientToken),
      agreementId: AgreementId,
      termId: TermId,
      name: PaymentRequestName,
      chargeAmount: PositiveAmountUpto8Decimals,
      description: Schema_optionalKey(PaymentRequestDescription),
    }),
  );

export type SendAgreementPaymentRequestInput = {
  readonly clientToken?: ClientToken;
  readonly agreementId: AgreementId;
  readonly termId: TermId;
  readonly name: PaymentRequestName;
  readonly chargeAmount: PositiveAmountUpto8Decimals;
  readonly description?: PaymentRequestDescription;
};

export const BatchCreateBillingAdjustmentRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: AgreementId,
      originalInvoiceId: InvoiceId,
      adjustmentAmount: PositiveAmountUpto8Decimals,
      currencyCode: CurrencyCode,
      adjustmentReasonCode: BillingAdjustmentReasonCode,
      description: Schema_optionalKey(BillingAdjustmentDescription),
      clientToken: ClientToken,
    }).annotate({ identifier: "BatchCreateBillingAdjustmentRequestEntry" }),
  );

export type BatchCreateBillingAdjustmentRequestEntry = {
  readonly agreementId: AgreementId;
  readonly originalInvoiceId: InvoiceId;
  readonly adjustmentAmount: PositiveAmountUpto8Decimals;
  readonly currencyCode: CurrencyCode;
  readonly adjustmentReasonCode: BillingAdjustmentReasonCode;
  readonly description?: BillingAdjustmentDescription;
  readonly clientToken: ClientToken;
};

export const BatchCreateBillingAdjustmentError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      code: BillingAdjustmentErrorCode,
      message: Schema_String,
      clientToken: ClientToken,
    }).annotate({ identifier: "BatchCreateBillingAdjustmentError" }),
  );

export type BatchCreateBillingAdjustmentError = {
  readonly code: BillingAdjustmentErrorCode;
  readonly message: typeof Schema_String.Type;
  readonly clientToken: ClientToken;
};

export const Acceptor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(AWSAccountId),
  }).annotate({ identifier: "Acceptor" }),
);

export type Acceptor = {
  readonly accountId?: AWSAccountId;
};

export const Proposer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(AWSAccountId),
  }).annotate({ identifier: "Proposer" }),
);

export type Proposer = {
  readonly accountId?: AWSAccountId;
};

export const RenewalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offerId: Schema_optionalKey(OfferId),
  }).annotate({ identifier: "RenewalSummary" }),
);

export type RenewalSummary = {
  readonly offerId?: OfferId;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(FilterName),
    values: Schema_optionalKey(
      Schema_Array(FilterValue).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly name?: FilterName;
  readonly values?: ReadonlyArray<FilterValue>;
};

export const Sort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortBy: Schema_optionalKey(SortBy),
    sortOrder: Schema_optionalKey(SortOrder),
  }).annotate({ identifier: "Sort" }),
);

export type Sort = {
  readonly sortBy?: SortBy;
  readonly sortOrder?: SortOrder;
};

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(ResourceId),
    type: Schema_optionalKey(AgreementResourceType),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = {
  readonly id?: ResourceId;
  readonly type?: AgreementResourceType;
};

export const SupportTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    refundPolicy: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "SupportTerm" }),
);

export type SupportTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly refundPolicy?: BoundedString;
};

export const ByolPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
  }).annotate({ identifier: "ByolPricingTerm" }),
);

export type ByolPricingTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
};

export const RecurringPaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    currencyCode: Schema_optionalKey(CurrencyCode),
    billingPeriod: Schema_optionalKey(BoundedString),
    price: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "RecurringPaymentTerm" }),
);

export type RecurringPaymentTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly currencyCode?: CurrencyCode;
  readonly billingPeriod?: BoundedString;
  readonly price?: BoundedString;
};

export const ValidityTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    agreementDuration: Schema_optionalKey(BoundedString),
    agreementStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    agreementEndDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ValidityTerm" }),
);

export type ValidityTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly agreementDuration?: BoundedString;
  readonly agreementStartDate?: typeof Schema_Number.Type;
  readonly agreementEndDate?: typeof Schema_Number.Type;
};

export const NetPaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    paymentDuePeriod: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "NetPaymentTerm" }),
);

export type NetPaymentTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly paymentDuePeriod?: BoundedString;
};

export const VariablePaymentTermConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      paymentRequestApprovalStrategy: PaymentRequestApprovalStrategy,
      expirationDuration: Schema_optionalKey(ISO8601Duration),
    }).annotate({ identifier: "VariablePaymentTermConfiguration" }),
  );

export type VariablePaymentTermConfiguration = {
  readonly paymentRequestApprovalStrategy: PaymentRequestApprovalStrategy;
  readonly expirationDuration?: ISO8601Duration;
};

export const FixedPercentage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(PriceIncreasePercentage),
  }).annotate({ identifier: "FixedPercentage" }),
);

export type FixedPercentage = {
  readonly value?: PriceIncreasePercentage;
};

export const PercentageRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minValue: Schema_optionalKey(PriceIncreasePercentage),
    maxValue: Schema_optionalKey(PriceIncreasePercentage),
    defaultValue: Schema_optionalKey(PriceIncreasePercentage),
  }).annotate({ identifier: "PercentageRange" }),
);

export type PercentageRange = {
  readonly minValue?: PriceIncreasePercentage;
  readonly maxValue?: PriceIncreasePercentage;
  readonly defaultValue?: PriceIncreasePercentage;
};

export const PaymentScheduleEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    chargeDateOffset: Schema_optionalKey(OffsetDuration),
    chargePercentage: Schema_optionalKey(ChargePercentage),
    dayOfMonth: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(31).annotate({
          expected: "a value less than or equal to 31",
        }),
      ),
    ),
  }).annotate({ identifier: "PaymentScheduleEntry" }),
);

export type PaymentScheduleEntry = {
  readonly chargeDateOffset?: OffsetDuration;
  readonly chargePercentage?: ChargePercentage;
  readonly dayOfMonth?: typeof Schema_Number.Type;
};

export const AcceptAgreementRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agreementRequestId: AgreementRequestId,
      purchaseOrders: Schema_optionalKey(
        Schema_Array(PurchaseOrder).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(86),
        ),
      ),
    }),
);

export type AcceptAgreementRequestInput = {
  readonly agreementRequestId: AgreementRequestId;
  readonly purchaseOrders?: ReadonlyArray<PurchaseOrder>;
};

export const UpdatePurchaseOrdersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    purchaseOrders: Schema_Array(PurchaseOrder).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(86),
    ),
  }),
);

export type UpdatePurchaseOrdersInput = {
  readonly purchaseOrders: ReadonlyArray<PurchaseOrder>;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestId: Schema_optionalKey(RequestId),
    message: Schema_optionalKey(ExceptionMessage),
    reason: Schema_optionalKey(ValidationExceptionReason),
    fields: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = {
  readonly requestId?: RequestId;
  readonly message?: ExceptionMessage;
  readonly reason?: ValidationExceptionReason;
  readonly fields?: ReadonlyArray<ValidationExceptionField>;
};

export const AgreementInvoiceLineItemGroupSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementId: Schema_optionalKey(ResourceId),
      invoiceId: Schema_optionalKey(ResourceId),
      pricingCurrencyAmount: Schema_optionalKey(PricingCurrencyAmount),
      invoiceBillingPeriod: Schema_optionalKey(InvoiceBillingPeriod),
      issuedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      invoiceType: Schema_optionalKey(InvoiceType),
      invoicingEntity: Schema_optionalKey(InvoicingEntity),
    }).annotate({ identifier: "AgreementInvoiceLineItemGroupSummary" }),
  );

export type AgreementInvoiceLineItemGroupSummary = {
  readonly agreementId?: ResourceId;
  readonly invoiceId?: ResourceId;
  readonly pricingCurrencyAmount?: PricingCurrencyAmount;
  readonly invoiceBillingPeriod?: InvoiceBillingPeriod;
  readonly issuedTime?: typeof Schema_Number.Type;
  readonly invoiceType?: InvoiceType;
  readonly invoicingEntity?: InvoicingEntity;
};

export const EstimatedTaxes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    breakdown: Schema_optionalKey(Schema_Array(TaxBreakdownItem)),
    totalAmount: Schema_optionalKey(BoundedString),
  }).annotate({ identifier: "EstimatedTaxes" }),
);

export type EstimatedTaxes = {
  readonly breakdown?: ReadonlyArray<TaxBreakdownItem>;
  readonly totalAmount?: BoundedString;
};

export const LegalTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    documents: Schema_optionalKey(Schema_Array(DocumentItem)),
  }).annotate({ identifier: "LegalTerm" }),
);

export type LegalTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly documents?: ReadonlyArray<DocumentItem>;
};

export const PaymentScheduleTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    currencyCode: Schema_optionalKey(CurrencyCode),
    schedule: Schema_optionalKey(Schema_Array(ScheduleItem)),
  }).annotate({ identifier: "PaymentScheduleTerm" }),
);

export type PaymentScheduleTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly currencyCode?: CurrencyCode;
  readonly schedule?: ReadonlyArray<ScheduleItem>;
};

export const FreeTrialPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    duration: Schema_optionalKey(BoundedString),
    grants: Schema_optionalKey(Schema_Array(GrantItem)),
  }).annotate({ identifier: "FreeTrialPricingTerm" }),
);

export type FreeTrialPricingTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly duration?: BoundedString;
  readonly grants?: ReadonlyArray<GrantItem>;
};

export const FixedUpfrontPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    currencyCode: Schema_optionalKey(CurrencyCode),
    duration: Schema_optionalKey(BoundedString),
    price: Schema_optionalKey(BoundedString),
    grants: Schema_optionalKey(Schema_Array(GrantItem)),
  }).annotate({ identifier: "FixedUpfrontPricingTerm" }),
);

export type FixedUpfrontPricingTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly currencyCode?: CurrencyCode;
  readonly duration?: BoundedString;
  readonly price?: BoundedString;
  readonly grants?: ReadonlyArray<GrantItem>;
};

export const ConfigurableUpfrontPricingTermConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      selectorValue: BoundedString,
      dimensions: Schema_Array(Dimension).check(Schema_isMinLength(1)),
    }).annotate({ identifier: "ConfigurableUpfrontPricingTermConfiguration" }),
  );

export type ConfigurableUpfrontPricingTermConfiguration = {
  readonly selectorValue: BoundedString;
  readonly dimensions: ReadonlyArray<Dimension>;
};

export const UsageBasedRateCardItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rateCard: Schema_optionalKey(Schema_Array(RateCardItem)),
  }).annotate({ identifier: "UsageBasedRateCardItem" }),
);

export type UsageBasedRateCardItem = {
  readonly rateCard?: ReadonlyArray<RateCardItem>;
};

export const ConfigurableUpfrontRateCardItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      selector: Schema_optionalKey(Selector),
      constraints: Schema_optionalKey(Constraints),
      rateCard: Schema_optionalKey(Schema_Array(RateCardItem)),
    }).annotate({ identifier: "ConfigurableUpfrontRateCardItem" }),
);

export type ConfigurableUpfrontRateCardItem = {
  readonly selector?: Selector;
  readonly constraints?: Constraints;
  readonly rateCard?: ReadonlyArray<RateCardItem>;
};

export const ListAgreementChargesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_optionalKey(Schema_Array(Charge)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListAgreementChargesOutput = {
  readonly items?: ReadonlyArray<Charge>;
  readonly nextToken?: NextToken;
};

export const ListAgreementPaymentRequestsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
      items: Schema_Array(PaymentRequestSummary),
    }),
  );

export type ListAgreementPaymentRequestsOutput = {
  readonly nextToken?: NextToken;
  readonly items: ReadonlyArray<PaymentRequestSummary>;
};

export const ListAgreementCancellationRequestsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
      items: Schema_optionalKey(
        Schema_Array(AgreementCancellationRequestSummary),
      ),
    }),
  );

export type ListAgreementCancellationRequestsOutput = {
  readonly nextToken?: NextToken;
  readonly items?: ReadonlyArray<AgreementCancellationRequestSummary>;
};

export const ListBillingAdjustmentRequestsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
      items: Schema_Array(BillingAdjustmentSummary),
    }),
  );

export type ListBillingAdjustmentRequestsOutput = {
  readonly nextToken?: NextToken;
  readonly items: ReadonlyArray<BillingAdjustmentSummary>;
};

export const BatchCreateBillingAdjustmentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingAdjustmentRequestEntries: Schema_Array(
        BatchCreateBillingAdjustmentRequestEntry,
      ),
    }),
  );

export type BatchCreateBillingAdjustmentRequestInput = {
  readonly billingAdjustmentRequestEntries: ReadonlyArray<BatchCreateBillingAdjustmentRequestEntry>;
};

export const BatchCreateBillingAdjustmentRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(BatchCreateBillingAdjustmentItem),
      errors: Schema_Array(BatchCreateBillingAdjustmentError),
    }),
  );

export type BatchCreateBillingAdjustmentRequestOutput = {
  readonly items: ReadonlyArray<BatchCreateBillingAdjustmentItem>;
  readonly errors: ReadonlyArray<BatchCreateBillingAdjustmentError>;
};

export const EndTimeBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: EndTimeBehaviorType,
    reasonCode: Schema_optionalKey(EndTimeBehaviorReasonCode),
    renewalSummary: Schema_optionalKey(RenewalSummary),
  }).annotate({ identifier: "EndTimeBehavior" }),
);

export type EndTimeBehavior = {
  readonly type: EndTimeBehaviorType;
  readonly reasonCode?: EndTimeBehaviorReasonCode;
  readonly renewalSummary?: RenewalSummary;
};

export const SearchAgreementsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    catalog: Schema_optionalKey(Catalog),
    filters: Schema_optionalKey(
      Schema_Array(Filter).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    ),
    sort: Schema_optionalKey(Sort),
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
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type SearchAgreementsInput = {
  readonly catalog?: Catalog;
  readonly filters?: ReadonlyArray<Filter>;
  readonly sort?: Sort;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ProposalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resources: Schema_optionalKey(Schema_Array(Resource)),
    offerId: Schema_optionalKey(OfferId),
    offerSetId: Schema_optionalKey(OfferSetId),
  }).annotate({ identifier: "ProposalSummary" }),
);

export type ProposalSummary = {
  readonly resources?: ReadonlyArray<Resource>;
  readonly offerId?: OfferId;
  readonly offerSetId?: OfferSetId;
};

export const AgreementEntitlement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resource: Schema_optionalKey(Resource),
    type: Schema_optionalKey(EntitlementType),
    registrationToken: Schema_optionalKey(RegistrationToken),
    status: Schema_optionalKey(AgreementEntitlementStatus),
    statusReasonCode: Schema_optionalKey(AgreementEntitlementStatusReasonCode),
    licenseArn: Schema_optionalKey(AwsArn),
  }).annotate({ identifier: "AgreementEntitlement" }),
);

export type AgreementEntitlement = {
  readonly resource?: Resource;
  readonly type?: EntitlementType;
  readonly registrationToken?: RegistrationToken;
  readonly status?: AgreementEntitlementStatus;
  readonly statusReasonCode?: AgreementEntitlementStatusReasonCode;
  readonly licenseArn?: AwsArn;
};

export const VariablePaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    currencyCode: Schema_optionalKey(CurrencyCode),
    maxTotalChargeAmount: Schema_optionalKey(BoundedString),
    configuration: Schema_optionalKey(VariablePaymentTermConfiguration),
  }).annotate({ identifier: "VariablePaymentTerm" }),
);

export type VariablePaymentTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly currencyCode?: CurrencyCode;
  readonly maxTotalChargeAmount?: BoundedString;
  readonly configuration?: VariablePaymentTermConfiguration;
};

export const PriceIncrease = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        fixedPercentage: FixedPercentage,
      }).annotate({ title: "fixedPercentage" }),
      Schema_Struct({
        percentageRange: PercentageRange,
      }).annotate({ title: "percentageRange" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PriceIncrease" }),
);

export type PriceIncrease =
  | {
      readonly fixedPercentage: FixedPercentage;
    }
  | {
      readonly percentageRange: PercentageRange;
    };

export const PaymentScheduleTermTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      schedule: Schema_optionalKey(
        Schema_Array(PaymentScheduleEntry).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      ),
    }).annotate({ identifier: "PaymentScheduleTermTemplate" }),
);

export type PaymentScheduleTermTemplate = {
  readonly schedule?: ReadonlyArray<PaymentScheduleEntry>;
};

export const ListAgreementInvoiceLineItemsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      agreementInvoiceLineItemGroupSummaries: Schema_optionalKey(
        Schema_Array(AgreementInvoiceLineItemGroupSummary),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAgreementInvoiceLineItemsOutput = {
  readonly agreementInvoiceLineItemGroupSummaries?: ReadonlyArray<AgreementInvoiceLineItemGroupSummary>;
  readonly nextToken?: NextToken;
};

export const ExpectedCharge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(ResourceId),
    time: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    amount: Schema_optionalKey(BoundedString),
    amountAfterTax: Schema_optionalKey(BoundedString),
    timing: Schema_optionalKey(Timing),
    estimatedTaxes: Schema_optionalKey(EstimatedTaxes),
  }).annotate({ identifier: "ExpectedCharge" }),
);

export type ExpectedCharge = {
  readonly id?: ResourceId;
  readonly time?: typeof Schema_Number.Type;
  readonly amount?: BoundedString;
  readonly amountAfterTax?: BoundedString;
  readonly timing?: Timing;
  readonly estimatedTaxes?: EstimatedTaxes;
};

export const RequestedTermConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        configurableUpfrontPricingTermConfiguration:
          ConfigurableUpfrontPricingTermConfiguration,
      }).annotate({ title: "configurableUpfrontPricingTermConfiguration" }),
      Schema_Struct({
        renewalTermConfiguration: RenewalTermConfiguration,
      }).annotate({ title: "renewalTermConfiguration" }),
      Schema_Struct({
        variablePaymentTermConfiguration: VariablePaymentTermConfiguration,
      }).annotate({ title: "variablePaymentTermConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RequestedTermConfiguration" }),
);

export type RequestedTermConfiguration =
  | {
      readonly configurableUpfrontPricingTermConfiguration: ConfigurableUpfrontPricingTermConfiguration;
    }
  | {
      readonly renewalTermConfiguration: RenewalTermConfiguration;
    }
  | {
      readonly variablePaymentTermConfiguration: VariablePaymentTermConfiguration;
    };

export const UsageBasedPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    currencyCode: Schema_optionalKey(CurrencyCode),
    rateCards: Schema_optionalKey(Schema_Array(UsageBasedRateCardItem)),
  }).annotate({ identifier: "UsageBasedPricingTerm" }),
);

export type UsageBasedPricingTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly currencyCode?: CurrencyCode;
  readonly rateCards?: ReadonlyArray<UsageBasedRateCardItem>;
};

export const ConfigurableUpfrontPricingTerm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: Schema_optionalKey(UnversionedTermType),
      id: Schema_optionalKey(TermId),
      currencyCode: Schema_optionalKey(CurrencyCode),
      rateCards: Schema_optionalKey(
        Schema_Array(ConfigurableUpfrontRateCardItem),
      ),
      configuration: Schema_optionalKey(
        ConfigurableUpfrontPricingTermConfiguration,
      ),
    }).annotate({ identifier: "ConfigurableUpfrontPricingTerm" }),
);

export type ConfigurableUpfrontPricingTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly currencyCode?: CurrencyCode;
  readonly rateCards?: ReadonlyArray<ConfigurableUpfrontRateCardItem>;
  readonly configuration?: ConfigurableUpfrontPricingTermConfiguration;
};

export const DescribeAgreementOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agreementId: Schema_optionalKey(ResourceId),
    acceptor: Schema_optionalKey(Acceptor),
    proposer: Schema_optionalKey(Proposer),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    acceptanceTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    agreementType: Schema_optionalKey(AgreementType),
    estimatedCharges: Schema_optionalKey(EstimatedCharges),
    proposalSummary: Schema_optionalKey(ProposalSummary),
    status: Schema_optionalKey(AgreementStatus),
    initialAgreementId: Schema_optionalKey(ResourceId),
    endTimeBehavior: Schema_optionalKey(EndTimeBehavior),
  }),
);

export type DescribeAgreementOutput = {
  readonly agreementId?: ResourceId;
  readonly acceptor?: Acceptor;
  readonly proposer?: Proposer;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly acceptanceTime?: typeof Schema_Number.Type;
  readonly agreementType?: AgreementType;
  readonly estimatedCharges?: EstimatedCharges;
  readonly proposalSummary?: ProposalSummary;
  readonly status?: AgreementStatus;
  readonly initialAgreementId?: ResourceId;
  readonly endTimeBehavior?: EndTimeBehavior;
};

export const AgreementViewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agreementId: Schema_optionalKey(ResourceId),
    acceptanceTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    agreementType: Schema_optionalKey(AgreementType),
    acceptor: Schema_optionalKey(Acceptor),
    proposer: Schema_optionalKey(Proposer),
    proposalSummary: Schema_optionalKey(ProposalSummary),
    status: Schema_optionalKey(AgreementStatus),
    entitlements: Schema_optionalKey(Schema_Array(Entitlement)),
    initialAgreementId: Schema_optionalKey(ResourceId),
    endTimeBehaviorType: Schema_optionalKey(EndTimeBehaviorType),
    endTimeBehaviorReasonCode: Schema_optionalKey(EndTimeBehaviorReasonCode),
  }).annotate({ identifier: "AgreementViewSummary" }),
);

export type AgreementViewSummary = {
  readonly agreementId?: ResourceId;
  readonly acceptanceTime?: typeof Schema_Number.Type;
  readonly startTime?: typeof Schema_Number.Type;
  readonly endTime?: typeof Schema_Number.Type;
  readonly lastUpdateTime?: typeof Schema_Number.Type;
  readonly agreementType?: AgreementType;
  readonly acceptor?: Acceptor;
  readonly proposer?: Proposer;
  readonly proposalSummary?: ProposalSummary;
  readonly status?: AgreementStatus;
  readonly entitlements?: ReadonlyArray<Entitlement>;
  readonly initialAgreementId?: ResourceId;
  readonly endTimeBehaviorType?: EndTimeBehaviorType;
  readonly endTimeBehaviorReasonCode?: EndTimeBehaviorReasonCode;
};

export const GetAgreementEntitlementsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agreementEntitlements: Schema_optionalKey(
        Schema_Array(AgreementEntitlement),
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type GetAgreementEntitlementsOutput = {
  readonly agreementEntitlements?: ReadonlyArray<AgreementEntitlement>;
  readonly nextToken?: NextToken;
};

export const TermTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        paymentScheduleTermTemplate: PaymentScheduleTermTemplate,
      }).annotate({ title: "paymentScheduleTermTemplate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TermTemplate" }),
);

export type TermTemplate = {
  readonly paymentScheduleTermTemplate: PaymentScheduleTermTemplate;
};

export const ChargeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    currencyCode: Schema_optionalKey(CurrencyCode),
    newAgreementValue: Schema_optionalKey(BoundedString),
    newAgreementValueAfterTax: Schema_optionalKey(BoundedString),
    expectedCharges: Schema_optionalKey(Schema_Array(ExpectedCharge)),
    estimatedTaxes: Schema_optionalKey(EstimatedTaxes),
    itemizedCharges: Schema_optionalKey(Schema_Array(ItemizedCharge)),
    invoicingEntity: Schema_optionalKey(InvoicingEntity),
  }).annotate({ identifier: "ChargeSummary" }),
);

export type ChargeSummary = {
  readonly currencyCode?: CurrencyCode;
  readonly newAgreementValue?: BoundedString;
  readonly newAgreementValueAfterTax?: BoundedString;
  readonly expectedCharges?: ReadonlyArray<ExpectedCharge>;
  readonly estimatedTaxes?: EstimatedTaxes;
  readonly itemizedCharges?: ReadonlyArray<ItemizedCharge>;
  readonly invoicingEntity?: InvoicingEntity;
};

export const RequestedTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: TermId,
    configuration: Schema_optionalKey(RequestedTermConfiguration),
  }).annotate({ identifier: "RequestedTerm" }),
);

export type RequestedTerm = {
  readonly id: TermId;
  readonly configuration?: RequestedTermConfiguration;
};

export const SearchAgreementsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    agreementViewSummaries: Schema_optionalKey(
      Schema_Array(AgreementViewSummary),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type SearchAgreementsOutput = {
  readonly agreementViewSummaries?: ReadonlyArray<AgreementViewSummary>;
  readonly nextToken?: NextToken;
};

export const RenewalTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(UnversionedTermType),
    id: Schema_optionalKey(TermId),
    configuration: Schema_optionalKey(RenewalTermConfiguration),
    lockoutPeriod: Schema_optionalKey(DayDuration),
    maxRenewals: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    adjustmentDeadline: Schema_optionalKey(DayDuration),
    priceIncrease: Schema_optionalKey(PriceIncrease),
    termTemplates: Schema_optionalKey(
      Schema_Array(TermTemplate).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    ),
  }).annotate({ identifier: "RenewalTerm" }),
);

export type RenewalTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly configuration?: RenewalTermConfiguration;
  readonly lockoutPeriod?: DayDuration;
  readonly maxRenewals?: typeof Schema_Number.Type;
  readonly adjustmentDeadline?: DayDuration;
  readonly priceIncrease?: PriceIncrease;
  readonly termTemplates?: ReadonlyArray<TermTemplate>;
};

export const CreateAgreementRequestOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agreementRequestId: Schema_optionalKey(AgreementRequestId),
      chargeSummary: Schema_optionalKey(ChargeSummary),
    }),
);

export type CreateAgreementRequestOutput = {
  readonly agreementRequestId?: AgreementRequestId;
  readonly chargeSummary?: ChargeSummary;
};

export const CreateAgreementRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_optionalKey(ClientToken),
      intent: Intent,
      requestedTerms: Schema_Array(RequestedTerm).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(30),
      ),
      sourceAgreementIdentifier: Schema_optionalKey(ResourceId),
      agreementProposalIdentifier: Schema_optionalKey(AgreementProposalId),
      taxConfiguration: Schema_optionalKey(TaxConfiguration),
    }),
);

export type CreateAgreementRequestInput = {
  readonly clientToken?: ClientToken;
  readonly intent: Intent;
  readonly requestedTerms: ReadonlyArray<RequestedTerm>;
  readonly sourceAgreementIdentifier?: ResourceId;
  readonly agreementProposalIdentifier?: AgreementProposalId;
  readonly taxConfiguration?: TaxConfiguration;
};

export const AcceptedTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        legalTerm: LegalTerm,
      }).annotate({ title: "legalTerm" }),
      Schema_Struct({
        supportTerm: SupportTerm,
      }).annotate({ title: "supportTerm" }),
      Schema_Struct({
        renewalTerm: RenewalTerm,
      }).annotate({ title: "renewalTerm" }),
      Schema_Struct({
        usageBasedPricingTerm: UsageBasedPricingTerm,
      }).annotate({ title: "usageBasedPricingTerm" }),
      Schema_Struct({
        configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm,
      }).annotate({ title: "configurableUpfrontPricingTerm" }),
      Schema_Struct({
        byolPricingTerm: ByolPricingTerm,
      }).annotate({ title: "byolPricingTerm" }),
      Schema_Struct({
        recurringPaymentTerm: RecurringPaymentTerm,
      }).annotate({ title: "recurringPaymentTerm" }),
      Schema_Struct({
        validityTerm: ValidityTerm,
      }).annotate({ title: "validityTerm" }),
      Schema_Struct({
        paymentScheduleTerm: PaymentScheduleTerm,
      }).annotate({ title: "paymentScheduleTerm" }),
      Schema_Struct({
        freeTrialPricingTerm: FreeTrialPricingTerm,
      }).annotate({ title: "freeTrialPricingTerm" }),
      Schema_Struct({
        fixedUpfrontPricingTerm: FixedUpfrontPricingTerm,
      }).annotate({ title: "fixedUpfrontPricingTerm" }),
      Schema_Struct({
        variablePaymentTerm: VariablePaymentTerm,
      }).annotate({ title: "variablePaymentTerm" }),
      Schema_Struct({
        netPaymentTerm: NetPaymentTerm,
      }).annotate({ title: "netPaymentTerm" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AcceptedTerm" }),
);

export type AcceptedTerm =
  | {
      readonly legalTerm: LegalTerm;
    }
  | {
      readonly supportTerm: SupportTerm;
    }
  | {
      readonly renewalTerm: RenewalTerm;
    }
  | {
      readonly usageBasedPricingTerm: UsageBasedPricingTerm;
    }
  | {
      readonly configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm;
    }
  | {
      readonly byolPricingTerm: ByolPricingTerm;
    }
  | {
      readonly recurringPaymentTerm: RecurringPaymentTerm;
    }
  | {
      readonly validityTerm: ValidityTerm;
    }
  | {
      readonly paymentScheduleTerm: PaymentScheduleTerm;
    }
  | {
      readonly freeTrialPricingTerm: FreeTrialPricingTerm;
    }
  | {
      readonly fixedUpfrontPricingTerm: FixedUpfrontPricingTerm;
    }
  | {
      readonly variablePaymentTerm: VariablePaymentTerm;
    }
  | {
      readonly netPaymentTerm: NetPaymentTerm;
    };

export const GetAgreementTermsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    acceptedTerms: Schema_optionalKey(Schema_Array(AcceptedTerm)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type GetAgreementTermsOutput = {
  readonly acceptedTerms?: ReadonlyArray<AcceptedTerm>;
  readonly nextToken?: NextToken;
};
