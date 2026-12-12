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
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/(.+)$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]{0,15}:iam::[0-9]{12}:role\\/[^\\s]{2,64}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([1-9][0-9]*)$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z_]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+( +\\S+)*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_]{1,64}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[1-9][0-9]{0,3}\\.[0-9]{1,2}$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]{0,15}:frauddetector:[a-z0-9-]{3,20}:[0-9]{12}:[^\\s]{2,128}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^DEFAULT|arn:[a-zA-Z0-9-]+:kms:[a-zA-Z0-9-]+:\\d{12}:key\\/\\w{8}-\\w{4}-\\w{4}-\\w{4}-\\w{12}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z_.@+-]+$", "u")),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = ValidationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const BatchGetVariableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    names: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetVariableRequest = typeof BatchGetVariableRequest.Type;

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const DeleteVariableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
  }),
);

export type DeleteVariableRequest = typeof DeleteVariableRequest.Type;

export const GetEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_String,
    eventTypeName: Schema_String,
  }),
);

export type GetEventRequest = typeof GetEventRequest.Type;

export const ResourceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
);

export type ResourceUnavailableException =
  typeof ResourceUnavailableException.Type;

export const GetExternalModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelEndpoint: Schema_optionalKey(Schema_String),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  }),
);

export type GetExternalModelsRequest = typeof GetExternalModelsRequest.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const GetVariablesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type GetVariablesRequest = typeof GetVariablesRequest.Type;

export const UpdateVariableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    defaultValue: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Schema_String),
    variableType: Schema_optionalKey(Schema_String),
  }),
);

export type UpdateVariableRequest = typeof UpdateVariableRequest.Type;

export const VariableEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    dataType: Schema_optionalKey(Schema_String),
    dataSource: Schema_optionalKey(Schema_String),
    defaultValue: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Schema_String),
    variableType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "VariableEntry" }),
);

export type VariableEntry = typeof VariableEntry.Type;

export const BatchCreateVariableError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    code: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BatchCreateVariableError" }),
);

export type BatchCreateVariableError = typeof BatchCreateVariableError.Type;

export const BatchGetVariableError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    code: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "BatchGetVariableError" }),
);

export type BatchGetVariableError = typeof BatchGetVariableError.Type;

export const Identifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "identifier" }),
  ),
);

export type Identifier = typeof Identifier.Type;

export const S3BucketLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_2.annotate({ identifier: "s3BucketLocation" }),
  ),
);

export type S3BucketLocation = typeof S3BucketLocation.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "iamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const WholeNumberVersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(5),
    schemaPattern_4.annotate({ identifier: "wholeNumberVersionString" }),
  ),
);

export type WholeNumberVersionString = typeof WholeNumberVersionString.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "description" }),
  ),
);

export type Description = typeof Description.Type;

export const RuleExecutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ALL_MATCHED"),
    Schema_Literal("FIRST_MATCHED"),
  ]).annotate({ identifier: "RuleExecutionMode" }),
);

export type RuleExecutionMode = typeof RuleExecutionMode.Type;

export const DetectorVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DRAFT"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("INACTIVE"),
  ]).annotate({ identifier: "DetectorVersionStatus" }),
);

export type DetectorVersionStatus = typeof DetectorVersionStatus.Type;

export const NoDashIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "noDashIdentifier" }),
  ),
);

export type NoDashIdentifier = typeof NoDashIdentifier.Type;

export const Elements = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(320),
    schemaPattern_6.annotate({ identifier: "Elements" }),
  ),
);

export type Elements = typeof Elements.Type;

export const VariableType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "variableType" }),
  ),
);

export type VariableType = typeof VariableType.Type;

export const ModelIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "modelIdentifier" }),
  ),
);

export type ModelIdentifier = typeof ModelIdentifier.Type;

export const ModelTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ONLINE_FRAUD_INSIGHTS"),
    Schema_Literal("TRANSACTION_FRAUD_INSIGHTS"),
    Schema_Literal("ACCOUNT_TAKEOVER_INSIGHTS"),
  ]).annotate({ identifier: "ModelTypeEnum" }),
);

export type ModelTypeEnum = typeof ModelTypeEnum.Type;

export const TrainingDataSourceEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EXTERNAL_EVENTS"),
    Schema_Literal("INGESTED_EVENTS"),
  ]).annotate({ identifier: "TrainingDataSourceEnum" }),
);

export type TrainingDataSourceEnum = typeof TrainingDataSourceEnum.Type;

export const FloatVersionString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(7),
    schemaPattern_8.annotate({ identifier: "floatVersionString" }),
  ),
);

export type FloatVersionString = typeof FloatVersionString.Type;

export const RuleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "ruleExpression" }),
  ),
);

export type RuleExpression = typeof RuleExpression.Type;

export const Language = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("DETECTORPL").annotate({ identifier: "Language" }),
);

export type Language = typeof Language.Type;

export const DataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STRING"),
    Schema_Literal("INTEGER"),
    Schema_Literal("FLOAT"),
    Schema_Literal("BOOLEAN"),
    Schema_Literal("DATETIME"),
  ]).annotate({ identifier: "DataType" }),
);

export type DataType = typeof DataType.Type;

export const DataSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EVENT"),
    Schema_Literal("MODEL_SCORE"),
    Schema_Literal("EXTERNAL_MODEL_SCORE"),
  ]).annotate({ identifier: "DataSource" }),
);

export type DataSource = typeof DataSource.Type;

export const SageMakerEndpointIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_9.annotate({ identifier: "sageMakerEndpointIdentifier" }),
    ),
);

export type SageMakerEndpointIdentifier =
  typeof SageMakerEndpointIdentifier.Type;

export const FraudDetectorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "fraudDetectorArn" }),
  ),
);

export type FraudDetectorArn = typeof FraudDetectorArn.Type;

export const AsyncJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS_INITIALIZING"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("CANCEL_IN_PROGRESS"),
    Schema_Literal("CANCELED"),
    Schema_Literal("COMPLETE"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "AsyncJobStatus" }),
);

export type AsyncJobStatus = typeof AsyncJobStatus.Type;

export const Time = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(11),
    Schema_isMaxCodePoints(30).annotate({ identifier: "time" }),
  ),
);

export type Time = typeof Time.Type;

export const UtcTimestampISO8601 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(30).annotate({ identifier: "utcTimestampISO8601" }),
  ),
);

export type UtcTimestampISO8601 = typeof UtcTimestampISO8601.Type;

export const RuleResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_optionalKey(Schema_String),
    outcomes: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "RuleResult" }),
);

export type RuleResult = typeof RuleResult.Type;

export const EventVariableSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String.annotate({ format: "password" })),
    value: Schema_optionalKey(Schema_String.annotate({ format: "password" })),
    source: Schema_optionalKey(Schema_String.annotate({ format: "password" })),
  }).annotate({ identifier: "EventVariableSummary" }),
);

export type EventVariableSummary = typeof EventVariableSummary.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192),
    schemaPattern_11.annotate({ identifier: "nextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const EventIngestion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "EventIngestion" }),
);

export type EventIngestion = typeof EventIngestion.Type;

export const EventOrchestration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventBridgeEnabled: Schema_Boolean,
  }).annotate({ identifier: "EventOrchestration" }),
);

