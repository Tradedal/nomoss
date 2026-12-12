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
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_-]{1,200}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\p{ASCII}{1,256}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:dataset\\/[0-9a-zA-Z_-]{1,200}\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{1,5000}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:inference-scheduler\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{1,100}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{1,2560}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{1,200}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Fa-f0-9]{0,32}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:label-group\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:model\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^P(\\dY)?(\\d{1,2}M)?(\\d{1,3}D)?$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^P180D$|^P360D$|^P540D$|^P720D$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:kms:[a-z0-9\\-]*:\\d{12}:[\\w\\-\\/]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:lookoutequipment:[a-zA-Z0-9\\-]*:[0-9]{12}:model\\/[0-9a-zA-Z_-]{1,200}\\/.+\\/model-version\\/[0-9]{1,}$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Fa-f]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\p{ASCII}{0,8192}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\+|-)[0-9]{2}:[0-9]{2}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{1,1024}[^/]$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._\\-]{1,200}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z:#$.\\-_]{1,200}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^$)|([\\u0009\\u000A\\u000D\\u0020-\\u00FF]{1,1023}\\/$)$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^EPOCH|yyyy-MM-dd-HH-mm-ss|yyyyMMddHHmmss$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(-|_|\\s)?$", "u")),
);

export const DatasetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "DatasetName" }),
  ),
);

export type DatasetName = typeof DatasetName.Type;

export const NameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "NameOrArn" }),
  ),
);

export type NameOrArn = typeof NameOrArn.Type;

export const IdempotenceToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "IdempotenceToken" }),
  ),
);

export type IdempotenceToken = typeof IdempotenceToken.Type;

export const DatasetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "DatasetArn" }),
  ),
);

export type DatasetArn = typeof DatasetArn.Type;

export const DatasetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATED"),
    Schema_Literal("INGESTION_IN_PROGRESS"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("IMPORT_IN_PROGRESS"),
  ]).annotate({ identifier: "DatasetStatus" }),
);

export type DatasetStatus = typeof DatasetStatus.Type;

export const BoundedLengthString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(5000),
    schemaPattern_5.annotate({ identifier: "BoundedLengthString" }),
  ),
);

export type BoundedLengthString = typeof BoundedLengthString.Type;

export const ModelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "ModelName" }),
  ),
);

export type ModelName = typeof ModelName.Type;

export const InferenceSchedulerName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "InferenceSchedulerName" }),
  ),
);

export type InferenceSchedulerName = typeof InferenceSchedulerName.Type;

export const DataUploadFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PT5M"),
    Schema_Literal("PT10M"),
    Schema_Literal("PT15M"),
    Schema_Literal("PT30M"),
    Schema_Literal("PT1H"),
  ]).annotate({ identifier: "DataUploadFrequency" }),
);

export type DataUploadFrequency = typeof DataUploadFrequency.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const InferenceSchedulerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "InferenceSchedulerArn" }),
  ),
);

export type InferenceSchedulerArn = typeof InferenceSchedulerArn.Type;

export const InferenceSchedulerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "InferenceSchedulerStatus" }),
);

export type InferenceSchedulerStatus = typeof InferenceSchedulerStatus.Type;

export const ModelQuality = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUALITY_THRESHOLD_MET"),
    Schema_Literal("CANNOT_DETERMINE_QUALITY"),
    Schema_Literal("POOR_QUALITY_DETECTED"),
  ]).annotate({ identifier: "ModelQuality" }),
);

export type ModelQuality = typeof ModelQuality.Type;

export const LabelGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "LabelGroupName" }),
  ),
);

export type LabelGroupName = typeof LabelGroupName.Type;

export const LabelRating = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ANOMALY"),
    Schema_Literal("NO_ANOMALY"),
    Schema_Literal("NEUTRAL"),
  ]).annotate({ identifier: "LabelRating" }),
);

export type LabelRating = typeof LabelRating.Type;

export const FaultCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_8.annotate({ identifier: "FaultCode" }),
  ),
);

export type FaultCode = typeof FaultCode.Type;

export const Comments = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2560),
    schemaPattern_9.annotate({ identifier: "Comments" }),
  ),
);

export type Comments = typeof Comments.Type;

export const Equipment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_10.annotate({ identifier: "Equipment" }),
  ),
);

export type Equipment = typeof Equipment.Type;

export const LabelId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32),
    schemaPattern_11.annotate({ identifier: "LabelId" }),
  ),
);

export type LabelId = typeof LabelId.Type;

export const LabelGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_12.annotate({ identifier: "LabelGroupArn" }),
  ),
);

export type LabelGroupArn = typeof LabelGroupArn.Type;

export const DatasetIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "DatasetIdentifier" }),
  ),
);

export type DatasetIdentifier = typeof DatasetIdentifier.Type;

export const OffCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "OffCondition" }),
  ),
);

export type OffCondition = typeof OffCondition.Type;

export const ModelArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_13.annotate({ identifier: "ModelArn" }),
  ),
);

export type ModelArn = typeof ModelArn.Type;

export const ModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("IMPORT_IN_PROGRESS"),
  ]).annotate({ identifier: "ModelStatus" }),
);

export type ModelStatus = typeof ModelStatus.Type;

export const RetrainingFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10),
    schemaPattern_14.annotate({ identifier: "RetrainingFrequency" }),
  ),
);

export type RetrainingFrequency = typeof RetrainingFrequency.Type;

export const LookbackWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "LookbackWindow" }),
  ),
);

export type LookbackWindow = typeof LookbackWindow.Type;

export const ModelPromoteMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("MANAGED"), Schema_Literal("MANUAL")]).annotate({
    identifier: "ModelPromoteMode",
  }),
);

export type ModelPromoteMode = typeof ModelPromoteMode.Type;

export const RetrainingSchedulerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("STOPPING"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "RetrainingSchedulerStatus" }),
);

export type RetrainingSchedulerStatus = typeof RetrainingSchedulerStatus.Type;

export const InferenceSchedulerIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern.annotate({ identifier: "InferenceSchedulerIdentifier" }),
    ),
);

export type InferenceSchedulerIdentifier =
  typeof InferenceSchedulerIdentifier.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_16.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const IngestionJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(32),
    schemaPattern_11.annotate({ identifier: "IngestionJobId" }),
  ),
);

export type IngestionJobId = typeof IngestionJobId.Type;

export const IngestionJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("IMPORT_IN_PROGRESS"),
  ]).annotate({ identifier: "IngestionJobStatus" }),
);

export type IngestionJobStatus = typeof IngestionJobStatus.Type;

export const SynthesizedJsonInlineDataSchema = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000000).annotate({
        identifier: "SynthesizedJsonInlineDataSchema",
      }),
    ),
);

export type SynthesizedJsonInlineDataSchema =
  typeof SynthesizedJsonInlineDataSchema.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_17.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const LatestInferenceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ANOMALOUS"),
    Schema_Literal("NORMAL"),
  ]).annotate({ identifier: "LatestInferenceResult" }),
);

