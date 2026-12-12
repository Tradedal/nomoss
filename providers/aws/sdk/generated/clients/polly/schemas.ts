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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z]{1,20}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,100}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-zA-Z\\/!\\-_\\.\\*'\\(\\):;\\$@=+,\\?&]{0,800}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-(cn|iso(-b)?|us-gov|eusc))?:sns:[a-z0-9_-]{1,50}:\\d{12}:[a-zA-Z0-9_-]{1,251}([a-zA-Z0-9_-]{0,5}|\\.fifo)$",
      "u",
    ),
  ),
);

export const DeleteLexiconInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern),
  }),
);

export type DeleteLexiconInput = typeof DeleteLexiconInput.Type;

export const LexiconNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type LexiconNotFoundException = typeof LexiconNotFoundException.Type;

export const InvalidNextTokenException = LexiconNotFoundException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const GetLexiconInput = DeleteLexiconInput;

export type GetLexiconInput = typeof GetLexiconInput.Type;

export const GetSpeechSynthesisTaskInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TaskId: Schema_String.check(schemaPattern_2),
    }),
);

export type GetSpeechSynthesisTaskInput =
  typeof GetSpeechSynthesisTaskInput.Type;

export const InvalidTaskIdException = LexiconNotFoundException;

export type InvalidTaskIdException = typeof InvalidTaskIdException.Type;

export const SynthesisTaskNotFoundException = LexiconNotFoundException;

export type SynthesisTaskNotFoundException =
  typeof SynthesisTaskNotFoundException.Type;

export const ListLexiconsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type ListLexiconsInput = typeof ListLexiconsInput.Type;

export const PutLexiconInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(schemaPattern),
    Content: Schema_String.annotate({ format: "password" }),
  }),
);

export type PutLexiconInput = typeof PutLexiconInput.Type;

export const InvalidLexiconException = LexiconNotFoundException;

export type InvalidLexiconException = typeof InvalidLexiconException.Type;

export const LexiconSizeExceededException = LexiconNotFoundException;

export type LexiconSizeExceededException =
  typeof LexiconSizeExceededException.Type;

export const MaxLexemeLengthExceededException = LexiconNotFoundException;

export type MaxLexemeLengthExceededException =
  typeof MaxLexemeLengthExceededException.Type;

export const MaxLexiconsNumberExceededException = LexiconNotFoundException;

export type MaxLexiconsNumberExceededException =
  typeof MaxLexiconsNumberExceededException.Type;

export const UnsupportedPlsAlphabetException = LexiconNotFoundException;

export type UnsupportedPlsAlphabetException =
  typeof UnsupportedPlsAlphabetException.Type;

export const UnsupportedPlsLanguageException = LexiconNotFoundException;

export type UnsupportedPlsLanguageException =
  typeof UnsupportedPlsLanguageException.Type;

export const EngineNotSupportedException = LexiconNotFoundException;

export type EngineNotSupportedException =
  typeof EngineNotSupportedException.Type;

export const InvalidS3BucketException = LexiconNotFoundException;

export type InvalidS3BucketException = typeof InvalidS3BucketException.Type;

export const InvalidS3KeyException = LexiconNotFoundException;

export type InvalidS3KeyException = typeof InvalidS3KeyException.Type;

export const InvalidSampleRateException = LexiconNotFoundException;

export type InvalidSampleRateException = typeof InvalidSampleRateException.Type;

export const InvalidSnsTopicArnException = LexiconNotFoundException;

export type InvalidSnsTopicArnException =
  typeof InvalidSnsTopicArnException.Type;

export const InvalidSsmlException = LexiconNotFoundException;

export type InvalidSsmlException = typeof InvalidSsmlException.Type;

export const LanguageNotSupportedException = LexiconNotFoundException;

export type LanguageNotSupportedException =
  typeof LanguageNotSupportedException.Type;

export const MarksNotSupportedForFormatException = LexiconNotFoundException;

export type MarksNotSupportedForFormatException =
  typeof MarksNotSupportedForFormatException.Type;

export const SsmlMarksNotSupportedForTextTypeException =
  LexiconNotFoundException;

export type SsmlMarksNotSupportedForTextTypeException =
  typeof SsmlMarksNotSupportedForTextTypeException.Type;

