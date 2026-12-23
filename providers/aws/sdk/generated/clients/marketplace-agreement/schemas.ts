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
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_/-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^acr-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pr-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]*(\\.[0-9]{0,8})?$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ar-[A-Za-z0-9]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(.)+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(at-|ap-)[A-Za-z0-9]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^apr-[A-Za-z0-9]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=_-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ch-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ba-[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+=;,.@\\-_]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^aprout-[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S{1,64}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S{1,50}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z:]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+/=.:_-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z_]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9.,+:/_-]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^aplan-[A-Za-z0-9]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\p{C}]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^P([1-9]\\d{0,6}D)$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d+(\\.\\d{1,2})?$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([-+]?)P(?:([-+]?[0-9]+)D)?(T(?:([-+]?[0-9]+)H)?(?:([-+]?[0-9]+)M)?(?:([-+]?[0-9]+)(?:[.,]([0-9]{0,9}))?S)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(100(\\.0{1,2})?|[1-9]\\d?(\\.\\d{1,2})?|0(\\.\\d{1,2})?)$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(100(\\.0{1,2})?|\\d{1,2}(\\.\\d{1,2})?)$", "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^P(\\d{1,4}M|\\d{1,4}D)$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(100(\\.0{1,2})?|[1-9]\\d?(\\.\\d{1,2})?|0\\.(0[1-9]|[1-9]\\d?))$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]{2,3}(-[a-z]+)+-\\d+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:[^:]+:[^:]+:[^:]*:[^:]*:.+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

export const RequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "RequestId" }),
  ),
);

export type RequestId = typeof Schema_String.Type;

export const ExceptionMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ExceptionMessage" }),
  ),
);

export type ExceptionMessage = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CLOSED_AGREEMENT_APPROVAL"),
    Literal("QUEUED_AGREEMENT_APPROVAL"),
    Literal("INVALID_AGREEMENT_APPROVAL_ID"),
    Literal("MISSING_AGREEMENT_APPROVAL_ID"),
    Literal("DUPLICATE_PLAN_REFERENCE"),
    Literal("INVALID_PLAN_INPUTS"),
    Literal("PENDING_APPROVAL_AGREEMENT_REQUEST"),
    Literal("MISSING_BILLING_ADJUSTMENTS"),
    Literal("BILLING_ADJUSTMENTS_LIMIT_EXCEEDED"),
    Literal("MISSING_INVOICE_ID"),
    Literal("INVALID_ADJUSTMENT_AMOUNT"),
    Literal("MISSING_ADJUSTMENT_AMOUNT"),
    Literal("INVALID_REASON_CODE"),
    Literal("MISSING_REASON_CODE"),
    Literal("MISSING_DESCRIPTION"),
    Literal("INVALID_INVOICE_ADJUSTMENT_PERIOD"),
    Literal("INVALID_CURRENCY_CODE"),
    Literal("MISSING_CURRENCY_CODE"),
    Literal("EXCEEDED_MAXIMUM_ADJUSTMENT_AMOUNT"),
    Literal("MISSING_BILLING_ADJUSTMENT_REQUEST_ENTRY"),
    Literal("MULTIPLE_AGREEMENT_IDS"),
    Literal("INVALID_AGREEMENT_CANCELLATION_REQUEST_ID"),
    Literal("MISSING_AGREEMENT_CANCELLATION_REQUEST_ID"),
    Literal("MISSING_REASON"),
    Literal("INVALID_REASON"),
    Literal("INVALID_STATUS"),
    Literal("INVALID_AGREEMENT_ID"),
    Literal("MISSING_AGREEMENT_ID"),
    Literal("INVALID_CATALOG"),
    Literal("INVALID_FILTERS"),
    Literal("INVALID_FILTER_NAME"),
    Literal("MISSING_FILTER_NAME"),
    Literal("INVALID_FILTER_VALUES"),
    Literal("MISSING_FILTER_VALUES"),
    Literal("INVALID_SORT_BY"),
    Literal("INVALID_SORT_ORDER"),
    Literal("INVALID_NEXT_TOKEN"),
    Literal("INVALID_MAX_RESULTS"),
    Literal("INVALID_TERM_ID"),
    Literal("MISSING_TERM_ID"),
    Literal("MISSING_NAME"),
    Literal("INVALID_NAME"),
    Literal("INVALID_DESCRIPTION"),
    Literal("MISSING_CHARGE_AMOUNT"),
    Literal("INVALID_CHARGE_AMOUNT"),
    Literal("MISSING_PAYMENT_REQUEST_ID"),
    Literal("INVALID_PAYMENT_REQUEST_ID"),
    Literal("MISSING_PARTY_TYPE"),
    Literal("INVALID_PARTY_TYPE"),
    Literal("UNSUPPORTED_FILTERS"),
    Literal("INVALID_CLIENT_TOKEN"),
    Literal("INVALID_INTENT"),
    Literal("MISSING_INTENT"),
    Literal("INVALID_SOURCE_AGREEMENT_IDENTIFIER"),
    Literal("MISSING_SOURCE_AGREEMENT_IDENTIFIER"),
    Literal("INVALID_AGREEMENT_PROPOSAL_IDENTIFIER"),
    Literal("MISSING_AGREEMENT_PROPOSAL_IDENTIFIER"),
    Literal("INVALID_REQUESTED_TERMS"),
    Literal("MISSING_REQUESTED_TERMS"),
    Literal("INVALID_REQUESTED_TERM_ID"),
    Literal("MISSING_REQUESTED_TERM_ID"),
    Literal("INVALID_REQUESTED_TERM_CONFIGURATION"),
    Literal("MISSING_REQUESTED_TERM_CONFIGURATION"),
    Literal("INVALID_AGREEMENT_REQUEST_ID"),
    Literal("MISSING_AGREEMENT_REQUEST_ID"),
    Literal("INVALID_PURCHASE_ORDERS"),
    Literal("MISSING_PURCHASE_ORDERS"),
    Literal("INVALID_CHARGE_ID"),
    Literal("MISSING_CHARGE_ID"),
    Literal("INVALID_CHARGE_REVISION"),
    Literal("MISSING_CHARGE_REVISION"),
    Literal("INVALID_AGREEMENT_TYPE"),
    Literal("INVALID_PURCHASE_ORDER_REFERENCE"),
    Literal("INACTIVE_AGREEMENT"),
    Literal("SUPERSEDED_AGREEMENT_PROPOSAL"),
    Literal("EXPIRED_AGREEMENT_PROPOSAL"),
    Literal("INVALID_ACCEPTOR_CONTACT"),
    Literal("MISSING_MANDATORY_TERMS"),
    Literal("INCOMPATIBLE_TERMS"),
    Literal("MISSING_USAGE_AGREEMENT"),
    Literal("INVALID_INCREMENTAL_CHARGE"),
    Literal("MISSING_ACCOUNT_ADDRESS"),
    Literal("UNSUPPORTED_ACTION"),
    Literal("INVALID_REJECTION_REASON"),
    Literal("INVALID_PAYMENT_REQUEST_STATUS"),
    Literal("OTHER"),
    Literal("DUPLICATE_CHARGES"),
    Literal("UNSUPPORTED_ACCOUNT_PLAN"),
    Literal("DUPLICATE_AGREEMENT_IN_ORGANIZATION"),
    Literal("MISSING_AWS_LICENSE_MANAGER_USER_SUBSCRIPTIONS_SLR"),
    Literal("MISSING_PURCHASE_ORDER_REFERENCE"),
    Literal("INVALID_RESOURCE_ID"),
    Literal("CLOSED_AGREEMENT_REQUEST"),
    Literal("INCOMPATIBLE_AGREEMENT_REQUEST"),
    Literal("REJECTED_BY_AGREEMENT_APPROVAL_POLICY"),
    Literal("MISSING_PLAN_INPUTS"),
    Literal("INVALID_APPROVER_OUTCOME_ID_TO_OVERRIDE"),
    Literal("INVALID_NOTE"),
    Literal("MISSING_NOTE"),
    Literal("INVALID_APPROVAL_TYPE"),
    Literal("MISSING_SORT_BY"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason =
  | "CLOSED_AGREEMENT_APPROVAL"
  | "QUEUED_AGREEMENT_APPROVAL"
  | "INVALID_AGREEMENT_APPROVAL_ID"
  | "MISSING_AGREEMENT_APPROVAL_ID"
  | "DUPLICATE_PLAN_REFERENCE"
  | "INVALID_PLAN_INPUTS"
  | "PENDING_APPROVAL_AGREEMENT_REQUEST"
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
  | "INVALID_ACCEPTOR_CONTACT"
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
  | "MISSING_AWS_LICENSE_MANAGER_USER_SUBSCRIPTIONS_SLR"
  | "MISSING_PURCHASE_ORDER_REFERENCE"
  | "INVALID_RESOURCE_ID"
  | "CLOSED_AGREEMENT_REQUEST"
  | "INCOMPATIBLE_AGREEMENT_REQUEST"
  | "REJECTED_BY_AGREEMENT_APPROVAL_POLICY"
  | "MISSING_PLAN_INPUTS"
  | "INVALID_APPROVER_OUTCOME_ID_TO_OVERRIDE"
  | "INVALID_NOTE"
  | "MISSING_NOTE"
  | "INVALID_APPROVAL_TYPE"
  | "MISSING_SORT_BY";

export const AccessDeniedExceptionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INVALID_ACCOUNT_STATE"),
      Literal("DENIED_BY_PRIVATE_MARKETPLACE_POLICY"),
      Literal("FAILED_KYC_COMPLIANCE"),
      Literal("MISSING_MFA"),
      Literal("INVALID_ACCESS"),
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
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Agreement"),
    Literal("AgreementRequest"),
    Literal("AgreementProposal"),
    Literal("Charge"),
    Literal("PaymentRequest"),
    Literal("Invoice"),
    Literal("AgreementCancellationRequest"),
    Literal("BillingAdjustmentRequest"),
    Literal("AgreementApproval"),
    Literal("AgreementRequestApprovalPlan"),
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
  | "BillingAdjustmentRequest"
  | "AgreementApproval"
  | "AgreementRequestApprovalPlan";

export const AgreementId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "AgreementId" }),
  ),
);

export type AgreementId = typeof Schema_String.Type;

export const AgreementCancellationRequestId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_3.annotate({
        identifier: "AgreementCancellationRequestId",
      }),
    ),
);

export type AgreementCancellationRequestId = typeof Schema_String.Type;

export const AgreementCancellationRequestStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PENDING_APPROVAL"),
      Literal("APPROVED"),
      Literal("REJECTED"),
      Literal("CANCELLED"),
      Literal("VALIDATION_FAILED"),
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
    Union([
      Literal("INCORRECT_TERMS_ACCEPTED"),
      Literal("REPLACING_AGREEMENT"),
      Literal("TEST_AGREEMENT"),
      Literal("ALTERNATIVE_PROCUREMENT_CHANNEL"),
      Literal("PRODUCT_DISCONTINUED"),
      Literal("UNINTENDED_RENEWAL"),
      Literal("BUYER_DISSATISFACTION"),
      Literal("OTHER"),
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
      isMinLength(1),
      isMaxCodePoints(2000).annotate({
        identifier: "AgreementCancellationRequestDescription",
      }),
    ),
  );

export type AgreementCancellationRequestDescription = typeof Schema_String.Type;

export const PaymentRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "PaymentRequestId" }),
  ),
);

export type PaymentRequestId = typeof Schema_String.Type;

export const PurchaseOrderReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "PurchaseOrderReference" }),
  ),
);

export type PurchaseOrderReference = typeof Schema_String.Type;

export const PaymentRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VALIDATING"),
    Literal("VALIDATION_FAILED"),
    Literal("PENDING_APPROVAL"),
    Literal("APPROVED"),
    Literal("REJECTED"),
    Literal("CANCELLED"),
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
    isMinCodePoints(5),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "PaymentRequestName" }),
  ),
);

export type PaymentRequestName = typeof Schema_String.Type;

