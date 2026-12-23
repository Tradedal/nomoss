// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Literal,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\s!\"#\\$%'&\\(\\)\\*\\+,\\-\\./:;=\\?@\\[\\\\\\]\\^_`\\{\\|\\}~><]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\s!\"#\\$%'&\\(\\)\\*\\+,\\-\\./:;=\\?@\\[\\\\\\]\\^_`\\{\\|\\}~><\u00C0-\u00D6\u00D8-\u00DC\u00DF\u00E0-\u00F6\u00F8-\u00FC\u1E9E\u00BF\u00A1\u0152-\u0153\u00B0\u00A3\u00A5\u20B9\u20AC\u00A7\u00A9\u00AA\u00AE\u2122\u00B9\u00B1-\u00B5\u2713\u2446-\u2449\u0E3F\u20BD\u20B1\u20A6\u20A3\u20A9\u20AB\u20BA\\u4E00-\\u9FFF\\u3040-\\u309F\\u30A0-\\u30FF\\uAC00-\\uD7AF\\u3400-\\u4DBF]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):textract:[a-zA-Z0-9-]*:(aws|[0-9]{12}):blueprint\\/(public-[a-zA-Z0-9-_]{1,30}|[a-zA-Z0-9-]{12,36})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\s!\"#\\$%'&\\(\\)\\*\\+,\\-\\./:;=\\?@\\[\\\\\\]\\^_`\\{\\|\\}~><\u00C0-\u00D6\u00D8-\u00DC\u00DF\u00E0-\u00F6\u00F8-\u00FC\u1E9E\u00BF\u00A1\u0152-\u0153\u00B0\u00A3\u00A5\u20B9\u20AC\u00A7\u00A9\u00AA\u00AE\u2122\u00B9\u00B1-\u00B5\u2713\u2446-\u2449\u0E3F\u20BD\u20B1\u20A6\u20A3\u20A9\u20AB\u20BA]*$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):textract:[a-zA-Z0-9-]*:(aws|[0-9]{12}):project\\/[a-zA-Z0-9-]{12,36}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):textract:[a-zA-Z0-9-]*:[0-9]{12}:job\\/[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.\\-:]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9](-*[a-z0-9])*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2047})?$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^arn:([a-z\\d-]+):sns:[a-zA-Z\\d-]{1,20}:\\w{12}:.+$)$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([a-z\\d-]+):iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9\\*\\-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    Code: optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadDocumentException = AccessDeniedException;

export type BadDocumentException = typeof BadDocumentException.Type;

export const DocumentTooLargeException = AccessDeniedException;

export type DocumentTooLargeException = typeof DocumentTooLargeException.Type;

export const InvalidParameterException = AccessDeniedException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const InvalidS3ObjectException = AccessDeniedException;

export type InvalidS3ObjectException = typeof InvalidS3ObjectException.Type;

export const ProvisionedThroughputExceededException = AccessDeniedException;

export type ProvisionedThroughputExceededException =
  typeof ProvisionedThroughputExceededException.Type;

export const UnsupportedDocumentException = AccessDeniedException;

export type UnsupportedDocumentException =
  typeof UnsupportedDocumentException.Type;

export const HumanLoopQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceType: optionalKey(Schema_String),
      QuotaCode: optionalKey(Schema_String),
      ServiceCode: optionalKey(Schema_String),
      Message: optionalKey(Schema_String),
      Code: optionalKey(Schema_String),
    }),
);

export type HumanLoopQuotaExceededException =
  typeof HumanLoopQuotaExceededException.Type;

export const InternalServerError = AccessDeniedException;

export type InternalServerError = typeof InternalServerError.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const IdempotentParameterMismatchException = AccessDeniedException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const InvalidKMSKeyException = AccessDeniedException;

export type InvalidKMSKeyException = typeof InvalidKMSKeyException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InvalidJobIdException = AccessDeniedException;

export type InvalidJobIdException = typeof InvalidJobIdException.Type;

export const FeatureType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("TABLES"),
    Literal("FORMS"),
    Literal("QUERIES"),
    Literal("SIGNATURES"),
    Literal("LAYOUT"),
  ]).annotate({ identifier: "FeatureType" }),
);

export type FeatureType = typeof FeatureType.Type;

export const DocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Pages: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "DocumentMetadata" }),
);

export type DocumentMetadata = typeof DocumentMetadata.Type;

export const AdapterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "AdapterName" }),
  ),
);

export type AdapterName = typeof AdapterName.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const AdapterDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "AdapterDescription" }),
  ),
);

export type AdapterDescription = typeof AdapterDescription.Type;

export const AutoUpdate = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "AutoUpdate",
  }),
);

export type AutoUpdate = typeof AutoUpdate.Type;

export const AdapterId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(1011).annotate({ identifier: "AdapterId" }),
  ),
);

export type AdapterId = typeof AdapterId.Type;

export const KMSKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "KMSKeyId" }),
  ),
);

export type KMSKeyId = typeof KMSKeyId.Type;

export const AdapterVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "AdapterVersion" }),
  ),
);

export type AdapterVersion = typeof AdapterVersion.Type;

export const BlueprintName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "BlueprintName" }),
  ),
);

export type BlueprintName = typeof BlueprintName.Type;

export const BlueprintSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100000),
    schemaPattern_5.annotate({ identifier: "BlueprintSchema" }),
  ),
);

export type BlueprintSchema = typeof BlueprintSchema.Type;

export const BlueprintArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "BlueprintArn" }),
  ),
);

export type BlueprintArn = typeof BlueprintArn.Type;

export const BlueprintVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "BlueprintVersion" }),
  ),
);

export type BlueprintVersion = typeof BlueprintVersion.Type;

export const ProjectName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "ProjectName" }),
  ),
);

export type ProjectName = typeof ProjectName.Type;

export const ProjectDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(300),
    schemaPattern_8.annotate({ identifier: "ProjectDescription" }),
  ),
);

export type ProjectDescription = typeof ProjectDescription.Type;

export const ProjectArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "ProjectArn" }),
  ),
);

export type ProjectArn = typeof ProjectArn.Type;

export const ProjectStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("COMPLETED"), Literal("FAILED")]).annotate({
    identifier: "ProjectStatus",
  }),
);

export type ProjectStatus = typeof ProjectStatus.Type;

export const AdapterVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("AT_RISK"),
    Literal("DEPRECATED"),
    Literal("CREATION_ERROR"),
    Literal("CREATION_IN_PROGRESS"),
  ]).annotate({ identifier: "AdapterVersionStatus" }),
);

export type AdapterVersionStatus = typeof AdapterVersionStatus.Type;

