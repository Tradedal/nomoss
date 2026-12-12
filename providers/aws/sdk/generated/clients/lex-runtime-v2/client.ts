import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobRequest,
  awsJsonEventPayload,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  Literal as FxSchema_Literal,
  optionalKey as FxSchema_optionalKey,
  Struct as FxSchema_Struct,
  toCodecStringTree as FxSchema_toCodecStringTree,
  toTaggedUnion as FxSchema_toTaggedUnion,
  Uint8Array as FxSchema_Uint8Array,
  Union as FxSchema_Union,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AudioResponseEvent as Schemas_AudioResponseEvent,
  BadGatewayException as Schemas_BadGatewayException,
  ConflictException as Schemas_ConflictException,
  DeleteSessionRequest as Schemas_DeleteSessionRequest,
  DeleteSessionResponseContent as Schemas_DeleteSessionResponseContent,
  DependencyFailedException as Schemas_DependencyFailedException,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponseContent as Schemas_GetSessionResponseContent,
  HeartbeatEvent as Schemas_HeartbeatEvent,
  IntentResultEvent as Schemas_IntentResultEvent,
  InternalServerException as Schemas_InternalServerException,
  PlaybackInterruptionEvent as Schemas_PlaybackInterruptionEvent,
  PutSessionRequest as Schemas_PutSessionRequest,
  PutSessionResponse as Schemas_PutSessionResponse,
  RecognizeTextRequest as Schemas_RecognizeTextRequest,
  RecognizeTextResponseContent as Schemas_RecognizeTextResponseContent,
  RecognizeUtteranceRequest as Schemas_RecognizeUtteranceRequest,
  RecognizeUtteranceResponse as Schemas_RecognizeUtteranceResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartConversationRequest as Schemas_StartConversationRequest,
  StartConversationResponse as Schemas_StartConversationResponse,
  TextResponseEvent as Schemas_TextResponseEvent,
  ThrottlingException as Schemas_ThrottlingException,
  TranscriptEvent as Schemas_TranscriptEvent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const lexRuntimeV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.lexruntimev2#AWSDeepSenseRunTimeServiceApi2_0",
  version: "2020-08-07",
  protocol: "restJson1",
  signingName: "lex",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime-v2-lex.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime-v2-lex.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime-v2-lex.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime-v2-lex.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime-v2-lex.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime-v2-lex.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime-v2-lex-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime-v2-lex-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime-v2-lex-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime-v2-lex-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime-v2-lex-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime-v2-lex-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime-v2-lex.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime-v2-lex.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime-v2-lex.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime-v2-lex.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime-v2-lex.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime-v2-lex.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime-v2-lex-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime-v2-lex-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime-v2-lex-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime-v2-lex-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime-v2-lex-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime-v2-lex-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const lexRuntimeV2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const lexRuntimeV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const lexRuntimeV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const lexRuntimeV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const lexRuntimeV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const lexRuntimeV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const lexRuntimeV2ErrorBadGatewayException = {
  name: "BadGatewayException",
  retryable: null,
  schema: Schemas_BadGatewayException,
};

const lexRuntimeV2ErrorDependencyFailedException = {
  name: "DependencyFailedException",
  retryable: null,
  schema: Schemas_DependencyFailedException,
};

const deleteSessionOperation = () =>
  ({
    name: "DeleteSession",
    method: "DELETE",
    path: "/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSessionRequest.mapFields(
        FxStruct_pick(["botAliasId", "botId", "sessionId", "localeId"]),
      ),
    },
    input: Schemas_DeleteSessionRequest,
    output: Schemas_DeleteSessionResponseContent,
    errors: [
      lexRuntimeV2ErrorAccessDeniedException,
      lexRuntimeV2ErrorConflictException,
      lexRuntimeV2ErrorInternalServerException,
      lexRuntimeV2ErrorResourceNotFoundException,
      lexRuntimeV2ErrorThrottlingException,
      lexRuntimeV2ErrorValidationException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "GET",
    path: "/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSessionRequest.mapFields(
        FxStruct_pick(["botAliasId", "botId", "sessionId", "localeId"]),
      ),
    },
    input: Schemas_GetSessionRequest,
    output: Schemas_GetSessionResponseContent,
    errors: [
      lexRuntimeV2ErrorAccessDeniedException,
      lexRuntimeV2ErrorInternalServerException,
      lexRuntimeV2ErrorResourceNotFoundException,
      lexRuntimeV2ErrorThrottlingException,
      lexRuntimeV2ErrorValidationException,
    ],
  }) as const;