export type LatestInferenceResult = typeof LatestInferenceResult.Type;

export const SynthesizedJsonModelMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50000).annotate({
        identifier: "SynthesizedJsonModelMetrics",
      }),
    ),
);

export type SynthesizedJsonModelMetrics =
  typeof SynthesizedJsonModelMetrics.Type;

export const ModelVersionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "ModelVersionArn" }),
  ),
);

export type ModelVersionArn = typeof ModelVersionArn.Type;

export const ModelVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("IMPORT_IN_PROGRESS"),
    Schema_Literal("CANCELED"),
  ]).annotate({ identifier: "ModelVersionStatus" }),
);

export type ModelVersionStatus = typeof ModelVersionStatus.Type;

export const ModelVersionSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRAINING"),
    Schema_Literal("RETRAINING"),
    Schema_Literal("IMPORT"),
  ]).annotate({ identifier: "ModelVersionSourceType" }),
);

export type ModelVersionSourceType = typeof ModelVersionSourceType.Type;

export const InlineDataSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000000).annotate({
      identifier: "InlineDataSchema",
    }),
  ),
);

export type InlineDataSchema = typeof InlineDataSchema.Type;

export const ModelMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(50000).annotate({ identifier: "ModelMetrics" }),
  ),
);

export type ModelMetrics = typeof ModelMetrics.Type;

export const AutoPromotionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MODEL_PROMOTED"),
    Schema_Literal("MODEL_NOT_PROMOTED"),
    Schema_Literal("RETRAINING_INTERNAL_ERROR"),
    Schema_Literal("RETRAINING_CUSTOMER_ERROR"),
    Schema_Literal("RETRAINING_CANCELLED"),
  ]).annotate({ identifier: "AutoPromotionResult" }),
);

export type AutoPromotionResult = typeof AutoPromotionResult.Type;

export const AutoPromotionResultReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({
      identifier: "AutoPromotionResultReason",
    }),
  ),
);

export type AutoPromotionResultReason = typeof AutoPromotionResultReason.Type;

export const PolicyRevisionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(50),
    schemaPattern_19.annotate({ identifier: "PolicyRevisionId" }),
  ),
);

export type PolicyRevisionId = typeof PolicyRevisionId.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20000),
    schemaPattern_20.annotate({ identifier: "Policy" }),
  ),
);

export type Policy = typeof Policy.Type;

export const InferenceDataImportStrategy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("NO_IMPORT"),
      Schema_Literal("ADD_WHEN_EMPTY"),
      Schema_Literal("OVERWRITE"),
    ]).annotate({ identifier: "InferenceDataImportStrategy" }),
);

export type InferenceDataImportStrategy =
  typeof InferenceDataImportStrategy.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192),
    schemaPattern_21.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const InferenceExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCESS"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "InferenceExecutionStatus" }),
);

export type InferenceExecutionStatus = typeof InferenceExecutionStatus.Type;

export const AmazonResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceArn" }),
  ),
);

export type AmazonResourceArn = typeof AmazonResourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_22.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_23.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const TimeZoneOffset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_24.annotate({ identifier: "TimeZoneOffset" }),
  ),
);

export type TimeZoneOffset = typeof TimeZoneOffset.Type;

export const TargetSamplingRate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PT1S"),
    Schema_Literal("PT5S"),
    Schema_Literal("PT10S"),
    Schema_Literal("PT15S"),
    Schema_Literal("PT30S"),
    Schema_Literal("PT1M"),
    Schema_Literal("PT5M"),
    Schema_Literal("PT10M"),
    Schema_Literal("PT15M"),
    Schema_Literal("PT30M"),
    Schema_Literal("PT1H"),
  ]).annotate({ identifier: "TargetSamplingRate" }),
);

export type TargetSamplingRate = typeof TargetSamplingRate.Type;

export const MissingSensorData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AffectedSensorCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    TotalNumberOfMissingValues: Schema_Number.annotate({
      format: "int32",
    }).check(Schema_isInt()),
  }).annotate({ identifier: "MissingSensorData" }),
);

export type MissingSensorData = typeof MissingSensorData.Type;

export const InvalidSensorData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AffectedSensorCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    TotalNumberOfInvalidValues: Schema_Number.annotate({
      format: "int32",
    }).check(Schema_isInt()),
  }).annotate({ identifier: "InvalidSensorData" }),
);

export type InvalidSensorData = typeof InvalidSensorData.Type;

export const UnsupportedTimestamps = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TotalNumberOfUnsupportedTimestamps: Schema_Number.annotate({
      format: "int32",
    }).check(Schema_isInt()),
  }).annotate({ identifier: "UnsupportedTimestamps" }),
);

export type UnsupportedTimestamps = typeof UnsupportedTimestamps.Type;

export const DuplicateTimestamps = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TotalNumberOfDuplicateTimestamps: Schema_Number.annotate({
      format: "int32",
    }).check(Schema_isInt()),
  }).annotate({ identifier: "DuplicateTimestamps" }),
);

export type DuplicateTimestamps = typeof DuplicateTimestamps.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_25.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_26.annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const ComponentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_27.annotate({ identifier: "ComponentName" }),
  ),
);

export type ComponentName = typeof ComponentName.Type;

export const SensorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_28.annotate({ identifier: "SensorName" }),
  ),
);

export type SensorName = typeof SensorName.Type;

export const CountPercent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Count: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    Percentage: Schema_Number.annotate({ format: "float", default: 0 }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CountPercent" }),
);

export type CountPercent = typeof CountPercent.Type;

export const S3Prefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_29.annotate({ identifier: "S3Prefix" }),
  ),
);

export type S3Prefix = typeof S3Prefix.Type;

export const FileNameTimestampFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_30.annotate({ identifier: "FileNameTimestampFormat" }),
  ),
);

export type FileNameTimestampFormat = typeof FileNameTimestampFormat.Type;

export const ComponentTimestampDelimiter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1),
      schemaPattern_31.annotate({ identifier: "ComponentTimestampDelimiter" }),
    ),
);

export type ComponentTimestampDelimiter =
  typeof ComponentTimestampDelimiter.Type;

export const KeyPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "KeyPattern" }),
  ),
);

export type KeyPattern = typeof KeyPattern.Type;

export const MissingCompleteSensorData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AffectedSensorCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
  }).annotate({ identifier: "MissingCompleteSensorData" }),
);

export type MissingCompleteSensorData = typeof MissingCompleteSensorData.Type;

export const SensorsWithShortDateRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AffectedSensorCount: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
  }).annotate({ identifier: "SensorsWithShortDateRange" }),
);

export type SensorsWithShortDateRange = typeof SensorsWithShortDateRange.Type;

export const StatisticalIssueStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("POTENTIAL_ISSUE_DETECTED"),
    Schema_Literal("NO_ISSUE_DETECTED"),
  ]).annotate({ identifier: "StatisticalIssueStatus" }),
);