export const AdapterVersionStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_2.annotate({ identifier: "AdapterVersionStatusMessage" }),
    ),
);

export type AdapterVersionStatusMessage =
  typeof AdapterVersionStatusMessage.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("PARTIAL_SUCCESS"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const Warning = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(Schema_String),
    Pages: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Warning" }),
);

export type Warning = typeof Warning.Type;

export const JobArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "JobArn" }),
  ),
);

export type JobArn = typeof JobArn.Type;

export const IntelligencePaginationToken = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_11.annotate({ identifier: "IntelligencePaginationToken" }),
    ),
);

export type IntelligencePaginationToken =
  typeof IntelligencePaginationToken.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCOUNT"), Literal("SERVICE")]).annotate({
    identifier: "ResourceOwner",
  }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const JobTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_13.annotate({ identifier: "JobTag" }),
  ),
);

export type JobTag = typeof JobTag.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ImageBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10485760).annotate({ identifier: "ImageBlob" }),
  ),
);

export type ImageBlob = typeof ImageBlob.Type;

export const HumanLoopName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(63),
    schemaPattern_14.annotate({ identifier: "HumanLoopName" }),
  ),
);

export type HumanLoopName = typeof HumanLoopName.Type;

export const FlowDefinitionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "FlowDefinitionArn" }),
  ),
);

export type FlowDefinitionArn = typeof FlowDefinitionArn.Type;

export const BlockType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("KEY_VALUE_SET"),
    Literal("PAGE"),
    Literal("LINE"),
    Literal("WORD"),
    Literal("TABLE"),
    Literal("CELL"),
    Literal("SELECTION_ELEMENT"),
    Literal("MERGED_CELL"),
    Literal("TITLE"),
    Literal("QUERY"),
    Literal("QUERY_RESULT"),
    Literal("SIGNATURE"),
    Literal("TABLE_TITLE"),
    Literal("TABLE_FOOTER"),
    Literal("LAYOUT_TEXT"),
    Literal("LAYOUT_TITLE"),
    Literal("LAYOUT_HEADER"),
    Literal("LAYOUT_FOOTER"),
    Literal("LAYOUT_SECTION_HEADER"),
    Literal("LAYOUT_PAGE_NUMBER"),
    Literal("LAYOUT_LIST"),
    Literal("LAYOUT_FIGURE"),
    Literal("LAYOUT_TABLE"),
    Literal("LAYOUT_KEY_VALUE"),
  ]).annotate({ identifier: "BlockType" }),
);

export type BlockType = typeof BlockType.Type;

export const TextType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HANDWRITING"), Literal("PRINTED")]).annotate({
    identifier: "TextType",
  }),
);

export type TextType = typeof TextType.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("KEY"),
    Literal("VALUE"),
    Literal("COLUMN_HEADER"),
    Literal("TABLE_TITLE"),
    Literal("TABLE_FOOTER"),
    Literal("TABLE_SECTION_TITLE"),
    Literal("TABLE_SUMMARY"),
    Literal("STRUCTURED_TABLE"),
    Literal("SEMI_STRUCTURED_TABLE"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const SelectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SELECTED"), Literal("NOT_SELECTED")]).annotate({
    identifier: "SelectionStatus",
  }),
);

export type SelectionStatus = typeof SelectionStatus.Type;

export const HumanLoopArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "HumanLoopArn" }),
  ),
);

export type HumanLoopArn = typeof HumanLoopArn.Type;

export const SynthesizedJsonHumanLoopActivationConditionsEvaluationResults =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10240).annotate({
        identifier:
          "SynthesizedJsonHumanLoopActivationConditionsEvaluationResults",
      }),
    ),
  );

export type SynthesizedJsonHumanLoopActivationConditionsEvaluationResults =
  typeof SynthesizedJsonHumanLoopActivationConditionsEvaluationResults.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_15.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(255),
    schemaPattern_16.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3ObjectName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "S3ObjectName" }),
  ),
);

export type S3ObjectName = typeof S3ObjectName.Type;

export const EncryptionKmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_17.annotate({ identifier: "EncryptionKmsKeyId" }),
  ),
);

export type EncryptionKmsKeyId = typeof EncryptionKmsKeyId.Type;

export const State = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "State",
  }),
);

export type State = typeof State.Type;

export const SensitiveDataDetectionMode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DETECTION"),
    Literal("DETECTION_AND_REDACTION"),
    Literal("DISABLED"),
  ]).annotate({ identifier: "SensitiveDataDetectionMode" }),
);

export type SensitiveDataDetectionMode = typeof SensitiveDataDetectionMode.Type;

export const EvaluationMetric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    F1Score: optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Precision: optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Recall: optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "EvaluationMetric" }),
);

export type EvaluationMetric = typeof EvaluationMetric.Type;

export const EncryptionContextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2000),
    schemaPattern_10.annotate({ identifier: "EncryptionContextValue" }),
  ),
);

export type EncryptionContextValue = typeof EncryptionContextValue.Type;

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_18.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof S3Uri.Type;

export const SNSTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(1024),
    schemaPattern_19.annotate({ identifier: "SNSTopicArn" }),
  ),
);

export type SNSTopicArn = typeof SNSTopicArn.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_20.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const S3ObjectVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "S3ObjectVersion" }),
  ),
);

export type S3ObjectVersion = typeof S3ObjectVersion.Type;

export const ContentClassifier = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FreeOfPersonallyIdentifiableInformation"),
    Literal("FreeOfAdultContent"),
  ]).annotate({ identifier: "ContentClassifier" }),
);

export type ContentClassifier = typeof ContentClassifier.Type;

export const QueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_2.annotate({ identifier: "QueryInput" }),
  ),
);

export type QueryInput = typeof QueryInput.Type;

export const QueryPage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(9),
    schemaPattern_21.annotate({ identifier: "QueryPage" }),
  ),
);

export type QueryPage = typeof QueryPage.Type;

export const AdapterPage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(9),
    schemaPattern_21.annotate({ identifier: "AdapterPage" }),
  ),
);

export type AdapterPage = typeof AdapterPage.Type;

export const BoundingBox = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Width: optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Height: optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Left: optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Top: optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "BoundingBox" }),
);

export type BoundingBox = typeof BoundingBox.Type;

export const Point = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    X: optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Y: optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "Point" }),
);

export type Point = typeof Point.Type;

export const RelationshipType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("VALUE"),
    Literal("CHILD"),
    Literal("COMPLEX_FEATURES"),
    Literal("MERGED_CELL"),
    Literal("TITLE"),
    Literal("ANSWER"),
    Literal("TABLE"),
    Literal("TABLE_TITLE"),
    Literal("TABLE_FOOTER"),
  ]).annotate({ identifier: "RelationshipType" }),
);

