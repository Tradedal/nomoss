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
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(s3:\\/\\/|http(s*):\\/\\/).+$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{0,63}:role\\/[A-Za-z0-9:_/+=,@.-]{0,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:transcribe:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z-]*\\/[0-9a-zA-Z._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9-_.!*'()/]{1,1024}$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const LimitExceededException = BadRequestException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const InternalFailureException = BadRequestException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const CategoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "CategoryName" }),
  ),
);

export type CategoryName = typeof CategoryName.Type;

export const InputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REAL_TIME"),
    Schema_Literal("POST_CALL"),
  ]).annotate({ identifier: "InputType" }),
);

export type InputType = typeof InputType.Type;

export const CLMLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("en-US"),
    Schema_Literal("hi-IN"),
    Schema_Literal("es-US"),
    Schema_Literal("en-GB"),
    Schema_Literal("en-AU"),
    Schema_Literal("de-DE"),
    Schema_Literal("ja-JP"),
  ]).annotate({ identifier: "CLMLanguageCode" }),
);

export type CLMLanguageCode = typeof CLMLanguageCode.Type;

export const BaseModelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NarrowBand"),
    Schema_Literal("WideBand"),
  ]).annotate({ identifier: "BaseModelName" }),
);

export type BaseModelName = typeof BaseModelName.Type;

export const ModelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "ModelName" }),
  ),
);

export type ModelName = typeof ModelName.Type;

export const ModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("COMPLETED"),
  ]).annotate({ identifier: "ModelStatus" }),
);

export type ModelStatus = typeof ModelStatus.Type;

export const VocabularyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "VocabularyName" }),
  ),
);

export type VocabularyName = typeof VocabularyName.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("af-ZA"),
    Schema_Literal("ar-AE"),
    Schema_Literal("ar-SA"),
    Schema_Literal("am-ET"),
    Schema_Literal("cy-GB"),
    Schema_Literal("da-DK"),
    Schema_Literal("de-CH"),
    Schema_Literal("de-DE"),
    Schema_Literal("en-AB"),
    Schema_Literal("en-AU"),
    Schema_Literal("en-GB"),
    Schema_Literal("en-IE"),
    Schema_Literal("en-IN"),
    Schema_Literal("en-US"),
    Schema_Literal("en-WL"),
    Schema_Literal("es-ES"),
    Schema_Literal("es-MX"),
    Schema_Literal("es-US"),
    Schema_Literal("fa-AF"),
    Schema_Literal("fa-IR"),
    Schema_Literal("fr-CA"),
    Schema_Literal("fr-FR"),
    Schema_Literal("ga-IE"),
    Schema_Literal("gd-GB"),
    Schema_Literal("he-IL"),
    Schema_Literal("hi-IN"),
    Schema_Literal("ht-HT"),
    Schema_Literal("id-ID"),
    Schema_Literal("it-IT"),
    Schema_Literal("ja-JP"),
    Schema_Literal("jv-ID"),
    Schema_Literal("km-KH"),
    Schema_Literal("ko-KR"),
    Schema_Literal("my-MM"),
    Schema_Literal("ms-MY"),
    Schema_Literal("nl-NL"),
    Schema_Literal("pt-BR"),
    Schema_Literal("pt-PT"),
    Schema_Literal("ru-RU"),
    Schema_Literal("ta-IN"),
    Schema_Literal("te-IN"),
    Schema_Literal("tr-TR"),
    Schema_Literal("zh-CN"),
    Schema_Literal("zh-TW"),
    Schema_Literal("th-TH"),
    Schema_Literal("en-ZA"),
    Schema_Literal("en-NZ"),
    Schema_Literal("vi-VN"),
    Schema_Literal("sv-SE"),
    Schema_Literal("ab-GE"),
    Schema_Literal("ast-ES"),
    Schema_Literal("az-AZ"),
    Schema_Literal("ba-RU"),
    Schema_Literal("be-BY"),
    Schema_Literal("bg-BG"),
    Schema_Literal("bn-IN"),
    Schema_Literal("bs-BA"),
    Schema_Literal("ca-ES"),
    Schema_Literal("ckb-IQ"),
    Schema_Literal("ckb-IR"),
    Schema_Literal("cs-CZ"),
    Schema_Literal("cy-WL"),
    Schema_Literal("el-GR"),
    Schema_Literal("et-EE"),
    Schema_Literal("et-ET"),
    Schema_Literal("eu-ES"),
    Schema_Literal("fi-FI"),
    Schema_Literal("gl-ES"),
    Schema_Literal("gu-IN"),
    Schema_Literal("ha-NG"),
    Schema_Literal("hr-HR"),
    Schema_Literal("hu-HU"),
    Schema_Literal("hy-AM"),
    Schema_Literal("is-IS"),
    Schema_Literal("ka-GE"),
    Schema_Literal("kab-DZ"),
    Schema_Literal("kk-KZ"),
    Schema_Literal("kn-IN"),
    Schema_Literal("ky-KG"),
    Schema_Literal("lg-IN"),
    Schema_Literal("lt-LT"),
    Schema_Literal("lv-LV"),
    Schema_Literal("mhr-RU"),
    Schema_Literal("mi-NZ"),
    Schema_Literal("mk-MK"),
    Schema_Literal("ml-IN"),
    Schema_Literal("mn-MN"),
    Schema_Literal("mr-IN"),
    Schema_Literal("mt-MT"),
    Schema_Literal("no-NO"),
    Schema_Literal("ne-NP"),
    Schema_Literal("or-IN"),
    Schema_Literal("pa-IN"),
    Schema_Literal("pl-PL"),
    Schema_Literal("ps-AF"),
    Schema_Literal("ro-RO"),
    Schema_Literal("rw-RW"),
    Schema_Literal("si-LK"),
    Schema_Literal("sk-SK"),
    Schema_Literal("sl-SI"),
    Schema_Literal("so-SO"),
    Schema_Literal("sq-AL"),
    Schema_Literal("sr-RS"),
    Schema_Literal("su-ID"),
    Schema_Literal("sw-BI"),
    Schema_Literal("sw-KE"),
    Schema_Literal("sw-RW"),
    Schema_Literal("sw-TZ"),
    Schema_Literal("sw-UG"),
    Schema_Literal("tl-PH"),
    Schema_Literal("tt-RU"),
    Schema_Literal("ug-CN"),
    Schema_Literal("uk-UA"),
    Schema_Literal("uz-UZ"),
    Schema_Literal("wo-SN"),
    Schema_Literal("zh-HK"),
    Schema_Literal("zu-ZA"),
  ]).annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000),
    schemaPattern_2.annotate({ identifier: "Uri" }),
  ),
);

export type Uri = typeof Uri.Type;

export const VocabularyState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("READY"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "VocabularyState" }),
);

export type VocabularyState = typeof VocabularyState.Type;

export const Phrase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "Phrase" }),
  ),
);

export type Phrase = typeof Phrase.Type;

export const DataAccessRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "DataAccessRoleArn" }),
  ),
);

export type DataAccessRoleArn = typeof DataAccessRoleArn.Type;

export const VocabularyFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "VocabularyFilterName" }),
  ),
);

export type VocabularyFilterName = typeof VocabularyFilterName.Type;

export const Word = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({ identifier: "Word" }),
  ),
);

export type Word = typeof Word.Type;

export const CallAnalyticsJobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "CallAnalyticsJobName" }),
  ),
);

export type CallAnalyticsJobName = typeof CallAnalyticsJobName.Type;

export const TranscriptionJobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "TranscriptionJobName" }),
  ),
);

export type TranscriptionJobName = typeof TranscriptionJobName.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192),
    schemaPattern_3.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const CallAnalyticsJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUEUED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("COMPLETED"),
  ]).annotate({ identifier: "CallAnalyticsJobStatus" }),
);

