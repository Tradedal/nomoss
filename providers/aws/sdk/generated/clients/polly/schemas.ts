// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsEventStreamInput } from "@nomoss/aws-sdk-core/event-stream";

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z]{1,20}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vc-[0-9a-f]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,100}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-zA-Z\\/!\\-_\\.\\*'\\(\\):;\\$@=+,\\?&]{0,800}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-(cn|iso(-b)?|us-gov|eusc))?:sns:[a-z0-9_-]{1,50}:\\d{12}:[a-zA-Z0-9_-]{1,251}([a-zA-Z0-9_-]{0,5}|\\.fifo)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-(cn|iso(-b)?|us-gov|eusc))?:kms:[a-z0-9_-]{1,50}:\\d{12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-(cn|iso(-b)?|us-gov|eusc))?:polly:[a-z0-9_-]{1,50}:\\d{12}:voice\\/[a-zA-Z0-9_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]\\/.+$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InvalidTagParameterException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type InvalidTagParameterException =
  typeof InvalidTagParameterException.Type;

export const TooManyTagsException = InvalidTagParameterException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const DeleteLexiconInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern_3),
  }),
);

export type DeleteLexiconInput = typeof DeleteLexiconInput.Type;

export const LexiconNotFoundException = InvalidTagParameterException;

export type LexiconNotFoundException = typeof LexiconNotFoundException.Type;

export const DeleteVoiceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VoiceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(32),
      schemaPattern_4,
    ),
  }),
);

export type DeleteVoiceInput = typeof DeleteVoiceInput.Type;

export const InvalidNextTokenException = InvalidTagParameterException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const GetLexiconInput = DeleteLexiconInput;

export type GetLexiconInput = typeof GetLexiconInput.Type;

export const GetSpeechSynthesisTaskInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TaskId: Schema_String.check(schemaPattern_5),
    }),
);

export type GetSpeechSynthesisTaskInput =
  typeof GetSpeechSynthesisTaskInput.Type;

export const InvalidTaskIdException = InvalidTagParameterException;

export type InvalidTaskIdException = typeof InvalidTaskIdException.Type;

export const SynthesisTaskNotFoundException = InvalidTagParameterException;

export type SynthesisTaskNotFoundException =
  typeof SynthesisTaskNotFoundException.Type;

export const GetVoiceInput = DeleteVoiceInput;

export type GetVoiceInput = typeof GetVoiceInput.Type;

export const ListLexiconsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }),
);

export type ListLexiconsInput = typeof ListLexiconsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const InvalidLexiconException = InvalidTagParameterException;

export type InvalidLexiconException = typeof InvalidLexiconException.Type;

export const LexiconSizeExceededException = InvalidTagParameterException;

export type LexiconSizeExceededException =
  typeof LexiconSizeExceededException.Type;

export const MaxLexemeLengthExceededException = InvalidTagParameterException;

export type MaxLexemeLengthExceededException =
  typeof MaxLexemeLengthExceededException.Type;

export const MaxLexiconsNumberExceededException = InvalidTagParameterException;

export type MaxLexiconsNumberExceededException =
  typeof MaxLexiconsNumberExceededException.Type;

export const UnsupportedPlsAlphabetException = InvalidTagParameterException;

export type UnsupportedPlsAlphabetException =
  typeof UnsupportedPlsAlphabetException.Type;

export const UnsupportedPlsLanguageException = InvalidTagParameterException;

export type UnsupportedPlsLanguageException =
  typeof UnsupportedPlsLanguageException.Type;

export const EngineNotSupportedException = InvalidTagParameterException;

export type EngineNotSupportedException =
  typeof EngineNotSupportedException.Type;

export const InvalidS3BucketException = InvalidTagParameterException;

export type InvalidS3BucketException = typeof InvalidS3BucketException.Type;

export const InvalidS3KeyException = InvalidTagParameterException;

export type InvalidS3KeyException = typeof InvalidS3KeyException.Type;

export const InvalidSampleRateException = InvalidTagParameterException;

export type InvalidSampleRateException = typeof InvalidSampleRateException.Type;

export const InvalidSnsTopicArnException = InvalidTagParameterException;

export type InvalidSnsTopicArnException =
  typeof InvalidSnsTopicArnException.Type;

export const InvalidSsmlException = InvalidTagParameterException;

export type InvalidSsmlException = typeof InvalidSsmlException.Type;

export const LanguageNotSupportedException = InvalidTagParameterException;

export type LanguageNotSupportedException =
  typeof LanguageNotSupportedException.Type;

export const MarksNotSupportedForFormatException = InvalidTagParameterException;

