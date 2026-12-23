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
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:([0-9]{12}|aws):document-classifier-endpoint\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:flywheel\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*\\/dataset\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\p{ASCII}+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:document-classifier\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier|entity-recognizer)\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:(document-classifier-endpoint|entity-recognizer-endpoint)\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)?$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Fa-f]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{8}T[0-9]{6}Z$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:entity-recognizer-endpoint\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:comprehend:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z0-9-]{1,64}\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*((\\/dataset\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*)|(\\/version\\/[a-zA-Z0-9](-*[a-zA-Z0-9])*))?$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z_]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ ~!@#$%^*\\-_+=|\\\\:;\\t>?/]$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-0-9a-zA-Z]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!@#$%&*]$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?![^\\n\\r\\t,]*\\\\n|\\\\r|\\\\t)[^\\n\\r\\t,]+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\P{C}*$", "u")),
);

export const CustomerInputString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1).annotate({ identifier: "CustomerInputString" }),
  ),
);

export type CustomerInputString = typeof CustomerInputString.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(isMinLength(1).annotate({ identifier: "String" })),
);

export type String1 = typeof String1.Type;

export const InvalidRequestReason = /* @__PURE__ */ initializeSchema(() =>
  Literal("INVALID_DOCUMENT").annotate({ identifier: "InvalidRequestReason" }),
);

export type InvalidRequestReason = typeof InvalidRequestReason.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("en"),
    Literal("es"),
    Literal("fr"),
    Literal("de"),
    Literal("it"),
    Literal("pt"),
    Literal("ar"),
    Literal("hi"),
    Literal("ja"),
    Literal("ko"),
    Literal("zh"),
    Literal("zh-TW"),
  ]).annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const SyntaxLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("en"),
    Literal("es"),
    Literal("fr"),
    Literal("de"),
    Literal("it"),
    Literal("pt"),
  ]).annotate({ identifier: "SyntaxLanguageCode" }),
);

export type SyntaxLanguageCode = typeof SyntaxLanguageCode.Type;

export const DocumentClassifierEndpointArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern.annotate({ identifier: "DocumentClassifierEndpointArn" }),
    ),
);

export type DocumentClassifierEndpointArn =
  typeof DocumentClassifierEndpointArn.Type;

export const SemiStructuredDocumentBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1).annotate({ identifier: "SemiStructuredDocumentBlob" }),
  ),
);

export type SemiStructuredDocumentBlob = typeof SemiStructuredDocumentBlob.Type;

export const ComprehendFlywheelArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "ComprehendFlywheelArn" }),
  ),
);

export type ComprehendFlywheelArn = typeof ComprehendFlywheelArn.Type;

export const ComprehendArnName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "ComprehendArnName" }),
  ),
);

export type ComprehendArnName = typeof ComprehendArnName.Type;

export const DatasetType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TRAIN"), Literal("TEST")]).annotate({
    identifier: "DatasetType",
  }),
);

export type DatasetType = typeof DatasetType.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ClientRequestTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ClientRequestTokenString" }),
  ),
);

export type ClientRequestTokenString = typeof ClientRequestTokenString.Type;

export const ComprehendDatasetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_6.annotate({ identifier: "ComprehendDatasetArn" }),
  ),
);

export type ComprehendDatasetArn = typeof ComprehendDatasetArn.Type;

export const VersionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "VersionName" }),
  ),
);

export type VersionName = typeof VersionName.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_8.annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const DocumentClassifierMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("MULTI_CLASS"), Literal("MULTI_LABEL")]).annotate({
    identifier: "DocumentClassifierMode",
  }),
);

export type DocumentClassifierMode = typeof DocumentClassifierMode.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20000),
    schemaPattern_9.annotate({ identifier: "Policy" }),
  ),
);

export type Policy = typeof Policy.Type;

export const DocumentClassifierArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_10.annotate({ identifier: "DocumentClassifierArn" }),
  ),
);

export type DocumentClassifierArn = typeof DocumentClassifierArn.Type;

export const ComprehendEndpointName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(40),
    schemaPattern_3.annotate({ identifier: "ComprehendEndpointName" }),
  ),
);

export type ComprehendEndpointName = typeof ComprehendEndpointName.Type;

export const ComprehendModelArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "ComprehendModelArn" }),
  ),
);

export type ComprehendModelArn = typeof ComprehendModelArn.Type;

export const ComprehendEndpointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "ComprehendEndpointArn" }),
  ),
);

export type ComprehendEndpointArn = typeof ComprehendEndpointArn.Type;

export const EntityRecognizerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_13.annotate({ identifier: "EntityRecognizerArn" }),
  ),
);

export type EntityRecognizerArn = typeof EntityRecognizerArn.Type;

export const ModelType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DOCUMENT_CLASSIFIER"),
    Literal("ENTITY_RECOGNIZER"),
  ]).annotate({ identifier: "ModelType" }),
);

export type ModelType = typeof ModelType.Type;

export const FlywheelS3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(512),
    schemaPattern_14.annotate({ identifier: "FlywheelS3Uri" }),
  ),
);

export type FlywheelS3Uri = typeof FlywheelS3Uri.Type;

export const PolicyRevisionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "PolicyRevisionId" }),
  ),
);

export type PolicyRevisionId = typeof PolicyRevisionId.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_16.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const FlywheelIterationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(63),
    schemaPattern_17.annotate({ identifier: "FlywheelIterationId" }),
  ),
);

export type FlywheelIterationId = typeof FlywheelIterationId.Type;

export const EntityRecognizerEndpointArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_18.annotate({ identifier: "EntityRecognizerEndpointArn" }),
    ),
);

export type EntityRecognizerEndpointArn =
  typeof EntityRecognizerEndpointArn.Type;

export const SentimentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("POSITIVE"),
    Literal("NEGATIVE"),
    Literal("NEUTRAL"),
    Literal("MIXED"),
  ]).annotate({ identifier: "SentimentType" }),
);

export type SentimentType = typeof SentimentType.Type;

export const SentimentScore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Positive: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Negative: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Neutral: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Mixed: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SentimentScore" }),
);

export type SentimentScore = typeof SentimentScore.Type;

export const FlywheelIterationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FlywheelIterationFilter" }),
);

export type FlywheelIterationFilter = typeof FlywheelIterationFilter.Type;

export const ComprehendArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_19.annotate({ identifier: "ComprehendArn" }),
  ),
);

export type ComprehendArn = typeof ComprehendArn.Type;

export const JobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_16.annotate({ identifier: "JobName" }),
  ),
);

export type JobName = typeof JobName.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("STOP_REQUESTED"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const EventTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(40),
    schemaPattern_20.annotate({ identifier: "EventTypeString" }),
  ),
);

export type EventTypeString = typeof EventTypeString.Type;

export const PiiEntitiesDetectionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ONLY_REDACTION"), Literal("ONLY_OFFSETS")]).annotate({
    identifier: "PiiEntitiesDetectionMode",
  }),
);

export type PiiEntitiesDetectionMode = typeof PiiEntitiesDetectionMode.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const InvalidRequestDetailReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DOCUMENT_SIZE_EXCEEDED"),
    Literal("UNSUPPORTED_DOC_TYPE"),
    Literal("PAGE_LIMIT_EXCEEDED"),
    Literal("TEXTRACT_ACCESS_DENIED"),
  ]).annotate({ identifier: "InvalidRequestDetailReason" }),
);

export type InvalidRequestDetailReason = typeof InvalidRequestDetailReason.Type;

export const DocumentReadAction = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TEXTRACT_DETECT_DOCUMENT_TEXT"),
    Literal("TEXTRACT_ANALYZE_DOCUMENT"),
  ]).annotate({ identifier: "DocumentReadAction" }),
);

export type DocumentReadAction = typeof DocumentReadAction.Type;

export const DocumentReadMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SERVICE_DEFAULT"),
    Literal("FORCE_DOCUMENT_READ_ACTION"),
  ]).annotate({ identifier: "DocumentReadMode" }),
);

export type DocumentReadMode = typeof DocumentReadMode.Type;

export const DocumentReadFeatureTypes = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TABLES"), Literal("FORMS")]).annotate({
    identifier: "DocumentReadFeatureTypes",
  }),
);

export type DocumentReadFeatureTypes = typeof DocumentReadFeatureTypes.Type;

export const ExtractedCharactersListItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Page: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Count: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "ExtractedCharactersListItem" }),
);

export type ExtractedCharactersListItem =
  typeof ExtractedCharactersListItem.Type;

export const DocumentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NATIVE_PDF"),
    Literal("SCANNED_PDF"),
    Literal("MS_WORD"),
    Literal("IMAGE"),
    Literal("PLAIN_TEXT"),
    Literal("TEXTRACT_DETECT_DOCUMENT_TEXT_JSON"),
    Literal("TEXTRACT_ANALYZE_DOCUMENT_JSON"),
  ]).annotate({ identifier: "DocumentType" }),
);

export type DocumentType = typeof DocumentType.Type;

export const PageBasedErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TEXTRACT_BAD_PAGE"),
    Literal("TEXTRACT_PROVISIONED_THROUGHPUT_EXCEEDED"),
    Literal("PAGE_CHARACTERS_EXCEEDED"),
    Literal("PAGE_SIZE_EXCEEDED"),
    Literal("INTERNAL_SERVER_ERROR"),
  ]).annotate({ identifier: "PageBasedErrorCode" }),
);

export type PageBasedErrorCode = typeof PageBasedErrorCode.Type;

export const PageBasedWarningCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("INFERENCING_PLAINTEXT_WITH_NATIVE_TRAINED_MODEL"),
    Literal("INFERENCING_NATIVE_DOCUMENT_WITH_PLAINTEXT_TRAINED_MODEL"),
  ]).annotate({ identifier: "PageBasedWarningCode" }),
);

export type PageBasedWarningCode = typeof PageBasedWarningCode.Type;