export type CallAnalyticsJobStatus = typeof CallAnalyticsJobStatus.Type;

export const MedicalScribeJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUEUED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("COMPLETED"),
  ]).annotate({ identifier: "MedicalScribeJobStatus" }),
);

export type MedicalScribeJobStatus = typeof MedicalScribeJobStatus.Type;

export const TranscriptionJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("QUEUED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("COMPLETED"),
  ]).annotate({ identifier: "TranscriptionJobStatus" }),
);

export type TranscriptionJobStatus = typeof TranscriptionJobStatus.Type;

export const TranscribeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_5.annotate({ identifier: "TranscribeArn" }),
  ),
);

export type TranscribeArn = typeof TranscribeArn.Type;

export const KMSKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "KMSKeyId" }),
  ),
);

export type KMSKeyId = typeof KMSKeyId.Type;

export const OutputBucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "OutputBucketName" }),
  ),
);

export type OutputBucketName = typeof OutputBucketName.Type;

export const MediaFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("mp3"),
    Schema_Literal("mp4"),
    Schema_Literal("wav"),
    Schema_Literal("flac"),
    Schema_Literal("ogg"),
    Schema_Literal("amr"),
    Schema_Literal("webm"),
    Schema_Literal("m4a"),
  ]).annotate({ identifier: "MediaFormat" }),
);

export type MediaFormat = typeof MediaFormat.Type;

export const OutputKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_9.annotate({ identifier: "OutputKey" }),
  ),
);

export type OutputKey = typeof OutputKey.Type;

export const MedicalContentIdentificationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("PHI").annotate({
      identifier: "MedicalContentIdentificationType",
    }),
  );

export type MedicalContentIdentificationType =
  typeof MedicalContentIdentificationType.Type;

export const Specialty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("PRIMARYCARE").annotate({ identifier: "Specialty" }),
);

export type Specialty = typeof Specialty.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CONVERSATION"),
    Schema_Literal("DICTATION"),
  ]).annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const MedicalScribeLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("en-US").annotate({ identifier: "MedicalScribeLanguageCode" }),
);

export type MedicalScribeLanguageCode = typeof MedicalScribeLanguageCode.Type;

export const OutputLocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CUSTOMER_BUCKET"),
    Schema_Literal("SERVICE_BUCKET"),
  ]).annotate({ identifier: "OutputLocationType" }),
);

export type OutputLocationType = typeof OutputLocationType.Type;

export const VocabularyFilterMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("remove"),
    Schema_Literal("mask"),
    Schema_Literal("tag"),
  ]).annotate({ identifier: "VocabularyFilterMethod" }),
);

export type VocabularyFilterMethod = typeof VocabularyFilterMethod.Type;

export const Summarization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GenerateAbstractiveSummary: Schema_Boolean,
  }).annotate({ identifier: "Summarization" }),
);

export type Summarization = typeof Summarization.Type;

export const ParticipantRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("AGENT"), Schema_Literal("CUSTOMER")]).annotate({
    identifier: "ParticipantRole",
  }),
);

export type ParticipantRole = typeof ParticipantRole.Type;

export const PrintableNonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000),
    schemaPattern_8.annotate({ identifier: "PrintableNonEmptyString" }),
  ),
);

export type PrintableNonEmptyString = typeof PrintableNonEmptyString.Type;

export const MedicalScribeParticipantRole = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PATIENT"),
      Schema_Literal("CLINICIAN"),
    ]).annotate({ identifier: "MedicalScribeParticipantRole" }),
);

export type MedicalScribeParticipantRole =
  typeof MedicalScribeParticipantRole.Type;

export const RedactionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("PII").annotate({ identifier: "RedactionType" }),
);

export type RedactionType = typeof RedactionType.Type;

export const RedactionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("redacted"),
    Schema_Literal("redacted_and_unredacted"),
  ]).annotate({ identifier: "RedactionOutput" }),
);

export type RedactionOutput = typeof RedactionOutput.Type;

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
    Schema_Literal("LICENSE_PLATE"),
    Schema_Literal("VEHICLE_IDENTIFICATION_NUMBER"),
    Schema_Literal("US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER"),
    Schema_Literal("CA_HEALTH_NUMBER"),
    Schema_Literal("CA_SOCIAL_INSURANCE_NUMBER"),
    Schema_Literal("INTERNATIONAL_BANK_ACCOUNT_NUMBER"),
    Schema_Literal("SWIFT_CODE"),
    Schema_Literal("ALL"),
  ]).annotate({ identifier: "PiiEntityType" }),
);

export type PiiEntityType = typeof PiiEntityType.Type;

export const SubtitleFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("vtt"), Schema_Literal("srt")]).annotate({
    identifier: "SubtitleFormat",
  }),
);

export type SubtitleFormat = typeof SubtitleFormat.Type;

export const ToxicityCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ALL").annotate({ identifier: "ToxicityCategory" }),
);

export type ToxicityCategory = typeof ToxicityCategory.Type;

export const AbsoluteTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    First: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    Last: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
  }).annotate({ identifier: "AbsoluteTimeRange" }),
);

export type AbsoluteTimeRange = typeof AbsoluteTimeRange.Type;

export const RelativeTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    EndPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    First: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Last: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "RelativeTimeRange" }),
);

export type RelativeTimeRange = typeof RelativeTimeRange.Type;

export const TranscriptFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("EXACT").annotate({ identifier: "TranscriptFilterType" }),
);

export type TranscriptFilterType = typeof TranscriptFilterType.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000),
    schemaPattern_10.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const SentimentValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("POSITIVE"),
    Schema_Literal("NEGATIVE"),
    Schema_Literal("NEUTRAL"),
    Schema_Literal("MIXED"),
  ]).annotate({ identifier: "SentimentValue" }),
);

export type SentimentValue = typeof SentimentValue.Type;

export const MedicalScribeNoteTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HISTORY_AND_PHYSICAL"),
    Schema_Literal("GIRPP"),
    Schema_Literal("BIRP"),
    Schema_Literal("SIRP"),
    Schema_Literal("DAP"),
    Schema_Literal("BEHAVIORAL_SOAP"),
    Schema_Literal("PHYSICAL_SOAP"),
  ]).annotate({ identifier: "MedicalScribeNoteTemplate" }),
);

export type MedicalScribeNoteTemplate = typeof MedicalScribeNoteTemplate.Type;

export const Pronouns = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HE_HIM"),
    Schema_Literal("SHE_HER"),
    Schema_Literal("THEY_THEM"),
  ]).annotate({ identifier: "Pronouns", format: "password" }),
);

export type Pronouns = typeof Pronouns.Type;

export const CallAnalyticsFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("GENERATIVE_SUMMARIZATION").annotate({
    identifier: "CallAnalyticsFeature",
  }),
);

export type CallAnalyticsFeature = typeof CallAnalyticsFeature.Type;

export const CallAnalyticsSkippedReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("INSUFFICIENT_CONVERSATION_CONTENT"),
      Schema_Literal("FAILED_SAFETY_GUIDELINES"),
    ]).annotate({ identifier: "CallAnalyticsSkippedReasonCode" }),
);

export type CallAnalyticsSkippedReasonCode =
  typeof CallAnalyticsSkippedReasonCode.Type;

export const DeleteCallAnalyticsCategoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CategoryName: CategoryName,
    }),
  );

export type DeleteCallAnalyticsCategoryRequest =
  typeof DeleteCallAnalyticsCategoryRequest.Type;

export const GetCallAnalyticsCategoryRequest =
  DeleteCallAnalyticsCategoryRequest;