export type StatisticalIssueStatus = typeof StatisticalIssueStatus.Type;

export const Monotonicity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DECREASING"),
    Schema_Literal("INCREASING"),
    Schema_Literal("STATIC"),
  ]).annotate({ identifier: "Monotonicity" }),
);

export type Monotonicity = typeof Monotonicity.Type;

export const CreateDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: Schema_optionalKey(DatasetName),
    DatasetArn: Schema_optionalKey(DatasetArn),
    Status: Schema_optionalKey(DatasetStatus),
  }),
);

export type CreateDatasetResponse = typeof CreateDatasetResponse.Type;

export const DatasetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: Schema_optionalKey(DatasetName),
    DatasetArn: Schema_optionalKey(DatasetArn),
    Status: Schema_optionalKey(DatasetStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatasetSummary" }),
);

export type DatasetSummary = typeof DatasetSummary.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: BoundedLengthString,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = ValidationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: ModelName,
  }),
);

export type DeleteModelRequest = typeof DeleteModelRequest.Type;

export const DeleteRetrainingSchedulerRequest = DeleteModelRequest;

export type DeleteRetrainingSchedulerRequest =
  typeof DeleteRetrainingSchedulerRequest.Type;

export const DescribeModelRequest = DeleteModelRequest;

export type DescribeModelRequest = typeof DescribeModelRequest.Type;

export const DescribeModelVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelName: ModelName,
      ModelVersion: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    }),
);

export type DescribeModelVersionRequest =
  typeof DescribeModelVersionRequest.Type;

export const DescribeRetrainingSchedulerRequest = DeleteModelRequest;

export type DescribeRetrainingSchedulerRequest =
  typeof DescribeRetrainingSchedulerRequest.Type;

export const StartRetrainingSchedulerRequest = DeleteModelRequest;

export type StartRetrainingSchedulerRequest =
  typeof StartRetrainingSchedulerRequest.Type;

export const StopRetrainingSchedulerRequest = DeleteModelRequest;

export type StopRetrainingSchedulerRequest =
  typeof StopRetrainingSchedulerRequest.Type;

export const UpdateActiveModelVersionRequest = DescribeModelVersionRequest;

export type UpdateActiveModelVersionRequest =
  typeof UpdateActiveModelVersionRequest.Type;

export const CreateInferenceSchedulerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InferenceSchedulerArn: Schema_optionalKey(InferenceSchedulerArn),
      InferenceSchedulerName: Schema_optionalKey(InferenceSchedulerName),
      Status: Schema_optionalKey(InferenceSchedulerStatus),
      ModelQuality: Schema_optionalKey(ModelQuality),
    }),
  );

export type CreateInferenceSchedulerResponse =
  typeof CreateInferenceSchedulerResponse.Type;

export const DeleteLabelGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: LabelGroupName,
  }),
);

export type DeleteLabelGroupRequest = typeof DeleteLabelGroupRequest.Type;

export const DescribeLabelGroupRequest = DeleteLabelGroupRequest;

export type DescribeLabelGroupRequest = typeof DescribeLabelGroupRequest.Type;

export const UpdateLabelGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: LabelGroupName,
    FaultCodes: Schema_optionalKey(
      Schema_Array(FaultCode).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
  }),
);

export type UpdateLabelGroupRequest = typeof UpdateLabelGroupRequest.Type;

export const CreateLabelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: LabelGroupName,
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Rating: LabelRating,
    FaultCode: Schema_optionalKey(FaultCode),
    Notes: Schema_optionalKey(Comments),
    Equipment: Schema_optionalKey(Equipment),
    ClientToken: IdempotenceToken,
  }),
);

export type CreateLabelRequest = typeof CreateLabelRequest.Type;

export const CreateLabelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelId: Schema_optionalKey(LabelId),
  }),
);

export type CreateLabelResponse = typeof CreateLabelResponse.Type;

export const DeleteLabelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: LabelGroupName,
    LabelId: LabelId,
  }),
);

export type DeleteLabelRequest = typeof DeleteLabelRequest.Type;

export const DescribeLabelRequest = DeleteLabelRequest;

export type DescribeLabelRequest = typeof DescribeLabelRequest.Type;

export const CreateLabelGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: Schema_optionalKey(LabelGroupName),
    LabelGroupArn: Schema_optionalKey(LabelGroupArn),
  }),
);

export type CreateLabelGroupResponse = typeof CreateLabelGroupResponse.Type;

export const DescribeLabelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: Schema_optionalKey(LabelGroupName),
    LabelGroupArn: Schema_optionalKey(LabelGroupArn),
    LabelId: Schema_optionalKey(LabelId),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Rating: Schema_optionalKey(LabelRating),
    FaultCode: Schema_optionalKey(FaultCode),
    Notes: Schema_optionalKey(Comments),
    Equipment: Schema_optionalKey(Equipment),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribeLabelResponse = typeof DescribeLabelResponse.Type;

export const DescribeLabelGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: Schema_optionalKey(LabelGroupName),
    LabelGroupArn: Schema_optionalKey(LabelGroupArn),
    FaultCodes: Schema_optionalKey(
      Schema_Array(FaultCode).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribeLabelGroupResponse = typeof DescribeLabelGroupResponse.Type;

export const LabelGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: Schema_optionalKey(LabelGroupName),
    LabelGroupArn: Schema_optionalKey(LabelGroupArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LabelGroupSummary" }),
);

export type LabelGroupSummary = typeof LabelGroupSummary.Type;

export const LabelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: Schema_optionalKey(LabelGroupName),
    LabelId: Schema_optionalKey(LabelId),
    LabelGroupArn: Schema_optionalKey(LabelGroupArn),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Rating: Schema_optionalKey(LabelRating),
    FaultCode: Schema_optionalKey(FaultCode),
    Equipment: Schema_optionalKey(Equipment),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LabelSummary" }),
);

export type LabelSummary = typeof LabelSummary.Type;

export const DeleteDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: DatasetIdentifier,
  }),
);

export type DeleteDatasetRequest = typeof DeleteDatasetRequest.Type;

export const DescribeDatasetRequest = DeleteDatasetRequest;

export type DescribeDatasetRequest = typeof DescribeDatasetRequest.Type;

export const StartInferenceSchedulerResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelArn: Schema_optionalKey(ModelArn),
      ModelName: Schema_optionalKey(ModelName),
      InferenceSchedulerName: Schema_optionalKey(InferenceSchedulerName),
      InferenceSchedulerArn: Schema_optionalKey(InferenceSchedulerArn),
      Status: Schema_optionalKey(InferenceSchedulerStatus),
    }),
);

export type StartInferenceSchedulerResponse =
  typeof StartInferenceSchedulerResponse.Type;

export const StopInferenceSchedulerResponse = StartInferenceSchedulerResponse;

export type StopInferenceSchedulerResponse =
  typeof StopInferenceSchedulerResponse.Type;

export const CreateModelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelArn: Schema_optionalKey(ModelArn),
    Status: Schema_optionalKey(ModelStatus),
  }),
);

