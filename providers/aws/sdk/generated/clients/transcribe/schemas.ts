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
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z._-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(s3:\\/\\/|http(s*):\\/\\/).+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{0,63}:role\\/[A-Za-z0-9:_/+=,@.-]{0,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:transcribe:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z-]*\\/[0-9a-zA-Z._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x20-\\x7E]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_.!*'()/]{1,1024}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const LimitExceededException = ConflictException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const InternalFailureException = ConflictException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const NotFoundException = ConflictException;

export type NotFoundException = typeof NotFoundException.Type;

export const CategoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "CategoryName" }),
  ),
);

export type CategoryName = typeof CategoryName.Type;

export const InputType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("REAL_TIME"), Literal("POST_CALL")]).annotate({
    identifier: "InputType",
  }),
);

export type InputType = typeof InputType.Type;

export const BadRequestExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("audioTooLong"),
    Literal("audioTooShort"),
    Literal("unsupportedAudioFormat"),
    Literal("unsupportedChannelCount"),
    Literal("invalidAudio"),
    Literal("audioFileTooLarge"),
    Literal("mediaDownloadFailed"),
  ]).annotate({ identifier: "BadRequestExceptionReason" }),
);

export type BadRequestExceptionReason = typeof BadRequestExceptionReason.Type;

export const CLMLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("en-US"),
    Literal("hi-IN"),
    Literal("es-US"),
    Literal("en-GB"),
    Literal("en-AU"),
    Literal("de-DE"),
    Literal("ja-JP"),
  ]).annotate({ identifier: "CLMLanguageCode" }),
);

export type CLMLanguageCode = typeof CLMLanguageCode.Type;

export const BaseModelName = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("NarrowBand"), Literal("WideBand")]).annotate({
    identifier: "BaseModelName",
  }),
);

export type BaseModelName = typeof BaseModelName.Type;

export const ModelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "ModelName" }),
  ),
);

export type ModelName = typeof ModelName.Type;

export const ModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
    Literal("COMPLETED"),
  ]).annotate({ identifier: "ModelStatus" }),
);

export type ModelStatus = typeof ModelStatus.Type;

export const VocabularyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "VocabularyName" }),
  ),
);

export type VocabularyName = typeof VocabularyName.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("af-ZA"),
    Literal("ar-AE"),
    Literal("ar-SA"),
    Literal("am-ET"),
    Literal("cy-GB"),
    Literal("da-DK"),
    Literal("de-CH"),
    Literal("de-DE"),
    Literal("en-AB"),
    Literal("en-AU"),
    Literal("en-GB"),
    Literal("en-IE"),
    Literal("en-IN"),
    Literal("en-US"),
    Literal("en-WL"),
    Literal("es-ES"),
    Literal("es-MX"),
    Literal("es-US"),
    Literal("fa-AF"),
    Literal("fa-IR"),
    Literal("fr-CA"),
    Literal("fr-FR"),
    Literal("ga-IE"),
    Literal("gd-GB"),
    Literal("he-IL"),
    Literal("hi-IN"),
    Literal("ht-HT"),
    Literal("id-ID"),
    Literal("it-IT"),
    Literal("ja-JP"),
    Literal("jv-ID"),
    Literal("km-KH"),
    Literal("ko-KR"),
    Literal("my-MM"),
    Literal("ms-MY"),
    Literal("nl-NL"),
    Literal("pt-BR"),
    Literal("pt-PT"),
    Literal("ru-RU"),
    Literal("ta-IN"),
    Literal("te-IN"),
    Literal("tr-TR"),
    Literal("zh-CN"),
    Literal("zh-TW"),
    Literal("th-TH"),
    Literal("en-ZA"),
    Literal("en-NZ"),
    Literal("vi-VN"),
    Literal("sv-SE"),
    Literal("ab-GE"),
    Literal("ast-ES"),
    Literal("az-AZ"),
    Literal("ba-RU"),
    Literal("be-BY"),
    Literal("bg-BG"),
    Literal("bn-IN"),
    Literal("bs-BA"),
    Literal("ca-ES"),
    Literal("ckb-IQ"),
    Literal("ckb-IR"),
    Literal("cs-CZ"),
    Literal("cy-WL"),
    Literal("el-GR"),
    Literal("et-EE"),
    Literal("et-ET"),
    Literal("eu-ES"),
    Literal("fi-FI"),
    Literal("gl-ES"),
    Literal("gu-IN"),
    Literal("ha-NG"),
    Literal("hr-HR"),
    Literal("hu-HU"),
    Literal("hy-AM"),
    Literal("is-IS"),
    Literal("ka-GE"),
    Literal("kab-DZ"),
    Literal("kk-KZ"),
    Literal("kn-IN"),
    Literal("ky-KG"),
    Literal("lg-IN"),
    Literal("lt-LT"),
    Literal("lv-LV"),
    Literal("mhr-RU"),
    Literal("mi-NZ"),
    Literal("mk-MK"),
    Literal("ml-IN"),
    Literal("mn-MN"),
    Literal("mr-IN"),
    Literal("mt-MT"),
    Literal("no-NO"),
    Literal("ne-NP"),
    Literal("or-IN"),
    Literal("pa-IN"),
    Literal("pl-PL"),
    Literal("ps-AF"),
    Literal("ro-RO"),
    Literal("rw-RW"),
    Literal("si-LK"),
    Literal("sk-SK"),
    Literal("sl-SI"),
    Literal("so-SO"),
    Literal("sq-AL"),
    Literal("sr-RS"),
    Literal("su-ID"),
    Literal("sw-BI"),
    Literal("sw-KE"),
    Literal("sw-RW"),
    Literal("sw-TZ"),
    Literal("sw-UG"),
    Literal("tl-PH"),
    Literal("tt-RU"),
    Literal("ug-CN"),
    Literal("uk-UA"),
    Literal("uz-UZ"),
    Literal("wo-SN"),
    Literal("zh-HK"),
    Literal("zu-ZA"),
  ]).annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2000),
    schemaPattern_2.annotate({ identifier: "Uri" }),
  ),
);

export type Uri = typeof Uri.Type;

export const VocabularyState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING"), Literal("READY"), Literal("FAILED")]).annotate({
    identifier: "VocabularyState",
  }),
);

export type VocabularyState = typeof VocabularyState.Type;

export const Phrase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "Phrase" }),
  ),
);

export type Phrase = typeof Phrase.Type;

export const DataAccessRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "DataAccessRoleArn" }),
  ),
);

export type DataAccessRoleArn = typeof DataAccessRoleArn.Type;

export const VocabularyFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "VocabularyFilterName" }),
  ),
);

export type VocabularyFilterName = typeof VocabularyFilterName.Type;

export const Word = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "Word" }),
  ),
);

export type Word = typeof Word.Type;

export const CallAnalyticsJobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "CallAnalyticsJobName" }),
  ),
);

export type CallAnalyticsJobName = typeof CallAnalyticsJobName.Type;

export const TranscriptionJobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "TranscriptionJobName" }),
  ),
);

export type TranscriptionJobName = typeof TranscriptionJobName.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(8192),
    schemaPattern_3.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const CallAnalyticsJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
    Literal("COMPLETED"),
  ]).annotate({ identifier: "CallAnalyticsJobStatus" }),
);

export type CallAnalyticsJobStatus = typeof CallAnalyticsJobStatus.Type;

export const MedicalScribeJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
    Literal("COMPLETED"),
  ]).annotate({ identifier: "MedicalScribeJobStatus" }),
);

export type MedicalScribeJobStatus = typeof MedicalScribeJobStatus.Type;

export const TranscriptionJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
    Literal("COMPLETED"),
  ]).annotate({ identifier: "TranscriptionJobStatus" }),
);

export type TranscriptionJobStatus = typeof TranscriptionJobStatus.Type;

export const TranscribeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_5.annotate({ identifier: "TranscribeArn" }),
  ),
);

export type TranscribeArn = typeof TranscribeArn.Type;