export type RelationshipType = typeof RelationshipType.Type;

export const ExpenseType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: optionalKey(Schema_String),
    Confidence: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ExpenseType" }),
);

export type ExpenseType = typeof ExpenseType.Type;

export const ExpenseCurrency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(Schema_String),
    Confidence: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ExpenseCurrency" }),
);

export type ExpenseCurrency = typeof ExpenseCurrency.Type;

export const ExpenseGroupProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Types: optionalKey(Schema_Array(Schema_String)),
    Id: optionalKey(Schema_String),
  }).annotate({ identifier: "ExpenseGroupProperty" }),
);

export type ExpenseGroupProperty = typeof ExpenseGroupProperty.Type;

export const ExtractionGranularityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DOCUMENT"),
    Literal("PAGE"),
    Literal("ELEMENT"),
    Literal("WORD"),
    Literal("LINE"),
  ]).annotate({ identifier: "ExtractionGranularityType" }),
);

export type ExtractionGranularityType = typeof ExtractionGranularityType.Type;

export const PIIEntityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALL"),
    Literal("ADDRESS"),
    Literal("AGE"),
    Literal("NAME"),
    Literal("EMAIL"),
    Literal("PHONE"),
    Literal("USERNAME"),
    Literal("PASSWORD"),
    Literal("DRIVER_ID"),
    Literal("LICENSE_PLATE"),
    Literal("VEHICLE_IDENTIFICATION_NUMBER"),
    Literal("CREDIT_DEBIT_CARD_CVV"),
    Literal("CREDIT_DEBIT_CARD_EXPIRY"),
    Literal("CREDIT_DEBIT_CARD_NUMBER"),
    Literal("PIN"),
    Literal("INTERNATIONAL_BANK_ACCOUNT_NUMBER"),
    Literal("SWIFT_CODE"),
    Literal("IP_ADDRESS"),
    Literal("MAC_ADDRESS"),
    Literal("URL"),
    Literal("AWS_ACCESS_KEY"),
    Literal("AWS_SECRET_KEY"),
    Literal("US_BANK_ACCOUNT_NUMBER"),
    Literal("US_BANK_ROUTING_NUMBER"),
    Literal("US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER"),
    Literal("US_PASSPORT_NUMBER"),
    Literal("US_SOCIAL_SECURITY_NUMBER"),
    Literal("CA_HEALTH_NUMBER"),
    Literal("CA_SOCIAL_INSURANCE_NUMBER"),
    Literal("UK_NATIONAL_HEALTH_SERVICE_NUMBER"),
    Literal("UK_NATIONAL_INSURANCE_NUMBER"),
    Literal("UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER"),
  ]).annotate({ identifier: "PIIEntityType" }),
);

export type PIIEntityType = typeof PIIEntityType.Type;

export const PIIRedactionMaskMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PII"), Literal("ENTITY_TYPE")]).annotate({
    identifier: "PIIRedactionMaskMode",
  }),
);

export type PIIRedactionMaskMode = typeof PIIRedactionMaskMode.Type;

export const SplitDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Index: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Pages: optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SplitDocument" }),
);

export type SplitDocument = typeof SplitDocument.Type;

export const DetectedSignature = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "DetectedSignature" }),
);

export type DetectedSignature = typeof DetectedSignature.Type;

export const UndetectedSignature = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "UndetectedSignature" }),
);

export type UndetectedSignature = typeof UndetectedSignature.Type;

export const OutputTextFormatType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PLAIN_TEXT"),
    Literal("MARKDOWN"),
    Literal("HTML"),
    Literal("CSV"),
  ]).annotate({ identifier: "OutputTextFormatType" }),
);

export type OutputTextFormatType = typeof OutputTextFormatType.Type;

export const ValueType = /* @__PURE__ */ initializeSchema(() =>
  Literal("DATE").annotate({ identifier: "ValueType" }),
);

export type ValueType = typeof ValueType.Type;

export const CreateAdapterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: optionalKey(AdapterId),
  }),
);

export type CreateAdapterResponse = typeof CreateAdapterResponse.Type;

export const DeleteAdapterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: AdapterId,
  }),
);

export type DeleteAdapterRequest = typeof DeleteAdapterRequest.Type;

export const GetAdapterRequest = DeleteAdapterRequest;

export type GetAdapterRequest = typeof GetAdapterRequest.Type;

export const UpdateAdapterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: AdapterId,
    Description: optionalKey(AdapterDescription),
    AdapterName: optionalKey(AdapterName),
    AutoUpdate: optionalKey(AutoUpdate),
  }),
);

export type UpdateAdapterRequest = typeof UpdateAdapterRequest.Type;

export const UpdateAdapterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: optionalKey(AdapterId),
    AdapterName: optionalKey(AdapterName),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: optionalKey(AdapterDescription),
    FeatureTypes: optionalKey(Schema_Array(FeatureType)),
    AutoUpdate: optionalKey(AutoUpdate),
  }),
);

export type UpdateAdapterResponse = typeof UpdateAdapterResponse.Type;

export const AdapterOverview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: optionalKey(AdapterId),
    AdapterName: optionalKey(AdapterName),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FeatureTypes: optionalKey(Schema_Array(FeatureType)),
  }).annotate({ identifier: "AdapterOverview" }),
);

export type AdapterOverview = typeof AdapterOverview.Type;

export const CreateAdapterVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AdapterId: optionalKey(AdapterId),
      AdapterVersion: optionalKey(AdapterVersion),
    }),
);

export type CreateAdapterVersionResponse =
  typeof CreateAdapterVersionResponse.Type;

export const DeleteAdapterVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AdapterId: AdapterId,
      AdapterVersion: AdapterVersion,
    }),
);

export type DeleteAdapterVersionRequest =
  typeof DeleteAdapterVersionRequest.Type;

export const GetAdapterVersionRequest = DeleteAdapterVersionRequest;

export type GetAdapterVersionRequest = typeof GetAdapterVersionRequest.Type;

export const CreateBlueprintResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintArn: BlueprintArn,
  }),
);

export type CreateBlueprintResponse = typeof CreateBlueprintResponse.Type;

export const CreateBlueprintVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BlueprintArn: BlueprintArn,
      ClientRequestToken: optionalKey(ClientRequestToken),
    }),
);

export type CreateBlueprintVersionRequest =
  typeof CreateBlueprintVersionRequest.Type;

export const UpdateBlueprintResponse = CreateBlueprintResponse;

export type UpdateBlueprintResponse = typeof UpdateBlueprintResponse.Type;

export const CreateBlueprintVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BlueprintArn: BlueprintArn,
      BlueprintVersion: BlueprintVersion,
    }),
);

