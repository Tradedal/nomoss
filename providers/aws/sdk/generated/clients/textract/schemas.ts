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
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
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
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\s!\"#\\$%'&\\(\\)\\*\\+,\\-\\./:;=\\?@\\[\\\\\\]\\^_`\\{\\|\\}~><]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!aws:)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.\\-:]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9](-*[a-z0-9])*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z\\.\\-_]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:([a-z\\d-]+):sns:[a-zA-Z\\d-]{1,20}:\\w{12}:.+$)$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([a-z\\d-]+):iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9\\*\\-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    Code: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      ResourceType: Schema_optionalKey(Schema_String),
      QuotaCode: Schema_optionalKey(Schema_String),
      ServiceCode: Schema_optionalKey(Schema_String),
      Message: Schema_optionalKey(Schema_String),
      Code: Schema_optionalKey(Schema_String),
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
  Schema_Union([
    Schema_Literal("TABLES"),
    Schema_Literal("FORMS"),
    Schema_Literal("QUERIES"),
    Schema_Literal("SIGNATURES"),
    Schema_Literal("LAYOUT"),
  ]).annotate({ identifier: "FeatureType" }),
);

export type FeatureType = typeof FeatureType.Type;

export const DocumentMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Pages: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "DocumentMetadata" }),
);

export type DocumentMetadata = typeof DocumentMetadata.Type;

export const AdapterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "AdapterName" }),
  ),
);

export type AdapterName = typeof AdapterName.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const AdapterDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "AdapterDescription" }),
  ),
);

export type AdapterDescription = typeof AdapterDescription.Type;

export const AutoUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "AutoUpdate" }),
);

export type AutoUpdate = typeof AutoUpdate.Type;

export const AdapterId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AdapterId" }),
  ),
);

export type AdapterId = typeof AdapterId.Type;

export const KMSKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "KMSKeyId" }),
  ),
);

export type KMSKeyId = typeof KMSKeyId.Type;

export const AdapterVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "AdapterVersion" }),
  ),
);

export type AdapterVersion = typeof AdapterVersion.Type;

export const AdapterVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("AT_RISK"),
    Schema_Literal("DEPRECATED"),
    Schema_Literal("CREATION_ERROR"),
    Schema_Literal("CREATION_IN_PROGRESS"),
  ]).annotate({ identifier: "AdapterVersionStatus" }),
);

export type AdapterVersionStatus = typeof AdapterVersionStatus.Type;

export const AdapterVersionStatusMessage = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_2.annotate({ identifier: "AdapterVersionStatusMessage" }),
    ),
);

export type AdapterVersionStatusMessage =
  typeof AdapterVersionStatusMessage.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("PARTIAL_SUCCESS"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const Warning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(Schema_String),
    Pages: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Warning" }),
);

export type Warning = typeof Warning.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const JobTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_6.annotate({ identifier: "JobTag" }),
  ),
);

export type JobTag = typeof JobTag.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ImageBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10485760).annotate({ identifier: "ImageBlob" }),
  ),
);

export type ImageBlob = typeof ImageBlob.Type;

export const HumanLoopName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(63),
    schemaPattern_7.annotate({ identifier: "HumanLoopName" }),
  ),
);

export type HumanLoopName = typeof HumanLoopName.Type;

export const FlowDefinitionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "FlowDefinitionArn" }),
  ),
);

export type FlowDefinitionArn = typeof FlowDefinitionArn.Type;

export const BlockType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("KEY_VALUE_SET"),
    Schema_Literal("PAGE"),
    Schema_Literal("LINE"),
    Schema_Literal("WORD"),
    Schema_Literal("TABLE"),
    Schema_Literal("CELL"),
    Schema_Literal("SELECTION_ELEMENT"),
    Schema_Literal("MERGED_CELL"),
    Schema_Literal("TITLE"),
    Schema_Literal("QUERY"),
    Schema_Literal("QUERY_RESULT"),
    Schema_Literal("SIGNATURE"),
    Schema_Literal("TABLE_TITLE"),
    Schema_Literal("TABLE_FOOTER"),
    Schema_Literal("LAYOUT_TEXT"),
    Schema_Literal("LAYOUT_TITLE"),
    Schema_Literal("LAYOUT_HEADER"),
    Schema_Literal("LAYOUT_FOOTER"),
    Schema_Literal("LAYOUT_SECTION_HEADER"),
    Schema_Literal("LAYOUT_PAGE_NUMBER"),
    Schema_Literal("LAYOUT_LIST"),
    Schema_Literal("LAYOUT_FIGURE"),
    Schema_Literal("LAYOUT_TABLE"),
    Schema_Literal("LAYOUT_KEY_VALUE"),
  ]).annotate({ identifier: "BlockType" }),
);