export type EventOrchestration = typeof EventOrchestration.Type;

export const ModelSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("SAGEMAKER").annotate({ identifier: "ModelSource" }),
);

export type ModelSource = typeof ModelSource.Type;

export const ModelEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASSOCIATED"),
    Schema_Literal("DISSOCIATED"),
  ]).annotate({ identifier: "ModelEndpointStatus" }),
);

export type ModelEndpointStatus = typeof ModelEndpointStatus.Type;

export const KmsEncryptionKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(7),
    Schema_isMaxCodePoints(90),
    schemaPattern_12.annotate({ identifier: "KmsEncryptionKeyArn" }),
  ),
);

export type KmsEncryptionKeyArn = typeof KmsEncryptionKeyArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_13.annotate({ identifier: "tagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ListUpdateMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REPLACE"),
    Schema_Literal("APPEND"),
    Schema_Literal("REMOVE"),
  ]).annotate({ identifier: "ListUpdateMode" }),
);

export type ListUpdateMode = typeof ListUpdateMode.Type;

export const ModelVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("INACTIVE"),
    Schema_Literal("TRAINING_CANCELLED"),
  ]).annotate({ identifier: "ModelVersionStatus" }),
);

export type ModelVersionStatus = typeof ModelVersionStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "tagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const EntityRestrictedString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_14.annotate({ identifier: "entityRestrictedString" }),
  ),
);

export type EntityRestrictedString = typeof EntityRestrictedString.Type;

export const VariableValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192).annotate({ identifier: "variableValue" }),
  ),
);

export type VariableValue = typeof VariableValue.Type;

export const ModelPredictionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ModelPredictionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ModelPredictionMap = typeof ModelPredictionMap.Type;

export const ExternalModelPredictionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ExternalModelPredictionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExternalModelPredictionMap = typeof ExternalModelPredictionMap.Type;

export const MapOfStrings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "MapOfStrings",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type MapOfStrings = typeof MapOfStrings.Type;

export const FilterString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "filterString" }),
  ),
);

export type FilterString = typeof FilterString.Type;

export const ModelInputDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TEXT_CSV"),
    Schema_Literal("APPLICATION_JSON"),
  ]).annotate({ identifier: "ModelInputDataFormat" }),
);

export type ModelInputDataFormat = typeof ModelInputDataFormat.Type;

export const ModelInputTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000).annotate({ identifier: "modelInputTemplate" }),
  ),
);

export type ModelInputTemplate = typeof ModelInputTemplate.Type;

export const ModelOutputDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TEXT_CSV"),
    Schema_Literal("APPLICATION_JSONLINES"),
  ]).annotate({ identifier: "ModelOutputDataFormat" }),
);

export type ModelOutputDataFormat = typeof ModelOutputDataFormat.Type;

export const JsonKeyToVariableMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "JsonKeyToVariableMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type JsonKeyToVariableMap = typeof JsonKeyToVariableMap.Type;

export const CsvIndexToVariableMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CsvIndexToVariableMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CsvIndexToVariableMap = typeof CsvIndexToVariableMap.Type;

export const LabelMapper = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "labelMapper",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LabelMapper = typeof LabelMapper.Type;

export const UnlabeledEventsTreatment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IGNORE"),
    Schema_Literal("FRAUD"),
    Schema_Literal("LEGIT"),
    Schema_Literal("AUTO"),
  ]).annotate({ identifier: "UnlabeledEventsTreatment" }),
);

export type UnlabeledEventsTreatment = typeof UnlabeledEventsTreatment.Type;

export const AttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "attributeValue" }),
  ),
);

export type AttributeValue = typeof AttributeValue.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "contentType" }),
  ),
);

export type ContentType = typeof ContentType.Type;

export const FileValidationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_optionalKey(Schema_String),
    content: Schema_optionalKey(Schema_String),
    type: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FileValidationMessage" }),
);

export type FileValidationMessage = typeof FileValidationMessage.Type;

export const FieldValidationMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fieldName: Schema_optionalKey(Schema_String),
    identifier: Schema_optionalKey(Schema_String),
    title: Schema_optionalKey(Schema_String),
    content: Schema_optionalKey(Schema_String),
    type: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FieldValidationMessage" }),
);

export type FieldValidationMessage = typeof FieldValidationMessage.Type;

export const MetricDataPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fpr: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    precision: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    tpr: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MetricDataPoint" }),
);

export type MetricDataPoint = typeof MetricDataPoint.Type;

export const LogOddsMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    variableName: Schema_String,
    variableType: Schema_String,
    variableImportance: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "LogOddsMetric" }),
);

export type LogOddsMetric = typeof LogOddsMetric.Type;

export const AggregatedLogOddsMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    variableNames: Schema_Array(Schema_String),
    aggregatedVariablesImportance: Schema_Number.annotate({
      format: "float",
    }).check(Schema_isFinite()),
  }).annotate({ identifier: "AggregatedLogOddsMetric" }),
);

export type AggregatedLogOddsMetric = typeof AggregatedLogOddsMetric.Type;

export const VariableImpactExplanation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventVariableName: Schema_optionalKey(Schema_String),
    relativeImpact: Schema_optionalKey(Schema_String),
    logOddsImpact: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "VariableImpactExplanation" }),
);

export type VariableImpactExplanation = typeof VariableImpactExplanation.Type;

export const AggregatedVariablesImpactExplanation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventVariableNames: Schema_optionalKey(Schema_Array(Schema_String)),
      relativeImpact: Schema_optionalKey(Schema_String),
      logOddsImpact: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "AggregatedVariablesImpactExplanation" }),
  );

export type AggregatedVariablesImpactExplanation =
  typeof AggregatedVariablesImpactExplanation.Type;

export const OFIMetricDataPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fpr: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    precision: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    tpr: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OFIMetricDataPoint" }),
);

export type OFIMetricDataPoint = typeof OFIMetricDataPoint.Type;

export const TFIMetricDataPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fpr: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    precision: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    tpr: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TFIMetricDataPoint" }),
);

export type TFIMetricDataPoint = typeof TFIMetricDataPoint.Type;

export const ATIMetricDataPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cr: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    adr: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    atodr: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ATIMetricDataPoint" }),
);

export type ATIMetricDataPoint = typeof ATIMetricDataPoint.Type;

export const ATIModelPerformance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    asi: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ATIModelPerformance" }),
);

export type ATIModelPerformance = typeof ATIModelPerformance.Type;

export const UncertaintyRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lowerBoundValue: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
    upperBoundValue: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "UncertaintyRange" }),
);

export type UncertaintyRange = typeof UncertaintyRange.Type;

export const BatchCreateVariableResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errors: Schema_optionalKey(Schema_Array(BatchCreateVariableError)),
  }),
);

export type BatchCreateVariableResult = typeof BatchCreateVariableResult.Type;

export const CancelBatchImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Identifier,
    }),
);

export type CancelBatchImportJobRequest =
  typeof CancelBatchImportJobRequest.Type;