export type CreateBlueprintVersionResponse =
  typeof CreateBlueprintVersionResponse.Type;

export const DeleteBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintArn: BlueprintArn,
    BlueprintVersion: optionalKey(BlueprintVersion),
  }),
);

export type DeleteBlueprintRequest = typeof DeleteBlueprintRequest.Type;

export const GetBlueprintRequest = DeleteBlueprintRequest;

export type GetBlueprintRequest = typeof GetBlueprintRequest.Type;

export const BlueprintFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintArn: BlueprintArn,
    BlueprintVersion: optionalKey(BlueprintVersion),
  }).annotate({ identifier: "BlueprintFilter" }),
);

export type BlueprintFilter = typeof BlueprintFilter.Type;

export const BlueprintItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintArn: BlueprintArn,
    BlueprintVersion: optionalKey(BlueprintVersion),
  }).annotate({ identifier: "BlueprintItem" }),
);

export type BlueprintItem = typeof BlueprintItem.Type;

export const DeleteProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectArn: ProjectArn,
  }),
);

export type DeleteProjectRequest = typeof DeleteProjectRequest.Type;

export const GetProjectRequest = DeleteProjectRequest;

export type GetProjectRequest = typeof GetProjectRequest.Type;

export const ProjectFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectArn: ProjectArn,
  }).annotate({ identifier: "ProjectFilter" }),
);

export type ProjectFilter = typeof ProjectFilter.Type;

export const ProjectSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectArn: ProjectArn,
    ProjectName: optionalKey(ProjectName),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ProjectSummary" }),
);

export type ProjectSummary = typeof ProjectSummary.Type;

export const CreateProjectResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectArn: ProjectArn,
    Status: optionalKey(ProjectStatus),
  }),
);

export type CreateProjectResponse = typeof CreateProjectResponse.Type;

export const UpdateProjectResponse = CreateProjectResponse;

export type UpdateProjectResponse = typeof UpdateProjectResponse.Type;

export const AdapterVersionOverview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: optionalKey(AdapterId),
    AdapterVersion: optionalKey(AdapterVersion),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FeatureTypes: optionalKey(Schema_Array(FeatureType)),
    Status: optionalKey(AdapterVersionStatus),
    StatusMessage: optionalKey(AdapterVersionStatusMessage),
  }).annotate({ identifier: "AdapterVersionOverview" }),
);

export type AdapterVersionOverview = typeof AdapterVersionOverview.Type;

export const GetLendingAnalysisSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: JobId,
    }),
  );

export type GetLendingAnalysisSummaryRequest =
  typeof GetLendingAnalysisSummaryRequest.Type;

export const StartDocumentAnalysisResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobId: optionalKey(JobId),
    }),
);

export type StartDocumentAnalysisResponse =
  typeof StartDocumentAnalysisResponse.Type;

export const StartDocumentTextDetectionResponse = StartDocumentAnalysisResponse;

export type StartDocumentTextDetectionResponse =
  typeof StartDocumentTextDetectionResponse.Type;

export const StartExpenseAnalysisResponse = StartDocumentAnalysisResponse;

export type StartExpenseAnalysisResponse =
  typeof StartExpenseAnalysisResponse.Type;

export const StartLendingAnalysisResponse = StartDocumentAnalysisResponse;

export type StartLendingAnalysisResponse =
  typeof StartLendingAnalysisResponse.Type;

export const GetDocumentAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: JobId,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type GetDocumentAnalysisRequest = typeof GetDocumentAnalysisRequest.Type;

export const GetDocumentTextDetectionRequest = GetDocumentAnalysisRequest;

export type GetDocumentTextDetectionRequest =
  typeof GetDocumentTextDetectionRequest.Type;

export const GetExpenseAnalysisRequest = GetDocumentAnalysisRequest;

export type GetExpenseAnalysisRequest = typeof GetExpenseAnalysisRequest.Type;

export const GetLendingAnalysisRequest = GetDocumentAnalysisRequest;

export type GetLendingAnalysisRequest = typeof GetLendingAnalysisRequest.Type;

export const ListAdapterVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: optionalKey(AdapterId),
    AfterCreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BeforeCreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListAdapterVersionsRequest = typeof ListAdapterVersionsRequest.Type;

export const ListAdaptersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AfterCreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BeforeCreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListAdaptersRequest = typeof ListAdaptersRequest.Type;

export const GetDocumentInsightsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobArn: JobArn,
  }),
);

export type GetDocumentInsightsRequest = typeof GetDocumentInsightsRequest.Type;

export const StartDocumentInsightsResponse = GetDocumentInsightsRequest;

export type StartDocumentInsightsResponse =
  typeof StartDocumentInsightsResponse.Type;

export const BlueprintSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintArn: BlueprintArn,
    BlueprintName: optionalKey(BlueprintName),
    BlueprintVersion: optionalKey(BlueprintVersion),
    ResourceOwner: optionalKey(ResourceOwner),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BlueprintSummary" }),
);

export type BlueprintSummary = typeof BlueprintSummary.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Prediction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(NonEmptyString),
    Confidence: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Prediction" }),
);

export type Prediction = typeof Prediction.Type;

export const HumanLoopActivationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HumanLoopArn: optionalKey(HumanLoopArn),
    HumanLoopActivationReasons: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(1)),
    ),
    HumanLoopActivationConditionsEvaluationResults: optionalKey(
      SynthesizedJsonHumanLoopActivationConditionsEvaluationResults,
    ),
  }).annotate({ identifier: "HumanLoopActivationOutput" }),
);

export type HumanLoopActivationOutput = typeof HumanLoopActivationOutput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const OutputConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Bucket: S3Bucket,
    S3Prefix: optionalKey(S3ObjectName),
  }).annotate({ identifier: "OutputConfig" }),
);

export type OutputConfig = typeof OutputConfig.Type;

export const SplitterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: State,
  }).annotate({ identifier: "SplitterConfiguration" }),
);

export type SplitterConfiguration = typeof SplitterConfiguration.Type;

export const BoundingBoxConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: State,
  }).annotate({ identifier: "BoundingBoxConfiguration" }),
);

export type BoundingBoxConfiguration = typeof BoundingBoxConfiguration.Type;

export const SummarizationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: State,
  }).annotate({ identifier: "SummarizationConfiguration" }),
);

export type SummarizationConfiguration = typeof SummarizationConfiguration.Type;

export const FigureCaptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: State,
  }).annotate({ identifier: "FigureCaptionConfiguration" }),
);

export type FigureCaptionConfiguration = typeof FigureCaptionConfiguration.Type;