export type BlockType = typeof BlockType.Type;

export const TextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HANDWRITING"),
    Schema_Literal("PRINTED"),
  ]).annotate({ identifier: "TextType" }),
);

export type TextType = typeof TextType.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("KEY"),
    Schema_Literal("VALUE"),
    Schema_Literal("COLUMN_HEADER"),
    Schema_Literal("TABLE_TITLE"),
    Schema_Literal("TABLE_FOOTER"),
    Schema_Literal("TABLE_SECTION_TITLE"),
    Schema_Literal("TABLE_SUMMARY"),
    Schema_Literal("STRUCTURED_TABLE"),
    Schema_Literal("SEMI_STRUCTURED_TABLE"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const SelectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SELECTED"),
    Schema_Literal("NOT_SELECTED"),
  ]).annotate({ identifier: "SelectionStatus" }),
);

export type SelectionStatus = typeof SelectionStatus.Type;

export const HumanLoopArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "HumanLoopArn" }),
  ),
);

export type HumanLoopArn = typeof HumanLoopArn.Type;

export const SynthesizedJsonHumanLoopActivationConditionsEvaluationResults =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10240).annotate({
        identifier:
          "SynthesizedJsonHumanLoopActivationConditionsEvaluationResults",
      }),
    ),
  );

export type SynthesizedJsonHumanLoopActivationConditionsEvaluationResults =
  typeof SynthesizedJsonHumanLoopActivationConditionsEvaluationResults.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_8.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(255),
    schemaPattern_9.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3ObjectName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "S3ObjectName" }),
  ),
);

export type S3ObjectName = typeof S3ObjectName.Type;

export const EvaluationMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    F1Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Precision: Schema_optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Recall: Schema_optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "EvaluationMetric" }),
);

export type EvaluationMetric = typeof EvaluationMetric.Type;

export const SNSTopicArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "SNSTopicArn" }),
  ),
);

export type SNSTopicArn = typeof SNSTopicArn.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_11.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const S3ObjectVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_5.annotate({ identifier: "S3ObjectVersion" }),
  ),
);

export type S3ObjectVersion = typeof S3ObjectVersion.Type;

export const ContentClassifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FreeOfPersonallyIdentifiableInformation"),
    Schema_Literal("FreeOfAdultContent"),
  ]).annotate({ identifier: "ContentClassifier" }),
);

export type ContentClassifier = typeof ContentClassifier.Type;

export const QueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_2.annotate({ identifier: "QueryInput" }),
  ),
);

export type QueryInput = typeof QueryInput.Type;

export const QueryPage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(9),
    schemaPattern_12.annotate({ identifier: "QueryPage" }),
  ),
);

export type QueryPage = typeof QueryPage.Type;

export const AdapterPage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(9),
    schemaPattern_12.annotate({ identifier: "AdapterPage" }),
  ),
);

export type AdapterPage = typeof AdapterPage.Type;

export const BoundingBox = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Width: Schema_optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Height: Schema_optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Left: Schema_optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Top: Schema_optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "BoundingBox" }),
);

export type BoundingBox = typeof BoundingBox.Type;

export const Point = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    X: Schema_optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    Y: Schema_optionalKey(
      Schema_Number.annotate({ format: "float", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "Point" }),
);

export type Point = typeof Point.Type;

