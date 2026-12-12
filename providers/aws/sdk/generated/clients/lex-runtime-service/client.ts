import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { flow as FxFunction_flow } from "effect/Function";
import {
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
  WithHeaders as HttpApiSchema_WithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
  Uint8Array as FxSchema_Uint8Array,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
} from "effect/Struct";
import {
  BadGatewayException as Schemas_BadGatewayException,
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  DeleteSessionRequest as Schemas_DeleteSessionRequest,
  DeleteSessionResponseContent as Schemas_DeleteSessionResponseContent,
  DependencyFailedException as Schemas_DependencyFailedException,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponseContent as Schemas_GetSessionResponseContent,
  InternalFailureException as Schemas_InternalFailureException,
  LimitExceededException as Schemas_LimitExceededException,
  LoopDetectedException as Schemas_LoopDetectedException,
  NotAcceptableException as Schemas_NotAcceptableException,
  NotFoundException as Schemas_NotFoundException,
  PostContentRequest as Schemas_PostContentRequest,
  PostContentResponse as Schemas_PostContentResponse,
  PostTextRequest as Schemas_PostTextRequest,
  PostTextResponseContent as Schemas_PostTextResponseContent,
  PutSessionRequest as Schemas_PutSessionRequest,
  PutSessionResponse as Schemas_PutSessionResponse,
  RequestTimeoutException as Schemas_RequestTimeoutException,
  UnsupportedMediaTypeException as Schemas_UnsupportedMediaTypeException,
} from "./schemas.js";

export const lexRuntimeServiceService: AwsServiceDefinition = {
  service: "com.amazonaws.lexruntimeservice#AWSDeepSenseRunTimeService",
  version: "2016-11-28",
  protocol: "restJson1",
  signingName: "lex",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime.lex.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.lex.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.lex.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.lex.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.lex.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.lex.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime-fips.lex.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.lex-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.lex-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.lex-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.lex-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.lex-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime.lex.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.lex.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.lex.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.lex.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.lex.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.lex.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://runtime.lex-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://runtime.lex-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://runtime.lex-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://runtime.lex-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://runtime.lex-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://runtime.lex-fips.{region}.api.amazonwebservices.eu",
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

const lexRuntimeServiceErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const lexRuntimeServiceErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const lexRuntimeServiceErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const lexRuntimeServiceErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const lexRuntimeServiceErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const lexRuntimeServiceErrorBadGatewayException = {
  name: "BadGatewayException",
  retryable: null,
  schema: Schemas_BadGatewayException,
};

const lexRuntimeServiceErrorDependencyFailedException = {
  name: "DependencyFailedException",
  retryable: null,
  schema: Schemas_DependencyFailedException,
};

const lexRuntimeServiceErrorLoopDetectedException = {
  name: "LoopDetectedException",
  retryable: null,
  schema: Schemas_LoopDetectedException,
};

const lexRuntimeServiceErrorNotAcceptableException = {
  name: "NotAcceptableException",
  retryable: null,
  schema: Schemas_NotAcceptableException,
};

const lexRuntimeServiceErrorRequestTimeoutException = {
  name: "RequestTimeoutException",
  retryable: null,
  schema: Schemas_RequestTimeoutException,
};

const lexRuntimeServiceErrorUnsupportedMediaTypeException = {
  name: "UnsupportedMediaTypeException",
  retryable: null,
  schema: Schemas_UnsupportedMediaTypeException,
};

const deleteSessionOperation = () =>
  ({
    name: "DeleteSession",
    method: "DELETE",
    path: "/bot/:botName/alias/:botAlias/user/:userId/session",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSessionRequest.mapFields(
        FxStruct_pick(["botName", "botAlias", "userId"]),
      ),
    },
    input: Schemas_DeleteSessionRequest,
    output: Schemas_DeleteSessionResponseContent,
    errors: [
      lexRuntimeServiceErrorBadRequestException,
      lexRuntimeServiceErrorConflictException,
      lexRuntimeServiceErrorInternalFailureException,
      lexRuntimeServiceErrorLimitExceededException,
      lexRuntimeServiceErrorNotFoundException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "GET",
    path: "/bot/:botName/alias/:botAlias/user/:userId/session",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSessionRequest.mapFields(
        FxStruct_pick(["botName", "botAlias", "userId"]),
      ),
      query: Schemas_GetSessionRequest.mapFields(
        FxStruct_pick(["checkpointLabelFilter"]),
      ),
    },
    input: Schemas_GetSessionRequest,
    output: Schemas_GetSessionResponseContent,
    errors: [
      lexRuntimeServiceErrorBadRequestException,
      lexRuntimeServiceErrorInternalFailureException,
      lexRuntimeServiceErrorLimitExceededException,
      lexRuntimeServiceErrorNotFoundException,
    ],
  }) as const;