export const KMSKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "KMSKeyId" }),
  ),
);

export type KMSKeyId = typeof KMSKeyId.Type;

export const OutputBucketName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "OutputBucketName" }),
  ),
);

export type OutputBucketName = typeof OutputBucketName.Type;

export const MediaFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("mp3"),
    Literal("mp4"),
    Literal("wav"),
    Literal("flac"),
    Literal("ogg"),
    Literal("amr"),
    Literal("webm"),
    Literal("m4a"),
  ]).annotate({ identifier: "MediaFormat" }),
);

export type MediaFormat = typeof MediaFormat.Type;

export const OutputKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_9.annotate({ identifier: "OutputKey" }),
  ),
);

export type OutputKey = typeof OutputKey.Type;

export const MedicalContentIdentificationType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("PHI").annotate({ identifier: "MedicalContentIdentificationType" }),
  );

export type MedicalContentIdentificationType =
  typeof MedicalContentIdentificationType.Type;

export const Specialty = /* @__PURE__ */ initializeSchema(() =>
  Literal("PRIMARYCARE").annotate({ identifier: "Specialty" }),
);

export type Specialty = typeof Specialty.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONVERSATION"), Literal("DICTATION")]).annotate({
    identifier: "Type",
  }),
);

export type Type = typeof Type.Type;

export const SyncLanguage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("en"),
    Literal("es"),
    Literal("fr"),
    Literal("it"),
    Literal("de"),
    Literal("ja"),
    Literal("pt"),
    Literal("ko"),
    Literal("zh-CN"),
    Literal("zh-TW"),
    Literal("zh-HK"),
  ]).annotate({ identifier: "SyncLanguage" }),
);

export type SyncLanguage = typeof SyncLanguage.Type;

export const LanguageDetectionMode = /* @__PURE__ */ initializeSchema(() =>
  Literal("IDENTIFY_LANGUAGE").annotate({
    identifier: "LanguageDetectionMode",
  }),
);

export type LanguageDetectionMode = typeof LanguageDetectionMode.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const MedicalScribeLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Literal("en-US").annotate({ identifier: "MedicalScribeLanguageCode" }),
);

export type MedicalScribeLanguageCode = typeof MedicalScribeLanguageCode.Type;

export const OutputLocationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CUSTOMER_BUCKET"), Literal("SERVICE_BUCKET")]).annotate({
    identifier: "OutputLocationType",
  }),
);

export type OutputLocationType = typeof OutputLocationType.Type;

export const VocabularyFilterMethod = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("remove"), Literal("mask"), Literal("tag")]).annotate({
    identifier: "VocabularyFilterMethod",
  }),
);

export type VocabularyFilterMethod = typeof VocabularyFilterMethod.Type;

export const Summarization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GenerateAbstractiveSummary: Schema_Boolean,
  }).annotate({ identifier: "Summarization" }),
);

export type Summarization = typeof Summarization.Type;

export const ParticipantRole = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AGENT"), Literal("CUSTOMER")]).annotate({
    identifier: "ParticipantRole",
  }),
);

export type ParticipantRole = typeof ParticipantRole.Type;

export const PrintableNonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2000),
    schemaPattern_8.annotate({ identifier: "PrintableNonEmptyString" }),
  ),
);

export type PrintableNonEmptyString = typeof PrintableNonEmptyString.Type;

export const MedicalScribeParticipantRole = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("PATIENT"), Literal("CLINICIAN")]).annotate({
      identifier: "MedicalScribeParticipantRole",
    }),
);

export type MedicalScribeParticipantRole =
  typeof MedicalScribeParticipantRole.Type;

export const RedactionType = /* @__PURE__ */ initializeSchema(() =>
  Literal("PII").annotate({ identifier: "RedactionType" }),
);

export type RedactionType = typeof RedactionType.Type;

export const RedactionOutput = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("redacted"), Literal("redacted_and_unredacted")]).annotate({
    identifier: "RedactionOutput",
  }),
);

export type RedactionOutput = typeof RedactionOutput.Type;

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
    Literal("LICENSE_PLATE"),
    Literal("VEHICLE_IDENTIFICATION_NUMBER"),
    Literal("US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER"),
    Literal("CA_HEALTH_NUMBER"),
    Literal("CA_SOCIAL_INSURANCE_NUMBER"),
    Literal("INTERNATIONAL_BANK_ACCOUNT_NUMBER"),
    Literal("SWIFT_CODE"),
    Literal("ALL"),
  ]).annotate({ identifier: "PiiEntityType" }),
);

export type PiiEntityType = typeof PiiEntityType.Type;

export const SubtitleFormat = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("vtt"), Literal("srt")]).annotate({
    identifier: "SubtitleFormat",
  }),
);

export type SubtitleFormat = typeof SubtitleFormat.Type;

export const ToxicityCategory = /* @__PURE__ */ initializeSchema(() =>
  Literal("ALL").annotate({ identifier: "ToxicityCategory" }),
);

export type ToxicityCategory = typeof ToxicityCategory.Type;

export const MediaBytesBlob = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(26214400).annotate({ identifier: "MediaBytesBlob" }),
  ),
);

export type MediaBytesBlob = typeof MediaBytesBlob.Type;

export const AbsoluteTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    First: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    Last: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
  }).annotate({ identifier: "AbsoluteTimeRange" }),
);

export type AbsoluteTimeRange = typeof AbsoluteTimeRange.Type;

export const RelativeTimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartPercentage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    EndPercentage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    First: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    Last: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "RelativeTimeRange" }),
);

export type RelativeTimeRange = typeof RelativeTimeRange.Type;

export const TranscriptFilterType = /* @__PURE__ */ initializeSchema(() =>
  Literal("EXACT").annotate({ identifier: "TranscriptFilterType" }),
);

export type TranscriptFilterType = typeof TranscriptFilterType.Type;

export const NonEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2000),
    schemaPattern_10.annotate({ identifier: "NonEmptyString" }),
  ),
);

export type NonEmptyString = typeof NonEmptyString.Type;

export const SentimentValue = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("POSITIVE"),
    Literal("NEGATIVE"),
    Literal("NEUTRAL"),
    Literal("MIXED"),
  ]).annotate({ identifier: "SentimentValue" }),
);

export type SentimentValue = typeof SentimentValue.Type;

export const MedicalScribeNoteTemplate = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HISTORY_AND_PHYSICAL"),
    Literal("GIRPP"),
    Literal("BIRP"),
    Literal("SIRP"),
    Literal("DAP"),
    Literal("BEHAVIORAL_SOAP"),
    Literal("PHYSICAL_SOAP"),
  ]).annotate({ identifier: "MedicalScribeNoteTemplate" }),
);

export type MedicalScribeNoteTemplate = typeof MedicalScribeNoteTemplate.Type;

export const Pronouns = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HE_HIM"), Literal("SHE_HER"), Literal("THEY_THEM")]).annotate(
    { identifier: "Pronouns", format: "password" },
  ),
);

export type Pronouns = typeof Pronouns.Type;

export const VocabularyText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "VocabularyText" }),
  ),
);

export type VocabularyText = typeof VocabularyText.Type;

export const SyncLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("en-US"),
    Literal("en-AB"),
    Literal("en-AU"),
    Literal("en-GB"),
    Literal("en-IE"),
    Literal("en-IN"),
    Literal("en-WL"),
    Literal("en-ZA"),
    Literal("en-NZ"),
    Literal("es-US"),
    Literal("es-ES"),
    Literal("es-MX"),
    Literal("fr-FR"),
    Literal("fr-CA"),
    Literal("it-IT"),
    Literal("de-DE"),
    Literal("de-CH"),
    Literal("ja-JP"),
    Literal("pt-BR"),
    Literal("pt-PT"),
    Literal("zh-CN"),
    Literal("zh-TW"),
    Literal("zh-HK"),
    Literal("ko-KR"),
  ]).annotate({ identifier: "SyncLanguageCode" }),
);