export const CancelBatchPredictionJobRequest = CancelBatchImportJobRequest;

export type CancelBatchPredictionJobRequest =
  typeof CancelBatchPredictionJobRequest.Type;

export const DeleteBatchImportJobRequest = CancelBatchImportJobRequest;

export type DeleteBatchImportJobRequest =
  typeof DeleteBatchImportJobRequest.Type;

export const DeleteBatchPredictionJobRequest = CancelBatchImportJobRequest;

export type DeleteBatchPredictionJobRequest =
  typeof DeleteBatchPredictionJobRequest.Type;

export const DeleteDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Identifier,
  }),
);

export type DeleteDetectorRequest = typeof DeleteDetectorRequest.Type;

export const DeleteEntityTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Identifier,
  }),
);

export type DeleteEntityTypeRequest = typeof DeleteEntityTypeRequest.Type;

export const DeleteEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Identifier,
    eventTypeName: Identifier,
    deleteAuditHistory: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DeleteEventRequest = typeof DeleteEventRequest.Type;

export const DeleteEventTypeRequest = DeleteEntityTypeRequest;

export type DeleteEventTypeRequest = typeof DeleteEventTypeRequest.Type;

export const DeleteEventsByEventTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventTypeName: Identifier,
    }),
);

export type DeleteEventsByEventTypeRequest =
  typeof DeleteEventsByEventTypeRequest.Type;

export const DeleteEventsByEventTypeResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventTypeName: Schema_optionalKey(Identifier),
      eventsDeletionStatus: Schema_optionalKey(Schema_String),
    }),
);

export type DeleteEventsByEventTypeResult =
  typeof DeleteEventsByEventTypeResult.Type;

export const DeleteLabelRequest = DeleteEntityTypeRequest;

export type DeleteLabelRequest = typeof DeleteLabelRequest.Type;

export const DeleteOutcomeRequest = DeleteEntityTypeRequest;

export type DeleteOutcomeRequest = typeof DeleteOutcomeRequest.Type;

export const DescribeDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Identifier,
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1000).annotate({
          expected: "a value greater than or equal to 1000",
        }),
        Schema_isLessThanOrEqualTo(2500).annotate({
          expected: "a value less than or equal to 2500",
        }),
      ),
    ),
  }),
);

export type DescribeDetectorRequest = typeof DescribeDetectorRequest.Type;

export const GetBatchImportJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(Identifier),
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
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetBatchImportJobsRequest = typeof GetBatchImportJobsRequest.Type;

export const GetBatchPredictionJobsRequest = GetBatchImportJobsRequest;

export type GetBatchPredictionJobsRequest =
  typeof GetBatchPredictionJobsRequest.Type;

export const GetDeleteEventsByEventTypeStatusRequest =
  DeleteEventsByEventTypeRequest;

export type GetDeleteEventsByEventTypeStatusRequest =
  typeof GetDeleteEventsByEventTypeStatusRequest.Type;

export const GetDetectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Schema_optionalKey(Identifier),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  }),
);

export type GetDetectorsRequest = typeof GetDetectorsRequest.Type;

export const GetEntityTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Identifier),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  }),
);

export type GetEntityTypesRequest = typeof GetEntityTypesRequest.Type;

export const GetEventTypesRequest = GetEntityTypesRequest;

export type GetEventTypesRequest = typeof GetEventTypesRequest.Type;

export const GetLabelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Identifier),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type GetLabelsRequest = typeof GetLabelsRequest.Type;

export const GetOutcomesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Identifier),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type GetOutcomesRequest = typeof GetOutcomesRequest.Type;

export const ExternalEventsDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataLocation: S3BucketLocation,
    dataAccessRoleArn: IamRoleArn,
  }).annotate({ identifier: "ExternalEventsDetail" }),
);

export type ExternalEventsDetail = typeof ExternalEventsDetail.Type;

export const DeleteDetectorVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      detectorId: Identifier,
      detectorVersionId: WholeNumberVersionString,
    }),
);

export type DeleteDetectorVersionRequest =
  typeof DeleteDetectorVersionRequest.Type;

export const GetDetectorVersionRequest = DeleteDetectorVersionRequest;

export type GetDetectorVersionRequest = typeof GetDetectorVersionRequest.Type;

export const GetRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_optionalKey(Identifier),
    detectorId: Identifier,
    ruleVersion: Schema_optionalKey(WholeNumberVersionString),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type GetRulesRequest = typeof GetRulesRequest.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Identifier,
    ruleId: Identifier,
    ruleVersion: WholeNumberVersionString,
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const EvaluatedRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_optionalKey(Identifier),
    ruleVersion: Schema_optionalKey(WholeNumberVersionString),
    expression: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    expressionWithValues: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    outcomes: Schema_optionalKey(Schema_Array(Schema_String)),
    evaluated: Schema_optionalKey(Schema_Boolean),
    matched: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "EvaluatedRule" }),
);

export type EvaluatedRule = typeof EvaluatedRule.Type;

export const UpdateDetectorVersionMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      detectorId: Identifier,
      detectorVersionId: WholeNumberVersionString,
      description: Description,
    }),
  );

export type UpdateDetectorVersionMetadataRequest =
  typeof UpdateDetectorVersionMetadataRequest.Type;

export const CreateDetectorVersionResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      detectorId: Schema_optionalKey(Identifier),
      detectorVersionId: Schema_optionalKey(WholeNumberVersionString),
      status: Schema_optionalKey(DetectorVersionStatus),
    }),
);

export type CreateDetectorVersionResult =
  typeof CreateDetectorVersionResult.Type;

export const UpdateDetectorVersionStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      detectorId: Identifier,
      detectorVersionId: WholeNumberVersionString,
      status: DetectorVersionStatus,
    }),
  );

export type UpdateDetectorVersionStatusRequest =
  typeof UpdateDetectorVersionStatusRequest.Type;

export const DeleteListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: NoDashIdentifier,
  }),
);

export type DeleteListRequest = typeof DeleteListRequest.Type;

export const DeleteModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: ModelIdentifier,
    modelType: ModelTypeEnum,
  }),
);

export type DeleteModelRequest = typeof DeleteModelRequest.Type;

export const GetModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_optionalKey(ModelIdentifier),
    modelType: Schema_optionalKey(ModelTypeEnum),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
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
  }),
);

export type GetModelsRequest = typeof GetModelsRequest.Type;

export const UpdateModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: ModelIdentifier,
    modelType: ModelTypeEnum,
    description: Schema_optionalKey(Description),
  }),
);

export type UpdateModelRequest = typeof UpdateModelRequest.Type;

export const CreateModelVersionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_optionalKey(ModelIdentifier),
    modelType: Schema_optionalKey(ModelTypeEnum),
    modelVersionNumber: Schema_optionalKey(FloatVersionString),
    status: Schema_optionalKey(Schema_String),
  }),
);

export type CreateModelVersionResult = typeof CreateModelVersionResult.Type;

export const DeleteModelVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: ModelIdentifier,
    modelType: ModelTypeEnum,
    modelVersionNumber: FloatVersionString,
  }),
);