const putSessionOperation = () =>
  ({
    name: "PutSession",
    method: "POST",
    path: "/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutSessionRequest.mapFields(
        FxStruct_pick(["botAliasId", "botId", "sessionId", "localeId"]),
      ),
      headers: Schemas_PutSessionRequest.mapFields(
        FxStruct_pick(["responseContentType"]),
      ).pipe(
        FxSchema_encodeKeys({
          responseContentType: "ResponseContentType",
        }),
      ),
      payload: Schemas_PutSessionRequest.mapFields(
        FxStruct_pick(["requestAttributes", "sessionState", "messages"]),
      ),
    },
    input: Schemas_PutSessionRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_PutSessionResponse.mapFields(
          FxStruct_pick([
            "contentType",
            "messages",
            "sessionState",
            "requestAttributes",
            "sessionId",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            contentType: "content-type",
            messages: "x-amz-lex-messages",
            sessionState: "x-amz-lex-session-state",
            requestAttributes: "x-amz-lex-request-attributes",
            sessionId: "x-amz-lex-session-id",
          }),
        ),
      ),
    ),
    errors: [
      lexRuntimeV2ErrorAccessDeniedException,
      lexRuntimeV2ErrorBadGatewayException,
      lexRuntimeV2ErrorConflictException,
      lexRuntimeV2ErrorDependencyFailedException,
      lexRuntimeV2ErrorInternalServerException,
      lexRuntimeV2ErrorResourceNotFoundException,
      lexRuntimeV2ErrorThrottlingException,
      lexRuntimeV2ErrorValidationException,
    ],
  }) as const;

const recognizeTextOperation = () =>
  ({
    name: "RecognizeText",
    method: "POST",
    path: "/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/text",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RecognizeTextRequest.mapFields(
        FxStruct_pick(["botAliasId", "botId", "sessionId", "localeId"]),
      ),
      payload: Schemas_RecognizeTextRequest.mapFields(
        FxStruct_pick(["requestAttributes", "sessionState", "text"]),
      ),
    },
    input: Schemas_RecognizeTextRequest,
    output: Schemas_RecognizeTextResponseContent,
    errors: [
      lexRuntimeV2ErrorAccessDeniedException,
      lexRuntimeV2ErrorBadGatewayException,
      lexRuntimeV2ErrorConflictException,
      lexRuntimeV2ErrorDependencyFailedException,
      lexRuntimeV2ErrorInternalServerException,
      lexRuntimeV2ErrorResourceNotFoundException,
      lexRuntimeV2ErrorThrottlingException,
      lexRuntimeV2ErrorValidationException,
    ],
  }) as const;