export const TextLengthExceededException = LexiconNotFoundException;

export type TextLengthExceededException =
  typeof TextLengthExceededException.Type;

export const SynthesizeSpeechOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AudioStream: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ContentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequestCharacters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type SynthesizeSpeechOutput = typeof SynthesizeSpeechOutput.Type;

export const ServiceFailureException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceFailureException" }),
);

export type ServiceFailureException = typeof ServiceFailureException.Type;

export const Engine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Engine" }),
);

export type Engine = typeof Engine.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const Lexicon = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Content: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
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
  Schema_Struct({
    AudioChunk: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AudioEvent" }),
);

export type AudioEvent = typeof AudioEvent.Type;

export const StreamClosedEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RequestCharacters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "StreamClosedEvent" }),
);

export type StreamClosedEvent = typeof StreamClosedEvent.Type;

export const Gender = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Gender" }),
);

export type Gender = typeof Gender.Type;

export const CloseStreamEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "CloseStreamEvent" }),
);

export type CloseStreamEvent = typeof CloseStreamEvent.Type;

export const QuotaCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuotaCode" }),
);

export type QuotaCode = typeof QuotaCode.Type;

export const ServiceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceCode" }),
);

export type ServiceCode = typeof ServiceCode.Type;

export const ThrottlingReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resource: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ThrottlingReason" }),
);

export type ThrottlingReason = typeof ThrottlingReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const FlushStreamConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Force: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "FlushStreamConfiguration" }),
);

export type FlushStreamConfiguration = typeof FlushStreamConfiguration.Type;

export const DescribeVoicesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Engine: Schema_optionalKey(optionalRestJsonMember(Engine)),
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
    IncludeAdditionalLanguageCodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
  }),
);

export type DescribeVoicesInput = typeof DescribeVoicesInput.Type;

export const LexiconAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Alphabet: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
    LastModified: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LexiconArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LexemesCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    Size: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LexiconAttributes" }),
);

export type LexiconAttributes = typeof LexiconAttributes.Type;

export const ListSpeechSynthesisTasksInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(TaskStatus)),
    }),
);

export type ListSpeechSynthesisTasksInput =
  typeof ListSpeechSynthesisTasksInput.Type;

export const StartSpeechSynthesisTaskInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Engine: Schema_optionalKey(optionalRestJsonMember(Engine)),
      LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
      LexiconNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      OutputFormat: OutputFormat,
      OutputS3BucketName: Schema_String.check(schemaPattern_3),
      OutputS3KeyPrefix: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      SampleRate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SnsTopicArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      SpeechMarkTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SpeechMarkType).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(4),
          ),
        ),
      ),
      Text: Schema_String,
      TextType: Schema_optionalKey(optionalRestJsonMember(TextType)),
      VoiceId: VoiceId,
    }),
);

export type StartSpeechSynthesisTaskInput =
  typeof StartSpeechSynthesisTaskInput.Type;

export const SynthesizeSpeechInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Engine: Schema_optionalKey(optionalRestJsonMember(Engine)),
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
    LexiconNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    OutputFormat: OutputFormat,
    SampleRate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SpeechMarkTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SpeechMarkType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
      ),
    ),
    Text: Schema_String,
    TextType: Schema_optionalKey(optionalRestJsonMember(TextType)),
    VoiceId: VoiceId,
  }),
);

export type SynthesizeSpeechInput = typeof SynthesizeSpeechInput.Type;

export const SynthesisTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Engine: Schema_optionalKey(optionalRestJsonMember(Engine)),
    TaskId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    TaskStatus: Schema_optionalKey(optionalRestJsonMember(TaskStatus)),
    TaskStatusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OutputUri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RequestCharacters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    SnsTopicArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    LexiconNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    OutputFormat: Schema_optionalKey(optionalRestJsonMember(OutputFormat)),
    SampleRate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SpeechMarkTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SpeechMarkType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
      ),
    ),
    TextType: Schema_optionalKey(optionalRestJsonMember(TextType)),
    VoiceId: Schema_optionalKey(optionalRestJsonMember(VoiceId)),
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
  }).annotate({ identifier: "SynthesisTask" }),
);