export type DeleteModelVersionRequest = typeof DeleteModelVersionRequest.Type;

export const DescribeModelVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      modelId: Schema_optionalKey(ModelIdentifier),
      modelVersionNumber: Schema_optionalKey(FloatVersionString),
      modelType: Schema_optionalKey(ModelTypeEnum),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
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
    }),
);

export type DescribeModelVersionsRequest =
  typeof DescribeModelVersionsRequest.Type;

export const GetModelVersionRequest = DeleteModelVersionRequest;

export type GetModelVersionRequest = typeof GetModelVersionRequest.Type;

export const UpdateModelVersionResult = CreateModelVersionResult;

export type UpdateModelVersionResult = typeof UpdateModelVersionResult.Type;

export const DeleteExternalModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelEndpoint: SageMakerEndpointIdentifier,
  }),
);

export type DeleteExternalModelRequest = typeof DeleteExternalModelRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: FraudDetectorArn,
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ModelVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: ModelIdentifier,
    modelType: ModelTypeEnum,
    modelVersionNumber: FloatVersionString,
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "ModelVersion" }),
);

export type ModelVersion = typeof ModelVersion.Type;

export const GetDeleteEventsByEventTypeStatusResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventTypeName: Schema_optionalKey(Identifier),
      eventsDeletionStatus: Schema_optionalKey(AsyncJobStatus),
    }),
  );

export type GetDeleteEventsByEventTypeStatusResult =
  typeof GetDeleteEventsByEventTypeStatusResult.Type;

export const GetEventPredictionMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventId: Identifier,
      eventTypeName: Identifier,
      detectorId: Identifier,
      detectorVersionId: WholeNumberVersionString,
      predictionTimestamp: Time,
    }),
  );

export type GetEventPredictionMetadataRequest =
  typeof GetEventPredictionMetadataRequest.Type;

export const Variable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    dataType: Schema_optionalKey(DataType),
    dataSource: Schema_optionalKey(DataSource),
    defaultValue: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Schema_String),
    variableType: Schema_optionalKey(Schema_String),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "Variable" }),
);

export type Variable = typeof Variable.Type;

export const DetectorVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorVersionId: Schema_optionalKey(WholeNumberVersionString),
    status: Schema_optionalKey(DetectorVersionStatus),
    description: Schema_optionalKey(Description),
    lastUpdatedTime: Schema_optionalKey(Time),
  }).annotate({ identifier: "DetectorVersionSummary" }),
);

export type DetectorVersionSummary = typeof DetectorVersionSummary.Type;

export const BatchImport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(Identifier),
    status: Schema_optionalKey(AsyncJobStatus),
    failureReason: Schema_optionalKey(Schema_String),
    startTime: Schema_optionalKey(Time),
    completionTime: Schema_optionalKey(Time),
    inputPath: Schema_optionalKey(S3BucketLocation),
    outputPath: Schema_optionalKey(S3BucketLocation),
    eventTypeName: Schema_optionalKey(Identifier),
    iamRoleArn: Schema_optionalKey(IamRoleArn),
    arn: Schema_optionalKey(FraudDetectorArn),
    processedRecordsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    failedRecordsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    totalRecordsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "BatchImport" }),
);

export type BatchImport = typeof BatchImport.Type;

export const BatchPrediction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(Identifier),
    status: Schema_optionalKey(AsyncJobStatus),
    failureReason: Schema_optionalKey(Schema_String),
    startTime: Schema_optionalKey(Time),
    completionTime: Schema_optionalKey(Time),
    lastHeartbeatTime: Schema_optionalKey(Time),
    inputPath: Schema_optionalKey(S3BucketLocation),
    outputPath: Schema_optionalKey(S3BucketLocation),
    eventTypeName: Schema_optionalKey(Identifier),
    detectorName: Schema_optionalKey(Identifier),
    detectorVersion: Schema_optionalKey(FloatVersionString),
    iamRoleArn: Schema_optionalKey(IamRoleArn),
    arn: Schema_optionalKey(FraudDetectorArn),
    processedRecordsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    totalRecordsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "BatchPrediction" }),
);

export type BatchPrediction = typeof BatchPrediction.Type;

export const Detector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Schema_optionalKey(Identifier),
    description: Schema_optionalKey(Description),
    eventTypeName: Schema_optionalKey(Identifier),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "Detector" }),
);

export type Detector = typeof Detector.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Description),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const Label = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Description),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "Label" }),
);

export type Label = typeof Label.Type;

export const AllowDenyList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: NoDashIdentifier,
    description: Schema_optionalKey(Description),
    variableType: Schema_optionalKey(VariableType),
    createdTime: Schema_optionalKey(Time),
    updatedTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "AllowDenyList" }),
);

export type AllowDenyList = typeof AllowDenyList.Type;

export const Model = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_optionalKey(ModelIdentifier),
    modelType: Schema_optionalKey(ModelTypeEnum),
    description: Schema_optionalKey(Description),
    eventTypeName: Schema_optionalKey(Schema_String),
    createdTime: Schema_optionalKey(Time),
    lastUpdatedTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "Model" }),
);

export type Model = typeof Model.Type;

export const Outcome = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Identifier),
    description: Schema_optionalKey(Description),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "Outcome" }),
);

export type Outcome = typeof Outcome.Type;

export const RuleDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_optionalKey(Identifier),
    description: Schema_optionalKey(Description),
    detectorId: Schema_optionalKey(Identifier),
    ruleVersion: Schema_optionalKey(WholeNumberVersionString),
    expression: Schema_optionalKey(RuleExpression),
    language: Schema_optionalKey(Language),
    outcomes: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    ),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "RuleDetail" }),
);

export type RuleDetail = typeof RuleDetail.Type;

export const PredictionTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Time,
    endTime: Time,
  }).annotate({ identifier: "PredictionTimeRange" }),
);

export type PredictionTimeRange = typeof PredictionTimeRange.Type;

export const EventPredictionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_optionalKey(Identifier),
    eventTypeName: Schema_optionalKey(Identifier),
    eventTimestamp: Schema_optionalKey(Time),
    predictionTimestamp: Schema_optionalKey(Time),
    detectorId: Schema_optionalKey(Identifier),
    detectorVersionId: Schema_optionalKey(WholeNumberVersionString),
  }).annotate({ identifier: "EventPredictionSummary" }),
);

export type EventPredictionSummary = typeof EventPredictionSummary.Type;

export const IngestedEventsTimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Time,
    endTime: Time,
  }).annotate({ identifier: "IngestedEventsTimeWindow" }),
);

export type IngestedEventsTimeWindow = typeof IngestedEventsTimeWindow.Type;

export const IngestedEventStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numberOfEvents: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    eventDataSizeInBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    leastRecentEvent: Schema_optionalKey(Time),
    mostRecentEvent: Schema_optionalKey(Time),
    lastUpdatedTime: Schema_optionalKey(Time),
  }).annotate({ identifier: "IngestedEventStatistics" }),
);

export type IngestedEventStatistics = typeof IngestedEventStatistics.Type;

