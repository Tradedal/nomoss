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
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z0-9-]_?)+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{0,256}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{0,10000}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\p{ASCII}{0,8192}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{1,10000}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\P{M}\\p{M}]{0,20000}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\\d:)?(\\d{12}:)?(((key\\/)?[a-zA-Z0-9-_]+)|(alias\\/[a-zA-Z0-9:/_-]+))$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-\\w.]+\\/[-\\w.+]+$", "u")),
);

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const ClientTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ClientTokenString" }),
  ),
);

export type ClientTokenString = typeof ClientTokenString.Type;

export const ParallelDataStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ParallelDataStatus" }),
);

export type ParallelDataStatus = typeof ParallelDataStatus.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10000),
    schemaPattern_4.annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof String1.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_5.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const TerminologyDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CSV"),
    Schema_Literal("TMX"),
    Schema_Literal("TSV"),
  ]).annotate({ identifier: "TerminologyDataFormat" }),
);

export type TerminologyDataFormat = typeof TerminologyDataFormat.Type;

export const MergeStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("OVERWRITE").annotate({ identifier: "MergeStrategy" }),
);

export type MergeStrategy = typeof MergeStrategy.Type;

export const DisplayLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("de"),
    Schema_Literal("en"),
    Schema_Literal("es"),
    Schema_Literal("fr"),
    Schema_Literal("it"),
    Schema_Literal("ja"),
    Schema_Literal("ko"),
    Schema_Literal("pt"),
    Schema_Literal("zh"),
    Schema_Literal("zh-TW"),
  ]).annotate({ identifier: "DisplayLanguageCode" }),
);

export type DisplayLanguageCode = typeof DisplayLanguageCode.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192),
    schemaPattern_6.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const LanguageCodeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(5).annotate({ identifier: "LanguageCodeString" }),
  ),
);

export type LanguageCodeString = typeof LanguageCodeString.Type;

export const JobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "JobName" }),
  ),
);

export type JobName = typeof JobName.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("COMPLETED_WITH_ERROR"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOP_REQUESTED"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const TranslatedDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Content: Schema_String,
  }).annotate({ identifier: "TranslatedDocument" }),
);

export type TranslatedDocument = typeof TranslatedDocument.Type;

export const BoundedLengthString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10000),
    schemaPattern_8.annotate({ identifier: "BoundedLengthString" }),
  ),
);

export type BoundedLengthString = typeof BoundedLengthString.Type;

export const TranslatedTextString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(20000),
    schemaPattern_9.annotate({ identifier: "TranslatedTextString" }),
  ),
);

export type TranslatedTextString = typeof TranslatedTextString.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_10.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof S3Uri.Type;

export const ParallelDataFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TSV"),
    Schema_Literal("CSV"),
    Schema_Literal("TMX"),
  ]).annotate({ identifier: "ParallelDataFormat" }),
);

export type ParallelDataFormat = typeof ParallelDataFormat.Type;

export const EncryptionKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("KMS").annotate({ identifier: "EncryptionKeyType" }),
);

export type EncryptionKeyType = typeof EncryptionKeyType.Type;

export const EncryptionKeyID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(400),
    schemaPattern_11.annotate({ identifier: "EncryptionKeyID" }),
  ),
);

export type EncryptionKeyID = typeof EncryptionKeyID.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const JobDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TranslatedDocumentsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    DocumentsWithErrorsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    InputDocumentsCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "JobDetails" }),
);

export type JobDetails = typeof JobDetails.Type;

export const ParallelDataArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "ParallelDataArn" }),
  ),
);

export type ParallelDataArn = typeof ParallelDataArn.Type;

export const TerminologyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "TerminologyArn" }),
  ),
);

export type TerminologyArn = typeof TerminologyArn.Type;

export const Directionality = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("UNI"), Schema_Literal("MULTI")]).annotate({
    identifier: "Directionality",
  }),
);

export type Directionality = typeof Directionality.Type;

export const TerminologyFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(10485760).annotate({
      identifier: "TerminologyFile",
    }),
  ),
);

