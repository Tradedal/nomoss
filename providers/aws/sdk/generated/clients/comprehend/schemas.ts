// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:([0-9]{12}|aws):document-classifier-endpoint\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*\\/dataset\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\p{ASCII}+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier|entity-recognizer)\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier-endpoint|entity-recognizer-endpoint)\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Fa-f]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{8}T[0-9]{6}Z$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer-endpoint\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-]{1,64}\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*((\\/dataset\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)|(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*))?$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[ ~!@#$%^*\\-_+=|\\\\:;\\t>?/]$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-0-9a-zA-Z]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!@#$%&*]$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?![^\\n\\r\\t,]*\\\\n|\\\\r|\\\\t)[^\\n\\r\\t,]+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\P{C}*$", "u")),
);

export const CustomerInputString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1).annotate({ identifier: "CustomerInputString" }),
  ),
);

export type CustomerInputString = typeof CustomerInputString.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(Schema_isMinLength(1).annotate({ identifier: "String" })),
);

export type String1 = typeof String1.Type;

export const InvalidRequestReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("INVALID_DOCUMENT").annotate({
    identifier: "InvalidRequestReason",
  }),
);

export type InvalidRequestReason = typeof InvalidRequestReason.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("en"),
    Schema_Literal("es"),
    Schema_Literal("fr"),
    Schema_Literal("de"),
    Schema_Literal("it"),
    Schema_Literal("pt"),
    Schema_Literal("ar"),
    Schema_Literal("hi"),
    Schema_Literal("ja"),
    Schema_Literal("ko"),
    Schema_Literal("zh"),
    Schema_Literal("zh-TW"),
  ]).annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const SyntaxLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("en"),
    Schema_Literal("es"),
    Schema_Literal("fr"),
    Schema_Literal("de"),
    Schema_Literal("it"),
    Schema_Literal("pt"),
  ]).annotate({ identifier: "SyntaxLanguageCode" }),
);

export type SyntaxLanguageCode = typeof SyntaxLanguageCode.Type;

export const DocumentClassifierEndpointArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern.annotate({ identifier: "DocumentClassifierEndpointArn" }),
    ),
);

export type DocumentClassifierEndpointArn =
  typeof DocumentClassifierEndpointArn.Type;

export const SemiStructuredDocumentBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({
      identifier: "SemiStructuredDocumentBlob",
    }),
  ),
);

export type SemiStructuredDocumentBlob = typeof SemiStructuredDocumentBlob.Type;

export const ComprehendFlywheelArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "ComprehendFlywheelArn" }),
  ),
);

export type ComprehendFlywheelArn = typeof ComprehendFlywheelArn.Type;

export const ComprehendArnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "ComprehendArnName" }),
  ),
);

export type ComprehendArnName = typeof ComprehendArnName.Type;

export const DatasetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TRAIN"), Schema_Literal("TEST")]).annotate({
    identifier: "DatasetType",
  }),
);

export type DatasetType = typeof DatasetType.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ClientRequestTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ClientRequestTokenString" }),
  ),
);

export type ClientRequestTokenString = typeof ClientRequestTokenString.Type;

export const ComprehendDatasetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "ComprehendDatasetArn" }),
  ),
);

export type ComprehendDatasetArn = typeof ComprehendDatasetArn.Type;

export const VersionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "VersionName" }),
  ),
);

export type VersionName = typeof VersionName.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_8.annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const DocumentClassifierMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MULTI_CLASS"),
    Schema_Literal("MULTI_LABEL"),
  ]).annotate({ identifier: "DocumentClassifierMode" }),
);

export type DocumentClassifierMode = typeof DocumentClassifierMode.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20000),
    schemaPattern_9.annotate({ identifier: "Policy" }),
  ),
);

export type Policy = typeof Policy.Type;

export const DocumentClassifierArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "DocumentClassifierArn" }),
  ),
);

export type DocumentClassifierArn = typeof DocumentClassifierArn.Type;

export const ComprehendEndpointName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(40),
    schemaPattern_3.annotate({ identifier: "ComprehendEndpointName" }),
  ),
);

export type ComprehendEndpointName = typeof ComprehendEndpointName.Type;

export const ComprehendModelArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "ComprehendModelArn" }),
  ),
);

export type ComprehendModelArn = typeof ComprehendModelArn.Type;

export const ComprehendEndpointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "ComprehendEndpointArn" }),
  ),
);

export type ComprehendEndpointArn = typeof ComprehendEndpointArn.Type;

export const EntityRecognizerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_13.annotate({ identifier: "EntityRecognizerArn" }),
  ),
);

export type EntityRecognizerArn = typeof EntityRecognizerArn.Type;

export const ModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DOCUMENT_CLASSIFIER"),
    Schema_Literal("ENTITY_RECOGNIZER"),
  ]).annotate({ identifier: "ModelType" }),
);

export type ModelType = typeof ModelType.Type;

export const FlywheelS3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_14.annotate({ identifier: "FlywheelS3Uri" }),
  ),
);

export type FlywheelS3Uri = typeof FlywheelS3Uri.Type;

export const PolicyRevisionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "PolicyRevisionId" }),
  ),
);

export type PolicyRevisionId = typeof PolicyRevisionId.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_16.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const FlywheelIterationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(63),
    schemaPattern_17.annotate({ identifier: "FlywheelIterationId" }),
  ),
);

export type FlywheelIterationId = typeof FlywheelIterationId.Type;

export const EntityRecognizerEndpointArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_18.annotate({ identifier: "EntityRecognizerEndpointArn" }),
    ),
);

export type EntityRecognizerEndpointArn =
  typeof EntityRecognizerEndpointArn.Type;

export const SentimentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("POSITIVE"),
    Schema_Literal("NEGATIVE"),
    Schema_Literal("NEUTRAL"),
    Schema_Literal("MIXED"),
  ]).annotate({ identifier: "SentimentType" }),
);

export type SentimentType = typeof SentimentType.Type;

export const SentimentScore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Positive: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Negative: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Neutral: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Mixed: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SentimentScore" }),
);

export type SentimentScore = typeof SentimentScore.Type;

export const FlywheelIterationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FlywheelIterationFilter" }),
);

export type FlywheelIterationFilter = typeof FlywheelIterationFilter.Type;

export const ComprehendArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_19.annotate({ identifier: "ComprehendArn" }),
  ),
);

export type ComprehendArn = typeof ComprehendArn.Type;

export const JobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_16.annotate({ identifier: "JobName" }),
  ),
);

export type JobName = typeof JobName.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOP_REQUESTED"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const EventTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(40),
    schemaPattern_20.annotate({ identifier: "EventTypeString" }),
  ),
);

export type EventTypeString = typeof EventTypeString.Type;

export const PiiEntitiesDetectionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ONLY_REDACTION"),
    Schema_Literal("ONLY_OFFSETS"),
  ]).annotate({ identifier: "PiiEntitiesDetectionMode" }),
);

export type PiiEntitiesDetectionMode = typeof PiiEntitiesDetectionMode.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const InvalidRequestDetailReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DOCUMENT_SIZE_EXCEEDED"),
    Schema_Literal("UNSUPPORTED_DOC_TYPE"),
    Schema_Literal("PAGE_LIMIT_EXCEEDED"),
    Schema_Literal("TEXTRACT_ACCESS_DENIED"),
  ]).annotate({ identifier: "InvalidRequestDetailReason" }),
);

export type InvalidRequestDetailReason = typeof InvalidRequestDetailReason.Type;

export const DocumentReadAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TEXTRACT_DETECT_DOCUMENT_TEXT"),
    Schema_Literal("TEXTRACT_ANALYZE_DOCUMENT"),
  ]).annotate({ identifier: "DocumentReadAction" }),
);

export type DocumentReadAction = typeof DocumentReadAction.Type;

export const DocumentReadMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SERVICE_DEFAULT"),
    Schema_Literal("FORCE_DOCUMENT_READ_ACTION"),
  ]).annotate({ identifier: "DocumentReadMode" }),
);

export type DocumentReadMode = typeof DocumentReadMode.Type;

export const DocumentReadFeatureTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TABLES"), Schema_Literal("FORMS")]).annotate({
    identifier: "DocumentReadFeatureTypes",
  }),
);

export type DocumentReadFeatureTypes = typeof DocumentReadFeatureTypes.Type;

export const ExtractedCharactersListItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Page: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Count: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "ExtractedCharactersListItem" }),
);

export type ExtractedCharactersListItem =
  typeof ExtractedCharactersListItem.Type;

export const DocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NATIVE_PDF"),
    Schema_Literal("SCANNED_PDF"),
    Schema_Literal("MS_WORD"),
    Schema_Literal("IMAGE"),
    Schema_Literal("PLAIN_TEXT"),
    Schema_Literal("TEXTRACT_DETECT_DOCUMENT_TEXT_JSON"),
    Schema_Literal("TEXTRACT_ANALYZE_DOCUMENT_JSON"),
  ]).annotate({ identifier: "DocumentType" }),
);

export type DocumentType = typeof DocumentType.Type;

export const PageBasedErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TEXTRACT_BAD_PAGE"),
    Schema_Literal("TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED"),
    Schema_Literal("PAGE_CHARACTERS_EXCEEDED"),
    Schema_Literal("PAGE_SIZE_EXCEEDED"),
    Schema_Literal("INTERNAL_SERVER_ERROR"),
  ]).annotate({ identifier: "PageBasedErrorCode" }),
);

export type PageBasedErrorCode = typeof PageBasedErrorCode.Type;

export const PageBasedWarningCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INFERENCING_PLAINTEXT_WITH_NATIVE_TRAINED_MODEL"),
    Schema_Literal("INFERENCING_NATIVE_DOCUMENT_WITH_PLAINTEXT_TRAINED_MODEL"),
  ]).annotate({ identifier: "PageBasedWarningCode" }),
);

export type PageBasedWarningCode = typeof PageBasedWarningCode.Type;

export const PiiEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BANK_ACCOUNT_NUMBER"),
    Schema_Literal("BANK_ROUTING"),
    Schema_Literal("CREDIT_DEBIT_NUMBER"),
    Schema_Literal("CREDIT_DEBIT_CVV"),
    Schema_Literal("CREDIT_DEBIT_EXPIRY"),
    Schema_Literal("PIN"),
    Schema_Literal("EMAIL"),
    Schema_Literal("ADDRESS"),
    Schema_Literal("NAME"),
    Schema_Literal("PHONE"),
    Schema_Literal("SSN"),
    Schema_Literal("DATE_TIME"),
    Schema_Literal("PASSPORT_NUMBER"),
    Schema_Literal("DRIVER_ID"),
    Schema_Literal("URL"),
    Schema_Literal("AGE"),
    Schema_Literal("USERNAME"),
    Schema_Literal("PASSWORD"),
    Schema_Literal("AWS_ACCESS_KEY"),
    Schema_Literal("AWS_SECRET_KEY"),
    Schema_Literal("IP_ADDRESS"),
    Schema_Literal("MAC_ADDRESS"),
    Schema_Literal("ALL"),
    Schema_Literal("LICENSE_PLATE"),
    Schema_Literal("VEHICLE_IDENTIFICATION_NUMBER"),
    Schema_Literal("UK_NATIONAL_INSURANCE_NUMBER"),
    Schema_Literal("CA_SOCIAL_INSURANCE_NUMBER"),
    Schema_Literal("US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER"),
    Schema_Literal("UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER"),
    Schema_Literal("IN_PERMANENT_ACCOUNT_NUMBER"),
    Schema_Literal("IN_NREGA"),
    Schema_Literal("INTERNATIONAL_BANK_ACCOUNT_NUMBER"),
    Schema_Literal("SWIFT_CODE"),
    Schema_Literal("UK_NATIONAL_HEALTH_SERVICE_NUMBER"),
    Schema_Literal("CA_HEALTH_NUMBER"),
    Schema_Literal("IN_AADHAAR"),
    Schema_Literal("IN_VOTER_NUMBER"),
  ]).annotate({ identifier: "PiiEntityType" }),
);