export const PaymentRequestDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(2000).annotate({ identifier: "PaymentRequestDescription" }),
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
    isMinCodePoints(3),
    isMaxCodePoints(3),
    schemaPattern_7.annotate({ identifier: "CurrencyCode" }),
  ),
);

export type CurrencyCode = typeof Schema_String.Type;

export const AgreementRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "AgreementRequestId" }),
  ),
);

export type AgreementRequestId = typeof Schema_String.Type;

export const BoundedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_9.annotate({ identifier: "BoundedString" }),
  ),
);

export type BoundedString = typeof Schema_String.Type;

export const AgreementCancellationRequestCancellationReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(2000).annotate({
        identifier: "AgreementCancellationRequestCancellationReason",
      }),
    ),
  );

export type AgreementCancellationRequestCancellationReason =
  typeof Schema_String.Type;

export const AgreementCancellationRequestStatusMessage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2000).annotate({
        identifier: "AgreementCancellationRequestStatusMessage",
      }),
    ),
  );

export type AgreementCancellationRequestStatusMessage =
  typeof Schema_String.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_10.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof Schema_String.Type;

export const Intent = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NEW"), Literal("AMEND"), Literal("REPLACE")]).annotate({
    identifier: "Intent",
  }),
);

export type Intent = "NEW" | "AMEND" | "REPLACE";

export const AgreementProposalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_11.annotate({ identifier: "AgreementProposalId" }),
  ),
);

export type AgreementProposalId = typeof Schema_String.Type;

export const TaxConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    taxEstimation: optionalKey(
      suspend((): Codec<TaxEstimation> => TaxEstimation).annotate({
        default: "DISABLED",
      }),
    ),
  }).annotate({ identifier: "TaxConfiguration" }),
);

export type TaxConfiguration = {
  readonly taxEstimation?: TaxEstimation;
};

export const AgreementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_12.annotate({ identifier: "AgreementType" }),
  ),
);

export type AgreementType = typeof Schema_String.Type;

export const AgreementRequestStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DRAFT"),
    Literal("PENDING_APPROVAL"),
    Literal("APPROVED"),
    Literal("ACCEPTED"),
    Literal("REJECTED"),
    Literal("CANCELLED"),
  ]).annotate({ identifier: "AgreementRequestStatus" }),
);

export type AgreementRequestStatus =
  | "DRAFT"
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "ACCEPTED"
  | "REJECTED"
  | "CANCELLED";

export const ApprovalRequirement = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REQUIRED"), Literal("NOT_REQUIRED")]).annotate({
    identifier: "ApprovalRequirement",
  }),
);

export type ApprovalRequirement = "REQUIRED" | "NOT_REQUIRED";

export const AgreementStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("ARCHIVED"),
    Literal("CANCELLED"),
    Literal("EXPIRED"),
    Literal("RENEWED"),
    Literal("REPLACED"),
    Literal("ROLLED_BACK"),
    Literal("SUPERSEDED"),
    Literal("TERMINATED"),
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

export const FreeTrialSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    trialEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FreeTrialSummary" }),
);

export type FreeTrialSummary = {
  readonly trialEndTime?: typeof Schema_Number.Type;
};

export const AgreementApprovalId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_13.annotate({ identifier: "AgreementApprovalId" }),
  ),
);

export type AgreementApprovalId = typeof Schema_String.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(8192),
    schemaPattern_14.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const InvoiceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "InvoiceDescription" }),
  ),
);

export type InvoiceDescription = typeof Schema_String.Type;

export const ChargeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "ChargeId" }),
  ),
);

export type ChargeId = typeof Schema_String.Type;

export const InvoiceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "InvoiceId" }),
  ),
);

export type InvoiceId = typeof Schema_String.Type;

export const BillingAdjustmentRequestId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_16.annotate({ identifier: "BillingAdjustmentRequestId" }),
  ),
);

export type BillingAdjustmentRequestId = typeof Schema_String.Type;

export const BillingAdjustmentReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INCORRECT_TERMS_ACCEPTED"),
      Literal("INCORRECT_METERING"),
      Literal("TEST_ENVIRONMENT_CHARGES"),
      Literal("ALTERNATIVE_PROCUREMENT_CHANNEL"),
      Literal("UNINTENDED_RENEWAL"),
      Literal("BUYER_DISSATISFACTION"),
      Literal("OTHER"),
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

export const BillingAdjustmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("VALIDATION_FAILED"),
    Literal("COMPLETED"),
  ]).annotate({ identifier: "BillingAdjustmentStatus" }),
);

export type BillingAdjustmentStatus =
  | "PENDING"
  | "VALIDATION_FAILED"
  | "COMPLETED";

export const BillingAdjustmentStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMaxCodePoints(500).annotate({
        identifier: "BillingAdjustmentStatusMessage",
      }),
    ),
);

export type BillingAdjustmentStatusMessage = typeof Schema_String.Type;

export const Catalog = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_17.annotate({ identifier: "Catalog" }),
  ),
);

export type Catalog = typeof Schema_String.Type;

export const AgreementApprovalPartyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REQUESTER"), Literal("AWS_ORGANIZATION_ADMIN")]).annotate({
    identifier: "AgreementApprovalPartyType",
  }),
);

export type AgreementApprovalPartyType = "REQUESTER" | "AWS_ORGANIZATION_ADMIN";

export const AgreementApprovalType = /* @__PURE__ */ initializeSchema(() =>
  Literal("BUYER_AGREEMENT_APPROVAL").annotate({
    identifier: "AgreementApprovalType",
  }),
);

export type AgreementApprovalType = "BUYER_AGREEMENT_APPROVAL";

export const AgreementApprovalStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_APPROVAL"),
    Literal("APPROVED"),
    Literal("REJECTED"),
    Literal("EXPIRED"),
    Literal("CANCELLED"),
  ]).annotate({ identifier: "AgreementApprovalStatus" }),
);

export type AgreementApprovalStatus =
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "EXPIRED"
  | "CANCELLED";

export const PartyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_12.annotate({ identifier: "PartyType" }),
  ),
);

export type PartyType = typeof Schema_String.Type;

export const LineItemGroupBy = /* @__PURE__ */ initializeSchema(() =>
  Literal("INVOICE_ID").annotate({ identifier: "LineItemGroupBy" }),
);

export type LineItemGroupBy = "INVOICE_ID";

export const InvoiceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INVOICE"), Literal("CREDIT_MEMO")]).annotate({
    identifier: "InvoiceType",
  }),
);

export type InvoiceType = "INVOICE" | "CREDIT_MEMO";

export const InvoiceBillingPeriod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    month: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(12).annotate({
        expected: "a value less than or equal to 12",
      }),
    ),
    year: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(2023).annotate({
        expected: "a value greater than or equal to 2023",
      }),
      isLessThanOrEqualTo(2050).annotate({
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
      isMinLength(1),
      isMaxCodePoints(2000).annotate({
        identifier: "AgreementCancellationRequestRejectionReason",
      }),
    ),
  );

export type AgreementCancellationRequestRejectionReason =
  typeof Schema_String.Type;

export const PaymentRequestRejectionReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(250).annotate({
        identifier: "PaymentRequestRejectionReason",
      }),
    ),
);

export type PaymentRequestRejectionReason = typeof Schema_String.Type;

export const TermId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_18.annotate({ identifier: "TermId" }),
  ),
);

export type TermId = typeof Schema_String.Type;

export const AgreementApprovalNote = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "AgreementApprovalNote" }),
  ),
);

export type AgreementApprovalNote = typeof Schema_String.Type;

export const ApproverOutcomeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_19.annotate({ identifier: "ApproverOutcomeId" }),
  ),
);

export type ApproverOutcomeId = typeof Schema_String.Type;

export const BillingAdjustmentDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(500).annotate({
        identifier: "BillingAdjustmentDescription",
      }),
    ),
);

export type BillingAdjustmentDescription = typeof Schema_String.Type;

export const BillingAdjustmentErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CONFLICT_EXCEPTION"),
    Literal("VALIDATION_EXCEPTION"),
    Literal("RESOURCE_NOT_FOUND_EXCEPTION"),
    Literal("INTERNAL_FAILURE"),
  ]).annotate({ identifier: "BillingAdjustmentErrorCode" }),
);

export type BillingAdjustmentErrorCode =
  | "CONFLICT_EXCEPTION"
  | "VALIDATION_EXCEPTION"
  | "RESOURCE_NOT_FOUND_EXCEPTION"
  | "INTERNAL_FAILURE";

export const TaxEstimation: Codec<TaxEstimation> =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("DISABLED"), Literal("ENABLED")]).annotate({
      identifier: "TaxEstimation",
    }),
  );

export type TaxEstimation = "DISABLED" | "ENABLED";

export const PersonName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(80),
    schemaPattern_9.annotate({ identifier: "PersonName" }),
  ),
);

export type PersonName = typeof Schema_String.Type;

export const EmailAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_20.annotate({ identifier: "EmailAddress" }),
  ),
);

export type EmailAddress = typeof Schema_String.Type;

export const ContactCompanyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "ContactCompanyName" }),
  ),
);

export type ContactCompanyName = typeof Schema_String.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_21.annotate({ identifier: "CountryCode" })),
);

export type CountryCode = typeof Schema_String.Type;

export const AWSAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_22.annotate({ identifier: "AWSAccountId" }),
  ),
);

export type AWSAccountId = typeof Schema_String.Type;

export const OfferId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_23.annotate({ identifier: "OfferId" }),
  ),
);

export type OfferId = typeof Schema_String.Type;

export const OfferSetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_24.annotate({ identifier: "OfferSetId" })),
);

export type OfferSetId = typeof Schema_String.Type;

export const PrincipalOfferId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_23.annotate({ identifier: "PrincipalOfferId" }),
  ),
);

export type PrincipalOfferId = typeof Schema_String.Type;

export const EndTimeBehaviorType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RENEW"), Literal("REPLACE"), Literal("EXPIRE")]).annotate({
    identifier: "EndTimeBehaviorType",
  }),
);

export type EndTimeBehaviorType = "RENEW" | "REPLACE" | "EXPIRE";

export const EndTimeBehaviorReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROPOSER_RENEW_OPTED_OUT"),
    Literal("ACCEPTOR_RENEW_OPTED_OUT"),
    Literal("NO_RENEWAL_TERM"),
    Literal("RENEWAL_LIMIT_EXHAUSTED"),
  ]).annotate({ identifier: "EndTimeBehaviorReasonCode" }),
);

export type EndTimeBehaviorReasonCode =
  | "PROPOSER_RENEW_OPTED_OUT"
  | "ACCEPTOR_RENEW_OPTED_OUT"
  | "NO_RENEWAL_TERM"
  | "RENEWAL_LIMIT_EXHAUSTED";

export const AgreementApprovalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_9.annotate({ identifier: "AgreementApprovalName" }),
  ),
);

export type AgreementApprovalName = typeof Schema_String.Type;

export const EntitlementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_25.annotate({ identifier: "EntitlementType" }),
  ),
);

export type EntitlementType = typeof Schema_String.Type;

export const RegistrationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_26.annotate({ identifier: "RegistrationToken" }),
  ),
);

export type RegistrationToken = typeof Schema_String.Type;

export const AgreementEntitlementStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROVISIONED"),
    Literal("SCHEDULED"),
    Literal("PENDING"),
    Literal("FAILED"),
    Literal("DEPROVISIONED"),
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
    Union([
      Literal("PROVISIONING_IN_PROGRESS"),
      Literal("FUTURE_START_DATE"),
      Literal("INVALID_PAYMENT_INSTRUMENT"),
      Literal("INCOMPATIBLE_CURRENCY"),
      Literal("ACCOUNT_SUSPENDED"),
      Literal("UNSUPPORTED_OPERATION"),
      Literal("AGREEMENT_INACTIVE"),
      Literal("AGREEMENT_ACTIVE"),
      Literal("PRODUCT_RESTRICTED"),
      Literal("DEPROVISIONING_IN_PROGRESS"),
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
  | "PRODUCT_RESTRICTED"
  | "DEPROVISIONING_IN_PROGRESS";

export const AwsArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_27.annotate({ identifier: "AwsArn" }),
  ),
);