export const RelationshipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("VALUE"),
    Schema_Literal("CHILD"),
    Schema_Literal("COMPLEX_FEATURES"),
    Schema_Literal("MERGED_CELL"),
    Schema_Literal("TITLE"),
    Schema_Literal("ANSWER"),
    Schema_Literal("TABLE"),
    Schema_Literal("TABLE_TITLE"),
    Schema_Literal("TABLE_FOOTER"),
  ]).annotate({ identifier: "RelationshipType" }),
);

export type RelationshipType = typeof RelationshipType.Type;

export const ExpenseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(Schema_String),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ExpenseType" }),
);

export type ExpenseType = typeof ExpenseType.Type;

export const ExpenseCurrency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(Schema_String),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ExpenseCurrency" }),
);

export type ExpenseCurrency = typeof ExpenseCurrency.Type;

export const ExpenseGroupProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Types: Schema_optionalKey(Schema_Array(Schema_String)),
    Id: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ExpenseGroupProperty" }),
);

export type ExpenseGroupProperty = typeof ExpenseGroupProperty.Type;

export const SplitDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Index: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Pages: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SplitDocument" }),
);

export type SplitDocument = typeof SplitDocument.Type;

export const DetectedSignature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "DetectedSignature" }),
);

export type DetectedSignature = typeof DetectedSignature.Type;

export const UndetectedSignature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }).annotate({ identifier: "UndetectedSignature" }),
);

export type UndetectedSignature = typeof UndetectedSignature.Type;

export const ValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("DATE").annotate({ identifier: "ValueType" }),
);

export type ValueType = typeof ValueType.Type;

export const CreateAdapterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterId: Schema_optionalKey(AdapterId),
  }),
);

export type CreateAdapterResponse = typeof CreateAdapterResponse.Type;

export const DeleteAdapterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterId: AdapterId,
  }),
);

export type DeleteAdapterRequest = typeof DeleteAdapterRequest.Type;

export const GetAdapterRequest = DeleteAdapterRequest;

export type GetAdapterRequest = typeof GetAdapterRequest.Type;

export const UpdateAdapterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterId: AdapterId,
    Description: Schema_optionalKey(AdapterDescription),
    AdapterName: Schema_optionalKey(AdapterName),
    AutoUpdate: Schema_optionalKey(AutoUpdate),
  }),
);

export type UpdateAdapterRequest = typeof UpdateAdapterRequest.Type;

export const UpdateAdapterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterId: Schema_optionalKey(AdapterId),
    AdapterName: Schema_optionalKey(AdapterName),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(AdapterDescription),
    FeatureTypes: Schema_optionalKey(Schema_Array(FeatureType)),
    AutoUpdate: Schema_optionalKey(AutoUpdate),
  }),
);

export type UpdateAdapterResponse = typeof UpdateAdapterResponse.Type;

export const AdapterOverview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterId: Schema_optionalKey(AdapterId),
    AdapterName: Schema_optionalKey(AdapterName),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FeatureTypes: Schema_optionalKey(Schema_Array(FeatureType)),
  }).annotate({ identifier: "AdapterOverview" }),
);

export type AdapterOverview = typeof AdapterOverview.Type;

export const CreateAdapterVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AdapterId: Schema_optionalKey(AdapterId),
      AdapterVersion: Schema_optionalKey(AdapterVersion),
    }),
);

export type CreateAdapterVersionResponse =
  typeof CreateAdapterVersionResponse.Type;

export const DeleteAdapterVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AdapterId: AdapterId,
      AdapterVersion: AdapterVersion,
    }),
);

export type DeleteAdapterVersionRequest =
  typeof DeleteAdapterVersionRequest.Type;

export const GetAdapterVersionRequest = DeleteAdapterVersionRequest;

export type GetAdapterVersionRequest = typeof GetAdapterVersionRequest.Type;

export const AdapterVersionOverview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterId: Schema_optionalKey(AdapterId),
    AdapterVersion: Schema_optionalKey(AdapterVersion),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FeatureTypes: Schema_optionalKey(Schema_Array(FeatureType)),
    Status: Schema_optionalKey(AdapterVersionStatus),
    StatusMessage: Schema_optionalKey(AdapterVersionStatusMessage),
  }).annotate({ identifier: "AdapterVersionOverview" }),
);

export type AdapterVersionOverview = typeof AdapterVersionOverview.Type;