export type PiiEntityType = typeof PiiEntityType.Type;

export const DatasetDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMPREHEND_CSV"),
    Schema_Literal("AUGMENTED_MANIFEST"),
  ]).annotate({ identifier: "DatasetDataFormat" }),
);

export type DatasetDataFormat = typeof DatasetDataFormat.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const DocumentClassifierDataFormat = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("COMPREHEND_CSV"),
      Schema_Literal("AUGMENTED_MANIFEST"),
    ]).annotate({ identifier: "DocumentClassifierDataFormat" }),
);

export type DocumentClassifierDataFormat =
  typeof DocumentClassifierDataFormat.Type;

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_14.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof S3Uri.Type;

export const LabelDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1),
    schemaPattern_21.annotate({ identifier: "LabelDelimiter" }),
  ),
);

export type LabelDelimiter = typeof LabelDelimiter.Type;

export const DocumentClassifierDocumentTypeFormat =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PLAIN_TEXT_DOCUMENT"),
      Schema_Literal("SEMI_STRUCTURED_DOCUMENT"),
    ]).annotate({ identifier: "DocumentClassifierDocumentTypeFormat" }),
  );

export type DocumentClassifierDocumentTypeFormat =
  typeof DocumentClassifierDocumentTypeFormat.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_22.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof SecurityGroupId.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_22.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const EntityRecognizerDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMPREHEND_CSV"),
    Schema_Literal("AUGMENTED_MANIFEST"),
  ]).annotate({ identifier: "EntityRecognizerDataFormat" }),
);

export type EntityRecognizerDataFormat = typeof EntityRecognizerDataFormat.Type;

export const DatasetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "DatasetStatus" }),
);

export type DatasetStatus = typeof DatasetStatus.Type;

export const ModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("TRAINING"),
    Schema_Literal("DELETING"),
    Schema_Literal("STOP_REQUESTED"),
    Schema_Literal("STOPPED"),
    Schema_Literal("IN_ERROR"),
    Schema_Literal("TRAINED"),
    Schema_Literal("TRAINED_WITH_WARNING"),
  ]).annotate({ identifier: "ModelStatus" }),
);

export type ModelStatus = typeof ModelStatus.Type;

export const EndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
    Schema_Literal("IN_SERVICE"),
    Schema_Literal("UPDATING"),
  ]).annotate({ identifier: "EndpointStatus" }),
);

export type EndpointStatus = typeof EndpointStatus.Type;

export const FlywheelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "FlywheelStatus" }),
);

export type FlywheelStatus = typeof FlywheelStatus.Type;

export const FlywheelIterationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRAINING"),
    Schema_Literal("EVALUATING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOP_REQUESTED"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "FlywheelIterationStatus" }),
);

export type FlywheelIterationStatus = typeof FlywheelIterationStatus.Type;

export const FlywheelModelEvaluationMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AverageF1Score: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AveragePrecision: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AverageRecall: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AverageAccuracy: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "FlywheelModelEvaluationMetrics" }),
);

export type FlywheelModelEvaluationMetrics =
  typeof FlywheelModelEvaluationMetrics.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PERSON"),
    Schema_Literal("LOCATION"),
    Schema_Literal("ORGANIZATION"),
    Schema_Literal("COMMERCIAL_ITEM"),
    Schema_Literal("EVENT"),
    Schema_Literal("DATE"),
    Schema_Literal("QUANTITY"),
    Schema_Literal("TITLE"),
    Schema_Literal("OTHER"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const BlockType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("LINE"), Schema_Literal("WORD")]).annotate({
    identifier: "BlockType",
  }),
);

export type BlockType = typeof BlockType.Type;

export const InputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ONE_DOC_PER_FILE"),
    Schema_Literal("ONE_DOC_PER_LINE"),
  ]).annotate({ identifier: "InputFormat" }),
);

export type InputFormat = typeof InputFormat.Type;

export const PiiEntitiesDetectionMaskMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("MASK"),
      Schema_Literal("REPLACE_WITH_PII_ENTITY_TYPE"),
    ]).annotate({ identifier: "PiiEntitiesDetectionMaskMode" }),
);

export type PiiEntitiesDetectionMaskMode =
  typeof PiiEntitiesDetectionMaskMode.Type;

export const MaskCharacter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1),
    schemaPattern_23.annotate({ identifier: "MaskCharacter" }),
  ),
);

export type MaskCharacter = typeof MaskCharacter.Type;

export const AttributeNamesListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "AttributeNamesListItem" }),
  ),
);

export type AttributeNamesListItem = typeof AttributeNamesListItem.Type;

export const AugmentedManifestsDocumentTypeFormat =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PLAIN_TEXT_DOCUMENT"),
      Schema_Literal("SEMI_STRUCTURED_DOCUMENT"),
    ]).annotate({ identifier: "AugmentedManifestsDocumentTypeFormat" }),
  );

export type AugmentedManifestsDocumentTypeFormat =
  typeof AugmentedManifestsDocumentTypeFormat.Type;

export const Split = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TRAIN"), Schema_Literal("TEST")]).annotate({
    identifier: "Split",
  }),
);

export type Split = typeof Split.Type;

export const EntityTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern_24.annotate({ identifier: "EntityTypeName" }),
  ),
);

export type EntityTypeName = typeof EntityTypeName.Type;

export const LabelListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(5000),
    schemaPattern_25.annotate({ identifier: "LabelListItem" }),
  ),
);

export type LabelListItem = typeof LabelListItem.Type;

export const ClassifierEvaluationMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Accuracy: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Precision: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Recall: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      F1Score: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MicroPrecision: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MicroRecall: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MicroF1Score: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      HammingLoss: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ClassifierEvaluationMetrics" }),
);

export type ClassifierEvaluationMetrics =
  typeof ClassifierEvaluationMetrics.Type;

export const EntityRecognizerEvaluationMetrics =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Precision: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Recall: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      F1Score: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "EntityRecognizerEvaluationMetrics" }),
  );

export type EntityRecognizerEvaluationMetrics =
  typeof EntityRecognizerEvaluationMetrics.Type;

export const BoundingBox = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Height: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Left: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Top: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Width: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BoundingBox" }),
);

export type BoundingBox = typeof BoundingBox.Type;

export const Point = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    X: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Y: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Point" }),
);

export type Point = typeof Point.Type;

export const RelationshipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CHILD").annotate({ identifier: "RelationshipType" }),
);

export type RelationshipType = typeof RelationshipType.Type;

export const PartOfSpeechTagType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ADJ"),
    Schema_Literal("ADP"),
    Schema_Literal("ADV"),
    Schema_Literal("AUX"),
    Schema_Literal("CONJ"),
    Schema_Literal("CCONJ"),
    Schema_Literal("DET"),
    Schema_Literal("INTJ"),
    Schema_Literal("NOUN"),
    Schema_Literal("NUM"),
    Schema_Literal("O"),
    Schema_Literal("PART"),
    Schema_Literal("PRON"),
    Schema_Literal("PROPN"),
    Schema_Literal("PUNCT"),
    Schema_Literal("SCONJ"),
    Schema_Literal("SYM"),
    Schema_Literal("VERB"),
  ]).annotate({ identifier: "PartOfSpeechTagType" }),
);

export type PartOfSpeechTagType = typeof PartOfSpeechTagType.Type;

export const TargetedSentimentEntityType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PERSON"),
      Schema_Literal("LOCATION"),
      Schema_Literal("ORGANIZATION"),
      Schema_Literal("FACILITY"),
      Schema_Literal("BRAND"),
      Schema_Literal("COMMERCIAL_ITEM"),
      Schema_Literal("MOVIE"),
      Schema_Literal("MUSIC"),
      Schema_Literal("BOOK"),
      Schema_Literal("SOFTWARE"),
      Schema_Literal("GAME"),
      Schema_Literal("PERSONAL_TITLE"),
      Schema_Literal("EVENT"),
      Schema_Literal("DATE"),
      Schema_Literal("QUANTITY"),
      Schema_Literal("ATTRIBUTE"),
      Schema_Literal("OTHER"),
    ]).annotate({ identifier: "TargetedSentimentEntityType" }),
);

export type TargetedSentimentEntityType =
  typeof TargetedSentimentEntityType.Type;

export const ToxicContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GRAPHIC"),
    Schema_Literal("HARASSMENT_OR_ABUSE"),
    Schema_Literal("HATE_SPEECH"),
    Schema_Literal("INSULT"),
    Schema_Literal("PROFANITY"),
    Schema_Literal("SEXUAL"),
    Schema_Literal("VIOLENCE_OR_THREAT"),
  ]).annotate({ identifier: "ToxicContentType" }),
);

export type ToxicContentType = typeof ToxicContentType.Type;

export const EntityTypesEvaluationMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Precision: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Recall: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      F1Score: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "EntityTypesEvaluationMetrics" }),
);

export type EntityTypesEvaluationMetrics =
  typeof EntityTypesEvaluationMetrics.Type;

export const BatchDetectDominantLanguageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TextList: Schema_Array(CustomerInputString)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(1)),
    }),
  );

export type BatchDetectDominantLanguageRequest =
  typeof BatchDetectDominantLanguageRequest.Type;

export const DetectDominantLanguageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Text: CustomerInputString,
    }),
);

export type DetectDominantLanguageRequest =
  typeof DetectDominantLanguageRequest.Type;

export const TextSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: CustomerInputString,
  }).annotate({ identifier: "TextSegment" }),
);

export type TextSegment = typeof TextSegment.Type;

export const BatchSizeLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(String1),
    }),
);

export type BatchSizeLimitExceededException =
  typeof BatchSizeLimitExceededException.Type;

export const TextSizeLimitExceededException = BatchSizeLimitExceededException;

export type TextSizeLimitExceededException =
  typeof TextSizeLimitExceededException.Type;

export const InternalServerException = BatchSizeLimitExceededException;

export type InternalServerException = typeof InternalServerException.Type;

export const UnsupportedLanguageException = BatchSizeLimitExceededException;

export type UnsupportedLanguageException =
  typeof UnsupportedLanguageException.Type;

export const ResourceUnavailableException = BatchSizeLimitExceededException;

export type ResourceUnavailableException =
  typeof ResourceUnavailableException.Type;

export const ResourceInUseException = BatchSizeLimitExceededException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ResourceLimitExceededException = BatchSizeLimitExceededException;

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const TooManyTagsException = BatchSizeLimitExceededException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ResourceNotFoundException = BatchSizeLimitExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TooManyRequestsException = BatchSizeLimitExceededException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const KmsKeyValidationException = BatchSizeLimitExceededException;

export type KmsKeyValidationException = typeof KmsKeyValidationException.Type;

export const JobNotFoundException = BatchSizeLimitExceededException;

export type JobNotFoundException = typeof JobNotFoundException.Type;