export type MarksNotSupportedForFormatException =
  typeof MarksNotSupportedForFormatException.Type;

export const SsmlMarksNotSupportedForTextTypeException =
  InvalidTagParameterException;

export type SsmlMarksNotSupportedForTextTypeException =
  typeof SsmlMarksNotSupportedForTextTypeException.Type;

export const TextLengthExceededException = InvalidTagParameterException;

export type TextLengthExceededException =
  typeof TextLengthExceededException.Type;

export const SynthesizeSpeechOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AudioStream: optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ContentType: optionalKey(optionalRestJsonMember(Schema_String)),
    RequestCharacters: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type SynthesizeSpeechOutput = typeof SynthesizeSpeechOutput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    TagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const CustomVoiceLanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomVoiceLanguageCode" }),
);

export type CustomVoiceLanguageCode = typeof CustomVoiceLanguageCode.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ServiceFailureException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceFailureException" }),
);

export type ServiceFailureException = typeof ServiceFailureException.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const Engine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Engine" }),
);

export type Engine = typeof Engine.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const Lexicon = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Content: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "Lexicon" }),
);

export type Lexicon = typeof Lexicon.Type;

export const TaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskStatus" }),
);

export type TaskStatus = typeof TaskStatus.Type;

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = typeof OutputFormat.Type;

export const VoiceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoiceId" }),
);

export type VoiceId = typeof VoiceId.Type;

export const SpeechMarkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpeechMarkType" }),
);

export type SpeechMarkType = typeof SpeechMarkType.Type;

export const TextType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TextType" }),
);

export type TextType = typeof TextType.Type;

export const AudioEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AudioChunk: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AudioEvent" }),
);

export type AudioEvent = typeof AudioEvent.Type;

export const StreamClosedEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequestCharacters: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "StreamClosedEvent" }),
);

export type StreamClosedEvent = typeof StreamClosedEvent.Type;

export const EncryptionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "EncryptionContext",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContext = typeof EncryptionContext.Type;

export const Gender = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Gender" }),
);

export type Gender = typeof Gender.Type;

export const VoiceOrigin = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoiceOrigin" }),
);

export type VoiceOrigin = typeof VoiceOrigin.Type;

export const VoiceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoiceStatus" }),
);

export type VoiceStatus = typeof VoiceStatus.Type;

export const QuotaCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuotaCode" }),
);

export type QuotaCode = typeof QuotaCode.Type;

export const ServiceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceCode" }),
);

export type ServiceCode = typeof ServiceCode.Type;

export const ThrottlingReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: optionalKey(optionalRestJsonMember(Schema_String)),
    resource: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ThrottlingReason" }),
);

export type ThrottlingReason = typeof ThrottlingReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const CloseStreamEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "CloseStreamEvent" }),
);

export type CloseStreamEvent = typeof CloseStreamEvent.Type;

export const AudioFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioFormat" }),
);

export type AudioFormat = typeof AudioFormat.Type;

export const RecordingData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_11,
        ),
      ),
    ),
    Bytes: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(5242880)),
      ),
    ),
  }).annotate({ identifier: "RecordingData" }),
);

export type RecordingData = typeof RecordingData.Type;

export const FlushStreamConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Force: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "FlushStreamConfiguration" }),
);

export type FlushStreamConfiguration = typeof FlushStreamConfiguration.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const PutLexiconInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(schemaPattern_3),
    Content: Schema_String.annotate({ format: "password" }),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type PutLexiconInput = typeof PutLexiconInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    Tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: ResourceType,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DescribeVoicesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Engine: optionalKey(optionalRestJsonMember(Engine)),
    LanguageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    IncludeAdditionalLanguageCodes: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
      ),
    ),
  }),
);

export type DescribeVoicesInput = typeof DescribeVoicesInput.Type;

export const LexiconAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Alphabet: optionalKey(optionalRestJsonMember(Schema_String)),
    LanguageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LexiconArn: optionalKey(optionalRestJsonMember(Schema_String)),
    LexemesCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Size: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LexiconAttributes" }),
);

export type LexiconAttributes = typeof LexiconAttributes.Type;

export const ListSpeechSynthesisTasksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(TaskStatus)),
    }),
);

export type ListSpeechSynthesisTasksInput =
  typeof ListSpeechSynthesisTasksInput.Type;

export const StartSpeechSynthesisTaskInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Engine: optionalKey(optionalRestJsonMember(Engine)),
      LanguageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
      LexiconNames: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)).check(
            isMinLength(0),
            isMaxLength(5),
          ),
        ),
      ),
      OutputFormat: OutputFormat,
      OutputS3BucketName: Schema_String.check(schemaPattern_6),
      OutputS3KeyPrefix: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      SampleRate: optionalKey(optionalRestJsonMember(Schema_String)),
      SnsTopicArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      SpeechMarkTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SpeechMarkType).check(isMinLength(0), isMaxLength(4)),
        ),
      ),
      Text: Schema_String,
      TextType: optionalKey(optionalRestJsonMember(TextType)),
      VoiceId: VoiceId,
    }),
);

export type StartSpeechSynthesisTaskInput =
  typeof StartSpeechSynthesisTaskInput.Type;

export const SynthesizeSpeechInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Engine: optionalKey(optionalRestJsonMember(Engine)),
    LanguageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    LexiconNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
    ),
    OutputFormat: OutputFormat,
    SampleRate: optionalKey(optionalRestJsonMember(Schema_String)),
    SpeechMarkTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SpeechMarkType).check(isMinLength(0), isMaxLength(4)),
      ),
    ),
    Text: Schema_String,
    TextType: optionalKey(optionalRestJsonMember(TextType)),
    VoiceId: VoiceId,
  }),
);

export type SynthesizeSpeechInput = typeof SynthesizeSpeechInput.Type;

export const SynthesisTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Engine: optionalKey(optionalRestJsonMember(Engine)),
    TaskId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    TaskStatus: optionalKey(optionalRestJsonMember(TaskStatus)),
    TaskStatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    OutputUri: optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RequestCharacters: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    SnsTopicArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    LexiconNames: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_3)).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
    ),
    OutputFormat: optionalKey(optionalRestJsonMember(OutputFormat)),
    SampleRate: optionalKey(optionalRestJsonMember(Schema_String)),
    SpeechMarkTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SpeechMarkType).check(isMinLength(0), isMaxLength(4)),
      ),
    ),
    TextType: optionalKey(optionalRestJsonMember(TextType)),
    VoiceId: optionalKey(optionalRestJsonMember(VoiceId)),
    LanguageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
  }).annotate({ identifier: "SynthesisTask" }),
);

export type SynthesisTask = typeof SynthesisTask.Type;

export const CustomerManagedEncryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KmsKeyArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_9,
    ),
    EncryptionContext: optionalKey(optionalRestJsonMember(EncryptionContext)),
  }).annotate({ identifier: "CustomerManagedEncryption" }),
);

export type CustomerManagedEncryption = typeof CustomerManagedEncryption.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      quotaCode: QuotaCode,
      serviceCode: ServiceCode,
    }).annotate({ identifier: "ServiceQuotaExceededException" }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    throttlingReasons: optionalKey(
      optionalRestJsonMember(Schema_Array(ThrottlingReason)),
    ),
  }).annotate({ identifier: "ThrottlingException" }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fields: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }).annotate({ identifier: "ValidationException" }),
);

export type ValidationException = typeof ValidationException.Type;

export const Recording = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Format: AudioFormat,
    Data: RecordingData,
  }).annotate({ identifier: "Recording" }),
);

export type Recording = typeof Recording.Type;

export const TextEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Text: Schema_String,
    TextType: optionalKey(optionalRestJsonMember(TextType)),
    FlushStreamConfiguration: optionalKey(
      optionalRestJsonMember(FlushStreamConfiguration),
    ),
  }).annotate({ identifier: "TextEvent" }),
);

export type TextEvent = typeof TextEvent.Type;

export const GetLexiconResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Lexicon: optionalKey(optionalRestJsonMember(Lexicon)),
    LexiconAttributes: optionalKey(optionalRestJsonMember(LexiconAttributes)),
  }),
);

export type GetLexiconResponseContent = typeof GetLexiconResponseContent.Type;

export const LexiconDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Attributes: optionalKey(optionalRestJsonMember(LexiconAttributes)),
  }).annotate({ identifier: "LexiconDescription" }),
);

export type LexiconDescription = typeof LexiconDescription.Type;

export const GetSpeechSynthesisTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SynthesisTask: optionalKey(optionalRestJsonMember(SynthesisTask)),
    }),
  );

export type GetSpeechSynthesisTaskResponseContent =
  typeof GetSpeechSynthesisTaskResponseContent.Type;

export const ListSpeechSynthesisTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
      SynthesisTasks: optionalKey(
        optionalRestJsonMember(Schema_Array(SynthesisTask)),
      ),
    }),
  );

export type ListSpeechSynthesisTasksResponseContent =
  typeof ListSpeechSynthesisTasksResponseContent.Type;

export const StartSpeechSynthesisTaskResponseContent =
  GetSpeechSynthesisTaskResponseContent;

export type StartSpeechSynthesisTaskResponseContent =
  typeof StartSpeechSynthesisTaskResponseContent.Type;

