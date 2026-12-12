import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  CancelParticipantAuthenticationRequest as Schemas_CancelParticipantAuthenticationRequest,
  CompleteAttachmentUploadRequest as Schemas_CompleteAttachmentUploadRequest,
  ConflictException as Schemas_ConflictException,
  CreateParticipantConnectionRequest as Schemas_CreateParticipantConnectionRequest,
  CreateParticipantConnectionResponseContent as Schemas_CreateParticipantConnectionResponseContent,
  DescribeViewRequest as Schemas_DescribeViewRequest,
  DescribeViewResponseContent as Schemas_DescribeViewResponseContent,
  DisconnectParticipantRequest as Schemas_DisconnectParticipantRequest,
  GetAttachmentRequest as Schemas_GetAttachmentRequest,
  GetAttachmentResponseContent as Schemas_GetAttachmentResponseContent,
  GetAuthenticationUrlRequest as Schemas_GetAuthenticationUrlRequest,
  GetAuthenticationUrlResponseContent as Schemas_GetAuthenticationUrlResponseContent,
  GetTranscriptRequest as Schemas_GetTranscriptRequest,
  GetTranscriptResponseContent as Schemas_GetTranscriptResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendEventRequest as Schemas_SendEventRequest,
  SendEventResponseContent as Schemas_SendEventResponseContent,
  SendMessageRequest as Schemas_SendMessageRequest,
  SendMessageResponseContent as Schemas_SendMessageResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartAttachmentUploadRequest as Schemas_StartAttachmentUploadRequest,
  StartAttachmentUploadResponseContent as Schemas_StartAttachmentUploadResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const connectParticipantService: AwsServiceDefinition = {
  service:
    "com.amazonaws.connectparticipant#AmazonConnectParticipantServiceLambda",
  version: "2018-09-07",
  protocol: "restJson1",
  signingName: "execute-api",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://participant.connect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://participant.connect.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://participant.connect.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://participant.connect.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://participant.connect.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://participant.connect.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://participant.connect-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://participant.connect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://participant.connect-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://participant.connect-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://participant.connect-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://participant.connect-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://participant.connect-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://participant.connect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://participant.connect.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://participant.connect.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://participant.connect.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://participant.connect.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://participant.connect.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://participant.connect-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://participant.connect-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://participant.connect-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://participant.connect-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://participant.connect-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://participant.connect-fips.{region}.api.amazonwebservices.eu",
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

const connectParticipantErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const connectParticipantErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const connectParticipantErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const connectParticipantErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const connectParticipantErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const connectParticipantErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const connectParticipantErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const cancelParticipantAuthenticationOperation = () =>
  ({
    name: "CancelParticipantAuthentication",
    method: "POST",
    path: "/participant/cancel-authentication",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CancelParticipantAuthenticationRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_CancelParticipantAuthenticationRequest.mapFields(
        FxStruct_pick(["SessionId"]),
      ),
    },
    input: Schemas_CancelParticipantAuthenticationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const completeAttachmentUploadOperation = () =>
  ({
    name: "CompleteAttachmentUpload",
    method: "POST",
    path: "/participant/complete-attachment-upload",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CompleteAttachmentUploadRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_CompleteAttachmentUploadRequest.mapFields(
        FxStruct_pick(["AttachmentIds", "ClientToken"]),
      ),
    },
    input: Schemas_CompleteAttachmentUploadRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorConflictException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorServiceQuotaExceededException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const createParticipantConnectionOperation = () =>
  ({
    name: "CreateParticipantConnection",
    method: "POST",
    path: "/participant/connection",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_CreateParticipantConnectionRequest.mapFields(
        FxStruct_pick(["ParticipantToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ParticipantToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_CreateParticipantConnectionRequest.mapFields(
        FxStruct_pick(["Type", "ConnectParticipant"]),
      ),
    },
    input: Schemas_CreateParticipantConnectionRequest,
    output: Schemas_CreateParticipantConnectionResponseContent,
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const describeViewOperation = () =>
  ({
    name: "DescribeView",
    method: "GET",
    path: "/participant/views/:ViewToken",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeViewRequest.mapFields(
        FxStruct_pick(["ViewToken"]),
      ),
      headers: Schemas_DescribeViewRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
    },
    input: Schemas_DescribeViewRequest,
    output: Schemas_DescribeViewResponseContent,
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorResourceNotFoundException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const disconnectParticipantOperation = () =>
  ({
    name: "DisconnectParticipant",
    method: "POST",
    path: "/participant/disconnect",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_DisconnectParticipantRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_DisconnectParticipantRequest.mapFields(
        FxStruct_pick(["ClientToken"]),
      ),
    },
    input: Schemas_DisconnectParticipantRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const getAttachmentOperation = () =>
  ({
    name: "GetAttachment",
    method: "POST",
    path: "/participant/attachment",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetAttachmentRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_GetAttachmentRequest.mapFields(
        FxStruct_pick([
          "UrlExpiryInSeconds",
          "UrlContentDisposition",
          "AttachmentId",
        ]),
      ),
    },
    input: Schemas_GetAttachmentRequest,
    output: Schemas_GetAttachmentResponseContent,
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const getAuthenticationUrlOperation = () =>
  ({
    name: "GetAuthenticationUrl",
    method: "POST",
    path: "/participant/authentication-url",
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetAuthenticationUrlRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_GetAuthenticationUrlRequest.mapFields(
        FxStruct_pick(["RedirectUri", "SessionId"]),
      ),
    },
    input: Schemas_GetAuthenticationUrlRequest,
    output: Schemas_GetAuthenticationUrlResponseContent,
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const getTranscriptOperation = () =>
  ({
    name: "GetTranscript",
    method: "POST",
    path: "/participant/transcript",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_GetTranscriptRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_GetTranscriptRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "ScanDirection",
          "MaxResults",
          "SortOrder",
          "ContactId",
          "StartPosition",
        ]),
      ),
    },
    input: Schemas_GetTranscriptRequest,
    output: Schemas_GetTranscriptResponseContent,
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const sendEventOperation = () =>
  ({
    name: "SendEvent",
    method: "POST",
    path: "/participant/event",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_SendEventRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_SendEventRequest.mapFields(
        FxStruct_pick(["ContentType", "Content", "ClientToken"]),
      ),
    },
    input: Schemas_SendEventRequest,
    output: Schemas_SendEventResponseContent,
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorConflictException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const sendMessageOperation = () =>
  ({
    name: "SendMessage",
    method: "POST",
    path: "/participant/message",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_SendMessageRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_SendMessageRequest.mapFields(
        FxStruct_pick(["ContentType", "Content", "ClientToken"]),
      ),
    },
    input: Schemas_SendMessageRequest,
    output: Schemas_SendMessageResponseContent,
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

const startAttachmentUploadOperation = () =>
  ({
    name: "StartAttachmentUpload",
    method: "POST",
    path: "/participant/start-attachment-upload",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      headers: Schemas_StartAttachmentUploadRequest.mapFields(
        FxStruct_pick(["ConnectionToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          ConnectionToken: "X-Amz-Bearer",
        }),
      ),
      payload: Schemas_StartAttachmentUploadRequest.mapFields(
        FxStruct_pick([
          "AttachmentSizeInBytes",
          "ContentType",
          "AttachmentName",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_StartAttachmentUploadRequest,
    output: Schemas_StartAttachmentUploadResponseContent,
    errors: [
      connectParticipantErrorAccessDeniedException,
      connectParticipantErrorInternalServerException,
      connectParticipantErrorServiceQuotaExceededException,
      connectParticipantErrorThrottlingException,
      connectParticipantErrorValidationException,
    ],
  }) as const;

/** Cancels the authentication session. The opted out branch of the Authenticate Customer flow block will be taken. Success means AWS accepted the request. */
export const makeCancelParticipantAuthentication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(
      cancelParticipantAuthenticationOperation(),
    ),
  );

/** Allows you to confirm that the attachment has been uploaded using the pre-signed URL provided in StartAttachmentUpload API. A conflict exception is thrown when an attachment with that identifier is already being uploaded. Success means AWS accepted the request. */
export const makeCompleteAttachmentUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(
      completeAttachmentUploadOperation(),
    ),
  );

/** Creates the participant's connection. */
export const makeCreateParticipantConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(
      createParticipantConnectionOperation(),
    ),
  );

/** Retrieves the view for the specified view token. */
export const makeDescribeView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(describeViewOperation()),
  );

/** Disconnects a participant. Success means AWS accepted the request. */
export const makeDisconnectParticipant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(
      disconnectParticipantOperation(),
    ),
  );

/** Provides a pre-signed URL for download of a completed attachment. This is an asynchronous API for use with active contacts. */
export const makeGetAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(getAttachmentOperation()),
  );

/** Retrieves the AuthenticationUrl for the current authentication session for the AuthenticateCustomer flow block. */
export const makeGetAuthenticationUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(
      getAuthenticationUrlOperation(),
    ),
  );

/** Retrieves a transcript of the session, including details about any attachments. For information about accessing past chat contact transcripts for a persistent chat, see Enable persistent chat. This call returns one page. Use getTranscriptPages to read subsequent pages. */
export const makeGetTranscript = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(getTranscriptOperation()),
  );

/** The application/vnd.amazonaws.connect.event.connection.acknowledged ContentType is no longer maintained since December 31, 2024. This event has been migrated to the CreateParticipantConnection API using the ConnectParticipant field. */
export const makeSendEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(sendEventOperation()),
  );

/** Sends a message. */
export const makeSendMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(sendMessageOperation()),
  );

/** Provides a pre-signed Amazon S3 URL in response for uploading the file directly to S3. */
export const makeStartAttachmentUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectParticipantService)(
      startAttachmentUploadOperation(),
    ),
  );

/** The makeConnectParticipantClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectParticipantClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(connectParticipantService);
    const bindOperationPages = aws.bindOperationPages(
      connectParticipantService,
    );
    const getTranscriptOperationDefinition = getTranscriptOperation();
    return {
      /** Cancels the authentication session. The opted out branch of the Authenticate Customer flow block will be taken. Success means AWS accepted the request. */
      cancelParticipantAuthentication: bindOperation(
        cancelParticipantAuthenticationOperation(),
      ),
      /** Allows you to confirm that the attachment has been uploaded using the pre-signed URL provided in StartAttachmentUpload API. A conflict exception is thrown when an attachment with that identifier is already being uploaded. Success means AWS accepted the request. */
      completeAttachmentUpload: bindOperation(
        completeAttachmentUploadOperation(),
      ),
      /** Creates the participant's connection. */
      createParticipantConnection: bindOperation(
        createParticipantConnectionOperation(),
      ),
      /** Retrieves the view for the specified view token. */
      describeView: bindOperation(describeViewOperation()),
      /** Disconnects a participant. Success means AWS accepted the request. */
      disconnectParticipant: bindOperation(disconnectParticipantOperation()),
      /** Provides a pre-signed URL for download of a completed attachment. This is an asynchronous API for use with active contacts. */
      getAttachment: bindOperation(getAttachmentOperation()),
      /** Retrieves the AuthenticationUrl for the current authentication session for the AuthenticateCustomer flow block. */
      getAuthenticationUrl: bindOperation(getAuthenticationUrlOperation()),
      /** Retrieves a transcript of the session, including details about any attachments. For information about accessing past chat contact transcripts for a persistent chat, see Enable persistent chat. This call returns one page. Use getTranscriptPages to read subsequent pages. */
      getTranscript: bindOperation(getTranscriptOperationDefinition),
      /** The application/vnd.amazonaws.connect.event.connection.acknowledged ContentType is no longer maintained since December 31, 2024. This event has been migrated to the CreateParticipantConnection API using the ConnectParticipant field. */
      sendEvent: bindOperation(sendEventOperation()),
      /** Sends a message. */
      sendMessage: bindOperation(sendMessageOperation()),
      /** Provides a pre-signed Amazon S3 URL in response for uploading the file directly to S3. */
      startAttachmentUpload: bindOperation(startAttachmentUploadOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getTranscriptPages: bindOperationPages(getTranscriptOperationDefinition),
    };
  },
);
