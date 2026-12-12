// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsEventStreamInput } from "@nomoss/aws-sdk-core/event-stream";

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z-,]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9,-._]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_, ]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{0,63}:role\\/[A-Za-z0-9:_/+=,@.-]{0,1024}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(s3:\\/\\/|http(s*):\\/\\/).+$", "u"),
  ),
);

export const GetMedicalScribeStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SessionId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
    }),
);

export type GetMedicalScribeStreamRequest =
  typeof GetMedicalScribeStreamRequest.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BadRequestException" }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const InternalFailureException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "InternalFailureException" }),
);

export type InternalFailureException = typeof InternalFailureException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LimitExceededException" }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const CallAnalyticsLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CallAnalyticsLanguageCode" }),
);

export type CallAnalyticsLanguageCode = typeof CallAnalyticsLanguageCode.Type;

export const MediaEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaEncoding" }),
);

export type MediaEncoding = typeof MediaEncoding.Type;

export const VocabularyFilterMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VocabularyFilterMethod" }),
);

export type VocabularyFilterMethod = typeof VocabularyFilterMethod.Type;

export const PartialResultsStability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PartialResultsStability" }),
);

export type PartialResultsStability = typeof PartialResultsStability.Type;

export const ContentIdentificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentIdentificationType" }),
);

export type ContentIdentificationType = typeof ContentIdentificationType.Type;

export const ContentRedactionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentRedactionType" }),
);

export type ContentRedactionType = typeof ContentRedactionType.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConflictException" }),
);

export type ConflictException = typeof ConflictException.Type;

export const ServiceUnavailableException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ServiceUnavailableException" }),
);

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const MedicalScribeLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MedicalScribeLanguageCode" }),
);

export type MedicalScribeLanguageCode = typeof MedicalScribeLanguageCode.Type;

export const MedicalScribeMediaEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MedicalScribeMediaEncoding" }),
);

export type MedicalScribeMediaEncoding = typeof MedicalScribeMediaEncoding.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const Specialty = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Specialty" }),
);

export type Specialty = typeof Specialty.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const MedicalContentIdentificationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "MedicalContentIdentificationType" }),
  );

export type MedicalContentIdentificationType =
  typeof MedicalContentIdentificationType.Type;

export const TranscriptFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TranscriptFormat" }),
);

export type TranscriptFormat = typeof TranscriptFormat.Type;

export const MedicalScribeVocabularyFilterMethod =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MedicalScribeVocabularyFilterMethod",
    }),
  );

export type MedicalScribeVocabularyFilterMethod =
  typeof MedicalScribeVocabularyFilterMethod.Type;

export const MedicalScribeStreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MedicalScribeStreamStatus" }),
);

export type MedicalScribeStreamStatus = typeof MedicalScribeStreamStatus.Type;

export const AudioEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AudioChunk: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AudioEvent" }),
);

export type AudioEvent = typeof AudioEvent.Type;

export const MedicalScribeAudioEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AudioChunk: Schema_String,
  }).annotate({ identifier: "MedicalScribeAudioEvent" }),
);

export type MedicalScribeAudioEvent = typeof MedicalScribeAudioEvent.Type;

export const ParticipantRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParticipantRole" }),
);

export type ParticipantRole = typeof ParticipantRole.Type;

export const CallAnalyticsEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginOffsetMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    EndOffsetMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Category: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CallAnalyticsEntity" }),
);

export type CallAnalyticsEntity = typeof CallAnalyticsEntity.Type;

export const Sentiment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Sentiment" }),
);

export type Sentiment = typeof Sentiment.Type;

export const MedicalScribeParticipantRole = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MedicalScribeParticipantRole" }),
);

export type MedicalScribeParticipantRole =
  typeof MedicalScribeParticipantRole.Type;

export const KMSEncryptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2000),
      schemaPattern_8,
    ),
  ).check(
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

export const MedicalScribeSessionControlEventType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MedicalScribeSessionControlEventType",
    }),
  );

export type MedicalScribeSessionControlEventType =
  typeof MedicalScribeSessionControlEventType.Type;

