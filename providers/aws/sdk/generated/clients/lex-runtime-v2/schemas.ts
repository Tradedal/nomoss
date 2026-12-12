// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsEventStreamInput } from "@nomoss/aws-sdk-core/event-stream";

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";

import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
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
  suspend as Schema_suspend,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._:-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([0-9a-zA-Z][_-]?)+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z0-9]_?)+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-D0-9#*]{1}$", "u")),
);

export const DeleteSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botAliasId: Schema_String,
    localeId: Schema_String.check(Schema_isMinLength(1)),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
  }),
);

export type DeleteSessionRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const DeleteSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern,
          ),
        ),
      ),
      botAliasId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      localeId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      sessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteSessionResponseContent = {
  readonly botId?: typeof Schema_String.Type;
  readonly botAliasId?: typeof Schema_String.Type;
  readonly localeId?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
};

export const GetSessionRequest = DeleteSessionRequest;

export type GetSessionRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
};

export const PutSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    messages: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    sessionState: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    requestAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    audioStream: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type PutSessionResponse = {
  readonly contentType?: typeof Schema_String.Type;
  readonly messages?: typeof Schema_String.Type;
  readonly sessionState?: typeof Schema_String.Type;
  readonly requestAttributes?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly audioStream?: typeof Schema_Uint8Array.Type;
};

export const RecognizeUtteranceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botAliasId: Schema_String,
    localeId: Schema_String.check(Schema_isMinLength(1)),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
    sessionState: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    requestAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    requestContentType: Schema_String.check(Schema_isMinLength(1)),
    responseContentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    inputStream: Schema_optionalKey(AwsUploadBody),
  }),
);

export type RecognizeUtteranceRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly sessionState?: typeof Schema_String.Type;
  readonly requestAttributes?: typeof Schema_String.Type;
  readonly requestContentType: typeof Schema_String.Type;
  readonly responseContentType?: typeof Schema_String.Type;
  readonly inputStream?: typeof AwsUploadBody.Type;
};

export const RecognizeUtteranceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputMode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    contentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    messages: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    interpretations: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    sessionState: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    requestAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    inputTranscript: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    audioStream: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    recognizedBotMember: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }),
);

export type RecognizeUtteranceResponse = {
  readonly inputMode?: typeof Schema_String.Type;
  readonly contentType?: typeof Schema_String.Type;
  readonly messages?: typeof Schema_String.Type;
  readonly interpretations?: typeof Schema_String.Type;
  readonly sessionState?: typeof Schema_String.Type;
  readonly requestAttributes?: typeof Schema_String.Type;
  readonly sessionId?: typeof Schema_String.Type;
  readonly inputTranscript?: typeof Schema_String.Type;
  readonly audioStream?: typeof Schema_Uint8Array.Type;
  readonly recognizedBotMember?: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "AccessDeniedException" }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "ConflictException" }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "InternalServerException" }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "ResourceNotFoundException" }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "ThrottlingException" }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "ValidationException" }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
};

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "StringMap",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const BadGatewayException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "BadGatewayException" }),
);

export type BadGatewayException = {
  readonly message: typeof Schema_String.Type;
};

export const DependencyFailedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }).annotate({ identifier: "DependencyFailedException" }),
);

export type DependencyFailedException = {
  readonly message: typeof Schema_String.Type;
};

export const RecognizedBotMember = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "RecognizedBotMember" }),
);

export type RecognizedBotMember = {
  readonly botId: typeof Schema_String.Type;
  readonly botName?: typeof Schema_String.Type;
};

export const ConversationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConversationMode" }),
);

export type ConversationMode = typeof Schema_String.Type;

export const AudioResponseEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    audioChunk: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AudioResponseEvent" }),
);

export type AudioResponseEvent = {
  readonly audioChunk?: typeof Schema_String.Type;
  readonly contentType?: typeof Schema_String.Type;
  readonly eventId?: typeof Schema_String.Type;
};

export const HeartbeatEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "HeartbeatEvent" }),
);

export type HeartbeatEvent = {
  readonly eventId?: typeof Schema_String.Type;
};

export const TranscriptEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transcript: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "TranscriptEvent" }),
);

export type TranscriptEvent = {
  readonly transcript?: typeof Schema_String.Type;
  readonly eventId?: typeof Schema_String.Type;
};