export type GetCallAnalyticsCategoryRequest =
  typeof GetCallAnalyticsCategoryRequest.Type;

export const DeleteLanguageModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: ModelName,
  }),
);

export type DeleteLanguageModelRequest = typeof DeleteLanguageModelRequest.Type;

export const DescribeLanguageModelRequest = DeleteLanguageModelRequest;

export type DescribeLanguageModelRequest =
  typeof DescribeLanguageModelRequest.Type;

export const ModelSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageModelName: Schema_optionalKey(ModelName),
  }).annotate({ identifier: "ModelSettings" }),
);

export type ModelSettings = typeof ModelSettings.Type;

export const UpdateLanguageModelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ModelName: Schema_optionalKey(ModelName),
      ModelStatus: Schema_optionalKey(ModelStatus),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type UpdateLanguageModelResponse =
  typeof UpdateLanguageModelResponse.Type;

export const DeleteMedicalVocabularyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyName: VocabularyName,
    }),
);

export type DeleteMedicalVocabularyRequest =
  typeof DeleteMedicalVocabularyRequest.Type;

export const DeleteVocabularyRequest = DeleteMedicalVocabularyRequest;

export type DeleteVocabularyRequest = typeof DeleteVocabularyRequest.Type;

export const GetMedicalVocabularyRequest = DeleteMedicalVocabularyRequest;

export type GetMedicalVocabularyRequest =
  typeof GetMedicalVocabularyRequest.Type;

export const GetVocabularyRequest = DeleteMedicalVocabularyRequest;

export type GetVocabularyRequest = typeof GetVocabularyRequest.Type;

export const MedicalTranscriptionSetting = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ShowSpeakerLabels: Schema_optionalKey(Schema_Boolean),
      MaxSpeakerLabels: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
      ChannelIdentification: Schema_optionalKey(Schema_Boolean),
      ShowAlternatives: Schema_optionalKey(Schema_Boolean),
      MaxAlternatives: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      VocabularyName: Schema_optionalKey(VocabularyName),
    }).annotate({ identifier: "MedicalTranscriptionSetting" }),
);

export type MedicalTranscriptionSetting =
  typeof MedicalTranscriptionSetting.Type;

export const LanguageCodeItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageCode: Schema_optionalKey(LanguageCode),
    DurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LanguageCodeItem" }),
);

export type LanguageCodeItem = typeof LanguageCodeItem.Type;

export const UpdateMedicalVocabularyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyName: VocabularyName,
      LanguageCode: LanguageCode,
      VocabularyFileUri: Uri,
    }),
);

export type UpdateMedicalVocabularyRequest =
  typeof UpdateMedicalVocabularyRequest.Type;

export const Media = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaFileUri: Schema_optionalKey(Uri),
    RedactedMediaFileUri: Schema_optionalKey(Uri),
  }).annotate({ identifier: "Media" }),
);

export type Media = typeof Media.Type;

export const Transcript = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TranscriptFileUri: Schema_optionalKey(Uri),
    RedactedTranscriptFileUri: Schema_optionalKey(Uri),
  }).annotate({ identifier: "Transcript" }),
);

export type Transcript = typeof Transcript.Type;

export const MedicalScribeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TranscriptFileUri: Uri,
    ClinicalDocumentUri: Uri,
  }).annotate({ identifier: "MedicalScribeOutput" }),
);

export type MedicalScribeOutput = typeof MedicalScribeOutput.Type;

export const MedicalTranscript = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TranscriptFileUri: Schema_optionalKey(Uri),
  }).annotate({ identifier: "MedicalTranscript" }),
);

export type MedicalTranscript = typeof MedicalTranscript.Type;

export const CreateMedicalVocabularyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyName: Schema_optionalKey(VocabularyName),
      LanguageCode: Schema_optionalKey(LanguageCode),
      VocabularyState: Schema_optionalKey(VocabularyState),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: Schema_optionalKey(Schema_String),
    }),
);

export type CreateMedicalVocabularyResponse =
  typeof CreateMedicalVocabularyResponse.Type;

export const CreateVocabularyResponse = CreateMedicalVocabularyResponse;

export type CreateVocabularyResponse = typeof CreateVocabularyResponse.Type;

export const GetMedicalVocabularyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyName: Schema_optionalKey(VocabularyName),
      LanguageCode: Schema_optionalKey(LanguageCode),
      VocabularyState: Schema_optionalKey(VocabularyState),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: Schema_optionalKey(Schema_String),
      DownloadUri: Schema_optionalKey(Uri),
    }),
);

export type GetMedicalVocabularyResponse =
  typeof GetMedicalVocabularyResponse.Type;

export const UpdateMedicalVocabularyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyName: Schema_optionalKey(VocabularyName),
      LanguageCode: Schema_optionalKey(LanguageCode),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      VocabularyState: Schema_optionalKey(VocabularyState),
    }),
);

export type UpdateMedicalVocabularyResponse =
  typeof UpdateMedicalVocabularyResponse.Type;

export const UpdateVocabularyResponse = UpdateMedicalVocabularyResponse;

export type UpdateVocabularyResponse = typeof UpdateVocabularyResponse.Type;

export const VocabularyInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VocabularyName: Schema_optionalKey(VocabularyName),
    LanguageCode: Schema_optionalKey(LanguageCode),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    VocabularyState: Schema_optionalKey(VocabularyState),
  }).annotate({ identifier: "VocabularyInfo" }),
);

export type VocabularyInfo = typeof VocabularyInfo.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Uri: Uri,
    TuningDataS3Uri: Schema_optionalKey(Uri),
    DataAccessRoleArn: DataAccessRoleArn,
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const JobExecutionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowDeferredExecution: Schema_optionalKey(Schema_Boolean),
    DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
  }).annotate({ identifier: "JobExecutionSettings" }),
);

export type JobExecutionSettings = typeof JobExecutionSettings.Type;

export const CreateVocabularyFilterResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyFilterName: Schema_optionalKey(VocabularyFilterName),
      LanguageCode: Schema_optionalKey(LanguageCode),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateVocabularyFilterResponse =
  typeof CreateVocabularyFilterResponse.Type;

export const DeleteVocabularyFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyFilterName: VocabularyFilterName,
    }),
);

export type DeleteVocabularyFilterRequest =
  typeof DeleteVocabularyFilterRequest.Type;

export const GetVocabularyFilterRequest = DeleteVocabularyFilterRequest;

export type GetVocabularyFilterRequest = typeof GetVocabularyFilterRequest.Type;

export const UpdateVocabularyFilterResponse = CreateVocabularyFilterResponse;

export type UpdateVocabularyFilterResponse =
  typeof UpdateVocabularyFilterResponse.Type;

export const VocabularyFilterInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VocabularyFilterName: Schema_optionalKey(VocabularyFilterName),
    LanguageCode: Schema_optionalKey(LanguageCode),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "VocabularyFilterInfo" }),
);

export type VocabularyFilterInfo = typeof VocabularyFilterInfo.Type;

export const LanguageIdSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VocabularyName: Schema_optionalKey(VocabularyName),
    VocabularyFilterName: Schema_optionalKey(VocabularyFilterName),
    LanguageModelName: Schema_optionalKey(ModelName),
  }).annotate({ identifier: "LanguageIdSettings" }),
);

export type LanguageIdSettings = typeof LanguageIdSettings.Type;

export const DeleteCallAnalyticsJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CallAnalyticsJobName: CallAnalyticsJobName,
    }),
);

export type DeleteCallAnalyticsJobRequest =
  typeof DeleteCallAnalyticsJobRequest.Type;

export const GetCallAnalyticsJobRequest = DeleteCallAnalyticsJobRequest;