export const ItemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ItemType" }),
);

export type ItemType = typeof ItemType.Type;

export const CharacterOffsets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Begin: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    End: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CharacterOffsets" }),
);

export type CharacterOffsets = typeof CharacterOffsets.Type;

export const MedicalScribeNoteTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MedicalScribeNoteTemplate" }),
);

export type MedicalScribeNoteTemplate = typeof MedicalScribeNoteTemplate.Type;

export const ClinicalNoteGenerationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ClinicalNoteGenerationStatus" }),
);

export type ClinicalNoteGenerationStatus =
  typeof ClinicalNoteGenerationStatus.Type;

export const ContentRedactionOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentRedactionOutput" }),
);

export type ContentRedactionOutput = typeof ContentRedactionOutput.Type;

export const TimestampRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginOffsetMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    EndOffsetMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TimestampRange" }),
);

export type TimestampRange = typeof TimestampRange.Type;

export const MedicalScribeTranscriptItemType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "MedicalScribeTranscriptItemType" }),
);

export type MedicalScribeTranscriptItemType =
  typeof MedicalScribeTranscriptItemType.Type;

export const Pronouns = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Pronouns", format: "password" }),
);

export type Pronouns = typeof Pronouns.Type;

export const MedicalEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    Category: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MedicalEntity" }),
);

export type MedicalEntity = typeof MedicalEntity.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    Category: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const CallAnalyticsLanguageWithScore = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LanguageCode: Schema_optionalKey(
        optionalRestJsonMember(CallAnalyticsLanguageCode),
      ),
      Score: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
    }).annotate({ identifier: "CallAnalyticsLanguageWithScore" }),
);

export type CallAnalyticsLanguageWithScore =
  typeof CallAnalyticsLanguageWithScore.Type;

export const LanguageWithScore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
    Score: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "LanguageWithScore" }),
);

export type LanguageWithScore = typeof LanguageWithScore.Type;

export const ChannelDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelId: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    ParticipantRole: ParticipantRole,
  }).annotate({ identifier: "ChannelDefinition" }),
);

export type ChannelDefinition = typeof ChannelDefinition.Type;

export const MedicalScribeChannelDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelId: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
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

export const MedicalScribeEncryptionSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KmsEncryptionContext: Schema_optionalKey(
        optionalRestJsonMember(KMSEncryptionContextMap),
      ),
      KmsKeyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
    }).annotate({ identifier: "MedicalScribeEncryptionSettings" }),
);

export type MedicalScribeEncryptionSettings =
  typeof MedicalScribeEncryptionSettings.Type;

export const MedicalScribeSessionControlEvent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: MedicalScribeSessionControlEventType,
    }).annotate({ identifier: "MedicalScribeSessionControlEvent" }),
  );

export type MedicalScribeSessionControlEvent =
  typeof MedicalScribeSessionControlEvent.Type;

export const CallAnalyticsItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BeginOffsetMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    EndOffsetMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ItemType)),
    Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    VocabularyFilterMatch: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Stable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CallAnalyticsItem" }),
);

export type CallAnalyticsItem = typeof CallAnalyticsItem.Type;

export const MedicalItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ItemType)),
    Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Speaker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MedicalItem" }),
);

export type MedicalItem = typeof MedicalItem.Type;

export const Item = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(ItemType)),
    Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    VocabularyFilterMatch: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Speaker: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Confidence: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Stable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Item" }),
);

export type Item = typeof Item.Type;

export const IssueDetected = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CharacterOffsets: Schema_optionalKey(
      optionalRestJsonMember(CharacterOffsets),
    ),
  }).annotate({ identifier: "IssueDetected" }),
);

export type IssueDetected = typeof IssueDetected.Type;

export const ClinicalNoteGenerationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      OutputBucketName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_9,
      ),
      NoteTemplate: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeNoteTemplate),
      ),
    }).annotate({ identifier: "ClinicalNoteGenerationSettings" }),
);

export type ClinicalNoteGenerationSettings =
  typeof ClinicalNoteGenerationSettings.Type;