export const InvalidFilterException = BatchSizeLimitExceededException;

export type InvalidFilterException = typeof InvalidFilterException.Type;

export const ListDocumentClassifierSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(String1),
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

export type ListDocumentClassifierSummariesRequest =
  typeof ListDocumentClassifierSummariesRequest.Type;

export const ListEntityRecognizerSummariesRequest =
  ListDocumentClassifierSummariesRequest;

export type ListEntityRecognizerSummariesRequest =
  typeof ListEntityRecognizerSummariesRequest.Type;

export const ConcurrentModificationException = BatchSizeLimitExceededException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const TooManyTagKeysException = BatchSizeLimitExceededException;

export type TooManyTagKeysException = typeof TooManyTagKeysException.Type;

export const BatchItemError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Index: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ErrorCode: Schema_optionalKey(String1),
    ErrorMessage: Schema_optionalKey(String1),
  }).annotate({ identifier: "BatchItemError" }),
);

export type BatchItemError = typeof BatchItemError.Type;

export const DocumentClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(String1),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "DocumentClass" }),
);

export type DocumentClass = typeof DocumentClass.Type;

export const DocumentLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(String1),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "DocumentLabel" }),
);

export type DocumentLabel = typeof DocumentLabel.Type;

export const DominantLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageCode: Schema_optionalKey(String1),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DominantLanguage" }),
);

export type DominantLanguage = typeof DominantLanguage.Type;

export const KeyPhrase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Text: Schema_optionalKey(String1),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "KeyPhrase" }),
);

export type KeyPhrase = typeof KeyPhrase.Type;

export const ChildBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChildBlockId: Schema_optionalKey(String1),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ChildBlock" }),
);

export type ChildBlock = typeof ChildBlock.Type;

export const BatchDetectEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TextList: Schema_Array(CustomerInputString)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(1)),
    LanguageCode: LanguageCode,
  }),
);

export type BatchDetectEntitiesRequest = typeof BatchDetectEntitiesRequest.Type;

export const BatchDetectKeyPhrasesRequest = BatchDetectEntitiesRequest;

export type BatchDetectKeyPhrasesRequest =
  typeof BatchDetectKeyPhrasesRequest.Type;

export const BatchDetectSentimentRequest = BatchDetectEntitiesRequest;

export type BatchDetectSentimentRequest =
  typeof BatchDetectSentimentRequest.Type;

export const BatchDetectTargetedSentimentRequest = BatchDetectEntitiesRequest;

export type BatchDetectTargetedSentimentRequest =
  typeof BatchDetectTargetedSentimentRequest.Type;

export const ContainsPiiEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: String1,
    LanguageCode: LanguageCode,
  }),
);

export type ContainsPiiEntitiesRequest = typeof ContainsPiiEntitiesRequest.Type;

export const DetectKeyPhrasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: CustomerInputString,
    LanguageCode: LanguageCode,
  }),
);

export type DetectKeyPhrasesRequest = typeof DetectKeyPhrasesRequest.Type;

export const DetectPiiEntitiesRequest = ContainsPiiEntitiesRequest;

export type DetectPiiEntitiesRequest = typeof DetectPiiEntitiesRequest.Type;

export const DetectSentimentRequest = DetectKeyPhrasesRequest;

export type DetectSentimentRequest = typeof DetectSentimentRequest.Type;

export const DetectTargetedSentimentRequest = DetectKeyPhrasesRequest;

export type DetectTargetedSentimentRequest =
  typeof DetectTargetedSentimentRequest.Type;

export const BatchDetectSyntaxRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TextList: Schema_Array(CustomerInputString)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(1)),
    LanguageCode: SyntaxLanguageCode,
  }),
);

export type BatchDetectSyntaxRequest = typeof BatchDetectSyntaxRequest.Type;

export const DetectSyntaxRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: CustomerInputString,
    LanguageCode: SyntaxLanguageCode,
  }),
);

export type DetectSyntaxRequest = typeof DetectSyntaxRequest.Type;

export const DeleteFlywheelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelArn: ComprehendFlywheelArn,
  }),
);

export type DeleteFlywheelRequest = typeof DeleteFlywheelRequest.Type;

export const DescribeFlywheelRequest = DeleteFlywheelRequest;

export type DescribeFlywheelRequest = typeof DescribeFlywheelRequest.Type;

export const StartFlywheelIterationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FlywheelArn: ComprehendFlywheelArn,
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
    }),
);

export type StartFlywheelIterationRequest =
  typeof StartFlywheelIterationRequest.Type;

export const CreateDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: Schema_optionalKey(ComprehendDatasetArn),
  }),
);

export type CreateDatasetResponse = typeof CreateDatasetResponse.Type;

export const DescribeDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: ComprehendDatasetArn,
  }),
);

export type DescribeDatasetRequest = typeof DescribeDatasetRequest.Type;

export const CreateDocumentClassifierResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentClassifierArn: Schema_optionalKey(DocumentClassifierArn),
    }),
  );

export type CreateDocumentClassifierResponse =
  typeof CreateDocumentClassifierResponse.Type;

export const DeleteDocumentClassifierRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DocumentClassifierArn: DocumentClassifierArn,
    }),
);

export type DeleteDocumentClassifierRequest =
  typeof DeleteDocumentClassifierRequest.Type;

export const DescribeDocumentClassifierRequest =
  DeleteDocumentClassifierRequest;

export type DescribeDocumentClassifierRequest =
  typeof DescribeDocumentClassifierRequest.Type;

export const StopTrainingDocumentClassifierRequest =
  DeleteDocumentClassifierRequest;

export type StopTrainingDocumentClassifierRequest =
  typeof StopTrainingDocumentClassifierRequest.Type;

export const CreateFlywheelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    ActiveModelArn: Schema_optionalKey(ComprehendModelArn),
  }),
);

export type CreateFlywheelResponse = typeof CreateFlywheelResponse.Type;

export const DescribeResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: ComprehendModelArn,
    }),
);

export type DescribeResourcePolicyRequest =
  typeof DescribeResourcePolicyRequest.Type;

export const ImportModelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelArn: Schema_optionalKey(ComprehendModelArn),
  }),
);

export type ImportModelResponse = typeof ImportModelResponse.Type;

export const UpdateEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DesiredModelArn: Schema_optionalKey(ComprehendModelArn),
  }),
);

export type UpdateEndpointResponse = typeof UpdateEndpointResponse.Type;

export const CreateEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: Schema_optionalKey(ComprehendEndpointArn),
    ModelArn: Schema_optionalKey(ComprehendModelArn),
  }),
);

export type CreateEndpointResponse = typeof CreateEndpointResponse.Type;

export const DeleteEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: ComprehendEndpointArn,
  }),
);

export type DeleteEndpointRequest = typeof DeleteEndpointRequest.Type;

export const DescribeEndpointRequest = DeleteEndpointRequest;

export type DescribeEndpointRequest = typeof DescribeEndpointRequest.Type;

export const UpdateEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: ComprehendEndpointArn,
    DesiredModelArn: Schema_optionalKey(ComprehendModelArn),
    DesiredInferenceUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DesiredDataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
  }),
);

export type UpdateEndpointRequest = typeof UpdateEndpointRequest.Type;

export const CreateEntityRecognizerResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntityRecognizerArn: Schema_optionalKey(EntityRecognizerArn),
    }),
);

export type CreateEntityRecognizerResponse =
  typeof CreateEntityRecognizerResponse.Type;

export const DeleteEntityRecognizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntityRecognizerArn: EntityRecognizerArn,
    }),
);

export type DeleteEntityRecognizerRequest =
  typeof DeleteEntityRecognizerRequest.Type;

export const DescribeEntityRecognizerRequest = DeleteEntityRecognizerRequest;

export type DescribeEntityRecognizerRequest =
  typeof DescribeEntityRecognizerRequest.Type;

export const StopTrainingEntityRecognizerRequest =
  DeleteEntityRecognizerRequest;

export type StopTrainingEntityRecognizerRequest =
  typeof StopTrainingEntityRecognizerRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: ComprehendModelArn,
      PolicyRevisionId: Schema_optionalKey(PolicyRevisionId),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DescribeResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourcePolicy: Schema_optionalKey(Policy),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      PolicyRevisionId: Schema_optionalKey(PolicyRevisionId),
    }),
);

export type DescribeResourcePolicyResponse =
  typeof DescribeResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ComprehendModelArn,
    ResourcePolicy: Policy,
    PolicyRevisionId: Schema_optionalKey(PolicyRevisionId),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyRevisionId: Schema_optionalKey(PolicyRevisionId),
  }),
);

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const DescribeDocumentClassificationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: JobId,
    }),
  );

export type DescribeDocumentClassificationJobRequest =
  typeof DescribeDocumentClassificationJobRequest.Type;

export const DescribeDominantLanguageDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type DescribeDominantLanguageDetectionJobRequest =
  typeof DescribeDominantLanguageDetectionJobRequest.Type;

export const DescribeEntitiesDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type DescribeEntitiesDetectionJobRequest =
  typeof DescribeEntitiesDetectionJobRequest.Type;

export const DescribeEventsDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type DescribeEventsDetectionJobRequest =
  typeof DescribeEventsDetectionJobRequest.Type;

export const DescribeKeyPhrasesDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type DescribeKeyPhrasesDetectionJobRequest =
  typeof DescribeKeyPhrasesDetectionJobRequest.Type;

export const DescribePiiEntitiesDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type DescribePiiEntitiesDetectionJobRequest =
  typeof DescribePiiEntitiesDetectionJobRequest.Type;

export const DescribeSentimentDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type DescribeSentimentDetectionJobRequest =
  typeof DescribeSentimentDetectionJobRequest.Type;

export const DescribeTargetedSentimentDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type DescribeTargetedSentimentDetectionJobRequest =
  typeof DescribeTargetedSentimentDetectionJobRequest.Type;

export const DescribeTopicsDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type DescribeTopicsDetectionJobRequest =
  typeof DescribeTopicsDetectionJobRequest.Type;

export const StopDominantLanguageDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type StopDominantLanguageDetectionJobRequest =
  typeof StopDominantLanguageDetectionJobRequest.Type;

export const StopEntitiesDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type StopEntitiesDetectionJobRequest =
  typeof StopEntitiesDetectionJobRequest.Type;

export const StopEventsDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type StopEventsDetectionJobRequest =
  typeof StopEventsDetectionJobRequest.Type;

export const StopKeyPhrasesDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type StopKeyPhrasesDetectionJobRequest =
  typeof StopKeyPhrasesDetectionJobRequest.Type;

export const StopPiiEntitiesDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type StopPiiEntitiesDetectionJobRequest =
  typeof StopPiiEntitiesDetectionJobRequest.Type;

export const StopSentimentDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type StopSentimentDetectionJobRequest =
  typeof StopSentimentDetectionJobRequest.Type;

export const StopTargetedSentimentDetectionJobRequest =
  DescribeDocumentClassificationJobRequest;

export type StopTargetedSentimentDetectionJobRequest =
  typeof StopTargetedSentimentDetectionJobRequest.Type;

export const DescribeFlywheelIterationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FlywheelArn: ComprehendFlywheelArn,
      FlywheelIterationId: FlywheelIterationId,
    }),
  );

export type DescribeFlywheelIterationRequest =
  typeof DescribeFlywheelIterationRequest.Type;

export const StartFlywheelIterationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
      FlywheelIterationId: Schema_optionalKey(FlywheelIterationId),
    }),
);