export type AwsArn = typeof Schema_String.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_28.annotate({ identifier: "FilterName" }),
  ),
);

export type FilterName = typeof Schema_String.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_29.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof Schema_String.Type;

export const SortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_28.annotate({ identifier: "SortBy" }),
  ),
);

export type SortBy = typeof Schema_String.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = "ASCENDING" | "DESCENDING";

export const Entitlement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    licenseArn: optionalKey(Schema_String),
  }).annotate({ identifier: "Entitlement" }),
);

export type Entitlement = {
  readonly licenseArn?: typeof Schema_String.Type;
};

export const ContactType = /* @__PURE__ */ initializeSchema(() =>
  Literal("ACCEPTOR").annotate({ identifier: "ContactType" }),
);

export type ContactType = "ACCEPTOR";

export const RenewalTermConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enableAutoRenew: Schema_Boolean,
  }).annotate({ identifier: "RenewalTermConfiguration" }),
);

export type RenewalTermConfiguration = {
  readonly enableAutoRenew: typeof Schema_Boolean.Type;
};

export const Timing = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ON_ACCEPTANCE"),
    Literal("SCHEDULED"),
    Literal("BILLING_PERIOD"),
    Literal("NOT_APPLICABLE"),
  ]).annotate({ identifier: "Timing" }),
);

export type Timing =
  | "ON_ACCEPTANCE"
  | "SCHEDULED"
  | "BILLING_PERIOD"
  | "NOT_APPLICABLE";

export const AgreementResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_30.annotate({ identifier: "AgreementResourceType" }),
  ),
);

export type AgreementResourceType = typeof Schema_String.Type;

export const AgreementApprovalLevelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_9.annotate({ identifier: "AgreementApprovalLevelName" }),
  ),
);

export type AgreementApprovalLevelName = typeof Schema_String.Type;

export const AgreementApprovalPlanReference = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_31.annotate({
        identifier: "AgreementApprovalPlanReference",
      }),
    ),
);

export type AgreementApprovalPlanReference = typeof Schema_String.Type;

export const ProposerLegalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_32.annotate({ identifier: "ProposerLegalName" }),
  ),
);

export type ProposerLegalName = typeof Schema_String.Type;

export const AgreementApprovalOfferId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_23.annotate({ identifier: "AgreementApprovalOfferId" }),
  ),
);

export type AgreementApprovalOfferId = typeof Schema_String.Type;

export const AgreementApprovalOfferSetId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_24.annotate({ identifier: "AgreementApprovalOfferSetId" }),
    ),
);

export type AgreementApprovalOfferSetId = typeof Schema_String.Type;

export const OfferVisibilityScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUBLIC"), Literal("PRIVATE")]).annotate({
    identifier: "OfferVisibilityScope",
  }),
);

export type OfferVisibilityScope = "PUBLIC" | "PRIVATE";

export const AgreementApprovalPlanName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_9.annotate({ identifier: "AgreementApprovalPlanName" }),
  ),
);

export type AgreementApprovalPlanName = typeof Schema_String.Type;

export const UnversionedTermType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_12.annotate({ identifier: "UnversionedTermType" }),
  ),
);

export type UnversionedTermType = typeof Schema_String.Type;

export const DayDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(9),
    schemaPattern_33.annotate({ identifier: "DayDuration" }),
  ),
);

export type DayDuration = typeof Schema_String.Type;

export const PaymentRequestApprovalStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("AUTO_APPROVE_ON_EXPIRATION"),
      Literal("WAIT_FOR_APPROVAL"),
      Literal("AUTO_APPROVE_ON_CREATION"),
    ]).annotate({ identifier: "PaymentRequestApprovalStrategy" }),
);

export type PaymentRequestApprovalStrategy =
  | "AUTO_APPROVE_ON_EXPIRATION"
  | "WAIT_FOR_APPROVAL"
  | "AUTO_APPROVE_ON_CREATION";

export const CommitmentAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_34.annotate({ identifier: "CommitmentAmount" }),
  ),
);

export type CommitmentAmount = typeof Schema_String.Type;

export const ISO8601Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_35.annotate({ identifier: "ISO8601Duration" }),
  ),
);

export type ISO8601Duration = typeof Schema_String.Type;

export const BuyerAgreementApprovalCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requiredApprovalCount: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
      ),
    }).annotate({ identifier: "BuyerAgreementApprovalCriteria" }),
);

export type BuyerAgreementApprovalCriteria = {
  readonly requiredApprovalCount: typeof Schema_Number.Type;
};

export const AgreementApprovalResourceId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2.annotate({ identifier: "AgreementApprovalResourceId" }),
    ),
);

export type AgreementApprovalResourceId = typeof Schema_String.Type;

export const AgreementApprovalResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_36.annotate({
        identifier: "AgreementApprovalResourceType",
      }),
    ),
);

export type AgreementApprovalResourceType = typeof Schema_String.Type;

export const AgreementApprovalResourceName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_32.annotate({
        identifier: "AgreementApprovalResourceName",
      }),
    ),
);

export type AgreementApprovalResourceName = typeof Schema_String.Type;

export const AgreementApprovalDeployedOnAws = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64).annotate({
        identifier: "AgreementApprovalDeployedOnAws",
      }),
    ),
);

export type AgreementApprovalDeployedOnAws = typeof Schema_String.Type;

export const BuyerAgreementApprovalPolicyId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_37.annotate({
        identifier: "BuyerAgreementApprovalPolicyId",
      }),
    ),
);

export type BuyerAgreementApprovalPolicyId = typeof Schema_String.Type;

export const PriceProtection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Enabled"), Literal("Disabled")]).annotate({
    identifier: "PriceProtection",
  }),
);

export type PriceProtection = "Enabled" | "Disabled";

export const BuyerAgreementApprovalPolicyRuleName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_9.annotate({
        identifier: "BuyerAgreementApprovalPolicyRuleName",
      }),
    ),
  );

export type BuyerAgreementApprovalPolicyRuleName = typeof Schema_String.Type;

export const PriceIncreasePercentage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(6),
    schemaPattern_38.annotate({ identifier: "PriceIncreasePercentage" }),
  ),
);

export type PriceIncreasePercentage = typeof Schema_String.Type;

export const DiscountPercentage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_39.annotate({ identifier: "DiscountPercentage" }),
  ),
);

export type DiscountPercentage = typeof Schema_String.Type;

export const ApproverOutcomeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("PENDING_APPROVAL"),
    Literal("APPROVED"),
    Literal("REJECTED"),
    Literal("EXPIRED"),
    Literal("SKIPPED"),
  ]).annotate({ identifier: "ApproverOutcomeStatus" }),
);

export type ApproverOutcomeStatus =
  | "QUEUED"
  | "PENDING_APPROVAL"
  | "APPROVED"
  | "REJECTED"
  | "EXPIRED"
  | "SKIPPED";

export const ApproverName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "ApproverName" }),
  ),
);

export type ApproverName = typeof Schema_String.Type;

export const OffsetDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(6),
    schemaPattern_40.annotate({ identifier: "OffsetDuration" }),
  ),
);

export type OffsetDuration = typeof Schema_String.Type;

export const ChargePercentage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(6),
    schemaPattern_41.annotate({ identifier: "ChargePercentage" }),
  ),
);

export type ChargePercentage = typeof Schema_String.Type;

export const AWSRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_42.annotate({ identifier: "AWSRegion" }),
  ),
);

export type AWSRegion = typeof Schema_String.Type;

export const DiscountProductId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_9.annotate({ identifier: "DiscountProductId" }),
  ),
);

export type DiscountProductId = typeof Schema_String.Type;

export const PrincipalArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_43.annotate({ identifier: "PrincipalArn" }),
  ),
);

export type PrincipalArn = typeof Schema_String.Type;

export const OrganizationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(34),
    schemaPattern_44.annotate({ identifier: "OrganizationId" }),
  ),
);

export type OrganizationId = typeof Schema_String.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestId: optionalKey(RequestId),
    message: optionalKey(ExceptionMessage),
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
  Struct({
    requestId: optionalKey(RequestId),
    message: optionalKey(ExceptionMessage),
    reason: optionalKey(AccessDeniedExceptionReason),
  }),
);

export type AccessDeniedException = {
  readonly requestId?: RequestId;
  readonly message?: ExceptionMessage;
  readonly reason?: AccessDeniedExceptionReason;
};

export const AcceptAgreementRequestOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementId: optionalKey(ResourceId),
    }),
);

export type AcceptAgreementRequestOutput = {
  readonly agreementId?: ResourceId;
};

export const CancelAgreementInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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

export const GetAgreementContactsInput = CancelAgreementInput;

export type GetAgreementContactsInput = {
  readonly agreementId: ResourceId;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestId: optionalKey(RequestId),
    message: optionalKey(ExceptionMessage),
    resourceId: optionalKey(ResourceId),
    resourceType: optionalKey(ResourceType),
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

export const AcceptAgreementCancellationRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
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
    Struct({
      agreementId: optionalKey(AgreementId),
      agreementCancellationRequestId: optionalKey(
        AgreementCancellationRequestId,
      ),
      status: optionalKey(AgreementCancellationRequestStatus),
      reasonCode: optionalKey(AgreementCancellationRequestReasonCode),
      description: optionalKey(AgreementCancellationRequestDescription),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: optionalKey(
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

export const CancelAgreementPaymentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      paymentRequestId: PaymentRequestId,
      agreementId: AgreementId,
      purchaseOrderReference: optionalKey(PurchaseOrderReference),
    }),
  );

export type AcceptAgreementPaymentRequestInput = {
  readonly paymentRequestId: PaymentRequestId;
  readonly agreementId: AgreementId;
  readonly purchaseOrderReference?: PurchaseOrderReference;
};

export const PurchaseOrder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    chargeId: ResourceId,
    chargeRevision: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    agreementId: optionalKey(ResourceId),
    purchaseOrderReference: optionalKey(PurchaseOrderReference),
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
    Struct({
      paymentRequestId: optionalKey(PaymentRequestId),
      agreementId: optionalKey(AgreementId),
      status: optionalKey(PaymentRequestStatus),
      name: optionalKey(PaymentRequestName),
      description: optionalKey(PaymentRequestDescription),
      chargeAmount: optionalKey(PositiveAmountUpto8Decimals),
      currencyCode: optionalKey(CurrencyCode),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: optionalKey(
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
    Struct({
      paymentRequestId: optionalKey(PaymentRequestId),
      agreementId: optionalKey(AgreementId),
      status: optionalKey(PaymentRequestStatus),
      statusMessage: optionalKey(Schema_String),
      name: optionalKey(PaymentRequestName),
      description: optionalKey(PaymentRequestDescription),
      chargeAmount: optionalKey(PositiveAmountUpto8Decimals),
      currencyCode: optionalKey(CurrencyCode),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: optionalKey(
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

export const CancelAgreementRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementRequestId: AgreementRequestId,
    }),
);

export type CancelAgreementRequestInput = {
  readonly agreementRequestId: AgreementRequestId;
};

export const GetAgreementRequestInput = CancelAgreementRequestInput;

export type GetAgreementRequestInput = {
  readonly agreementRequestId: AgreementRequestId;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(RequestId),
      message: optionalKey(ExceptionMessage),
      quotaCode: optionalKey(BoundedString),
      serviceCode: optionalKey(BoundedString),
      resourceType: optionalKey(BoundedString),
      resourceId: optionalKey(ResourceId),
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
  Struct({
    name: BoundedString,
    message: BoundedString,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: BoundedString;
  readonly message: BoundedString;
};

export const EstimatedCharges = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currencyCode: optionalKey(CurrencyCode),
    agreementValue: optionalKey(BoundedString),
  }).annotate({ identifier: "EstimatedCharges" }),
);

export type EstimatedCharges = {
  readonly currencyCode?: CurrencyCode;
  readonly agreementValue?: BoundedString;
};

export const ItemizedCharge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimensionKey: optionalKey(BoundedString),
    newQuantity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    oldQuantity: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    chargeReference: optionalKey(ResourceId),
    incrementalChargeAmount: optionalKey(BoundedString),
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
  Struct({
    legalName: optionalKey(BoundedString),
    branchName: optionalKey(BoundedString),
  }).annotate({ identifier: "InvoicingEntity" }),
);

export type InvoicingEntity = {
  readonly legalName?: BoundedString;
  readonly branchName?: BoundedString;
};

export const PricingCurrencyAmount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amount: optionalKey(BoundedString),
    maxAdjustmentAmount: optionalKey(BoundedString),
    currencyCode: optionalKey(CurrencyCode),
  }).annotate({ identifier: "PricingCurrencyAmount" }),
);