export type SyncLanguageCode = typeof SyncLanguageCode.Type;

export const CallAnalyticsFeature = /* @__PURE__ */ initializeSchema(() =>
  Literal("GENERATIVE_SUMMARIZATION").annotate({
    identifier: "CallAnalyticsFeature",
  }),
);

export type CallAnalyticsFeature = typeof CallAnalyticsFeature.Type;

export const CallAnalyticsSkippedReasonCode = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("INSUFFICIENT_CONVERSATION_CONTENT"),
      Literal("FAILED_SAFETY_GUIDELINES"),
    ]).annotate({ identifier: "CallAnalyticsSkippedReasonCode" }),
);

export type CallAnalyticsSkippedReasonCode =
  typeof CallAnalyticsSkippedReasonCode.Type;

export const DeleteCallAnalyticsCategoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CategoryName: CategoryName,
    }),
  );

export type DeleteCallAnalyticsCategoryRequest =
  typeof DeleteCallAnalyticsCategoryRequest.Type;

export const GetCallAnalyticsCategoryRequest =
  DeleteCallAnalyticsCategoryRequest;

export type GetCallAnalyticsCategoryRequest =
  typeof GetCallAnalyticsCategoryRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    Reason: optionalKey(BadRequestExceptionReason),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const DeleteLanguageModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelName: ModelName,
  }),
);

export type DeleteLanguageModelRequest = typeof DeleteLanguageModelRequest.Type;

export const DescribeLanguageModelRequest = DeleteLanguageModelRequest;

export type DescribeLanguageModelRequest =
  typeof DescribeLanguageModelRequest.Type;

export const ModelSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LanguageModelName: optionalKey(ModelName),
  }).annotate({ identifier: "ModelSettings" }),
);

export type ModelSettings = typeof ModelSettings.Type;

export const UpdateLanguageModelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ModelName: optionalKey(ModelName),
      ModelStatus: optionalKey(ModelStatus),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type UpdateLanguageModelResponse =
  typeof UpdateLanguageModelResponse.Type;

export const DeleteMedicalVocabularyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      ShowSpeakerLabels: optionalKey(Schema_Boolean),
      MaxSpeakerLabels: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
      ChannelIdentification: optionalKey(Schema_Boolean),
      ShowAlternatives: optionalKey(Schema_Boolean),
      MaxAlternatives: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
      VocabularyName: optionalKey(VocabularyName),
    }).annotate({ identifier: "MedicalTranscriptionSetting" }),
);

export type MedicalTranscriptionSetting =
  typeof MedicalTranscriptionSetting.Type;

export const LanguageCodeItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LanguageCode: optionalKey(LanguageCode),
    DurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LanguageCodeItem" }),
);

export type LanguageCodeItem = typeof LanguageCodeItem.Type;

export const UpdateMedicalVocabularyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyName: VocabularyName,
      LanguageCode: LanguageCode,
      VocabularyFileUri: Uri,
    }),
);

export type UpdateMedicalVocabularyRequest =
  typeof UpdateMedicalVocabularyRequest.Type;

export const Media = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MediaFileUri: optionalKey(Uri),
    RedactedMediaFileUri: optionalKey(Uri),
  }).annotate({ identifier: "Media" }),
);

export type Media = typeof Media.Type;

export const SyncOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputMediaFileUri: Uri,
  }).annotate({ identifier: "SyncOutputConfiguration" }),
);

export type SyncOutputConfiguration = typeof SyncOutputConfiguration.Type;

export const Transcript = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TranscriptFileUri: optionalKey(Uri),
    RedactedTranscriptFileUri: optionalKey(Uri),
  }).annotate({ identifier: "Transcript" }),
);

export type Transcript = typeof Transcript.Type;

export const MedicalScribeOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TranscriptFileUri: Uri,
    ClinicalDocumentUri: Uri,
  }).annotate({ identifier: "MedicalScribeOutput" }),
);

export type MedicalScribeOutput = typeof MedicalScribeOutput.Type;

export const MedicalTranscript = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TranscriptFileUri: optionalKey(Uri),
  }).annotate({ identifier: "MedicalTranscript" }),
);

export type MedicalTranscript = typeof MedicalTranscript.Type;

export const CreateMedicalVocabularyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyName: optionalKey(VocabularyName),
      LanguageCode: optionalKey(LanguageCode),
      VocabularyState: optionalKey(VocabularyState),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: optionalKey(Schema_String),
    }),
);

export type CreateMedicalVocabularyResponse =
  typeof CreateMedicalVocabularyResponse.Type;

export const CreateVocabularyResponse = CreateMedicalVocabularyResponse;

export type CreateVocabularyResponse = typeof CreateVocabularyResponse.Type;

export const GetMedicalVocabularyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyName: optionalKey(VocabularyName),
      LanguageCode: optionalKey(LanguageCode),
      VocabularyState: optionalKey(VocabularyState),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      FailureReason: optionalKey(Schema_String),
      DownloadUri: optionalKey(Uri),
    }),
);

export type GetMedicalVocabularyResponse =
  typeof GetMedicalVocabularyResponse.Type;

export const UpdateMedicalVocabularyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyName: optionalKey(VocabularyName),
      LanguageCode: optionalKey(LanguageCode),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      VocabularyState: optionalKey(VocabularyState),
    }),
);

export type UpdateMedicalVocabularyResponse =
  typeof UpdateMedicalVocabularyResponse.Type;

export const UpdateVocabularyResponse = UpdateMedicalVocabularyResponse;

export type UpdateVocabularyResponse = typeof UpdateVocabularyResponse.Type;

export const VocabularyInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VocabularyName: optionalKey(VocabularyName),
    LanguageCode: optionalKey(LanguageCode),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    VocabularyState: optionalKey(VocabularyState),
  }).annotate({ identifier: "VocabularyInfo" }),
);

export type VocabularyInfo = typeof VocabularyInfo.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Uri: Uri,
    TuningDataS3Uri: optionalKey(Uri),
    DataAccessRoleArn: DataAccessRoleArn,
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const JobExecutionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowDeferredExecution: optionalKey(Schema_Boolean),
    DataAccessRoleArn: optionalKey(DataAccessRoleArn),
  }).annotate({ identifier: "JobExecutionSettings" }),
);

export type JobExecutionSettings = typeof JobExecutionSettings.Type;

export const CreateVocabularyFilterResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyFilterName: optionalKey(VocabularyFilterName),
      LanguageCode: optionalKey(LanguageCode),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateVocabularyFilterResponse =
  typeof CreateVocabularyFilterResponse.Type;

export const DeleteVocabularyFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
  Struct({
    VocabularyFilterName: optionalKey(VocabularyFilterName),
    LanguageCode: optionalKey(LanguageCode),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "VocabularyFilterInfo" }),
);

export type VocabularyFilterInfo = typeof VocabularyFilterInfo.Type;

export const LanguageIdSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VocabularyName: optionalKey(VocabularyName),
    VocabularyFilterName: optionalKey(VocabularyFilterName),
    LanguageModelName: optionalKey(ModelName),
  }).annotate({ identifier: "LanguageIdSettings" }),
);

export type LanguageIdSettings = typeof LanguageIdSettings.Type;

export const DeleteCallAnalyticsJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CallAnalyticsJobName: CallAnalyticsJobName,
    }),
);

export type DeleteCallAnalyticsJobRequest =
  typeof DeleteCallAnalyticsJobRequest.Type;

export const GetCallAnalyticsJobRequest = DeleteCallAnalyticsJobRequest;

export type GetCallAnalyticsJobRequest = typeof GetCallAnalyticsJobRequest.Type;

export const DeleteMedicalScribeJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MedicalScribeJobName: TranscriptionJobName,
    }),
);

export type DeleteMedicalScribeJobRequest =
  typeof DeleteMedicalScribeJobRequest.Type;

export const DeleteMedicalTranscriptionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MedicalTranscriptionJobName: TranscriptionJobName,
    }),
  );