export type StartFlywheelIterationResponse =
  typeof StartFlywheelIterationResponse.Type;

export const DetectSentimentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sentiment: Schema_optionalKey(SentimentType),
    SentimentScore: Schema_optionalKey(SentimentScore),
  }).annotate({ format: "password" }),
);

export type DetectSentimentResponse = typeof DetectSentimentResponse.Type;

export const BatchDetectSentimentItemResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Index: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Sentiment: Schema_optionalKey(SentimentType),
      SentimentScore: Schema_optionalKey(SentimentScore),
    }).annotate({ identifier: "BatchDetectSentimentItemResult" }),
);

export type BatchDetectSentimentItemResult =
  typeof BatchDetectSentimentItemResult.Type;

export const MentionSentiment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sentiment: Schema_optionalKey(SentimentType),
    SentimentScore: Schema_optionalKey(SentimentScore),
  }).annotate({ identifier: "MentionSentiment" }),
);

export type MentionSentiment = typeof MentionSentiment.Type;

export const ListFlywheelIterationHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FlywheelArn: ComprehendFlywheelArn,
      Filter: Schema_optionalKey(FlywheelIterationFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListFlywheelIterationHistoryRequest =
  typeof ListFlywheelIterationHistoryRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ComprehendArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartDocumentClassificationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobStatus: Schema_optionalKey(JobStatus),
      DocumentClassifierArn: Schema_optionalKey(DocumentClassifierArn),
    }),
  );

export type StartDocumentClassificationJobResponse =
  typeof StartDocumentClassificationJobResponse.Type;

export const StartDominantLanguageDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobStatus: Schema_optionalKey(JobStatus),
    }),
  );

export type StartDominantLanguageDetectionJobResponse =
  typeof StartDominantLanguageDetectionJobResponse.Type;

export const StartEntitiesDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobStatus: Schema_optionalKey(JobStatus),
      EntityRecognizerArn: Schema_optionalKey(EntityRecognizerArn),
    }),
  );

export type StartEntitiesDetectionJobResponse =
  typeof StartEntitiesDetectionJobResponse.Type;

export const StartEventsDetectionJobResponse =
  StartDominantLanguageDetectionJobResponse;

export type StartEventsDetectionJobResponse =
  typeof StartEventsDetectionJobResponse.Type;

export const StartKeyPhrasesDetectionJobResponse =
  StartDominantLanguageDetectionJobResponse;

export type StartKeyPhrasesDetectionJobResponse =
  typeof StartKeyPhrasesDetectionJobResponse.Type;

export const StartPiiEntitiesDetectionJobResponse =
  StartDominantLanguageDetectionJobResponse;

export type StartPiiEntitiesDetectionJobResponse =
  typeof StartPiiEntitiesDetectionJobResponse.Type;

export const StartSentimentDetectionJobResponse =
  StartDominantLanguageDetectionJobResponse;

export type StartSentimentDetectionJobResponse =
  typeof StartSentimentDetectionJobResponse.Type;

export const StartTargetedSentimentDetectionJobResponse =
  StartDominantLanguageDetectionJobResponse;

export type StartTargetedSentimentDetectionJobResponse =
  typeof StartTargetedSentimentDetectionJobResponse.Type;

export const StartTopicsDetectionJobResponse =
  StartDominantLanguageDetectionJobResponse;

export type StartTopicsDetectionJobResponse =
  typeof StartTopicsDetectionJobResponse.Type;

export const StopDominantLanguageDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobStatus: Schema_optionalKey(JobStatus),
    }),
  );

export type StopDominantLanguageDetectionJobResponse =
  typeof StopDominantLanguageDetectionJobResponse.Type;

export const StopEntitiesDetectionJobResponse =
  StopDominantLanguageDetectionJobResponse;

export type StopEntitiesDetectionJobResponse =
  typeof StopEntitiesDetectionJobResponse.Type;

export const StopEventsDetectionJobResponse =
  StopDominantLanguageDetectionJobResponse;

export type StopEventsDetectionJobResponse =
  typeof StopEventsDetectionJobResponse.Type;

export const StopKeyPhrasesDetectionJobResponse =
  StopDominantLanguageDetectionJobResponse;

export type StopKeyPhrasesDetectionJobResponse =
  typeof StopKeyPhrasesDetectionJobResponse.Type;

export const StopPiiEntitiesDetectionJobResponse =
  StopDominantLanguageDetectionJobResponse;

export type StopPiiEntitiesDetectionJobResponse =
  typeof StopPiiEntitiesDetectionJobResponse.Type;

export const StopSentimentDetectionJobResponse =
  StopDominantLanguageDetectionJobResponse;

export type StopSentimentDetectionJobResponse =
  typeof StopSentimentDetectionJobResponse.Type;

export const StopTargetedSentimentDetectionJobResponse =
  StopDominantLanguageDetectionJobResponse;

export type StopTargetedSentimentDetectionJobResponse =
  typeof StopTargetedSentimentDetectionJobResponse.Type;

export const DocumentClassificationJobFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      SubmitTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DocumentClassificationJobFilter" }),
);

export type DocumentClassificationJobFilter =
  typeof DocumentClassificationJobFilter.Type;

export const DominantLanguageDetectionJobFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      SubmitTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DominantLanguageDetectionJobFilter" }),
  );

export type DominantLanguageDetectionJobFilter =
  typeof DominantLanguageDetectionJobFilter.Type;

export const EntitiesDetectionJobFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_optionalKey(JobName),
    JobStatus: Schema_optionalKey(JobStatus),
    SubmitTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EntitiesDetectionJobFilter" }),
);

export type EntitiesDetectionJobFilter = typeof EntitiesDetectionJobFilter.Type;

export const EventsDetectionJobFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_optionalKey(JobName),
    JobStatus: Schema_optionalKey(JobStatus),
    SubmitTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EventsDetectionJobFilter" }),
);

export type EventsDetectionJobFilter = typeof EventsDetectionJobFilter.Type;

export const KeyPhrasesDetectionJobFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      SubmitTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "KeyPhrasesDetectionJobFilter" }),
);

export type KeyPhrasesDetectionJobFilter =
  typeof KeyPhrasesDetectionJobFilter.Type;

export const PiiEntitiesDetectionJobFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      SubmitTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "PiiEntitiesDetectionJobFilter" }),
);

export type PiiEntitiesDetectionJobFilter =
  typeof PiiEntitiesDetectionJobFilter.Type;

export const SentimentDetectionJobFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      SubmitTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "SentimentDetectionJobFilter" }),
);

export type SentimentDetectionJobFilter =
  typeof SentimentDetectionJobFilter.Type;

export const TargetedSentimentDetectionJobFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      SubmitTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "TargetedSentimentDetectionJobFilter" }),
  );

export type TargetedSentimentDetectionJobFilter =
  typeof TargetedSentimentDetectionJobFilter.Type;

export const TopicsDetectionJobFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_optionalKey(JobName),
    JobStatus: Schema_optionalKey(JobStatus),
    SubmitTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TopicsDetectionJobFilter" }),
);

export type TopicsDetectionJobFilter = typeof TopicsDetectionJobFilter.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ComprehendArn,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const InvalidRequestDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Reason: Schema_optionalKey(InvalidRequestDetailReason),
  }).annotate({ identifier: "InvalidRequestDetail" }),
);

export type InvalidRequestDetail = typeof InvalidRequestDetail.Type;

export const DocumentReaderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentReadAction: DocumentReadAction,
    DocumentReadMode: Schema_optionalKey(DocumentReadMode),
    FeatureTypes: Schema_optionalKey(
      Schema_Array(DocumentReadFeatureTypes).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
    ),
  }).annotate({ identifier: "DocumentReaderConfig" }),
);

export type DocumentReaderConfig = typeof DocumentReaderConfig.Type;

export const DocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Pages: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ExtractedCharacters: Schema_optionalKey(
      Schema_Array(ExtractedCharactersListItem),
    ),
  }).annotate({ identifier: "DocumentMetadata" }),
);

export type DocumentMetadata = typeof DocumentMetadata.Type;

export const DocumentTypeListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Type: Schema_optionalKey(DocumentType),
  }).annotate({ identifier: "DocumentTypeListItem" }),
);

export type DocumentTypeListItem = typeof DocumentTypeListItem.Type;

export const ErrorsListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ErrorCode: Schema_optionalKey(PageBasedErrorCode),
    ErrorMessage: Schema_optionalKey(String1),
  }).annotate({ identifier: "ErrorsListItem" }),
);

export type ErrorsListItem = typeof ErrorsListItem.Type;

export const WarningsListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    WarnCode: Schema_optionalKey(PageBasedWarningCode),
    WarnMessage: Schema_optionalKey(String1),
  }).annotate({ identifier: "WarningsListItem" }),
);

export type WarningsListItem = typeof WarningsListItem.Type;

export const EntityLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(PiiEntityType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EntityLabel" }),
);

export type EntityLabel = typeof EntityLabel.Type;

export const PiiEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Type: Schema_optionalKey(PiiEntityType),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "PiiEntity" }),
);

export type PiiEntity = typeof PiiEntity.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DocumentClassifierOutputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3Uri: Schema_optionalKey(S3Uri),
      KmsKeyId: Schema_optionalKey(KmsKeyId),
      FlywheelStatsS3Prefix: Schema_optionalKey(S3Uri),
    }).annotate({ identifier: "DocumentClassifierOutputDataConfig" }),
  );

export type DocumentClassifierOutputDataConfig =
  typeof DocumentClassifierOutputDataConfig.Type;

export const OutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
    KmsKeyId: Schema_optionalKey(KmsKeyId),
  }).annotate({ identifier: "OutputDataConfig" }),
);

export type OutputDataConfig = typeof OutputDataConfig.Type;

export const DocumentClassifierDocuments = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3Uri: S3Uri,
      TestS3Uri: Schema_optionalKey(S3Uri),
    }).annotate({ identifier: "DocumentClassifierDocuments" }),
);

export type DocumentClassifierDocuments =
  typeof DocumentClassifierDocuments.Type;

export const EntityRecognizerAnnotations = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3Uri: S3Uri,
      TestS3Uri: Schema_optionalKey(S3Uri),
    }).annotate({ identifier: "EntityRecognizerAnnotations" }),
);

export type EntityRecognizerAnnotations =
  typeof EntityRecognizerAnnotations.Type;

export const EntityRecognizerEntityList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
  }).annotate({ identifier: "EntityRecognizerEntityList" }),
);

export type EntityRecognizerEntityList = typeof EntityRecognizerEntityList.Type;

export const EntityRecognizerOutputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FlywheelStatsS3Prefix: Schema_optionalKey(S3Uri),
    }).annotate({ identifier: "EntityRecognizerOutputDataConfig" }),
  );

export type EntityRecognizerOutputDataConfig =
  typeof EntityRecognizerOutputDataConfig.Type;

export const PiiOutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
    KmsKeyId: Schema_optionalKey(KmsKeyId),
  }).annotate({ identifier: "PiiOutputDataConfig" }),
);

export type PiiOutputDataConfig = typeof PiiOutputDataConfig.Type;

export const DatasetEntityRecognizerAnnotations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3Uri: S3Uri,
    }).annotate({ identifier: "DatasetEntityRecognizerAnnotations" }),
  );

export type DatasetEntityRecognizerAnnotations =
  typeof DatasetEntityRecognizerAnnotations.Type;