export const GetLendingAnalysisSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: JobId,
    }),
  );

export type GetLendingAnalysisSummaryRequest =
  typeof GetLendingAnalysisSummaryRequest.Type;

export const StartDocumentAnalysisResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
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
  Schema_Struct({
    JobId: JobId,
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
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
  Schema_Struct({
    AdapterId: Schema_optionalKey(AdapterId),
    AfterCreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BeforeCreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListAdapterVersionsRequest = typeof ListAdapterVersionsRequest.Type;

export const ListAdaptersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AfterCreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    BeforeCreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListAdaptersRequest = typeof ListAdaptersRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Prediction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(NonEmptyString),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Prediction" }),
);

export type Prediction = typeof Prediction.Type;

export const HumanLoopActivationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanLoopArn: Schema_optionalKey(HumanLoopArn),
    HumanLoopActivationReasons: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    ),
    HumanLoopActivationConditionsEvaluationResults: Schema_optionalKey(
      SynthesizedJsonHumanLoopActivationConditionsEvaluationResults,
    ),
  }).annotate({ identifier: "HumanLoopActivationOutput" }),
);

export type HumanLoopActivationOutput = typeof HumanLoopActivationOutput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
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
  Schema_Struct({
    S3Bucket: S3Bucket,
    S3Prefix: Schema_optionalKey(S3ObjectName),
  }).annotate({ identifier: "OutputConfig" }),
);

export type OutputConfig = typeof OutputConfig.Type;

export const AdapterVersionEvaluationMetric = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Baseline: Schema_optionalKey(EvaluationMetric),
      AdapterVersion: Schema_optionalKey(EvaluationMetric),
      FeatureType: Schema_optionalKey(FeatureType),
    }).annotate({ identifier: "AdapterVersionEvaluationMetric" }),
);

export type AdapterVersionEvaluationMetric =
  typeof AdapterVersionEvaluationMetric.Type;

export const NotificationChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SNSTopicArn: SNSTopicArn,
    RoleArn: RoleArn,
  }).annotate({ identifier: "NotificationChannel" }),
);

export type NotificationChannel = typeof NotificationChannel.Type;

export const S3Object = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bucket: Schema_optionalKey(S3Bucket),
    Name: Schema_optionalKey(S3ObjectName),
    Version: Schema_optionalKey(S3ObjectVersion),
  }).annotate({ identifier: "S3Object" }),
);

export type S3Object = typeof S3Object.Type;

export const HumanLoopDataAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentClassifiers: Schema_optionalKey(
      Schema_Array(ContentClassifier).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(256),
      ),
    ),
  }).annotate({ identifier: "HumanLoopDataAttributes" }),
);

export type HumanLoopDataAttributes = typeof HumanLoopDataAttributes.Type;

export const Query = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: QueryInput,
    Alias: Schema_optionalKey(QueryInput),
    Pages: Schema_optionalKey(
      Schema_Array(QueryPage).check(Schema_isMinLength(1)),
    ),
  }).annotate({ identifier: "Query" }),
);

export type Query = typeof Query.Type;

export const Adapter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterId: AdapterId,
    Pages: Schema_optionalKey(
      Schema_Array(AdapterPage).check(Schema_isMinLength(1)),
    ),
    Version: AdapterVersion,
  }).annotate({ identifier: "Adapter" }),
);

export type Adapter = typeof Adapter.Type;

export const Geometry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BoundingBox: Schema_optionalKey(BoundingBox),
    Polygon: Schema_optionalKey(Schema_Array(Point)),
    RotationAngle: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Geometry" }),
);

export type Geometry = typeof Geometry.Type;

export const Relationship = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(RelationshipType),
    Ids: Schema_optionalKey(Schema_Array(NonEmptyString)),
  }).annotate({ identifier: "Relationship" }),
);

export type Relationship = typeof Relationship.Type;

export const DocumentGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(NonEmptyString),
    SplitDocuments: Schema_optionalKey(Schema_Array(SplitDocument)),
    DetectedSignatures: Schema_optionalKey(Schema_Array(DetectedSignature)),
    UndetectedSignatures: Schema_optionalKey(Schema_Array(UndetectedSignature)),
  }).annotate({ identifier: "DocumentGroup" }),
);