export type DeleteMedicalTranscriptionJobRequest =
  typeof DeleteMedicalTranscriptionJobRequest.Type;

export const DeleteTranscriptionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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
    Struct({
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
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
    }),
  );

export type ListCallAnalyticsCategoriesRequest =
  typeof ListCallAnalyticsCategoriesRequest.Type;

export const ListLanguageModelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StatusEquals: optionalKey(ModelStatus),
    NameContains: optionalKey(ModelName),
    NextToken: optionalKey(NextToken),
    MaxResults: optionalKey(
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
  }),
);

export type ListLanguageModelsRequest = typeof ListLanguageModelsRequest.Type;

export const ListMedicalVocabulariesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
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
      StateEquals: optionalKey(VocabularyState),
      NameContains: optionalKey(VocabularyName),
    }),
);

export type ListMedicalVocabulariesRequest =
  typeof ListMedicalVocabulariesRequest.Type;

export const ListVocabulariesRequest = ListMedicalVocabulariesRequest;

export type ListVocabulariesRequest = typeof ListVocabulariesRequest.Type;

export const ListVocabularyFiltersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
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
      NameContains: optionalKey(VocabularyFilterName),
    }),
);

export type ListVocabularyFiltersRequest =
  typeof ListVocabularyFiltersRequest.Type;

export const ListCallAnalyticsJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(CallAnalyticsJobStatus),
      JobNameContains: optionalKey(CallAnalyticsJobName),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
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
    }),
);

export type ListCallAnalyticsJobsRequest =
  typeof ListCallAnalyticsJobsRequest.Type;

export const ListMedicalScribeJobsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(MedicalScribeJobStatus),
      JobNameContains: optionalKey(TranscriptionJobName),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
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
    }),
);

export type ListMedicalScribeJobsRequest =
  typeof ListMedicalScribeJobsRequest.Type;

export const ListMedicalTranscriptionJobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(TranscriptionJobStatus),
      JobNameContains: optionalKey(TranscriptionJobName),
      NextToken: optionalKey(NextToken),
      MaxResults: optionalKey(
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
    }),
  );

export type ListMedicalTranscriptionJobsRequest =
  typeof ListMedicalTranscriptionJobsRequest.Type;

export const ListTranscriptionJobsRequest = ListMedicalTranscriptionJobsRequest;

export type ListTranscriptionJobsRequest =
  typeof ListTranscriptionJobsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TranscribeArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const VocabularyFilterEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Language: SyncLanguage,
    VocabularyFilterName: optionalKey(VocabularyFilterName),
    Words: optionalKey(Schema_Array(Word).check(isMinLength(1))),
  }).annotate({ identifier: "VocabularyFilterEntry" }),
);

export type VocabularyFilterEntry = typeof VocabularyFilterEntry.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TranscribeArn,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const MedicalScribeJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MedicalScribeJobName: optionalKey(TranscriptionJobName),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LanguageCode: optionalKey(MedicalScribeLanguageCode),
    MedicalScribeJobStatus: optionalKey(MedicalScribeJobStatus),
    FailureReason: optionalKey(Schema_String),
  }).annotate({ identifier: "MedicalScribeJobSummary" }),
);

export type MedicalScribeJobSummary = typeof MedicalScribeJobSummary.Type;

export const MedicalTranscriptionJobSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MedicalTranscriptionJobName: optionalKey(TranscriptionJobName),
      CreationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      CompletionTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LanguageCode: optionalKey(LanguageCode),
      TranscriptionJobStatus: optionalKey(TranscriptionJobStatus),
      FailureReason: optionalKey(Schema_String),
      OutputLocationType: optionalKey(OutputLocationType),
      Specialty: optionalKey(Specialty),
      ContentIdentificationType: optionalKey(MedicalContentIdentificationType),
      Type: optionalKey(Type),
    }).annotate({ identifier: "MedicalTranscriptionJobSummary" }),
);

export type MedicalTranscriptionJobSummary =
  typeof MedicalTranscriptionJobSummary.Type;

export const Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VocabularyName: optionalKey(VocabularyName),
    ShowSpeakerLabels: optionalKey(Schema_Boolean),
    MaxSpeakerLabels: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ChannelIdentification: optionalKey(Schema_Boolean),
    ShowAlternatives: optionalKey(Schema_Boolean),
    MaxAlternatives: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    VocabularyFilterName: optionalKey(VocabularyFilterName),
    VocabularyFilterMethod: optionalKey(VocabularyFilterMethod),
  }).annotate({ identifier: "Settings" }),
);

export type Settings = typeof Settings.Type;

export const ChannelDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelId: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
    ParticipantRole: optionalKey(ParticipantRole),
  }).annotate({ identifier: "ChannelDefinition" }),
);

export type ChannelDefinition = typeof ChannelDefinition.Type;

export const KMSEncryptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PrintableNonEmptyString).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2000),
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
    Struct({
      ChannelId: Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
      ParticipantRole: MedicalScribeParticipantRole,
    }).annotate({ identifier: "MedicalScribeChannelDefinition" }),
);

export type MedicalScribeChannelDefinition =
  typeof MedicalScribeChannelDefinition.Type;

export const ContentRedaction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RedactionType: RedactionType,
    RedactionOutput: RedactionOutput,
    PiiEntityTypes: optionalKey(
      Schema_Array(PiiEntityType).check(isMinLength(0), isMaxLength(29)),
    ),
  }).annotate({ identifier: "ContentRedaction" }),
);

export type ContentRedaction = typeof ContentRedaction.Type;

export const SyncRedaction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(PiiEntityType),
  }).annotate({ identifier: "SyncRedaction" }),
);

export type SyncRedaction = typeof SyncRedaction.Type;

export const Subtitles = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Formats: optionalKey(Schema_Array(SubtitleFormat)),
    OutputStartIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "Subtitles" }),
);

export type Subtitles = typeof Subtitles.Type;

export const SubtitlesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Formats: optionalKey(Schema_Array(SubtitleFormat)),
    SubtitleFileUris: optionalKey(Schema_Array(Uri)),
    OutputStartIndex: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(1).annotate({
          expected: "a value less than or equal to 1",
        }),
      ),
    ),
  }).annotate({ identifier: "SubtitlesOutput" }),
);

export type SubtitlesOutput = typeof SubtitlesOutput.Type;

export const ToxicityDetectionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ToxicityCategories: Schema_Array(ToxicityCategory).check(
      isMinLength(1),
      isMaxLength(1),
    ),
  }).annotate({ identifier: "ToxicityDetectionSettings" }),
);

export type ToxicityDetectionSettings = typeof ToxicityDetectionSettings.Type;

export const SyncMedia = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        MediaBytes: MediaBytesBlob,
      }).annotate({ title: "MediaBytes" }),
      Struct({
        MediaFileUri: Uri,
      }).annotate({ title: "MediaFileUri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SyncMedia" }),
);

export type SyncMedia = typeof SyncMedia.Type;

export const NonTalkTimeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Threshold: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    AbsoluteTimeRange: optionalKey(AbsoluteTimeRange),
    RelativeTimeRange: optionalKey(RelativeTimeRange),
    Negate: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "NonTalkTimeFilter" }),
);

export type NonTalkTimeFilter = typeof NonTalkTimeFilter.Type;

export const InterruptionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Threshold: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(14400000).annotate({
          expected: "a value less than or equal to 14400000",
        }),
      ),
    ),
    ParticipantRole: optionalKey(ParticipantRole),
    AbsoluteTimeRange: optionalKey(AbsoluteTimeRange),
    RelativeTimeRange: optionalKey(RelativeTimeRange),
    Negate: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "InterruptionFilter" }),
);

export type InterruptionFilter = typeof InterruptionFilter.Type;