export type CreateModelResponse = typeof CreateModelResponse.Type;

export const CreateRetrainingSchedulerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ModelName: ModelName,
      RetrainingStartDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RetrainingFrequency: RetrainingFrequency,
      LookbackWindow: LookbackWindow,
      PromoteMode: Schema_optionalKey(ModelPromoteMode),
      ClientToken: IdempotenceToken,
    }),
  );

export type CreateRetrainingSchedulerRequest =
  typeof CreateRetrainingSchedulerRequest.Type;

export const UpdateRetrainingSchedulerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ModelName: ModelName,
      RetrainingStartDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RetrainingFrequency: Schema_optionalKey(RetrainingFrequency),
      LookbackWindow: Schema_optionalKey(LookbackWindow),
      PromoteMode: Schema_optionalKey(ModelPromoteMode),
    }),
  );

export type UpdateRetrainingSchedulerRequest =
  typeof UpdateRetrainingSchedulerRequest.Type;

export const CreateRetrainingSchedulerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ModelName: Schema_optionalKey(ModelName),
      ModelArn: Schema_optionalKey(ModelArn),
      Status: Schema_optionalKey(RetrainingSchedulerStatus),
    }),
  );

export type CreateRetrainingSchedulerResponse =
  typeof CreateRetrainingSchedulerResponse.Type;

export const DescribeRetrainingSchedulerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ModelName: Schema_optionalKey(ModelName),
      ModelArn: Schema_optionalKey(ModelArn),
      RetrainingStartDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RetrainingFrequency: Schema_optionalKey(RetrainingFrequency),
      LookbackWindow: Schema_optionalKey(LookbackWindow),
      Status: Schema_optionalKey(RetrainingSchedulerStatus),
      PromoteMode: Schema_optionalKey(ModelPromoteMode),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type DescribeRetrainingSchedulerResponse =
  typeof DescribeRetrainingSchedulerResponse.Type;

export const StartRetrainingSchedulerResponse =
  CreateRetrainingSchedulerResponse;

export type StartRetrainingSchedulerResponse =
  typeof StartRetrainingSchedulerResponse.Type;

export const StopRetrainingSchedulerResponse =
  CreateRetrainingSchedulerResponse;

export type StopRetrainingSchedulerResponse =
  typeof StopRetrainingSchedulerResponse.Type;

export const RetrainingSchedulerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: Schema_optionalKey(ModelName),
    ModelArn: Schema_optionalKey(ModelArn),
    Status: Schema_optionalKey(RetrainingSchedulerStatus),
    RetrainingStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RetrainingFrequency: Schema_optionalKey(RetrainingFrequency),
    LookbackWindow: Schema_optionalKey(LookbackWindow),
  }).annotate({ identifier: "RetrainingSchedulerSummary" }),
);

export type RetrainingSchedulerSummary = typeof RetrainingSchedulerSummary.Type;

export const DeleteInferenceSchedulerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InferenceSchedulerName: InferenceSchedulerIdentifier,
    }),
);

export type DeleteInferenceSchedulerRequest =
  typeof DeleteInferenceSchedulerRequest.Type;

export const DescribeInferenceSchedulerRequest =
  DeleteInferenceSchedulerRequest;

export type DescribeInferenceSchedulerRequest =
  typeof DescribeInferenceSchedulerRequest.Type;

export const StartInferenceSchedulerRequest = DeleteInferenceSchedulerRequest;

export type StartInferenceSchedulerRequest =
  typeof StartInferenceSchedulerRequest.Type;

export const StopInferenceSchedulerRequest = DeleteInferenceSchedulerRequest;

export type StopInferenceSchedulerRequest =
  typeof StopInferenceSchedulerRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: ResourceArn,
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DescribeResourcePolicyRequest = DeleteResourcePolicyRequest;

export type DescribeResourcePolicyRequest =
  typeof DescribeResourcePolicyRequest.Type;

export const DescribeDataIngestionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: IngestionJobId,
    }),
);

export type DescribeDataIngestionJobRequest =
  typeof DescribeDataIngestionJobRequest.Type;

export const ImportDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: Schema_optionalKey(DatasetName),
    DatasetArn: Schema_optionalKey(DatasetArn),
    Status: Schema_optionalKey(DatasetStatus),
    JobId: Schema_optionalKey(IngestionJobId),
  }),
);

export type ImportDatasetResponse = typeof ImportDatasetResponse.Type;

export const StartDataIngestionJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(IngestionJobId),
      Status: Schema_optionalKey(IngestionJobStatus),
    }),
);

export type StartDataIngestionJobResponse =
  typeof StartDataIngestionJobResponse.Type;

export const DatasetSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InlineDataSchema: Schema_optionalKey(SynthesizedJsonInlineDataSchema),
  }).annotate({ identifier: "DatasetSchema" }),
);

export type DatasetSchema = typeof DatasetSchema.Type;

export const InferenceSchedulerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: Schema_optionalKey(ModelName),
    ModelArn: Schema_optionalKey(ModelArn),
    InferenceSchedulerName: Schema_optionalKey(InferenceSchedulerName),
    InferenceSchedulerArn: Schema_optionalKey(InferenceSchedulerArn),
    Status: Schema_optionalKey(InferenceSchedulerStatus),
    DataDelayOffsetInMinutes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(60).annotate({
          expected: "a value less than or equal to 60",
        }),
      ),
    ),
    DataUploadFrequency: Schema_optionalKey(DataUploadFrequency),
    LatestInferenceResult: Schema_optionalKey(LatestInferenceResult),
  }).annotate({ identifier: "InferenceSchedulerSummary" }),
);

export type InferenceSchedulerSummary = typeof InferenceSchedulerSummary.Type;

export const UpdateActiveModelVersionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ModelName: Schema_optionalKey(ModelName),
      ModelArn: Schema_optionalKey(ModelArn),
      CurrentActiveVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      PreviousActiveVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      CurrentActiveVersionArn: Schema_optionalKey(ModelVersionArn),
      PreviousActiveVersionArn: Schema_optionalKey(ModelVersionArn),
    }),
  );

export type UpdateActiveModelVersionResponse =
  typeof UpdateActiveModelVersionResponse.Type;

export const ImportModelVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: Schema_optionalKey(ModelName),
    ModelArn: Schema_optionalKey(ModelArn),
    ModelVersionArn: Schema_optionalKey(ModelVersionArn),
    ModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    Status: Schema_optionalKey(ModelVersionStatus),
  }),
);

export type ImportModelVersionResponse = typeof ImportModelVersionResponse.Type;

export const ModelVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: Schema_optionalKey(ModelName),
    ModelArn: Schema_optionalKey(ModelArn),
    ModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ModelVersionArn: Schema_optionalKey(ModelVersionArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(ModelVersionStatus),
    SourceType: Schema_optionalKey(ModelVersionSourceType),
    ModelQuality: Schema_optionalKey(ModelQuality),
  }).annotate({ identifier: "ModelVersionSummary" }),
);