export const PiiEntityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("BANK_ACCOUNT_NUMBER"),
    Literal("BANK_ROUTING"),
    Literal("CREDIT_DEBIT_NUMBER"),
    Literal("CREDIT_DEBIT_CVV"),
    Literal("CREDIT_DEBIT_EXPIRY"),
    Literal("PIN"),
    Literal("EMAIL"),
    Literal("ADDRESS"),
    Literal("NAME"),
    Literal("PHONE"),
    Literal("SSN"),
    Literal("DATE_TIME"),
    Literal("PASSPORT_NUMBER"),
    Literal("DRIVER_ID"),
    Literal("URL"),
    Literal("AGE"),
    Literal("USERNAME"),
    Literal("PASSWORD"),
    Literal("AWS_ACCESS_KEY"),
    Literal("AWS_SECRET_KEY"),
    Literal("IP_ADDRESS"),
    Literal("MAC_ADDRESS"),
    Literal("ALL"),
    Literal("LICENSE_PLATE"),
    Literal("VEHICLE_IDENTIFICATION_NUMBER"),
    Literal("UK_NATIONAL_INSURANCE_NUMBER"),
    Literal("CA_SOCIAL_INSURANCE_NUMBER"),
    Literal("US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER"),
    Literal("UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER"),
    Literal("IN_PERMANENT_ACCOUNT_NUMBER"),
    Literal("IN_NREGA"),
    Literal("INTERNATIONAL_BANK_ACCOUNT_NUMBER"),
    Literal("SWIFT_CODE"),
    Literal("UK_NATIONAL_HEALTH_SERVICE_NUMBER"),
    Literal("CA_HEALTH_NUMBER"),
    Literal("IN_AADHAAR"),
    Literal("IN_VOTER_NUMBER"),
  ]).annotate({ identifier: "PiiEntityType" }),
);

export type PiiEntityType = typeof PiiEntityType.Type;

export const DatasetDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPREHEND_CSV"), Literal("AUGMENTED_MANIFEST")]).annotate({
    identifier: "DatasetDataFormat",
  }),
);

export type DatasetDataFormat = typeof DatasetDataFormat.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const DocumentClassifierDataFormat = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("COMPREHEND_CSV"), Literal("AUGMENTED_MANIFEST")]).annotate({
      identifier: "DocumentClassifierDataFormat",
    }),
);

export type DocumentClassifierDataFormat =
  typeof DocumentClassifierDataFormat.Type;

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024),
    schemaPattern_14.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof S3Uri.Type;

export const LabelDelimiter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1),
    schemaPattern_21.annotate({ identifier: "LabelDelimiter" }),
  ),
);

export type LabelDelimiter = typeof LabelDelimiter.Type;

export const DocumentClassifierDocumentTypeFormat =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PLAIN_TEXT_DOCUMENT"),
      Literal("SEMI_STRUCTURED_DOCUMENT"),
    ]).annotate({ identifier: "DocumentClassifierDocumentTypeFormat" }),
  );

export type DocumentClassifierDocumentTypeFormat =
  typeof DocumentClassifierDocumentTypeFormat.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_22.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof SecurityGroupId.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_22.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const EntityRecognizerDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPREHEND_CSV"), Literal("AUGMENTED_MANIFEST")]).annotate({
    identifier: "EntityRecognizerDataFormat",
  }),
);

export type EntityRecognizerDataFormat = typeof EntityRecognizerDataFormat.Type;

export const DatasetStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("COMPLETED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "DatasetStatus" }),
);

export type DatasetStatus = typeof DatasetStatus.Type;

export const ModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUBMITTED"),
    Literal("TRAINING"),
    Literal("DELETING"),
    Literal("STOP_REQUESTED"),
    Literal("STOPPED"),
    Literal("IN_ERROR"),
    Literal("TRAINED"),
    Literal("TRAINED_WITH_WARNING"),
  ]).annotate({ identifier: "ModelStatus" }),
);

export type ModelStatus = typeof ModelStatus.Type;

export const EndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("DELETING"),
    Literal("FAILED"),
    Literal("IN_SERVICE"),
    Literal("UPDATING"),
  ]).annotate({ identifier: "EndpointStatus" }),
);

export type EndpointStatus = typeof EndpointStatus.Type;

export const FlywheelStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("DELETING"),
    Literal("FAILED"),
  ]).annotate({ identifier: "FlywheelStatus" }),
);

export type FlywheelStatus = typeof FlywheelStatus.Type;

export const FlywheelIterationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TRAINING"),
    Literal("EVALUATING"),
    Literal("COMPLETED"),
    Literal("FAILED"),
    Literal("STOP_REQUESTED"),
    Literal("STOPPED"),
  ]).annotate({ identifier: "FlywheelIterationStatus" }),
);

export type FlywheelIterationStatus = typeof FlywheelIterationStatus.Type;

export const FlywheelModelEvaluationMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AverageF1Score: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AveragePrecision: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AverageRecall: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AverageAccuracy: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "FlywheelModelEvaluationMetrics" }),
);

export type FlywheelModelEvaluationMetrics =
  typeof FlywheelModelEvaluationMetrics.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PERSON"),
    Literal("LOCATION"),
    Literal("ORGANIZATION"),
    Literal("COMMERCIAL_ITEM"),
    Literal("EVENT"),
    Literal("DATE"),
    Literal("QUANTITY"),
    Literal("TITLE"),
    Literal("OTHER"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const BlockType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LINE"), Literal("WORD")]).annotate({
    identifier: "BlockType",
  }),
);

export type BlockType = typeof BlockType.Type;

export const InputFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ONE_DOC_PER_FILE"), Literal("ONE_DOC_PER_LINE")]).annotate({
    identifier: "InputFormat",
  }),
);

export type InputFormat = typeof InputFormat.Type;

export const PiiEntitiesDetectionMaskMode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("MASK"), Literal("REPLACE_WITH_PII_ENTITY_TYPE")]).annotate({
      identifier: "PiiEntitiesDetectionMaskMode",
    }),
);

export type PiiEntitiesDetectionMaskMode =
  typeof PiiEntitiesDetectionMaskMode.Type;

export const MaskCharacter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1),
    schemaPattern_23.annotate({ identifier: "MaskCharacter" }),
  ),
);

export type MaskCharacter = typeof MaskCharacter.Type;

export const AttributeNamesListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_3.annotate({ identifier: "AttributeNamesListItem" }),
  ),
);

export type AttributeNamesListItem = typeof AttributeNamesListItem.Type;

export const AugmentedManifestsDocumentTypeFormat =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("PLAIN_TEXT_DOCUMENT"),
      Literal("SEMI_STRUCTURED_DOCUMENT"),
    ]).annotate({ identifier: "AugmentedManifestsDocumentTypeFormat" }),
  );

export type AugmentedManifestsDocumentTypeFormat =
  typeof AugmentedManifestsDocumentTypeFormat.Type;

export const Split = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("TRAIN"), Literal("TEST")]).annotate({ identifier: "Split" }),
);

export type Split = typeof Split.Type;

export const EntityTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern_24.annotate({ identifier: "EntityTypeName" }),
  ),
);

export type EntityTypeName = typeof EntityTypeName.Type;

export const LabelListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(5000),
    schemaPattern_25.annotate({ identifier: "LabelListItem" }),
  ),
);

export type LabelListItem = typeof LabelListItem.Type;

export const ClassifierEvaluationMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Accuracy: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Precision: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Recall: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      F1Score: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MicroPrecision: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MicroRecall: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      MicroF1Score: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      HammingLoss: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ClassifierEvaluationMetrics" }),
);

export type ClassifierEvaluationMetrics =
  typeof ClassifierEvaluationMetrics.Type;

export const EntityRecognizerEvaluationMetrics =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Precision: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Recall: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      F1Score: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "EntityRecognizerEvaluationMetrics" }),
  );

export type EntityRecognizerEvaluationMetrics =
  typeof EntityRecognizerEvaluationMetrics.Type;

export const BoundingBox = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Height: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Left: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Top: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Width: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BoundingBox" }),
);

export type BoundingBox = typeof BoundingBox.Type;

export const Point = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    X: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Y: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Point" }),
);

export type Point = typeof Point.Type;

export const RelationshipType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CHILD").annotate({ identifier: "RelationshipType" }),
);

export type RelationshipType = typeof RelationshipType.Type;

export const PartOfSpeechTagType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ADJ"),
    Literal("ADP"),
    Literal("ADV"),
    Literal("AUX"),
    Literal("CONJ"),
    Literal("CCONJ"),
    Literal("DET"),
    Literal("INTJ"),
    Literal("NOUN"),
    Literal("NUM"),
    Literal("O"),
    Literal("PART"),
    Literal("PRON"),
    Literal("PROPN"),
    Literal("PUNCT"),
    Literal("SCONJ"),
    Literal("SYM"),
    Literal("VERB"),
  ]).annotate({ identifier: "PartOfSpeechTagType" }),
);

export type PartOfSpeechTagType = typeof PartOfSpeechTagType.Type;

export const TargetedSentimentEntityType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PERSON"),
      Literal("LOCATION"),
      Literal("ORGANIZATION"),
      Literal("FACILITY"),
      Literal("BRAND"),
      Literal("COMMERCIAL_ITEM"),
      Literal("MOVIE"),
      Literal("MUSIC"),
      Literal("BOOK"),
      Literal("SOFTWARE"),
      Literal("GAME"),
      Literal("PERSONAL_TITLE"),
      Literal("EVENT"),
      Literal("DATE"),
      Literal("QUANTITY"),
      Literal("ATTRIBUTE"),
      Literal("OTHER"),
    ]).annotate({ identifier: "TargetedSentimentEntityType" }),
);

export type TargetedSentimentEntityType =
  typeof TargetedSentimentEntityType.Type;

export const ToxicContentType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GRAPHIC"),
    Literal("HARASSMENT_OR_ABUSE"),
    Literal("HATE_SPEECH"),
    Literal("INSULT"),
    Literal("PROFANITY"),
    Literal("SEXUAL"),
    Literal("VIOLENCE_OR_THREAT"),
  ]).annotate({ identifier: "ToxicContentType" }),
);

export type ToxicContentType = typeof ToxicContentType.Type;

export const EntityTypesEvaluationMetrics = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Precision: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Recall: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      F1Score: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "EntityTypesEvaluationMetrics" }),
);

export type EntityTypesEvaluationMetrics =
  typeof EntityTypesEvaluationMetrics.Type;

export const BatchDetectDominantLanguageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TextList: Schema_Array(CustomerInputString)
        .annotate({ format: "password" })
        .check(isMinLength(1)),
    }),
  );