export type DocumentGroup = typeof DocumentGroup.Type;

export const NormalizedValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(Schema_String),
    ValueType: Schema_optionalKey(ValueType),
  }).annotate({ identifier: "NormalizedValue" }),
);

export type NormalizedValue = typeof NormalizedValue.Type;

export const ListAdaptersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Adapters: Schema_optionalKey(Schema_Array(AdapterOverview)),
    NextToken: Schema_optionalKey(PaginationToken),
  }),
);

export type ListAdaptersResponse = typeof ListAdaptersResponse.Type;

export const ListAdapterVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AdapterVersions: Schema_optionalKey(Schema_Array(AdapterVersionOverview)),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
);

export type ListAdapterVersionsResponse =
  typeof ListAdapterVersionsResponse.Type;

export const PageClassification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PageType: Schema_Array(Prediction),
    PageNumber: Schema_Array(Prediction),
  }).annotate({ identifier: "PageClassification" }),
);

export type PageClassification = typeof PageClassification.Type;

export const CreateAdapterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterName: AdapterName,
    ClientRequestToken: Schema_optionalKey(ClientRequestToken),
    Description: Schema_optionalKey(AdapterDescription),
    FeatureTypes: Schema_Array(FeatureType),
    AutoUpdate: Schema_optionalKey(AutoUpdate),
    Tags: Schema_optionalKey(TagMap),
  }),
);

export type CreateAdapterRequest = typeof CreateAdapterRequest.Type;

export const GetAdapterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterId: Schema_optionalKey(AdapterId),
    AdapterName: Schema_optionalKey(AdapterName),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(AdapterDescription),
    FeatureTypes: Schema_optionalKey(Schema_Array(FeatureType)),
    AutoUpdate: Schema_optionalKey(AutoUpdate),
    Tags: Schema_optionalKey(TagMap),
  }),
);

export type GetAdapterResponse = typeof GetAdapterResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(TagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: AmazonResourceName,
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const Document = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Bytes: Schema_optionalKey(ImageBlob),
    S3Object: Schema_optionalKey(S3Object),
  }).annotate({ identifier: "Document" }),
);

export type Document = typeof Document.Type;

export const AdapterVersionDatasetConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ManifestS3Object: Schema_optionalKey(S3Object),
    }).annotate({ identifier: "AdapterVersionDatasetConfig" }),
);

export type AdapterVersionDatasetConfig =
  typeof AdapterVersionDatasetConfig.Type;

export const DocumentLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Object: Schema_optionalKey(S3Object),
  }).annotate({ identifier: "DocumentLocation" }),
);

export type DocumentLocation = typeof DocumentLocation.Type;

export const HumanLoopConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanLoopName: HumanLoopName,
    FlowDefinitionArn: FlowDefinitionArn,
    DataAttributes: Schema_optionalKey(HumanLoopDataAttributes),
  }).annotate({ identifier: "HumanLoopConfig" }),
);

export type HumanLoopConfig = typeof HumanLoopConfig.Type;

export const QueriesConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Queries: Schema_Array(Query).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "QueriesConfig" }),
);

export type QueriesConfig = typeof QueriesConfig.Type;

export const AdaptersConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Adapters: Schema_Array(Adapter).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "AdaptersConfig" }),
);

export type AdaptersConfig = typeof AdaptersConfig.Type;

export const ExpenseDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(Schema_String),
    Geometry: Schema_optionalKey(Geometry),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ExpenseDetection" }),
);

export type ExpenseDetection = typeof ExpenseDetection.Type;

export const SignatureDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Geometry: Schema_optionalKey(Geometry),
  }).annotate({ identifier: "SignatureDetection" }),
);

export type SignatureDetection = typeof SignatureDetection.Type;

export const LendingDetection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_optionalKey(Schema_String),
    SelectionStatus: Schema_optionalKey(SelectionStatus),
    Geometry: Schema_optionalKey(Geometry),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "LendingDetection" }),
);

export type LendingDetection = typeof LendingDetection.Type;