export const DatasetEntityRecognizerEntityList =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3Uri: S3Uri,
    }).annotate({ identifier: "DatasetEntityRecognizerEntityList" }),
  );

export type DatasetEntityRecognizerEntityList =
  typeof DatasetEntityRecognizerEntityList.Type;

export const DatasetDocumentClassifierInputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3Uri: S3Uri,
      LabelDelimiter: Schema_optionalKey(LabelDelimiter),
    }).annotate({ identifier: "DatasetDocumentClassifierInputDataConfig" }),
  );

export type DatasetDocumentClassifierInputDataConfig =
  typeof DatasetDocumentClassifierInputDataConfig.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecurityGroupIds: Schema_Array(SecurityGroupId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
    Subnets: Schema_Array(SubnetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(16),
    ),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const DatasetProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetArn: Schema_optionalKey(ComprehendDatasetArn),
    DatasetName: Schema_optionalKey(ComprehendArnName),
    DatasetType: Schema_optionalKey(DatasetType),
    DatasetS3Uri: Schema_optionalKey(S3Uri),
    Description: Schema_optionalKey(Description),
    Status: Schema_optionalKey(DatasetStatus),
    Message: Schema_optionalKey(Schema_String),
    NumberOfDocuments: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatasetProperties" }),
);

export type DatasetProperties = typeof DatasetProperties.Type;

export const DatasetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(DatasetStatus),
    DatasetType: Schema_optionalKey(DatasetType),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatasetFilter" }),
);

export type DatasetFilter = typeof DatasetFilter.Type;

export const DocumentClassifierSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentClassifierName: Schema_optionalKey(ComprehendArnName),
    NumberOfVersions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    LatestVersionCreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestVersionName: Schema_optionalKey(VersionName),
    LatestVersionStatus: Schema_optionalKey(ModelStatus),
  }).annotate({ identifier: "DocumentClassifierSummary" }),
);

export type DocumentClassifierSummary = typeof DocumentClassifierSummary.Type;

export const DocumentClassifierFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(ModelStatus),
    DocumentClassifierName: Schema_optionalKey(ComprehendArnName),
    SubmitTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DocumentClassifierFilter" }),
);

export type DocumentClassifierFilter = typeof DocumentClassifierFilter.Type;

export const EntityRecognizerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecognizerName: Schema_optionalKey(ComprehendArnName),
    NumberOfVersions: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    LatestVersionCreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestVersionName: Schema_optionalKey(VersionName),
    LatestVersionStatus: Schema_optionalKey(ModelStatus),
  }).annotate({ identifier: "EntityRecognizerSummary" }),
);

export type EntityRecognizerSummary = typeof EntityRecognizerSummary.Type;

export const EntityRecognizerFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(ModelStatus),
    RecognizerName: Schema_optionalKey(ComprehendArnName),
    SubmitTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EntityRecognizerFilter" }),
);

export type EntityRecognizerFilter = typeof EntityRecognizerFilter.Type;

export const EndpointProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: Schema_optionalKey(ComprehendEndpointArn),
    Status: Schema_optionalKey(EndpointStatus),
    Message: Schema_optionalKey(Schema_String),
    ModelArn: Schema_optionalKey(ComprehendModelArn),
    DesiredModelArn: Schema_optionalKey(ComprehendModelArn),
    DesiredInferenceUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    CurrentInferenceUnits: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    DesiredDataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
  }).annotate({ identifier: "EndpointProperties" }),
);

export type EndpointProperties = typeof EndpointProperties.Type;

export const EndpointFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelArn: Schema_optionalKey(ComprehendModelArn),
    Status: Schema_optionalKey(EndpointStatus),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EndpointFilter" }),
);

export type EndpointFilter = typeof EndpointFilter.Type;

export const FlywheelFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(FlywheelStatus),
    CreationTimeAfter: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FlywheelFilter" }),
);

export type FlywheelFilter = typeof FlywheelFilter.Type;

export const FlywheelSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    ActiveModelArn: Schema_optionalKey(ComprehendModelArn),
    DataLakeS3Uri: Schema_optionalKey(S3Uri),
    Status: Schema_optionalKey(FlywheelStatus),
    ModelType: Schema_optionalKey(ModelType),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestFlywheelIteration: Schema_optionalKey(FlywheelIterationId),
  }).annotate({ identifier: "FlywheelSummary" }),
);

export type FlywheelSummary = typeof FlywheelSummary.Type;

export const FlywheelIterationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
      FlywheelIterationId: Schema_optionalKey(FlywheelIterationId),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: Schema_optionalKey(FlywheelIterationStatus),
      Message: Schema_optionalKey(Schema_String),
      EvaluatedModelArn: Schema_optionalKey(ComprehendModelArn),
      EvaluatedModelMetrics: Schema_optionalKey(FlywheelModelEvaluationMetrics),
      TrainedModelArn: Schema_optionalKey(ComprehendModelArn),
      TrainedModelMetrics: Schema_optionalKey(FlywheelModelEvaluationMetrics),
      EvaluationManifestS3Prefix: Schema_optionalKey(S3Uri),
    }).annotate({ identifier: "FlywheelIterationProperties" }),
);

export type FlywheelIterationProperties =
  typeof FlywheelIterationProperties.Type;

export const EntityRecognizerDocuments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
    TestS3Uri: Schema_optionalKey(S3Uri),
    InputFormat: Schema_optionalKey(InputFormat),
  }).annotate({ identifier: "EntityRecognizerDocuments" }),
);

export type EntityRecognizerDocuments = typeof EntityRecognizerDocuments.Type;

export const DatasetEntityRecognizerDocuments =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      S3Uri: S3Uri,
      InputFormat: Schema_optionalKey(InputFormat),
    }).annotate({ identifier: "DatasetEntityRecognizerDocuments" }),
  );

export type DatasetEntityRecognizerDocuments =
  typeof DatasetEntityRecognizerDocuments.Type;

export const RedactionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PiiEntityTypes: Schema_optionalKey(Schema_Array(PiiEntityType)),
    MaskMode: Schema_optionalKey(PiiEntitiesDetectionMaskMode),
    MaskCharacter: Schema_optionalKey(MaskCharacter),
  }).annotate({ identifier: "RedactionConfig" }),
);

export type RedactionConfig = typeof RedactionConfig.Type;

export const DatasetAugmentedManifestsListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttributeNames: Schema_Array(AttributeNamesListItem),
      S3Uri: S3Uri,
      AnnotationDataS3Uri: Schema_optionalKey(S3Uri),
      SourceDocumentsS3Uri: Schema_optionalKey(S3Uri),
      DocumentType: Schema_optionalKey(AugmentedManifestsDocumentTypeFormat),
    }).annotate({ identifier: "DatasetAugmentedManifestsListItem" }),
  );

export type DatasetAugmentedManifestsListItem =
  typeof DatasetAugmentedManifestsListItem.Type;

export const AugmentedManifestsListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
    Split: Schema_optionalKey(Split),
    AttributeNames: Schema_Array(AttributeNamesListItem),
    AnnotationDataS3Uri: Schema_optionalKey(S3Uri),
    SourceDocumentsS3Uri: Schema_optionalKey(S3Uri),
    DocumentType: Schema_optionalKey(AugmentedManifestsDocumentTypeFormat),
  }).annotate({ identifier: "AugmentedManifestsListItem" }),
);

export type AugmentedManifestsListItem = typeof AugmentedManifestsListItem.Type;

export const EntityTypesListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: EntityTypeName,
  }).annotate({ identifier: "EntityTypesListItem" }),
);

export type EntityTypesListItem = typeof EntityTypesListItem.Type;

export const DocumentClassificationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Mode: DocumentClassifierMode,
      Labels: Schema_optionalKey(
        Schema_Array(LabelListItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
    }).annotate({ identifier: "DocumentClassificationConfig" }),
);

export type DocumentClassificationConfig =
  typeof DocumentClassificationConfig.Type;

export const ClassifierMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfLabels: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NumberOfTrainedDocuments: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NumberOfTestDocuments: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EvaluationMetrics: Schema_optionalKey(ClassifierEvaluationMetrics),
  }).annotate({ identifier: "ClassifierMetadata", format: "password" }),
);

export type ClassifierMetadata = typeof ClassifierMetadata.Type;

export const Geometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(BoundingBox),
    Polygon: Schema_optionalKey(Schema_Array(Point)),
  }).annotate({ identifier: "Geometry" }),
);

export type Geometry = typeof Geometry.Type;

export const RelationshipsListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ids: Schema_optionalKey(Schema_Array(String1)),
    Type: Schema_optionalKey(RelationshipType),
  }).annotate({ identifier: "RelationshipsListItem" }),
);

export type RelationshipsListItem = typeof RelationshipsListItem.Type;

export const PartOfSpeechTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tag: Schema_optionalKey(PartOfSpeechTagType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PartOfSpeechTag" }),
);

export type PartOfSpeechTag = typeof PartOfSpeechTag.Type;

export const ToxicContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ToxicContentType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ToxicContent" }),
);

export type ToxicContent = typeof ToxicContent.Type;

export const EntityRecognizerMetadataEntityTypesListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(Schema_String),
      EvaluationMetrics: Schema_optionalKey(EntityTypesEvaluationMetrics),
      NumberOfTrainMentions: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }).annotate({ identifier: "EntityRecognizerMetadataEntityTypesListItem" }),
  );

export type EntityRecognizerMetadataEntityTypesListItem =
  typeof EntityRecognizerMetadataEntityTypesListItem.Type;

export const DetectToxicContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TextSegments: Schema_Array(TextSegment)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(1)),
    LanguageCode: LanguageCode,
  }),
);

export type DetectToxicContentRequest = typeof DetectToxicContentRequest.Type;

export const DetectDominantLanguageResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Languages: Schema_optionalKey(Schema_Array(DominantLanguage)),
    }).annotate({ format: "password" }),
);

export type DetectDominantLanguageResponse =
  typeof DetectDominantLanguageResponse.Type;

export const BatchDetectDominantLanguageItemResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Index: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Languages: Schema_optionalKey(Schema_Array(DominantLanguage)),
    }).annotate({ identifier: "BatchDetectDominantLanguageItemResult" }),
  );

export type BatchDetectDominantLanguageItemResult =
  typeof BatchDetectDominantLanguageItemResult.Type;

export const DetectKeyPhrasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyPhrases: Schema_optionalKey(Schema_Array(KeyPhrase)),
  }).annotate({ format: "password" }),
);

export type DetectKeyPhrasesResponse = typeof DetectKeyPhrasesResponse.Type;

export const BatchDetectKeyPhrasesItemResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Index: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      KeyPhrases: Schema_optionalKey(Schema_Array(KeyPhrase)),
    }).annotate({ identifier: "BatchDetectKeyPhrasesItemResult" }),
);

export type BatchDetectKeyPhrasesItemResult =
  typeof BatchDetectKeyPhrasesItemResult.Type;

export const BlockReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlockId: Schema_optionalKey(String1),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ChildBlocks: Schema_optionalKey(Schema_Array(ChildBlock)),
  }).annotate({ identifier: "BlockReference" }),
);

export type BlockReference = typeof BlockReference.Type;

export const BatchDetectSentimentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResultList: Schema_Array(BatchDetectSentimentItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
);

export type BatchDetectSentimentResponse =
  typeof BatchDetectSentimentResponse.Type;