export const EventBridgeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: State,
  }).annotate({ identifier: "EventBridgeConfiguration" }),
);

export type EventBridgeConfiguration = typeof EventBridgeConfiguration.Type;

export const OutputAdditionalFileFormat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    State: State,
  }).annotate({ identifier: "OutputAdditionalFileFormat" }),
);

export type OutputAdditionalFileFormat = typeof OutputAdditionalFileFormat.Type;

export const AdapterVersionEvaluationMetric = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Baseline: optionalKey(EvaluationMetric),
      AdapterVersion: optionalKey(EvaluationMetric),
      FeatureType: optionalKey(FeatureType),
    }).annotate({ identifier: "AdapterVersionEvaluationMetric" }),
);

export type AdapterVersionEvaluationMetric =
  typeof AdapterVersionEvaluationMetric.Type;

export const KmsEncryptionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EncryptionContextValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2000),
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "KmsEncryptionContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KmsEncryptionContext = typeof KmsEncryptionContext.Type;

export const OutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: S3Uri,
  }).annotate({ identifier: "OutputConfiguration" }),
);

export type OutputConfiguration = typeof OutputConfiguration.Type;

export const InputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: S3Uri,
  }).annotate({ identifier: "InputConfiguration" }),
);

export type InputConfiguration = typeof InputConfiguration.Type;

export const NotificationChannel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SNSTopicArn: SNSTopicArn,
    RoleArn: RoleArn,
  }).annotate({ identifier: "NotificationChannel" }),
);

export type NotificationChannel = typeof NotificationChannel.Type;

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bucket: optionalKey(S3Bucket),
    Name: optionalKey(S3ObjectName),
    Version: optionalKey(S3ObjectVersion),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = typeof S3Object.Type;

export const HumanLoopDataAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContentClassifiers: optionalKey(
      Schema_Array(ContentClassifier).check(isMinLength(0), isMaxLength(256)),
    ),
  }).annotate({ identifier: "HumanLoopDataAttributes" }),
);

export type HumanLoopDataAttributes = typeof HumanLoopDataAttributes.Type;

export const Query = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: QueryInput,
    Alias: optionalKey(QueryInput),
    Pages: optionalKey(Schema_Array(QueryPage).check(isMinLength(1))),
  }).annotate({ identifier: "Query" }),
);

export type Query = typeof Query.Type;

export const Adapter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: AdapterId,
    Pages: optionalKey(Schema_Array(AdapterPage).check(isMinLength(1))),
    Version: AdapterVersion,
  }).annotate({ identifier: "Adapter" }),
);

export type Adapter = typeof Adapter.Type;

export const Geometry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BoundingBox: optionalKey(BoundingBox),
    Polygon: optionalKey(Schema_Array(Point)),
    RotationAngle: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Geometry" }),
);

export type Geometry = typeof Geometry.Type;

export const Relationship = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(RelationshipType),
    Ids: optionalKey(Schema_Array(NonEmptyString)),
  }).annotate({ identifier: "Relationship" }),
);

export type Relationship = typeof Relationship.Type;

export const ExtractionGranularity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Types: optionalKey(
      Schema_Array(ExtractionGranularityType).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    ),
  }).annotate({ identifier: "ExtractionGranularity" }),
);

export type ExtractionGranularity = typeof ExtractionGranularity.Type;

export const PIIEntitiesConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PiiEntityTypes: Schema_Array(PIIEntityType).check(
      isMinLength(1),
      isMaxLength(32),
    ),
    RedactionMaskMode: PIIRedactionMaskMode,
  }).annotate({ identifier: "PIIEntitiesConfiguration" }),
);

export type PIIEntitiesConfiguration = typeof PIIEntitiesConfiguration.Type;

export const DocumentGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(NonEmptyString),
    SplitDocuments: optionalKey(Schema_Array(SplitDocument)),
    DetectedSignatures: optionalKey(Schema_Array(DetectedSignature)),
    UndetectedSignatures: optionalKey(Schema_Array(UndetectedSignature)),
  }).annotate({ identifier: "DocumentGroup" }),
);

export type DocumentGroup = typeof DocumentGroup.Type;

export const OutputTextFormat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Types: optionalKey(
      Schema_Array(OutputTextFormatType).check(isMinLength(1), isMaxLength(4)),
    ),
  }).annotate({ identifier: "OutputTextFormat" }),
);

export type OutputTextFormat = typeof OutputTextFormat.Type;

export const NormalizedValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: optionalKey(Schema_String),
    ValueType: optionalKey(ValueType),
  }).annotate({ identifier: "NormalizedValue" }),
);

export type NormalizedValue = typeof NormalizedValue.Type;

export const ListAdaptersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Adapters: optionalKey(Schema_Array(AdapterOverview)),
    NextToken: optionalKey(PaginationToken),
  }),
);

export type ListAdaptersResponse = typeof ListAdaptersResponse.Type;

export const ListProjectsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(IntelligencePaginationToken),
    BlueprintFilter: optionalKey(BlueprintFilter),
  }),
);

export type ListProjectsRequest = typeof ListProjectsRequest.Type;

export const CustomConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Blueprints: Schema_Array(BlueprintItem).check(
      isMinLength(0),
      isMaxLength(1000),
    ),
    FallbackBlueprints: optionalKey(
      Schema_Array(BlueprintItem).check(isMinLength(0), isMaxLength(1)),
    ),
  }).annotate({ identifier: "CustomConfiguration" }),
);

export type CustomConfiguration = typeof CustomConfiguration.Type;

export const ListBlueprintsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: optionalKey(IntelligencePaginationToken),
    BlueprintArn: optionalKey(BlueprintArn),
    ProjectFilter: optionalKey(ProjectFilter),
    ResourceOwner: optionalKey(ResourceOwner),
  }),
);

export type ListBlueprintsRequest = typeof ListBlueprintsRequest.Type;

export const ListProjectsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Projects: Schema_Array(ProjectSummary),
    NextToken: optionalKey(IntelligencePaginationToken),
  }),
);

export type ListProjectsResponse = typeof ListProjectsResponse.Type;

export const ListAdapterVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AdapterVersions: optionalKey(Schema_Array(AdapterVersionOverview)),
      NextToken: optionalKey(PaginationToken),
    }),
);

export type ListAdapterVersionsResponse =
  typeof ListAdapterVersionsResponse.Type;

export const ListBlueprintsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Blueprints: Schema_Array(BlueprintSummary),
    NextToken: optionalKey(IntelligencePaginationToken),
  }),
);

export type ListBlueprintsResponse = typeof ListBlueprintsResponse.Type;

export const PageClassification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PageType: Schema_Array(Prediction),
    PageNumber: Schema_Array(Prediction),
  }).annotate({ identifier: "PageClassification" }),
);