export type PricingCurrencyAmount = {
  readonly amount?: BoundedString;
  readonly maxAdjustmentAmount?: BoundedString;
  readonly currencyCode?: CurrencyCode;
};

export const TaxBreakdownItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amount: optionalKey(BoundedString),
    rate: optionalKey(BoundedString),
    type: optionalKey(BoundedString),
  }).annotate({ identifier: "TaxBreakdownItem" }),
);

export type TaxBreakdownItem = {
  readonly amount?: BoundedString;
  readonly rate?: BoundedString;
  readonly type?: BoundedString;
};

export const DocumentItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(BoundedString),
    url: optionalKey(BoundedString),
    version: optionalKey(BoundedString),
  }).annotate({ identifier: "DocumentItem" }),
);

export type DocumentItem = {
  readonly type?: BoundedString;
  readonly url?: BoundedString;
  readonly version?: BoundedString;
};

export const ScheduleItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    chargeDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    chargeAmount: optionalKey(BoundedString),
  }).annotate({ identifier: "ScheduleItem" }),
);

export type ScheduleItem = {
  readonly chargeDate?: typeof Schema_Number.Type;
  readonly chargeAmount?: BoundedString;
};

export const GrantItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimensionKey: optionalKey(BoundedString),
    maxQuantity: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 1 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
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
  Struct({
    dimensionKey: BoundedString,
    dimensionValue: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(
      isInt(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = {
  readonly dimensionKey: BoundedString;
  readonly dimensionValue: typeof Schema_Number.Type;
};

export const Selector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(BoundedString),
    value: optionalKey(BoundedString),
  }).annotate({ identifier: "Selector" }),
);

export type Selector = {
  readonly type?: BoundedString;
  readonly value?: BoundedString;
};

export const Constraints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    multipleDimensionSelection: optionalKey(BoundedString),
    quantityConfiguration: optionalKey(BoundedString),
  }).annotate({ identifier: "Constraints" }),
);

export type Constraints = {
  readonly multipleDimensionSelection?: BoundedString;
  readonly quantityConfiguration?: BoundedString;
};

export const CancelAgreementCancellationRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      agreementCancellationRequestId: optionalKey(
        AgreementCancellationRequestId,
      ),
      agreementId: optionalKey(AgreementId),
      reasonCode: optionalKey(AgreementCancellationRequestReasonCode),
      description: optionalKey(AgreementCancellationRequestDescription),
      status: optionalKey(AgreementCancellationRequestStatus),
      statusMessage: optionalKey(AgreementCancellationRequestStatusMessage),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: optionalKey(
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
    Struct({
      agreementId: optionalKey(AgreementId),
      agreementCancellationRequestId: optionalKey(
        AgreementCancellationRequestId,
      ),
      status: optionalKey(AgreementCancellationRequestStatus),
      statusMessage: optionalKey(AgreementCancellationRequestStatusMessage),
      reasonCode: optionalKey(AgreementCancellationRequestReasonCode),
      description: optionalKey(AgreementCancellationRequestDescription),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: optionalKey(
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
    Struct({
      agreementId: AgreementId,
      reasonCode: AgreementCancellationRequestReasonCode,
      clientToken: optionalKey(ClientToken),
      description: optionalKey(AgreementCancellationRequestDescription),
    }),
  );

export type SendAgreementCancellationRequestInput = {
  readonly agreementId: AgreementId;
  readonly reasonCode: AgreementCancellationRequestReasonCode;
  readonly clientToken?: ClientToken;
  readonly description?: AgreementCancellationRequestDescription;
};

export const Charge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(ResourceId),
    revision: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    agreementId: optionalKey(ResourceId),
    agreementType: optionalKey(AgreementType),
    purchaseOrderReference: optionalKey(PurchaseOrderReference),
    currencyCode: optionalKey(CurrencyCode),
    amount: optionalKey(BoundedString),
    time: optionalKey(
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

export const GetAgreementApprovalInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementApprovalId: AgreementApprovalId,
  }),
);

export type GetAgreementApprovalInput = {
  readonly agreementApprovalId: AgreementApprovalId;
};

export const GetAgreementEntitlementsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementId: ResourceId,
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
      nextToken: optionalKey(NextToken),
    }),
);

export type GetAgreementEntitlementsInput = {
  readonly agreementId: ResourceId;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const GetAgreementRequestApprovalPlansInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreementRequestId: AgreementRequestId,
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
      nextToken: optionalKey(NextToken),
    }),
  );

export type GetAgreementRequestApprovalPlansInput = {
  readonly agreementRequestId: AgreementRequestId;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const GetAgreementRequestTermsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementRequestId: AgreementRequestId,
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type GetAgreementRequestTermsInput = {
  readonly agreementRequestId: AgreementRequestId;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const GetAgreementTermsInput = GetAgreementEntitlementsInput;

export type GetAgreementTermsInput = {
  readonly agreementId: ResourceId;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const SendAgreementPaymentRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentRequestId: optionalKey(PaymentRequestId),
      agreementId: optionalKey(AgreementId),
      status: optionalKey(PaymentRequestStatus),
      name: optionalKey(PaymentRequestName),
      description: optionalKey(PaymentRequestDescription),
      invoiceDescription: optionalKey(InvoiceDescription),
      chargeAmount: optionalKey(PositiveAmountUpto8Decimals),
      currencyCode: optionalKey(CurrencyCode),
      createdAt: optionalKey(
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
  readonly invoiceDescription?: InvoiceDescription;
  readonly chargeAmount?: PositiveAmountUpto8Decimals;
  readonly currencyCode?: CurrencyCode;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const AgreementApprovalPurchaseOrder = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      chargeId: ChargeId,
      purchaseOrderReference: optionalKey(PurchaseOrderReference),
    }).annotate({ identifier: "AgreementApprovalPurchaseOrder" }),
);

export type AgreementApprovalPurchaseOrder = {
  readonly chargeId: ChargeId;
  readonly purchaseOrderReference?: PurchaseOrderReference;
};

export const GetAgreementPaymentRequestOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentRequestId: optionalKey(PaymentRequestId),
      agreementId: optionalKey(AgreementId),
      status: optionalKey(PaymentRequestStatus),
      statusMessage: optionalKey(Schema_String),
      name: optionalKey(PaymentRequestName),
      description: optionalKey(PaymentRequestDescription),
      invoiceDescription: optionalKey(InvoiceDescription),
      chargeId: optionalKey(ChargeId),
      chargeAmount: optionalKey(PositiveAmountUpto8Decimals),
      currencyCode: optionalKey(CurrencyCode),
      invoiceId: optionalKey(InvoiceId),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: optionalKey(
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
  readonly invoiceDescription?: InvoiceDescription;
  readonly chargeId?: ChargeId;
  readonly chargeAmount?: PositiveAmountUpto8Decimals;
  readonly currencyCode?: CurrencyCode;
  readonly invoiceId?: InvoiceId;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const PaymentRequestSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    paymentRequestId: optionalKey(PaymentRequestId),
    agreementId: optionalKey(AgreementId),
    status: optionalKey(PaymentRequestStatus),
    name: optionalKey(PaymentRequestName),
    chargeId: optionalKey(ChargeId),
    chargeAmount: optionalKey(PositiveAmountUpto8Decimals),
    currencyCode: optionalKey(CurrencyCode),
    invoiceId: optionalKey(InvoiceId),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: optionalKey(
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
  readonly invoiceId?: InvoiceId;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const GetBillingAdjustmentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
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
    Struct({
      billingAdjustmentRequestId: BillingAdjustmentRequestId,
      agreementId: AgreementId,
      adjustmentReasonCode: BillingAdjustmentReasonCode,
      description: optionalKey(Schema_String),
      originalInvoiceId: InvoiceId,
      adjustmentAmount: PositiveAmountUpto8Decimals,
      currencyCode: CurrencyCode,
      status: BillingAdjustmentStatus,
      statusMessage: optionalKey(BillingAdjustmentStatusMessage),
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

export const ListAgreementChargesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: optionalKey(Catalog),
    agreementId: optionalKey(ResourceId),
    agreementType: optionalKey(AgreementType),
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
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAgreementChargesInput = {
  readonly catalog?: Catalog;
  readonly agreementId?: ResourceId;
  readonly agreementType?: AgreementType;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListAgreementRequestsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: optionalKey(Catalog),
    status: optionalKey(AgreementRequestStatus),
    resourceId: optionalKey(ResourceId),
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
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAgreementRequestsInput = {
  readonly catalog?: Catalog;
  readonly status?: AgreementRequestStatus;
  readonly resourceId?: ResourceId;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListBillingAdjustmentRequestsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreementId: optionalKey(AgreementId),
      status: optionalKey(BillingAdjustmentStatus),
      createdAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      createdBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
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
      catalog: optionalKey(Catalog),
      agreementType: optionalKey(AgreementType),
      nextToken: optionalKey(NextToken),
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
    Struct({
      agreementCancellationRequestId: optionalKey(
        AgreementCancellationRequestId,
      ),
      agreementId: optionalKey(AgreementId),
      status: optionalKey(AgreementCancellationRequestStatus),
      reasonCode: optionalKey(AgreementCancellationRequestReasonCode),
      agreementType: optionalKey(AgreementType),
      catalog: optionalKey(Catalog),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      updatedAt: optionalKey(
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
  Struct({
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

export const ListAgreementApprovalsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      catalog: optionalKey(Catalog),
      partyType: AgreementApprovalPartyType,
      agreementRequestId: optionalKey(AgreementRequestId),
      approvalType: optionalKey(AgreementApprovalType),
      status: optionalKey(AgreementApprovalStatus),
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
      nextToken: optionalKey(NextToken),
    }),
);

export type ListAgreementApprovalsInput = {
  readonly catalog?: Catalog;
  readonly partyType: AgreementApprovalPartyType;
  readonly agreementRequestId?: AgreementRequestId;
  readonly approvalType?: AgreementApprovalType;
  readonly status?: AgreementApprovalStatus;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: NextToken;
};

export const ListAgreementCancellationRequestsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      partyType: PartyType,
      agreementId: optionalKey(AgreementId),
      status: optionalKey(AgreementCancellationRequestStatus),
      agreementType: optionalKey(AgreementType),
      catalog: optionalKey(Catalog),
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
      nextToken: optionalKey(NextToken),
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

export const ListAgreementPaymentRequestsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      partyType: PartyType,
      agreementType: optionalKey(AgreementType),
      catalog: optionalKey(Catalog),
      agreementId: optionalKey(AgreementId),
      status: optionalKey(PaymentRequestStatus),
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
      nextToken: optionalKey(NextToken),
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

export const ListAgreementInvoiceLineItemsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreementId: ResourceId,
      groupBy: LineItemGroupBy,
      invoiceId: optionalKey(ResourceId),
      invoiceType: optionalKey(InvoiceType),
      invoiceBillingPeriod: optionalKey(InvoiceBillingPeriod),
      beforeIssuedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      afterIssuedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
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
      nextToken: optionalKey(NextToken),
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
    Struct({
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
    Struct({
      paymentRequestId: PaymentRequestId,
      agreementId: AgreementId,
      rejectionReason: optionalKey(PaymentRequestRejectionReason),
    }),
  );

export type RejectAgreementPaymentRequestInput = {
  readonly paymentRequestId: PaymentRequestId;
  readonly agreementId: AgreementId;
  readonly rejectionReason?: PaymentRequestRejectionReason;
};

export const SendAgreementPaymentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(ClientToken),
      agreementId: AgreementId,
      termId: TermId,
      name: PaymentRequestName,
      chargeAmount: PositiveAmountUpto8Decimals,
      description: optionalKey(PaymentRequestDescription),
      invoiceDescription: optionalKey(InvoiceDescription),
    }),
  );

export type SendAgreementPaymentRequestInput = {
  readonly clientToken?: ClientToken;
  readonly agreementId: AgreementId;
  readonly termId: TermId;
  readonly name: PaymentRequestName;
  readonly chargeAmount: PositiveAmountUpto8Decimals;
  readonly description?: PaymentRequestDescription;
  readonly invoiceDescription?: InvoiceDescription;
};

export const BuyerAgreementApprovalRejectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreementApprovalId: AgreementApprovalId,
      note: AgreementApprovalNote,
      approverOutcomeIdToOverride: optionalKey(ApproverOutcomeId),
    }).annotate({ identifier: "BuyerAgreementApprovalRejectionInput" }),
  );

export type BuyerAgreementApprovalRejectionInput = {
  readonly agreementApprovalId: AgreementApprovalId;
  readonly note: AgreementApprovalNote;
  readonly approverOutcomeIdToOverride?: ApproverOutcomeId;
};

export const BatchCreateBillingAdjustmentRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreementId: AgreementId,
      originalInvoiceId: InvoiceId,
      adjustmentAmount: PositiveAmountUpto8Decimals,
      currencyCode: CurrencyCode,
      adjustmentReasonCode: BillingAdjustmentReasonCode,
      description: optionalKey(BillingAdjustmentDescription),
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
    Struct({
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

export const AcceptorContact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firstName: PersonName,
    lastName: PersonName,
    emailAddress: EmailAddress,
    companyName: ContactCompanyName,
    countryCode: CountryCode,
  }).annotate({ identifier: "AcceptorContact", format: "password" }),
);

export type AcceptorContact = {
  readonly firstName: PersonName;
  readonly lastName: PersonName;
  readonly emailAddress: EmailAddress;
  readonly companyName: ContactCompanyName;
  readonly countryCode: CountryCode;
};

export const Acceptor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(AWSAccountId),
  }).annotate({ identifier: "Acceptor" }),
);