export const TargetedSentimentMention = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    GroupScore: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Text: Schema_optionalKey(String1),
    Type: Schema_optionalKey(TargetedSentimentEntityType),
    MentionSentiment: Schema_optionalKey(MentionSentiment),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "TargetedSentimentMention" }),
);

export type TargetedSentimentMention = typeof TargetedSentimentMention.Type;

export const ListDocumentClassificationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(DocumentClassificationJobFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListDocumentClassificationJobsRequest =
  typeof ListDocumentClassificationJobsRequest.Type;

export const ListDominantLanguageDetectionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(DominantLanguageDetectionJobFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListDominantLanguageDetectionJobsRequest =
  typeof ListDominantLanguageDetectionJobsRequest.Type;

export const ListEntitiesDetectionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(EntitiesDetectionJobFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListEntitiesDetectionJobsRequest =
  typeof ListEntitiesDetectionJobsRequest.Type;

export const ListEventsDetectionJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filter: Schema_optionalKey(EventsDetectionJobFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListEventsDetectionJobsRequest =
  typeof ListEventsDetectionJobsRequest.Type;

export const ListKeyPhrasesDetectionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(KeyPhrasesDetectionJobFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListKeyPhrasesDetectionJobsRequest =
  typeof ListKeyPhrasesDetectionJobsRequest.Type;

export const ListPiiEntitiesDetectionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(PiiEntitiesDetectionJobFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListPiiEntitiesDetectionJobsRequest =
  typeof ListPiiEntitiesDetectionJobsRequest.Type;

export const ListSentimentDetectionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(SentimentDetectionJobFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListSentimentDetectionJobsRequest =
  typeof ListSentimentDetectionJobsRequest.Type;

export const ListTargetedSentimentDetectionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(TargetedSentimentDetectionJobFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListTargetedSentimentDetectionJobsRequest =
  typeof ListTargetedSentimentDetectionJobsRequest.Type;

export const ListTopicsDetectionJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filter: Schema_optionalKey(TopicsDetectionJobFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListTopicsDetectionJobsRequest =
  typeof ListTopicsDetectionJobsRequest.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(String1),
    Reason: Schema_optionalKey(InvalidRequestReason),
    Detail: Schema_optionalKey(InvalidRequestDetail),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ClassifyDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(CustomerInputString),
    EndpointArn: DocumentClassifierEndpointArn,
    Bytes: Schema_optionalKey(SemiStructuredDocumentBlob),
    DocumentReaderConfig: Schema_optionalKey(DocumentReaderConfig),
  }),
);

export type ClassifyDocumentRequest = typeof ClassifyDocumentRequest.Type;

export const DetectEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(CustomerInputString),
    LanguageCode: Schema_optionalKey(LanguageCode),
    EndpointArn: Schema_optionalKey(EntityRecognizerEndpointArn),
    Bytes: Schema_optionalKey(SemiStructuredDocumentBlob),
    DocumentReaderConfig: Schema_optionalKey(DocumentReaderConfig),
  }),
);

export type DetectEntitiesRequest = typeof DetectEntitiesRequest.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
    InputFormat: Schema_optionalKey(InputFormat),
    DocumentReaderConfig: Schema_optionalKey(DocumentReaderConfig),
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const ClassifyDocumentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Classes: Schema_optionalKey(Schema_Array(DocumentClass)),
    Labels: Schema_optionalKey(Schema_Array(DocumentLabel)),
    DocumentMetadata: Schema_optionalKey(DocumentMetadata),
    DocumentType: Schema_optionalKey(Schema_Array(DocumentTypeListItem)),
    Errors: Schema_optionalKey(Schema_Array(ErrorsListItem)),
    Warnings: Schema_optionalKey(Schema_Array(WarningsListItem)),
  }).annotate({ format: "password" }),
);

export type ClassifyDocumentResponse = typeof ClassifyDocumentResponse.Type;

export const ContainsPiiEntitiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Labels: Schema_optionalKey(Schema_Array(EntityLabel)),
    }),
);

export type ContainsPiiEntitiesResponse =
  typeof ContainsPiiEntitiesResponse.Type;

export const DetectPiiEntitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entities: Schema_optionalKey(Schema_Array(PiiEntity)),
  }),
);

export type DetectPiiEntitiesResponse = typeof DetectPiiEntitiesResponse.Type;

export const CreateEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointName: ComprehendEndpointName,
    ModelArn: Schema_optionalKey(ComprehendModelArn),
    DesiredInferenceUnits: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
  }),
);

export type CreateEndpointRequest = typeof CreateEndpointRequest.Type;

export const ImportModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceModelArn: ComprehendModelArn,
    ModelName: Schema_optionalKey(ComprehendArnName),
    VersionName: Schema_optionalKey(VersionName),
    ModelKmsKeyId: Schema_optionalKey(KmsKeyId),
    DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type ImportModelRequest = typeof ImportModelRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(ComprehendArn),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ComprehendArn,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DataSecurityConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelKmsKeyId: Schema_optionalKey(KmsKeyId),
    VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
    DataLakeKmsKeyId: Schema_optionalKey(KmsKeyId),
    VpcConfig: Schema_optionalKey(VpcConfig),
  }).annotate({ identifier: "DataSecurityConfig" }),
);

export type DataSecurityConfig = typeof DataSecurityConfig.Type;

export const UpdateDataSecurityConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelKmsKeyId: Schema_optionalKey(KmsKeyId),
    VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
    VpcConfig: Schema_optionalKey(VpcConfig),
  }).annotate({ identifier: "UpdateDataSecurityConfig" }),
);

export type UpdateDataSecurityConfig = typeof UpdateDataSecurityConfig.Type;

export const DescribeDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetProperties: Schema_optionalKey(DatasetProperties),
  }),
);

export type DescribeDatasetResponse = typeof DescribeDatasetResponse.Type;

export const ListDatasetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DatasetPropertiesList: Schema_optionalKey(Schema_Array(DatasetProperties)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListDatasetsResponse = typeof ListDatasetsResponse.Type;

export const ListDatasetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    Filter: Schema_optionalKey(DatasetFilter),
    NextToken: Schema_optionalKey(String1),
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

export type ListDatasetsRequest = typeof ListDatasetsRequest.Type;

export const ListDocumentClassifierSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentClassifierSummariesList: Schema_optionalKey(
        Schema_Array(DocumentClassifierSummary),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListDocumentClassifierSummariesResponse =
  typeof ListDocumentClassifierSummariesResponse.Type;

export const ListDocumentClassifiersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filter: Schema_optionalKey(DocumentClassifierFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListDocumentClassifiersRequest =
  typeof ListDocumentClassifiersRequest.Type;

export const ListEntityRecognizerSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EntityRecognizerSummariesList: Schema_optionalKey(
        Schema_Array(EntityRecognizerSummary),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListEntityRecognizerSummariesResponse =
  typeof ListEntityRecognizerSummariesResponse.Type;

export const ListEntityRecognizersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filter: Schema_optionalKey(EntityRecognizerFilter),
      NextToken: Schema_optionalKey(String1),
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

export type ListEntityRecognizersRequest =
  typeof ListEntityRecognizersRequest.Type;

export const DescribeEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointProperties: Schema_optionalKey(EndpointProperties),
  }),
);

export type DescribeEndpointResponse = typeof DescribeEndpointResponse.Type;

export const ListEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointPropertiesList: Schema_optionalKey(
      Schema_Array(EndpointProperties),
    ),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListEndpointsResponse = typeof ListEndpointsResponse.Type;

export const ListEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filter: Schema_optionalKey(EndpointFilter),
    NextToken: Schema_optionalKey(String1),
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

export type ListEndpointsRequest = typeof ListEndpointsRequest.Type;

export const ListFlywheelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filter: Schema_optionalKey(FlywheelFilter),
    NextToken: Schema_optionalKey(String1),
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

export type ListFlywheelsRequest = typeof ListFlywheelsRequest.Type;

export const ListFlywheelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelSummaryList: Schema_optionalKey(Schema_Array(FlywheelSummary)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListFlywheelsResponse = typeof ListFlywheelsResponse.Type;

export const DescribeFlywheelIterationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FlywheelIterationProperties: Schema_optionalKey(
        FlywheelIterationProperties,
      ),
    }),
  );

export type DescribeFlywheelIterationResponse =
  typeof DescribeFlywheelIterationResponse.Type;

export const ListFlywheelIterationHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FlywheelIterationPropertiesList: Schema_optionalKey(
        Schema_Array(FlywheelIterationProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListFlywheelIterationHistoryResponse =
  typeof ListFlywheelIterationHistoryResponse.Type;

export const DatasetEntityRecognizerInputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Annotations: Schema_optionalKey(DatasetEntityRecognizerAnnotations),
      Documents: DatasetEntityRecognizerDocuments,
      EntityList: Schema_optionalKey(DatasetEntityRecognizerEntityList),
    }).annotate({ identifier: "DatasetEntityRecognizerInputDataConfig" }),
  );

export type DatasetEntityRecognizerInputDataConfig =
  typeof DatasetEntityRecognizerInputDataConfig.Type;

export const DocumentClassifierInputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DataFormat: Schema_optionalKey(DocumentClassifierDataFormat),
      S3Uri: Schema_optionalKey(S3Uri),
      TestS3Uri: Schema_optionalKey(S3Uri),
      LabelDelimiter: Schema_optionalKey(LabelDelimiter),
      AugmentedManifests: Schema_optionalKey(
        Schema_Array(AugmentedManifestsListItem),
      ),
      DocumentType: Schema_optionalKey(DocumentClassifierDocumentTypeFormat),
      Documents: Schema_optionalKey(DocumentClassifierDocuments),
      DocumentReaderConfig: Schema_optionalKey(DocumentReaderConfig),
    }).annotate({ identifier: "DocumentClassifierInputDataConfig" }),
  );

export type DocumentClassifierInputDataConfig =
  typeof DocumentClassifierInputDataConfig.Type;

export const EntityRecognizerInputDataConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataFormat: Schema_optionalKey(EntityRecognizerDataFormat),
      EntityTypes: Schema_Array(EntityTypesListItem),
      Documents: Schema_optionalKey(EntityRecognizerDocuments),
      Annotations: Schema_optionalKey(EntityRecognizerAnnotations),
      EntityList: Schema_optionalKey(EntityRecognizerEntityList),
      AugmentedManifests: Schema_optionalKey(
        Schema_Array(AugmentedManifestsListItem),
      ),
    }).annotate({ identifier: "EntityRecognizerInputDataConfig" }),
);

export type EntityRecognizerInputDataConfig =
  typeof EntityRecognizerInputDataConfig.Type;

export const EntityRecognitionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityTypes: Schema_Array(EntityTypesListItem),
  }).annotate({ identifier: "EntityRecognitionConfig" }),
);

export type EntityRecognitionConfig = typeof EntityRecognitionConfig.Type;

export const Block = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(String1),
    BlockType: Schema_optionalKey(BlockType),
    Text: Schema_optionalKey(String1),
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Geometry: Schema_optionalKey(Geometry),
    Relationships: Schema_optionalKey(Schema_Array(RelationshipsListItem)),
  }).annotate({ identifier: "Block" }),
);

export type Block = typeof Block.Type;

export const SyntaxToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TokenId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Text: Schema_optionalKey(String1),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    PartOfSpeech: Schema_optionalKey(PartOfSpeechTag),
  }).annotate({ identifier: "SyntaxToken" }),
);

