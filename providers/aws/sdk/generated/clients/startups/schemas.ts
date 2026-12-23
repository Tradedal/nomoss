// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isInt,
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
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+(\\.[0-9]+)?$", "u")),
);

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = typeof Unit.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ThrottlingException;

export type InternalServerException = typeof InternalServerException.Type;

export const CurrencyUnit = /* @__PURE__ */ initializeSchema(() =>
  Literal("USD").annotate({ identifier: "CurrencyUnit" }),
);

export type CurrencyUnit = typeof CurrencyUnit.Type;

export const SpendSummaryCreditsResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    balance: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    estimatedExhaustionDate: optionalKey(
      Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern,
      ),
    ),
  }).annotate({ identifier: "SpendSummaryCreditsResult" }),
);

export type SpendSummaryCreditsResult = typeof SpendSummaryCreditsResult.Type;

export const SpendSummaryForecastResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currentMonth: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    nextMonth: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "SpendSummaryForecastResult" }),
);

export type SpendSummaryForecastResult = typeof SpendSummaryForecastResult.Type;

export const SpendSummaryErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCESS_DENIED"),
    Literal("DATA_UNAVAILABLE"),
    Literal("INTERNAL_ERROR"),
    Literal("THROTTLED"),
  ]).annotate({ identifier: "SpendSummaryErrorCode" }),
);

export type SpendSummaryErrorCode = typeof SpendSummaryErrorCode.Type;

export const SpendSummaryCostBreakdownServices =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_2),
    ).check(
      isPropertyNames(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ).annotate({
        identifier: "SpendSummaryCostBreakdownServices",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type SpendSummaryCostBreakdownServices =
  typeof SpendSummaryCostBreakdownServices.Type;

export const SpendSummaryError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: SpendSummaryErrorCode,
    message: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  }).annotate({ identifier: "SpendSummaryError" }),
);

export type SpendSummaryError = typeof SpendSummaryError.Type;

export const SpendSummaryCostBreakdownEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      start: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern,
      ),
      end: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(10),
        schemaPattern,
      ),
      services: SpendSummaryCostBreakdownServices,
    }).annotate({ identifier: "SpendSummaryCostBreakdownEntry" }),
);

export type SpendSummaryCostBreakdownEntry =
  typeof SpendSummaryCostBreakdownEntry.Type;

export const SpendSummaryCredits = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        result: SpendSummaryCreditsResult,
      }).annotate({ title: "result" }),
      Struct({
        error: SpendSummaryError,
      }).annotate({ title: "error" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SpendSummaryCredits" }),
);

export type SpendSummaryCredits = typeof SpendSummaryCredits.Type;

export const SpendSummaryForecast = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        result: SpendSummaryForecastResult,
      }).annotate({ title: "result" }),
      Struct({
        error: SpendSummaryError,
      }).annotate({ title: "error" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SpendSummaryForecast" }),
);

export type SpendSummaryForecast = typeof SpendSummaryForecast.Type;

export const SpendSummaryCostResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastMonth: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    lastThirtyDayAverage: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    lastThirtyDayServiceBreakdown: SpendSummaryCostBreakdownServices,
    monthToDate: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    weeklyBreakdown: Schema_Array(SpendSummaryCostBreakdownEntry).check(
      isMinLength(4),
      isMaxLength(4),
    ),
  }).annotate({ identifier: "SpendSummaryCostResult" }),
);

export type SpendSummaryCostResult = typeof SpendSummaryCostResult.Type;

export const SpendSummaryCost = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        result: SpendSummaryCostResult,
      }).annotate({ title: "result" }),
      Struct({
        error: SpendSummaryError,
      }).annotate({ title: "error" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SpendSummaryCost" }),
);

export type SpendSummaryCost = typeof SpendSummaryCost.Type;

export const GetSpendSummaryOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currencyUnit: CurrencyUnit,
    asOfDate: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(10),
      schemaPattern,
    ),
    credits: SpendSummaryCredits,
    cost: SpendSummaryCost,
    forecast: SpendSummaryForecast,
  }),
);

export type GetSpendSummaryOutput = typeof GetSpendSummaryOutput.Type;