export const TranscriptFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TranscriptFilterType: TranscriptFilterType,
    AbsoluteTimeRange: optionalKey(AbsoluteTimeRange),
    RelativeTimeRange: optionalKey(RelativeTimeRange),
    ParticipantRole: optionalKey(ParticipantRole),
    Negate: optionalKey(Schema_Boolean),
    Targets: Schema_Array(NonEmptyString).check(isMinLength(1)),
  }).annotate({ identifier: "TranscriptFilter" }),
);

export type TranscriptFilter = typeof TranscriptFilter.Type;

export const SentimentFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sentiments: Schema_Array(SentimentValue).check(
      isMinLength(1),
      isMaxLength(1),
    ),
    AbsoluteTimeRange: optionalKey(AbsoluteTimeRange),
    RelativeTimeRange: optionalKey(RelativeTimeRange),
    ParticipantRole: optionalKey(ParticipantRole),
    Negate: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "SentimentFilter" }),
);

export type SentimentFilter = typeof SentimentFilter.Type;

export const ClinicalNoteGenerationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NoteTemplate: optionalKey(MedicalScribeNoteTemplate),
    }).annotate({ identifier: "ClinicalNoteGenerationSettings" }),
);

export type ClinicalNoteGenerationSettings =
  typeof ClinicalNoteGenerationSettings.Type;

export const MedicalScribePatientContext = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Pronouns: optionalKey(Pronouns),
    }).annotate({ identifier: "MedicalScribePatientContext" }),
);

export type MedicalScribePatientContext =
  typeof MedicalScribePatientContext.Type;

export const VocabularyPhrase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: VocabularyText,
    DisplayAs: optionalKey(VocabularyText),
  }).annotate({ identifier: "VocabularyPhrase" }),
);

export type VocabularyPhrase = typeof VocabularyPhrase.Type;

export const SyncLanguageCodeItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LanguageCode: optionalKey(SyncLanguageCode),
    DurationInSeconds: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SyncLanguageCodeItem" }),
);

export type SyncLanguageCodeItem = typeof SyncLanguageCodeItem.Type;

export const CallAnalyticsSkippedFeature = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Feature: optionalKey(CallAnalyticsFeature),
      ReasonCode: optionalKey(CallAnalyticsSkippedReasonCode),
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "CallAnalyticsSkippedFeature" }),
);

export type CallAnalyticsSkippedFeature =
  typeof CallAnalyticsSkippedFeature.Type;

export const ListMedicalVocabulariesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(VocabularyState),
      NextToken: optionalKey(NextToken),
      Vocabularies: optionalKey(Schema_Array(VocabularyInfo)),
    }),
);

export type ListMedicalVocabulariesResponse =
  typeof ListMedicalVocabulariesResponse.Type;

export const ListVocabulariesResponse = ListMedicalVocabulariesResponse;

export type ListVocabulariesResponse = typeof ListVocabulariesResponse.Type;

export const CreateLanguageModelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LanguageCode: optionalKey(CLMLanguageCode),
      BaseModelName: optionalKey(BaseModelName),
      ModelName: optionalKey(ModelName),
      InputDataConfig: optionalKey(InputDataConfig),
      ModelStatus: optionalKey(ModelStatus),
    }),
);

export type CreateLanguageModelResponse =
  typeof CreateLanguageModelResponse.Type;

export const ListVocabularyFiltersResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(NextToken),
      VocabularyFilters: optionalKey(Schema_Array(VocabularyFilterInfo)),
    }),
);

export type ListVocabularyFiltersResponse =
  typeof ListVocabularyFiltersResponse.Type;

export const LanguageIdSettingsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LanguageIdSettings).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(5).annotate({ expected: "a value with at most 5 entries" }),
    isPropertyNames(
      Union([
        Literal("af-ZA"),
        Literal("ar-AE"),
        Literal("ar-SA"),
        Literal("am-ET"),
        Literal("cy-GB"),
        Literal("da-DK"),
        Literal("de-CH"),
        Literal("de-DE"),
        Literal("en-AB"),
        Literal("en-AU"),
        Literal("en-GB"),
        Literal("en-IE"),
        Literal("en-IN"),
        Literal("en-US"),
        Literal("en-WL"),
        Literal("es-ES"),
        Literal("es-MX"),
        Literal("es-US"),
        Literal("fa-AF"),
        Literal("fa-IR"),
        Literal("fr-CA"),
        Literal("fr-FR"),
        Literal("ga-IE"),
        Literal("gd-GB"),
        Literal("he-IL"),
        Literal("hi-IN"),
        Literal("ht-HT"),
        Literal("id-ID"),
        Literal("it-IT"),
        Literal("ja-JP"),
        Literal("jv-ID"),
        Literal("km-KH"),
        Literal("ko-KR"),
        Literal("my-MM"),
        Literal("ms-MY"),
        Literal("nl-NL"),
        Literal("pt-BR"),
        Literal("pt-PT"),
        Literal("ru-RU"),
        Literal("ta-IN"),
        Literal("te-IN"),
        Literal("tr-TR"),
        Literal("zh-CN"),
        Literal("zh-TW"),
        Literal("th-TH"),
        Literal("en-ZA"),
        Literal("en-NZ"),
        Literal("vi-VN"),
        Literal("sv-SE"),
        Literal("ab-GE"),
        Literal("ast-ES"),
        Literal("az-AZ"),
        Literal("ba-RU"),
        Literal("be-BY"),
        Literal("bg-BG"),
        Literal("bn-IN"),
        Literal("bs-BA"),
        Literal("ca-ES"),
        Literal("ckb-IQ"),
        Literal("ckb-IR"),
        Literal("cs-CZ"),
        Literal("cy-WL"),
        Literal("el-GR"),
        Literal("et-EE"),
        Literal("et-ET"),
        Literal("eu-ES"),
        Literal("fi-FI"),
        Literal("gl-ES"),
        Literal("gu-IN"),
        Literal("ha-NG"),
        Literal("hr-HR"),
        Literal("hu-HU"),
        Literal("hy-AM"),
        Literal("is-IS"),
        Literal("ka-GE"),
        Literal("kab-DZ"),
        Literal("kk-KZ"),
        Literal("kn-IN"),
        Literal("ky-KG"),
        Literal("lg-IN"),
        Literal("lt-LT"),
        Literal("lv-LV"),
        Literal("mhr-RU"),
        Literal("mi-NZ"),
        Literal("mk-MK"),
        Literal("ml-IN"),
        Literal("mn-MN"),
        Literal("mr-IN"),
        Literal("mt-MT"),
        Literal("no-NO"),
        Literal("ne-NP"),
        Literal("or-IN"),
        Literal("pa-IN"),
        Literal("pl-PL"),
        Literal("ps-AF"),
        Literal("ro-RO"),
        Literal("rw-RW"),
        Literal("si-LK"),
        Literal("sk-SK"),
        Literal("sl-SI"),
        Literal("so-SO"),
        Literal("sq-AL"),
        Literal("sr-RS"),
        Literal("su-ID"),
        Literal("sw-BI"),
        Literal("sw-KE"),
        Literal("sw-RW"),
        Literal("sw-TZ"),
        Literal("sw-UG"),
        Literal("tl-PH"),
        Literal("tt-RU"),
        Literal("ug-CN"),
        Literal("uk-UA"),
        Literal("uz-UZ"),
        Literal("wo-SN"),
        Literal("zh-HK"),
        Literal("zu-ZA"),
      ]),
    ).annotate({
      identifier: "LanguageIdSettingsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LanguageIdSettingsMap = typeof LanguageIdSettingsMap.Type;

export const VocabularyFilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VocabularyFilterMethod: VocabularyFilterMethod,
    Filters: Schema_Array(VocabularyFilterEntry).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "VocabularyFilterSettings" }),
);

export type VocabularyFilterSettings = typeof VocabularyFilterSettings.Type;

export const CreateMedicalVocabularyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyName: VocabularyName,
      LanguageCode: LanguageCode,
      VocabularyFileUri: Uri,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
);