export type GetCallAnalyticsJobRequest = typeof GetCallAnalyticsJobRequest.Type;

export const DeleteMedicalScribeJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MedicalScribeJobName: TranscriptionJobName,
    }),
);

export type DeleteMedicalScribeJobRequest =
  typeof DeleteMedicalScribeJobRequest.Type;

export const DeleteMedicalTranscriptionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MedicalTranscriptionJobName: TranscriptionJobName,
    }),
  );

export type DeleteMedicalTranscriptionJobRequest =
  typeof DeleteMedicalTranscriptionJobRequest.Type;

export const DeleteTranscriptionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TranscriptionJobName: TranscriptionJobName,
    }),
);

export type DeleteTranscriptionJobRequest =
  typeof DeleteTranscriptionJobRequest.Type;

export const GetMedicalScribeJobRequest = DeleteMedicalScribeJobRequest;

export type GetMedicalScribeJobRequest = typeof GetMedicalScribeJobRequest.Type;

export const GetMedicalTranscriptionJobRequest =
  DeleteMedicalTranscriptionJobRequest;

export type GetMedicalTranscriptionJobRequest =
  typeof GetMedicalTranscriptionJobRequest.Type;

export const GetTranscriptionJobRequest = DeleteTranscriptionJobRequest;

export type GetTranscriptionJobRequest = typeof GetTranscriptionJobRequest.Type;

export const ListCallAnalyticsCategoriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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
    }),
  );

export type ListCallAnalyticsCategoriesRequest =
  typeof ListCallAnalyticsCategoriesRequest.Type;

export const ListLanguageModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatusEquals: Schema_optionalKey(ModelStatus),
    NameContains: Schema_optionalKey(ModelName),
    NextToken: Schema_optionalKey(NextToken),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListLanguageModelsRequest = typeof ListLanguageModelsRequest.Type;

export const ListMedicalVocabulariesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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
      StateEquals: Schema_optionalKey(VocabularyState),
      NameContains: Schema_optionalKey(VocabularyName),
    }),
);

export type ListMedicalVocabulariesRequest =
  typeof ListMedicalVocabulariesRequest.Type;

export const ListVocabulariesRequest = ListMedicalVocabulariesRequest;

export type ListVocabulariesRequest = typeof ListVocabulariesRequest.Type;

export const ListVocabularyFiltersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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
      NameContains: Schema_optionalKey(VocabularyFilterName),
    }),
);

export type ListVocabularyFiltersRequest =
  typeof ListVocabularyFiltersRequest.Type;

export const ListCallAnalyticsJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(CallAnalyticsJobStatus),
      JobNameContains: Schema_optionalKey(CallAnalyticsJobName),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListCallAnalyticsJobsRequest =
  typeof ListCallAnalyticsJobsRequest.Type;

export const ListMedicalScribeJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(MedicalScribeJobStatus),
      JobNameContains: Schema_optionalKey(TranscriptionJobName),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListMedicalScribeJobsRequest =
  typeof ListMedicalScribeJobsRequest.Type;

export const ListMedicalTranscriptionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(TranscriptionJobStatus),
      JobNameContains: Schema_optionalKey(TranscriptionJobName),
      NextToken: Schema_optionalKey(NextToken),
      MaxResults: Schema_optionalKey(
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
    }),
  );

export type ListMedicalTranscriptionJobsRequest =
  typeof ListMedicalTranscriptionJobsRequest.Type;

export const ListTranscriptionJobsRequest = ListMedicalTranscriptionJobsRequest;

export type ListTranscriptionJobsRequest =
  typeof ListTranscriptionJobsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TranscribeArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TranscribeArn,
    TagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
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

export const MedicalScribeJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MedicalScribeJobName: Schema_optionalKey(TranscriptionJobName),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LanguageCode: Schema_optionalKey(MedicalScribeLanguageCode),
    MedicalScribeJobStatus: Schema_optionalKey(MedicalScribeJobStatus),
    FailureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MedicalScribeJobSummary" }),
);

export type MedicalScribeJobSummary = typeof MedicalScribeJobSummary.Type;

export const MedicalTranscriptionJobSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MedicalTranscriptionJobName: Schema_optionalKey(TranscriptionJobName),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletionTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LanguageCode: Schema_optionalKey(LanguageCode),
      TranscriptionJobStatus: Schema_optionalKey(TranscriptionJobStatus),
      FailureReason: Schema_optionalKey(Schema_String),
      OutputLocationType: Schema_optionalKey(OutputLocationType),
      Specialty: Schema_optionalKey(Specialty),
      ContentIdentificationType: Schema_optionalKey(
        MedicalContentIdentificationType,
      ),
      Type: Schema_optionalKey(Type),
    }).annotate({ identifier: "MedicalTranscriptionJobSummary" }),
);

export type MedicalTranscriptionJobSummary =
  typeof MedicalTranscriptionJobSummary.Type;

export const Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VocabularyName: Schema_optionalKey(VocabularyName),
    ShowSpeakerLabels: Schema_optionalKey(Schema_Boolean),
    MaxSpeakerLabels: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ChannelIdentification: Schema_optionalKey(Schema_Boolean),
    ShowAlternatives: Schema_optionalKey(Schema_Boolean),
    MaxAlternatives: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    VocabularyFilterName: Schema_optionalKey(VocabularyFilterName),
    VocabularyFilterMethod: Schema_optionalKey(VocabularyFilterMethod),
  }).annotate({ identifier: "Settings" }),
);

export type Settings = typeof Settings.Type;

export const ChannelDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelId: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    ParticipantRole: Schema_optionalKey(ParticipantRole),
  }).annotate({ identifier: "ChannelDefinition" }),
);

export type ChannelDefinition = typeof ChannelDefinition.Type;

export const KMSEncryptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PrintableNonEmptyString).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2000),
        schemaPattern_8,
      ),
    ).annotate({
      identifier: "KMSEncryptionContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type KMSEncryptionContextMap = typeof KMSEncryptionContextMap.Type;

export const MedicalScribeChannelDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelId: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      ParticipantRole: MedicalScribeParticipantRole,
    }).annotate({ identifier: "MedicalScribeChannelDefinition" }),
);

export type MedicalScribeChannelDefinition =
  typeof MedicalScribeChannelDefinition.Type;

export const ContentRedaction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RedactionType: RedactionType,
    RedactionOutput: RedactionOutput,
    PiiEntityTypes: Schema_optionalKey(
      Schema_Array(PiiEntityType).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(29),
      ),
    ),
  }).annotate({ identifier: "ContentRedaction" }),
);

export type ContentRedaction = typeof ContentRedaction.Type;

export const Subtitles = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Formats: Schema_optionalKey(Schema_Array(SubtitleFormat)),
    OutputStartIndex: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "Subtitles" }),
);

export type Subtitles = typeof Subtitles.Type;

export const SubtitlesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Formats: Schema_optionalKey(Schema_Array(SubtitleFormat)),
    SubtitleFileUris: Schema_optionalKey(Schema_Array(Uri)),
    OutputStartIndex: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "SubtitlesOutput" }),
);

export type SubtitlesOutput = typeof SubtitlesOutput.Type;

export const ToxicityDetectionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ToxicityCategories: Schema_Array(ToxicityCategory).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "ToxicityDetectionSettings" }),
);

export type ToxicityDetectionSettings = typeof ToxicityDetectionSettings.Type;

export const NonTalkTimeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    AbsoluteTimeRange: Schema_optionalKey(AbsoluteTimeRange),
    RelativeTimeRange: Schema_optionalKey(RelativeTimeRange),
    Negate: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "NonTalkTimeFilter" }),
);

export type NonTalkTimeFilter = typeof NonTalkTimeFilter.Type;