export const MessageContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageContentType" }),
);

export type MessageContentType = typeof Schema_String.Type;

export const ConfidenceScore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    score: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "ConfidenceScore" }),
);

export type ConfidenceScore = {
  readonly score?: typeof Schema_Number.Type;
};

export const InterpretationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InterpretationSource" }),
);

export type InterpretationSource = typeof Schema_String.Type;

export const AudioInputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    audioChunk: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: Schema_String.check(Schema_isMinLength(1)),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    clientTimestampMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AudioInputEvent" }),
);

export type AudioInputEvent = {
  readonly audioChunk?: typeof Schema_String.Type;
  readonly contentType: typeof Schema_String.Type;
  readonly eventId?: typeof Schema_String.Type;
  readonly clientTimestampMillis?: typeof Schema_Number.Type;
};

export const DTMFInputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputCharacter: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1),
      schemaPattern_5,
    ),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    clientTimestampMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DTMFInputEvent" }),
);

export type DTMFInputEvent = {
  readonly inputCharacter: typeof Schema_String.Type;
  readonly eventId?: typeof Schema_String.Type;
  readonly clientTimestampMillis?: typeof Schema_Number.Type;
};

export const TextInputEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    clientTimestampMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TextInputEvent" }),
);

export type TextInputEvent = {
  readonly text: typeof Schema_String.Type;
  readonly eventId?: typeof Schema_String.Type;
  readonly clientTimestampMillis?: typeof Schema_Number.Type;
};

export const PlaybackCompletionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    clientTimestampMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PlaybackCompletionEvent" }),
);

export type PlaybackCompletionEvent = {
  readonly eventId?: typeof Schema_String.Type;
  readonly clientTimestampMillis?: typeof Schema_Number.Type;
};

export const DisconnectionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    clientTimestampMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "DisconnectionEvent" }),
);

export type DisconnectionEvent = {
  readonly eventId?: typeof Schema_String.Type;
  readonly clientTimestampMillis?: typeof Schema_Number.Type;
};

export const InputMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputMode" }),
);

export type InputMode = typeof Schema_String.Type;

export const PlaybackInterruptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlaybackInterruptionReason" }),
);

export type PlaybackInterruptionReason = typeof Schema_String.Type;

export const Button = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
    ),
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
    ),
  }).annotate({ identifier: "Button" }),
);

export type Button = {
  readonly text: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const SentimentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SentimentType" }),
);

export type SentimentType = typeof Schema_String.Type;

export const SentimentScore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    positive: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    negative: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    neutral: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    mixed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "SentimentScore" }),
);

export type SentimentScore = {
  readonly positive?: typeof Schema_Number.Type;
  readonly negative?: typeof Schema_Number.Type;
  readonly neutral?: typeof Schema_Number.Type;
  readonly mixed?: typeof Schema_Number.Type;
};

export const IntentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntentState" }),
);

export type IntentState = typeof Schema_String.Type;

export const ConfirmationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfirmationState" }),
);

export type ConfirmationState = typeof Schema_String.Type;

export const DialogActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DialogActionType" }),
);

export type DialogActionType = typeof Schema_String.Type;

export const StyleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StyleType" }),
);

export type StyleType = typeof Schema_String.Type;

export const ElicitSubSlot: Schema_Codec<ElicitSubSlot> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(Schema_isMinLength(1)),
      subSlotToElicit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend((): Schema_Codec<ElicitSubSlot> => ElicitSubSlot),
        ),
      ),
    }).annotate({ identifier: "ElicitSubSlot" }),
  );

export type ElicitSubSlot = {
  readonly name: typeof Schema_String.Type;
  readonly subSlotToElicit?: ElicitSubSlot;
};

export const ActiveContextTimeToLive = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeToLiveInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    turnsToLive: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(20).annotate({
        expected: "a value less than or equal to 20",
      }),
    ),
  }).annotate({ identifier: "ActiveContextTimeToLive" }),
);

export type ActiveContextTimeToLive = {
  readonly timeToLiveInSeconds: typeof Schema_Number.Type;
  readonly turnsToLive: typeof Schema_Number.Type;
};