export type ModelVersionSummary = typeof ModelVersionSummary.Type;

export const InferenceEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InferenceSchedulerArn: Schema_optionalKey(InferenceSchedulerArn),
    InferenceSchedulerName: Schema_optionalKey(InferenceSchedulerName),
    EventStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Diagnostics: Schema_optionalKey(ModelMetrics),
    EventDurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "InferenceEventSummary" }),
);

export type InferenceEventSummary = typeof InferenceEventSummary.Type;

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(ResourceArn),
    PolicyRevisionId: Schema_optionalKey(PolicyRevisionId),
  }),
);

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const DescribeResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyRevisionId: Schema_optionalKey(PolicyRevisionId),
      ResourcePolicy: Schema_optionalKey(Policy),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DescribeResourcePolicyResponse =
  typeof DescribeResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    ResourcePolicy: Policy,
    PolicyRevisionId: Schema_optionalKey(PolicyRevisionId),
    ClientToken: IdempotenceToken,
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const ListDataIngestionJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasetName: Schema_optionalKey(DatasetName),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      Status: Schema_optionalKey(IngestionJobStatus),
    }),
);

export type ListDataIngestionJobsRequest =
  typeof ListDataIngestionJobsRequest.Type;

export const ListDatasetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    DatasetNameBeginsWith: Schema_optionalKey(DatasetName),
  }),
);

export type ListDatasetsRequest = typeof ListDatasetsRequest.Type;

export const ListInferenceEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    InferenceSchedulerName: InferenceSchedulerIdentifier,
    IntervalStartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    IntervalEndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type ListInferenceEventsRequest = typeof ListInferenceEventsRequest.Type;

export const ListInferenceSchedulersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      InferenceSchedulerNameBeginsWith: Schema_optionalKey(
        InferenceSchedulerIdentifier,
      ),
      ModelName: Schema_optionalKey(ModelName),
      Status: Schema_optionalKey(InferenceSchedulerStatus),
    }),
);

export type ListInferenceSchedulersRequest =
  typeof ListInferenceSchedulersRequest.Type;

export const ListLabelGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupNameBeginsWith: Schema_optionalKey(LabelGroupName),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  }),
);

export type ListLabelGroupsRequest = typeof ListLabelGroupsRequest.Type;

export const ListLabelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: LabelGroupName,
    IntervalStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IntervalEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FaultCode: Schema_optionalKey(FaultCode),
    Equipment: Schema_optionalKey(Equipment),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  }),
);

export type ListLabelsRequest = typeof ListLabelsRequest.Type;

export const ListModelVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: ModelName,
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    Status: Schema_optionalKey(ModelVersionStatus),
    SourceType: Schema_optionalKey(ModelVersionSourceType),
    CreatedAtEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedAtStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    MinModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListModelVersionsRequest = typeof ListModelVersionsRequest.Type;

export const ListModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    Status: Schema_optionalKey(ModelStatus),
    ModelNameBeginsWith: Schema_optionalKey(ModelName),
    DatasetNameBeginsWith: Schema_optionalKey(DatasetName),
  }),
);

export type ListModelsRequest = typeof ListModelsRequest.Type;

export const ListRetrainingSchedulersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelNameBeginsWith: Schema_optionalKey(ModelName),
      Status: Schema_optionalKey(RetrainingSchedulerStatus),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    }),
);

export type ListRetrainingSchedulersRequest =
  typeof ListRetrainingSchedulersRequest.Type;

export const ListSensorStatisticsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasetName: DatasetName,
      IngestionJobId: Schema_optionalKey(IngestionJobId),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListSensorStatisticsRequest =
  typeof ListSensorStatisticsRequest.Type;

export const ListInferenceExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
      InferenceSchedulerName: InferenceSchedulerIdentifier,
      DataStartTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DataEndTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: Schema_optionalKey(InferenceExecutionStatus),
    }),
);

export type ListInferenceExecutionsRequest =
  typeof ListInferenceExecutionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DataPreProcessingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TargetSamplingRate: Schema_optionalKey(TargetSamplingRate),
    }).annotate({ identifier: "DataPreProcessingConfiguration" }),
);

export type DataPreProcessingConfiguration =
  typeof DataPreProcessingConfiguration.Type;

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: S3Bucket,
    Key: S3Key,
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = typeof S3Object.Type;

export const InferenceS3InputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Bucket: S3Bucket,
      Prefix: Schema_optionalKey(S3Prefix),
    }).annotate({ identifier: "InferenceS3InputConfiguration" }),
);

export type InferenceS3InputConfiguration =
  typeof InferenceS3InputConfiguration.Type;

export const InferenceS3OutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Bucket: S3Bucket,
      Prefix: Schema_optionalKey(S3Prefix),
    }).annotate({ identifier: "InferenceS3OutputConfiguration" }),
);

export type InferenceS3OutputConfiguration =
  typeof InferenceS3OutputConfiguration.Type;

export const LabelsS3InputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: S3Bucket,
    Prefix: Schema_optionalKey(S3Prefix),
  }).annotate({ identifier: "LabelsS3InputConfiguration" }),
);

export type LabelsS3InputConfiguration = typeof LabelsS3InputConfiguration.Type;

export const ModelDiagnosticsS3OutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Bucket: S3Bucket,
      Prefix: Schema_optionalKey(S3Prefix),
    }).annotate({ identifier: "ModelDiagnosticsS3OutputConfiguration" }),
  );

export type ModelDiagnosticsS3OutputConfiguration =
  typeof ModelDiagnosticsS3OutputConfiguration.Type;

export const InferenceInputNameConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TimestampFormat: Schema_optionalKey(FileNameTimestampFormat),
      ComponentTimestampDelimiter: Schema_optionalKey(
        ComponentTimestampDelimiter,
      ),
    }).annotate({ identifier: "InferenceInputNameConfiguration" }),
);

export type InferenceInputNameConfiguration =
  typeof InferenceInputNameConfiguration.Type;

export const IngestionS3InputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Bucket: S3Bucket,
      Prefix: Schema_optionalKey(S3Prefix),
      KeyPattern: Schema_optionalKey(KeyPattern),
    }).annotate({ identifier: "IngestionS3InputConfiguration" }),
);

export type IngestionS3InputConfiguration =
  typeof IngestionS3InputConfiguration.Type;

export const InsufficientSensorData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MissingCompleteSensorData: MissingCompleteSensorData,
    SensorsWithShortDateRange: SensorsWithShortDateRange,
  }).annotate({ identifier: "InsufficientSensorData" }),
);

export type InsufficientSensorData = typeof InsufficientSensorData.Type;

export const CategoricalValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: StatisticalIssueStatus,
    NumberOfCategory: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "CategoricalValues" }),
);

export type CategoricalValues = typeof CategoricalValues.Type;

export const MultipleOperatingModes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: StatisticalIssueStatus,
  }).annotate({ identifier: "MultipleOperatingModes" }),
);