export const Block = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BlockType: Schema_optionalKey(BlockType),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Text: Schema_optionalKey(Schema_String),
    TextType: Schema_optionalKey(TextType),
    RowIndex: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ColumnIndex: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    RowSpan: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    ColumnSpan: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Geometry: Schema_optionalKey(Geometry),
    Id: Schema_optionalKey(NonEmptyString),
    Relationships: Schema_optionalKey(Schema_Array(Relationship)),
    EntityTypes: Schema_optionalKey(Schema_Array(EntityType)),
    SelectionStatus: Schema_optionalKey(SelectionStatus),
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Query: Schema_optionalKey(Query),
  }).annotate({ identifier: "Block" }),
);

export type Block = typeof Block.Type;

export const LendingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentGroups: Schema_optionalKey(Schema_Array(DocumentGroup)),
    UndetectedDocumentTypes: Schema_optionalKey(Schema_Array(NonEmptyString)),
  }).annotate({ identifier: "LendingSummary" }),
);

export type LendingSummary = typeof LendingSummary.Type;

export const AnalyzeIDDetections = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_String,
    NormalizedValue: Schema_optionalKey(NormalizedValue),
    Confidence: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "AnalyzeIDDetections" }),
);

export type AnalyzeIDDetections = typeof AnalyzeIDDetections.Type;

export const AnalyzeExpenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Document: Document,
  }),
);

export type AnalyzeExpenseRequest = typeof AnalyzeExpenseRequest.Type;

export const AnalyzeIDRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentPages: Schema_Array(Document).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
  }),
);

export type AnalyzeIDRequest = typeof AnalyzeIDRequest.Type;

export const DetectDocumentTextRequest = AnalyzeExpenseRequest;

export type DetectDocumentTextRequest = typeof DetectDocumentTextRequest.Type;

export const CreateAdapterVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AdapterId: AdapterId,
      ClientRequestToken: Schema_optionalKey(ClientRequestToken),
      DatasetConfig: AdapterVersionDatasetConfig,
      KMSKeyId: Schema_optionalKey(KMSKeyId),
      OutputConfig: OutputConfig,
      Tags: Schema_optionalKey(TagMap),
    }),
);

export type CreateAdapterVersionRequest =
  typeof CreateAdapterVersionRequest.Type;

export const GetAdapterVersionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AdapterId: Schema_optionalKey(AdapterId),
    AdapterVersion: Schema_optionalKey(AdapterVersion),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FeatureTypes: Schema_optionalKey(Schema_Array(FeatureType)),
    Status: Schema_optionalKey(AdapterVersionStatus),
    StatusMessage: Schema_optionalKey(AdapterVersionStatusMessage),
    DatasetConfig: Schema_optionalKey(AdapterVersionDatasetConfig),
    KMSKeyId: Schema_optionalKey(KMSKeyId),
    OutputConfig: Schema_optionalKey(OutputConfig),
    EvaluationMetrics: Schema_optionalKey(
      Schema_Array(AdapterVersionEvaluationMetric),
    ),
    Tags: Schema_optionalKey(TagMap),
  }),
);

export type GetAdapterVersionResponse = typeof GetAdapterVersionResponse.Type;

export const StartDocumentTextDetectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentLocation: DocumentLocation,
      ClientRequestToken: Schema_optionalKey(ClientRequestToken),
      JobTag: Schema_optionalKey(JobTag),
      NotificationChannel: Schema_optionalKey(NotificationChannel),
      OutputConfig: Schema_optionalKey(OutputConfig),
      KMSKeyId: Schema_optionalKey(KMSKeyId),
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
  Schema_Struct({
    Document: Document,
    FeatureTypes: Schema_Array(FeatureType),
    HumanLoopConfig: Schema_optionalKey(HumanLoopConfig),
    QueriesConfig: Schema_optionalKey(QueriesConfig),
    AdaptersConfig: Schema_optionalKey(AdaptersConfig),
  }),
);

export type AnalyzeDocumentRequest = typeof AnalyzeDocumentRequest.Type;