export const ClinicalNoteGenerationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClinicalNoteOutputLocation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
      TranscriptOutputLocation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(ClinicalNoteGenerationStatus),
      ),
      FailureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ClinicalNoteGenerationResult" }),
);

export type ClinicalNoteGenerationResult =
  typeof ClinicalNoteGenerationResult.Type;

export const PostCallAnalyticsSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputLocation: Schema_String,
    DataAccessRoleArn: Schema_String,
    ContentRedactionOutput: Schema_optionalKey(
      optionalRestJsonMember(ContentRedactionOutput),
    ),
    OutputEncryptionKMSKeyId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "PostCallAnalyticsSettings" }),
);

export type PostCallAnalyticsSettings = typeof PostCallAnalyticsSettings.Type;

export const PointsOfInterest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimestampRanges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TimestampRange)),
    ),
  }).annotate({ identifier: "PointsOfInterest" }),
);

export type PointsOfInterest = typeof PointsOfInterest.Type;

export const MedicalScribeTranscriptItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BeginAudioTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      EndAudioTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      Type: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeTranscriptItemType),
      ),
      Confidence: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VocabularyFilterMatch: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "MedicalScribeTranscriptItem" }),
);

export type MedicalScribeTranscriptItem =
  typeof MedicalScribeTranscriptItem.Type;

export const MedicalScribePatientContext = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Pronouns: Schema_optionalKey(optionalRestJsonMember(Pronouns)),
    }).annotate({ identifier: "MedicalScribePatientContext" }),
);

export type MedicalScribePatientContext =
  typeof MedicalScribePatientContext.Type;

export const MedicalAlternative = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Transcript: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MedicalItem)),
    ),
    Entities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MedicalEntity)),
    ),
  }).annotate({ identifier: "MedicalAlternative" }),
);

export type MedicalAlternative = typeof MedicalAlternative.Type;

export const Alternative = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Transcript: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Items: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Item))),
    Entities: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Entity))),
  }).annotate({ identifier: "Alternative" }),
);

export type Alternative = typeof Alternative.Type;

export const UtteranceEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UtteranceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IsPartial: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ParticipantRole: Schema_optionalKey(
      optionalRestJsonMember(ParticipantRole),
    ),
    BeginOffsetMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    EndOffsetMillis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Transcript: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CallAnalyticsItem)),
    ),
    Entities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CallAnalyticsEntity)),
    ),
    Sentiment: Schema_optionalKey(optionalRestJsonMember(Sentiment)),
    IssuesDetected: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IssueDetected)),
    ),
    LanguageCode: Schema_optionalKey(
      optionalRestJsonMember(CallAnalyticsLanguageCode),
    ),
    LanguageIdentification: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CallAnalyticsLanguageWithScore)),
    ),
  }).annotate({ identifier: "UtteranceEvent" }),
);

export type UtteranceEvent = typeof UtteranceEvent.Type;

export const MedicalScribePostStreamAnalyticsSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClinicalNoteGenerationSettings: ClinicalNoteGenerationSettings,
    }).annotate({ identifier: "MedicalScribePostStreamAnalyticsSettings" }),
  );

export type MedicalScribePostStreamAnalyticsSettings =
  typeof MedicalScribePostStreamAnalyticsSettings.Type;

export const MedicalScribePostStreamAnalyticsResult =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClinicalNoteGenerationResult: Schema_optionalKey(
        optionalRestJsonMember(ClinicalNoteGenerationResult),
      ),
    }).annotate({ identifier: "MedicalScribePostStreamAnalyticsResult" }),
  );

export type MedicalScribePostStreamAnalyticsResult =
  typeof MedicalScribePostStreamAnalyticsResult.Type;

export const ConfigurationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelDefinitions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ChannelDefinition).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    PostCallAnalyticsSettings: Schema_optionalKey(
      optionalRestJsonMember(PostCallAnalyticsSettings),
    ),
  }).annotate({ identifier: "ConfigurationEvent" }),
);