export type Acceptor = {
  readonly accountId?: AWSAccountId;
};

export const Proposer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(AWSAccountId),
  }).annotate({ identifier: "Proposer" }),
);

export type Proposer = {
  readonly accountId?: AWSAccountId;
};

export const AgreementApprovalRequester = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: AWSAccountId,
  }).annotate({ identifier: "AgreementApprovalRequester" }),
);

export type AgreementApprovalRequester = {
  readonly accountId: AWSAccountId;
};

export const RenewalSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    offerId: optionalKey(OfferId),
  }).annotate({ identifier: "RenewalSummary" }),
);

export type RenewalSummary = {
  readonly offerId?: OfferId;
};

export const AgreementApprovalSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    approvalType: AgreementApprovalType,
    agreementRequestId: AgreementRequestId,
    agreementApprovalId: AgreementApprovalId,
    name: AgreementApprovalName,
    status: AgreementApprovalStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expiresAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    approvalNeededBy: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AgreementApprovalSummary" }),
);

export type AgreementApprovalSummary = {
  readonly approvalType: AgreementApprovalType;
  readonly agreementRequestId: AgreementRequestId;
  readonly agreementApprovalId: AgreementApprovalId;
  readonly name: AgreementApprovalName;
  readonly status: AgreementApprovalStatus;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly approvalNeededBy: typeof Schema_Number.Type;
};

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(FilterName),
    values: optionalKey(
      Schema_Array(FilterValue).check(isMinLength(1), isMaxLength(1)),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = {
  readonly name?: FilterName;
  readonly values?: ReadonlyArray<FilterValue>;
};

export const Sort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sortBy: optionalKey(SortBy),
    sortOrder: optionalKey(SortOrder),
  }).annotate({ identifier: "Sort" }),
);

export type Sort = {
  readonly sortBy?: SortBy;
  readonly sortOrder?: SortOrder;
};

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(ResourceId),
    type: optionalKey(AgreementResourceType),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = {
  readonly id?: ResourceId;
  readonly type?: AgreementResourceType;
};

export const BuyerAgreementApprovalPlanInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      planReference: AgreementApprovalPlanReference,
      requesterNote: optionalKey(AgreementApprovalNote),
    }).annotate({ identifier: "BuyerAgreementApprovalPlanInput" }),
);

export type BuyerAgreementApprovalPlanInput = {
  readonly planReference: AgreementApprovalPlanReference;
  readonly requesterNote?: AgreementApprovalNote;
};

export const AgreementApprovalProposer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: AWSAccountId,
    legalName: ProposerLegalName,
  }).annotate({ identifier: "AgreementApprovalProposer" }),
);

export type AgreementApprovalProposer = {
  readonly accountId: AWSAccountId;
  readonly legalName: ProposerLegalName;
};

export const SupportTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    refundPolicy: optionalKey(BoundedString),
  }).annotate({ identifier: "SupportTerm" }),
);

export type SupportTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly refundPolicy?: BoundedString;
};

export const ByolPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
  }).annotate({ identifier: "ByolPricingTerm" }),
);

export type ByolPricingTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
};

export const RecurringPaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    currencyCode: optionalKey(CurrencyCode),
    billingPeriod: optionalKey(BoundedString),
    price: optionalKey(BoundedString),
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
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    agreementDuration: optionalKey(BoundedString),
    agreementStartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    agreementEndDate: optionalKey(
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
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    paymentDuePeriod: optionalKey(BoundedString),
  }).annotate({ identifier: "NetPaymentTerm" }),
);

export type NetPaymentTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly paymentDuePeriod?: BoundedString;
};

export const CommitmentTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: UnversionedTermType,
    id: optionalKey(TermId),
    totalAmount: optionalKey(CommitmentAmount),
    currencyCode: optionalKey(CurrencyCode),
  }).annotate({ identifier: "CommitmentTerm" }),
);

export type CommitmentTerm = {
  readonly type: UnversionedTermType;
  readonly id?: TermId;
  readonly totalAmount?: CommitmentAmount;
  readonly currencyCode?: CurrencyCode;
};

export const VariablePaymentTermConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      paymentRequestApprovalStrategy: PaymentRequestApprovalStrategy,
      expirationDuration: optionalKey(ISO8601Duration),
    }).annotate({ identifier: "VariablePaymentTermConfiguration" }),
  );

export type VariablePaymentTermConfiguration = {
  readonly paymentRequestApprovalStrategy: PaymentRequestApprovalStrategy;
  readonly expirationDuration?: ISO8601Duration;
};

export const AgreementApprovalResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: AgreementApprovalResourceId,
    type: AgreementApprovalResourceType,
    name: AgreementApprovalResourceName,
    deployedOnAws: optionalKey(AgreementApprovalDeployedOnAws),
  }).annotate({ identifier: "AgreementApprovalResource" }),
);

export type AgreementApprovalResource = {
  readonly id: AgreementApprovalResourceId;
  readonly type: AgreementApprovalResourceType;
  readonly name: AgreementApprovalResourceName;
  readonly deployedOnAws?: AgreementApprovalDeployedOnAws;
};

export const BuyerAgreementApprovalPolicyRule =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: BuyerAgreementApprovalPolicyRuleName,
    }).annotate({ identifier: "BuyerAgreementApprovalPolicyRule" }),
  );

export type BuyerAgreementApprovalPolicyRule = {
  readonly name: BuyerAgreementApprovalPolicyRuleName;
};

export const FixedPercentage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(PriceIncreasePercentage),
  }).annotate({ identifier: "FixedPercentage" }),
);

export type FixedPercentage = {
  readonly value?: PriceIncreasePercentage;
};

export const PercentageRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minValue: optionalKey(PriceIncreasePercentage),
    maxValue: optionalKey(PriceIncreasePercentage),
    defaultValue: optionalKey(PriceIncreasePercentage),
  }).annotate({ identifier: "PercentageRange" }),
);

export type PercentageRange = {
  readonly minValue?: PriceIncreasePercentage;
  readonly maxValue?: PriceIncreasePercentage;
  readonly defaultValue?: PriceIncreasePercentage;
};

export const DimensionDiscount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimensionKey: optionalKey(BoundedString),
    discountPercentage: optionalKey(DiscountPercentage),
  }).annotate({ identifier: "DimensionDiscount" }),
);

export type DimensionDiscount = {
  readonly dimensionKey?: BoundedString;
  readonly discountPercentage?: DiscountPercentage;
};

export const EmailApprover = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    emailAddress: EmailAddress,
    name: optionalKey(ApproverName),
  }).annotate({ identifier: "EmailApprover" }),
);

export type EmailApprover = {
  readonly emailAddress: EmailAddress;
  readonly name?: ApproverName;
};

export const ProcurementToolApprover = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ApproverName,
  }).annotate({ identifier: "ProcurementToolApprover" }),
);

export type ProcurementToolApprover = {
  readonly name: ApproverName;
};

export const PaymentScheduleEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    chargeDateOffset: optionalKey(OffsetDuration),
    chargePercentage: optionalKey(ChargePercentage),
    dayOfMonth: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(31).annotate({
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

export const RegionalPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: AWSRegion,
    price: BoundedString,
  }).annotate({ identifier: "RegionalPrice" }),
);

export type RegionalPrice = {
  readonly region: AWSRegion;
  readonly price: BoundedString;
};

export const DiscountProduct = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(DiscountProductId),
  }).annotate({ identifier: "DiscountProduct" }),
);

export type DiscountProduct = {
  readonly id?: DiscountProductId;
};

export const CallerIdentity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    principalArn: PrincipalArn,
  }).annotate({ identifier: "CallerIdentity" }),
);

export type CallerIdentity = {
  readonly principalArn: PrincipalArn;
};

export const AwsOrganizationAdminApprover = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      organizationId: OrganizationId,
    }).annotate({ identifier: "AwsOrganizationAdminApprover" }),
);

export type AwsOrganizationAdminApprover = {
  readonly organizationId: OrganizationId;
};

export const AcceptAgreementRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementRequestId: AgreementRequestId,
      purchaseOrders: optionalKey(
        Schema_Array(PurchaseOrder).check(isMinLength(1), isMaxLength(86)),
      ),
    }),
);

export type AcceptAgreementRequestInput = {
  readonly agreementRequestId: AgreementRequestId;
  readonly purchaseOrders?: ReadonlyArray<PurchaseOrder>;
};

export const UpdatePurchaseOrdersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    purchaseOrders: Schema_Array(PurchaseOrder).check(
      isMinLength(1),
      isMaxLength(86),
    ),
  }),
);

export type UpdatePurchaseOrdersInput = {
  readonly purchaseOrders: ReadonlyArray<PurchaseOrder>;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestId: optionalKey(RequestId),
    message: optionalKey(ExceptionMessage),
    reason: optionalKey(ValidationExceptionReason),
    fields: optionalKey(Schema_Array(ValidationExceptionField)),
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
    Struct({
      agreementId: optionalKey(ResourceId),
      invoiceId: optionalKey(ResourceId),
      pricingCurrencyAmount: optionalKey(PricingCurrencyAmount),
      invoiceBillingPeriod: optionalKey(InvoiceBillingPeriod),
      issuedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      invoiceType: optionalKey(InvoiceType),
      invoicingEntity: optionalKey(InvoicingEntity),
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
  Struct({
    breakdown: optionalKey(Schema_Array(TaxBreakdownItem)),
    totalAmount: optionalKey(BoundedString),
  }).annotate({ identifier: "EstimatedTaxes" }),
);

export type EstimatedTaxes = {
  readonly breakdown?: ReadonlyArray<TaxBreakdownItem>;
  readonly totalAmount?: BoundedString;
};

export const LegalTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    documents: optionalKey(Schema_Array(DocumentItem)),
  }).annotate({ identifier: "LegalTerm" }),
);

export type LegalTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly documents?: ReadonlyArray<DocumentItem>;
};

