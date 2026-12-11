// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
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
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[\\S\\s]*", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192),
    schemaPattern.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("unknownOperation"),
    Schema_Literal("cannotParse"),
    Schema_Literal("fieldValidationFailed"),
    Schema_Literal("other"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ADD_ALTERNATE_BILLING_CONTACT"),
    Schema_Literal("CREATE_ANOMALY_MONITOR"),
    Schema_Literal("CREATE_BUDGET"),
    Schema_Literal("ENABLE_COST_OPTIMIZATION_HUB"),
    Schema_Literal("MIGRATE_TO_GRANULAR_PERMISSIONS"),
    Schema_Literal("PAYMENTS_DUE"),
    Schema_Literal("PAYMENTS_PAST_DUE"),
    Schema_Literal("REVIEW_ANOMALIES"),
    Schema_Literal("REVIEW_BUDGET_ALERTS"),
    Schema_Literal("REVIEW_BUDGETS_EXCEEDED"),
    Schema_Literal("REVIEW_EXPIRING_RI"),
    Schema_Literal("REVIEW_EXPIRING_SP"),
    Schema_Literal("REVIEW_FREETIER_USAGE_ALERTS"),
    Schema_Literal("REVIEW_FREETIER_CREDITS_REMAINING"),
    Schema_Literal("REVIEW_FREETIER_DAYS_REMAINING"),
    Schema_Literal("REVIEW_SAVINGS_OPPORTUNITY_RECOMMENDATIONS"),
    Schema_Literal("UPDATE_EXPIRED_PAYMENT_METHOD"),
    Schema_Literal("UPDATE_INVALID_PAYMENT_METHOD"),
    Schema_Literal("UPDATE_TAX_EXEMPTION_CERTIFICATE"),
    Schema_Literal("UPDATE_TAX_REGISTRATION_NUMBER"),
  ]).annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_2.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INFO"),
    Schema_Literal("WARNING"),
    Schema_Literal("CRITICAL"),
  ]).annotate({ identifier: "Severity" }),
);

export type Severity = typeof Severity.Type;

export const Feature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACCOUNT"),
    Schema_Literal("BUDGETS"),
    Schema_Literal("COST_ANOMALY_DETECTION"),
    Schema_Literal("COST_OPTIMIZATION_HUB"),
    Schema_Literal("FREE_TIER"),
    Schema_Literal("IAM"),
    Schema_Literal("PAYMENTS"),
    Schema_Literal("RESERVATIONS"),
    Schema_Literal("SAVINGS_PLANS"),
    Schema_Literal("TAX_SETTINGS"),
  ]).annotate({ identifier: "Feature" }),
);

export type Feature = typeof Feature.Type;

export const Context = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Context",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Context = typeof Context.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FEATURE"),
    Schema_Literal("SEVERITY"),
    Schema_Literal("TYPE"),
  ]).annotate({ identifier: "FilterName" }),
);

export type FilterName = typeof FilterName.Type;

export const MatchOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("NOT_EQUALS"),
  ]).annotate({ identifier: "MatchOption" }),
);

export type MatchOption = typeof MatchOption.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_3.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const RecommendedAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(Schema_String),
    type: Schema_optionalKey(ActionType),
    accountId: Schema_optionalKey(AccountId),
    severity: Schema_optionalKey(Severity),
    feature: Schema_optionalKey(Feature),
    context: Schema_optionalKey(Context),
    nextSteps: Schema_optionalKey(Schema_Array(Schema_String)),
    lastUpdatedTimeStamp: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RecommendedAction" }),
);

export type RecommendedAction = typeof RecommendedAction.Type;

export const ActionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: FilterName,
    matchOption: MatchOption,
    values: Schema_Array(FilterValue).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "ActionFilter" }),
);

export type ActionFilter = typeof ActionFilter.Type;

export const ListRecommendedActionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recommendedActions: Schema_Array(RecommendedAction),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListRecommendedActionsResponse =
  typeof ListRecommendedActionsResponse.Type;

export const RequestFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actions: Schema_optionalKey(Schema_Array(ActionFilter)),
  }).annotate({ identifier: "RequestFilter" }),
);

export type RequestFilter = typeof RequestFilter.Type;

export const ListRecommendedActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filter: Schema_optionalKey(RequestFilter),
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
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListRecommendedActionsRequest =
  typeof ListRecommendedActionsRequest.Type;