const recognizeUtteranceOperation = () =>
  ({
    name: "RecognizeUtterance",
    unsignedPayload: true,
    method: "POST",
    path: "/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/utterance",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RecognizeUtteranceRequest.mapFields(
        FxStruct_pick(["botAliasId", "botId", "sessionId", "localeId"]),
      ),
      headers: Schemas_RecognizeUtteranceRequest.mapFields(
        FxStruct_pick([
          "requestAttributes",
          "sessionState",
          "responseContentType",
          "requestContentType",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          requestAttributes: "x-amz-lex-request-attributes",
          sessionState: "x-amz-lex-session-state",
          responseContentType: "Response-Content-Type",
          requestContentType: "Content-Type",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_RecognizeUtteranceRequest.mapFields(
          FxStruct_assign({
            inputStream: FxSchema_optionalKey(FxSchema_Uint8Array),
          }),
        ),
        (value) => value.inputStream,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "inputStream",
        input: Schemas_RecognizeUtteranceRequest,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas_RecognizeUtteranceRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_RecognizeUtteranceResponse.mapFields(
          FxStruct_pick([
            "inputMode",
            "contentType",
            "messages",
            "interpretations",
            "sessionState",
            "requestAttributes",
            "sessionId",
            "inputTranscript",
            "recognizedBotMember",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            inputMode: "x-amz-lex-input-mode",
            contentType: "content-type",
            messages: "x-amz-lex-messages",
            interpretations: "x-amz-lex-interpretations",
            sessionState: "x-amz-lex-session-state",
            requestAttributes: "x-amz-lex-request-attributes",
            sessionId: "x-amz-lex-session-id",
            inputTranscript: "x-amz-lex-input-transcript",
            recognizedBotMember: "x-amz-lex-recognized-bot-member",
          }),
        ),
      ),
    ),
    errors: [
      lexRuntimeV2ErrorAccessDeniedException,
      lexRuntimeV2ErrorBadGatewayException,
      lexRuntimeV2ErrorConflictException,
      lexRuntimeV2ErrorDependencyFailedException,
      lexRuntimeV2ErrorInternalServerException,
      lexRuntimeV2ErrorResourceNotFoundException,
      lexRuntimeV2ErrorThrottlingException,
      lexRuntimeV2ErrorValidationException,
    ],
  }) as const;

const startConversationOperation = () =>
  ({
    name: "StartConversation",
    httpVersion: "h2",
    method: "POST",
    path: "/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/conversation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartConversationRequest.mapFields(
        FxStruct_pick(["botAliasId", "botId", "sessionId", "localeId"]),
      ),
      headers: Schemas_StartConversationRequest.mapFields(
        FxStruct_pick(["conversationMode"]),
      ).pipe(
        FxSchema_encodeKeys({
          conversationMode: "x-amz-lex-conversation-mode",
        }),
      ),
      streamPayload: {
        member: "requestEventStream",
        input: Schemas_StartConversationRequest,
        events:
          Schemas_StartConversationRequest.fields.requestEventStream.event,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/vnd.amazon.eventstream",
        }),
      },
    },
    input: Schemas_StartConversationRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/vnd.amazon.eventstream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_StartConversationResponse.mapFields(FxStruct_pick([])).pipe(
          FxSchema_encodeKeys({}),
        ),
      ),
    ),
    errors: [
      lexRuntimeV2ErrorAccessDeniedException,
      lexRuntimeV2ErrorInternalServerException,
      lexRuntimeV2ErrorThrottlingException,
      lexRuntimeV2ErrorValidationException,
    ],
  }) as const;

/** Removes session information for a specified bot, alias, and user ID. */
export const makeDeleteSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexRuntimeV2Service)(deleteSessionOperation()),
  );

/** Returns session information for a specified bot, alias, and user. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexRuntimeV2Service)(getSessionOperation()),
  );

/** Creates a new session or modifies an existing session with an Amazon Lex V2 bot. Use this operation to enable your application to set the state of the bot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makePutSession = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(lexRuntimeV2Service)(putSessionOperation()),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { audioStream: response.body }),
      ),
    ),
  );

/** Sends user input to Amazon Lex V2. Client applications use this API to send requests to Amazon Lex V2 at runtime. Amazon Lex V2 then interprets the user input using the machine learning model that it build for the bot. */
export const makeRecognizeText = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexRuntimeV2Service)(recognizeTextOperation()),
  );

