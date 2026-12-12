// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { AwsUploadBody } from "@nomoss/aws-sdk-core/model";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
  Uint8Array as Schema_Uint8Array,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._:-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+|\\$LATEST$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([A-Za-z]_?)+$", "u")),
);

export const DeleteSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String,
    botAlias: Schema_String,
    userId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
  }),
);

export type DeleteSessionRequest = typeof DeleteSessionRequest.Type;

export const DeleteSessionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      botName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      botAlias: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      userId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(100),
            schemaPattern,
          ),
        ),
      ),
      sessionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteSessionResponseContent =
  typeof DeleteSessionResponseContent.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const InternalFailureException = BadRequestException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const GetSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String,
    botAlias: Schema_String,
    userId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    checkpointLabelFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetSessionRequest = typeof GetSessionRequest.Type;

export const PostContentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String,
    botAlias: Schema_String,
    userId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    sessionAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    requestAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    contentType: Schema_String,
    accept: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    inputStream: AwsUploadBody,
    activeContexts: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }),
);

export type PostContentRequest = typeof PostContentRequest.Type;

export const BadGatewayException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadGatewayException = typeof BadGatewayException.Type;

export const DependencyFailedException = BadGatewayException;

export type DependencyFailedException = typeof DependencyFailedException.Type;

export const LoopDetectedException = BadGatewayException;

export type LoopDetectedException = typeof LoopDetectedException.Type;

export const NotAcceptableException = BadRequestException;

export type NotAcceptableException = typeof NotAcceptableException.Type;

export const RequestTimeoutException = BadRequestException;

export type RequestTimeoutException = typeof RequestTimeoutException.Type;

export const UnsupportedMediaTypeException = BadRequestException;

export type UnsupportedMediaTypeException =
  typeof UnsupportedMediaTypeException.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "StringMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type StringMap = typeof StringMap.Type;

export const MessageFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageFormatType" }),
);

export type MessageFormatType = typeof MessageFormatType.Type;

export const DialogState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DialogState" }),
);

export type DialogState = typeof DialogState.Type;

export const IntentConfidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    score: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "IntentConfidence" }),
);

export type IntentConfidence = typeof IntentConfidence.Type;

export const SentimentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sentimentLabel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sentimentScore: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SentimentResponse" }),
);

export type SentimentResponse = typeof SentimentResponse.Type;

export const ConfirmationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfirmationStatus" }),
);

export type ConfirmationStatus = typeof ConfirmationStatus.Type;

export const DialogActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DialogActionType" }),
);

export type DialogActionType = typeof DialogActionType.Type;

export const FulfillmentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FulfillmentState" }),
);

export type FulfillmentState = typeof FulfillmentState.Type;

export const ActiveContextTimeToLive = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeToLiveInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    turnsToLive: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ActiveContextTimeToLive" }),
);

export type ActiveContextTimeToLive = typeof ActiveContextTimeToLive.Type;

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

export type ActiveContextParametersMap = typeof ActiveContextParametersMap.Type;

export const ContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentType" }),
);

export type ContentType = typeof ContentType.Type;

export const Button = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(15),
    ),
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
  }).annotate({ identifier: "Button" }),
);

export type Button = typeof Button.Type;

export const PostContentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    intentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nluIntentConfidence: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    alternativeIntents: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    slots: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    sentimentResponse: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    encodedMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1366),
        ),
      ),
    ),
    messageFormat: Schema_optionalKey(
      optionalRestJsonMember(MessageFormatType),
    ),
    dialogState: Schema_optionalKey(optionalRestJsonMember(DialogState)),
    slotToElicit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    inputTranscript: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    encodedInputTranscript: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    audioStream: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    sessionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    activeContexts: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }),
);

export type PostContentResponse = typeof PostContentResponse.Type;

export const PutSessionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    contentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    intentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    slots: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sessionAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    encodedMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1366),
        ),
      ),
    ),
    messageFormat: Schema_optionalKey(
      optionalRestJsonMember(MessageFormatType),
    ),
    dialogState: Schema_optionalKey(optionalRestJsonMember(DialogState)),
    slotToElicit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    audioStream: Schema_optionalKey(
      Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    sessionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    activeContexts: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }),
);