export type ConfigurationEvent = typeof ConfigurationEvent.Type;

export const MatchedCategoryDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PointsOfInterest).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MatchedCategoryDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MatchedCategoryDetails = typeof MatchedCategoryDetails.Type;

export const MedicalScribeTranscriptSegment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SegmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      BeginAudioTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      EndAudioTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      Content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MedicalScribeTranscriptItem)),
      ),
      IsPartial: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      ChannelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MedicalScribeTranscriptSegment" }),
);

export type MedicalScribeTranscriptSegment =
  typeof MedicalScribeTranscriptSegment.Type;

export const MedicalScribeContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PatientContext: Schema_optionalKey(
      optionalRestJsonMember(MedicalScribePatientContext),
    ),
  }).annotate({ identifier: "MedicalScribeContext" }),
);

export type MedicalScribeContext = typeof MedicalScribeContext.Type;

export const MedicalResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    IsPartial: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Alternatives: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MedicalAlternative)),
    ),
    ChannelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MedicalResult" }),
);

export type MedicalResult = typeof MedicalResult.Type;

export const Result = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    IsPartial: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    Alternatives: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Alternative)),
    ),
    ChannelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
    LanguageIdentification: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LanguageWithScore)),
    ),
  }).annotate({ identifier: "Result" }),
);

export type Result = typeof Result.Type;

export const MedicalScribeStreamDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern,
        ),
      ),
    ),
    StreamCreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    StreamEndedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LanguageCode: Schema_optionalKey(
      optionalRestJsonMember(MedicalScribeLanguageCode),
    ),
    MediaSampleRateHertz: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(16000).annotate({
            expected: "a value greater than or equal to 16000",
          }),
          Schema_isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
    MediaEncoding: Schema_optionalKey(
      optionalRestJsonMember(MedicalScribeMediaEncoding),
    ),
    VocabularyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_2,
        ),
      ),
    ),
    VocabularyFilterName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_2,
        ),
      ),
    ),
    VocabularyFilterMethod: Schema_optionalKey(
      optionalRestJsonMember(MedicalScribeVocabularyFilterMethod),
    ),
    ResourceAccessRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
    ),
    ChannelDefinitions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MedicalScribeChannelDefinition).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    EncryptionSettings: Schema_optionalKey(
      optionalRestJsonMember(MedicalScribeEncryptionSettings),
    ),
    StreamStatus: Schema_optionalKey(
      optionalRestJsonMember(MedicalScribeStreamStatus),
    ),
    PostStreamAnalyticsSettings: Schema_optionalKey(
      optionalRestJsonMember(MedicalScribePostStreamAnalyticsSettings),
    ),
    PostStreamAnalyticsResult: Schema_optionalKey(
      optionalRestJsonMember(MedicalScribePostStreamAnalyticsResult),
    ),
    MedicalScribeContextProvided: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "MedicalScribeStreamDetails" }),
);

export type MedicalScribeStreamDetails = typeof MedicalScribeStreamDetails.Type;

export const AudioStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        AudioEvent: AudioEvent,
      }).annotate({ title: "AudioEvent" }),
      Schema_Struct({
        ConfigurationEvent: ConfigurationEvent,
      }).annotate({ title: "ConfigurationEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AudioStream" }),
);

export type AudioStream = typeof AudioStream.Type;

export const CategoryEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MatchedCategories: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    MatchedDetails: Schema_optionalKey(
      optionalRestJsonMember(MatchedCategoryDetails),
    ),
  }).annotate({ identifier: "CategoryEvent" }),
);

export type CategoryEvent = typeof CategoryEvent.Type;

export const MedicalScribeTranscriptEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TranscriptSegment: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeTranscriptSegment),
      ),
    }).annotate({ identifier: "MedicalScribeTranscriptEvent" }),
);

export type MedicalScribeTranscriptEvent =
  typeof MedicalScribeTranscriptEvent.Type;