export type BatchDetectDominantLanguageRequest =
  typeof BatchDetectDominantLanguageRequest.Type;

export const DetectDominantLanguageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Text: CustomerInputString,
    }),
);

export type DetectDominantLanguageRequest =
  typeof DetectDominantLanguageRequest.Type;

export const TextSegment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: CustomerInputString,
  }).annotate({ identifier: "TextSegment" }),
);

export type TextSegment = typeof TextSegment.Type;

export const BatchSizeLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(String1),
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
    Struct({
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
  Struct({
    Index: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ErrorCode: optionalKey(String1),
    ErrorMessage: optionalKey(String1),
  }).annotate({ identifier: "BatchItemError" }),
);

export type BatchItemError = typeof BatchItemError.Type;

export const DocumentClass = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(String1),
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "DocumentClass" }),
);

export type DocumentClass = typeof DocumentClass.Type;

export const DocumentLabel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(String1),
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "DocumentLabel" }),
);

export type DocumentLabel = typeof DocumentLabel.Type;

export const DominantLanguage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LanguageCode: optionalKey(String1),
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DominantLanguage" }),
);

export type DominantLanguage = typeof DominantLanguage.Type;

export const KeyPhrase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Text: optionalKey(String1),
    BeginOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EndOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "KeyPhrase" }),
);

export type KeyPhrase = typeof KeyPhrase.Type;

export const ChildBlock = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChildBlockId: optionalKey(String1),
    BeginOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EndOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ChildBlock" }),
);

export type ChildBlock = typeof ChildBlock.Type;

export const BatchDetectEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TextList: Schema_Array(CustomerInputString)
      .annotate({ format: "password" })
      .check(isMinLength(1)),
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
  Struct({
    Text: String1,
    LanguageCode: LanguageCode,
  }),
);

export type ContainsPiiEntitiesRequest = typeof ContainsPiiEntitiesRequest.Type;

export const DetectKeyPhrasesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    TextList: Schema_Array(CustomerInputString)
      .annotate({ format: "password" })
      .check(isMinLength(1)),
    LanguageCode: SyntaxLanguageCode,
  }),
);

export type BatchDetectSyntaxRequest = typeof BatchDetectSyntaxRequest.Type;

export const DetectSyntaxRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: CustomerInputString,
    LanguageCode: SyntaxLanguageCode,
  }),
);

export type DetectSyntaxRequest = typeof DetectSyntaxRequest.Type;

export const DeleteFlywheelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlywheelArn: ComprehendFlywheelArn,
  }),
);

export type DeleteFlywheelRequest = typeof DeleteFlywheelRequest.Type;

export const DescribeFlywheelRequest = DeleteFlywheelRequest;

export type DescribeFlywheelRequest = typeof DescribeFlywheelRequest.Type;

export const StartFlywheelIterationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlywheelArn: ComprehendFlywheelArn,
      ClientRequestToken: optionalKey(ClientRequestTokenString),
    }),
);

export type StartFlywheelIterationRequest =
  typeof StartFlywheelIterationRequest.Type;

export const CreateDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatasetArn: optionalKey(ComprehendDatasetArn),
  }),
);

export type CreateDatasetResponse = typeof CreateDatasetResponse.Type;

export const DescribeDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatasetArn: ComprehendDatasetArn,
  }),
);

export type DescribeDatasetRequest = typeof DescribeDatasetRequest.Type;

export const CreateDocumentClassifierResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DocumentClassifierArn: optionalKey(DocumentClassifierArn),
    }),
  );

export type CreateDocumentClassifierResponse =
  typeof CreateDocumentClassifierResponse.Type;

export const DeleteDocumentClassifierRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    FlywheelArn: optionalKey(ComprehendFlywheelArn),
    ActiveModelArn: optionalKey(ComprehendModelArn),
  }),
);

export type CreateFlywheelResponse = typeof CreateFlywheelResponse.Type;

export const DescribeResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: ComprehendModelArn,
    }),
);

export type DescribeResourcePolicyRequest =
  typeof DescribeResourcePolicyRequest.Type;

export const ImportModelResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelArn: optionalKey(ComprehendModelArn),
  }),
);

export type ImportModelResponse = typeof ImportModelResponse.Type;

export const UpdateEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DesiredModelArn: optionalKey(ComprehendModelArn),
  }),
);

export type UpdateEndpointResponse = typeof UpdateEndpointResponse.Type;

export const CreateEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointArn: optionalKey(ComprehendEndpointArn),
    ModelArn: optionalKey(ComprehendModelArn),
  }),
);

export type CreateEndpointResponse = typeof CreateEndpointResponse.Type;

export const DeleteEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointArn: ComprehendEndpointArn,
  }),
);

export type DeleteEndpointRequest = typeof DeleteEndpointRequest.Type;

export const DescribeEndpointRequest = DeleteEndpointRequest;

export type DescribeEndpointRequest = typeof DescribeEndpointRequest.Type;

export const UpdateEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointArn: ComprehendEndpointArn,
    DesiredModelArn: optionalKey(ComprehendModelArn),
    DesiredInferenceUnits: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    DesiredDataAccessRoleArn: optionalKey(IamRoleArn),
    FlywheelArn: optionalKey(ComprehendFlywheelArn),
  }),
);

export type UpdateEndpointRequest = typeof UpdateEndpointRequest.Type;

export const CreateEntityRecognizerResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntityRecognizerArn: optionalKey(EntityRecognizerArn),
    }),
);

export type CreateEntityRecognizerResponse =
  typeof CreateEntityRecognizerResponse.Type;

export const DeleteEntityRecognizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      ResourceArn: ComprehendModelArn,
      PolicyRevisionId: optionalKey(PolicyRevisionId),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DescribeResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourcePolicy: optionalKey(Policy),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      PolicyRevisionId: optionalKey(PolicyRevisionId),
    }),
);

export type DescribeResourcePolicyResponse =
  typeof DescribeResourcePolicyResponse.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ComprehendModelArn,
    ResourcePolicy: Policy,
    PolicyRevisionId: optionalKey(PolicyRevisionId),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyRevisionId: optionalKey(PolicyRevisionId),
  }),
);

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const DescribeDocumentClassificationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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
    Struct({
      FlywheelArn: ComprehendFlywheelArn,
      FlywheelIterationId: FlywheelIterationId,
    }),
  );

export type DescribeFlywheelIterationRequest =
  typeof DescribeFlywheelIterationRequest.Type;

export const StartFlywheelIterationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlywheelArn: optionalKey(ComprehendFlywheelArn),
      FlywheelIterationId: optionalKey(FlywheelIterationId),
    }),
);

export type StartFlywheelIterationResponse =
  typeof StartFlywheelIterationResponse.Type;

export const DetectSentimentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sentiment: optionalKey(SentimentType),
    SentimentScore: optionalKey(SentimentScore),
  }).annotate({ format: "password" }),
);

export type DetectSentimentResponse = typeof DetectSentimentResponse.Type;

export const BatchDetectSentimentItemResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Index: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Sentiment: optionalKey(SentimentType),
      SentimentScore: optionalKey(SentimentScore),
    }).annotate({ identifier: "BatchDetectSentimentItemResult" }),
);

export type BatchDetectSentimentItemResult =
  typeof BatchDetectSentimentItemResult.Type;

export const MentionSentiment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sentiment: optionalKey(SentimentType),
    SentimentScore: optionalKey(SentimentScore),
  }).annotate({ identifier: "MentionSentiment" }),
);

export type MentionSentiment = typeof MentionSentiment.Type;

export const ListFlywheelIterationHistoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FlywheelArn: ComprehendFlywheelArn,
      Filter: optionalKey(FlywheelIterationFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    }),
  );

export type ListFlywheelIterationHistoryRequest =
  typeof ListFlywheelIterationHistoryRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ComprehendArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartDocumentClassificationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobStatus: optionalKey(JobStatus),
      DocumentClassifierArn: optionalKey(DocumentClassifierArn),
    }),
  );

export type StartDocumentClassificationJobResponse =
  typeof StartDocumentClassificationJobResponse.Type;

export const StartDominantLanguageDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobStatus: optionalKey(JobStatus),
    }),
  );

export type StartDominantLanguageDetectionJobResponse =
  typeof StartDominantLanguageDetectionJobResponse.Type;

export const StartEntitiesDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobStatus: optionalKey(JobStatus),
      EntityRecognizerArn: optionalKey(EntityRecognizerArn),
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
    Struct({
      JobId: optionalKey(JobId),
      JobStatus: optionalKey(JobStatus),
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
    Struct({
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      SubmitTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DocumentClassificationJobFilter" }),
);

export type DocumentClassificationJobFilter =
  typeof DocumentClassificationJobFilter.Type;

export const DominantLanguageDetectionJobFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      SubmitTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "DominantLanguageDetectionJobFilter" }),
  );

export type DominantLanguageDetectionJobFilter =
  typeof DominantLanguageDetectionJobFilter.Type;

export const EntitiesDetectionJobFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: optionalKey(JobName),
    JobStatus: optionalKey(JobStatus),
    SubmitTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EntitiesDetectionJobFilter" }),
);

export type EntitiesDetectionJobFilter = typeof EntitiesDetectionJobFilter.Type;

export const EventsDetectionJobFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: optionalKey(JobName),
    JobStatus: optionalKey(JobStatus),
    SubmitTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EventsDetectionJobFilter" }),
);

export type EventsDetectionJobFilter = typeof EventsDetectionJobFilter.Type;

export const KeyPhrasesDetectionJobFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      SubmitTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "KeyPhrasesDetectionJobFilter" }),
);

export type KeyPhrasesDetectionJobFilter =
  typeof KeyPhrasesDetectionJobFilter.Type;

export const PiiEntitiesDetectionJobFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      SubmitTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "PiiEntitiesDetectionJobFilter" }),
);

export type PiiEntitiesDetectionJobFilter =
  typeof PiiEntitiesDetectionJobFilter.Type;

export const SentimentDetectionJobFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      SubmitTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "SentimentDetectionJobFilter" }),
);

export type SentimentDetectionJobFilter =
  typeof SentimentDetectionJobFilter.Type;

export const TargetedSentimentDetectionJobFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      SubmitTimeBefore: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "TargetedSentimentDetectionJobFilter" }),
  );