export type CreateMedicalVocabularyRequest =
  typeof CreateMedicalVocabularyRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: optionalKey(TranscribeArn),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: TranscribeArn,
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const MedicalTranscriptionJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MedicalTranscriptionJobName: optionalKey(TranscriptionJobName),
    TranscriptionJobStatus: optionalKey(TranscriptionJobStatus),
    LanguageCode: optionalKey(LanguageCode),
    MediaSampleRateHertz: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(16000).annotate({
          expected: "a value greater than or equal to 16000",
        }),
        isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
    ),
    MediaFormat: optionalKey(MediaFormat),
    Media: optionalKey(Media),
    Transcript: optionalKey(MedicalTranscript),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: optionalKey(Schema_String),
    Settings: optionalKey(MedicalTranscriptionSetting),
    ContentIdentificationType: optionalKey(MedicalContentIdentificationType),
    Specialty: optionalKey(Specialty),
    Type: optionalKey(Type),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }).annotate({ identifier: "MedicalTranscriptionJob" }),
);

export type MedicalTranscriptionJob = typeof MedicalTranscriptionJob.Type;

export const ListMedicalScribeJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(MedicalScribeJobStatus),
      NextToken: optionalKey(NextToken),
      MedicalScribeJobSummaries: optionalKey(
        Schema_Array(MedicalScribeJobSummary),
      ),
    }),
);

export type ListMedicalScribeJobsResponse =
  typeof ListMedicalScribeJobsResponse.Type;

export const ListMedicalTranscriptionJobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: optionalKey(TranscriptionJobStatus),
      NextToken: optionalKey(NextToken),
      MedicalTranscriptionJobSummaries: optionalKey(
        Schema_Array(MedicalTranscriptionJobSummary),
      ),
    }),
  );

export type ListMedicalTranscriptionJobsResponse =
  typeof ListMedicalTranscriptionJobsResponse.Type;

export const StartMedicalTranscriptionJobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MedicalTranscriptionJobName: TranscriptionJobName,
      LanguageCode: LanguageCode,
      MediaSampleRateHertz: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(16000).annotate({
            expected: "a value greater than or equal to 16000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
      MediaFormat: optionalKey(MediaFormat),
      Media: Media,
      OutputBucketName: OutputBucketName,
      OutputKey: optionalKey(OutputKey),
      OutputEncryptionKMSKeyId: optionalKey(KMSKeyId),
      KMSEncryptionContext: optionalKey(KMSEncryptionContextMap),
      Settings: optionalKey(MedicalTranscriptionSetting),
      ContentIdentificationType: optionalKey(MedicalContentIdentificationType),
      Specialty: Specialty,
      Type: Type,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    }),
  );

export type StartMedicalTranscriptionJobRequest =
  typeof StartMedicalTranscriptionJobRequest.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KMSEncryptionContext: optionalKey(KMSEncryptionContextMap),
    KMSKey: KMSKeyId,
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const SyncItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(Schema_Number.annotate({ format: "int32" }).check(isInt())),
    Content: optionalKey(Schema_String),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LanguageCode: optionalKey(SyncLanguageCode),
    ChannelLabel: optionalKey(Schema_String),
    SpeakerLabel: optionalKey(Schema_String),
    VocabularyFilterMatch: optionalKey(Schema_Boolean),
    Redactions: optionalKey(Schema_Array(SyncRedaction)),
  }).annotate({ identifier: "SyncItem" }),
);

export type SyncItem = typeof SyncItem.Type;

export const TranscriptionJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TranscriptionJobName: optionalKey(TranscriptionJobName),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LanguageCode: optionalKey(LanguageCode),
    TranscriptionJobStatus: optionalKey(TranscriptionJobStatus),
    FailureReason: optionalKey(Schema_String),
    OutputLocationType: optionalKey(OutputLocationType),
    ContentRedaction: optionalKey(ContentRedaction),
    ModelSettings: optionalKey(ModelSettings),
    IdentifyLanguage: optionalKey(Schema_Boolean),
    IdentifyMultipleLanguages: optionalKey(Schema_Boolean),
    IdentifiedLanguageScore: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    LanguageCodes: optionalKey(Schema_Array(LanguageCodeItem)),
    ToxicityDetection: optionalKey(
      Schema_Array(ToxicityDetectionSettings).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "TranscriptionJobSummary" }),
);

export type TranscriptionJobSummary = typeof TranscriptionJobSummary.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        NonTalkTimeFilter: NonTalkTimeFilter,
      }).annotate({ title: "NonTalkTimeFilter" }),
      Struct({
        InterruptionFilter: InterruptionFilter,
      }).annotate({ title: "InterruptionFilter" }),
      Struct({
        TranscriptFilter: TranscriptFilter,
      }).annotate({ title: "TranscriptFilter" }),
      Struct({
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
  Struct({
    ShowSpeakerLabels: optionalKey(Schema_Boolean),
    MaxSpeakerLabels: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    ChannelIdentification: optionalKey(Schema_Boolean),
    VocabularyName: optionalKey(VocabularyName),
    VocabularyFilterName: optionalKey(VocabularyFilterName),
    VocabularyFilterMethod: optionalKey(VocabularyFilterMethod),
    ClinicalNoteGenerationSettings: optionalKey(ClinicalNoteGenerationSettings),
  }).annotate({ identifier: "MedicalScribeSettings" }),
);

export type MedicalScribeSettings = typeof MedicalScribeSettings.Type;

export const MedicalScribeContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PatientContext: optionalKey(MedicalScribePatientContext),
  }).annotate({ identifier: "MedicalScribeContext" }),
);

export type MedicalScribeContext = typeof MedicalScribeContext.Type;

export const VocabularySettingsEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Language: SyncLanguage,
    VocabularyName: optionalKey(VocabularyName),
    Phrases: optionalKey(
      Schema_Array(VocabularyPhrase).check(isMinLength(1), isMaxLength(100)),
    ),
  }).annotate({ identifier: "VocabularySettingsEntry" }),
);

export type VocabularySettingsEntry = typeof VocabularySettingsEntry.Type;

export const TranscribeAudioMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LanguageCode: optionalKey(SyncLanguageCode),
    LanguageCodes: optionalKey(Schema_Array(SyncLanguageCodeItem)),
    MediaFormat: optionalKey(MediaFormat),
    MediaSampleRateHertz: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
    ),
    SpeakersCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NumberOfChannels: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "TranscribeAudioMetadata" }),
);

export type TranscribeAudioMetadata = typeof TranscribeAudioMetadata.Type;

export const CallAnalyticsJobDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Skipped: optionalKey(Schema_Array(CallAnalyticsSkippedFeature)),
  }).annotate({ identifier: "CallAnalyticsJobDetails" }),
);

export type CallAnalyticsJobDetails = typeof CallAnalyticsJobDetails.Type;

export const StartTranscriptionJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TranscriptionJobName: TranscriptionJobName,
      LanguageCode: optionalKey(LanguageCode),
      MediaSampleRateHertz: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(8000).annotate({
            expected: "a value greater than or equal to 8000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
      MediaFormat: optionalKey(MediaFormat),
      Media: Media,
      OutputBucketName: optionalKey(OutputBucketName),
      OutputKey: optionalKey(OutputKey),
      OutputEncryptionKMSKeyId: optionalKey(KMSKeyId),
      KMSEncryptionContext: optionalKey(KMSEncryptionContextMap),
      Settings: optionalKey(Settings),
      ModelSettings: optionalKey(ModelSettings),
      JobExecutionSettings: optionalKey(JobExecutionSettings),
      ContentRedaction: optionalKey(ContentRedaction),
      IdentifyLanguage: optionalKey(Schema_Boolean),
      IdentifyMultipleLanguages: optionalKey(Schema_Boolean),
      LanguageOptions: optionalKey(
        Schema_Array(LanguageCode).check(isMinLength(1)),
      ),
      Subtitles: optionalKey(Subtitles),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      LanguageIdSettings: optionalKey(LanguageIdSettingsMap),
      ToxicityDetection: optionalKey(
        Schema_Array(ToxicityDetectionSettings).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    }),
);