export const InterruptionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Threshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    ParticipantRole: Schema_optionalKey(ParticipantRole),
    AbsoluteTimeRange: Schema_optionalKey(AbsoluteTimeRange),
    RelativeTimeRange: Schema_optionalKey(RelativeTimeRange),
    Negate: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "InterruptionFilter" }),
);

export type InterruptionFilter = typeof InterruptionFilter.Type;

export const TranscriptFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TranscriptFilterType: TranscriptFilterType,
    AbsoluteTimeRange: Schema_optionalKey(AbsoluteTimeRange),
    RelativeTimeRange: Schema_optionalKey(RelativeTimeRange),
    ParticipantRole: Schema_optionalKey(ParticipantRole),
    Negate: Schema_optionalKey(Schema_Boolean),
    Targets: Schema_Array(NonEmptyString).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "TranscriptFilter" }),
);

export type TranscriptFilter = typeof TranscriptFilter.Type;

export const SentimentFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sentiments: Schema_Array(SentimentValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    AbsoluteTimeRange: Schema_optionalKey(AbsoluteTimeRange),
    RelativeTimeRange: Schema_optionalKey(RelativeTimeRange),
    ParticipantRole: Schema_optionalKey(ParticipantRole),
    Negate: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SentimentFilter" }),
);

export type SentimentFilter = typeof SentimentFilter.Type;

export const ClinicalNoteGenerationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NoteTemplate: Schema_optionalKey(MedicalScribeNoteTemplate),
    }).annotate({ identifier: "ClinicalNoteGenerationSettings" }),
);

export type ClinicalNoteGenerationSettings =
  typeof ClinicalNoteGenerationSettings.Type;

export const MedicalScribePatientContext = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Pronouns: Schema_optionalKey(Pronouns),
    }).annotate({ identifier: "MedicalScribePatientContext" }),
);

export type MedicalScribePatientContext =
  typeof MedicalScribePatientContext.Type;

export const CallAnalyticsSkippedFeature = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Feature: Schema_optionalKey(CallAnalyticsFeature),
      ReasonCode: Schema_optionalKey(CallAnalyticsSkippedReasonCode),
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CallAnalyticsSkippedFeature" }),
);

export type CallAnalyticsSkippedFeature =
  typeof CallAnalyticsSkippedFeature.Type;

export const ListMedicalVocabulariesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(VocabularyState),
      NextToken: Schema_optionalKey(NextToken),
      Vocabularies: Schema_optionalKey(Schema_Array(VocabularyInfo)),
    }),
);

export type ListMedicalVocabulariesResponse =
  typeof ListMedicalVocabulariesResponse.Type;

export const ListVocabulariesResponse = ListMedicalVocabulariesResponse;

export type ListVocabulariesResponse = typeof ListVocabulariesResponse.Type;

export const CreateLanguageModelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LanguageCode: Schema_optionalKey(CLMLanguageCode),
      BaseModelName: Schema_optionalKey(BaseModelName),
      ModelName: Schema_optionalKey(ModelName),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      ModelStatus: Schema_optionalKey(ModelStatus),
    }),
);

export type CreateLanguageModelResponse =
  typeof CreateLanguageModelResponse.Type;

export const ListVocabularyFiltersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      VocabularyFilters: Schema_optionalKey(Schema_Array(VocabularyFilterInfo)),
    }),
);

export type ListVocabularyFiltersResponse =
  typeof ListVocabularyFiltersResponse.Type;

export const LanguageIdSettingsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LanguageIdSettings).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema_isPropertyNames(
      Schema_Union([
        Schema_Literal("af-ZA"),
        Schema_Literal("ar-AE"),
        Schema_Literal("ar-SA"),
        Schema_Literal("am-ET"),
        Schema_Literal("cy-GB"),
        Schema_Literal("da-DK"),
        Schema_Literal("de-CH"),
        Schema_Literal("de-DE"),
        Schema_Literal("en-AB"),
        Schema_Literal("en-AU"),
        Schema_Literal("en-GB"),
        Schema_Literal("en-IE"),
        Schema_Literal("en-IN"),
        Schema_Literal("en-US"),
        Schema_Literal("en-WL"),
        Schema_Literal("es-ES"),
        Schema_Literal("es-MX"),
        Schema_Literal("es-US"),
        Schema_Literal("fa-AF"),
        Schema_Literal("fa-IR"),
        Schema_Literal("fr-CA"),
        Schema_Literal("fr-FR"),
        Schema_Literal("ga-IE"),
        Schema_Literal("gd-GB"),
        Schema_Literal("he-IL"),
        Schema_Literal("hi-IN"),
        Schema_Literal("ht-HT"),
        Schema_Literal("id-ID"),
        Schema_Literal("it-IT"),
        Schema_Literal("ja-JP"),
        Schema_Literal("jv-ID"),
        Schema_Literal("km-KH"),
        Schema_Literal("ko-KR"),
        Schema_Literal("my-MM"),
        Schema_Literal("ms-MY"),
        Schema_Literal("nl-NL"),
        Schema_Literal("pt-BR"),
        Schema_Literal("pt-PT"),
        Schema_Literal("ru-RU"),
        Schema_Literal("ta-IN"),
        Schema_Literal("te-IN"),
        Schema_Literal("tr-TR"),
        Schema_Literal("zh-CN"),
        Schema_Literal("zh-TW"),
        Schema_Literal("th-TH"),
        Schema_Literal("en-ZA"),
        Schema_Literal("en-NZ"),
        Schema_Literal("vi-VN"),
        Schema_Literal("sv-SE"),
        Schema_Literal("ab-GE"),
        Schema_Literal("ast-ES"),
        Schema_Literal("az-AZ"),
        Schema_Literal("ba-RU"),
        Schema_Literal("be-BY"),
        Schema_Literal("bg-BG"),
        Schema_Literal("bn-IN"),
        Schema_Literal("bs-BA"),
        Schema_Literal("ca-ES"),
        Schema_Literal("ckb-IQ"),
        Schema_Literal("ckb-IR"),
        Schema_Literal("cs-CZ"),
        Schema_Literal("cy-WL"),
        Schema_Literal("el-GR"),
        Schema_Literal("et-EE"),
        Schema_Literal("et-ET"),
        Schema_Literal("eu-ES"),
        Schema_Literal("fi-FI"),
        Schema_Literal("gl-ES"),
        Schema_Literal("gu-IN"),
        Schema_Literal("ha-NG"),
        Schema_Literal("hr-HR"),
        Schema_Literal("hu-HU"),
        Schema_Literal("hy-AM"),
        Schema_Literal("is-IS"),
        Schema_Literal("ka-GE"),
        Schema_Literal("kab-DZ"),
        Schema_Literal("kk-KZ"),
        Schema_Literal("kn-IN"),
        Schema_Literal("ky-KG"),
        Schema_Literal("lg-IN"),
        Schema_Literal("lt-LT"),
        Schema_Literal("lv-LV"),
        Schema_Literal("mhr-RU"),
        Schema_Literal("mi-NZ"),
        Schema_Literal("mk-MK"),
        Schema_Literal("ml-IN"),
        Schema_Literal("mn-MN"),
        Schema_Literal("mr-IN"),
        Schema_Literal("mt-MT"),
        Schema_Literal("no-NO"),
        Schema_Literal("ne-NP"),
        Schema_Literal("or-IN"),
        Schema_Literal("pa-IN"),
        Schema_Literal("pl-PL"),
        Schema_Literal("ps-AF"),
        Schema_Literal("ro-RO"),
        Schema_Literal("rw-RW"),
        Schema_Literal("si-LK"),
        Schema_Literal("sk-SK"),
        Schema_Literal("sl-SI"),
        Schema_Literal("so-SO"),
        Schema_Literal("sq-AL"),
        Schema_Literal("sr-RS"),
        Schema_Literal("su-ID"),
        Schema_Literal("sw-BI"),
        Schema_Literal("sw-KE"),
        Schema_Literal("sw-RW"),
        Schema_Literal("sw-TZ"),
        Schema_Literal("sw-UG"),
        Schema_Literal("tl-PH"),
        Schema_Literal("tt-RU"),
        Schema_Literal("ug-CN"),
        Schema_Literal("uk-UA"),
        Schema_Literal("uz-UZ"),
        Schema_Literal("wo-SN"),
        Schema_Literal("zh-HK"),
        Schema_Literal("zu-ZA"),
      ]),
    ).annotate({
      identifier: "LanguageIdSettingsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LanguageIdSettingsMap = typeof LanguageIdSettingsMap.Type;

export const CreateMedicalVocabularyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyName: VocabularyName,
      LanguageCode: LanguageCode,
      VocabularyFileUri: Uri,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateMedicalVocabularyRequest =
  typeof CreateMedicalVocabularyRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(TranscribeArn),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: TranscribeArn,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const MedicalTranscriptionJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MedicalTranscriptionJobName: Schema_optionalKey(TranscriptionJobName),
    TranscriptionJobStatus: Schema_optionalKey(TranscriptionJobStatus),
    LanguageCode: Schema_optionalKey(LanguageCode),
    MediaSampleRateHertz: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(16000).annotate({
          expected: "a value greater than or equal to 16000",
        }),
        Schema_isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
    ),
    MediaFormat: Schema_optionalKey(MediaFormat),
    Media: Schema_optionalKey(Media),
    Transcript: Schema_optionalKey(MedicalTranscript),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: Schema_optionalKey(Schema_String),
    Settings: Schema_optionalKey(MedicalTranscriptionSetting),
    ContentIdentificationType: Schema_optionalKey(
      MedicalContentIdentificationType,
    ),
    Specialty: Schema_optionalKey(Specialty),
    Type: Schema_optionalKey(Type),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "MedicalTranscriptionJob" }),
);