export type TargetedSentimentDetectionJobFilter =
  typeof TargetedSentimentDetectionJobFilter.Type;

export const TopicsDetectionJobFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobName: optionalKey(JobName),
    JobStatus: optionalKey(JobStatus),
    SubmitTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TopicsDetectionJobFilter" }),
);

export type TopicsDetectionJobFilter = typeof TopicsDetectionJobFilter.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ComprehendArn,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const InvalidRequestDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Reason: optionalKey(InvalidRequestDetailReason),
  }).annotate({ identifier: "InvalidRequestDetail" }),
);

export type InvalidRequestDetail = typeof InvalidRequestDetail.Type;

export const DocumentReaderConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentReadAction: DocumentReadAction,
    DocumentReadMode: optionalKey(DocumentReadMode),
    FeatureTypes: optionalKey(
      Schema_Array(DocumentReadFeatureTypes).check(
        isMinLength(1),
        isMaxLength(2),
      ),
    ),
  }).annotate({ identifier: "DocumentReaderConfig" }),
);

export type DocumentReaderConfig = typeof DocumentReaderConfig.Type;

export const DocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Pages: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ExtractedCharacters: optionalKey(Schema_Array(ExtractedCharactersListItem)),
  }).annotate({ identifier: "DocumentMetadata" }),
);

export type DocumentMetadata = typeof DocumentMetadata.Type;

export const DocumentTypeListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Type: optionalKey(DocumentType),
  }).annotate({ identifier: "DocumentTypeListItem" }),
);

export type DocumentTypeListItem = typeof DocumentTypeListItem.Type;

export const ErrorsListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ErrorCode: optionalKey(PageBasedErrorCode),
    ErrorMessage: optionalKey(String1),
  }).annotate({ identifier: "ErrorsListItem" }),
);

export type ErrorsListItem = typeof ErrorsListItem.Type;

export const WarningsListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    WarnCode: optionalKey(PageBasedWarningCode),
    WarnMessage: optionalKey(String1),
  }).annotate({ identifier: "WarningsListItem" }),
);

export type WarningsListItem = typeof WarningsListItem.Type;

export const EntityLabel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(PiiEntityType),
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EntityLabel" }),
);

export type EntityLabel = typeof EntityLabel.Type;

export const PiiEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Type: optionalKey(PiiEntityType),
    BeginOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EndOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "PiiEntity" }),
);

export type PiiEntity = typeof PiiEntity.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const DocumentClassifierOutputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3Uri: optionalKey(S3Uri),
      KmsKeyId: optionalKey(KmsKeyId),
      FlywheelStatsS3Prefix: optionalKey(S3Uri),
    }).annotate({ identifier: "DocumentClassifierOutputDataConfig" }),
  );

export type DocumentClassifierOutputDataConfig =
  typeof DocumentClassifierOutputDataConfig.Type;

export const OutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: S3Uri,
    KmsKeyId: optionalKey(KmsKeyId),
  }).annotate({ identifier: "OutputDataConfig" }),
);

export type OutputDataConfig = typeof OutputDataConfig.Type;

export const DocumentClassifierDocuments = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      S3Uri: S3Uri,
      TestS3Uri: optionalKey(S3Uri),
    }).annotate({ identifier: "DocumentClassifierDocuments" }),
);

export type DocumentClassifierDocuments =
  typeof DocumentClassifierDocuments.Type;

export const EntityRecognizerAnnotations = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      S3Uri: S3Uri,
      TestS3Uri: optionalKey(S3Uri),
    }).annotate({ identifier: "EntityRecognizerAnnotations" }),
);

export type EntityRecognizerAnnotations =
  typeof EntityRecognizerAnnotations.Type;

export const EntityRecognizerEntityList = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: S3Uri,
  }).annotate({ identifier: "EntityRecognizerEntityList" }),
);

export type EntityRecognizerEntityList = typeof EntityRecognizerEntityList.Type;

export const EntityRecognizerOutputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FlywheelStatsS3Prefix: optionalKey(S3Uri),
    }).annotate({ identifier: "EntityRecognizerOutputDataConfig" }),
  );

export type EntityRecognizerOutputDataConfig =
  typeof EntityRecognizerOutputDataConfig.Type;

export const PiiOutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: S3Uri,
    KmsKeyId: optionalKey(KmsKeyId),
  }).annotate({ identifier: "PiiOutputDataConfig" }),
);

export type PiiOutputDataConfig = typeof PiiOutputDataConfig.Type;

export const DatasetEntityRecognizerAnnotations =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3Uri: S3Uri,
    }).annotate({ identifier: "DatasetEntityRecognizerAnnotations" }),
  );

export type DatasetEntityRecognizerAnnotations =
  typeof DatasetEntityRecognizerAnnotations.Type;

export const DatasetEntityRecognizerEntityList =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3Uri: S3Uri,
    }).annotate({ identifier: "DatasetEntityRecognizerEntityList" }),
  );

export type DatasetEntityRecognizerEntityList =
  typeof DatasetEntityRecognizerEntityList.Type;

export const DatasetDocumentClassifierInputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3Uri: S3Uri,
      LabelDelimiter: optionalKey(LabelDelimiter),
    }).annotate({ identifier: "DatasetDocumentClassifierInputDataConfig" }),
  );

export type DatasetDocumentClassifierInputDataConfig =
  typeof DatasetDocumentClassifierInputDataConfig.Type;

export const VpcConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecurityGroupIds: Schema_Array(SecurityGroupId).check(
      isMinLength(1),
      isMaxLength(5),
    ),
    Subnets: Schema_Array(SubnetId).check(isMinLength(1), isMaxLength(16)),
  }).annotate({ identifier: "VpcConfig" }),
);

export type VpcConfig = typeof VpcConfig.Type;

export const DatasetProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatasetArn: optionalKey(ComprehendDatasetArn),
    DatasetName: optionalKey(ComprehendArnName),
    DatasetType: optionalKey(DatasetType),
    DatasetS3Uri: optionalKey(S3Uri),
    Description: optionalKey(Description),
    Status: optionalKey(DatasetStatus),
    Message: optionalKey(Schema_String),
    NumberOfDocuments: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatasetProperties" }),
);

export type DatasetProperties = typeof DatasetProperties.Type;

export const DatasetFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(DatasetStatus),
    DatasetType: optionalKey(DatasetType),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DatasetFilter" }),
);

export type DatasetFilter = typeof DatasetFilter.Type;

export const DocumentClassifierSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentClassifierName: optionalKey(ComprehendArnName),
    NumberOfVersions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    LatestVersionCreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestVersionName: optionalKey(VersionName),
    LatestVersionStatus: optionalKey(ModelStatus),
  }).annotate({ identifier: "DocumentClassifierSummary" }),
);

export type DocumentClassifierSummary = typeof DocumentClassifierSummary.Type;

export const DocumentClassifierFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(ModelStatus),
    DocumentClassifierName: optionalKey(ComprehendArnName),
    SubmitTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "DocumentClassifierFilter" }),
);

export type DocumentClassifierFilter = typeof DocumentClassifierFilter.Type;

export const EntityRecognizerSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecognizerName: optionalKey(ComprehendArnName),
    NumberOfVersions: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    LatestVersionCreatedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestVersionName: optionalKey(VersionName),
    LatestVersionStatus: optionalKey(ModelStatus),
  }).annotate({ identifier: "EntityRecognizerSummary" }),
);

export type EntityRecognizerSummary = typeof EntityRecognizerSummary.Type;

export const EntityRecognizerFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(ModelStatus),
    RecognizerName: optionalKey(ComprehendArnName),
    SubmitTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EntityRecognizerFilter" }),
);

export type EntityRecognizerFilter = typeof EntityRecognizerFilter.Type;

export const EndpointProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointArn: optionalKey(ComprehendEndpointArn),
    Status: optionalKey(EndpointStatus),
    Message: optionalKey(Schema_String),
    ModelArn: optionalKey(ComprehendModelArn),
    DesiredModelArn: optionalKey(ComprehendModelArn),
    DesiredInferenceUnits: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    CurrentInferenceUnits: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DataAccessRoleArn: optionalKey(IamRoleArn),
    DesiredDataAccessRoleArn: optionalKey(IamRoleArn),
    FlywheelArn: optionalKey(ComprehendFlywheelArn),
  }).annotate({ identifier: "EndpointProperties" }),
);

export type EndpointProperties = typeof EndpointProperties.Type;

export const EndpointFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelArn: optionalKey(ComprehendModelArn),
    Status: optionalKey(EndpointStatus),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "EndpointFilter" }),
);

export type EndpointFilter = typeof EndpointFilter.Type;

export const FlywheelFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(FlywheelStatus),
    CreationTimeAfter: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTimeBefore: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "FlywheelFilter" }),
);

export type FlywheelFilter = typeof FlywheelFilter.Type;

export const FlywheelSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlywheelArn: optionalKey(ComprehendFlywheelArn),
    ActiveModelArn: optionalKey(ComprehendModelArn),
    DataLakeS3Uri: optionalKey(S3Uri),
    Status: optionalKey(FlywheelStatus),
    ModelType: optionalKey(ModelType),
    Message: optionalKey(Schema_String),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestFlywheelIteration: optionalKey(FlywheelIterationId),
  }).annotate({ identifier: "FlywheelSummary" }),
);

export type FlywheelSummary = typeof FlywheelSummary.Type;

export const FlywheelIterationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FlywheelArn: optionalKey(ComprehendFlywheelArn),
      FlywheelIterationId: optionalKey(FlywheelIterationId),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Status: optionalKey(FlywheelIterationStatus),
      Message: optionalKey(Schema_String),
      EvaluatedModelArn: optionalKey(ComprehendModelArn),
      EvaluatedModelMetrics: optionalKey(FlywheelModelEvaluationMetrics),
      TrainedModelArn: optionalKey(ComprehendModelArn),
      TrainedModelMetrics: optionalKey(FlywheelModelEvaluationMetrics),
      EvaluationManifestS3Prefix: optionalKey(S3Uri),
    }).annotate({ identifier: "FlywheelIterationProperties" }),
);

export type FlywheelIterationProperties =
  typeof FlywheelIterationProperties.Type;