export const StartDocumentAnalysisRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DocumentLocation: DocumentLocation,
      FeatureTypes: Schema_Array(FeatureType),
      ClientRequestToken: Schema_optionalKey(ClientRequestToken),
      JobTag: Schema_optionalKey(JobTag),
      NotificationChannel: Schema_optionalKey(NotificationChannel),
      OutputConfig: Schema_optionalKey(OutputConfig),
      KMSKeyId: Schema_optionalKey(KMSKeyId),
      QueriesConfig: Schema_optionalKey(QueriesConfig),
      AdaptersConfig: Schema_optionalKey(AdaptersConfig),
    }),
);

export type StartDocumentAnalysisRequest =
  typeof StartDocumentAnalysisRequest.Type;

export const ExpenseField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(ExpenseType),
    LabelDetection: Schema_optionalKey(ExpenseDetection),
    ValueDetection: Schema_optionalKey(ExpenseDetection),
    PageNumber: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    Currency: Schema_optionalKey(ExpenseCurrency),
    GroupProperties: Schema_optionalKey(Schema_Array(ExpenseGroupProperty)),
  }).annotate({ identifier: "ExpenseField" }),
);

export type ExpenseField = typeof ExpenseField.Type;

export const LendingField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(Schema_String),
    KeyDetection: Schema_optionalKey(LendingDetection),
    ValueDetections: Schema_optionalKey(Schema_Array(LendingDetection)),
  }).annotate({ identifier: "LendingField" }),
);

export type LendingField = typeof LendingField.Type;

export const AnalyzeDocumentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentMetadata: Schema_optionalKey(DocumentMetadata),
    Blocks: Schema_optionalKey(Schema_Array(Block)),
    HumanLoopActivationOutput: Schema_optionalKey(HumanLoopActivationOutput),
    AnalyzeDocumentModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type AnalyzeDocumentResponse = typeof AnalyzeDocumentResponse.Type;

export const DetectDocumentTextResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentMetadata: Schema_optionalKey(DocumentMetadata),
    Blocks: Schema_optionalKey(Schema_Array(Block)),
    DetectDocumentTextModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type DetectDocumentTextResponse = typeof DetectDocumentTextResponse.Type;

export const GetDocumentAnalysisResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DocumentMetadata: Schema_optionalKey(DocumentMetadata),
      JobStatus: Schema_optionalKey(JobStatus),
      NextToken: Schema_optionalKey(PaginationToken),
      Blocks: Schema_optionalKey(Schema_Array(Block)),
      Warnings: Schema_optionalKey(Schema_Array(Warning)),
      StatusMessage: Schema_optionalKey(Schema_String),
      AnalyzeDocumentModelVersion: Schema_optionalKey(Schema_String),
    }),
);

export type GetDocumentAnalysisResponse =
  typeof GetDocumentAnalysisResponse.Type;

export const GetDocumentTextDetectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentMetadata: Schema_optionalKey(DocumentMetadata),
      JobStatus: Schema_optionalKey(JobStatus),
      NextToken: Schema_optionalKey(PaginationToken),
      Blocks: Schema_optionalKey(Schema_Array(Block)),
      Warnings: Schema_optionalKey(Schema_Array(Warning)),
      StatusMessage: Schema_optionalKey(Schema_String),
      DetectDocumentTextModelVersion: Schema_optionalKey(Schema_String),
    }),
  );

export type GetDocumentTextDetectionResponse =
  typeof GetDocumentTextDetectionResponse.Type;

export const GetLendingAnalysisSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DocumentMetadata: Schema_optionalKey(DocumentMetadata),
      JobStatus: Schema_optionalKey(JobStatus),
      Summary: Schema_optionalKey(LendingSummary),
      Warnings: Schema_optionalKey(Schema_Array(Warning)),
      StatusMessage: Schema_optionalKey(Schema_String),
      AnalyzeLendingModelVersion: Schema_optionalKey(Schema_String),
    }),
  );

export type GetLendingAnalysisSummaryResponse =
  typeof GetLendingAnalysisSummaryResponse.Type;

export const IdentityDocumentField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(AnalyzeIDDetections),
    ValueDetection: Schema_optionalKey(AnalyzeIDDetections),
  }).annotate({ identifier: "IdentityDocumentField" }),
);