export const UpdateEventLabelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Identifier,
    eventTypeName: Identifier,
    assignedLabel: Identifier,
    labelTimestamp: UtcTimestampISO8601,
  }),
);

export type UpdateEventLabelRequest = typeof UpdateEventLabelRequest.Type;

export const GetListElementsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: NoDashIdentifier,
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(500).annotate({
          expected: "a value greater than or equal to 500",
        }),
        Schema_isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
    ),
  }),
);

export type GetListElementsRequest = typeof GetListElementsRequest.Type;

export const GetListElementsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    elements: Schema_optionalKey(
      Schema_Array(Elements).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100000),
      ),
    ),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type GetListElementsResult = typeof GetListElementsResult.Type;

export const GetListsMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(NoDashIdentifier),
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
    ),
  }),
);

export type GetListsMetadataRequest = typeof GetListsMetadataRequest.Type;

export const ExternalModelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelEndpoint: Schema_optionalKey(Schema_String),
    modelSource: Schema_optionalKey(ModelSource),
  }).annotate({ identifier: "ExternalModelSummary" }),
);

export type ExternalModelSummary = typeof ExternalModelSummary.Type;

export const PutKMSEncryptionKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsEncryptionKeyArn: KmsEncryptionKeyArn,
  }),
);

export type PutKMSEncryptionKeyRequest = typeof PutKMSEncryptionKeyRequest.Type;

export const KMSKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsEncryptionKeyArn: Schema_optionalKey(KmsEncryptionKeyArn),
  }).annotate({ identifier: "KMSKey" }),
);

export type KMSKey = typeof KMSKey.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: FraudDetectorArn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: NoDashIdentifier,
    elements: Schema_optionalKey(
      Schema_Array(Elements).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100000),
      ),
    ),
    description: Schema_optionalKey(Description),
    updateMode: Schema_optionalKey(ListUpdateMode),
    variableType: Schema_optionalKey(VariableType),
  }),
);

export type UpdateListRequest = typeof UpdateListRequest.Type;

export const UpdateModelVersionStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      modelId: ModelIdentifier,
      modelType: ModelTypeEnum,
      modelVersionNumber: FloatVersionString,
      status: ModelVersionStatus,
    }),
);

export type UpdateModelVersionStatusRequest =
  typeof UpdateModelVersionStatusRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityType: Schema_String,
    entityId: EntityRestrictedString,
  }).annotate({ identifier: "Entity", format: "password" }),
);

export type Entity = typeof Entity.Type;

export const EventVariableMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, VariableValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
    ).annotate({
      identifier: "EventVariableMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventVariableMap = typeof EventVariableMap.Type;

export const EvaluatedExternalModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelEndpoint: Schema_optionalKey(Schema_String),
    useEventVariables: Schema_optionalKey(Schema_Boolean),
    inputVariables: Schema_optionalKey(MapOfStrings),
    outputVariables: Schema_optionalKey(MapOfStrings),
  }).annotate({ identifier: "EvaluatedExternalModel" }),
);

export type EvaluatedExternalModel = typeof EvaluatedExternalModel.Type;

export const FilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(FilterString),
  }).annotate({ identifier: "FilterCondition" }),
);

export type FilterCondition = typeof FilterCondition.Type;

export const ModelInputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTypeName: Schema_optionalKey(Identifier),
    format: Schema_optionalKey(ModelInputDataFormat),
    useEventVariables: Schema_Boolean,
    jsonInputTemplate: Schema_optionalKey(ModelInputTemplate),
    csvInputTemplate: Schema_optionalKey(ModelInputTemplate),
  }).annotate({ identifier: "ModelInputConfiguration" }),
);

export type ModelInputConfiguration = typeof ModelInputConfiguration.Type;

export const ModelOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    format: ModelOutputDataFormat,
    jsonKeyToVariableMap: Schema_optionalKey(JsonKeyToVariableMap),
    csvIndexToVariableMap: Schema_optionalKey(CsvIndexToVariableMap),
  }).annotate({ identifier: "ModelOutputConfiguration" }),
);

export type ModelOutputConfiguration = typeof ModelOutputConfiguration.Type;

export const LabelSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    labelMapper: Schema_optionalKey(LabelMapper),
    unlabeledEventsTreatment: Schema_optionalKey(UnlabeledEventsTreatment),
  }).annotate({ identifier: "LabelSchema" }),
);

export type LabelSchema = typeof LabelSchema.Type;

export const EventAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
    ).annotate({
      identifier: "EventAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventAttributeMap = typeof EventAttributeMap.Type;

export const ModelEndpointDataBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    byteBuffer: Schema_optionalKey(Schema_String),
    contentType: Schema_optionalKey(ContentType),
  }).annotate({ identifier: "ModelEndpointDataBlob" }),
);

export type ModelEndpointDataBlob = typeof ModelEndpointDataBlob.Type;

export const DataValidationMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileLevelMessages: Schema_optionalKey(Schema_Array(FileValidationMessage)),
    fieldLevelMessages: Schema_optionalKey(
      Schema_Array(FieldValidationMessage),
    ),
  }).annotate({ identifier: "DataValidationMetrics" }),
);

export type DataValidationMetrics = typeof DataValidationMetrics.Type;

export const TrainingMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    auc: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    metricDataPoints: Schema_optionalKey(Schema_Array(MetricDataPoint)),
  }).annotate({ identifier: "TrainingMetrics" }),
);

export type TrainingMetrics = typeof TrainingMetrics.Type;

export const VariableImportanceMetrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logOddsMetrics: Schema_optionalKey(Schema_Array(LogOddsMetric)),
  }).annotate({ identifier: "VariableImportanceMetrics" }),
);

export type VariableImportanceMetrics = typeof VariableImportanceMetrics.Type;

export const AggregatedVariablesImportanceMetrics =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logOddsMetrics: Schema_optionalKey(Schema_Array(AggregatedLogOddsMetric)),
    }).annotate({ identifier: "AggregatedVariablesImportanceMetrics" }),
  );

export type AggregatedVariablesImportanceMetrics =
  typeof AggregatedVariablesImportanceMetrics.Type;

export const PredictionExplanations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    variableImpactExplanations: Schema_optionalKey(
      Schema_Array(VariableImpactExplanation),
    ),
    aggregatedVariablesImpactExplanations: Schema_optionalKey(
      Schema_Array(AggregatedVariablesImpactExplanation),
    ),
  }).annotate({ identifier: "PredictionExplanations" }),
);

export type PredictionExplanations = typeof PredictionExplanations.Type;

export const ATITrainingMetricsValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricDataPoints: Schema_optionalKey(Schema_Array(ATIMetricDataPoint)),
    modelPerformance: Schema_optionalKey(ATIModelPerformance),
  }).annotate({ identifier: "ATITrainingMetricsValue" }),
);

export type ATITrainingMetricsValue = typeof ATITrainingMetricsValue.Type;

export const OFIModelPerformance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    auc: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    uncertaintyRange: Schema_optionalKey(UncertaintyRange),
  }).annotate({ identifier: "OFIModelPerformance" }),
);