export type MultipleOperatingModes = typeof MultipleOperatingModes.Type;

export const LargeTimestampGaps = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: StatisticalIssueStatus,
    NumberOfLargeTimestampGaps: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxTimestampGapInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "LargeTimestampGaps" }),
);

export type LargeTimestampGaps = typeof LargeTimestampGaps.Type;

export const MonotonicValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: StatisticalIssueStatus,
    Monotonicity: Schema_optionalKey(Monotonicity),
  }).annotate({ identifier: "MonotonicValues" }),
);

export type MonotonicValues = typeof MonotonicValues.Type;

export const ListDatasetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    DatasetSummaries: Schema_optionalKey(Schema_Array(DatasetSummary)),
  }),
);

export type ListDatasetsResponse = typeof ListDatasetsResponse.Type;

export const ListLabelGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    LabelGroupSummaries: Schema_optionalKey(Schema_Array(LabelGroupSummary)),
  }),
);

export type ListLabelGroupsResponse = typeof ListLabelGroupsResponse.Type;

export const ListLabelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    LabelSummaries: Schema_optionalKey(Schema_Array(LabelSummary)),
  }),
);

export type ListLabelsResponse = typeof ListLabelsResponse.Type;

export const ListRetrainingSchedulersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RetrainingSchedulerSummaries: Schema_optionalKey(
        Schema_Array(RetrainingSchedulerSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListRetrainingSchedulersResponse =
  typeof ListRetrainingSchedulersResponse.Type;

export const ListInferenceSchedulersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      InferenceSchedulerSummaries: Schema_optionalKey(
        Schema_Array(InferenceSchedulerSummary),
      ),
    }),
);

export type ListInferenceSchedulersResponse =
  typeof ListInferenceSchedulersResponse.Type;

export const ListModelVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    ModelVersionSummaries: Schema_optionalKey(
      Schema_Array(ModelVersionSummary),
    ),
  }),
);

export type ListModelVersionsResponse = typeof ListModelVersionsResponse.Type;

export const ListInferenceEventsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      InferenceEventSummaries: Schema_optionalKey(
        Schema_Array(InferenceEventSummary),
      ),
    }),
);

export type ListInferenceEventsResponse =
  typeof ListInferenceEventsResponse.Type;

export const CreateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: DatasetName,
    DatasetSchema: Schema_optionalKey(DatasetSchema),
    ServerSideKmsKeyId: Schema_optionalKey(NameOrArn),
    ClientToken: IdempotenceToken,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateDatasetRequest = typeof CreateDatasetRequest.Type;

export const CreateLabelGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LabelGroupName: LabelGroupName,
    FaultCodes: Schema_optionalKey(
      Schema_Array(FaultCode).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
    ),
    ClientToken: IdempotenceToken,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateLabelGroupRequest = typeof CreateLabelGroupRequest.Type;

export const ImportDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceDatasetArn: DatasetArn,
    DatasetName: Schema_optionalKey(DatasetName),
    ClientToken: IdempotenceToken,
    ServerSideKmsKeyId: Schema_optionalKey(NameOrArn),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type ImportDatasetRequest = typeof ImportDatasetRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AmazonResourceArn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const IngestedFilesSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TotalNumberOfFiles: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    IngestedNumberOfFiles: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
    DiscardedFiles: Schema_optionalKey(
      Schema_Array(S3Object).check(Schema_isMinLength(0)),
    ),
  }).annotate({ identifier: "IngestedFilesSummary" }),
);

export type IngestedFilesSummary = typeof IngestedFilesSummary.Type;

export const InferenceOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3OutputConfiguration: InferenceS3OutputConfiguration,
      KmsKeyId: Schema_optionalKey(NameOrArn),
    }).annotate({ identifier: "InferenceOutputConfiguration" }),
);

export type InferenceOutputConfiguration =
  typeof InferenceOutputConfiguration.Type;

export const LabelsInputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3InputConfiguration: Schema_optionalKey(LabelsS3InputConfiguration),
    LabelGroupName: Schema_optionalKey(LabelGroupName),
  }).annotate({ identifier: "LabelsInputConfiguration" }),
);

export type LabelsInputConfiguration = typeof LabelsInputConfiguration.Type;

export const ModelDiagnosticsOutputConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3OutputConfiguration: ModelDiagnosticsS3OutputConfiguration,
      KmsKeyId: Schema_optionalKey(NameOrArn),
    }).annotate({ identifier: "ModelDiagnosticsOutputConfiguration" }),
  );

export type ModelDiagnosticsOutputConfiguration =
  typeof ModelDiagnosticsOutputConfiguration.Type;

export const InferenceInputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3InputConfiguration: Schema_optionalKey(InferenceS3InputConfiguration),
      InputTimeZoneOffset: Schema_optionalKey(TimeZoneOffset),
      InferenceInputNameConfiguration: Schema_optionalKey(
        InferenceInputNameConfiguration,
      ),
    }).annotate({ identifier: "InferenceInputConfiguration" }),
);

export type InferenceInputConfiguration =
  typeof InferenceInputConfiguration.Type;

export const IngestionInputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3InputConfiguration: IngestionS3InputConfiguration,
    }).annotate({ identifier: "IngestionInputConfiguration" }),
);

export type IngestionInputConfiguration =
  typeof IngestionInputConfiguration.Type;

export const DataQualitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InsufficientSensorData: InsufficientSensorData,
    MissingSensorData: MissingSensorData,
    InvalidSensorData: InvalidSensorData,
    UnsupportedTimestamps: UnsupportedTimestamps,
    DuplicateTimestamps: DuplicateTimestamps,
  }).annotate({ identifier: "DataQualitySummary" }),
);

export type DataQualitySummary = typeof DataQualitySummary.Type;

export const SensorStatisticsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComponentName: Schema_optionalKey(ComponentName),
    SensorName: Schema_optionalKey(SensorName),
    DataExists: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    MissingValues: Schema_optionalKey(CountPercent),
    InvalidValues: Schema_optionalKey(CountPercent),
    InvalidDateEntries: Schema_optionalKey(CountPercent),
    DuplicateTimestamps: Schema_optionalKey(CountPercent),
    CategoricalValues: Schema_optionalKey(CategoricalValues),
    MultipleOperatingModes: Schema_optionalKey(MultipleOperatingModes),
    LargeTimestampGaps: Schema_optionalKey(LargeTimestampGaps),
    MonotonicValues: Schema_optionalKey(MonotonicValues),
    DataStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SensorStatisticsSummary" }),
);

export type SensorStatisticsSummary = typeof SensorStatisticsSummary.Type;

export const ImportModelVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceModelVersionArn: ModelVersionArn,
    ModelName: Schema_optionalKey(ModelName),
    DatasetName: DatasetIdentifier,
    LabelsInputConfiguration: Schema_optionalKey(LabelsInputConfiguration),
    ClientToken: IdempotenceToken,
    RoleArn: Schema_optionalKey(IamRoleArn),
    ServerSideKmsKeyId: Schema_optionalKey(NameOrArn),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    InferenceDataImportStrategy: Schema_optionalKey(
      InferenceDataImportStrategy,
    ),
  }),
);