export const PaymentScheduleTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    currencyCode: optionalKey(CurrencyCode),
    schedule: optionalKey(Schema_Array(ScheduleItem)),
  }).annotate({ identifier: "PaymentScheduleTerm" }),
);

export type PaymentScheduleTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly currencyCode?: CurrencyCode;
  readonly schedule?: ReadonlyArray<ScheduleItem>;
};

export const FreeTrialPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    duration: optionalKey(BoundedString),
    grants: optionalKey(Schema_Array(GrantItem)),
  }).annotate({ identifier: "FreeTrialPricingTerm" }),
);

export type FreeTrialPricingTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly duration?: BoundedString;
  readonly grants?: ReadonlyArray<GrantItem>;
};

export const FixedUpfrontPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    currencyCode: optionalKey(CurrencyCode),
    duration: optionalKey(BoundedString),
    price: optionalKey(BoundedString),
    grants: optionalKey(Schema_Array(GrantItem)),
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
    Struct({
      selectorValue: BoundedString,
      dimensions: Schema_Array(Dimension).check(isMinLength(1)),
    }).annotate({ identifier: "ConfigurableUpfrontPricingTermConfiguration" }),
  );

export type ConfigurableUpfrontPricingTermConfiguration = {
  readonly selectorValue: BoundedString;
  readonly dimensions: ReadonlyArray<Dimension>;
};

export const ListAgreementChargesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(Schema_Array(Charge)),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListAgreementChargesOutput = {
  readonly items?: ReadonlyArray<Charge>;
  readonly nextToken?: NextToken;
};

export const BuyerAgreementApprovalApproverInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreementApprovalId: AgreementApprovalId,
      purchaseOrders: optionalKey(
        Schema_Array(AgreementApprovalPurchaseOrder).check(
          isMinLength(1),
          isMaxLength(86),
        ),
      ),
      note: optionalKey(AgreementApprovalNote),
      approverOutcomeIdToOverride: optionalKey(ApproverOutcomeId),
    }).annotate({ identifier: "BuyerAgreementApprovalApproverInput" }),
  );

export type BuyerAgreementApprovalApproverInput = {
  readonly agreementApprovalId: AgreementApprovalId;
  readonly purchaseOrders?: ReadonlyArray<AgreementApprovalPurchaseOrder>;
  readonly note?: AgreementApprovalNote;
  readonly approverOutcomeIdToOverride?: ApproverOutcomeId;
};

export const AwsOrganizationApproverOutcome = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      note: optionalKey(AgreementApprovalNote),
      status: ApproverOutcomeStatus,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      approverOutcomeId: optionalKey(ApproverOutcomeId),
      purchaseOrders: optionalKey(
        Schema_Array(AgreementApprovalPurchaseOrder).check(
          isMinLength(1),
          isMaxLength(86),
        ),
      ),
    }).annotate({ identifier: "AwsOrganizationApproverOutcome" }),
);

export type AwsOrganizationApproverOutcome = {
  readonly note?: AgreementApprovalNote;
  readonly status: ApproverOutcomeStatus;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly approverOutcomeId?: ApproverOutcomeId;
  readonly purchaseOrders?: ReadonlyArray<AgreementApprovalPurchaseOrder>;
};

export const ListAgreementPaymentRequestsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(NextToken),
      items: Schema_Array(PaymentRequestSummary),
    }),
  );

export type ListAgreementPaymentRequestsOutput = {
  readonly nextToken?: NextToken;
  readonly items: ReadonlyArray<PaymentRequestSummary>;
};

export const ListAgreementCancellationRequestsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(NextToken),
      items: optionalKey(Schema_Array(AgreementCancellationRequestSummary)),
    }),
  );

export type ListAgreementCancellationRequestsOutput = {
  readonly nextToken?: NextToken;
  readonly items?: ReadonlyArray<AgreementCancellationRequestSummary>;
};

export const ListBillingAdjustmentRequestsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(NextToken),
      items: Schema_Array(BillingAdjustmentSummary),
    }),
  );

export type ListBillingAdjustmentRequestsOutput = {
  readonly nextToken?: NextToken;
  readonly items: ReadonlyArray<BillingAdjustmentSummary>;
};

export const RejectAgreementApprovalInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      buyerAgreementApprovalRejectionInput: optionalKey(
        BuyerAgreementApprovalRejectionInput,
      ),
    }),
);

export type RejectAgreementApprovalInput = {
  readonly buyerAgreementApprovalRejectionInput?: BuyerAgreementApprovalRejectionInput;
};

export const BatchCreateBillingAdjustmentRequestInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      items: Schema_Array(BatchCreateBillingAdjustmentItem),
      errors: Schema_Array(BatchCreateBillingAdjustmentError),
    }),
  );

export type BatchCreateBillingAdjustmentRequestOutput = {
  readonly items: ReadonlyArray<BatchCreateBillingAdjustmentItem>;
  readonly errors: ReadonlyArray<BatchCreateBillingAdjustmentError>;
};

export const GetAgreementContactsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    acceptorContact: optionalKey(AcceptorContact),
  }),
);

export type GetAgreementContactsOutput = {
  readonly acceptorContact?: AcceptorContact;
};

export const EndTimeBehavior = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: EndTimeBehaviorType,
    reasonCode: optionalKey(EndTimeBehaviorReasonCode),
    renewalSummary: optionalKey(RenewalSummary),
  }).annotate({ identifier: "EndTimeBehavior" }),
);

export type EndTimeBehavior = {
  readonly type: EndTimeBehaviorType;
  readonly reasonCode?: EndTimeBehaviorReasonCode;
  readonly renewalSummary?: RenewalSummary;
};

export const ListAgreementApprovalsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(AgreementApprovalSummary),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListAgreementApprovalsOutput = {
  readonly items: ReadonlyArray<AgreementApprovalSummary>;
  readonly nextToken?: NextToken;
};

export const StartAgreementApprovalsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      approvalSummaries: Schema_Array(AgreementApprovalSummary),
    }),
);

export type StartAgreementApprovalsOutput = {
  readonly approvalSummaries: ReadonlyArray<AgreementApprovalSummary>;
};

export const SearchAgreementsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: optionalKey(Catalog),
    filters: optionalKey(
      Schema_Array(Filter).check(isMinLength(1), isMaxLength(10)),
    ),
    sort: optionalKey(Sort),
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
    nextToken: optionalKey(NextToken),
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
  Struct({
    resources: optionalKey(Schema_Array(Resource)),
    offerId: optionalKey(OfferId),
    offerSetId: optionalKey(OfferSetId),
    principalOfferId: optionalKey(PrincipalOfferId),
  }).annotate({ identifier: "ProposalSummary" }),
);

export type ProposalSummary = {
  readonly resources?: ReadonlyArray<Resource>;
  readonly offerId?: OfferId;
  readonly offerSetId?: OfferSetId;
  readonly principalOfferId?: PrincipalOfferId;
};

export const AgreementEntitlement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resource: optionalKey(Resource),
    type: optionalKey(EntitlementType),
    registrationToken: optionalKey(RegistrationToken),
    status: optionalKey(AgreementEntitlementStatus),
    statusReasonCode: optionalKey(AgreementEntitlementStatusReasonCode),
    licenseArn: optionalKey(AwsArn),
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

export const AgreementApprovalPlanInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        buyerAgreementApprovalPlanInput: BuyerAgreementApprovalPlanInput,
      }).annotate({ title: "buyerAgreementApprovalPlanInput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgreementApprovalPlanInput" }),
);

export type AgreementApprovalPlanInput = {
  readonly buyerAgreementApprovalPlanInput: BuyerAgreementApprovalPlanInput;
};

export const VariablePaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    currencyCode: optionalKey(CurrencyCode),
    maxTotalChargeAmount: optionalKey(BoundedString),
    configuration: optionalKey(VariablePaymentTermConfiguration),
    paymentRequestApprovalStrategies: optionalKey(
      Schema_Array(PaymentRequestApprovalStrategy).check(isMaxLength(3)),
    ),
  }).annotate({ identifier: "VariablePaymentTerm" }),
);

export type VariablePaymentTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly currencyCode?: CurrencyCode;
  readonly maxTotalChargeAmount?: BoundedString;
  readonly configuration?: VariablePaymentTermConfiguration;
  readonly paymentRequestApprovalStrategies?: ReadonlyArray<PaymentRequestApprovalStrategy>;
};

export const AgreementApprovalProposalSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      offerId: AgreementApprovalOfferId,
      offerSetId: optionalKey(AgreementApprovalOfferSetId),
      resources: optionalKey(
        Schema_Array(AgreementApprovalResource).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      visibilityScope: OfferVisibilityScope,
    }).annotate({ identifier: "AgreementApprovalProposalSummary" }),
  );

export type AgreementApprovalProposalSummary = {
  readonly offerId: AgreementApprovalOfferId;
  readonly offerSetId?: AgreementApprovalOfferSetId;
  readonly resources?: ReadonlyArray<AgreementApprovalResource>;
  readonly visibilityScope: OfferVisibilityScope;
};

export const BuyerAgreementApprovalPolicySource =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      approvalPolicyId: BuyerAgreementApprovalPolicyId,
      approvalPolicyRevision: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      matchedRules: Schema_Array(BuyerAgreementApprovalPolicyRule).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }).annotate({ identifier: "BuyerAgreementApprovalPolicySource" }),
  );

export type BuyerAgreementApprovalPolicySource = {
  readonly approvalPolicyId: BuyerAgreementApprovalPolicyId;
  readonly approvalPolicyRevision?: typeof Schema_Number.Type;
  readonly matchedRules: ReadonlyArray<BuyerAgreementApprovalPolicyRule>;
};

export const PriceIncrease = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        fixedPercentage: FixedPercentage,
      }).annotate({ title: "fixedPercentage" }),
      Struct({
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
    Struct({
      schedule: optionalKey(
        Schema_Array(PaymentScheduleEntry).check(
          isMinLength(1),
          isMaxLength(200),
        ),
      ),
    }).annotate({ identifier: "PaymentScheduleTermTemplate" }),
);

export type PaymentScheduleTermTemplate = {
  readonly schedule?: ReadonlyArray<PaymentScheduleEntry>;
};

export const RateCardItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimensionKey: optionalKey(BoundedString),
    price: optionalKey(BoundedString),
    regionalPrices: optionalKey(
      Schema_Array(RegionalPrice).check(isMinLength(1), isMaxLength(50)),
    ),
  }).annotate({ identifier: "RateCardItem" }),
);

export type RateCardItem = {
  readonly dimensionKey?: BoundedString;
  readonly price?: BoundedString;
  readonly regionalPrices?: ReadonlyArray<RegionalPrice>;
};

export const DiscountAppliesTo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    products: optionalKey(Schema_Array(DiscountProduct).check(isMinLength(1))),
  }).annotate({ identifier: "DiscountAppliesTo" }),
);

export type DiscountAppliesTo = {
  readonly products?: ReadonlyArray<DiscountProduct>;
};

export const EmailApproverOutcome = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    note: optionalKey(AgreementApprovalNote),
    status: ApproverOutcomeStatus,
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    approverOutcomeId: optionalKey(ApproverOutcomeId),
    emailAddress: EmailAddress,
    name: optionalKey(ApproverName),
    purchaseOrders: optionalKey(
      Schema_Array(AgreementApprovalPurchaseOrder).check(
        isMinLength(1),
        isMaxLength(86),
      ),
    ),
    overriddenBy: optionalKey(CallerIdentity),
  }).annotate({ identifier: "EmailApproverOutcome" }),
);

export type EmailApproverOutcome = {
  readonly note?: AgreementApprovalNote;
  readonly status: ApproverOutcomeStatus;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly approverOutcomeId?: ApproverOutcomeId;
  readonly emailAddress: EmailAddress;
  readonly name?: ApproverName;
  readonly purchaseOrders?: ReadonlyArray<AgreementApprovalPurchaseOrder>;
  readonly overriddenBy?: CallerIdentity;
};