export type OFIModelPerformance = typeof OFIModelPerformance.Type;

export const TFIModelPerformance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    auc: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    uncertaintyRange: Schema_optionalKey(UncertaintyRange),
  }).annotate({ identifier: "TFIModelPerformance" }),
);

export type TFIModelPerformance = typeof TFIModelPerformance.Type;

export const CreateRuleResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rule: Schema_optionalKey(Rule),
  }),
);

export type CreateRuleResult = typeof CreateRuleResult.Type;

export const DeleteRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rule: Rule,
  }),
);

export type DeleteRuleRequest = typeof DeleteRuleRequest.Type;

export const UpdateRuleMetadataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rule: Rule,
    description: Description,
  }),
);

export type UpdateRuleMetadataRequest = typeof UpdateRuleMetadataRequest.Type;

export const UpdateRuleVersionResult = CreateRuleResult;

export type UpdateRuleVersionResult = typeof UpdateRuleVersionResult.Type;

export const GetDetectorVersionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Schema_optionalKey(Identifier),
    detectorVersionId: Schema_optionalKey(WholeNumberVersionString),
    description: Schema_optionalKey(Description),
    externalModelEndpoints: Schema_optionalKey(Schema_Array(Schema_String)),
    modelVersions: Schema_optionalKey(Schema_Array(ModelVersion)),
    rules: Schema_optionalKey(Schema_Array(Rule)),
    status: Schema_optionalKey(DetectorVersionStatus),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    ruleExecutionMode: Schema_optionalKey(RuleExecutionMode),
    arn: Schema_optionalKey(FraudDetectorArn),
  }),
);

export type GetDetectorVersionResult = typeof GetDetectorVersionResult.Type;

export const UpdateDetectorVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      detectorId: Identifier,
      detectorVersionId: WholeNumberVersionString,
      externalModelEndpoints: Schema_Array(Schema_String),
      rules: Schema_Array(Rule),
      description: Schema_optionalKey(Description),
      modelVersions: Schema_optionalKey(Schema_Array(ModelVersion)),
      ruleExecutionMode: Schema_optionalKey(RuleExecutionMode),
    }),
);

export type UpdateDetectorVersionRequest =
  typeof UpdateDetectorVersionRequest.Type;

export const ModelScores = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelVersion: Schema_optionalKey(ModelVersion),
    scores: Schema_optionalKey(ModelPredictionMap),
  }).annotate({ identifier: "ModelScores" }),
);

export type ModelScores = typeof ModelScores.Type;

export const BatchGetVariableResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    variables: Schema_optionalKey(Schema_Array(Variable)),
    errors: Schema_optionalKey(Schema_Array(BatchGetVariableError)),
  }),
);

export type BatchGetVariableResult = typeof BatchGetVariableResult.Type;

export const GetVariablesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    variables: Schema_optionalKey(Schema_Array(Variable)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetVariablesResult = typeof GetVariablesResult.Type;

export const DescribeDetectorResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Schema_optionalKey(Identifier),
    detectorVersionSummaries: Schema_optionalKey(
      Schema_Array(DetectorVersionSummary),
    ),
    nextToken: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(FraudDetectorArn),
  }),
);

export type DescribeDetectorResult = typeof DescribeDetectorResult.Type;

export const GetBatchImportJobsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    batchImports: Schema_optionalKey(Schema_Array(BatchImport)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetBatchImportJobsResult = typeof GetBatchImportJobsResult.Type;

export const GetBatchPredictionJobsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      batchPredictions: Schema_optionalKey(Schema_Array(BatchPrediction)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type GetBatchPredictionJobsResult =
  typeof GetBatchPredictionJobsResult.Type;

export const GetDetectorsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectors: Schema_optionalKey(Schema_Array(Detector)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetDetectorsResult = typeof GetDetectorsResult.Type;

export const GetEntityTypesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityTypes: Schema_optionalKey(Schema_Array(EntityType)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetEntityTypesResult = typeof GetEntityTypesResult.Type;

export const GetLabelsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    labels: Schema_optionalKey(Schema_Array(Label)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetLabelsResult = typeof GetLabelsResult.Type;

export const GetListsMetadataResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lists: Schema_optionalKey(Schema_Array(AllowDenyList)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type GetListsMetadataResult = typeof GetListsMetadataResult.Type;

export const GetModelsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(Schema_String),
    models: Schema_optionalKey(Schema_Array(Model)),
  }),
);

export type GetModelsResult = typeof GetModelsResult.Type;

export const GetOutcomesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    outcomes: Schema_optionalKey(Schema_Array(Outcome)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetOutcomesResult = typeof GetOutcomesResult.Type;

export const GetRulesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleDetails: Schema_optionalKey(Schema_Array(RuleDetail)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetRulesResult = typeof GetRulesResult.Type;

export const ListEventPredictionsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventPredictionSummaries: Schema_optionalKey(
      Schema_Array(EventPredictionSummary),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListEventPredictionsResult = typeof ListEventPredictionsResult.Type;

export const IngestedEventsDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestedEventsTimeWindow: IngestedEventsTimeWindow,
  }).annotate({ identifier: "IngestedEventsDetail" }),
);

export type IngestedEventsDetail = typeof IngestedEventsDetail.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(Schema_String),
    description: Schema_optionalKey(Description),
    eventVariables: Schema_optionalKey(Schema_Array(Schema_String)),
    labels: Schema_optionalKey(Schema_Array(Schema_String)),
    entityTypes: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    ),
    eventIngestion: Schema_optionalKey(EventIngestion),
    ingestedEventStatistics: Schema_optionalKey(IngestedEventStatistics),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
    eventOrchestration: Schema_optionalKey(EventOrchestration),
  }).annotate({ identifier: "EventType", format: "password" }),
);

export type EventType = typeof EventType.Type;

export const ExternalModelOutputs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    externalModel: Schema_optionalKey(ExternalModelSummary),
    outputs: Schema_optionalKey(ExternalModelPredictionMap),
  }).annotate({ identifier: "ExternalModelOutputs" }),
);

export type ExternalModelOutputs = typeof ExternalModelOutputs.Type;

export const GetKMSEncryptionKeyResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKey: Schema_optionalKey(KMSKey),
  }),
);

export type GetKMSEncryptionKeyResult = typeof GetKMSEncryptionKeyResult.Type;