export const ActiveContextParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ).annotate({
      identifier: "ActiveContextParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ActiveContextParametersMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Value = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    originalValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    interpretedValue: Schema_String.check(Schema_isMinLength(1)),
    resolvedValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMinLength(1))),
      ),
    ),
  }).annotate({ identifier: "Value" }),
);

export type Value = {
  readonly originalValue?: typeof Schema_String.Type;
  readonly interpretedValue: typeof Schema_String.Type;
  readonly resolvedValues?: ReadonlyArray<typeof Schema_String.Type>;
};

export const Shape = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Shape" }),
);

export type Shape = typeof Schema_String.Type;

export const RuntimeHintValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    phrase: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(140),
    ),
  }).annotate({ identifier: "RuntimeHintValue" }),
);

export type RuntimeHintValue = {
  readonly phrase: typeof Schema_String.Type;
};

export const PlaybackInterruptionEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventReason: Schema_optionalKey(
      optionalRestJsonMember(PlaybackInterruptionReason),
    ),
    causedByEventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "PlaybackInterruptionEvent" }),
);

export type PlaybackInterruptionEvent = {
  readonly eventReason?: PlaybackInterruptionReason;
  readonly causedByEventId?: typeof Schema_String.Type;
  readonly eventId?: typeof Schema_String.Type;
};

export const ImageResponseCard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(250),
    ),
    subtitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    imageUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(250)),
      ),
    ),
    buttons: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Button).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageResponseCard" }),
);

export type ImageResponseCard = {
  readonly title: typeof Schema_String.Type;
  readonly subtitle?: typeof Schema_String.Type;
  readonly imageUrl?: typeof Schema_String.Type;
  readonly buttons?: ReadonlyArray<Button>;
};

export const SentimentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sentiment: Schema_optionalKey(optionalRestJsonMember(SentimentType)),
    sentimentScore: Schema_optionalKey(optionalRestJsonMember(SentimentScore)),
  }).annotate({ identifier: "SentimentResponse" }),
);

export type SentimentResponse = {
  readonly sentiment?: SentimentType;
  readonly sentimentScore?: SentimentScore;
};

export const DialogAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: DialogActionType,
    slotToElicit: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    slotElicitationStyle: Schema_optionalKey(optionalRestJsonMember(StyleType)),
    subSlotToElicit: Schema_optionalKey(optionalRestJsonMember(ElicitSubSlot)),
  }).annotate({ identifier: "DialogAction" }),
);

export type DialogAction = {
  readonly type: DialogActionType;
  readonly slotToElicit?: typeof Schema_String.Type;
  readonly slotElicitationStyle?: StyleType;
  readonly subSlotToElicit?: ElicitSubSlot;
};

export const ActiveContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    timeToLive: ActiveContextTimeToLive,
    contextAttributes: ActiveContextParametersMap,
  }).annotate({ identifier: "ActiveContext" }),
);

export type ActiveContext = {
  readonly name: typeof Schema_String.Type;
  readonly timeToLive: ActiveContextTimeToLive;
  readonly contextAttributes: ActiveContextParametersMap;
};

export const Slot: Schema_Codec<Slot> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(optionalRestJsonMember(Value)),
    shape: Schema_optionalKey(optionalRestJsonMember(Shape)),
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_suspend((): Schema_Codec<Slot> => Slot)),
      ),
    ),
    subSlots: Schema_optionalKey(
      optionalRestJsonMember(Schema_suspend((): Schema_Codec<Slots> => Slots)),
    ),
  }).annotate({ identifier: "Slot" }),
);

export type Slot = {
  readonly value?: Value;
  readonly shape?: Shape;
  readonly values?: ReadonlyArray<Slot>;
  readonly subSlots?: Slots;
};

export const RuntimeHintDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    runtimeHintValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RuntimeHintValue).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    subSlotHints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend((): Schema_Codec<SlotHintsSlotMap> => SlotHintsSlotMap),
      ),
    ),
  }).annotate({ identifier: "RuntimeHintDetails" }),
);

export type RuntimeHintDetails = {
  readonly runtimeHintValues?: ReadonlyArray<RuntimeHintValue>;
  readonly subSlotHints?: SlotHintsSlotMap;
};

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    contentType: MessageContentType,
    imageResponseCard: Schema_optionalKey(
      optionalRestJsonMember(ImageResponseCard),
    ),
  }).annotate({ identifier: "Message" }),
);