export type PageClassification = typeof PageClassification.Type;

export const CreateAdapterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterName: AdapterName,
    ClientRequestToken: optionalKey(ClientRequestToken),
    Description: optionalKey(AdapterDescription),
    FeatureTypes: Schema_Array(FeatureType),
    AutoUpdate: optionalKey(AutoUpdate),
    Tags: optionalKey(TagMap),
  }),
);

export type CreateAdapterRequest = typeof CreateAdapterRequest.Type;

export const GetAdapterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: optionalKey(AdapterId),
    AdapterName: optionalKey(AdapterName),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: optionalKey(AdapterDescription),
    FeatureTypes: optionalKey(Schema_Array(FeatureType)),
    AutoUpdate: optionalKey(AutoUpdate),
    Tags: optionalKey(TagMap),
  }),
);

export type GetAdapterResponse = typeof GetAdapterResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(TagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceARN: AmazonResourceName,
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GenerativeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Summarization: optionalKey(SummarizationConfiguration),
    FigureCaption: optionalKey(FigureCaptionConfiguration),
  }).annotate({ identifier: "GenerativeConfiguration" }),
);

export type GenerativeConfiguration = typeof GenerativeConfiguration.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBridgeConfiguration: EventBridgeConfiguration,
  }).annotate({ identifier: "NotificationConfiguration" }),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const GetBlueprintResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintArn: BlueprintArn,
    BlueprintName: BlueprintName,
    BlueprintVersion: optionalKey(BlueprintVersion),
    Schema: BlueprintSchema,
    KmsKeyId: optionalKey(KMSKeyId),
    KmsEncryptionContext: optionalKey(KmsEncryptionContext),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetBlueprintResponse = typeof GetBlueprintResponse.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KmsKeyId: EncryptionKmsKeyId,
    KmsEncryptionContext: optionalKey(KmsEncryptionContext),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const GetDocumentInsightsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: JobStatus,
      OutputConfiguration: optionalKey(OutputConfiguration),
      ErrorType: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
    }),
);

export type GetDocumentInsightsResponse =
  typeof GetDocumentInsightsResponse.Type;

export const Document = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Bytes: optionalKey(ImageBlob),
    S3Object: optionalKey(S3Object),
  }).annotate({ identifier: "Document" }),
);

export type Document = typeof Document.Type;

export const AdapterVersionDatasetConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestS3Object: optionalKey(S3Object),
    }).annotate({ identifier: "AdapterVersionDatasetConfig" }),
);

export type AdapterVersionDatasetConfig =
  typeof AdapterVersionDatasetConfig.Type;

export const DocumentLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Object: optionalKey(S3Object),
  }).annotate({ identifier: "DocumentLocation" }),
);

export type DocumentLocation = typeof DocumentLocation.Type;

export const HumanLoopConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HumanLoopName: HumanLoopName,
    FlowDefinitionArn: FlowDefinitionArn,
    DataAttributes: optionalKey(HumanLoopDataAttributes),
  }).annotate({ identifier: "HumanLoopConfig" }),
);

export type HumanLoopConfig = typeof HumanLoopConfig.Type;

export const QueriesConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Queries: Schema_Array(Query).check(isMinLength(1)),
  }).annotate({ identifier: "QueriesConfig" }),
);

export type QueriesConfig = typeof QueriesConfig.Type;

export const AdaptersConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Adapters: Schema_Array(Adapter).check(isMinLength(1), isMaxLength(100)),
  }).annotate({ identifier: "AdaptersConfig" }),
);

export type AdaptersConfig = typeof AdaptersConfig.Type;

export const ExpenseDetection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: optionalKey(Schema_String),
    Geometry: optionalKey(Geometry),
    Confidence: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ExpenseDetection" }),
);

export type ExpenseDetection = typeof ExpenseDetection.Type;

export const SignatureDetection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Confidence: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Geometry: optionalKey(Geometry),
  }).annotate({ identifier: "SignatureDetection" }),
);

export type SignatureDetection = typeof SignatureDetection.Type;

export const LendingDetection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: optionalKey(Schema_String),
    SelectionStatus: optionalKey(SelectionStatus),
    Geometry: optionalKey(Geometry),
    Confidence: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "LendingDetection" }),
);

export type LendingDetection = typeof LendingDetection.Type;

export const Block = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlockType: optionalKey(BlockType),
    Confidence: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Text: optionalKey(Schema_String),
    TextType: optionalKey(TextType),
    RowIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ColumnIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    RowSpan: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ColumnSpan: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Geometry: optionalKey(Geometry),
    Id: optionalKey(NonEmptyString),
    Relationships: optionalKey(Schema_Array(Relationship)),
    EntityTypes: optionalKey(Schema_Array(EntityType)),
    SelectionStatus: optionalKey(SelectionStatus),
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Query: optionalKey(Query),
  }).annotate({ identifier: "Block" }),
);

export type Block = typeof Block.Type;

export const SensitiveDataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetectionMode: SensitiveDataDetectionMode,
    PiiEntitiesConfiguration: optionalKey(PIIEntitiesConfiguration),
  }).annotate({ identifier: "SensitiveDataConfiguration" }),
);

export type SensitiveDataConfiguration = typeof SensitiveDataConfiguration.Type;

export const LendingSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentGroups: optionalKey(Schema_Array(DocumentGroup)),
    UndetectedDocumentTypes: optionalKey(Schema_Array(NonEmptyString)),
  }).annotate({ identifier: "LendingSummary" }),
);

export type LendingSummary = typeof LendingSummary.Type;

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdditionalFileFormat: OutputAdditionalFileFormat,
    TextFormat: OutputTextFormat,
  }).annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = typeof OutputFormat.Type;

export const AnalyzeIDDetections = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: Schema_String,
    NormalizedValue: optionalKey(NormalizedValue),
    Confidence: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "AnalyzeIDDetections" }),
);

export type AnalyzeIDDetections = typeof AnalyzeIDDetections.Type;

export const CreateBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    BlueprintName: BlueprintName,
    Schema: BlueprintSchema,
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    Tags: optionalKey(TagMap),
  }),
);

export type CreateBlueprintRequest = typeof CreateBlueprintRequest.Type;

export const StartDocumentInsightsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InputConfiguration: InputConfiguration,
      OutputConfiguration: OutputConfiguration,
      ProjectArn: optionalKey(ProjectArn),
      Blueprints: optionalKey(
        Schema_Array(BlueprintItem).check(isMinLength(0), isMaxLength(1000)),
      ),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
      NotificationConfiguration: optionalKey(NotificationConfiguration),
      Tags: optionalKey(TagMap),
    }),
);