export const BatchCreateVariableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    variableEntries: Schema_Array(VariableEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type BatchCreateVariableRequest = typeof BatchCreateVariableRequest.Type;

export const CreateBatchImportJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Identifier,
      inputPath: S3BucketLocation,
      outputPath: S3BucketLocation,
      eventTypeName: Identifier,
      iamRoleArn: IamRoleArn,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateBatchImportJobRequest =
  typeof CreateBatchImportJobRequest.Type;

export const CreateBatchPredictionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Identifier,
      inputPath: S3BucketLocation,
      outputPath: S3BucketLocation,
      eventTypeName: Identifier,
      detectorName: Identifier,
      detectorVersion: Schema_optionalKey(WholeNumberVersionString),
      iamRoleArn: IamRoleArn,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateBatchPredictionJobRequest =
  typeof CreateBatchPredictionJobRequest.Type;

export const CreateDetectorVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      detectorId: Identifier,
      description: Schema_optionalKey(Description),
      externalModelEndpoints: Schema_optionalKey(Schema_Array(Schema_String)),
      rules: Schema_Array(Rule),
      modelVersions: Schema_optionalKey(Schema_Array(ModelVersion)),
      ruleExecutionMode: Schema_optionalKey(RuleExecutionMode),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateDetectorVersionRequest =
  typeof CreateDetectorVersionRequest.Type;

export const CreateListRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: NoDashIdentifier,
    elements: Schema_optionalKey(
      Schema_Array(Elements).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100000),
      ),
    ),
    variableType: Schema_optionalKey(VariableType),
    description: Schema_optionalKey(Description),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateListRequest = typeof CreateListRequest.Type;

export const CreateModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: ModelIdentifier,
    modelType: ModelTypeEnum,
    description: Schema_optionalKey(Description),
    eventTypeName: Schema_String,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateModelRequest = typeof CreateModelRequest.Type;

export const CreateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Identifier,
    detectorId: Identifier,
    description: Schema_optionalKey(Description),
    expression: RuleExpression,
    language: Language,
    outcomes: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateRuleRequest = typeof CreateRuleRequest.Type;

export const CreateVariableRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    dataType: DataType,
    dataSource: DataSource,
    defaultValue: Schema_String,
    description: Schema_optionalKey(Schema_String),
    variableType: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateVariableRequest = typeof CreateVariableRequest.Type;

export const ListTagsForResourceResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceResult = typeof ListTagsForResourceResult.Type;

export const PutDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Identifier,
    description: Schema_optionalKey(Description),
    eventTypeName: Identifier,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type PutDetectorRequest = typeof PutDetectorRequest.Type;

export const PutEntityTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Identifier,
    description: Schema_optionalKey(Description),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type PutEntityTypeRequest = typeof PutEntityTypeRequest.Type;

export const PutEventTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Identifier,
    description: Schema_optionalKey(Description),
    eventVariables: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    labels: Schema_optionalKey(Schema_Array(Schema_String)),
    entityTypes: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    eventIngestion: Schema_optionalKey(EventIngestion),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    eventOrchestration: Schema_optionalKey(EventOrchestration),
  }),
);

export type PutEventTypeRequest = typeof PutEventTypeRequest.Type;

export const PutLabelRequest = PutEntityTypeRequest;

export type PutLabelRequest = typeof PutLabelRequest.Type;

export const PutOutcomeRequest = PutEntityTypeRequest;

export type PutOutcomeRequest = typeof PutOutcomeRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: FraudDetectorArn,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateRuleVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rule: Rule,
    description: Schema_optionalKey(Description),
    expression: RuleExpression,
    language: Language,
    outcomes: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type UpdateRuleVersionRequest = typeof UpdateRuleVersionRequest.Type;

export const SendEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Identifier,
    eventTypeName: Identifier,
    eventTimestamp: UtcTimestampISO8601,
    eventVariables: EventVariableMap,
    assignedLabel: Schema_optionalKey(Identifier),
    labelTimestamp: Schema_optionalKey(UtcTimestampISO8601),
    entities: Schema_Array(Entity),
  }),
);

export type SendEventRequest = typeof SendEventRequest.Type;

export const ListEventPredictionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      eventId: Schema_optionalKey(FilterCondition),
      eventType: Schema_optionalKey(FilterCondition),
      detectorId: Schema_optionalKey(FilterCondition),
      detectorVersionId: Schema_optionalKey(FilterCondition),
      predictionTimeRange: Schema_optionalKey(PredictionTimeRange),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListEventPredictionsRequest =
  typeof ListEventPredictionsRequest.Type;

export const PutExternalModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelEndpoint: SageMakerEndpointIdentifier,
    modelSource: ModelSource,
    invokeModelEndpointRoleArn: Schema_String,
    inputConfiguration: ModelInputConfiguration,
    outputConfiguration: ModelOutputConfiguration,
    modelEndpointStatus: ModelEndpointStatus,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type PutExternalModelRequest = typeof PutExternalModelRequest.Type;

export const ExternalModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelEndpoint: Schema_optionalKey(Schema_String),
    modelSource: Schema_optionalKey(ModelSource),
    invokeModelEndpointRoleArn: Schema_optionalKey(Schema_String),
    inputConfiguration: Schema_optionalKey(ModelInputConfiguration),
    outputConfiguration: Schema_optionalKey(ModelOutputConfiguration),
    modelEndpointStatus: Schema_optionalKey(ModelEndpointStatus),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
  }).annotate({ identifier: "ExternalModel" }),
);

export type ExternalModel = typeof ExternalModel.Type;

export const TrainingDataSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelVariables: Schema_Array(Schema_String),
    labelSchema: Schema_optionalKey(LabelSchema),
  }).annotate({ identifier: "TrainingDataSchema" }),
);

export type TrainingDataSchema = typeof TrainingDataSchema.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_optionalKey(Schema_String),
    eventTypeName: Schema_optionalKey(Schema_String),
    eventTimestamp: Schema_optionalKey(Schema_String),
    eventVariables: Schema_optionalKey(EventAttributeMap),
    currentLabel: Schema_optionalKey(Schema_String),
    labelTimestamp: Schema_optionalKey(Schema_String),
    entities: Schema_optionalKey(Schema_Array(Entity)),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const ExternalModelEndpointDataBlobMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, ModelEndpointDataBlob)
      .annotate({ format: "password" })
      .check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_9,
          ),
        ).annotate({
          identifier: "ExternalModelEndpointDataBlobMap",
          expected: "an object with property names matching the schema",
        }),
      ),
  );

export type ExternalModelEndpointDataBlobMap =
  typeof ExternalModelEndpointDataBlobMap.Type;

export const TrainingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataValidationMetrics: Schema_optionalKey(DataValidationMetrics),
    trainingMetrics: Schema_optionalKey(TrainingMetrics),
    variableImportanceMetrics: Schema_optionalKey(VariableImportanceMetrics),
  }).annotate({ identifier: "TrainingResult" }),
);

export type TrainingResult = typeof TrainingResult.Type;

export const ModelVersionEvaluation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    outputVariableName: Schema_optionalKey(Schema_String),
    evaluationScore: Schema_optionalKey(Schema_String),
    predictionExplanations: Schema_optionalKey(PredictionExplanations),
  }).annotate({ identifier: "ModelVersionEvaluation" }),
);

export type ModelVersionEvaluation = typeof ModelVersionEvaluation.Type;

export const OFITrainingMetricsValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricDataPoints: Schema_optionalKey(Schema_Array(OFIMetricDataPoint)),
    modelPerformance: Schema_optionalKey(OFIModelPerformance),
  }).annotate({ identifier: "OFITrainingMetricsValue" }),
);

export type OFITrainingMetricsValue = typeof OFITrainingMetricsValue.Type;