export type Message = {
  readonly content?: typeof Schema_String.Type;
  readonly contentType: MessageContentType;
  readonly imageResponseCard?: ImageResponseCard;
};

export const Slots: Schema_Codec<Slots> = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Slot).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "Slots",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type Slots = Readonly<Record<typeof Schema_String.Type, Slot>>;

export const SlotHintsSlotMap: Schema_Codec<SlotHintsSlotMap> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, RuntimeHintDetails).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ).annotate({
        identifier: "SlotHintsSlotMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type SlotHintsSlotMap = Readonly<
  Record<typeof Schema_String.Type, RuntimeHintDetails>
>;

export const TextResponseEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    messages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Message).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "TextResponseEvent" }),
);

export type TextResponseEvent = {
  readonly messages?: ReadonlyArray<Message>;
  readonly eventId?: typeof Schema_String.Type;
};

export const Intent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(Schema_isMinLength(1)),
    slots: Schema_optionalKey(optionalRestJsonMember(Slots)),
    state: Schema_optionalKey(optionalRestJsonMember(IntentState)),
    confirmationState: Schema_optionalKey(
      optionalRestJsonMember(ConfirmationState),
    ),
  }).annotate({ identifier: "Intent" }),
);

export type Intent = {
  readonly name: typeof Schema_String.Type;
  readonly slots?: Slots;
  readonly state?: IntentState;
  readonly confirmationState?: ConfirmationState;
};

export const SlotHintsIntentMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SlotHintsSlotMap).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_3,
      ),
    ).annotate({
      identifier: "SlotHintsIntentMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SlotHintsIntentMap = Readonly<
  Record<typeof Schema_String.Type, SlotHintsSlotMap>
>;

export const Interpretation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nluConfidence: Schema_optionalKey(optionalRestJsonMember(ConfidenceScore)),
    sentimentResponse: Schema_optionalKey(
      optionalRestJsonMember(SentimentResponse),
    ),
    intent: Schema_optionalKey(optionalRestJsonMember(Intent)),
    interpretationSource: Schema_optionalKey(
      optionalRestJsonMember(InterpretationSource),
    ),
  }).annotate({ identifier: "Interpretation" }),
);

export type Interpretation = {
  readonly nluConfidence?: ConfidenceScore;
  readonly sentimentResponse?: SentimentResponse;
  readonly intent?: Intent;
  readonly interpretationSource?: InterpretationSource;
};

export const RuntimeHints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    slotHints: Schema_optionalKey(optionalRestJsonMember(SlotHintsIntentMap)),
  }).annotate({ identifier: "RuntimeHints" }),
);

export type RuntimeHints = {
  readonly slotHints?: SlotHintsIntentMap;
};

export const SessionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dialogAction: Schema_optionalKey(optionalRestJsonMember(DialogAction)),
    intent: Schema_optionalKey(optionalRestJsonMember(Intent)),
    activeContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ActiveContext).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
    sessionAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    originatingRequestId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    runtimeHints: Schema_optionalKey(optionalRestJsonMember(RuntimeHints)),
  }).annotate({ identifier: "SessionState" }),
);

export type SessionState = {
  readonly dialogAction?: DialogAction;
  readonly intent?: Intent;
  readonly activeContexts?: ReadonlyArray<ActiveContext>;
  readonly sessionAttributes?: StringMap;
  readonly originatingRequestId?: typeof Schema_String.Type;
  readonly runtimeHints?: RuntimeHints;
};

export const GetSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    messages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Message).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    interpretations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Interpretation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    sessionState: Schema_optionalKey(optionalRestJsonMember(SessionState)),
  }),
);

export type GetSessionResponseContent = {
  readonly sessionId?: typeof Schema_String.Type;
  readonly messages?: ReadonlyArray<Message>;
  readonly interpretations?: ReadonlyArray<Interpretation>;
  readonly sessionState?: SessionState;
};

export const PutSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botAliasId: Schema_String,
    localeId: Schema_String.check(Schema_isMinLength(1)),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
    messages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Message).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    sessionState: SessionState,
    requestAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    responseContentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }),
);