export type StartTranscriptionJobRequest =
  typeof StartTranscriptionJobRequest.Type;

export const TranscriptionJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TranscriptionJobName: optionalKey(TranscriptionJobName),
    TranscriptionJobStatus: optionalKey(TranscriptionJobStatus),
    LanguageCode: optionalKey(LanguageCode),
    MediaSampleRateHertz: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
    ),
    MediaFormat: optionalKey(MediaFormat),
    Media: optionalKey(Media),
    Transcript: optionalKey(Transcript),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: optionalKey(Schema_String),
    Settings: optionalKey(Settings),
    ModelSettings: optionalKey(ModelSettings),
    JobExecutionSettings: optionalKey(JobExecutionSettings),
    ContentRedaction: optionalKey(ContentRedaction),
    IdentifyLanguage: optionalKey(Schema_Boolean),
    IdentifyMultipleLanguages: optionalKey(Schema_Boolean),
    LanguageOptions: optionalKey(
      Schema_Array(LanguageCode).check(isMinLength(1)),
    ),
    IdentifiedLanguageScore: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    LanguageCodes: optionalKey(Schema_Array(LanguageCodeItem)),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    Subtitles: optionalKey(SubtitlesOutput),
    LanguageIdSettings: optionalKey(LanguageIdSettingsMap),
    ToxicityDetection: optionalKey(
      Schema_Array(ToxicityDetectionSettings).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
  }).annotate({ identifier: "TranscriptionJob" }),
);

export type TranscriptionJob = typeof TranscriptionJob.Type;

export const CallAnalyticsJobSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VocabularyName: optionalKey(VocabularyName),
    VocabularyFilterName: optionalKey(VocabularyFilterName),
    VocabularyFilterMethod: optionalKey(VocabularyFilterMethod),
    LanguageModelName: optionalKey(ModelName),
    ContentRedaction: optionalKey(ContentRedaction),
    LanguageOptions: optionalKey(
      Schema_Array(LanguageCode).check(isMinLength(1)),
    ),
    LanguageIdSettings: optionalKey(LanguageIdSettingsMap),
    Summarization: optionalKey(Summarization),
  }).annotate({ identifier: "CallAnalyticsJobSettings" }),
);

export type CallAnalyticsJobSettings = typeof CallAnalyticsJobSettings.Type;

export const GetMedicalTranscriptionJobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MedicalTranscriptionJob: optionalKey(MedicalTranscriptionJob),
    }),
  );

export type GetMedicalTranscriptionJobResponse =
  typeof GetMedicalTranscriptionJobResponse.Type;

export const StartMedicalTranscriptionJobResponse =
  GetMedicalTranscriptionJobResponse;

export type StartMedicalTranscriptionJobResponse =
  typeof StartMedicalTranscriptionJobResponse.Type;

export const CreateLanguageModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LanguageCode: CLMLanguageCode,
    BaseModelName: BaseModelName,
    ModelName: ModelName,
    InputDataConfig: InputDataConfig,
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }),
);

export type CreateLanguageModelRequest = typeof CreateLanguageModelRequest.Type;

export const CreateVocabularyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VocabularyName: VocabularyName,
    LanguageCode: LanguageCode,
    Phrases: optionalKey(Schema_Array(Phrase)),
    VocabularyFileUri: optionalKey(Uri),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    DataAccessRoleArn: optionalKey(DataAccessRoleArn),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
  }),
);

export type CreateVocabularyRequest = typeof CreateVocabularyRequest.Type;

export const CreateVocabularyFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyFilterName: VocabularyFilterName,
      LanguageCode: LanguageCode,
      Words: optionalKey(Schema_Array(Word).check(isMinLength(1))),
      VocabularyFilterFileUri: optionalKey(Uri),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      DataAccessRoleArn: optionalKey(DataAccessRoleArn),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    }),
);

export type CreateVocabularyFilterRequest =
  typeof CreateVocabularyFilterRequest.Type;

export const GetVocabularyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VocabularyName: optionalKey(VocabularyName),
    LanguageCode: optionalKey(LanguageCode),
    VocabularyState: optionalKey(VocabularyState),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: optionalKey(Schema_String),
    DownloadUri: optionalKey(Uri),
    DataAccessRoleArn: optionalKey(DataAccessRoleArn),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
  }),
);

export type GetVocabularyResponse = typeof GetVocabularyResponse.Type;

export const GetVocabularyFilterResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyFilterName: optionalKey(VocabularyFilterName),
      LanguageCode: optionalKey(LanguageCode),
      LastModifiedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      DownloadUri: optionalKey(Uri),
      DataAccessRoleArn: optionalKey(DataAccessRoleArn),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    }),
);

export type GetVocabularyFilterResponse =
  typeof GetVocabularyFilterResponse.Type;

export const UpdateLanguageModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelName: ModelName,
    DataAccessRoleArn: optionalKey(DataAccessRoleArn),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
  }),
);

export type UpdateLanguageModelRequest = typeof UpdateLanguageModelRequest.Type;

export const UpdateVocabularyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VocabularyName: VocabularyName,
    LanguageCode: LanguageCode,
    Phrases: optionalKey(Schema_Array(Phrase)),
    VocabularyFileUri: optionalKey(Uri),
    DataAccessRoleArn: optionalKey(DataAccessRoleArn),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
  }),
);

export type UpdateVocabularyRequest = typeof UpdateVocabularyRequest.Type;

export const UpdateVocabularyFilterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VocabularyFilterName: VocabularyFilterName,
      Words: optionalKey(Schema_Array(Word).check(isMinLength(1))),
      VocabularyFilterFileUri: optionalKey(Uri),
      DataAccessRoleArn: optionalKey(DataAccessRoleArn),
      EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    }),
);

export type UpdateVocabularyFilterRequest =
  typeof UpdateVocabularyFilterRequest.Type;

export const LanguageModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ModelName: optionalKey(ModelName),
    CreateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LanguageCode: optionalKey(CLMLanguageCode),
    BaseModelName: optionalKey(BaseModelName),
    ModelStatus: optionalKey(ModelStatus),
    UpgradeAvailability: optionalKey(Schema_Boolean),
    FailureReason: optionalKey(Schema_String),
    InputDataConfig: optionalKey(InputDataConfig),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
  }).annotate({ identifier: "LanguageModel" }),
);

export type LanguageModel = typeof LanguageModel.Type;

export const TranscribeAudioResults = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Transcript: optionalKey(Schema_String),
    Items: optionalKey(Schema_Array(SyncItem)),
  }).annotate({ identifier: "TranscribeAudioResults" }),
);

export type TranscribeAudioResults = typeof TranscribeAudioResults.Type;

export const ListTranscriptionJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(TranscriptionJobStatus),
      NextToken: optionalKey(NextToken),
      TranscriptionJobSummaries: optionalKey(
        Schema_Array(TranscriptionJobSummary),
      ),
    }),
);

export type ListTranscriptionJobsResponse =
  typeof ListTranscriptionJobsResponse.Type;

export const CreateCallAnalyticsCategoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CategoryName: CategoryName,
      Rules: Schema_Array(Rule).check(isMinLength(1), isMaxLength(20)),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      InputType: optionalKey(InputType),
    }),
  );

export type CreateCallAnalyticsCategoryRequest =
  typeof CreateCallAnalyticsCategoryRequest.Type;

export const UpdateCallAnalyticsCategoryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CategoryName: CategoryName,
      Rules: Schema_Array(Rule).check(isMinLength(1), isMaxLength(20)),
      InputType: optionalKey(InputType),
    }),
  );

export type UpdateCallAnalyticsCategoryRequest =
  typeof UpdateCallAnalyticsCategoryRequest.Type;

export const CategoryProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CategoryName: optionalKey(CategoryName),
    Rules: optionalKey(
      Schema_Array(Rule).check(isMinLength(1), isMaxLength(20)),
    ),
    CreateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
    InputType: optionalKey(InputType),
  }).annotate({ identifier: "CategoryProperties" }),
);