export type ImportModelVersionRequest = typeof ImportModelVersionRequest.Type;

export const CreateModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: ModelName,
    DatasetName: DatasetIdentifier,
    DatasetSchema: Schema_optionalKey(DatasetSchema),
    LabelsInputConfiguration: Schema_optionalKey(LabelsInputConfiguration),
    ClientToken: IdempotenceToken,
    TrainingDataStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TrainingDataEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EvaluationDataStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EvaluationDataEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RoleArn: Schema_optionalKey(IamRoleArn),
    DataPreProcessingConfiguration: Schema_optionalKey(
      DataPreProcessingConfiguration,
    ),
    ServerSideKmsKeyId: Schema_optionalKey(NameOrArn),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    OffCondition: Schema_optionalKey(OffCondition),
    ModelDiagnosticsOutputConfiguration: Schema_optionalKey(
      ModelDiagnosticsOutputConfiguration,
    ),
  }),
);

export type CreateModelRequest = typeof CreateModelRequest.Type;

export const DescribeModelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: Schema_optionalKey(ModelName),
    ModelArn: Schema_optionalKey(ModelArn),
    DatasetName: Schema_optionalKey(DatasetName),
    DatasetArn: Schema_optionalKey(DatasetArn),
    Schema: Schema_optionalKey(SynthesizedJsonInlineDataSchema),
    LabelsInputConfiguration: Schema_optionalKey(LabelsInputConfiguration),
    TrainingDataStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TrainingDataEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EvaluationDataStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EvaluationDataEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RoleArn: Schema_optionalKey(IamRoleArn),
    DataPreProcessingConfiguration: Schema_optionalKey(
      DataPreProcessingConfiguration,
    ),
    Status: Schema_optionalKey(ModelStatus),
    TrainingExecutionStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TrainingExecutionEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailedReason: Schema_optionalKey(BoundedLengthString),
    ModelMetrics: Schema_optionalKey(SynthesizedJsonModelMetrics),
    LastUpdatedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ServerSideKmsKeyId: Schema_optionalKey(KmsKeyArn),
    OffCondition: Schema_optionalKey(OffCondition),
    SourceModelVersionArn: Schema_optionalKey(ModelVersionArn),
    ImportJobStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ImportJobEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActiveModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ActiveModelVersionArn: Schema_optionalKey(ModelVersionArn),
    ModelVersionActivatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PreviousActiveModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    PreviousActiveModelVersionArn: Schema_optionalKey(ModelVersionArn),
    PreviousModelVersionActivatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    PriorModelMetrics: Schema_optionalKey(SynthesizedJsonModelMetrics),
    LatestScheduledRetrainingFailedReason:
      Schema_optionalKey(BoundedLengthString),
    LatestScheduledRetrainingStatus: Schema_optionalKey(ModelVersionStatus),
    LatestScheduledRetrainingModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    LatestScheduledRetrainingStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestScheduledRetrainingAvailableDataInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextScheduledRetrainingStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AccumulatedInferenceDataStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AccumulatedInferenceDataEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RetrainingSchedulerStatus: Schema_optionalKey(RetrainingSchedulerStatus),
    ModelDiagnosticsOutputConfiguration: Schema_optionalKey(
      ModelDiagnosticsOutputConfiguration,
    ),
    ModelQuality: Schema_optionalKey(ModelQuality),
  }),
);

export type DescribeModelResponse = typeof DescribeModelResponse.Type;

export const DescribeModelVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelName: Schema_optionalKey(ModelName),
      ModelArn: Schema_optionalKey(ModelArn),
      ModelVersion: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      ModelVersionArn: Schema_optionalKey(ModelVersionArn),
      Status: Schema_optionalKey(ModelVersionStatus),
      SourceType: Schema_optionalKey(ModelVersionSourceType),
      DatasetName: Schema_optionalKey(DatasetName),
      DatasetArn: Schema_optionalKey(DatasetArn),
      Schema: Schema_optionalKey(InlineDataSchema),
      LabelsInputConfiguration: Schema_optionalKey(LabelsInputConfiguration),
      TrainingDataStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingDataEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EvaluationDataStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EvaluationDataEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      RoleArn: Schema_optionalKey(IamRoleArn),
      DataPreProcessingConfiguration: Schema_optionalKey(
        DataPreProcessingConfiguration,
      ),
      TrainingExecutionStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingExecutionEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailedReason: Schema_optionalKey(BoundedLengthString),
      ModelMetrics: Schema_optionalKey(ModelMetrics),
      LastUpdatedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ServerSideKmsKeyId: Schema_optionalKey(KmsKeyArn),
      OffCondition: Schema_optionalKey(OffCondition),
      SourceModelVersionArn: Schema_optionalKey(ModelVersionArn),
      ImportJobStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ImportJobEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ImportedDataSizeInBytes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      PriorModelMetrics: Schema_optionalKey(ModelMetrics),
      RetrainingAvailableDataInDays: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      AutoPromotionResult: Schema_optionalKey(AutoPromotionResult),
      AutoPromotionResultReason: Schema_optionalKey(AutoPromotionResultReason),
      ModelDiagnosticsOutputConfiguration: Schema_optionalKey(
        ModelDiagnosticsOutputConfiguration,
      ),
      ModelDiagnosticsResultsObject: Schema_optionalKey(S3Object),
      ModelQuality: Schema_optionalKey(ModelQuality),
    }),
);

export type DescribeModelVersionResponse =
  typeof DescribeModelVersionResponse.Type;

export const UpdateModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: ModelName,
    LabelsInputConfiguration: Schema_optionalKey(LabelsInputConfiguration),
    RoleArn: Schema_optionalKey(IamRoleArn),
    ModelDiagnosticsOutputConfiguration: Schema_optionalKey(
      ModelDiagnosticsOutputConfiguration,
    ),
  }),
);

export type UpdateModelRequest = typeof UpdateModelRequest.Type;

export const ModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: Schema_optionalKey(ModelName),
    ModelArn: Schema_optionalKey(ModelArn),
    DatasetName: Schema_optionalKey(DatasetName),
    DatasetArn: Schema_optionalKey(DatasetArn),
    Status: Schema_optionalKey(ModelStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ActiveModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ActiveModelVersionArn: Schema_optionalKey(ModelVersionArn),
    LatestScheduledRetrainingStatus: Schema_optionalKey(ModelVersionStatus),
    LatestScheduledRetrainingModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    LatestScheduledRetrainingStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    NextScheduledRetrainingStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RetrainingSchedulerStatus: Schema_optionalKey(RetrainingSchedulerStatus),
    ModelDiagnosticsOutputConfiguration: Schema_optionalKey(
      ModelDiagnosticsOutputConfiguration,
    ),
    ModelQuality: Schema_optionalKey(ModelQuality),
  }).annotate({ identifier: "ModelSummary" }),
);