export type TerminologyFile = typeof TerminologyFile.Type;

export const LocalizedNameString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "LocalizedNameString" }),
  ),
);

export type LocalizedNameString = typeof LocalizedNameString.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "ContentType" }),
  ),
);

export type ContentType = typeof ContentType.Type;

export const Formality = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FORMAL"), Schema_Literal("INFORMAL")]).annotate(
    { identifier: "Formality" },
  ),
);

export type Formality = typeof Formality.Type;

export const Profanity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("MASK").annotate({ identifier: "Profanity" }),
);

export type Profanity = typeof Profanity.Type;

export const Brevity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ON").annotate({ identifier: "Brevity" }),
);

export type Brevity = typeof Brevity.Type;

export const DocumentContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(102400).annotate({ identifier: "DocumentContent" }),
  ),
);

export type DocumentContent = typeof DocumentContent.Type;

export const DeleteParallelDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceName,
  }),
);

export type DeleteParallelDataRequest = typeof DeleteParallelDataRequest.Type;

export const DeleteTerminologyRequest = DeleteParallelDataRequest;

export type DeleteTerminologyRequest = typeof DeleteTerminologyRequest.Type;

export const GetParallelDataRequest = DeleteParallelDataRequest;

export type GetParallelDataRequest = typeof GetParallelDataRequest.Type;

export const CreateParallelDataResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Status: Schema_optionalKey(ParallelDataStatus),
  }),
);

export type CreateParallelDataResponse = typeof CreateParallelDataResponse.Type;

export const DeleteParallelDataResponse = CreateParallelDataResponse;

export type DeleteParallelDataResponse = typeof DeleteParallelDataResponse.Type;

export const UpdateParallelDataResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Status: Schema_optionalKey(ParallelDataStatus),
    LatestUpdateAttemptStatus: Schema_optionalKey(ParallelDataStatus),
    LatestUpdateAttemptAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type UpdateParallelDataResponse = typeof UpdateParallelDataResponse.Type;

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(String1),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const InvalidRequestException = InvalidParameterValueException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const LimitExceededException = InvalidParameterValueException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ConcurrentModificationException = InvalidParameterValueException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const ConflictException = InvalidParameterValueException;

export type ConflictException = typeof ConflictException.Type;

export const TooManyRequestsException = InvalidParameterValueException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const InternalServerException = InvalidParameterValueException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = InvalidParameterValueException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InvalidFilterException = InvalidParameterValueException;

export type InvalidFilterException = typeof InvalidFilterException.Type;

export const ServiceUnavailableException = InvalidParameterValueException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const TextSizeLimitExceededException = InvalidParameterValueException;

export type TextSizeLimitExceededException =
  typeof TextSizeLimitExceededException.Type;

export const ParallelDataDataLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RepositoryType: String1,
    Location: String1,
  }).annotate({ identifier: "ParallelDataDataLocation" }),
);

export type ParallelDataDataLocation = typeof ParallelDataDataLocation.Type;

export const TerminologyDataLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RepositoryType: String1,
    Location: String1,
  }).annotate({ identifier: "TerminologyDataLocation" }),
);

export type TerminologyDataLocation = typeof TerminologyDataLocation.Type;

export const Term = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceText: Schema_optionalKey(String1),
    TargetText: Schema_optionalKey(String1),
  }).annotate({ identifier: "Term" }),
);

export type Term = typeof Term.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(String1),
    ResourceArn: Schema_optionalKey(ResourceArn),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const DescribeTextTranslationJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: JobId,
    }),
  );

export type DescribeTextTranslationJobRequest =
  typeof DescribeTextTranslationJobRequest.Type;

export const StopTextTranslationJobRequest = DescribeTextTranslationJobRequest;

export type StopTextTranslationJobRequest =
  typeof StopTextTranslationJobRequest.Type;

export const GetTerminologyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceName,
    TerminologyDataFormat: Schema_optionalKey(TerminologyDataFormat),
  }),
);

export type GetTerminologyRequest = typeof GetTerminologyRequest.Type;