export type MedicalTranscriptionJob = typeof MedicalTranscriptionJob.Type;

export const ListMedicalScribeJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(MedicalScribeJobStatus),
      NextToken: Schema_optionalKey(NextToken),
      MedicalScribeJobSummaries: Schema_optionalKey(
        Schema_Array(MedicalScribeJobSummary),
      ),
    }),
);

export type ListMedicalScribeJobsResponse =
  typeof ListMedicalScribeJobsResponse.Type;

export const ListMedicalTranscriptionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Status: Schema_optionalKey(TranscriptionJobStatus),
      NextToken: Schema_optionalKey(NextToken),
      MedicalTranscriptionJobSummaries: Schema_optionalKey(
        Schema_Array(MedicalTranscriptionJobSummary),
      ),
    }),
  );

export type ListMedicalTranscriptionJobsResponse =
  typeof ListMedicalTranscriptionJobsResponse.Type;

export const StartMedicalTranscriptionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MedicalTranscriptionJobName: TranscriptionJobName,
      LanguageCode: LanguageCode,
      MediaSampleRateHertz: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(16000).annotate({
            expected: "a value greater than or equal to 16000",
          }),
          Schema_isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
      MediaFormat: Schema_optionalKey(MediaFormat),
      Media: Media,
      OutputBucketName: OutputBucketName,
      OutputKey: Schema_optionalKey(OutputKey),
      OutputEncryptionKMSKeyId: Schema_optionalKey(KMSKeyId),
      KMSEncryptionContext: Schema_optionalKey(KMSEncryptionContextMap),
      Settings: Schema_optionalKey(MedicalTranscriptionSetting),
      ContentIdentificationType: Schema_optionalKey(
        MedicalContentIdentificationType,
      ),
      Specialty: Specialty,
      Type: Type,
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    }),
  );

export type StartMedicalTranscriptionJobRequest =
  typeof StartMedicalTranscriptionJobRequest.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KMSEncryptionContext: Schema_optionalKey(KMSEncryptionContextMap),
    KMSKey: KMSKeyId,
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const TranscriptionJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TranscriptionJobName: Schema_optionalKey(TranscriptionJobName),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LanguageCode: Schema_optionalKey(LanguageCode),
    TranscriptionJobStatus: Schema_optionalKey(TranscriptionJobStatus),
    FailureReason: Schema_optionalKey(Schema_String),
    OutputLocationType: Schema_optionalKey(OutputLocationType),
    ContentRedaction: Schema_optionalKey(ContentRedaction),
    ModelSettings: Schema_optionalKey(ModelSettings),
    IdentifyLanguage: Schema_optionalKey(Schema_Boolean),
    IdentifyMultipleLanguages: Schema_optionalKey(Schema_Boolean),
    IdentifiedLanguageScore: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    LanguageCodes: Schema_optionalKey(Schema_Array(LanguageCodeItem)),
    ToxicityDetection: Schema_optionalKey(
      Schema_Array(ToxicityDetectionSettings).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "TranscriptionJobSummary" }),
);

export type TranscriptionJobSummary = typeof TranscriptionJobSummary.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        NonTalkTimeFilter: NonTalkTimeFilter,
      }).annotate({ title: "NonTalkTimeFilter" }),
      Schema_Struct({
        InterruptionFilter: InterruptionFilter,
      }).annotate({ title: "InterruptionFilter" }),
      Schema_Struct({
        TranscriptFilter: TranscriptFilter,
      }).annotate({ title: "TranscriptFilter" }),
      Schema_Struct({
        SentimentFilter: SentimentFilter,
      }).annotate({ title: "SentimentFilter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const MedicalScribeSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShowSpeakerLabels: Schema_optionalKey(Schema_Boolean),
    MaxSpeakerLabels: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        Schema_isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ChannelIdentification: Schema_optionalKey(Schema_Boolean),
    VocabularyName: Schema_optionalKey(VocabularyName),
    VocabularyFilterName: Schema_optionalKey(VocabularyFilterName),
    VocabularyFilterMethod: Schema_optionalKey(VocabularyFilterMethod),
    ClinicalNoteGenerationSettings: Schema_optionalKey(
      ClinicalNoteGenerationSettings,
    ),
  }).annotate({ identifier: "MedicalScribeSettings" }),
);

export type MedicalScribeSettings = typeof MedicalScribeSettings.Type;

export const MedicalScribeContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PatientContext: Schema_optionalKey(MedicalScribePatientContext),
  }).annotate({ identifier: "MedicalScribeContext" }),
);

export type MedicalScribeContext = typeof MedicalScribeContext.Type;

export const CallAnalyticsJobDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Skipped: Schema_optionalKey(Schema_Array(CallAnalyticsSkippedFeature)),
  }).annotate({ identifier: "CallAnalyticsJobDetails" }),
);

export type CallAnalyticsJobDetails = typeof CallAnalyticsJobDetails.Type;

export const StartTranscriptionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TranscriptionJobName: TranscriptionJobName,
      LanguageCode: Schema_optionalKey(LanguageCode),
      MediaSampleRateHertz: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(8000).annotate({
            expected: "a value greater than or equal to 8000",
          }),
          Schema_isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
      MediaFormat: Schema_optionalKey(MediaFormat),
      Media: Media,
      OutputBucketName: Schema_optionalKey(OutputBucketName),
      OutputKey: Schema_optionalKey(OutputKey),
      OutputEncryptionKMSKeyId: Schema_optionalKey(KMSKeyId),
      KMSEncryptionContext: Schema_optionalKey(KMSEncryptionContextMap),
      Settings: Schema_optionalKey(Settings),
      ModelSettings: Schema_optionalKey(ModelSettings),
      JobExecutionSettings: Schema_optionalKey(JobExecutionSettings),
      ContentRedaction: Schema_optionalKey(ContentRedaction),
      IdentifyLanguage: Schema_optionalKey(Schema_Boolean),
      IdentifyMultipleLanguages: Schema_optionalKey(Schema_Boolean),
      LanguageOptions: Schema_optionalKey(
        Schema_Array(LanguageCode).check(Schema_isMinLength(1)),
      ),
      Subtitles: Schema_optionalKey(Subtitles),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      LanguageIdSettings: Schema_optionalKey(LanguageIdSettingsMap),
      ToxicityDetection: Schema_optionalKey(
        Schema_Array(ToxicityDetectionSettings).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    }),
);