export type PutSessionRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly messages?: ReadonlyArray<Message>;
  readonly sessionState: SessionState;
  readonly requestAttributes?: StringMap;
  readonly responseContentType?: typeof Schema_String.Type;
};

export const RecognizeTextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botAliasId: Schema_String,
    localeId: Schema_String.check(Schema_isMinLength(1)),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
    text: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    sessionState: Schema_optionalKey(optionalRestJsonMember(SessionState)),
    requestAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
  }),
);

export type RecognizeTextRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly text: typeof Schema_String.Type;
  readonly sessionState?: SessionState;
  readonly requestAttributes?: StringMap;
};

export const RecognizeTextResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      messages: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Message).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      sessionState: Schema_optionalKey(optionalRestJsonMember(SessionState)),
      interpretations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Interpretation).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      requestAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
      sessionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(100),
            schemaPattern_2,
          ),
        ),
      ),
      recognizedBotMember: Schema_optionalKey(
        optionalRestJsonMember(RecognizedBotMember),
      ),
    }),
);

export type RecognizeTextResponseContent = {
  readonly messages?: ReadonlyArray<Message>;
  readonly sessionState?: SessionState;
  readonly interpretations?: ReadonlyArray<Interpretation>;
  readonly requestAttributes?: StringMap;
  readonly sessionId?: typeof Schema_String.Type;
  readonly recognizedBotMember?: RecognizedBotMember;
};

export const IntentResultEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputMode: Schema_optionalKey(optionalRestJsonMember(InputMode)),
    interpretations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Interpretation).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    sessionState: Schema_optionalKey(optionalRestJsonMember(SessionState)),
    requestAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    recognizedBotMember: Schema_optionalKey(
      optionalRestJsonMember(RecognizedBotMember),
    ),
  }).annotate({ identifier: "IntentResultEvent" }),
);

export type IntentResultEvent = {
  readonly inputMode?: InputMode;
  readonly interpretations?: ReadonlyArray<Interpretation>;
  readonly sessionState?: SessionState;
  readonly requestAttributes?: StringMap;
  readonly sessionId?: typeof Schema_String.Type;
  readonly eventId?: typeof Schema_String.Type;
  readonly recognizedBotMember?: RecognizedBotMember;
};

export const ConfigurationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    responseContentType: Schema_String.check(Schema_isMinLength(1)),
    sessionState: Schema_optionalKey(optionalRestJsonMember(SessionState)),
    welcomeMessages: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Message).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    disablePlayback: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    eventId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(100),
          schemaPattern_2,
        ),
      ),
    ),
    clientTimestampMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ConfigurationEvent" }),
);

export type ConfigurationEvent = {
  readonly requestAttributes?: StringMap;
  readonly responseContentType: typeof Schema_String.Type;
  readonly sessionState?: SessionState;
  readonly welcomeMessages?: ReadonlyArray<Message>;
  readonly disablePlayback?: typeof Schema_Boolean.Type;
  readonly eventId?: typeof Schema_String.Type;
  readonly clientTimestampMillis?: typeof Schema_Number.Type;
};

export const StartConversationResponseEventStream =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          PlaybackInterruptionEvent: PlaybackInterruptionEvent,
        }).annotate({ title: "PlaybackInterruptionEvent" }),
        Schema_Struct({
          TranscriptEvent: TranscriptEvent,
        }).annotate({ title: "TranscriptEvent" }),
        Schema_Struct({
          IntentResultEvent: IntentResultEvent,
        }).annotate({ title: "IntentResultEvent" }),
        Schema_Struct({
          TextResponseEvent: TextResponseEvent,
        }).annotate({ title: "TextResponseEvent" }),
        Schema_Struct({
          AudioResponseEvent: AudioResponseEvent,
        }).annotate({ title: "AudioResponseEvent" }),
        Schema_Struct({
          HeartbeatEvent: HeartbeatEvent,
        }).annotate({ title: "HeartbeatEvent" }),
        Schema_Struct({
          AccessDeniedException: AccessDeniedException,
        }).annotate({ title: "AccessDeniedException" }),
        Schema_Struct({
          ResourceNotFoundException: ResourceNotFoundException,
        }).annotate({ title: "ResourceNotFoundException" }),
        Schema_Struct({
          ValidationException: ValidationException,
        }).annotate({ title: "ValidationException" }),
        Schema_Struct({
          ThrottlingException: ThrottlingException,
        }).annotate({ title: "ThrottlingException" }),
        Schema_Struct({
          InternalServerException: InternalServerException,
        }).annotate({ title: "InternalServerException" }),
        Schema_Struct({
          ConflictException: ConflictException,
        }).annotate({ title: "ConflictException" }),
        Schema_Struct({
          DependencyFailedException: DependencyFailedException,
        }).annotate({ title: "DependencyFailedException" }),
        Schema_Struct({
          BadGatewayException: BadGatewayException,
        }).annotate({ title: "BadGatewayException" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "StartConversationResponseEventStream" }),
  );