const postContentOperation = () =>
  ({
    name: "PostContent",
    unsignedPayload: true,
    method: "POST",
    path: "/bot/:botName/alias/:botAlias/user/:userId/content",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PostContentRequest.mapFields(
        FxStruct_pick(["botName", "botAlias", "userId"]),
      ),
      headers: Schemas_PostContentRequest.mapFields(
        FxStruct_pick([
          "requestAttributes",
          "sessionAttributes",
          "contentType",
          "activeContexts",
          "accept",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          requestAttributes: "x-amz-lex-request-attributes",
          sessionAttributes: "x-amz-lex-session-attributes",
          contentType: "Content-Type",
          activeContexts: "x-amz-lex-active-contexts",
          accept: "Accept",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_PostContentRequest.mapFields(
          FxStruct_assign({ inputStream: FxSchema_Uint8Array }),
        ),
        (value) => value.inputStream,
        "application/octet-stream",
      ),
      streamPayload: {
        member: "inputStream",
        input: Schemas_PostContentRequest,
        schema: HttpApiSchema_StreamUint8Array({
          contentType: "application/octet-stream",
        }),
      },
    },
    input: Schemas_PostContentRequest,
    output: HttpApiSchema_WithHeaders(
      HttpApiSchema_StreamUint8Array({
        contentType: "application/octet-stream",
      }),
      FxSchema_toCodecStringTree(
        Schemas_PostContentResponse.mapFields(
          FxStruct_pick([
            "contentType",
            "intentName",
            "nluIntentConfidence",
            "alternativeIntents",
            "slots",
            "sessionAttributes",
            "sentimentResponse",
            "message",
            "encodedMessage",
            "messageFormat",
            "dialogState",
            "slotToElicit",
            "inputTranscript",
            "encodedInputTranscript",
            "botVersion",
            "sessionId",
            "activeContexts",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            contentType: "content-type",
            intentName: "x-amz-lex-intent-name",
            nluIntentConfidence: "x-amz-lex-nlu-intent-confidence",
            alternativeIntents: "x-amz-lex-alternative-intents",
            slots: "x-amz-lex-slots",
            sessionAttributes: "x-amz-lex-session-attributes",
            sentimentResponse: "x-amz-lex-sentiment",
            message: "x-amz-lex-message",
            encodedMessage: "x-amz-lex-encoded-message",
            messageFormat: "x-amz-lex-message-format",
            dialogState: "x-amz-lex-dialog-state",
            slotToElicit: "x-amz-lex-slot-to-elicit",
            inputTranscript: "x-amz-lex-input-transcript",
            encodedInputTranscript: "x-amz-lex-encoded-input-transcript",
            botVersion: "x-amz-lex-bot-version",
            sessionId: "x-amz-lex-session-id",
            activeContexts: "x-amz-lex-active-contexts",
          }),
        ),
      ),
    ),
    errors: [
      lexRuntimeServiceErrorBadGatewayException,
      lexRuntimeServiceErrorBadRequestException,
      lexRuntimeServiceErrorConflictException,
      lexRuntimeServiceErrorDependencyFailedException,
      lexRuntimeServiceErrorInternalFailureException,
      lexRuntimeServiceErrorLimitExceededException,
      lexRuntimeServiceErrorLoopDetectedException,
      lexRuntimeServiceErrorNotAcceptableException,
      lexRuntimeServiceErrorNotFoundException,
      lexRuntimeServiceErrorRequestTimeoutException,
      lexRuntimeServiceErrorUnsupportedMediaTypeException,
    ],
  }) as const;

const postTextOperation = () =>
  ({
    name: "PostText",
    method: "POST",
    path: "/bot/:botName/alias/:botAlias/user/:userId/text",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PostTextRequest.mapFields(
        FxStruct_pick(["botName", "botAlias", "userId"]),
      ),
      payload: Schemas_PostTextRequest.mapFields(
        FxStruct_pick([
          "requestAttributes",
          "inputText",
          "sessionAttributes",
          "activeContexts",
        ]),
      ),
    },
    input: Schemas_PostTextRequest,
    output: Schemas_PostTextResponseContent,
    errors: [
      lexRuntimeServiceErrorBadGatewayException,
      lexRuntimeServiceErrorBadRequestException,
      lexRuntimeServiceErrorConflictException,
      lexRuntimeServiceErrorDependencyFailedException,
      lexRuntimeServiceErrorInternalFailureException,
      lexRuntimeServiceErrorLimitExceededException,
      lexRuntimeServiceErrorLoopDetectedException,
      lexRuntimeServiceErrorNotFoundException,
    ],
  }) as const;