export const ListLanguagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DisplayLanguageCode: Schema_optionalKey(DisplayLanguageCode),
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

export type ListLanguagesRequest = typeof ListLanguagesRequest.Type;

export const ListParallelDataRequest = /* @__PURE__ */ initializeSchema(() =>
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
  }),
);

export type ListParallelDataRequest = typeof ListParallelDataRequest.Type;

export const ListTerminologiesRequest = ListParallelDataRequest;

export type ListTerminologiesRequest = typeof ListTerminologiesRequest.Type;

export const UnsupportedDisplayLanguageCodeException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(String1),
      DisplayLanguageCode: Schema_optionalKey(LanguageCodeString),
    }),
  );

export type UnsupportedDisplayLanguageCodeException =
  typeof UnsupportedDisplayLanguageCodeException.Type;

export const UnsupportedLanguagePairException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(String1),
      SourceLanguageCode: Schema_optionalKey(LanguageCodeString),
      TargetLanguageCode: Schema_optionalKey(LanguageCodeString),
    }),
  );

export type UnsupportedLanguagePairException =
  typeof UnsupportedLanguagePairException.Type;

export const DetectedLanguageLowConfidenceException =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(String1),
      DetectedLanguageCode: Schema_optionalKey(LanguageCodeString),
    }),
  );

export type DetectedLanguageLowConfidenceException =
  typeof DetectedLanguageLowConfidenceException.Type;

export const StartTextTranslationJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobStatus: Schema_optionalKey(JobStatus),
    }),
);

export type StartTextTranslationJobResponse =
  typeof StartTextTranslationJobResponse.Type;

export const StopTextTranslationJobResponse = StartTextTranslationJobResponse;

export type StopTextTranslationJobResponse =
  typeof StopTextTranslationJobResponse.Type;

export const TextTranslationJobFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobName: Schema_optionalKey(JobName),
    JobStatus: Schema_optionalKey(JobStatus),
    SubmittedBeforeTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmittedAfterTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TextTranslationJobFilter" }),
);

export type TextTranslationJobFilter = typeof TextTranslationJobFilter.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: ResourceArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ParallelDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: Schema_optionalKey(S3Uri),
    Format: Schema_optionalKey(ParallelDataFormat),
  }).annotate({ identifier: "ParallelDataConfig" }),
);

export type ParallelDataConfig = typeof ParallelDataConfig.Type;

export const EncryptionKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: EncryptionKeyType,
    Id: EncryptionKeyID,
  }).annotate({ identifier: "EncryptionKey" }),
);

export type EncryptionKey = typeof EncryptionKey.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TerminologyData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    File: TerminologyFile,
    Format: TerminologyDataFormat,
    Directionality: Schema_optionalKey(Directionality),
  }).annotate({ identifier: "TerminologyData" }),
);

export type TerminologyData = typeof TerminologyData.Type;

export const Language = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageName: LocalizedNameString,
    LanguageCode: LanguageCodeString,
  }).annotate({ identifier: "Language" }),
);

export type Language = typeof Language.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
    ContentType: ContentType,
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const TranslationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Formality: Schema_optionalKey(Formality),
    Profanity: Schema_optionalKey(Profanity),
    Brevity: Schema_optionalKey(Brevity),
  }).annotate({ identifier: "TranslationSettings" }),
);

export type TranslationSettings = typeof TranslationSettings.Type;

export const Document = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Content: DocumentContent,
    ContentType: ContentType,
  }).annotate({ identifier: "Document" }),
);

export type Document = typeof Document.Type;

export const AppliedTerminology = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Terms: Schema_optionalKey(Schema_Array(Term)),
  }).annotate({ identifier: "AppliedTerminology" }),
);

export type AppliedTerminology = typeof AppliedTerminology.Type;

export const ListTextTranslationJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filter: Schema_optionalKey(TextTranslationJobFilter),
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

export type ListTextTranslationJobsRequest =
  typeof ListTextTranslationJobsRequest.Type;

export const UpdateParallelDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceName,
    Description: Schema_optionalKey(Description),
    ParallelDataConfig: ParallelDataConfig,
    ClientToken: ClientTokenString,
  }),
);