export type StartConversationResponseEventStream =
  | {
      readonly PlaybackInterruptionEvent: PlaybackInterruptionEvent;
    }
  | {
      readonly TranscriptEvent: TranscriptEvent;
    }
  | {
      readonly IntentResultEvent: IntentResultEvent;
    }
  | {
      readonly TextResponseEvent: TextResponseEvent;
    }
  | {
      readonly AudioResponseEvent: AudioResponseEvent;
    }
  | {
      readonly HeartbeatEvent: HeartbeatEvent;
    }
  | {
      readonly AccessDeniedException: AccessDeniedException;
    }
  | {
      readonly ResourceNotFoundException: ResourceNotFoundException;
    }
  | {
      readonly ValidationException: ValidationException;
    }
  | {
      readonly ThrottlingException: ThrottlingException;
    }
  | {
      readonly InternalServerException: InternalServerException;
    }
  | {
      readonly ConflictException: ConflictException;
    }
  | {
      readonly DependencyFailedException: DependencyFailedException;
    }
  | {
      readonly BadGatewayException: BadGatewayException;
    };

export const StartConversationRequestEventStream =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          ConfigurationEvent: ConfigurationEvent,
        }).annotate({ title: "ConfigurationEvent" }),
        Schema_Struct({
          AudioInputEvent: AudioInputEvent,
        }).annotate({ title: "AudioInputEvent" }),
        Schema_Struct({
          DTMFInputEvent: DTMFInputEvent,
        }).annotate({ title: "DTMFInputEvent" }),
        Schema_Struct({
          TextInputEvent: TextInputEvent,
        }).annotate({ title: "TextInputEvent" }),
        Schema_Struct({
          PlaybackCompletionEvent: PlaybackCompletionEvent,
        }).annotate({ title: "PlaybackCompletionEvent" }),
        Schema_Struct({
          DisconnectionEvent: DisconnectionEvent,
        }).annotate({ title: "DisconnectionEvent" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "StartConversationRequestEventStream" }),
  );

export type StartConversationRequestEventStream =
  | {
      readonly ConfigurationEvent: ConfigurationEvent;
    }
  | {
      readonly AudioInputEvent: AudioInputEvent;
    }
  | {
      readonly DTMFInputEvent: DTMFInputEvent;
    }
  | {
      readonly TextInputEvent: TextInputEvent;
    }
  | {
      readonly PlaybackCompletionEvent: PlaybackCompletionEvent;
    }
  | {
      readonly DisconnectionEvent: DisconnectionEvent;
    };

export const StartConversationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    responseEventStream: Schema_optionalKey(
      optionalRestJsonMember(StartConversationResponseEventStream),
    ),
  }),
);

export type StartConversationResponse = {
  readonly responseEventStream?: StartConversationResponseEventStream;
};

export const StartConversationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botId: Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(10),
      schemaPattern,
    ),
    botAliasId: Schema_String,
    localeId: Schema_String.check(Schema_isMinLength(1)),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
    conversationMode: Schema_optionalKey(
      optionalRestJsonMember(ConversationMode),
    ),
    requestEventStream: awsEventStreamInput(
      StartConversationRequestEventStream,
    ),
  }),
);

export type StartConversationRequest = {
  readonly botId: typeof Schema_String.Type;
  readonly botAliasId: typeof Schema_String.Type;
  readonly localeId: typeof Schema_String.Type;
  readonly sessionId: typeof Schema_String.Type;
  readonly conversationMode?: ConversationMode;
  readonly requestEventStream: StartConversationRequestEventStream;
};