export type StartTranscriptionJobRequest =
  typeof StartTranscriptionJobRequest.Type;

export const TranscriptionJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TranscriptionJobName: Schema_optionalKey(TranscriptionJobName),
    TranscriptionJobStatus: Schema_optionalKey(TranscriptionJobStatus),
    LanguageCode: Schema_optionalKey(LanguageCode),
    MediaSampleRateHertz: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        Schema_isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
    ),
    MediaFormat: Schema_optionalKey(MediaFormat),
    Media: Schema_optionalKey(Media),
    Transcript: Schema_optionalKey(Transcript),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: Schema_optionalKey(Schema_String),
    Settings: Schema_optionalKey(Settings),
    ModelSettings: Schema_optionalKey(ModelSettings),
    JobExecutionSettings: Schema_optionalKey(JobExecutionSettings),
    ContentRedaction: Schema_optionalKey(ContentRedaction),
    IdentifyLanguage: Schema_optionalKey(Schema_Boolean),
    IdentifyMultipleLanguages: Schema_optionalKey(Schema_Boolean),
    LanguageOptions: Schema_optionalKey(
      Schema_Array(LanguageCode).check(Schema_isMinLength(1)),
    ),
    IdentifiedLanguageScore: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    LanguageCodes: Schema_optionalKey(Schema_Array(LanguageCodeItem)),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    Subtitles: Schema_optionalKey(SubtitlesOutput),
    LanguageIdSettings: Schema_optionalKey(LanguageIdSettingsMap),
    ToxicityDetection: Schema_optionalKey(
      Schema_Array(ToxicityDetectionSettings).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "TranscriptionJob" }),
);

export type TranscriptionJob = typeof TranscriptionJob.Type;

export const CallAnalyticsJobSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VocabularyName: Schema_optionalKey(VocabularyName),
    VocabularyFilterName: Schema_optionalKey(VocabularyFilterName),
    VocabularyFilterMethod: Schema_optionalKey(VocabularyFilterMethod),
    LanguageModelName: Schema_optionalKey(ModelName),
    ContentRedaction: Schema_optionalKey(ContentRedaction),
    LanguageOptions: Schema_optionalKey(
      Schema_Array(LanguageCode).check(Schema_isMinLength(1)),
    ),
    LanguageIdSettings: Schema_optionalKey(LanguageIdSettingsMap),
    Summarization: Schema_optionalKey(Summarization),
  }).annotate({ identifier: "CallAnalyticsJobSettings" }),
);

export type CallAnalyticsJobSettings = typeof CallAnalyticsJobSettings.Type;

export const GetMedicalTranscriptionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MedicalTranscriptionJob: Schema_optionalKey(MedicalTranscriptionJob),
    }),
  );

export type GetMedicalTranscriptionJobResponse =
  typeof GetMedicalTranscriptionJobResponse.Type;

export const StartMedicalTranscriptionJobResponse =
  GetMedicalTranscriptionJobResponse;

export type StartMedicalTranscriptionJobResponse =
  typeof StartMedicalTranscriptionJobResponse.Type;

export const CreateLanguageModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageCode: CLMLanguageCode,
    BaseModelName: BaseModelName,
    ModelName: ModelName,
    InputDataConfig: InputDataConfig,
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateLanguageModelRequest = typeof CreateLanguageModelRequest.Type;

export const CreateVocabularyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VocabularyName: VocabularyName,
    LanguageCode: LanguageCode,
    Phrases: Schema_optionalKey(Schema_Array(Phrase)),
    VocabularyFileUri: Schema_optionalKey(Uri),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
  }),
);

export type CreateVocabularyRequest = typeof CreateVocabularyRequest.Type;

export const CreateVocabularyFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyFilterName: VocabularyFilterName,
      LanguageCode: LanguageCode,
      Words: Schema_optionalKey(
        Schema_Array(Word).check(Schema_isMinLength(1)),
      ),
      VocabularyFilterFileUri: Schema_optionalKey(Uri),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    }),
);

export type CreateVocabularyFilterRequest =
  typeof CreateVocabularyFilterRequest.Type;

export const GetVocabularyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VocabularyName: Schema_optionalKey(VocabularyName),
    LanguageCode: Schema_optionalKey(LanguageCode),
    VocabularyState: Schema_optionalKey(VocabularyState),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: Schema_optionalKey(Schema_String),
    DownloadUri: Schema_optionalKey(Uri),
    DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
  }),
);

export type GetVocabularyResponse = typeof GetVocabularyResponse.Type;

export const GetVocabularyFilterResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyFilterName: Schema_optionalKey(VocabularyFilterName),
      LanguageCode: Schema_optionalKey(LanguageCode),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DownloadUri: Schema_optionalKey(Uri),
      DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    }),
);

export type GetVocabularyFilterResponse =
  typeof GetVocabularyFilterResponse.Type;

export const UpdateLanguageModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: ModelName,
    DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
  }),
);

export type UpdateLanguageModelRequest = typeof UpdateLanguageModelRequest.Type;

export const UpdateVocabularyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VocabularyName: VocabularyName,
    LanguageCode: LanguageCode,
    Phrases: Schema_optionalKey(Schema_Array(Phrase)),
    VocabularyFileUri: Schema_optionalKey(Uri),
    DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
  }),
);

export type UpdateVocabularyRequest = typeof UpdateVocabularyRequest.Type;

export const UpdateVocabularyFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyFilterName: VocabularyFilterName,
      Words: Schema_optionalKey(
        Schema_Array(Word).check(Schema_isMinLength(1)),
      ),
      VocabularyFilterFileUri: Schema_optionalKey(Uri),
      DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
      EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    }),
);

export type UpdateVocabularyFilterRequest =
  typeof UpdateVocabularyFilterRequest.Type;

export const LanguageModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ModelName: Schema_optionalKey(ModelName),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LanguageCode: Schema_optionalKey(CLMLanguageCode),
    BaseModelName: Schema_optionalKey(BaseModelName),
    ModelStatus: Schema_optionalKey(ModelStatus),
    UpgradeAvailability: Schema_optionalKey(Schema_Boolean),
    FailureReason: Schema_optionalKey(Schema_String),
    InputDataConfig: Schema_optionalKey(InputDataConfig),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
  }).annotate({ identifier: "LanguageModel" }),
);

export type LanguageModel = typeof LanguageModel.Type;

export const ListTranscriptionJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(TranscriptionJobStatus),
      NextToken: Schema_optionalKey(NextToken),
      TranscriptionJobSummaries: Schema_optionalKey(
        Schema_Array(TranscriptionJobSummary),
      ),
    }),
);

export type ListTranscriptionJobsResponse =
  typeof ListTranscriptionJobsResponse.Type;

export const CreateCallAnalyticsCategoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CategoryName: CategoryName,
      Rules: Schema_Array(Rule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      InputType: Schema_optionalKey(InputType),
    }),
  );

export type CreateCallAnalyticsCategoryRequest =
  typeof CreateCallAnalyticsCategoryRequest.Type;

export const UpdateCallAnalyticsCategoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CategoryName: CategoryName,
      Rules: Schema_Array(Rule).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      InputType: Schema_optionalKey(InputType),
    }),
  );

export type UpdateCallAnalyticsCategoryRequest =
  typeof UpdateCallAnalyticsCategoryRequest.Type;

export const CategoryProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CategoryName: Schema_optionalKey(CategoryName),
    Rules: Schema_optionalKey(
      Schema_Array(Rule).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
    ),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
    InputType: Schema_optionalKey(InputType),
  }).annotate({ identifier: "CategoryProperties" }),
);

export type CategoryProperties = typeof CategoryProperties.Type;

export const MedicalScribeJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MedicalScribeJobName: Schema_optionalKey(TranscriptionJobName),
    MedicalScribeJobStatus: Schema_optionalKey(MedicalScribeJobStatus),
    LanguageCode: Schema_optionalKey(MedicalScribeLanguageCode),
    Media: Schema_optionalKey(Media),
    MedicalScribeOutput: Schema_optionalKey(MedicalScribeOutput),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: Schema_optionalKey(Schema_String),
    Settings: Schema_optionalKey(MedicalScribeSettings),
    DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
    ChannelDefinitions: Schema_optionalKey(
      Schema_Array(MedicalScribeChannelDefinition).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
    ),
    MedicalScribeContextProvided: Schema_optionalKey(Schema_Boolean),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "MedicalScribeJob" }),
);

export type MedicalScribeJob = typeof MedicalScribeJob.Type;

export const StartMedicalScribeJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MedicalScribeJobName: TranscriptionJobName,
      Media: Media,
      OutputBucketName: OutputBucketName,
      OutputEncryptionKMSKeyId: Schema_optionalKey(KMSKeyId),
      KMSEncryptionContext: Schema_optionalKey(KMSEncryptionContextMap),
      DataAccessRoleArn: DataAccessRoleArn,
      Settings: MedicalScribeSettings,
      ChannelDefinitions: Schema_optionalKey(
        Schema_Array(MedicalScribeChannelDefinition).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(2),
        ),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      MedicalScribeContext: Schema_optionalKey(MedicalScribeContext),
    }),
);

export type StartMedicalScribeJobRequest =
  typeof StartMedicalScribeJobRequest.Type;

export const CallAnalyticsJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CallAnalyticsJobName: Schema_optionalKey(CallAnalyticsJobName),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LanguageCode: Schema_optionalKey(LanguageCode),
    CallAnalyticsJobStatus: Schema_optionalKey(CallAnalyticsJobStatus),
    CallAnalyticsJobDetails: Schema_optionalKey(CallAnalyticsJobDetails),
    FailureReason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CallAnalyticsJobSummary" }),
);

export type CallAnalyticsJobSummary = typeof CallAnalyticsJobSummary.Type;

export const GetTranscriptionJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TranscriptionJob: Schema_optionalKey(TranscriptionJob),
    }),
);

export type GetTranscriptionJobResponse =
  typeof GetTranscriptionJobResponse.Type;

export const StartTranscriptionJobResponse = GetTranscriptionJobResponse;

export type StartTranscriptionJobResponse =
  typeof StartTranscriptionJobResponse.Type;

export const StartCallAnalyticsJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CallAnalyticsJobName: CallAnalyticsJobName,
      Media: Media,
      OutputLocation: Schema_optionalKey(Uri),
      OutputEncryptionKMSKeyId: Schema_optionalKey(KMSKeyId),
      DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
      Settings: Schema_optionalKey(CallAnalyticsJobSettings),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
      ChannelDefinitions: Schema_optionalKey(
        Schema_Array(ChannelDefinition).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(2),
        ),
      ),
    }),
);

export type StartCallAnalyticsJobRequest =
  typeof StartCallAnalyticsJobRequest.Type;

export const CallAnalyticsJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CallAnalyticsJobName: Schema_optionalKey(CallAnalyticsJobName),
    CallAnalyticsJobStatus: Schema_optionalKey(CallAnalyticsJobStatus),
    CallAnalyticsJobDetails: Schema_optionalKey(CallAnalyticsJobDetails),
    LanguageCode: Schema_optionalKey(LanguageCode),
    MediaSampleRateHertz: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        Schema_isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
    ),
    MediaFormat: Schema_optionalKey(MediaFormat),
    Media: Schema_optionalKey(Media),
    Transcript: Schema_optionalKey(Transcript),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: Schema_optionalKey(Schema_String),
    DataAccessRoleArn: Schema_optionalKey(DataAccessRoleArn),
    IdentifiedLanguageScore: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Settings: Schema_optionalKey(CallAnalyticsJobSettings),
    ChannelDefinitions: Schema_optionalKey(
      Schema_Array(ChannelDefinition).check(
        Schema_isMinLength(2),
        Schema_isMaxLength(2),
      ),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
    ),
  }).annotate({ identifier: "CallAnalyticsJob" }),
);

export type CallAnalyticsJob = typeof CallAnalyticsJob.Type;

export const DescribeLanguageModelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LanguageModel: Schema_optionalKey(LanguageModel),
    }),
);

export type DescribeLanguageModelResponse =
  typeof DescribeLanguageModelResponse.Type;

export const ListLanguageModelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(NextToken),
    Models: Schema_optionalKey(Schema_Array(LanguageModel)),
  }),
);

export type ListLanguageModelsResponse = typeof ListLanguageModelsResponse.Type;

export const CreateCallAnalyticsCategoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CategoryProperties: Schema_optionalKey(CategoryProperties),
    }),
  );

export type CreateCallAnalyticsCategoryResponse =
  typeof CreateCallAnalyticsCategoryResponse.Type;

export const GetCallAnalyticsCategoryResponse =
  CreateCallAnalyticsCategoryResponse;

export type GetCallAnalyticsCategoryResponse =
  typeof GetCallAnalyticsCategoryResponse.Type;

export const ListCallAnalyticsCategoriesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(NextToken),
      Categories: Schema_optionalKey(Schema_Array(CategoryProperties)),
    }),
  );

export type ListCallAnalyticsCategoriesResponse =
  typeof ListCallAnalyticsCategoriesResponse.Type;

export const UpdateCallAnalyticsCategoryResponse =
  CreateCallAnalyticsCategoryResponse;

export type UpdateCallAnalyticsCategoryResponse =
  typeof UpdateCallAnalyticsCategoryResponse.Type;

export const GetMedicalScribeJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MedicalScribeJob: Schema_optionalKey(MedicalScribeJob),
    }),
);

export type GetMedicalScribeJobResponse =
  typeof GetMedicalScribeJobResponse.Type;

export const StartMedicalScribeJobResponse = GetMedicalScribeJobResponse;

export type StartMedicalScribeJobResponse =
  typeof StartMedicalScribeJobResponse.Type;

export const ListCallAnalyticsJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: Schema_optionalKey(CallAnalyticsJobStatus),
      NextToken: Schema_optionalKey(NextToken),
      CallAnalyticsJobSummaries: Schema_optionalKey(
        Schema_Array(CallAnalyticsJobSummary),
      ),
    }),
);

export type ListCallAnalyticsJobsResponse =
  typeof ListCallAnalyticsJobsResponse.Type;

export const GetCallAnalyticsJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CallAnalyticsJob: Schema_optionalKey(CallAnalyticsJob),
    }),
);

export type GetCallAnalyticsJobResponse =
  typeof GetCallAnalyticsJobResponse.Type;

export const StartCallAnalyticsJobResponse = GetCallAnalyticsJobResponse;

export type StartCallAnalyticsJobResponse =
  typeof StartCallAnalyticsJobResponse.Type;