export type StartDocumentInsightsRequest =
  typeof StartDocumentInsightsRequest.Type;

export const UpdateBlueprintRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BlueprintArn: BlueprintArn,
    Schema: optionalKey(BlueprintSchema),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
  }),
);

export type UpdateBlueprintRequest = typeof UpdateBlueprintRequest.Type;

export const AnalyzeExpenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Document: Document,
  }),
);

export type AnalyzeExpenseRequest = typeof AnalyzeExpenseRequest.Type;

export const AnalyzeIDRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentPages: Schema_Array(Document).check(isMinLength(1), isMaxLength(2)),
  }),
);

export type AnalyzeIDRequest = typeof AnalyzeIDRequest.Type;

export const DetectDocumentTextRequest = AnalyzeExpenseRequest;

export type DetectDocumentTextRequest = typeof DetectDocumentTextRequest.Type;

export const CreateAdapterVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AdapterId: AdapterId,
      ClientRequestToken: optionalKey(ClientRequestToken),
      DatasetConfig: AdapterVersionDatasetConfig,
      KMSKeyId: optionalKey(KMSKeyId),
      OutputConfig: OutputConfig,
      Tags: optionalKey(TagMap),
    }),
);

export type CreateAdapterVersionRequest =
  typeof CreateAdapterVersionRequest.Type;

export const GetAdapterVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdapterId: optionalKey(AdapterId),
    AdapterVersion: optionalKey(AdapterVersion),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FeatureTypes: optionalKey(Schema_Array(FeatureType)),
    Status: optionalKey(AdapterVersionStatus),
    StatusMessage: optionalKey(AdapterVersionStatusMessage),
    DatasetConfig: optionalKey(AdapterVersionDatasetConfig),
    KMSKeyId: optionalKey(KMSKeyId),
    OutputConfig: optionalKey(OutputConfig),
    EvaluationMetrics: optionalKey(
      Schema_Array(AdapterVersionEvaluationMetric),
    ),
    Tags: optionalKey(TagMap),
  }),
);

export type GetAdapterVersionResponse = typeof GetAdapterVersionResponse.Type;

export const StartDocumentTextDetectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DocumentLocation: DocumentLocation,
      ClientRequestToken: optionalKey(ClientRequestToken),
      JobTag: optionalKey(JobTag),
      NotificationChannel: optionalKey(NotificationChannel),
      OutputConfig: optionalKey(OutputConfig),
      KMSKeyId: optionalKey(KMSKeyId),
    }),
  );

export type StartDocumentTextDetectionRequest =
  typeof StartDocumentTextDetectionRequest.Type;

export const StartExpenseAnalysisRequest = StartDocumentTextDetectionRequest;

export type StartExpenseAnalysisRequest =
  typeof StartExpenseAnalysisRequest.Type;

export const StartLendingAnalysisRequest = StartDocumentTextDetectionRequest;

export type StartLendingAnalysisRequest =
  typeof StartLendingAnalysisRequest.Type;

export const AnalyzeDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Document: Document,
    FeatureTypes: Schema_Array(FeatureType),
    HumanLoopConfig: optionalKey(HumanLoopConfig),
    QueriesConfig: optionalKey(QueriesConfig),
    AdaptersConfig: optionalKey(AdaptersConfig),
  }),
);

export type AnalyzeDocumentRequest = typeof AnalyzeDocumentRequest.Type;

export const StartDocumentAnalysisRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DocumentLocation: DocumentLocation,
      FeatureTypes: Schema_Array(FeatureType),
      ClientRequestToken: optionalKey(ClientRequestToken),
      JobTag: optionalKey(JobTag),
      NotificationChannel: optionalKey(NotificationChannel),
      OutputConfig: optionalKey(OutputConfig),
      KMSKeyId: optionalKey(KMSKeyId),
      QueriesConfig: optionalKey(QueriesConfig),
      AdaptersConfig: optionalKey(AdaptersConfig),
    }),
);

export type StartDocumentAnalysisRequest =
  typeof StartDocumentAnalysisRequest.Type;

export const ExpenseField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(ExpenseType),
    LabelDetection: optionalKey(ExpenseDetection),
    ValueDetection: optionalKey(ExpenseDetection),
    PageNumber: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Currency: optionalKey(ExpenseCurrency),
    GroupProperties: optionalKey(Schema_Array(ExpenseGroupProperty)),
  }).annotate({ identifier: "ExpenseField" }),
);

export type ExpenseField = typeof ExpenseField.Type;

export const LendingField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(Schema_String),
    KeyDetection: optionalKey(LendingDetection),
    ValueDetections: optionalKey(Schema_Array(LendingDetection)),
  }).annotate({ identifier: "LendingField" }),
);

export type LendingField = typeof LendingField.Type;

export const AnalyzeDocumentResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentMetadata: optionalKey(DocumentMetadata),
    Blocks: optionalKey(Schema_Array(Block)),
    HumanLoopActivationOutput: optionalKey(HumanLoopActivationOutput),
    AnalyzeDocumentModelVersion: optionalKey(Schema_String),
  }),
);

export type AnalyzeDocumentResponse = typeof AnalyzeDocumentResponse.Type;

export const DetectDocumentTextResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentMetadata: optionalKey(DocumentMetadata),
    Blocks: optionalKey(Schema_Array(Block)),
    DetectDocumentTextModelVersion: optionalKey(Schema_String),
  }),
);

export type DetectDocumentTextResponse = typeof DetectDocumentTextResponse.Type;

export const GetDocumentAnalysisResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DocumentMetadata: optionalKey(DocumentMetadata),
      JobStatus: optionalKey(JobStatus),
      NextToken: optionalKey(PaginationToken),
      Blocks: optionalKey(Schema_Array(Block)),
      Warnings: optionalKey(Schema_Array(Warning)),
      StatusMessage: optionalKey(Schema_String),
      AnalyzeDocumentModelVersion: optionalKey(Schema_String),
    }),
);

export type GetDocumentAnalysisResponse =
  typeof GetDocumentAnalysisResponse.Type;

export const GetDocumentTextDetectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DocumentMetadata: optionalKey(DocumentMetadata),
      JobStatus: optionalKey(JobStatus),
      NextToken: optionalKey(PaginationToken),
      Blocks: optionalKey(Schema_Array(Block)),
      Warnings: optionalKey(Schema_Array(Warning)),
      StatusMessage: optionalKey(Schema_String),
      DetectDocumentTextModelVersion: optionalKey(Schema_String),
    }),
  );

export type GetDocumentTextDetectionResponse =
  typeof GetDocumentTextDetectionResponse.Type;