export const MedicalScribeConfigurationEvent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      VocabularyFilterName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      VocabularyFilterMethod: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeVocabularyFilterMethod),
      ),
      ResourceAccessRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      ChannelDefinitions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MedicalScribeChannelDefinition).check(
            Schema_isMinLength(2),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      EncryptionSettings: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeEncryptionSettings),
      ),
      PostStreamAnalyticsSettings: MedicalScribePostStreamAnalyticsSettings,
      MedicalScribeContext: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeContext),
      ),
    }).annotate({ identifier: "MedicalScribeConfigurationEvent" }),
);

export type MedicalScribeConfigurationEvent =
  typeof MedicalScribeConfigurationEvent.Type;

export const MedicalTranscript = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Results: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MedicalResult)),
    ),
  }).annotate({ identifier: "MedicalTranscript" }),
);

export type MedicalTranscript = typeof MedicalTranscript.Type;

export const Transcript = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Results: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Result))),
  }).annotate({ identifier: "Transcript" }),
);

export type Transcript = typeof Transcript.Type;

export const GetMedicalScribeStreamResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MedicalScribeStreamDetails: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeStreamDetails),
      ),
    }),
  );

export type GetMedicalScribeStreamResponseContent =
  typeof GetMedicalScribeStreamResponseContent.Type;

export const StartCallAnalyticsStreamTranscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LanguageCode: Schema_optionalKey(
        optionalRestJsonMember(CallAnalyticsLanguageCode),
      ),
      MediaSampleRateHertz: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        Schema_isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
      MediaEncoding: MediaEncoding,
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      AudioStream: awsEventStreamInput(AudioStream),
      VocabularyFilterName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      VocabularyFilterMethod: Schema_optionalKey(
        optionalRestJsonMember(VocabularyFilterMethod),
      ),
      LanguageModelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      IdentifyLanguage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LanguageOptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_3,
          ),
        ),
      ),
      PreferredLanguage: Schema_optionalKey(
        optionalRestJsonMember(CallAnalyticsLanguageCode),
      ),
      VocabularyNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_4,
          ),
        ),
      ),
      VocabularyFilterNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_4,
          ),
        ),
      ),
      EnablePartialResultsStabilization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PartialResultsStability: Schema_optionalKey(
        optionalRestJsonMember(PartialResultsStability),
      ),
      ContentIdentificationType: Schema_optionalKey(
        optionalRestJsonMember(ContentIdentificationType),
      ),
      ContentRedactionType: Schema_optionalKey(
        optionalRestJsonMember(ContentRedactionType),
      ),
      PiiEntityTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type StartCallAnalyticsStreamTranscriptionRequest =
  typeof StartCallAnalyticsStreamTranscriptionRequest.Type;

export const StartMedicalStreamTranscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LanguageCode: LanguageCode,
      MediaSampleRateHertz: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        Schema_isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
      MediaEncoding: MediaEncoding,
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      Specialty: Specialty,
      Type: Type,
      ShowSpeakerLabel: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      AudioStream: awsEventStreamInput(AudioStream),
      EnableChannelIdentification: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      NumberOfChannels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
          ),
        ),
      ),
      ContentIdentificationType: Schema_optionalKey(
        optionalRestJsonMember(MedicalContentIdentificationType),
      ),
    }),
  );

export type StartMedicalStreamTranscriptionRequest =
  typeof StartMedicalStreamTranscriptionRequest.Type;