export type CategoryProperties = typeof CategoryProperties.Type;

export const MedicalScribeJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MedicalScribeJobName: optionalKey(TranscriptionJobName),
    MedicalScribeJobStatus: optionalKey(MedicalScribeJobStatus),
    LanguageCode: optionalKey(MedicalScribeLanguageCode),
    Media: optionalKey(Media),
    MedicalScribeOutput: optionalKey(MedicalScribeOutput),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: optionalKey(Schema_String),
    Settings: optionalKey(MedicalScribeSettings),
    DataAccessRoleArn: optionalKey(DataAccessRoleArn),
    ChannelDefinitions: optionalKey(
      Schema_Array(MedicalScribeChannelDefinition).check(
        isMinLength(2),
        isMaxLength(2),
      ),
    ),
    MedicalScribeContextProvided: optionalKey(Schema_Boolean),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }).annotate({ identifier: "MedicalScribeJob" }),
);

export type MedicalScribeJob = typeof MedicalScribeJob.Type;

export const StartMedicalScribeJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MedicalScribeJobName: TranscriptionJobName,
      Media: Media,
      OutputBucketName: OutputBucketName,
      OutputEncryptionKMSKeyId: optionalKey(KMSKeyId),
      KMSEncryptionContext: optionalKey(KMSEncryptionContextMap),
      DataAccessRoleArn: DataAccessRoleArn,
      Settings: MedicalScribeSettings,
      ChannelDefinitions: optionalKey(
        Schema_Array(MedicalScribeChannelDefinition).check(
          isMinLength(2),
          isMaxLength(2),
        ),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      MedicalScribeContext: optionalKey(MedicalScribeContext),
    }),
);

export type StartMedicalScribeJobRequest =
  typeof StartMedicalScribeJobRequest.Type;

export const TranscribeAudioRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Media: SyncMedia,
    Language: optionalKey(SyncLanguage),
    LanguageDetectionMode: optionalKey(LanguageDetectionMode),
    LanguageOptions: optionalKey(
      Schema_Array(SyncLanguage).check(isMinLength(1)),
    ),
    ChannelIdentification: optionalKey(Schema_Boolean),
    ShowSpeakerLabels: optionalKey(Schema_Boolean),
    MaxSpeakerLabels: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    VocabularySettings: optionalKey(
      Schema_Array(VocabularySettingsEntry).check(
        isMinLength(1),
        isMaxLength(5),
      ),
    ),
    VocabularyFilterSettings: optionalKey(VocabularyFilterSettings),
    ContentRedaction: optionalKey(ContentRedaction),
    OutputConfiguration: optionalKey(SyncOutputConfiguration),
  }),
);

export type TranscribeAudioRequest = typeof TranscribeAudioRequest.Type;

export const CallAnalyticsJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CallAnalyticsJobName: optionalKey(CallAnalyticsJobName),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LanguageCode: optionalKey(LanguageCode),
    CallAnalyticsJobStatus: optionalKey(CallAnalyticsJobStatus),
    CallAnalyticsJobDetails: optionalKey(CallAnalyticsJobDetails),
    FailureReason: optionalKey(Schema_String),
  }).annotate({ identifier: "CallAnalyticsJobSummary" }),
);

export type CallAnalyticsJobSummary = typeof CallAnalyticsJobSummary.Type;

export const GetTranscriptionJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TranscriptionJob: optionalKey(TranscriptionJob),
    }),
);

export type GetTranscriptionJobResponse =
  typeof GetTranscriptionJobResponse.Type;

export const StartTranscriptionJobResponse = GetTranscriptionJobResponse;

export type StartTranscriptionJobResponse =
  typeof StartTranscriptionJobResponse.Type;

export const StartCallAnalyticsJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CallAnalyticsJobName: CallAnalyticsJobName,
      Media: Media,
      OutputLocation: optionalKey(Uri),
      OutputEncryptionKMSKeyId: optionalKey(KMSKeyId),
      DataAccessRoleArn: optionalKey(DataAccessRoleArn),
      Settings: optionalKey(CallAnalyticsJobSettings),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
      ChannelDefinitions: optionalKey(
        Schema_Array(ChannelDefinition).check(isMinLength(2), isMaxLength(2)),
      ),
    }),
);

export type StartCallAnalyticsJobRequest =
  typeof StartCallAnalyticsJobRequest.Type;

export const CallAnalyticsJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CallAnalyticsJobName: optionalKey(CallAnalyticsJobName),
    CallAnalyticsJobStatus: optionalKey(CallAnalyticsJobStatus),
    CallAnalyticsJobDetails: optionalKey(CallAnalyticsJobDetails),
    LanguageCode: optionalKey(LanguageCode),
    MediaSampleRateHertz: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
    ),
    MediaFormat: optionalKey(MediaFormat),
    Media: optionalKey(Media),
    Transcript: optionalKey(Transcript),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CompletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FailureReason: optionalKey(Schema_String),
    DataAccessRoleArn: optionalKey(DataAccessRoleArn),
    IdentifiedLanguageScore: optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Settings: optionalKey(CallAnalyticsJobSettings),
    ChannelDefinitions: optionalKey(
      Schema_Array(ChannelDefinition).check(isMinLength(2), isMaxLength(2)),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
    ),
  }).annotate({ identifier: "CallAnalyticsJob" }),
);

export type CallAnalyticsJob = typeof CallAnalyticsJob.Type;

export const DescribeLanguageModelResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LanguageModel: optionalKey(LanguageModel),
    }),
);

export type DescribeLanguageModelResponse =
  typeof DescribeLanguageModelResponse.Type;

export const ListLanguageModelsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    Models: optionalKey(Schema_Array(LanguageModel)),
  }),
);

export type ListLanguageModelsResponse = typeof ListLanguageModelsResponse.Type;

export const TranscriptResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Metadata: optionalKey(TranscribeAudioMetadata),
    Results: optionalKey(TranscribeAudioResults),
    RedactedResults: optionalKey(TranscribeAudioResults),
  }).annotate({ identifier: "TranscriptResponse" }),
);

export type TranscriptResponse = typeof TranscriptResponse.Type;

export const CreateCallAnalyticsCategoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CategoryProperties: optionalKey(CategoryProperties),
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
    Struct({
      NextToken: optionalKey(NextToken),
      Categories: optionalKey(Schema_Array(CategoryProperties)),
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
    Struct({
      MedicalScribeJob: optionalKey(MedicalScribeJob),
    }),
);

export type GetMedicalScribeJobResponse =
  typeof GetMedicalScribeJobResponse.Type;

export const StartMedicalScribeJobResponse = GetMedicalScribeJobResponse;

export type StartMedicalScribeJobResponse =
  typeof StartMedicalScribeJobResponse.Type;

export const ListCallAnalyticsJobsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: optionalKey(CallAnalyticsJobStatus),
      NextToken: optionalKey(NextToken),
      CallAnalyticsJobSummaries: optionalKey(
        Schema_Array(CallAnalyticsJobSummary),
      ),
    }),
);

export type ListCallAnalyticsJobsResponse =
  typeof ListCallAnalyticsJobsResponse.Type;

export const GetCallAnalyticsJobResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CallAnalyticsJob: optionalKey(CallAnalyticsJob),
    }),
);

export type GetCallAnalyticsJobResponse =
  typeof GetCallAnalyticsJobResponse.Type;

export const StartCallAnalyticsJobResponse = GetCallAnalyticsJobResponse;

export type StartCallAnalyticsJobResponse =
  typeof StartCallAnalyticsJobResponse.Type;

export const TranscribeAudioResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OutputConfiguration: optionalKey(SyncOutputConfiguration),
    TranscriptResponse: optionalKey(TranscriptResponse),
  }),
);

export type TranscribeAudioResponse = typeof TranscribeAudioResponse.Type;