const putSessionOperation = () =>
  ({
    name: "PutSession",
    method: "POST",
    path: "/bot/:botName/alias/:botAlias/user/:userId/session",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutSessionRequest.mapFields(
        FxStruct_pick(["botName", "botAlias", "userId"]),
      ),
      headers: Schemas_PutSessionRequest.mapFields(
        FxStruct_pick(["accept"]),
      ).pipe(
        FxSchema_encodeKeys({
          accept: "Accept",
        }),
      ),
      payload: Schemas_PutSessionRequest.mapFields(
        FxStruct_pick([
          "dialogAction",
          "recentIntentSummaryView",
          "sessionAttributes",
          "activeContexts",
        ]),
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
            "intentName",
            "slots",
            "sessionAttributes",
            "message",
            "encodedMessage",
            "messageFormat",
            "dialogState",
            "slotToElicit",
            "sessionId",
            "activeContexts",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            contentType: "content-type",
            intentName: "x-amz-lex-intent-name",
            slots: "x-amz-lex-slots",
            sessionAttributes: "x-amz-lex-session-attributes",
            message: "x-amz-lex-message",
            encodedMessage: "x-amz-lex-encoded-message",
            messageFormat: "x-amz-lex-message-format",
            dialogState: "x-amz-lex-dialog-state",
            slotToElicit: "x-amz-lex-slot-to-elicit",
            sessionId: "x-amz-lex-session-id",
            activeContexts: "x-amz-lex-active-contexts",
          }),
        ),
      ),
    ),
    errors: [
      lexRuntimeServiceErrorBadGatewayException,
      lexRuntimeServiceErrorBadRequestException,
      lexRuntimeServiceErrorConflictException,
      lexRuntimeServiceErrorDependencyFailedException,
      lexRuntimeServiceErrorInternalFailureException,
      lexRuntimeServiceErrorLimitExceededException,
      lexRuntimeServiceErrorNotAcceptableException,
      lexRuntimeServiceErrorNotFoundException,
    ],
  }) as const;

/** Removes session information for a specified bot, alias, and user ID. */
export const makeDeleteSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexRuntimeServiceService)(deleteSessionOperation()),
  );

/** Returns session information for a specified bot, alias, and user ID. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexRuntimeServiceService)(getSessionOperation()),
  );

/** Sends user input (text or speech) to Amazon Lex. Clients use this API to send text and audio requests to Amazon Lex at runtime. Amazon Lex interprets the user input using the machine learning model that it built for the bot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makePostContent = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(lexRuntimeServiceService)(
        postContentOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { audioStream: response.body }),
      ),
    ),
  );

/** Sends user input to Amazon Lex. Client applications can use this API to send requests to Amazon Lex at runtime. Amazon Lex then interprets the user input using the machine learning model it built for the bot. */
export const makePostText = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexRuntimeServiceService)(postTextOperation()),
  );

/** Creates a new session or modifies an existing session with an Amazon Lex bot. Use this operation to enable your application to set the state of the bot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
export const makePutSession = () =>
  FxEffect_map(AwsClient, (aws) =>
    FxFunction_flow(
      aws.bindStreamingOperation(lexRuntimeServiceService)(
        putSessionOperation(),
      ),
      FxEffect_map((response) =>
        FxStruct_assign(response.headers, { audioStream: response.body }),
      ),
    ),
  );

/** The makeLexRuntimeServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLexRuntimeServiceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lexRuntimeServiceService);
    const bindStreamingOperation = aws.bindStreamingOperation(
      lexRuntimeServiceService,
    );
    return {
      /** Removes session information for a specified bot, alias, and user ID. */
      deleteSession: bindOperation(deleteSessionOperation()),
      /** Returns session information for a specified bot, alias, and user ID. */
      getSession: bindOperation(getSessionOperation()),
      /** Sends user input (text or speech) to Amazon Lex. Clients use this API to send text and audio requests to Amazon Lex at runtime. Amazon Lex interprets the user input using the machine learning model that it built for the bot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      postContent: FxFunction_flow(
        bindStreamingOperation(postContentOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { audioStream: response.body }),
        ),
      ),
      /** Sends user input to Amazon Lex. Client applications can use this API to send requests to Amazon Lex at runtime. Amazon Lex then interprets the user input using the machine learning model it built for the bot. */
      postText: bindOperation(postTextOperation()),
      /** Creates a new session or modifies an existing session with an Amazon Lex bot. Use this operation to enable your application to set the state of the bot. Keep the Effect scope open while you read the body. You can inspect the headers first. Closing the scope releases the response even if you leave the body unread. */
      putSession: FxFunction_flow(
        bindStreamingOperation(putSessionOperation()),
        FxEffect_map((response) =>
          FxStruct_assign(response.headers, { audioStream: response.body }),
        ),
      ),
    };
  },
);