export const StartSpeechSynthesisStreamEventStream =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          AudioEvent: AudioEvent,
        }).annotate({ title: "AudioEvent" }),
        Struct({
          StreamClosedEvent: StreamClosedEvent,
        }).annotate({ title: "StreamClosedEvent" }),
        Struct({
          ValidationException: ValidationException,
        }).annotate({ title: "ValidationException" }),
        Struct({
          ServiceQuotaExceededException: ServiceQuotaExceededException,
        }).annotate({ title: "ServiceQuotaExceededException" }),
        Struct({
          ServiceFailureException: ServiceFailureException,
        }).annotate({ title: "ServiceFailureException" }),
        Struct({
          ThrottlingException: ThrottlingException,
        }).annotate({ title: "ThrottlingException" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "StartSpeechSynthesisStreamEventStream" }),
  );

export type StartSpeechSynthesisStreamEventStream =
  typeof StartSpeechSynthesisStreamEventStream.Type;

export const VoiceCreationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Recordings: Schema_Array(Recording).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "VoiceCreationData" }),
);

export type VoiceCreationData = typeof VoiceCreationData.Type;

export const StartSpeechSynthesisStreamActionStream =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          TextEvent: TextEvent,
        }).annotate({ title: "TextEvent" }),
        Struct({
          CloseStreamEvent: CloseStreamEvent,
        }).annotate({ title: "CloseStreamEvent" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "StartSpeechSynthesisStreamActionStream" }),
  );

export type StartSpeechSynthesisStreamActionStream =
  typeof StartSpeechSynthesisStreamActionStream.Type;

export const ListLexiconsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Lexicons: optionalKey(
        optionalRestJsonMember(Schema_Array(LexiconDescription)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type ListLexiconsResponseContent =
  typeof ListLexiconsResponseContent.Type;

export const StartSpeechSynthesisStreamOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EventStream: optionalKey(
        optionalRestJsonMember(StartSpeechSynthesisStreamEventStream),
      ),
    }),
  );

export type StartSpeechSynthesisStreamOutput =
  typeof StartSpeechSynthesisStreamOutput.Type;

export const CreateVoiceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    LanguageCode: CustomVoiceLanguageCode,
    TermsAccepted: Schema_Boolean.annotate({ default: false }),
    VoiceCreationData: VoiceCreationData,
    CustomerManagedEncryption: optionalKey(
      optionalRestJsonMember(CustomerManagedEncryption),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateVoiceInput = typeof CreateVoiceInput.Type;

export const Voice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    Gender: optionalKey(optionalRestJsonMember(Gender)),
    Id: optionalKey(optionalRestJsonMember(VoiceId)),
    LanguageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    LanguageName: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    Origin: optionalKey(optionalRestJsonMember(VoiceOrigin)),
    Status: optionalKey(optionalRestJsonMember(VoiceStatus)),
    StatusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    AdditionalLanguageCodes: optionalKey(
      optionalRestJsonMember(Schema_Array(LanguageCode)),
    ),
    SupportedEngines: optionalKey(optionalRestJsonMember(Schema_Array(Engine))),
    VoiceCreationData: optionalKey(optionalRestJsonMember(VoiceCreationData)),
    CustomerManagedEncryption: optionalKey(
      optionalRestJsonMember(CustomerManagedEncryption),
    ),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Voice" }),
);

export type Voice = typeof Voice.Type;

export const StartSpeechSynthesisStreamInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Engine: Engine,
      LanguageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
      LexiconNames: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)).check(
            isMinLength(0),
            isMaxLength(5),
          ),
        ),
      ),
      OutputFormat: OutputFormat,
      SampleRate: optionalKey(optionalRestJsonMember(Schema_String)),
      VoiceId: VoiceId,
      ActionStream: optionalKey(
        awsEventStreamInput(StartSpeechSynthesisStreamActionStream),
      ),
    }),
);

export type StartSpeechSynthesisStreamInput =
  typeof StartSpeechSynthesisStreamInput.Type;

export const CreateVoiceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Voice: optionalKey(optionalRestJsonMember(Voice)),
  }),
);

export type CreateVoiceResponseContent = typeof CreateVoiceResponseContent.Type;

export const DescribeVoicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Voices: optionalKey(optionalRestJsonMember(Schema_Array(Voice))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4096)),
        ),
      ),
    }),
);

export type DescribeVoicesResponseContent =
  typeof DescribeVoicesResponseContent.Type;

export const GetVoiceResponseContent = CreateVoiceResponseContent;

export type GetVoiceResponseContent = typeof GetVoiceResponseContent.Type;