export type PutSessionResponse = typeof PutSessionResponse.Type;

export const PredictedIntent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nluIntentConfidence: Schema_optionalKey(
      optionalRestJsonMember(IntentConfidence),
    ),
    slots: Schema_optionalKey(optionalRestJsonMember(StringMap)),
  }).annotate({ identifier: "PredictedIntent" }),
);

export type PredictedIntent = typeof PredictedIntent.Type;

export const IntentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    checkpointLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    slots: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    confirmationStatus: Schema_optionalKey(
      optionalRestJsonMember(ConfirmationStatus),
    ),
    dialogActionType: DialogActionType,
    fulfillmentState: Schema_optionalKey(
      optionalRestJsonMember(FulfillmentState),
    ),
    slotToElicit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IntentSummary" }),
);

export type IntentSummary = typeof IntentSummary.Type;

export const DialogAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: DialogActionType,
    intentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    slots: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    slotToElicit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fulfillmentState: Schema_optionalKey(
      optionalRestJsonMember(FulfillmentState),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    messageFormat: Schema_optionalKey(
      optionalRestJsonMember(MessageFormatType),
    ),
  }).annotate({ identifier: "DialogAction" }),
);

export type DialogAction = typeof DialogAction.Type;

export const ActiveContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_4,
    ),
    timeToLive: ActiveContextTimeToLive,
    parameters: ActiveContextParametersMap,
  }).annotate({ identifier: "ActiveContext" }),
);

export type ActiveContext = typeof ActiveContext.Type;

export const GenericAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(80)),
      ),
    ),
    subTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(80)),
      ),
    ),
    attachmentLinkUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    imageUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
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
  }).annotate({ identifier: "GenericAttachment" }),
);

export type GenericAttachment = typeof GenericAttachment.Type;

export const GetSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recentIntentSummaryView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IntentSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    sessionAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    sessionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dialogAction: Schema_optionalKey(optionalRestJsonMember(DialogAction)),
    activeContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ActiveContext)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(0), Schema_isMaxLength(20)),
      ),
    ),
  }),
);

export type GetSessionResponseContent = typeof GetSessionResponseContent.Type;

export const PostTextRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String,
    botAlias: Schema_String,
    userId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    sessionAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    requestAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    inputText: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    activeContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ActiveContext)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(0), Schema_isMaxLength(20)),
      ),
    ),
  }),
);

export type PostTextRequest = typeof PostTextRequest.Type;

export const PutSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    botName: Schema_String,
    botAlias: Schema_String,
    userId: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(100),
      schemaPattern,
    ),
    sessionAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    dialogAction: Schema_optionalKey(optionalRestJsonMember(DialogAction)),
    recentIntentSummaryView: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IntentSummary).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    accept: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    activeContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ActiveContext)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(0), Schema_isMaxLength(20)),
      ),
    ),
  }),
);

export type PutSessionRequest = typeof PutSessionRequest.Type;

export const ResponseCard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: Schema_optionalKey(optionalRestJsonMember(ContentType)),
    genericAttachments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(GenericAttachment).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "ResponseCard" }),
);

export type ResponseCard = typeof ResponseCard.Type;

export const PostTextResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    intentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    nluIntentConfidence: Schema_optionalKey(
      optionalRestJsonMember(IntentConfidence),
    ),
    alternativeIntents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PredictedIntent).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
      ),
    ),
    slots: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    sessionAttributes: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    sentimentResponse: Schema_optionalKey(
      optionalRestJsonMember(SentimentResponse),
    ),
    messageFormat: Schema_optionalKey(
      optionalRestJsonMember(MessageFormatType),
    ),
    dialogState: Schema_optionalKey(optionalRestJsonMember(DialogState)),
    slotToElicit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    responseCard: Schema_optionalKey(optionalRestJsonMember(ResponseCard)),
    sessionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    botVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    activeContexts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ActiveContext)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(0), Schema_isMaxLength(20)),
      ),
    ),
  }),
);

export type PostTextResponseContent = typeof PostTextResponseContent.Type;