export const StartStreamTranscriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
      MediaSampleRateHertz: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(8000).annotate({
          expected: "a value greater than or equal to 8000",
        }),
        Schema_isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
      MediaEncoding: MediaEncoding,
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      AudioStream: awsEventStreamInput(AudioStream),
      VocabularyFilterName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      VocabularyFilterMethod: Schema_optionalKey(
        optionalRestJsonMember(VocabularyFilterMethod),
      ),
      ShowSpeakerLabel: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      EnableChannelIdentification: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      NumberOfChannels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
          ),
        ),
      ),
      EnablePartialResultsStabilization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PartialResultsStability: Schema_optionalKey(
        optionalRestJsonMember(PartialResultsStability),
      ),
      ContentIdentificationType: Schema_optionalKey(
        optionalRestJsonMember(ContentIdentificationType),
      ),
      ContentRedactionType: Schema_optionalKey(
        optionalRestJsonMember(ContentRedactionType),
      ),
      PiiEntityTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_5,
          ),
        ),
      ),
      LanguageModelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      IdentifyLanguage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LanguageOptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_3,
          ),
        ),
      ),
      PreferredLanguage: Schema_optionalKey(
        optionalRestJsonMember(LanguageCode),
      ),
      IdentifyMultipleLanguages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      VocabularyNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_4,
          ),
        ),
      ),
      VocabularyFilterNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_4,
          ),
        ),
      ),
      SessionResumeWindow: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      TranscriptFormat: Schema_optionalKey(
        optionalRestJsonMember(TranscriptFormat),
      ),
    }),
);

export type StartStreamTranscriptionRequest =
  typeof StartStreamTranscriptionRequest.Type;

export const CallAnalyticsTranscriptResultStream =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          UtteranceEvent: UtteranceEvent,
        }).annotate({ title: "UtteranceEvent" }),
        Schema_Struct({
          CategoryEvent: CategoryEvent,
        }).annotate({ title: "CategoryEvent" }),
        Schema_Struct({
          BadRequestException: BadRequestException,
        }).annotate({ title: "BadRequestException" }),
        Schema_Struct({
          LimitExceededException: LimitExceededException,
        }).annotate({ title: "LimitExceededException" }),
        Schema_Struct({
          InternalFailureException: InternalFailureException,
        }).annotate({ title: "InternalFailureException" }),
        Schema_Struct({
          ConflictException: ConflictException,
        }).annotate({ title: "ConflictException" }),
        Schema_Struct({
          ServiceUnavailableException: ServiceUnavailableException,
        }).annotate({ title: "ServiceUnavailableException" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CallAnalyticsTranscriptResultStream" }),
  );

export type CallAnalyticsTranscriptResultStream =
  typeof CallAnalyticsTranscriptResultStream.Type;

export const MedicalScribeResultStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        TranscriptEvent: MedicalScribeTranscriptEvent,
      }).annotate({ title: "TranscriptEvent" }),
      Schema_Struct({
        BadRequestException: BadRequestException,
      }).annotate({ title: "BadRequestException" }),
      Schema_Struct({
        LimitExceededException: LimitExceededException,
      }).annotate({ title: "LimitExceededException" }),
      Schema_Struct({
        InternalFailureException: InternalFailureException,
      }).annotate({ title: "InternalFailureException" }),
      Schema_Struct({
        ConflictException: ConflictException,
      }).annotate({ title: "ConflictException" }),
      Schema_Struct({
        ServiceUnavailableException: ServiceUnavailableException,
      }).annotate({ title: "ServiceUnavailableException" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MedicalScribeResultStream" }),
);

export type MedicalScribeResultStream = typeof MedicalScribeResultStream.Type;

export const MedicalScribeInputStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        AudioEvent: MedicalScribeAudioEvent,
      }).annotate({ title: "AudioEvent" }),
      Schema_Struct({
        SessionControlEvent: MedicalScribeSessionControlEvent,
      }).annotate({ title: "SessionControlEvent" }),
      Schema_Struct({
        ConfigurationEvent: MedicalScribeConfigurationEvent,
      }).annotate({ title: "ConfigurationEvent" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MedicalScribeInputStream" }),
);

export type MedicalScribeInputStream = typeof MedicalScribeInputStream.Type;

export const MedicalTranscriptEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Transcript: Schema_optionalKey(optionalRestJsonMember(MedicalTranscript)),
  }).annotate({ identifier: "MedicalTranscriptEvent" }),
);

export type MedicalTranscriptEvent = typeof MedicalTranscriptEvent.Type;

export const TranscriptEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Transcript: Schema_optionalKey(optionalRestJsonMember(Transcript)),
  }).annotate({ identifier: "TranscriptEvent" }),
);

export type TranscriptEvent = typeof TranscriptEvent.Type;

export const StartCallAnalyticsStreamTranscriptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LanguageCode: Schema_optionalKey(
        optionalRestJsonMember(CallAnalyticsLanguageCode),
      ),
      MediaSampleRateHertz: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(8000).annotate({
              expected: "a value greater than or equal to 8000",
            }),
            Schema_isLessThanOrEqualTo(48000).annotate({
              expected: "a value less than or equal to 48000",
            }),
          ),
        ),
      ),
      MediaEncoding: Schema_optionalKey(optionalRestJsonMember(MediaEncoding)),
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      CallAnalyticsTranscriptResultStream: Schema_optionalKey(
        optionalRestJsonMember(CallAnalyticsTranscriptResultStream),
      ),
      VocabularyFilterName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      VocabularyFilterMethod: Schema_optionalKey(
        optionalRestJsonMember(VocabularyFilterMethod),
      ),
      LanguageModelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      IdentifyLanguage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LanguageOptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_3,
          ),
        ),
      ),
      PreferredLanguage: Schema_optionalKey(
        optionalRestJsonMember(CallAnalyticsLanguageCode),
      ),
      VocabularyNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_4,
          ),
        ),
      ),
      VocabularyFilterNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_4,
          ),
        ),
      ),
      EnablePartialResultsStabilization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PartialResultsStability: Schema_optionalKey(
        optionalRestJsonMember(PartialResultsStability),
      ),
      ContentIdentificationType: Schema_optionalKey(
        optionalRestJsonMember(ContentIdentificationType),
      ),
      ContentRedactionType: Schema_optionalKey(
        optionalRestJsonMember(ContentRedactionType),
      ),
      PiiEntityTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type StartCallAnalyticsStreamTranscriptionResponse =
  typeof StartCallAnalyticsStreamTranscriptionResponse.Type;

export const StartMedicalScribeStreamResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LanguageCode: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeLanguageCode),
      ),
      MediaSampleRateHertz: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(16000).annotate({
              expected: "a value greater than or equal to 16000",
            }),
            Schema_isLessThanOrEqualTo(48000).annotate({
              expected: "a value less than or equal to 48000",
            }),
          ),
        ),
      ),
      MediaEncoding: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeMediaEncoding),
      ),
      ResultStream: Schema_optionalKey(
        optionalRestJsonMember(MedicalScribeResultStream),
      ),
    }),
  );

export type StartMedicalScribeStreamResponse =
  typeof StartMedicalScribeStreamResponse.Type;

export const StartMedicalScribeStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      LanguageCode: MedicalScribeLanguageCode,
      MediaSampleRateHertz: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(16000).annotate({
          expected: "a value greater than or equal to 16000",
        }),
        Schema_isLessThanOrEqualTo(48000).annotate({
          expected: "a value less than or equal to 48000",
        }),
      ),
      MediaEncoding: MedicalScribeMediaEncoding,
      InputStream: awsEventStreamInput(MedicalScribeInputStream),
    }),
);

export type StartMedicalScribeStreamRequest =
  typeof StartMedicalScribeStreamRequest.Type;