export const ProcurementToolApproverOutcome = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      note: optionalKey(AgreementApprovalNote),
      status: ApproverOutcomeStatus,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      approverOutcomeId: optionalKey(ApproverOutcomeId),
      name: ApproverName,
      purchaseOrders: optionalKey(
        Schema_Array(AgreementApprovalPurchaseOrder).check(
          isMinLength(1),
          isMaxLength(86),
        ),
      ),
      overriddenBy: optionalKey(CallerIdentity),
    }).annotate({ identifier: "ProcurementToolApproverOutcome" }),
);

export type ProcurementToolApproverOutcome = {
  readonly note?: AgreementApprovalNote;
  readonly status: ApproverOutcomeStatus;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly approverOutcomeId?: ApproverOutcomeId;
  readonly name: ApproverName;
  readonly purchaseOrders?: ReadonlyArray<AgreementApprovalPurchaseOrder>;
  readonly overriddenBy?: CallerIdentity;
};

export const Approver = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        emailApprover: EmailApprover,
      }).annotate({ title: "emailApprover" }),
      Struct({
        procurementToolApprover: ProcurementToolApprover,
      }).annotate({ title: "procurementToolApprover" }),
      Struct({
        awsOrganizationAdminApprover: AwsOrganizationAdminApprover,
      }).annotate({ title: "awsOrganizationAdminApprover" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Approver" }),
);

export type Approver =
  | {
      readonly emailApprover: EmailApprover;
    }
  | {
      readonly procurementToolApprover: ProcurementToolApprover;
    }
  | {
      readonly awsOrganizationAdminApprover: AwsOrganizationAdminApprover;
    };

export const ListAgreementInvoiceLineItemsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      agreementInvoiceLineItemGroupSummaries: optionalKey(
        Schema_Array(AgreementInvoiceLineItemGroupSummary),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListAgreementInvoiceLineItemsOutput = {
  readonly agreementInvoiceLineItemGroupSummaries?: ReadonlyArray<AgreementInvoiceLineItemGroupSummary>;
  readonly nextToken?: NextToken;
};

export const ExpectedCharge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(ResourceId),
    time: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    amount: optionalKey(BoundedString),
    amountAfterTax: optionalKey(BoundedString),
    timing: optionalKey(Timing),
    estimatedTaxes: optionalKey(EstimatedTaxes),
    purchaseOrderReference: optionalKey(PurchaseOrderReference),
  }).annotate({ identifier: "ExpectedCharge" }),
);

export type ExpectedCharge = {
  readonly id?: ResourceId;
  readonly time?: typeof Schema_Number.Type;
  readonly amount?: BoundedString;
  readonly amountAfterTax?: BoundedString;
  readonly timing?: Timing;
  readonly estimatedTaxes?: EstimatedTaxes;
  readonly purchaseOrderReference?: PurchaseOrderReference;
};

export const RequestedTermConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        configurableUpfrontPricingTermConfiguration:
          ConfigurableUpfrontPricingTermConfiguration,
      }).annotate({ title: "configurableUpfrontPricingTermConfiguration" }),
      Struct({
        renewalTermConfiguration: RenewalTermConfiguration,
      }).annotate({ title: "renewalTermConfiguration" }),
      Struct({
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

export const AcceptAgreementApprovalInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      buyerAgreementApprovalApproverInput: optionalKey(
        BuyerAgreementApprovalApproverInput,
      ),
    }),
);

export type AcceptAgreementApprovalInput = {
  readonly buyerAgreementApprovalApproverInput?: BuyerAgreementApprovalApproverInput;
};

export const DescribeAgreementOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementId: optionalKey(ResourceId),
    acceptor: optionalKey(Acceptor),
    proposer: optionalKey(Proposer),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    acceptanceTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    agreementType: optionalKey(AgreementType),
    estimatedCharges: optionalKey(EstimatedCharges),
    proposalSummary: optionalKey(ProposalSummary),
    status: optionalKey(AgreementStatus),
    initialAgreementId: optionalKey(ResourceId),
    endTimeBehavior: optionalKey(EndTimeBehavior),
    freeTrialSummary: optionalKey(FreeTrialSummary),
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
  readonly freeTrialSummary?: FreeTrialSummary;
};

export const AgreementRequestSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementRequestId: optionalKey(AgreementRequestId),
    agreementType: optionalKey(AgreementType),
    status: optionalKey(AgreementRequestStatus),
    agreementId: optionalKey(ResourceId),
    proposalSummary: optionalKey(ProposalSummary),
  }).annotate({ identifier: "AgreementRequestSummary" }),
);

export type AgreementRequestSummary = {
  readonly agreementRequestId?: AgreementRequestId;
  readonly agreementType?: AgreementType;
  readonly status?: AgreementRequestStatus;
  readonly agreementId?: ResourceId;
  readonly proposalSummary?: ProposalSummary;
};

export const AgreementViewSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementId: optionalKey(ResourceId),
    acceptanceTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    startTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    endTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    agreementType: optionalKey(AgreementType),
    acceptor: optionalKey(Acceptor),
    proposer: optionalKey(Proposer),
    proposalSummary: optionalKey(ProposalSummary),
    status: optionalKey(AgreementStatus),
    entitlements: optionalKey(Schema_Array(Entitlement)),
    initialAgreementId: optionalKey(ResourceId),
    endTimeBehaviorType: optionalKey(EndTimeBehaviorType),
    endTimeBehaviorReasonCode: optionalKey(EndTimeBehaviorReasonCode),
    freeTrialEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    includesContactOfType: optionalKey(Schema_Array(ContactType)),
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
  readonly freeTrialEndTime?: typeof Schema_Number.Type;
  readonly includesContactOfType?: ReadonlyArray<ContactType>;
};

export const GetAgreementEntitlementsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementEntitlements: optionalKey(Schema_Array(AgreementEntitlement)),
      nextToken: optionalKey(NextToken),
    }),
);

export type GetAgreementEntitlementsOutput = {
  readonly agreementEntitlements?: ReadonlyArray<AgreementEntitlement>;
  readonly nextToken?: NextToken;
};

export const StartAgreementApprovalsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementRequestId: AgreementRequestId,
      planInputs: Schema_Array(AgreementApprovalPlanInput).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      purchaseOrders: optionalKey(
        Schema_Array(AgreementApprovalPurchaseOrder).check(
          isMinLength(1),
          isMaxLength(86),
        ),
      ),
    }),
);

export type StartAgreementApprovalsInput = {
  readonly agreementRequestId: AgreementRequestId;
  readonly planInputs: ReadonlyArray<AgreementApprovalPlanInput>;
  readonly purchaseOrders?: ReadonlyArray<AgreementApprovalPurchaseOrder>;
};

export const TermTemplate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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

export const UsageBasedRateCardItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rateCard: optionalKey(Schema_Array(RateCardItem)),
  }).annotate({ identifier: "UsageBasedRateCardItem" }),
);

export type UsageBasedRateCardItem = {
  readonly rateCard?: ReadonlyArray<RateCardItem>;
};

export const ConfigurableUpfrontRateCardItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      selector: optionalKey(Selector),
      constraints: optionalKey(Constraints),
      rateCard: optionalKey(Schema_Array(RateCardItem)),
    }).annotate({ identifier: "ConfigurableUpfrontRateCardItem" }),
);

export type ConfigurableUpfrontRateCardItem = {
  readonly selector?: Selector;
  readonly constraints?: Constraints;
  readonly rateCard?: ReadonlyArray<RateCardItem>;
};

export const DiscountRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appliesTo: DiscountAppliesTo,
    dimensionDiscounts: Schema_Array(DimensionDiscount).check(isMinLength(1)),
    priceProtection: PriceProtection,
  }).annotate({ identifier: "DiscountRule" }),
);

export type DiscountRule = {
  readonly appliesTo: DiscountAppliesTo;
  readonly dimensionDiscounts: ReadonlyArray<DimensionDiscount>;
  readonly priceProtection: PriceProtection;
};

export const ApproverOutcome = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        emailApproverOutcome: EmailApproverOutcome,
      }).annotate({ title: "emailApproverOutcome" }),
      Struct({
        procurementToolApproverOutcome: ProcurementToolApproverOutcome,
      }).annotate({ title: "procurementToolApproverOutcome" }),
      Struct({
        awsOrganizationApproverOutcome: AwsOrganizationApproverOutcome,
      }).annotate({ title: "awsOrganizationApproverOutcome" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApproverOutcome" }),
);

export type ApproverOutcome =
  | {
      readonly emailApproverOutcome: EmailApproverOutcome;
    }
  | {
      readonly procurementToolApproverOutcome: ProcurementToolApproverOutcome;
    }
  | {
      readonly awsOrganizationApproverOutcome: AwsOrganizationApproverOutcome;
    };

export const BuyerAgreementApprovalPlanGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      approvalCriteria: BuyerAgreementApprovalCriteria,
      approvers: Schema_Array(Approver).check(isMinLength(1), isMaxLength(10)),
    }).annotate({ identifier: "BuyerAgreementApprovalPlanGroup" }),
);

export type BuyerAgreementApprovalPlanGroup = {
  readonly approvalCriteria: BuyerAgreementApprovalCriteria;
  readonly approvers: ReadonlyArray<Approver>;
};

export const ChargeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currencyCode: optionalKey(CurrencyCode),
    newAgreementValue: optionalKey(BoundedString),
    newAgreementValueAfterTax: optionalKey(BoundedString),
    expectedCharges: optionalKey(Schema_Array(ExpectedCharge)),
    estimatedTaxes: optionalKey(EstimatedTaxes),
    itemizedCharges: optionalKey(Schema_Array(ItemizedCharge)),
    invoicingEntity: optionalKey(InvoicingEntity),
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
  Struct({
    id: TermId,
    configuration: optionalKey(RequestedTermConfiguration),
  }).annotate({ identifier: "RequestedTerm" }),
);

export type RequestedTerm = {
  readonly id: TermId;
  readonly configuration?: RequestedTermConfiguration;
};

export const ListAgreementRequestsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(Schema_Array(AgreementRequestSummary)),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListAgreementRequestsOutput = {
  readonly items?: ReadonlyArray<AgreementRequestSummary>;
  readonly nextToken?: NextToken;
};

export const SearchAgreementsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementViewSummaries: optionalKey(Schema_Array(AgreementViewSummary)),
    nextToken: optionalKey(NextToken),
  }),
);

export type SearchAgreementsOutput = {
  readonly agreementViewSummaries?: ReadonlyArray<AgreementViewSummary>;
  readonly nextToken?: NextToken;
};

export const RenewalTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    configuration: optionalKey(RenewalTermConfiguration),
    lockoutPeriod: optionalKey(DayDuration),
    maxRenewals: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    adjustmentDeadline: optionalKey(DayDuration),
    priceIncrease: optionalKey(PriceIncrease),
    termTemplates: optionalKey(
      Schema_Array(TermTemplate).check(isMinLength(1), isMaxLength(10)),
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

export const UsageBasedPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(UnversionedTermType),
    id: optionalKey(TermId),
    currencyCode: optionalKey(CurrencyCode),
    rateCards: optionalKey(Schema_Array(UsageBasedRateCardItem)),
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
    Struct({
      type: optionalKey(UnversionedTermType),
      id: optionalKey(TermId),
      currencyCode: optionalKey(CurrencyCode),
      rateCards: optionalKey(Schema_Array(ConfigurableUpfrontRateCardItem)),
      configuration: optionalKey(ConfigurableUpfrontPricingTermConfiguration),
    }).annotate({ identifier: "ConfigurableUpfrontPricingTerm" }),
);

export type ConfigurableUpfrontPricingTerm = {
  readonly type?: UnversionedTermType;
  readonly id?: TermId;
  readonly currencyCode?: CurrencyCode;
  readonly rateCards?: ReadonlyArray<ConfigurableUpfrontRateCardItem>;
  readonly configuration?: ConfigurableUpfrontPricingTermConfiguration;
};

export const DiscountPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: UnversionedTermType,
    id: optionalKey(TermId),
    discounts: optionalKey(Schema_Array(DiscountRule).check(isMinLength(1))),
  }).annotate({ identifier: "DiscountPricingTerm" }),
);