export const EntityRecognizerDocuments = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: S3Uri,
    TestS3Uri: optionalKey(S3Uri),
    InputFormat: optionalKey(InputFormat),
  }).annotate({ identifier: "EntityRecognizerDocuments" }),
);

export type EntityRecognizerDocuments = typeof EntityRecognizerDocuments.Type;

export const DatasetEntityRecognizerDocuments =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      S3Uri: S3Uri,
      InputFormat: optionalKey(InputFormat),
    }).annotate({ identifier: "DatasetEntityRecognizerDocuments" }),
  );

export type DatasetEntityRecognizerDocuments =
  typeof DatasetEntityRecognizerDocuments.Type;

export const RedactionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PiiEntityTypes: optionalKey(Schema_Array(PiiEntityType)),
    MaskMode: optionalKey(PiiEntitiesDetectionMaskMode),
    MaskCharacter: optionalKey(MaskCharacter),
  }).annotate({ identifier: "RedactionConfig" }),
);

export type RedactionConfig = typeof RedactionConfig.Type;

export const DatasetAugmentedManifestsListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttributeNames: Schema_Array(AttributeNamesListItem),
      S3Uri: S3Uri,
      AnnotationDataS3Uri: optionalKey(S3Uri),
      SourceDocumentsS3Uri: optionalKey(S3Uri),
      DocumentType: optionalKey(AugmentedManifestsDocumentTypeFormat),
    }).annotate({ identifier: "DatasetAugmentedManifestsListItem" }),
  );

export type DatasetAugmentedManifestsListItem =
  typeof DatasetAugmentedManifestsListItem.Type;

export const AugmentedManifestsListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: S3Uri,
    Split: optionalKey(Split),
    AttributeNames: Schema_Array(AttributeNamesListItem),
    AnnotationDataS3Uri: optionalKey(S3Uri),
    SourceDocumentsS3Uri: optionalKey(S3Uri),
    DocumentType: optionalKey(AugmentedManifestsDocumentTypeFormat),
  }).annotate({ identifier: "AugmentedManifestsListItem" }),
);

export type AugmentedManifestsListItem = typeof AugmentedManifestsListItem.Type;

export const EntityTypesListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: EntityTypeName,
  }).annotate({ identifier: "EntityTypesListItem" }),
);

export type EntityTypesListItem = typeof EntityTypesListItem.Type;

export const DocumentClassificationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Mode: DocumentClassifierMode,
      Labels: optionalKey(
        Schema_Array(LabelListItem).check(isMinLength(0), isMaxLength(1000)),
      ),
    }).annotate({ identifier: "DocumentClassificationConfig" }),
);

export type DocumentClassificationConfig =
  typeof DocumentClassificationConfig.Type;

export const ClassifierMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumberOfLabels: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NumberOfTrainedDocuments: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NumberOfTestDocuments: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EvaluationMetrics: optionalKey(ClassifierEvaluationMetrics),
  }).annotate({ identifier: "ClassifierMetadata", format: "password" }),
);

export type ClassifierMetadata = typeof ClassifierMetadata.Type;

export const Geometry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BoundingBox: optionalKey(BoundingBox),
    Polygon: optionalKey(Schema_Array(Point)),
  }).annotate({ identifier: "Geometry" }),
);

export type Geometry = typeof Geometry.Type;

export const RelationshipsListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ids: optionalKey(Schema_Array(String1)),
    Type: optionalKey(RelationshipType),
  }).annotate({ identifier: "RelationshipsListItem" }),
);

export type RelationshipsListItem = typeof RelationshipsListItem.Type;

export const PartOfSpeechTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tag: optionalKey(PartOfSpeechTagType),
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "PartOfSpeechTag" }),
);

export type PartOfSpeechTag = typeof PartOfSpeechTag.Type;

export const ToxicContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(ToxicContentType),
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ToxicContent" }),
);

export type ToxicContent = typeof ToxicContent.Type;

export const EntityRecognizerMetadataEntityTypesListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: optionalKey(Schema_String),
      EvaluationMetrics: optionalKey(EntityTypesEvaluationMetrics),
      NumberOfTrainMentions: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
    }).annotate({ identifier: "EntityRecognizerMetadataEntityTypesListItem" }),
  );

export type EntityRecognizerMetadataEntityTypesListItem =
  typeof EntityRecognizerMetadataEntityTypesListItem.Type;

export const DetectToxicContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TextSegments: Schema_Array(TextSegment)
      .annotate({ format: "password" })
      .check(isMinLength(1)),
    LanguageCode: LanguageCode,
  }),
);

export type DetectToxicContentRequest = typeof DetectToxicContentRequest.Type;

export const DetectDominantLanguageResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Languages: optionalKey(Schema_Array(DominantLanguage)),
    }).annotate({ format: "password" }),
);

export type DetectDominantLanguageResponse =
  typeof DetectDominantLanguageResponse.Type;

export const BatchDetectDominantLanguageItemResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Index: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Languages: optionalKey(Schema_Array(DominantLanguage)),
    }).annotate({ identifier: "BatchDetectDominantLanguageItemResult" }),
  );

export type BatchDetectDominantLanguageItemResult =
  typeof BatchDetectDominantLanguageItemResult.Type;

export const DetectKeyPhrasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyPhrases: optionalKey(Schema_Array(KeyPhrase)),
  }).annotate({ format: "password" }),
);

export type DetectKeyPhrasesResponse = typeof DetectKeyPhrasesResponse.Type;

export const BatchDetectKeyPhrasesItemResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Index: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      KeyPhrases: optionalKey(Schema_Array(KeyPhrase)),
    }).annotate({ identifier: "BatchDetectKeyPhrasesItemResult" }),
);

export type BatchDetectKeyPhrasesItemResult =
  typeof BatchDetectKeyPhrasesItemResult.Type;

export const BlockReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlockId: optionalKey(String1),
    BeginOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EndOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ChildBlocks: optionalKey(Schema_Array(ChildBlock)),
  }).annotate({ identifier: "BlockReference" }),
);

export type BlockReference = typeof BlockReference.Type;

export const BatchDetectSentimentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResultList: Schema_Array(BatchDetectSentimentItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
);

export type BatchDetectSentimentResponse =
  typeof BatchDetectSentimentResponse.Type;

export const TargetedSentimentMention = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    GroupScore: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Text: optionalKey(String1),
    Type: optionalKey(TargetedSentimentEntityType),
    MentionSentiment: optionalKey(MentionSentiment),
    BeginOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EndOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "TargetedSentimentMention" }),
);

export type TargetedSentimentMention = typeof TargetedSentimentMention.Type;

export const ListDocumentClassificationJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filter: optionalKey(DocumentClassificationJobFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      Filter: optionalKey(DominantLanguageDetectionJobFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      Filter: optionalKey(EntitiesDetectionJobFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      Filter: optionalKey(EventsDetectionJobFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      Filter: optionalKey(KeyPhrasesDetectionJobFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      Filter: optionalKey(PiiEntitiesDetectionJobFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      Filter: optionalKey(SentimentDetectionJobFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      Filter: optionalKey(TargetedSentimentDetectionJobFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      Filter: optionalKey(TopicsDetectionJobFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    }),
);

export type ListTopicsDetectionJobsRequest =
  typeof ListTopicsDetectionJobsRequest.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(String1),
    Reason: optionalKey(InvalidRequestReason),
    Detail: optionalKey(InvalidRequestDetail),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ClassifyDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: optionalKey(CustomerInputString),
    EndpointArn: DocumentClassifierEndpointArn,
    Bytes: optionalKey(SemiStructuredDocumentBlob),
    DocumentReaderConfig: optionalKey(DocumentReaderConfig),
  }),
);

export type ClassifyDocumentRequest = typeof ClassifyDocumentRequest.Type;

export const DetectEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: optionalKey(CustomerInputString),
    LanguageCode: optionalKey(LanguageCode),
    EndpointArn: optionalKey(EntityRecognizerEndpointArn),
    Bytes: optionalKey(SemiStructuredDocumentBlob),
    DocumentReaderConfig: optionalKey(DocumentReaderConfig),
  }),
);

export type DetectEntitiesRequest = typeof DetectEntitiesRequest.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: S3Uri,
    InputFormat: optionalKey(InputFormat),
    DocumentReaderConfig: optionalKey(DocumentReaderConfig),
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const ClassifyDocumentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Classes: optionalKey(Schema_Array(DocumentClass)),
    Labels: optionalKey(Schema_Array(DocumentLabel)),
    DocumentMetadata: optionalKey(DocumentMetadata),
    DocumentType: optionalKey(Schema_Array(DocumentTypeListItem)),
    Errors: optionalKey(Schema_Array(ErrorsListItem)),
    Warnings: optionalKey(Schema_Array(WarningsListItem)),
  }).annotate({ format: "password" }),
);

export type ClassifyDocumentResponse = typeof ClassifyDocumentResponse.Type;

export const ContainsPiiEntitiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Labels: optionalKey(Schema_Array(EntityLabel)),
    }),
);

export type ContainsPiiEntitiesResponse =
  typeof ContainsPiiEntitiesResponse.Type;

export const DetectPiiEntitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entities: optionalKey(Schema_Array(PiiEntity)),
  }),
);

export type DetectPiiEntitiesResponse = typeof DetectPiiEntitiesResponse.Type;

export const CreateEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointName: ComprehendEndpointName,
    ModelArn: optionalKey(ComprehendModelArn),
    DesiredInferenceUnits: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    ClientRequestToken: optionalKey(ClientRequestTokenString),
    Tags: optionalKey(Schema_Array(Tag)),
    DataAccessRoleArn: optionalKey(IamRoleArn),
    FlywheelArn: optionalKey(ComprehendFlywheelArn),
  }),
);

export type CreateEndpointRequest = typeof CreateEndpointRequest.Type;

export const ImportModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceModelArn: ComprehendModelArn,
    ModelName: optionalKey(ComprehendArnName),
    VersionName: optionalKey(VersionName),
    ModelKmsKeyId: optionalKey(KmsKeyId),
    DataAccessRoleArn: optionalKey(IamRoleArn),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type ImportModelRequest = typeof ImportModelRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: optionalKey(ComprehendArn),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: ComprehendArn,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DataSecurityConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelKmsKeyId: optionalKey(KmsKeyId),
    VolumeKmsKeyId: optionalKey(KmsKeyId),
    DataLakeKmsKeyId: optionalKey(KmsKeyId),
    VpcConfig: optionalKey(VpcConfig),
  }).annotate({ identifier: "DataSecurityConfig" }),
);