export const TFITrainingMetricsValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricDataPoints: Schema_optionalKey(Schema_Array(TFIMetricDataPoint)),
    modelPerformance: Schema_optionalKey(TFIModelPerformance),
  }).annotate({ identifier: "TFITrainingMetricsValue" }),
);

export type TFITrainingMetricsValue = typeof TFITrainingMetricsValue.Type;

export const UpdateModelVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: ModelIdentifier,
    modelType: ModelTypeEnum,
    majorVersionNumber: WholeNumberVersionString,
    externalEventsDetail: Schema_optionalKey(ExternalEventsDetail),
    ingestedEventsDetail: Schema_optionalKey(IngestedEventsDetail),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type UpdateModelVersionRequest = typeof UpdateModelVersionRequest.Type;

export const GetEventTypesResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventTypes: Schema_optionalKey(Schema_Array(EventType)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetEventTypesResult = typeof GetEventTypesResult.Type;

export const GetEventPredictionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelScores: Schema_optionalKey(Schema_Array(ModelScores)),
    ruleResults: Schema_optionalKey(Schema_Array(RuleResult)),
    externalModelOutputs: Schema_optionalKey(
      Schema_Array(ExternalModelOutputs),
    ),
  }),
);

export type GetEventPredictionResult = typeof GetEventPredictionResult.Type;

export const GetExternalModelsResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    externalModels: Schema_optionalKey(Schema_Array(ExternalModel)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type GetExternalModelsResult = typeof GetExternalModelsResult.Type;

export const CreateModelVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: ModelIdentifier,
    modelType: ModelTypeEnum,
    trainingDataSource: TrainingDataSourceEnum,
    trainingDataSchema: TrainingDataSchema,
    externalEventsDetail: Schema_optionalKey(ExternalEventsDetail),
    ingestedEventsDetail: Schema_optionalKey(IngestedEventsDetail),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateModelVersionRequest = typeof CreateModelVersionRequest.Type;

export const GetModelVersionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_optionalKey(ModelIdentifier),
    modelType: Schema_optionalKey(ModelTypeEnum),
    modelVersionNumber: Schema_optionalKey(FloatVersionString),
    trainingDataSource: Schema_optionalKey(TrainingDataSourceEnum),
    trainingDataSchema: Schema_optionalKey(TrainingDataSchema),
    externalEventsDetail: Schema_optionalKey(ExternalEventsDetail),
    ingestedEventsDetail: Schema_optionalKey(IngestedEventsDetail),
    status: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(FraudDetectorArn),
  }),
);

export type GetModelVersionResult = typeof GetModelVersionResult.Type;

export const GetEventResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    event: Schema_optionalKey(Event),
  }),
);

export type GetEventResult = typeof GetEventResult.Type;

export const GetEventPredictionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detectorId: Schema_String,
    detectorVersionId: Schema_optionalKey(WholeNumberVersionString),
    eventId: Schema_String,
    eventTypeName: Schema_String,
    entities: Schema_Array(Entity),
    eventTimestamp: UtcTimestampISO8601,
    eventVariables: EventVariableMap,
    externalModelEndpointDataBlobs: Schema_optionalKey(
      ExternalModelEndpointDataBlobMap,
    ),
  }),
);

export type GetEventPredictionRequest = typeof GetEventPredictionRequest.Type;

export const EvaluatedModelVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_optionalKey(Schema_String),
    modelVersion: Schema_optionalKey(Schema_String),
    modelType: Schema_optionalKey(Schema_String),
    evaluations: Schema_optionalKey(Schema_Array(ModelVersionEvaluation)),
  }).annotate({ identifier: "EvaluatedModelVersion" }),
);

export type EvaluatedModelVersion = typeof EvaluatedModelVersion.Type;

export const TrainingMetricsV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ofi: Schema_optionalKey(OFITrainingMetricsValue),
    tfi: Schema_optionalKey(TFITrainingMetricsValue),
    ati: Schema_optionalKey(ATITrainingMetricsValue),
  }).annotate({ identifier: "TrainingMetricsV2" }),
);

export type TrainingMetricsV2 = typeof TrainingMetricsV2.Type;

export const GetEventPredictionMetadataResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventId: Schema_optionalKey(Identifier),
      eventTypeName: Schema_optionalKey(Identifier),
      entityId: Schema_optionalKey(Schema_String),
      entityType: Schema_optionalKey(Schema_String),
      eventTimestamp: Schema_optionalKey(Time),
      detectorId: Schema_optionalKey(Identifier),
      detectorVersionId: Schema_optionalKey(WholeNumberVersionString),
      detectorVersionStatus: Schema_optionalKey(Schema_String),
      eventVariables: Schema_optionalKey(Schema_Array(EventVariableSummary)),
      rules: Schema_optionalKey(Schema_Array(EvaluatedRule)),
      ruleExecutionMode: Schema_optionalKey(RuleExecutionMode),
      outcomes: Schema_optionalKey(Schema_Array(Schema_String)),
      evaluatedModelVersions: Schema_optionalKey(
        Schema_Array(EvaluatedModelVersion),
      ),
      evaluatedExternalModels: Schema_optionalKey(
        Schema_Array(EvaluatedExternalModel),
      ),
      predictionTimestamp: Schema_optionalKey(Time),
    }),
  );

export type GetEventPredictionMetadataResult =
  typeof GetEventPredictionMetadataResult.Type;

export const TrainingResultV2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataValidationMetrics: Schema_optionalKey(DataValidationMetrics),
    trainingMetricsV2: Schema_optionalKey(TrainingMetricsV2),
    variableImportanceMetrics: Schema_optionalKey(VariableImportanceMetrics),
    aggregatedVariablesImportanceMetrics: Schema_optionalKey(
      AggregatedVariablesImportanceMetrics,
    ),
  }).annotate({ identifier: "TrainingResultV2" }),
);

export type TrainingResultV2 = typeof TrainingResultV2.Type;

export const ModelVersionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    modelId: Schema_optionalKey(ModelIdentifier),
    modelType: Schema_optionalKey(ModelTypeEnum),
    modelVersionNumber: Schema_optionalKey(FloatVersionString),
    status: Schema_optionalKey(Schema_String),
    trainingDataSource: Schema_optionalKey(TrainingDataSourceEnum),
    trainingDataSchema: Schema_optionalKey(TrainingDataSchema),
    externalEventsDetail: Schema_optionalKey(ExternalEventsDetail),
    ingestedEventsDetail: Schema_optionalKey(IngestedEventsDetail),
    trainingResult: Schema_optionalKey(TrainingResult),
    lastUpdatedTime: Schema_optionalKey(Time),
    createdTime: Schema_optionalKey(Time),
    arn: Schema_optionalKey(FraudDetectorArn),
    trainingResultV2: Schema_optionalKey(TrainingResultV2),
  }).annotate({ identifier: "ModelVersionDetail" }),
);

export type ModelVersionDetail = typeof ModelVersionDetail.Type;

export const DescribeModelVersionsResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      modelVersionDetails: Schema_optionalKey(Schema_Array(ModelVersionDetail)),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeModelVersionsResult =
  typeof DescribeModelVersionsResult.Type;