export type IdentityDocumentField = typeof IdentityDocumentField.Type;

export const LineItemFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LineItemExpenseFields: Schema_optionalKey(Schema_Array(ExpenseField)),
  }).annotate({ identifier: "LineItemFields" }),
);

export type LineItemFields = typeof LineItemFields.Type;

export const LendingDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LendingFields: Schema_optionalKey(Schema_Array(LendingField)),
    SignatureDetections: Schema_optionalKey(Schema_Array(SignatureDetection)),
  }).annotate({ identifier: "LendingDocument" }),
);

export type LendingDocument = typeof LendingDocument.Type;

export const IdentityDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentIndex: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    IdentityDocumentFields: Schema_optionalKey(
      Schema_Array(IdentityDocumentField),
    ),
    Blocks: Schema_optionalKey(Schema_Array(Block)),
  }).annotate({ identifier: "IdentityDocument" }),
);

export type IdentityDocument = typeof IdentityDocument.Type;

export const LineItemGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LineItemGroupIndex: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    LineItems: Schema_optionalKey(Schema_Array(LineItemFields)),
  }).annotate({ identifier: "LineItemGroup" }),
);

export type LineItemGroup = typeof LineItemGroup.Type;

export const AnalyzeIDResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityDocuments: Schema_optionalKey(Schema_Array(IdentityDocument)),
    DocumentMetadata: Schema_optionalKey(DocumentMetadata),
    AnalyzeIDModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type AnalyzeIDResponse = typeof AnalyzeIDResponse.Type;

export const ExpenseDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExpenseIndex: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SummaryFields: Schema_optionalKey(Schema_Array(ExpenseField)),
    LineItemGroups: Schema_optionalKey(Schema_Array(LineItemGroup)),
    Blocks: Schema_optionalKey(Schema_Array(Block)),
  }).annotate({ identifier: "ExpenseDocument" }),
);

export type ExpenseDocument = typeof ExpenseDocument.Type;

export const AnalyzeExpenseResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentMetadata: Schema_optionalKey(DocumentMetadata),
    ExpenseDocuments: Schema_optionalKey(Schema_Array(ExpenseDocument)),
  }),
);

export type AnalyzeExpenseResponse = typeof AnalyzeExpenseResponse.Type;

export const GetExpenseAnalysisResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentMetadata: Schema_optionalKey(DocumentMetadata),
    JobStatus: Schema_optionalKey(JobStatus),
    NextToken: Schema_optionalKey(PaginationToken),
    ExpenseDocuments: Schema_optionalKey(Schema_Array(ExpenseDocument)),
    Warnings: Schema_optionalKey(Schema_Array(Warning)),
    StatusMessage: Schema_optionalKey(Schema_String),
    AnalyzeExpenseModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type GetExpenseAnalysisResponse = typeof GetExpenseAnalysisResponse.Type;

export const Extraction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LendingDocument: Schema_optionalKey(LendingDocument),
    ExpenseDocument: Schema_optionalKey(ExpenseDocument),
    IdentityDocument: Schema_optionalKey(IdentityDocument),
  }).annotate({ identifier: "Extraction" }),
);

export type Extraction = typeof Extraction.Type;

export const LendingResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Page: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    PageClassification: Schema_optionalKey(PageClassification),
    Extractions: Schema_optionalKey(Schema_Array(Extraction)),
  }).annotate({ identifier: "LendingResult" }),
);

export type LendingResult = typeof LendingResult.Type;

export const GetLendingAnalysisResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DocumentMetadata: Schema_optionalKey(DocumentMetadata),
    JobStatus: Schema_optionalKey(JobStatus),
    NextToken: Schema_optionalKey(PaginationToken),
    Results: Schema_optionalKey(Schema_Array(LendingResult)),
    Warnings: Schema_optionalKey(Schema_Array(Warning)),
    StatusMessage: Schema_optionalKey(Schema_String),
    AnalyzeLendingModelVersion: Schema_optionalKey(Schema_String),
  }),
);

export type GetLendingAnalysisResponse = typeof GetLendingAnalysisResponse.Type;