export type DataSecurityConfig = typeof DataSecurityConfig.Type;

export const UpdateDataSecurityConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelKmsKeyId: optionalKey(KmsKeyId),
    VolumeKmsKeyId: optionalKey(KmsKeyId),
    VpcConfig: optionalKey(VpcConfig),
  }).annotate({ identifier: "UpdateDataSecurityConfig" }),
);

export type UpdateDataSecurityConfig = typeof UpdateDataSecurityConfig.Type;

export const DescribeDatasetResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatasetProperties: optionalKey(DatasetProperties),
  }),
);

export type DescribeDatasetResponse = typeof DescribeDatasetResponse.Type;

export const ListDatasetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DatasetPropertiesList: optionalKey(Schema_Array(DatasetProperties)),
    NextToken: optionalKey(String1),
  }),
);

export type ListDatasetsResponse = typeof ListDatasetsResponse.Type;

export const ListDatasetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlywheelArn: optionalKey(ComprehendFlywheelArn),
    Filter: optionalKey(DatasetFilter),
    NextToken: optionalKey(String1),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  }),
);

export type ListDatasetsRequest = typeof ListDatasetsRequest.Type;

export const ListDocumentClassifierSummariesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DocumentClassifierSummariesList: optionalKey(
        Schema_Array(DocumentClassifierSummary),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListDocumentClassifierSummariesResponse =
  typeof ListDocumentClassifierSummariesResponse.Type;

export const ListDocumentClassifiersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filter: optionalKey(DocumentClassifierFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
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
    Struct({
      EntityRecognizerSummariesList: optionalKey(
        Schema_Array(EntityRecognizerSummary),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListEntityRecognizerSummariesResponse =
  typeof ListEntityRecognizerSummariesResponse.Type;

export const ListEntityRecognizersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filter: optionalKey(EntityRecognizerFilter),
      NextToken: optionalKey(String1),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    }),
);

export type ListEntityRecognizersRequest =
  typeof ListEntityRecognizersRequest.Type;

export const DescribeEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointProperties: optionalKey(EndpointProperties),
  }),
);

export type DescribeEndpointResponse = typeof DescribeEndpointResponse.Type;

export const ListEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EndpointPropertiesList: optionalKey(Schema_Array(EndpointProperties)),
    NextToken: optionalKey(String1),
  }),
);

export type ListEndpointsResponse = typeof ListEndpointsResponse.Type;

export const ListEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filter: optionalKey(EndpointFilter),
    NextToken: optionalKey(String1),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  }),
);

export type ListEndpointsRequest = typeof ListEndpointsRequest.Type;

export const ListFlywheelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filter: optionalKey(FlywheelFilter),
    NextToken: optionalKey(String1),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
  }),
);

export type ListFlywheelsRequest = typeof ListFlywheelsRequest.Type;

export const ListFlywheelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlywheelSummaryList: optionalKey(Schema_Array(FlywheelSummary)),
    NextToken: optionalKey(String1),
  }),
);

export type ListFlywheelsResponse = typeof ListFlywheelsResponse.Type;

export const DescribeFlywheelIterationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FlywheelIterationProperties: optionalKey(FlywheelIterationProperties),
    }),
  );

export type DescribeFlywheelIterationResponse =
  typeof DescribeFlywheelIterationResponse.Type;

export const ListFlywheelIterationHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FlywheelIterationPropertiesList: optionalKey(
        Schema_Array(FlywheelIterationProperties),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListFlywheelIterationHistoryResponse =
  typeof ListFlywheelIterationHistoryResponse.Type;

export const DatasetEntityRecognizerInputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Annotations: optionalKey(DatasetEntityRecognizerAnnotations),
      Documents: DatasetEntityRecognizerDocuments,
      EntityList: optionalKey(DatasetEntityRecognizerEntityList),
    }).annotate({ identifier: "DatasetEntityRecognizerInputDataConfig" }),
  );

export type DatasetEntityRecognizerInputDataConfig =
  typeof DatasetEntityRecognizerInputDataConfig.Type;

export const DocumentClassifierInputDataConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DataFormat: optionalKey(DocumentClassifierDataFormat),
      S3Uri: optionalKey(S3Uri),
      TestS3Uri: optionalKey(S3Uri),
      LabelDelimiter: optionalKey(LabelDelimiter),
      AugmentedManifests: optionalKey(Schema_Array(AugmentedManifestsListItem)),
      DocumentType: optionalKey(DocumentClassifierDocumentTypeFormat),
      Documents: optionalKey(DocumentClassifierDocuments),
      DocumentReaderConfig: optionalKey(DocumentReaderConfig),
    }).annotate({ identifier: "DocumentClassifierInputDataConfig" }),
  );

export type DocumentClassifierInputDataConfig =
  typeof DocumentClassifierInputDataConfig.Type;

export const EntityRecognizerInputDataConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DataFormat: optionalKey(EntityRecognizerDataFormat),
      EntityTypes: Schema_Array(EntityTypesListItem),
      Documents: optionalKey(EntityRecognizerDocuments),
      Annotations: optionalKey(EntityRecognizerAnnotations),
      EntityList: optionalKey(EntityRecognizerEntityList),
      AugmentedManifests: optionalKey(Schema_Array(AugmentedManifestsListItem)),
    }).annotate({ identifier: "EntityRecognizerInputDataConfig" }),
);

export type EntityRecognizerInputDataConfig =
  typeof EntityRecognizerInputDataConfig.Type;

export const EntityRecognitionConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityTypes: Schema_Array(EntityTypesListItem),
  }).annotate({ identifier: "EntityRecognitionConfig" }),
);

export type EntityRecognitionConfig = typeof EntityRecognitionConfig.Type;

export const Block = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(String1),
    BlockType: optionalKey(BlockType),
    Text: optionalKey(String1),
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Geometry: optionalKey(Geometry),
    Relationships: optionalKey(Schema_Array(RelationshipsListItem)),
  }).annotate({ identifier: "Block" }),
);

export type Block = typeof Block.Type;

export const SyntaxToken = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TokenId: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Text: optionalKey(String1),
    BeginOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EndOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    PartOfSpeech: optionalKey(PartOfSpeechTag),
  }).annotate({ identifier: "SyntaxToken" }),
);

export type SyntaxToken = typeof SyntaxToken.Type;

export const ToxicLabels = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Labels: optionalKey(Schema_Array(ToxicContent)),
    Toxicity: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ToxicLabels" }),
);

export type ToxicLabels = typeof ToxicLabels.Type;

export const EntityRecognizerMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NumberOfTrainedDocuments: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NumberOfTestDocuments: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EvaluationMetrics: optionalKey(EntityRecognizerEvaluationMetrics),
    EntityTypes: optionalKey(
      Schema_Array(EntityRecognizerMetadataEntityTypesListItem),
    ),
  }).annotate({ identifier: "EntityRecognizerMetadata", format: "password" }),
);

export type EntityRecognizerMetadata = typeof EntityRecognizerMetadata.Type;

export const BatchDetectDominantLanguageResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResultList: Schema_Array(BatchDetectDominantLanguageItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
  );

export type BatchDetectDominantLanguageResponse =
  typeof BatchDetectDominantLanguageResponse.Type;

export const BatchDetectKeyPhrasesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResultList: Schema_Array(BatchDetectKeyPhrasesItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
);

export type BatchDetectKeyPhrasesResponse =
  typeof BatchDetectKeyPhrasesResponse.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Score: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Type: optionalKey(EntityType),
    Text: optionalKey(String1),
    BeginOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    EndOffset: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    BlockReferences: optionalKey(Schema_Array(BlockReference)),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const TargetedSentimentEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DescriptiveMentionIndex: optionalKey(
      Schema_Array(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    ),
    Mentions: optionalKey(Schema_Array(TargetedSentimentMention)),
  }).annotate({ identifier: "TargetedSentimentEntity" }),
);

export type TargetedSentimentEntity = typeof TargetedSentimentEntity.Type;

export const StartDocumentClassificationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobName: optionalKey(JobName),
      DocumentClassifierArn: optionalKey(DocumentClassifierArn),
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      ClientRequestToken: optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      Tags: optionalKey(Schema_Array(Tag)),
      FlywheelArn: optionalKey(ComprehendFlywheelArn),
    }),
  );

export type StartDocumentClassificationJobRequest =
  typeof StartDocumentClassificationJobRequest.Type;

export const StartDominantLanguageDetectionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: optionalKey(JobName),
      ClientRequestToken: optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type StartDominantLanguageDetectionJobRequest =
  typeof StartDominantLanguageDetectionJobRequest.Type;

export const StartEntitiesDetectionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: optionalKey(JobName),
      EntityRecognizerArn: optionalKey(EntityRecognizerArn),
      LanguageCode: LanguageCode,
      ClientRequestToken: optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      Tags: optionalKey(Schema_Array(Tag)),
      FlywheelArn: optionalKey(ComprehendFlywheelArn),
    }),
  );

export type StartEntitiesDetectionJobRequest =
  typeof StartEntitiesDetectionJobRequest.Type;

export const StartEventsDetectionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: optionalKey(JobName),
      LanguageCode: LanguageCode,
      ClientRequestToken: optionalKey(ClientRequestTokenString),
      TargetEventTypes: Schema_Array(EventTypeString).check(isMinLength(1)),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type StartEventsDetectionJobRequest =
  typeof StartEventsDetectionJobRequest.Type;

export const StartKeyPhrasesDetectionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: optionalKey(JobName),
      LanguageCode: LanguageCode,
      ClientRequestToken: optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type StartKeyPhrasesDetectionJobRequest =
  typeof StartKeyPhrasesDetectionJobRequest.Type;

export const StartPiiEntitiesDetectionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      Mode: PiiEntitiesDetectionMode,
      RedactionConfig: optionalKey(RedactionConfig),
      DataAccessRoleArn: IamRoleArn,
      JobName: optionalKey(JobName),
      LanguageCode: LanguageCode,
      ClientRequestToken: optionalKey(ClientRequestTokenString),
      Tags: optionalKey(Schema_Array(Tag)),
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
    Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: optionalKey(JobName),
      NumberOfTopics: optionalKey(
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
      ClientRequestToken: optionalKey(ClientRequestTokenString),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type StartTopicsDetectionJobRequest =
  typeof StartTopicsDetectionJobRequest.Type;

export const DocumentClassificationJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DocumentClassifierArn: optionalKey(DocumentClassifierArn),
      InputDataConfig: optionalKey(InputDataConfig),
      OutputDataConfig: optionalKey(OutputDataConfig),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      FlywheelArn: optionalKey(ComprehendFlywheelArn),
    }).annotate({ identifier: "DocumentClassificationJobProperties" }),
  );

export type DocumentClassificationJobProperties =
  typeof DocumentClassificationJobProperties.Type;

export const DominantLanguageDetectionJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: optionalKey(InputDataConfig),
      OutputDataConfig: optionalKey(OutputDataConfig),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
    }).annotate({ identifier: "DominantLanguageDetectionJobProperties" }),
  );

export type DominantLanguageDetectionJobProperties =
  typeof DominantLanguageDetectionJobProperties.Type;

export const EntitiesDetectionJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EntityRecognizerArn: optionalKey(EntityRecognizerArn),
      InputDataConfig: optionalKey(InputDataConfig),
      OutputDataConfig: optionalKey(OutputDataConfig),
      LanguageCode: optionalKey(LanguageCode),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      FlywheelArn: optionalKey(ComprehendFlywheelArn),
    }).annotate({ identifier: "EntitiesDetectionJobProperties" }),
);

export type EntitiesDetectionJobProperties =
  typeof EntitiesDetectionJobProperties.Type;

export const EventsDetectionJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: optionalKey(InputDataConfig),
      OutputDataConfig: optionalKey(OutputDataConfig),
      LanguageCode: optionalKey(LanguageCode),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      TargetEventTypes: optionalKey(
        Schema_Array(EventTypeString).check(isMinLength(1)),
      ),
    }).annotate({ identifier: "EventsDetectionJobProperties" }),
);

export type EventsDetectionJobProperties =
  typeof EventsDetectionJobProperties.Type;

export const KeyPhrasesDetectionJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: optionalKey(InputDataConfig),
      OutputDataConfig: optionalKey(OutputDataConfig),
      LanguageCode: optionalKey(LanguageCode),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
    }).annotate({ identifier: "KeyPhrasesDetectionJobProperties" }),
  );

export type KeyPhrasesDetectionJobProperties =
  typeof KeyPhrasesDetectionJobProperties.Type;

export const PiiEntitiesDetectionJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: optionalKey(InputDataConfig),
      OutputDataConfig: optionalKey(PiiOutputDataConfig),
      RedactionConfig: optionalKey(RedactionConfig),
      LanguageCode: optionalKey(LanguageCode),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      Mode: optionalKey(PiiEntitiesDetectionMode),
    }).annotate({ identifier: "PiiEntitiesDetectionJobProperties" }),
  );

export type PiiEntitiesDetectionJobProperties =
  typeof PiiEntitiesDetectionJobProperties.Type;

export const SentimentDetectionJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: optionalKey(InputDataConfig),
      OutputDataConfig: optionalKey(OutputDataConfig),
      LanguageCode: optionalKey(LanguageCode),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
    }).annotate({ identifier: "SentimentDetectionJobProperties" }),
);

export type SentimentDetectionJobProperties =
  typeof SentimentDetectionJobProperties.Type;

export const TargetedSentimentDetectionJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: optionalKey(InputDataConfig),
      OutputDataConfig: optionalKey(OutputDataConfig),
      LanguageCode: optionalKey(LanguageCode),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
    }).annotate({ identifier: "TargetedSentimentDetectionJobProperties" }),
  );

export type TargetedSentimentDetectionJobProperties =
  typeof TargetedSentimentDetectionJobProperties.Type;

export const TopicsDetectionJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: optionalKey(JobId),
      JobArn: optionalKey(ComprehendArn),
      JobName: optionalKey(JobName),
      JobStatus: optionalKey(JobStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: optionalKey(InputDataConfig),
      OutputDataConfig: optionalKey(OutputDataConfig),
      NumberOfTopics: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
    }).annotate({ identifier: "TopicsDetectionJobProperties" }),
);

export type TopicsDetectionJobProperties =
  typeof TopicsDetectionJobProperties.Type;

export const UpdateFlywheelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlywheelArn: ComprehendFlywheelArn,
    ActiveModelArn: optionalKey(ComprehendModelArn),
    DataAccessRoleArn: optionalKey(IamRoleArn),
    DataSecurityConfig: optionalKey(UpdateDataSecurityConfig),
  }),
);

export type UpdateFlywheelRequest = typeof UpdateFlywheelRequest.Type;

export const DatasetInputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AugmentedManifests: optionalKey(
      Schema_Array(DatasetAugmentedManifestsListItem),
    ),
    DataFormat: optionalKey(DatasetDataFormat),
    DocumentClassifierInputDataConfig: optionalKey(
      DatasetDocumentClassifierInputDataConfig,
    ),
    EntityRecognizerInputDataConfig: optionalKey(
      DatasetEntityRecognizerInputDataConfig,
    ),
  }).annotate({ identifier: "DatasetInputDataConfig" }),
);

export type DatasetInputDataConfig = typeof DatasetInputDataConfig.Type;

export const CreateDocumentClassifierRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DocumentClassifierName: ComprehendArnName,
      VersionName: optionalKey(VersionName),
      DataAccessRoleArn: IamRoleArn,
      Tags: optionalKey(Schema_Array(Tag)),
      InputDataConfig: DocumentClassifierInputDataConfig,
      OutputDataConfig: optionalKey(DocumentClassifierOutputDataConfig),
      ClientRequestToken: optionalKey(ClientRequestTokenString),
      LanguageCode: LanguageCode,
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      Mode: optionalKey(DocumentClassifierMode),
      ModelKmsKeyId: optionalKey(KmsKeyId),
      ModelPolicy: optionalKey(Policy),
    }),
);

export type CreateDocumentClassifierRequest =
  typeof CreateDocumentClassifierRequest.Type;

export const DocumentClassifierProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DocumentClassifierArn: optionalKey(DocumentClassifierArn),
      LanguageCode: optionalKey(LanguageCode),
      Status: optionalKey(ModelStatus),
      Message: optionalKey(Schema_String),
      SubmitTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingStartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      TrainingEndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: optionalKey(DocumentClassifierInputDataConfig),
      OutputDataConfig: optionalKey(DocumentClassifierOutputDataConfig),
      ClassifierMetadata: optionalKey(ClassifierMetadata),
      DataAccessRoleArn: optionalKey(IamRoleArn),
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      Mode: optionalKey(DocumentClassifierMode),
      ModelKmsKeyId: optionalKey(KmsKeyId),
      VersionName: optionalKey(VersionName),
      SourceModelArn: optionalKey(DocumentClassifierArn),
      FlywheelArn: optionalKey(ComprehendFlywheelArn),
    }).annotate({ identifier: "DocumentClassifierProperties" }),
);

export type DocumentClassifierProperties =
  typeof DocumentClassifierProperties.Type;

export const CreateEntityRecognizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecognizerName: ComprehendArnName,
      VersionName: optionalKey(VersionName),
      DataAccessRoleArn: IamRoleArn,
      Tags: optionalKey(Schema_Array(Tag)),
      InputDataConfig: EntityRecognizerInputDataConfig,
      ClientRequestToken: optionalKey(ClientRequestTokenString),
      LanguageCode: LanguageCode,
      VolumeKmsKeyId: optionalKey(KmsKeyId),
      VpcConfig: optionalKey(VpcConfig),
      ModelKmsKeyId: optionalKey(KmsKeyId),
      ModelPolicy: optionalKey(Policy),
    }),
);

export type CreateEntityRecognizerRequest =
  typeof CreateEntityRecognizerRequest.Type;

export const TaskConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LanguageCode: LanguageCode,
    DocumentClassificationConfig: optionalKey(DocumentClassificationConfig),
    EntityRecognitionConfig: optionalKey(EntityRecognitionConfig),
  }).annotate({ identifier: "TaskConfig" }),
);

export type TaskConfig = typeof TaskConfig.Type;

export const DetectSyntaxResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SyntaxTokens: optionalKey(Schema_Array(SyntaxToken)),
  }).annotate({ format: "password" }),
);

export type DetectSyntaxResponse = typeof DetectSyntaxResponse.Type;

export const BatchDetectSyntaxItemResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Index: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      SyntaxTokens: optionalKey(Schema_Array(SyntaxToken)),
    }).annotate({ identifier: "BatchDetectSyntaxItemResult" }),
);

export type BatchDetectSyntaxItemResult =
  typeof BatchDetectSyntaxItemResult.Type;

export const DetectToxicContentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResultList: optionalKey(Schema_Array(ToxicLabels)),
  }),
);

export type DetectToxicContentResponse = typeof DetectToxicContentResponse.Type;

export const EntityRecognizerProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityRecognizerArn: optionalKey(EntityRecognizerArn),
    LanguageCode: optionalKey(LanguageCode),
    Status: optionalKey(ModelStatus),
    Message: optionalKey(Schema_String),
    SubmitTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TrainingStartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    TrainingEndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    InputDataConfig: optionalKey(EntityRecognizerInputDataConfig),
    RecognizerMetadata: optionalKey(EntityRecognizerMetadata),
    DataAccessRoleArn: optionalKey(IamRoleArn),
    VolumeKmsKeyId: optionalKey(KmsKeyId),
    VpcConfig: optionalKey(VpcConfig),
    ModelKmsKeyId: optionalKey(KmsKeyId),
    VersionName: optionalKey(VersionName),
    SourceModelArn: optionalKey(EntityRecognizerArn),
    FlywheelArn: optionalKey(ComprehendFlywheelArn),
    OutputDataConfig: optionalKey(EntityRecognizerOutputDataConfig),
  }).annotate({ identifier: "EntityRecognizerProperties" }),
);

export type EntityRecognizerProperties = typeof EntityRecognizerProperties.Type;