export type SynthesisTask = typeof SynthesisTask.Type;

export const Voice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Gender: Schema_optionalKey(optionalRestJsonMember(Gender)),
    Id: Schema_optionalKey(optionalRestJsonMember(VoiceId)),
    LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
    LanguageName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AdditionalLanguageCodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LanguageCode)),
    ),
    SupportedEngines: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Engine)),
    ),
  }).annotate({ identifier: "Voice" }),
);

export type Voice = typeof Voice.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      quotaCode: QuotaCode,
      serviceCode: ServiceCode,
    }).annotate({ identifier: "ServiceQuotaExceededException" }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    throttlingReasons: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThrottlingReason)),
    ),
  }).annotate({ identifier: "ThrottlingException" }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }).annotate({ identifier: "ValidationException" }),
);

export type ValidationException = typeof ValidationException.Type;

export const TextEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: Schema_String,
    TextType: Schema_optionalKey(optionalRestJsonMember(TextType)),
    FlushStreamConfiguration: Schema_optionalKey(
      optionalRestJsonMember(FlushStreamConfiguration),
    ),
  }).annotate({ identifier: "TextEvent" }),
);

export type TextEvent = typeof TextEvent.Type;

export const GetLexiconResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Lexicon: Schema_optionalKey(optionalRestJsonMember(Lexicon)),
    LexiconAttributes: Schema_optionalKey(
      optionalRestJsonMember(LexiconAttributes),
    ),
  }),
);

export type GetLexiconResponseContent = typeof GetLexiconResponseContent.Type;

export const LexiconDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Attributes: Schema_optionalKey(optionalRestJsonMember(LexiconAttributes)),
  }).annotate({ identifier: "LexiconDescription" }),
);

export type LexiconDescription = typeof LexiconDescription.Type;

export const GetSpeechSynthesisTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SynthesisTask: Schema_optionalKey(optionalRestJsonMember(SynthesisTask)),
    }),
  );

export type GetSpeechSynthesisTaskResponseContent =
  typeof GetSpeechSynthesisTaskResponseContent.Type;

export const ListSpeechSynthesisTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
      SynthesisTasks: Schema_optionalKey(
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

export const DescribeVoicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Voices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Voice))),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type DescribeVoicesResponseContent =
  typeof DescribeVoicesResponseContent.Type;

export const StartSpeechSynthesisStreamEventStream =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          AudioEvent: AudioEvent,
        }).annotate({ title: "AudioEvent" }),
        Schema_Struct({
          StreamClosedEvent: StreamClosedEvent,
        }).annotate({ title: "StreamClosedEvent" }),
        Schema_Struct({
          ValidationException: ValidationException,
        }).annotate({ title: "ValidationException" }),
        Schema_Struct({
          ServiceQuotaExceededException: ServiceQuotaExceededException,
        }).annotate({ title: "ServiceQuotaExceededException" }),
        Schema_Struct({
          ServiceFailureException: ServiceFailureException,
        }).annotate({ title: "ServiceFailureException" }),
        Schema_Struct({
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

export const StartSpeechSynthesisStreamActionStream =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          TextEvent: TextEvent,
        }).annotate({ title: "TextEvent" }),
        Schema_Struct({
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
    Schema_Struct({
      Lexicons: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LexiconDescription)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
);

export type ListLexiconsResponseContent =
  typeof ListLexiconsResponseContent.Type;

export const StartSpeechSynthesisStreamOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventStream: Schema_optionalKey(
        optionalRestJsonMember(StartSpeechSynthesisStreamEventStream),
      ),
    }),
  );

export type StartSpeechSynthesisStreamOutput =
  typeof StartSpeechSynthesisStreamOutput.Type;

export const StartSpeechSynthesisStreamInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Engine: Engine,
      LanguageCode: Schema_optionalKey(optionalRestJsonMember(LanguageCode)),
      LexiconNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      OutputFormat: OutputFormat,
      SampleRate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      VoiceId: VoiceId,
      ActionStream: Schema_optionalKey(
        awsEventStreamInput(StartSpeechSynthesisStreamActionStream),
      ),
    }),
);

export type StartSpeechSynthesisStreamInput =
  typeof StartSpeechSynthesisStreamInput.Type;