export const MedicalTranscriptResultStream = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          TranscriptEvent: MedicalTranscriptEvent,
        }).annotate({ title: "TranscriptEvent" }),
        Schema_Struct({
          BadRequestException: BadRequestException,
        }).annotate({ title: "BadRequestException" }),
        Schema_Struct({
          LimitExceededException: LimitExceededException,
        }).annotate({ title: "LimitExceededException" }),
        Schema_Struct({
          InternalFailureException: InternalFailureException,
        }).annotate({ title: "InternalFailureException" }),
        Schema_Struct({
          ConflictException: ConflictException,
        }).annotate({ title: "ConflictException" }),
        Schema_Struct({
          ServiceUnavailableException: ServiceUnavailableException,
        }).annotate({ title: "ServiceUnavailableException" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MedicalTranscriptResultStream" }),
);

export type MedicalTranscriptResultStream =
  typeof MedicalTranscriptResultStream.Type;

export const TranscriptResultStream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        TranscriptEvent: TranscriptEvent,
      }).annotate({ title: "TranscriptEvent" }),
      Schema_Struct({
        BadRequestException: BadRequestException,
      }).annotate({ title: "BadRequestException" }),
      Schema_Struct({
        LimitExceededException: LimitExceededException,
      }).annotate({ title: "LimitExceededException" }),
      Schema_Struct({
        InternalFailureException: InternalFailureException,
      }).annotate({ title: "InternalFailureException" }),
      Schema_Struct({
        ConflictException: ConflictException,
      }).annotate({ title: "ConflictException" }),
      Schema_Struct({
        ServiceUnavailableException: ServiceUnavailableException,
      }).annotate({ title: "ServiceUnavailableException" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TranscriptResultStream" }),
);

export type TranscriptResultStream = typeof TranscriptResultStream.Type;

export const StartMedicalStreamTranscriptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
      MediaSampleRateHertz: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(8000).annotate({
              expected: "a value greater than or equal to 8000",
            }),
            Schema_isLessThanOrEqualTo(48000).annotate({
              expected: "a value less than or equal to 48000",
            }),
          ),
        ),
      ),
      MediaEncoding: Schema_optionalKey(optionalRestJsonMember(MediaEncoding)),
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      Specialty: Schema_optionalKey(optionalRestJsonMember(Specialty)),
      Type: Schema_optionalKey(optionalRestJsonMember(Type)),
      ShowSpeakerLabel: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      TranscriptResultStream: Schema_optionalKey(
        optionalRestJsonMember(MedicalTranscriptResultStream),
      ),
      EnableChannelIdentification: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      NumberOfChannels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
          ),
        ),
      ),
      ContentIdentificationType: Schema_optionalKey(
        optionalRestJsonMember(MedicalContentIdentificationType),
      ),
    }),
  );

export type StartMedicalStreamTranscriptionResponse =
  typeof StartMedicalStreamTranscriptionResponse.Type;

export const StartStreamTranscriptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
      MediaSampleRateHertz: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(8000).annotate({
              expected: "a value greater than or equal to 8000",
            }),
            Schema_isLessThanOrEqualTo(48000).annotate({
              expected: "a value less than or equal to 48000",
            }),
          ),
        ),
      ),
      MediaEncoding: Schema_optionalKey(optionalRestJsonMember(MediaEncoding)),
      VocabularyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      SessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern,
          ),
        ),
      ),
      TranscriptResultStream: Schema_optionalKey(
        optionalRestJsonMember(TranscriptResultStream),
      ),
      VocabularyFilterName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      VocabularyFilterMethod: Schema_optionalKey(
        optionalRestJsonMember(VocabularyFilterMethod),
      ),
      ShowSpeakerLabel: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      EnableChannelIdentification: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      NumberOfChannels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
          ),
        ),
      ),
      EnablePartialResultsStabilization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PartialResultsStability: Schema_optionalKey(
        optionalRestJsonMember(PartialResultsStability),
      ),
      ContentIdentificationType: Schema_optionalKey(
        optionalRestJsonMember(ContentIdentificationType),
      ),
      ContentRedactionType: Schema_optionalKey(
        optionalRestJsonMember(ContentRedactionType),
      ),
      PiiEntityTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(300),
            schemaPattern_5,
          ),
        ),
      ),
      LanguageModelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_2,
          ),
        ),
      ),
      IdentifyLanguage: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      LanguageOptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_3,
          ),
        ),
      ),
      PreferredLanguage: Schema_optionalKey(
        optionalRestJsonMember(LanguageCode),
      ),
      IdentifyMultipleLanguages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      VocabularyNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_4,
          ),
        ),
      ),
      VocabularyFilterNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(3000),
            schemaPattern_4,
          ),
        ),
      ),
      SessionResumeWindow: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      TranscriptFormat: Schema_optionalKey(
        optionalRestJsonMember(TranscriptFormat),
      ),
    }),
  );

export type StartStreamTranscriptionResponse =
  typeof StartStreamTranscriptionResponse.Type;
