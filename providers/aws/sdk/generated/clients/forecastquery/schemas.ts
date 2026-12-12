// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:([a-z\\d-]+):forecast:.*:.*:.+$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u")),
);

export const InvalidInputException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type InvalidInputException = typeof InvalidInputException.Type;

export const InvalidNextTokenException = InvalidInputException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const ResourceNotFoundException = InvalidInputException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const LimitExceededException = InvalidInputException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceInUseException = InvalidInputException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(3000).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const LongArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(300),
    schemaPattern.annotate({ identifier: "LongArn" }),
  ),
);

export type LongArn = typeof LongArn.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "AttributeValue" }),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const DataPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DataPoint" }),
);

export type DataPoint = typeof DataPoint.Type;

export const Filters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "Filters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Filters = typeof Filters.Type;

export const Predictions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(DataPoint)).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(4)),
    ).annotate({
      identifier: "Predictions",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Predictions = typeof Predictions.Type;

export const QueryForecastRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ForecastArn: Arn,
    StartDate: Schema_optionalKey(Schema_String),
    EndDate: Schema_optionalKey(Schema_String),
    Filters: Filters,
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type QueryForecastRequest = typeof QueryForecastRequest.Type;

export const QueryWhatIfForecastRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WhatIfForecastArn: LongArn,
    StartDate: Schema_optionalKey(Schema_String),
    EndDate: Schema_optionalKey(Schema_String),
    Filters: Filters,
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type QueryWhatIfForecastRequest = typeof QueryWhatIfForecastRequest.Type;

export const Forecast = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Predictions: Schema_optionalKey(Predictions),
  }).annotate({ identifier: "Forecast" }),
);

export type Forecast = typeof Forecast.Type;

export const QueryForecastResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Forecast: Schema_optionalKey(Forecast),
  }),
);

export type QueryForecastResponse = typeof QueryForecastResponse.Type;

export const QueryWhatIfForecastResponse = QueryForecastResponse;

export type QueryWhatIfForecastResponse =
  typeof QueryWhatIfForecastResponse.Type;