export type UpdateParallelDataRequest = typeof UpdateParallelDataRequest.Type;

export const ParallelDataProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Arn: Schema_optionalKey(ParallelDataArn),
    Description: Schema_optionalKey(Description),
    Status: Schema_optionalKey(ParallelDataStatus),
    SourceLanguageCode: Schema_optionalKey(LanguageCodeString),
    TargetLanguageCodes: Schema_optionalKey(Schema_Array(LanguageCodeString)),
    ParallelDataConfig: Schema_optionalKey(ParallelDataConfig),
    Message: Schema_optionalKey(Schema_String),
    ImportedDataSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    ImportedRecordCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    FailedRecordCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    SkippedRecordCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    EncryptionKey: Schema_optionalKey(EncryptionKey),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestUpdateAttemptStatus: Schema_optionalKey(ParallelDataStatus),
    LatestUpdateAttemptAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ParallelDataProperties" }),
);

export type ParallelDataProperties = typeof ParallelDataProperties.Type;

export const TerminologyProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ResourceName),
    Description: Schema_optionalKey(Description),
    Arn: Schema_optionalKey(TerminologyArn),
    SourceLanguageCode: Schema_optionalKey(LanguageCodeString),
    TargetLanguageCodes: Schema_optionalKey(Schema_Array(LanguageCodeString)),
    EncryptionKey: Schema_optionalKey(EncryptionKey),
    SizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    TermCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Directionality: Schema_optionalKey(Directionality),
    Message: Schema_optionalKey(Schema_String),
    SkippedTermCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Format: Schema_optionalKey(TerminologyDataFormat),
  }).annotate({ identifier: "TerminologyProperties" }),
);

export type TerminologyProperties = typeof TerminologyProperties.Type;

export const OutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: S3Uri,
    EncryptionKey: Schema_optionalKey(EncryptionKey),
  }).annotate({ identifier: "OutputDataConfig" }),
);

export type OutputDataConfig = typeof OutputDataConfig.Type;

export const CreateParallelDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceName,
    Description: Schema_optionalKey(Description),
    ParallelDataConfig: ParallelDataConfig,
    EncryptionKey: Schema_optionalKey(EncryptionKey),
    ClientToken: ClientTokenString,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateParallelDataRequest = typeof CreateParallelDataRequest.Type;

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
    ResourceArn: ResourceArn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ImportTerminologyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ResourceName,
    MergeStrategy: MergeStrategy,
    Description: Schema_optionalKey(Description),
    TerminologyData: TerminologyData,
    EncryptionKey: Schema_optionalKey(EncryptionKey),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type ImportTerminologyRequest = typeof ImportTerminologyRequest.Type;

export const ListLanguagesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Languages: Schema_optionalKey(Schema_Array(Language)),
    DisplayLanguageCode: Schema_optionalKey(DisplayLanguageCode),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListLanguagesResponse = typeof ListLanguagesResponse.Type;

export const TranslateTextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: BoundedLengthString,
    TerminologyNames: Schema_optionalKey(Schema_Array(ResourceName)),
    SourceLanguageCode: LanguageCodeString,
    TargetLanguageCode: LanguageCodeString,
    Settings: Schema_optionalKey(TranslationSettings),
  }),
);

export type TranslateTextRequest = typeof TranslateTextRequest.Type;

export const TranslateDocumentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Document: Document,
    TerminologyNames: Schema_optionalKey(Schema_Array(ResourceName)),
    SourceLanguageCode: LanguageCodeString,
    TargetLanguageCode: LanguageCodeString,
    Settings: Schema_optionalKey(TranslationSettings),
  }),
);

export type TranslateDocumentRequest = typeof TranslateDocumentRequest.Type;

export const TranslateDocumentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TranslatedDocument: TranslatedDocument,
    SourceLanguageCode: LanguageCodeString,
    TargetLanguageCode: LanguageCodeString,
    AppliedTerminologies: Schema_optionalKey(Schema_Array(AppliedTerminology)),
    AppliedSettings: Schema_optionalKey(TranslationSettings),
  }),
);