export type ModelSummary = typeof ModelSummary.Type;

export const CreateInferenceSchedulerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelName: ModelName,
      InferenceSchedulerName: InferenceSchedulerName,
      DataDelayOffsetInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      DataUploadFrequency: DataUploadFrequency,
      DataInputConfiguration: InferenceInputConfiguration,
      DataOutputConfiguration: InferenceOutputConfiguration,
      RoleArn: IamRoleArn,
      ServerSideKmsKeyId: Schema_optionalKey(NameOrArn),
      ClientToken: IdempotenceToken,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateInferenceSchedulerRequest =
  typeof CreateInferenceSchedulerRequest.Type;

export const DescribeInferenceSchedulerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ModelArn: Schema_optionalKey(ModelArn),
      ModelName: Schema_optionalKey(ModelName),
      InferenceSchedulerName: Schema_optionalKey(InferenceSchedulerName),
      InferenceSchedulerArn: Schema_optionalKey(InferenceSchedulerArn),
      Status: Schema_optionalKey(InferenceSchedulerStatus),
      DataDelayOffsetInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      DataUploadFrequency: Schema_optionalKey(DataUploadFrequency),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      UpdatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DataInputConfiguration: Schema_optionalKey(InferenceInputConfiguration),
      DataOutputConfiguration: Schema_optionalKey(InferenceOutputConfiguration),
      RoleArn: Schema_optionalKey(IamRoleArn),
      ServerSideKmsKeyId: Schema_optionalKey(KmsKeyArn),
      LatestInferenceResult: Schema_optionalKey(LatestInferenceResult),
    }),
  );

export type DescribeInferenceSchedulerResponse =
  typeof DescribeInferenceSchedulerResponse.Type;

export const UpdateInferenceSchedulerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InferenceSchedulerName: InferenceSchedulerIdentifier,
      DataDelayOffsetInMinutes: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
      DataUploadFrequency: Schema_optionalKey(DataUploadFrequency),
      DataInputConfiguration: Schema_optionalKey(InferenceInputConfiguration),
      DataOutputConfiguration: Schema_optionalKey(InferenceOutputConfiguration),
      RoleArn: Schema_optionalKey(IamRoleArn),
    }),
);

export type UpdateInferenceSchedulerRequest =
  typeof UpdateInferenceSchedulerRequest.Type;

export const InferenceExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: Schema_optionalKey(ModelName),
    ModelArn: Schema_optionalKey(ModelArn),
    InferenceSchedulerName: Schema_optionalKey(InferenceSchedulerName),
    InferenceSchedulerArn: Schema_optionalKey(InferenceSchedulerArn),
    ScheduledStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataInputConfiguration: Schema_optionalKey(InferenceInputConfiguration),
    DataOutputConfiguration: Schema_optionalKey(InferenceOutputConfiguration),
    CustomerResultObject: Schema_optionalKey(S3Object),
    Status: Schema_optionalKey(InferenceExecutionStatus),
    FailedReason: Schema_optionalKey(BoundedLengthString),
    ModelVersion: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    ModelVersionArn: Schema_optionalKey(ModelVersionArn),
  }).annotate({ identifier: "InferenceExecutionSummary" }),
);

export type InferenceExecutionSummary = typeof InferenceExecutionSummary.Type;

export const StartDataIngestionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DatasetName: DatasetIdentifier,
      IngestionInputConfiguration: IngestionInputConfiguration,
      RoleArn: IamRoleArn,
      ClientToken: IdempotenceToken,
    }),
);

export type StartDataIngestionJobRequest =
  typeof StartDataIngestionJobRequest.Type;

export const DataIngestionJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobId: Schema_optionalKey(IngestionJobId),
    DatasetName: Schema_optionalKey(DatasetName),
    DatasetArn: Schema_optionalKey(DatasetArn),
    IngestionInputConfiguration: Schema_optionalKey(
      IngestionInputConfiguration,
    ),
    Status: Schema_optionalKey(IngestionJobStatus),
  }).annotate({ identifier: "DataIngestionJobSummary" }),
);

export type DataIngestionJobSummary = typeof DataIngestionJobSummary.Type;

export const DescribeDataIngestionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(IngestionJobId),
      DatasetArn: Schema_optionalKey(DatasetArn),
      IngestionInputConfiguration: Schema_optionalKey(
        IngestionInputConfiguration,
      ),
      RoleArn: Schema_optionalKey(IamRoleArn),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: Schema_optionalKey(IngestionJobStatus),
      FailedReason: Schema_optionalKey(BoundedLengthString),
      DataQualitySummary: Schema_optionalKey(DataQualitySummary),
      IngestedFilesSummary: Schema_optionalKey(IngestedFilesSummary),
      StatusDetail: Schema_optionalKey(BoundedLengthString),
      IngestedDataSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      DataStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DataEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SourceDatasetArn: Schema_optionalKey(DatasetArn),
    }),
  );

export type DescribeDataIngestionJobResponse =
  typeof DescribeDataIngestionJobResponse.Type;

export const DescribeDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetName: Schema_optionalKey(DatasetName),
    DatasetArn: Schema_optionalKey(DatasetArn),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(DatasetStatus),
    Schema: Schema_optionalKey(SynthesizedJsonInlineDataSchema),
    ServerSideKmsKeyId: Schema_optionalKey(KmsKeyArn),
    IngestionInputConfiguration: Schema_optionalKey(
      IngestionInputConfiguration,
    ),
    DataQualitySummary: Schema_optionalKey(DataQualitySummary),
    IngestedFilesSummary: Schema_optionalKey(IngestedFilesSummary),
    RoleArn: Schema_optionalKey(IamRoleArn),
    DataStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SourceDatasetArn: Schema_optionalKey(DatasetArn),
  }),
);

export type DescribeDatasetResponse = typeof DescribeDatasetResponse.Type;

export const ListSensorStatisticsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SensorStatisticsSummaries: Schema_optionalKey(
        Schema_Array(SensorStatisticsSummary),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListSensorStatisticsResponse =
  typeof ListSensorStatisticsResponse.Type;

export const ListModelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    ModelSummaries: Schema_optionalKey(Schema_Array(ModelSummary)),
  }),
);

export type ListModelsResponse = typeof ListModelsResponse.Type;

export const ListInferenceExecutionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      InferenceExecutionSummaries: Schema_optionalKey(
        Schema_Array(InferenceExecutionSummary),
      ),
    }),
);

export type ListInferenceExecutionsResponse =
  typeof ListInferenceExecutionsResponse.Type;

export const ListDataIngestionJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      DataIngestionJobSummaries: Schema_optionalKey(
        Schema_Array(DataIngestionJobSummary),
      ),
    }),
);

export type ListDataIngestionJobsResponse =
  typeof ListDataIngestionJobsResponse.Type;