/** Sends user input to Amazon Lex V2. You can send text or speech. Clients use this API to send text and audio requests to Amazon Lex V2 at runtime. Amazon Lex V2 interprets the user input using the machine learning model built for the bot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makeRecognizeUtterance = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(lexRuntimeV2Service)(
        recognizeUtteranceOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { audioStream: response.body }),
      ),
    ),
  );

/** Starts an HTTP/2 bidirectional event stream that enables you to send audio, text, or DTMF input in real time. After your application starts a conversation, users send input to Amazon Lex V2 as a stream of events. Amazon Lex V2 processes the incoming events and responds with streaming text or audio events. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
export const makeStartConversation = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindEventStreamResponseOperation(lexRuntimeV2Service)(
        startConversationOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("AccessDeniedException"),
            payload: awsJsonEventPayload(Schemas_AccessDeniedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("AudioResponseEvent"),
            payload: awsJsonEventPayload(Schemas_AudioResponseEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("BadGatewayException"),
            payload: awsJsonEventPayload(Schemas_BadGatewayException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ConflictException"),
            payload: awsJsonEventPayload(Schemas_ConflictException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("DependencyFailedException"),
            payload: awsJsonEventPayload(Schemas_DependencyFailedException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("HeartbeatEvent"),
            payload: awsJsonEventPayload(Schemas_HeartbeatEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("IntentResultEvent"),
            payload: awsJsonEventPayload(Schemas_IntentResultEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("InternalServerException"),
            payload: awsJsonEventPayload(Schemas_InternalServerException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("PlaybackInterruptionEvent"),
            payload: awsJsonEventPayload(Schemas_PlaybackInterruptionEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ResourceNotFoundException"),
            payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("TextResponseEvent"),
            payload: awsJsonEventPayload(Schemas_TextResponseEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ThrottlingException"),
            payload: awsJsonEventPayload(Schemas_ThrottlingException),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("TranscriptEvent"),
            payload: awsJsonEventPayload(Schemas_TranscriptEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ValidationException"),
            payload: awsJsonEventPayload(Schemas_ValidationException),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, {
          responseEventStream: response.body,
        }),
      ),
    ),
  );

/** The makeLexRuntimeV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLexRuntimeV2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lexRuntimeV2Service);
    const bindStreamingOperation =
      aws.bindStreamingOperation(lexRuntimeV2Service);
    const bindEventStreamResponseOperation =
      aws.bindEventStreamResponseOperation(lexRuntimeV2Service);
    return {
      /** Removes session information for a specified bot, alias, and user ID. */
      deleteSession: bindOperation(deleteSessionOperation()),
      /** Returns session information for a specified bot, alias, and user. */
      getSession: bindOperation(getSessionOperation()),
      /** Creates a new session or modifies an existing session with an Amazon Lex V2 bot. Use this operation to enable your application to set the state of the bot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      putSession: FxFunction_flow(
        bindStreamingOperation(putSessionOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { audioStream: response.body }),
        ),
      ),
      /** Sends user input to Amazon Lex V2. Client applications use this API to send requests to Amazon Lex V2 at runtime. Amazon Lex V2 then interprets the user input using the machine learning model that it build for the bot. */
      recognizeText: bindOperation(recognizeTextOperation()),
      /** Sends user input to Amazon Lex V2. You can send text or speech. Clients use this API to send text and audio requests to Amazon Lex V2 at runtime. Amazon Lex V2 interprets the user input using the machine learning model built for the bot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      recognizeUtterance: FxFunction_flow(
        bindStreamingOperation(recognizeUtteranceOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { audioStream: response.body }),
        ),
      ),
      /** Starts an HTTP/2 bidirectional event stream that enables you to send audio, text, or DTMF input in real time. After your application starts a conversation, users send input to Amazon Lex V2 as a stream of events. Amazon Lex V2 processes the incoming events and responds with streaming text or audio events. The response includes metadata and an event stream. Keep the Effect scope open while reading the stream. */
      startConversation: FxFunction_flow(
        bindEventStreamResponseOperation(
          startConversationOperation(),
          FxSchema_Union([
            FxSchema_Struct({
              eventType: FxSchema_Literal("AccessDeniedException"),
              payload: awsJsonEventPayload(Schemas_AccessDeniedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("AudioResponseEvent"),
              payload: awsJsonEventPayload(Schemas_AudioResponseEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("BadGatewayException"),
              payload: awsJsonEventPayload(Schemas_BadGatewayException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ConflictException"),
              payload: awsJsonEventPayload(Schemas_ConflictException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("DependencyFailedException"),
              payload: awsJsonEventPayload(Schemas_DependencyFailedException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("HeartbeatEvent"),
              payload: awsJsonEventPayload(Schemas_HeartbeatEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("IntentResultEvent"),
              payload: awsJsonEventPayload(Schemas_IntentResultEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("InternalServerException"),
              payload: awsJsonEventPayload(Schemas_InternalServerException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("PlaybackInterruptionEvent"),
              payload: awsJsonEventPayload(Schemas_PlaybackInterruptionEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ResourceNotFoundException"),
              payload: awsJsonEventPayload(Schemas_ResourceNotFoundException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("TextResponseEvent"),
              payload: awsJsonEventPayload(Schemas_TextResponseEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ThrottlingException"),
              payload: awsJsonEventPayload(Schemas_ThrottlingException),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("TranscriptEvent"),
              payload: awsJsonEventPayload(Schemas_TranscriptEvent),
            }),
            FxSchema_Struct({
              eventType: FxSchema_Literal("ValidationException"),
              payload: awsJsonEventPayload(Schemas_ValidationException),
            }),
          ]).pipe(FxSchema_toTaggedUnion("eventType")),
          readAwsEventStream,
        ),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, {
            responseEventStream: response.body,
          }),
        ),
      ),
    };
  },
);