export type DiscountPricingTerm = {
  readonly type: UnversionedTermType;
  readonly id?: TermId;
  readonly discounts?: ReadonlyArray<DiscountRule>;
};

export const BuyerAgreementApprovalGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      approvalCriteria: BuyerAgreementApprovalCriteria,
      approvers: Schema_Array(ApproverOutcome).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    }).annotate({ identifier: "BuyerAgreementApprovalGroup" }),
);

export type BuyerAgreementApprovalGroup = {
  readonly approvalCriteria: BuyerAgreementApprovalCriteria;
  readonly approvers: ReadonlyArray<ApproverOutcome>;
};

export const BuyerAgreementApprovalPlanLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(AgreementApprovalLevelName),
      groups: Schema_Array(BuyerAgreementApprovalPlanGroup).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }).annotate({ identifier: "BuyerAgreementApprovalPlanLevel" }),
);

export type BuyerAgreementApprovalPlanLevel = {
  readonly name?: AgreementApprovalLevelName;
  readonly groups: ReadonlyArray<BuyerAgreementApprovalPlanGroup>;
};

export const CreateAgreementRequestOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agreementRequestId: optionalKey(AgreementRequestId),
      agreementType: optionalKey(AgreementType),
      chargeSummary: optionalKey(ChargeSummary),
      status: optionalKey(AgreementRequestStatus),
      approvalRequirement: optionalKey(ApprovalRequirement),
      createdAt: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateAgreementRequestOutput = {
  readonly agreementRequestId?: AgreementRequestId;
  readonly agreementType?: AgreementType;
  readonly chargeSummary?: ChargeSummary;
  readonly status?: AgreementRequestStatus;
  readonly approvalRequirement?: ApprovalRequirement;
  readonly createdAt?: typeof Schema_Number.Type;
};

export const GetAgreementRequestOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agreementRequestId: optionalKey(AgreementRequestId),
    agreementType: optionalKey(AgreementType),
    status: optionalKey(AgreementRequestStatus),
    approvalRequirement: optionalKey(ApprovalRequirement),
    agreementId: optionalKey(ResourceId),
    intent: optionalKey(Intent),
    createdAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    chargeSummary: optionalKey(ChargeSummary),
    proposer: optionalKey(Proposer),
    proposalSummary: optionalKey(ProposalSummary),
  }),
);

export type GetAgreementRequestOutput = {
  readonly agreementRequestId?: AgreementRequestId;
  readonly agreementType?: AgreementType;
  readonly status?: AgreementRequestStatus;
  readonly approvalRequirement?: ApprovalRequirement;
  readonly agreementId?: ResourceId;
  readonly intent?: Intent;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly chargeSummary?: ChargeSummary;
  readonly proposer?: Proposer;
  readonly proposalSummary?: ProposalSummary;
};

export const CreateAgreementRequestInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(ClientToken),
      intent: Intent,
      requestedTerms: Schema_Array(RequestedTerm).check(
        isMinLength(1),
        isMaxLength(30),
      ),
      sourceAgreementIdentifier: optionalKey(ResourceId),
      agreementProposalIdentifier: optionalKey(AgreementProposalId),
      taxConfiguration: optionalKey(TaxConfiguration),
      acceptorContact: optionalKey(AcceptorContact),
    }),
);

export type CreateAgreementRequestInput = {
  readonly clientToken?: ClientToken;
  readonly intent: Intent;
  readonly requestedTerms: ReadonlyArray<RequestedTerm>;
  readonly sourceAgreementIdentifier?: ResourceId;
  readonly agreementProposalIdentifier?: AgreementProposalId;
  readonly taxConfiguration?: TaxConfiguration;
  readonly acceptorContact?: AcceptorContact;
};

export const AgreementRequestTerm = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        legalTerm: LegalTerm,
      }).annotate({ title: "legalTerm" }),
      Struct({
        supportTerm: SupportTerm,
      }).annotate({ title: "supportTerm" }),
      Struct({
        renewalTerm: RenewalTerm,
      }).annotate({ title: "renewalTerm" }),
      Struct({
        usageBasedPricingTerm: UsageBasedPricingTerm,
      }).annotate({ title: "usageBasedPricingTerm" }),
      Struct({
        configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm,
      }).annotate({ title: "configurableUpfrontPricingTerm" }),
      Struct({
        byolPricingTerm: ByolPricingTerm,
      }).annotate({ title: "byolPricingTerm" }),
      Struct({
        recurringPaymentTerm: RecurringPaymentTerm,
      }).annotate({ title: "recurringPaymentTerm" }),
      Struct({
        validityTerm: ValidityTerm,
      }).annotate({ title: "validityTerm" }),
      Struct({
        paymentScheduleTerm: PaymentScheduleTerm,
      }).annotate({ title: "paymentScheduleTerm" }),
      Struct({
        freeTrialPricingTerm: FreeTrialPricingTerm,
      }).annotate({ title: "freeTrialPricingTerm" }),
      Struct({
        fixedUpfrontPricingTerm: FixedUpfrontPricingTerm,
      }).annotate({ title: "fixedUpfrontPricingTerm" }),
      Struct({
        variablePaymentTerm: VariablePaymentTerm,
      }).annotate({ title: "variablePaymentTerm" }),
      Struct({
        netPaymentTerm: NetPaymentTerm,
      }).annotate({ title: "netPaymentTerm" }),
      Struct({
        discountPricingTerm: DiscountPricingTerm,
      }).annotate({ title: "discountPricingTerm" }),
      Struct({
        commitmentTerm: CommitmentTerm,
      }).annotate({ title: "commitmentTerm" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgreementRequestTerm" }),
);

export type AgreementRequestTerm =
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
    }
  | {
      readonly discountPricingTerm: DiscountPricingTerm;
    }
  | {
      readonly commitmentTerm: CommitmentTerm;
    };

export const AcceptedTerm = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        legalTerm: LegalTerm,
      }).annotate({ title: "legalTerm" }),
      Struct({
        supportTerm: SupportTerm,
      }).annotate({ title: "supportTerm" }),
      Struct({
        renewalTerm: RenewalTerm,
      }).annotate({ title: "renewalTerm" }),
      Struct({
        usageBasedPricingTerm: UsageBasedPricingTerm,
      }).annotate({ title: "usageBasedPricingTerm" }),
      Struct({
        configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm,
      }).annotate({ title: "configurableUpfrontPricingTerm" }),
      Struct({
        byolPricingTerm: ByolPricingTerm,
      }).annotate({ title: "byolPricingTerm" }),
      Struct({
        recurringPaymentTerm: RecurringPaymentTerm,
      }).annotate({ title: "recurringPaymentTerm" }),
      Struct({
        validityTerm: ValidityTerm,
      }).annotate({ title: "validityTerm" }),
      Struct({
        paymentScheduleTerm: PaymentScheduleTerm,
      }).annotate({ title: "paymentScheduleTerm" }),
      Struct({
        freeTrialPricingTerm: FreeTrialPricingTerm,
      }).annotate({ title: "freeTrialPricingTerm" }),
      Struct({
        fixedUpfrontPricingTerm: FixedUpfrontPricingTerm,
      }).annotate({ title: "fixedUpfrontPricingTerm" }),
      Struct({
        variablePaymentTerm: VariablePaymentTerm,
      }).annotate({ title: "variablePaymentTerm" }),
      Struct({
        netPaymentTerm: NetPaymentTerm,
      }).annotate({ title: "netPaymentTerm" }),
      Struct({
        discountPricingTerm: DiscountPricingTerm,
      }).annotate({ title: "discountPricingTerm" }),
      Struct({
        commitmentTerm: CommitmentTerm,
      }).annotate({ title: "commitmentTerm" }),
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
    }
  | {
      readonly discountPricingTerm: DiscountPricingTerm;
    }
  | {
      readonly commitmentTerm: CommitmentTerm;
    };

export const BuyerAgreementApprovalLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(AgreementApprovalLevelName),
      groups: Schema_Array(BuyerAgreementApprovalGroup).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    }).annotate({ identifier: "BuyerAgreementApprovalLevel" }),
);

export type BuyerAgreementApprovalLevel = {
  readonly name?: AgreementApprovalLevelName;
  readonly groups: ReadonlyArray<BuyerAgreementApprovalGroup>;
};

export const BuyerAgreementApprovalPlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    planReference: AgreementApprovalPlanReference,
    name: optionalKey(AgreementApprovalPlanName),
    levels: Schema_Array(BuyerAgreementApprovalPlanLevel).check(
      isMinLength(1),
      isMaxLength(6),
    ),
    policySource: optionalKey(BuyerAgreementApprovalPolicySource),
  }).annotate({ identifier: "BuyerAgreementApprovalPlan" }),
);

export type BuyerAgreementApprovalPlan = {
  readonly planReference: AgreementApprovalPlanReference;
  readonly name?: AgreementApprovalPlanName;
  readonly levels: ReadonlyArray<BuyerAgreementApprovalPlanLevel>;
  readonly policySource?: BuyerAgreementApprovalPolicySource;
};

export const GetAgreementRequestTermsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      terms: Schema_Array(AgreementRequestTerm),
      nextToken: optionalKey(NextToken),
    }),
);

export type GetAgreementRequestTermsOutput = {
  readonly terms: ReadonlyArray<AgreementRequestTerm>;
  readonly nextToken?: NextToken;
};

export const GetAgreementTermsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    acceptedTerms: optionalKey(Schema_Array(AcceptedTerm)),
    nextToken: optionalKey(NextToken),
  }),
);

export type GetAgreementTermsOutput = {
  readonly acceptedTerms?: ReadonlyArray<AcceptedTerm>;
  readonly nextToken?: NextToken;
};

export const BuyerAgreementApproval = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    approvalType: AgreementApprovalType,
    agreementApprovalId: AgreementApprovalId,
    name: AgreementApprovalName,
    agreementRequestId: AgreementRequestId,
    status: AgreementApprovalStatus,
    requester: AgreementApprovalRequester,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    startedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    expiresAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    approvalNeededBy: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    levels: Schema_Array(BuyerAgreementApprovalLevel).check(
      isMinLength(1),
      isMaxLength(6),
    ),
    planInput: BuyerAgreementApprovalPlanInput,
    proposer: AgreementApprovalProposer,
    proposalSummary: AgreementApprovalProposalSummary,
  }).annotate({ identifier: "BuyerAgreementApproval" }),
);

export type BuyerAgreementApproval = {
  readonly approvalType: AgreementApprovalType;
  readonly agreementApprovalId: AgreementApprovalId;
  readonly name: AgreementApprovalName;
  readonly agreementRequestId: AgreementRequestId;
  readonly status: AgreementApprovalStatus;
  readonly requester: AgreementApprovalRequester;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
  readonly startedAt?: typeof Schema_Number.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
  readonly approvalNeededBy: typeof Schema_Number.Type;
  readonly levels: ReadonlyArray<BuyerAgreementApprovalLevel>;
  readonly planInput: BuyerAgreementApprovalPlanInput;
  readonly proposer: AgreementApprovalProposer;
  readonly proposalSummary: AgreementApprovalProposalSummary;
};

export const AgreementApprovalPlan = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        buyerAgreementApprovalPlan: BuyerAgreementApprovalPlan,
      }).annotate({ title: "buyerAgreementApprovalPlan" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AgreementApprovalPlan" }),
);

export type AgreementApprovalPlan = {
  readonly buyerAgreementApprovalPlan: BuyerAgreementApprovalPlan;
};

export const GetAgreementApprovalOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    buyerAgreementApproval: optionalKey(BuyerAgreementApproval),
  }),
);

export type GetAgreementApprovalOutput = {
  readonly buyerAgreementApproval?: BuyerAgreementApproval;
};

export const GetAgreementRequestApprovalPlansOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(AgreementApprovalPlan).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      nextToken: optionalKey(NextToken),
    }),
  );

export type GetAgreementRequestApprovalPlansOutput = {
  readonly items: ReadonlyArray<AgreementApprovalPlan>;
  readonly nextToken?: NextToken;
};