export type SyntaxToken = typeof SyntaxToken.Type;

export const ToxicLabels = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Labels: Schema_optionalKey(Schema_Array(ToxicContent)),
    Toxicity: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ToxicLabels" }),
);

export type ToxicLabels = typeof ToxicLabels.Type;

export const EntityRecognizerMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfTrainedDocuments: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NumberOfTestDocuments: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EvaluationMetrics: Schema_optionalKey(EntityRecognizerEvaluationMetrics),
    EntityTypes: Schema_optionalKey(
      Schema_Array(EntityRecognizerMetadataEntityTypesListItem),
    ),
  }).annotate({ identifier: "EntityRecognizerMetadata", format: "password" }),
);

export type EntityRecognizerMetadata = typeof EntityRecognizerMetadata.Type;

export const BatchDetectDominantLanguageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResultList: Schema_Array(BatchDetectDominantLanguageItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
  );

export type BatchDetectDominantLanguageResponse =
  typeof BatchDetectDominantLanguageResponse.Type;

export const BatchDetectKeyPhrasesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResultList: Schema_Array(BatchDetectKeyPhrasesItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
);

export type BatchDetectKeyPhrasesResponse =
  typeof BatchDetectKeyPhrasesResponse.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Type: Schema_optionalKey(EntityType),
    Text: Schema_optionalKey(String1),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    BlockReferences: Schema_optionalKey(Schema_Array(BlockReference)),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const TargetedSentimentEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DescriptiveMentionIndex: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
    Mentions: Schema_optionalKey(Schema_Array(TargetedSentimentMention)),
  }).annotate({ identifier: "TargetedSentimentEntity" }),
);

export type TargetedSentimentEntity = typeof TargetedSentimentEntity.Type;

export const StartDocumentClassificationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      DocumentClassifierArn: Schema_optionalKey(DocumentClassifierArn),
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    }),
  );

export type StartDocumentClassificationJobRequest =
  typeof StartDocumentClassificationJobRequest.Type;

export const StartDominantLanguageDetectionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: Schema_optionalKey(JobName),
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type StartDominantLanguageDetectionJobRequest =
  typeof StartDominantLanguageDetectionJobRequest.Type;

export const StartEntitiesDetectionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: Schema_optionalKey(JobName),
      EntityRecognizerArn: Schema_optionalKey(EntityRecognizerArn),
      LanguageCode: LanguageCode,
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    }),
  );

export type StartEntitiesDetectionJobRequest =
  typeof StartEntitiesDetectionJobRequest.Type;

export const StartEventsDetectionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: Schema_optionalKey(JobName),
      LanguageCode: LanguageCode,
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      TargetEventTypes: Schema_Array(EventTypeString).check(
        Schema_isMinLength(1),
      ),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type StartEventsDetectionJobRequest =
  typeof StartEventsDetectionJobRequest.Type;

export const StartKeyPhrasesDetectionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: Schema_optionalKey(JobName),
      LanguageCode: LanguageCode,
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type StartKeyPhrasesDetectionJobRequest =
  typeof StartKeyPhrasesDetectionJobRequest.Type;

export const StartPiiEntitiesDetectionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      Mode: PiiEntitiesDetectionMode,
      RedactionConfig: Schema_optionalKey(RedactionConfig),
      DataAccessRoleArn: IamRoleArn,
      JobName: Schema_optionalKey(JobName),
      LanguageCode: LanguageCode,
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type StartPiiEntitiesDetectionJobRequest =
  typeof StartPiiEntitiesDetectionJobRequest.Type;

export const StartSentimentDetectionJobRequest =
  StartKeyPhrasesDetectionJobRequest;

export type StartSentimentDetectionJobRequest =
  typeof StartSentimentDetectionJobRequest.Type;

export const StartTargetedSentimentDetectionJobRequest =
  StartKeyPhrasesDetectionJobRequest;

export type StartTargetedSentimentDetectionJobRequest =
  typeof StartTargetedSentimentDetectionJobRequest.Type;

export const StartTopicsDetectionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: Schema_optionalKey(JobName),
      NumberOfTopics: Schema_optionalKey(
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
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type StartTopicsDetectionJobRequest =
  typeof StartTopicsDetectionJobRequest.Type;

export const DocumentClassificationJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DocumentClassifierArn: Schema_optionalKey(DocumentClassifierArn),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    }).annotate({ identifier: "DocumentClassificationJobProperties" }),
  );

export type DocumentClassificationJobProperties =
  typeof DocumentClassificationJobProperties.Type;

export const DominantLanguageDetectionJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
    }).annotate({ identifier: "DominantLanguageDetectionJobProperties" }),
  );

export type DominantLanguageDetectionJobProperties =
  typeof DominantLanguageDetectionJobProperties.Type;

export const EntitiesDetectionJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EntityRecognizerArn: Schema_optionalKey(EntityRecognizerArn),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      LanguageCode: Schema_optionalKey(LanguageCode),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    }).annotate({ identifier: "EntitiesDetectionJobProperties" }),
);

export type EntitiesDetectionJobProperties =
  typeof EntitiesDetectionJobProperties.Type;

export const EventsDetectionJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      LanguageCode: Schema_optionalKey(LanguageCode),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      TargetEventTypes: Schema_optionalKey(
        Schema_Array(EventTypeString).check(Schema_isMinLength(1)),
      ),
    }).annotate({ identifier: "EventsDetectionJobProperties" }),
);

export type EventsDetectionJobProperties =
  typeof EventsDetectionJobProperties.Type;

export const KeyPhrasesDetectionJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      LanguageCode: Schema_optionalKey(LanguageCode),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
    }).annotate({ identifier: "KeyPhrasesDetectionJobProperties" }),
  );

export type KeyPhrasesDetectionJobProperties =
  typeof KeyPhrasesDetectionJobProperties.Type;

export const PiiEntitiesDetectionJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(PiiOutputDataConfig),
      RedactionConfig: Schema_optionalKey(RedactionConfig),
      LanguageCode: Schema_optionalKey(LanguageCode),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      Mode: Schema_optionalKey(PiiEntitiesDetectionMode),
    }).annotate({ identifier: "PiiEntitiesDetectionJobProperties" }),
  );

export type PiiEntitiesDetectionJobProperties =
  typeof PiiEntitiesDetectionJobProperties.Type;

export const SentimentDetectionJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      LanguageCode: Schema_optionalKey(LanguageCode),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
    }).annotate({ identifier: "SentimentDetectionJobProperties" }),
);

export type SentimentDetectionJobProperties =
  typeof SentimentDetectionJobProperties.Type;

export const TargetedSentimentDetectionJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      LanguageCode: Schema_optionalKey(LanguageCode),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
    }).annotate({ identifier: "TargetedSentimentDetectionJobProperties" }),
  );

export type TargetedSentimentDetectionJobProperties =
  typeof TargetedSentimentDetectionJobProperties.Type;

export const TopicsDetectionJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobArn: Schema_optionalKey(ComprehendArn),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      NumberOfTopics: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
    }).annotate({ identifier: "TopicsDetectionJobProperties" }),
);

export type TopicsDetectionJobProperties =
  typeof TopicsDetectionJobProperties.Type;

export const UpdateFlywheelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelArn: ComprehendFlywheelArn,
    ActiveModelArn: Schema_optionalKey(ComprehendModelArn),
    DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    DataSecurityConfig: Schema_optionalKey(UpdateDataSecurityConfig),
  }),
);

export type UpdateFlywheelRequest = typeof UpdateFlywheelRequest.Type;

export const DatasetInputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AugmentedManifests: Schema_optionalKey(
      Schema_Array(DatasetAugmentedManifestsListItem),
    ),
    DataFormat: Schema_optionalKey(DatasetDataFormat),
    DocumentClassifierInputDataConfig: Schema_optionalKey(
      DatasetDocumentClassifierInputDataConfig,
    ),
    EntityRecognizerInputDataConfig: Schema_optionalKey(
      DatasetEntityRecognizerInputDataConfig,
    ),
  }).annotate({ identifier: "DatasetInputDataConfig" }),
);

export type DatasetInputDataConfig = typeof DatasetInputDataConfig.Type;

export const CreateDocumentClassifierRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DocumentClassifierName: ComprehendArnName,
      VersionName: Schema_optionalKey(VersionName),
      DataAccessRoleArn: IamRoleArn,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      InputDataConfig: DocumentClassifierInputDataConfig,
      OutputDataConfig: Schema_optionalKey(DocumentClassifierOutputDataConfig),
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      LanguageCode: LanguageCode,
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      Mode: Schema_optionalKey(DocumentClassifierMode),
      ModelKmsKeyId: Schema_optionalKey(KmsKeyId),
      ModelPolicy: Schema_optionalKey(Policy),
    }),
);

export type CreateDocumentClassifierRequest =
  typeof CreateDocumentClassifierRequest.Type;

export const DocumentClassifierProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DocumentClassifierArn: Schema_optionalKey(DocumentClassifierArn),
      LanguageCode: Schema_optionalKey(LanguageCode),
      Status: Schema_optionalKey(ModelStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingStartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingEndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(DocumentClassifierInputDataConfig),
      OutputDataConfig: Schema_optionalKey(DocumentClassifierOutputDataConfig),
      ClassifierMetadata: Schema_optionalKey(ClassifierMetadata),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      Mode: Schema_optionalKey(DocumentClassifierMode),
      ModelKmsKeyId: Schema_optionalKey(KmsKeyId),
      VersionName: Schema_optionalKey(VersionName),
      SourceModelArn: Schema_optionalKey(DocumentClassifierArn),
      FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    }).annotate({ identifier: "DocumentClassifierProperties" }),
);

export type DocumentClassifierProperties =
  typeof DocumentClassifierProperties.Type;

export const CreateEntityRecognizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RecognizerName: ComprehendArnName,
      VersionName: Schema_optionalKey(VersionName),
      DataAccessRoleArn: IamRoleArn,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      InputDataConfig: EntityRecognizerInputDataConfig,
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      LanguageCode: LanguageCode,
      VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
      VpcConfig: Schema_optionalKey(VpcConfig),
      ModelKmsKeyId: Schema_optionalKey(KmsKeyId),
      ModelPolicy: Schema_optionalKey(Policy),
    }),
);

export type CreateEntityRecognizerRequest =
  typeof CreateEntityRecognizerRequest.Type;

export const TaskConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageCode: LanguageCode,
    DocumentClassificationConfig: Schema_optionalKey(
      DocumentClassificationConfig,
    ),
    EntityRecognitionConfig: Schema_optionalKey(EntityRecognitionConfig),
  }).annotate({ identifier: "TaskConfig" }),
);

export type TaskConfig = typeof TaskConfig.Type;

export const DetectSyntaxResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SyntaxTokens: Schema_optionalKey(Schema_Array(SyntaxToken)),
  }).annotate({ format: "password" }),
);

export type DetectSyntaxResponse = typeof DetectSyntaxResponse.Type;

export const BatchDetectSyntaxItemResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Index: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      SyntaxTokens: Schema_optionalKey(Schema_Array(SyntaxToken)),
    }).annotate({ identifier: "BatchDetectSyntaxItemResult" }),
);

export type BatchDetectSyntaxItemResult =
  typeof BatchDetectSyntaxItemResult.Type;

export const DetectToxicContentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultList: Schema_optionalKey(Schema_Array(ToxicLabels)),
  }),
);

