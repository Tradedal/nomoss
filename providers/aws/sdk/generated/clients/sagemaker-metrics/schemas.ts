// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9](-*[a-z0-9]){0,119}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:[a-z\\-].*\\/",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

export const RawMetricData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Step: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Value: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "RawMetricData" }),
);

export type RawMetricData = typeof RawMetricData.Type;

export const MetricStatistic = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricStatistic" }),
);

export type MetricStatistic = typeof MetricStatistic.Type;

export const Period = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Period" }),
);

export type Period = typeof Period.Type;

export const XAxisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XAxisType" }),
);

export type XAxisType = typeof XAxisType.Type;

export const MetricQueryResultStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricQueryResultStatus" }),
);

export type MetricQueryResultStatus = typeof MetricQueryResultStatus.Type;

export const PutMetricsErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PutMetricsErrorCode" }),
);

export type PutMetricsErrorCode = typeof PutMetricsErrorCode.Type;

export const BatchPutMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TrialComponentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(120),
      schemaPattern,
    ),
    MetricData: Schema_Array(RawMetricData).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type BatchPutMetricsRequest = typeof BatchPutMetricsRequest.Type;

export const MetricQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    MetricStat: MetricStatistic,
    Period: Period,
    XAxisType: XAxisType,
    Start: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    End: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MetricQuery" }),
);

export type MetricQuery = typeof MetricQuery.Type;

export const MetricQueryResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: MetricQueryResultStatus,
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    XAxisValues: Schema_Array(Schema_Number.check(Schema_isFinite())),
    MetricValues: Schema_Array(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MetricQueryResult" }),
);

export type MetricQueryResult = typeof MetricQueryResult.Type;

export const BatchPutMetricsError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(PutMetricsErrorCode)),
    MetricIndex: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "BatchPutMetricsError" }),
);

export type BatchPutMetricsError = typeof BatchPutMetricsError.Type;

export const BatchGetMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricQueries: Schema_Array(MetricQuery).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetMetricsRequest = typeof BatchGetMetricsRequest.Type;

export const BatchGetMetricsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MetricQueryResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetricQueryResult).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
);

export type BatchGetMetricsResponseContent =
  typeof BatchGetMetricsResponseContent.Type;

export const BatchPutMetricsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Errors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BatchPutMetricsError).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
);

export type BatchPutMetricsResponseContent =
  typeof BatchPutMetricsResponseContent.Type;