export const GetLendingAnalysisSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DocumentMetadata: optionalKey(DocumentMetadata),
      JobStatus: optionalKey(JobStatus),
      Summary: optionalKey(LendingSummary),
      Warnings: optionalKey(Schema_Array(Warning)),
      StatusMessage: optionalKey(Schema_String),
      AnalyzeLendingModelVersion: optionalKey(Schema_String),
    }),
  );

export type GetLendingAnalysisSummaryResponse =
  typeof GetLendingAnalysisSummaryResponse.Type;

export const ExtractionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BoundingBox: BoundingBoxConfiguration,
    Granularity: ExtractionGranularity,
    OutputFormat: OutputFormat,
  }).annotate({ identifier: "ExtractionConfiguration" }),
);

export type ExtractionConfiguration = typeof ExtractionConfiguration.Type;

export const IdentityDocumentField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(AnalyzeIDDetections),
    ValueDetection: optionalKey(AnalyzeIDDetections),
  }).annotate({ identifier: "IdentityDocumentField" }),
);

export type IdentityDocumentField = typeof IdentityDocumentField.Type;

export const LineItemFields = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LineItemExpenseFields: optionalKey(Schema_Array(ExpenseField)),
  }).annotate({ identifier: "LineItemFields" }),
);

export type LineItemFields = typeof LineItemFields.Type;

export const LendingDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LendingFields: optionalKey(Schema_Array(LendingField)),
    SignatureDetections: optionalKey(Schema_Array(SignatureDetection)),
  }).annotate({ identifier: "LendingDocument" }),
);

export type LendingDocument = typeof LendingDocument.Type;

export const CreateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientRequestToken: optionalKey(ClientRequestToken),
    ProjectName: ProjectName,
    ProjectDescription: optionalKey(ProjectDescription),
    ExtractionConfiguration: ExtractionConfiguration,
    GenerativeConfiguration: optionalKey(GenerativeConfiguration),
    CustomConfiguration: optionalKey(CustomConfiguration),
    SplitterConfiguration: optionalKey(SplitterConfiguration),
    SensitiveDataConfiguration: optionalKey(SensitiveDataConfiguration),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    Tags: optionalKey(TagMap),
  }),
);

export type CreateProjectRequest = typeof CreateProjectRequest.Type;

export const GetProjectResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectArn: ProjectArn,
    ProjectName: ProjectName,
    ProjectDescription: optionalKey(ProjectDescription),
    Status: ProjectStatus,
    ExtractionConfiguration: optionalKey(ExtractionConfiguration),
    GenerativeConfiguration: optionalKey(GenerativeConfiguration),
    CustomConfiguration: optionalKey(CustomConfiguration),
    SplitterConfiguration: optionalKey(SplitterConfiguration),
    SensitiveDataConfiguration: optionalKey(SensitiveDataConfiguration),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    CreationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastModifiedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }),
);

export type GetProjectResponse = typeof GetProjectResponse.Type;

export const UpdateProjectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProjectArn: ProjectArn,
    ProjectDescription: optionalKey(ProjectDescription),
    ExtractionConfiguration: optionalKey(ExtractionConfiguration),
    GenerativeConfiguration: optionalKey(GenerativeConfiguration),
    CustomConfiguration: optionalKey(CustomConfiguration),
    SplitterConfiguration: optionalKey(SplitterConfiguration),
    SensitiveDataConfiguration: optionalKey(SensitiveDataConfiguration),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
  }),
);

export type UpdateProjectRequest = typeof UpdateProjectRequest.Type;

export const IdentityDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    IdentityDocumentFields: optionalKey(Schema_Array(IdentityDocumentField)),
    Blocks: optionalKey(Schema_Array(Block)),
  }).annotate({ identifier: "IdentityDocument" }),
);

export type IdentityDocument = typeof IdentityDocument.Type;

export const LineItemGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LineItemGroupIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    LineItems: optionalKey(Schema_Array(LineItemFields)),
  }).annotate({ identifier: "LineItemGroup" }),
);

export type LineItemGroup = typeof LineItemGroup.Type;

export const AnalyzeIDResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityDocuments: optionalKey(Schema_Array(IdentityDocument)),
    DocumentMetadata: optionalKey(DocumentMetadata),
    AnalyzeIDModelVersion: optionalKey(Schema_String),
  }),
);

export type AnalyzeIDResponse = typeof AnalyzeIDResponse.Type;

export const ExpenseDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ExpenseIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SummaryFields: optionalKey(Schema_Array(ExpenseField)),
    LineItemGroups: optionalKey(Schema_Array(LineItemGroup)),
    Blocks: optionalKey(Schema_Array(Block)),
  }).annotate({ identifier: "ExpenseDocument" }),
);

export type ExpenseDocument = typeof ExpenseDocument.Type;

export const AnalyzeExpenseResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentMetadata: optionalKey(DocumentMetadata),
    ExpenseDocuments: optionalKey(Schema_Array(ExpenseDocument)),
  }),
);

export type AnalyzeExpenseResponse = typeof AnalyzeExpenseResponse.Type;

export const GetExpenseAnalysisResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentMetadata: optionalKey(DocumentMetadata),
    JobStatus: optionalKey(JobStatus),
    NextToken: optionalKey(PaginationToken),
    ExpenseDocuments: optionalKey(Schema_Array(ExpenseDocument)),
    Warnings: optionalKey(Schema_Array(Warning)),
    StatusMessage: optionalKey(Schema_String),
    AnalyzeExpenseModelVersion: optionalKey(Schema_String),
  }),
);

export type GetExpenseAnalysisResponse = typeof GetExpenseAnalysisResponse.Type;

export const Extraction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LendingDocument: optionalKey(LendingDocument),
    ExpenseDocument: optionalKey(ExpenseDocument),
    IdentityDocument: optionalKey(IdentityDocument),
  }).annotate({ identifier: "Extraction" }),
);

export type Extraction = typeof Extraction.Type;

export const LendingResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Page: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PageClassification: optionalKey(PageClassification),
    Extractions: optionalKey(Schema_Array(Extraction)),
  }).annotate({ identifier: "LendingResult" }),
);

export type LendingResult = typeof LendingResult.Type;

export const GetLendingAnalysisResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentMetadata: optionalKey(DocumentMetadata),
    JobStatus: optionalKey(JobStatus),
    NextToken: optionalKey(PaginationToken),
    Results: optionalKey(Schema_Array(LendingResult)),
    Warnings: optionalKey(Schema_Array(Warning)),
    StatusMessage: optionalKey(Schema_String),
    AnalyzeLendingModelVersion: optionalKey(Schema_String),
  }),
);

export type GetLendingAnalysisResponse = typeof GetLendingAnalysisResponse.Type;