export const DetectEntitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Entities: optionalKey(Schema_Array(Entity)),
    DocumentMetadata: optionalKey(DocumentMetadata),
    DocumentType: optionalKey(Schema_Array(DocumentTypeListItem)),
    Blocks: optionalKey(Schema_Array(Block)),
    Errors: optionalKey(Schema_Array(ErrorsListItem)),
  }).annotate({ format: "password" }),
);

export type DetectEntitiesResponse = typeof DetectEntitiesResponse.Type;

export const BatchDetectEntitiesItemResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Index: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Entities: optionalKey(Schema_Array(Entity)),
    }).annotate({ identifier: "BatchDetectEntitiesItemResult" }),
);

export type BatchDetectEntitiesItemResult =
  typeof BatchDetectEntitiesItemResult.Type;

export const DetectTargetedSentimentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Entities: optionalKey(Schema_Array(TargetedSentimentEntity)),
    }).annotate({ format: "password" }),
);

export type DetectTargetedSentimentResponse =
  typeof DetectTargetedSentimentResponse.Type;

export const BatchDetectTargetedSentimentItemResult =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Index: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Entities: optionalKey(Schema_Array(TargetedSentimentEntity)),
    }).annotate({ identifier: "BatchDetectTargetedSentimentItemResult" }),
  );

export type BatchDetectTargetedSentimentItemResult =
  typeof BatchDetectTargetedSentimentItemResult.Type;

export const DescribeDocumentClassificationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DocumentClassificationJobProperties: optionalKey(
        DocumentClassificationJobProperties,
      ),
    }),
  );

export type DescribeDocumentClassificationJobResponse =
  typeof DescribeDocumentClassificationJobResponse.Type;

export const ListDocumentClassificationJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DocumentClassificationJobPropertiesList: optionalKey(
        Schema_Array(DocumentClassificationJobProperties),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListDocumentClassificationJobsResponse =
  typeof ListDocumentClassificationJobsResponse.Type;

export const DescribeDominantLanguageDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DominantLanguageDetectionJobProperties: optionalKey(
        DominantLanguageDetectionJobProperties,
      ),
    }),
  );

export type DescribeDominantLanguageDetectionJobResponse =
  typeof DescribeDominantLanguageDetectionJobResponse.Type;

export const ListDominantLanguageDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DominantLanguageDetectionJobPropertiesList: optionalKey(
        Schema_Array(DominantLanguageDetectionJobProperties),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListDominantLanguageDetectionJobsResponse =
  typeof ListDominantLanguageDetectionJobsResponse.Type;

export const DescribeEntitiesDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EntitiesDetectionJobProperties: optionalKey(
        EntitiesDetectionJobProperties,
      ),
    }),
  );

export type DescribeEntitiesDetectionJobResponse =
  typeof DescribeEntitiesDetectionJobResponse.Type;

export const ListEntitiesDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EntitiesDetectionJobPropertiesList: optionalKey(
        Schema_Array(EntitiesDetectionJobProperties),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListEntitiesDetectionJobsResponse =
  typeof ListEntitiesDetectionJobsResponse.Type;

export const DescribeEventsDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventsDetectionJobProperties: optionalKey(EventsDetectionJobProperties),
    }),
  );

export type DescribeEventsDetectionJobResponse =
  typeof DescribeEventsDetectionJobResponse.Type;

export const ListEventsDetectionJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EventsDetectionJobPropertiesList: optionalKey(
        Schema_Array(EventsDetectionJobProperties),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type ListEventsDetectionJobsResponse =
  typeof ListEventsDetectionJobsResponse.Type;

export const DescribeKeyPhrasesDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyPhrasesDetectionJobProperties: optionalKey(
        KeyPhrasesDetectionJobProperties,
      ),
    }),
  );

export type DescribeKeyPhrasesDetectionJobResponse =
  typeof DescribeKeyPhrasesDetectionJobResponse.Type;

export const ListKeyPhrasesDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyPhrasesDetectionJobPropertiesList: optionalKey(
        Schema_Array(KeyPhrasesDetectionJobProperties),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListKeyPhrasesDetectionJobsResponse =
  typeof ListKeyPhrasesDetectionJobsResponse.Type;

export const DescribePiiEntitiesDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PiiEntitiesDetectionJobProperties: optionalKey(
        PiiEntitiesDetectionJobProperties,
      ),
    }),
  );

export type DescribePiiEntitiesDetectionJobResponse =
  typeof DescribePiiEntitiesDetectionJobResponse.Type;

export const ListPiiEntitiesDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PiiEntitiesDetectionJobPropertiesList: optionalKey(
        Schema_Array(PiiEntitiesDetectionJobProperties),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListPiiEntitiesDetectionJobsResponse =
  typeof ListPiiEntitiesDetectionJobsResponse.Type;

export const DescribeSentimentDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SentimentDetectionJobProperties: optionalKey(
        SentimentDetectionJobProperties,
      ),
    }),
  );

export type DescribeSentimentDetectionJobResponse =
  typeof DescribeSentimentDetectionJobResponse.Type;

export const ListSentimentDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SentimentDetectionJobPropertiesList: optionalKey(
        Schema_Array(SentimentDetectionJobProperties),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListSentimentDetectionJobsResponse =
  typeof ListSentimentDetectionJobsResponse.Type;

export const DescribeTargetedSentimentDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TargetedSentimentDetectionJobProperties: optionalKey(
        TargetedSentimentDetectionJobProperties,
      ),
    }),
  );

export type DescribeTargetedSentimentDetectionJobResponse =
  typeof DescribeTargetedSentimentDetectionJobResponse.Type;

export const ListTargetedSentimentDetectionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TargetedSentimentDetectionJobPropertiesList: optionalKey(
        Schema_Array(TargetedSentimentDetectionJobProperties),
      ),
      NextToken: optionalKey(String1),
    }),
  );

export type ListTargetedSentimentDetectionJobsResponse =
  typeof ListTargetedSentimentDetectionJobsResponse.Type;

export const DescribeTopicsDetectionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicsDetectionJobProperties: optionalKey(TopicsDetectionJobProperties),
    }),
  );

export type DescribeTopicsDetectionJobResponse =
  typeof DescribeTopicsDetectionJobResponse.Type;

export const ListTopicsDetectionJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TopicsDetectionJobPropertiesList: optionalKey(
        Schema_Array(TopicsDetectionJobProperties),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type ListTopicsDetectionJobsResponse =
  typeof ListTopicsDetectionJobsResponse.Type;

export const CreateDatasetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlywheelArn: ComprehendFlywheelArn,
    DatasetName: ComprehendArnName,
    DatasetType: optionalKey(DatasetType),
    Description: optionalKey(Description),
    InputDataConfig: DatasetInputDataConfig,
    ClientRequestToken: optionalKey(ClientRequestTokenString),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateDatasetRequest = typeof CreateDatasetRequest.Type;

export const DescribeDocumentClassifierResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DocumentClassifierProperties: optionalKey(DocumentClassifierProperties),
    }),
  );

export type DescribeDocumentClassifierResponse =
  typeof DescribeDocumentClassifierResponse.Type;

export const ListDocumentClassifiersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DocumentClassifierPropertiesList: optionalKey(
        Schema_Array(DocumentClassifierProperties),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type ListDocumentClassifiersResponse =
  typeof ListDocumentClassifiersResponse.Type;

export const CreateFlywheelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlywheelName: ComprehendArnName,
    ActiveModelArn: optionalKey(ComprehendModelArn),
    DataAccessRoleArn: IamRoleArn,
    TaskConfig: optionalKey(TaskConfig),
    ModelType: optionalKey(ModelType),
    DataLakeS3Uri: FlywheelS3Uri,
    DataSecurityConfig: optionalKey(DataSecurityConfig),
    ClientRequestToken: optionalKey(ClientRequestTokenString),
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateFlywheelRequest = typeof CreateFlywheelRequest.Type;

export const FlywheelProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlywheelArn: optionalKey(ComprehendFlywheelArn),
    ActiveModelArn: optionalKey(ComprehendModelArn),
    DataAccessRoleArn: optionalKey(IamRoleArn),
    TaskConfig: optionalKey(TaskConfig),
    DataLakeS3Uri: optionalKey(S3Uri),
    DataSecurityConfig: optionalKey(DataSecurityConfig),
    Status: optionalKey(FlywheelStatus),
    ModelType: optionalKey(ModelType),
    Message: optionalKey(Schema_String),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestFlywheelIteration: optionalKey(FlywheelIterationId),
  }).annotate({ identifier: "FlywheelProperties" }),
);

export type FlywheelProperties = typeof FlywheelProperties.Type;

export const BatchDetectSyntaxResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResultList: Schema_Array(BatchDetectSyntaxItemResult),
    ErrorList: Schema_Array(BatchItemError),
  }).annotate({ format: "password" }),
);

export type BatchDetectSyntaxResponse = typeof BatchDetectSyntaxResponse.Type;

export const DescribeEntityRecognizerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EntityRecognizerProperties: optionalKey(EntityRecognizerProperties),
    }),
  );

export type DescribeEntityRecognizerResponse =
  typeof DescribeEntityRecognizerResponse.Type;

export const ListEntityRecognizersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntityRecognizerPropertiesList: optionalKey(
        Schema_Array(EntityRecognizerProperties),
      ),
      NextToken: optionalKey(String1),
    }),
);

export type ListEntityRecognizersResponse =
  typeof ListEntityRecognizersResponse.Type;

export const BatchDetectEntitiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResultList: Schema_Array(BatchDetectEntitiesItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
);

export type BatchDetectEntitiesResponse =
  typeof BatchDetectEntitiesResponse.Type;

export const BatchDetectTargetedSentimentResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResultList: Schema_Array(BatchDetectTargetedSentimentItemResult),
      ErrorList: Schema_Array(BatchItemError),
    }).annotate({ format: "password" }),
  );

export type BatchDetectTargetedSentimentResponse =
  typeof BatchDetectTargetedSentimentResponse.Type;

export const DescribeFlywheelResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FlywheelProperties: optionalKey(FlywheelProperties),
  }),
);

export type DescribeFlywheelResponse = typeof DescribeFlywheelResponse.Type;

export const UpdateFlywheelResponse = DescribeFlywheelResponse;

export type UpdateFlywheelResponse = typeof UpdateFlywheelResponse.Type;