export type TranslateDocumentResponse = typeof TranslateDocumentResponse.Type;

export const TranslateTextResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TranslatedText: TranslatedTextString,
    SourceLanguageCode: LanguageCodeString,
    TargetLanguageCode: LanguageCodeString,
    AppliedTerminologies: Schema_optionalKey(Schema_Array(AppliedTerminology)),
    AppliedSettings: Schema_optionalKey(TranslationSettings),
  }),
);

export type TranslateTextResponse = typeof TranslateTextResponse.Type;

export const GetParallelDataResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParallelDataProperties: Schema_optionalKey(ParallelDataProperties),
    DataLocation: Schema_optionalKey(ParallelDataDataLocation),
    AuxiliaryDataLocation: Schema_optionalKey(ParallelDataDataLocation),
    LatestUpdateAttemptAuxiliaryDataLocation: Schema_optionalKey(
      ParallelDataDataLocation,
    ),
  }),
);

export type GetParallelDataResponse = typeof GetParallelDataResponse.Type;

export const ListParallelDataResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParallelDataPropertiesList: Schema_optionalKey(
      Schema_Array(ParallelDataProperties),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListParallelDataResponse = typeof ListParallelDataResponse.Type;

export const GetTerminologyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TerminologyProperties: Schema_optionalKey(TerminologyProperties),
    TerminologyDataLocation: Schema_optionalKey(TerminologyDataLocation),
    AuxiliaryDataLocation: Schema_optionalKey(TerminologyDataLocation),
  }),
);

export type GetTerminologyResponse = typeof GetTerminologyResponse.Type;

export const ImportTerminologyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TerminologyProperties: Schema_optionalKey(TerminologyProperties),
    AuxiliaryDataLocation: Schema_optionalKey(TerminologyDataLocation),
  }),
);

export type ImportTerminologyResponse = typeof ImportTerminologyResponse.Type;

export const ListTerminologiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TerminologyPropertiesList: Schema_optionalKey(
      Schema_Array(TerminologyProperties),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTerminologiesResponse = typeof ListTerminologiesResponse.Type;

export const StartTextTranslationJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      SourceLanguageCode: LanguageCodeString,
      TargetLanguageCodes: Schema_Array(LanguageCodeString).check(
        Schema_isMinLength(1),
      ),
      TerminologyNames: Schema_optionalKey(Schema_Array(ResourceName)),
      ParallelDataNames: Schema_optionalKey(Schema_Array(ResourceName)),
      ClientToken: ClientTokenString,
      Settings: Schema_optionalKey(TranslationSettings),
    }),
);

export type StartTextTranslationJobRequest =
  typeof StartTextTranslationJobRequest.Type;

export const TextTranslationJobProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      JobDetails: Schema_optionalKey(JobDetails),
      SourceLanguageCode: Schema_optionalKey(LanguageCodeString),
      TargetLanguageCodes: Schema_optionalKey(
        Schema_Array(LanguageCodeString).check(Schema_isMinLength(1)),
      ),
      TerminologyNames: Schema_optionalKey(Schema_Array(ResourceName)),
      ParallelDataNames: Schema_optionalKey(Schema_Array(ResourceName)),
      Message: Schema_optionalKey(Schema_String),
      SubmittedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      Settings: Schema_optionalKey(TranslationSettings),
    }).annotate({ identifier: "TextTranslationJobProperties" }),
);

export type TextTranslationJobProperties =
  typeof TextTranslationJobProperties.Type;

export const DescribeTextTranslationJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TextTranslationJobProperties: Schema_optionalKey(
        TextTranslationJobProperties,
      ),
    }),
  );

export type DescribeTextTranslationJobResponse =
  typeof DescribeTextTranslationJobResponse.Type;

export const ListTextTranslationJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TextTranslationJobPropertiesList: Schema_optionalKey(
        Schema_Array(TextTranslationJobProperties),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListTextTranslationJobsResponse =
  typeof ListTextTranslationJobsResponse.Type;