export type DetectToxicContentResponse = typeof DetectToxicContentResponse.Type;

export const EntityRecognizerProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityRecognizerArn: Schema_optionalKey(EntityRecognizerArn),
    LanguageCode: Schema_optionalKey(LanguageCode),
    Status: Schema_optionalKey(ModelStatus),
    Message: Schema_optionalKey(Schema_String),
    SubmitTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TrainingStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TrainingEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InputDataConfig: Schema_optionalKey(EntityRecognizerInputDataConfig),
    RecognizerMetadata: Schema_optionalKey(EntityRecognizerMetadata),
    DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    VolumeKmsKeyId: Schema_optionalKey(KmsKeyId),
    VpcConfig: Schema_optionalKey(VpcConfig),
    ModelKmsKeyId: Schema_optionalKey(KmsKeyId),
    VersionName: Schema_optionalKey(VersionName),
    SourceModelArn: Schema_optionalKey(EntityRecognizerArn),
    FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    OutputDataConfig: Schema_optionalKey(EntityRecognizerOutputDataConfig),
  }).annotate({ identifier: "EntityRecognizerProperties" }),
);

export type EntityRecognizerProperties = typeof EntityRecognizerProperties.Type;

export const DetectEntitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entities: Schema_optionalKey(Schema_Array(Entity)),
    DocumentMetadata: Schema_optionalKey(DocumentMetadata),
    DocumentType: Schema_optionalKey(Schema_Array(DocumentTypeListItem)),
    Blocks: Schema_optionalKey(Schema_Array(Block)),
    Errors: Schema_optionalKey(Schema_Array(ErrorsListItem)),
  }).annotate({ format: "password" }),
);

export type DetectEntitiesResponse = typeof DetectEntitiesResponse.Type;

export const BatchDetectEntitiesItemResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Index: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Entities: Schema_optionalKey(Schema_Array(Entity)),
    }).annotate({ identifier: "BatchDetectEntitiesItemResult" }),
);

export type BatchDetectEntitiesItemResult =
  typeof BatchDetectEntitiesItemResult.Type;

export const DetectTargetedSentimentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Entities: Schema_optionalKey(Schema_Array(TargetedSentimentEntity)),
    }).annotate({ format: "password" }),
);

export type DetectTargetedSentimentResponse =
  typeof DetectTargetedSentimentResponse.Type;

export const BatchDetectTargetedSentimentItemResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Index: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Entities: Schema_optionalKey(Schema_Array(TargetedSentimentEntity)),
    }).annotate({ identifier: "BatchDetectTargetedSentimentItemResult" }),
  );

export type BatchDetectTargetedSentimentItemResult =
  typeof BatchDetectTargetedSentimentItemResult.Type;

export const DescribeDocumentClassificationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentClassificationJobProperties: Schema_optionalKey(
        DocumentClassificationJobProperties,
      ),
    }),
  );

export type DescribeDocumentClassificationJobResponse =
  typeof DescribeDocumentClassificationJobResponse.Type;

export const ListDocumentClassificationJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentClassificationJobPropertiesList: Schema_optionalKey(
        Schema_Array(DocumentClassificationJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListDocumentClassificationJobsResponse =
  typeof ListDocumentClassificationJobsResponse.Type;

export const DescribeDominantLanguageDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DominantLanguageDetectionJobProperties: Schema_optionalKey(
        DominantLanguageDetectionJobProperties,
      ),
    }),
  );

export type DescribeDominantLanguageDetectionJobResponse =
  typeof DescribeDominantLanguageDetectionJobResponse.Type;

export const ListDominantLanguageDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DominantLanguageDetectionJobPropertiesList: Schema_optionalKey(
        Schema_Array(DominantLanguageDetectionJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListDominantLanguageDetectionJobsResponse =
  typeof ListDominantLanguageDetectionJobsResponse.Type;

export const DescribeEntitiesDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EntitiesDetectionJobProperties: Schema_optionalKey(
        EntitiesDetectionJobProperties,
      ),
    }),
  );

export type DescribeEntitiesDetectionJobResponse =
  typeof DescribeEntitiesDetectionJobResponse.Type;

export const ListEntitiesDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EntitiesDetectionJobPropertiesList: Schema_optionalKey(
        Schema_Array(EntitiesDetectionJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListEntitiesDetectionJobsResponse =
  typeof ListEntitiesDetectionJobsResponse.Type;

export const DescribeEventsDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventsDetectionJobProperties: Schema_optionalKey(
        EventsDetectionJobProperties,
      ),
    }),
  );

export type DescribeEventsDetectionJobResponse =
  typeof DescribeEventsDetectionJobResponse.Type;

export const ListEventsDetectionJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventsDetectionJobPropertiesList: Schema_optionalKey(
        Schema_Array(EventsDetectionJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type ListEventsDetectionJobsResponse =
  typeof ListEventsDetectionJobsResponse.Type;

export const DescribeKeyPhrasesDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyPhrasesDetectionJobProperties: Schema_optionalKey(
        KeyPhrasesDetectionJobProperties,
      ),
    }),
  );

export type DescribeKeyPhrasesDetectionJobResponse =
  typeof DescribeKeyPhrasesDetectionJobResponse.Type;

export const ListKeyPhrasesDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyPhrasesDetectionJobPropertiesList: Schema_optionalKey(
        Schema_Array(KeyPhrasesDetectionJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListKeyPhrasesDetectionJobsResponse =
  typeof ListKeyPhrasesDetectionJobsResponse.Type;

export const DescribePiiEntitiesDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PiiEntitiesDetectionJobProperties: Schema_optionalKey(
        PiiEntitiesDetectionJobProperties,
      ),
    }),
  );

export type DescribePiiEntitiesDetectionJobResponse =
  typeof DescribePiiEntitiesDetectionJobResponse.Type;

export const ListPiiEntitiesDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PiiEntitiesDetectionJobPropertiesList: Schema_optionalKey(
        Schema_Array(PiiEntitiesDetectionJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListPiiEntitiesDetectionJobsResponse =
  typeof ListPiiEntitiesDetectionJobsResponse.Type;

export const DescribeSentimentDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SentimentDetectionJobProperties: Schema_optionalKey(
        SentimentDetectionJobProperties,
      ),
    }),
  );

export type DescribeSentimentDetectionJobResponse =
  typeof DescribeSentimentDetectionJobResponse.Type;

export const ListSentimentDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SentimentDetectionJobPropertiesList: Schema_optionalKey(
        Schema_Array(SentimentDetectionJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListSentimentDetectionJobsResponse =
  typeof ListSentimentDetectionJobsResponse.Type;

export const DescribeTargetedSentimentDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TargetedSentimentDetectionJobProperties: Schema_optionalKey(
        TargetedSentimentDetectionJobProperties,
      ),
    }),
  );

export type DescribeTargetedSentimentDetectionJobResponse =
  typeof DescribeTargetedSentimentDetectionJobResponse.Type;

export const ListTargetedSentimentDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TargetedSentimentDetectionJobPropertiesList: Schema_optionalKey(
        Schema_Array(TargetedSentimentDetectionJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListTargetedSentimentDetectionJobsResponse =
  typeof ListTargetedSentimentDetectionJobsResponse.Type;

export const DescribeTopicsDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TopicsDetectionJobProperties: Schema_optionalKey(
        TopicsDetectionJobProperties,
      ),
    }),
  );

export type DescribeTopicsDetectionJobResponse =
  typeof DescribeTopicsDetectionJobResponse.Type;

export const ListTopicsDetectionJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TopicsDetectionJobPropertiesList: Schema_optionalKey(
        Schema_Array(TopicsDetectionJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type ListTopicsDetectionJobsResponse =
  typeof ListTopicsDetectionJobsResponse.Type;

export const CreateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelArn: ComprehendFlywheelArn,
    DatasetName: ComprehendArnName,
    DatasetType: Schema_optionalKey(DatasetType),
    Description: Schema_optionalKey(Description),
    InputDataConfig: DatasetInputDataConfig,
    ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateDatasetRequest = typeof CreateDatasetRequest.Type;

export const DescribeDocumentClassifierResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentClassifierProperties: Schema_optionalKey(
        DocumentClassifierProperties,
      ),
    }),
  );

export type DescribeDocumentClassifierResponse =
  typeof DescribeDocumentClassifierResponse.Type;

export const ListDocumentClassifiersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DocumentClassifierPropertiesList: Schema_optionalKey(
        Schema_Array(DocumentClassifierProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type ListDocumentClassifiersResponse =
  typeof ListDocumentClassifiersResponse.Type;

export const CreateFlywheelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelName: ComprehendArnName,
    ActiveModelArn: Schema_optionalKey(ComprehendModelArn),
    DataAccessRoleArn: IamRoleArn,
    TaskConfig: Schema_optionalKey(TaskConfig),
    ModelType: Schema_optionalKey(ModelType),
    DataLakeS3Uri: FlywheelS3Uri,
    DataSecurityConfig: Schema_optionalKey(DataSecurityConfig),
    ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateFlywheelRequest = typeof CreateFlywheelRequest.Type;

export const FlywheelProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelArn: Schema_optionalKey(ComprehendFlywheelArn),
    ActiveModelArn: Schema_optionalKey(ComprehendModelArn),
    DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
    TaskConfig: Schema_optionalKey(TaskConfig),
    DataLakeS3Uri: Schema_optionalKey(S3Uri),
    DataSecurityConfig: Schema_optionalKey(DataSecurityConfig),
    Status: Schema_optionalKey(FlywheelStatus),
    ModelType: Schema_optionalKey(ModelType),
    Message: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestFlywheelIteration: Schema_optionalKey(FlywheelIterationId),
  }).annotate({ identifier: "FlywheelProperties" }),
);

export type FlywheelProperties = typeof FlywheelProperties.Type;

export const BatchDetectSyntaxResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultList: Schema_Array(BatchDetectSyntaxItemResult),
    ErrorList: Schema_Array(BatchItemError),
  }).annotate({ format: "password" }),
);

export type BatchDetectSyntaxResponse = typeof BatchDetectSyntaxResponse.Type;

export const DescribeEntityRecognizerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EntityRecognizerProperties: Schema_optionalKey(
        EntityRecognizerProperties,
      ),
    }),
  );

export type DescribeEntityRecognizerResponse =
  typeof DescribeEntityRecognizerResponse.Type;

export const ListEntityRecognizersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntityRecognizerPropertiesList: Schema_optionalKey(
        Schema_Array(EntityRecognizerProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type ListEntityRecognizersResponse =
  typeof ListEntityRecognizersResponse.Type;

export const BatchDetectEntitiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResultList: Schema_Array(BatchDetectEntitiesItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
);

export type BatchDetectEntitiesResponse =
  typeof BatchDetectEntitiesResponse.Type;

export const BatchDetectTargetedSentimentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResultList: Schema_Array(BatchDetectTargetedSentimentItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
  );

export type BatchDetectTargetedSentimentResponse =
  typeof BatchDetectTargetedSentimentResponse.Type;

export const DescribeFlywheelResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FlywheelProperties: Schema_optionalKey(FlywheelProperties),
  }),
);

export type DescribeFlywheelResponse = typeof DescribeFlywheelResponse.Type;

export const UpdateFlywheelResponse = DescribeFlywheelResponse;

export type UpdateFlywheelResponse = typeof UpdateFlywheelResponse.Type;
