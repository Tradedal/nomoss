import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateChatTokenRequest,
  CreateChatTokenResponseContent,
  CreateLoggingConfigurationRequest,
  CreateLoggingConfigurationResponseContent,
  CreateRoomRequest,
  CreateRoomResponseContent,
  DeleteLoggingConfigurationRequest,
  DeleteMessageRequest,
  DeleteMessageResponseContent,
  DeleteRoomRequest,
  DisconnectUserRequest,
  GetLoggingConfigurationRequest,
  GetLoggingConfigurationResponseContent,
  GetRoomRequest,
  GetRoomResponseContent,
  InternalServerException,
  ListLoggingConfigurationsRequest,
  ListLoggingConfigurationsResponseContent,
  ListRoomsRequest,
  ListRoomsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  PendingVerification,
  ResourceNotFoundException,
  SendEventRequest,
  SendEventResponseContent,
  ServiceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateLoggingConfigurationRequest,
  UpdateLoggingConfigurationResponseContent,
  UpdateRoomRequest,
  UpdateRoomResponseContent,
  ValidationException,
} from "./schemas.js";

export const ivsChatService: AwsServiceDefinition = {
  service: "com.amazonaws.ivschat#AmazonInteractiveVideoServiceChat",
  version: "2020-07-14",
  protocol: "restJson1",
  signingName: "ivschat",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivschat.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivschat.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivschat.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivschat.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivschat.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivschat.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivschat-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivschat-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivschat-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivschat-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivschat-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivschat-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivschat.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivschat.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivschat.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivschat.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivschat.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivschat.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivschat-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivschat-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivschat-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivschat-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivschat-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivschat-fips.{region}.api.amazonwebservices.eu",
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

const ivsChatErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const ivsChatErrorPendingVerification = {
  name: "PendingVerification",
  retryable: null,
  schema: PendingVerification,
};

const ivsChatErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const ivsChatErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const ivsChatErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const ivsChatErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const ivsChatErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const ivsChatErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const createChatTokenOperation = () =>
  ({
    name: "CreateChatToken",
    method: "POST",
    path: "/CreateChatToken",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateChatTokenRequest.mapFields(
        pick([
          "roomIdentifier",
          "sessionDurationInMinutes",
          "capabilities",
          "attributes",
          "userId",
        ]),
      ),
    },
    input: CreateChatTokenRequest,
    output: CreateChatTokenResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const createLoggingConfigurationOperation = () =>
  ({
    name: "CreateLoggingConfiguration",
    method: "POST",
    path: "/CreateLoggingConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateLoggingConfigurationRequest.mapFields(
        pick(["destinationConfiguration", "name", "tags"]),
      ),
    },
    input: CreateLoggingConfigurationRequest,
    output: CreateLoggingConfigurationResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorConflictException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorServiceQuotaExceededException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const createRoomOperation = () =>
  ({
    name: "CreateRoom",
    method: "POST",
    path: "/CreateRoom",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateRoomRequest.mapFields(
        pick([
          "maximumMessageRatePerSecond",
          "messageReviewHandler",
          "name",
          "loggingConfigurationIdentifiers",
          "maximumMessageLength",
          "tags",
        ]),
      ),
    },
    input: CreateRoomRequest,
    output: CreateRoomResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorConflictException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorServiceQuotaExceededException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const deleteLoggingConfigurationOperation = () =>
  ({
    name: "DeleteLoggingConfiguration",
    method: "POST",
    path: "/DeleteLoggingConfiguration",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteLoggingConfigurationRequest.mapFields(
        pick(["identifier"]),
      ),
    },
    input: DeleteLoggingConfigurationRequest,
    output: Empty(204),
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorConflictException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const deleteMessageOperation = () =>
  ({
    name: "DeleteMessage",
    method: "POST",
    path: "/DeleteMessage",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteMessageRequest.mapFields(
        pick(["roomIdentifier", "reason", "id"]),
      ),
    },
    input: DeleteMessageRequest,
    output: DeleteMessageResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorThrottlingException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const deleteRoomOperation = () =>
  ({
    name: "DeleteRoom",
    method: "POST",
    path: "/DeleteRoom",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteRoomRequest.mapFields(pick(["identifier"])),
    },
    input: DeleteRoomRequest,
    output: Empty(204),
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const disconnectUserOperation = () =>
  ({
    name: "DisconnectUser",
    method: "POST",
    path: "/DisconnectUser",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisconnectUserRequest.mapFields(
        pick(["roomIdentifier", "reason", "userId"]),
      ),
    },
    input: DisconnectUserRequest,
    output: Empty(200),
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorThrottlingException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const getLoggingConfigurationOperation = () =>
  ({
    name: "GetLoggingConfiguration",
    method: "POST",
    path: "/GetLoggingConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetLoggingConfigurationRequest.mapFields(pick(["identifier"])),
    },
    input: GetLoggingConfigurationRequest,
    output: GetLoggingConfigurationResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const getRoomOperation = () =>
  ({
    name: "GetRoom",
    method: "POST",
    path: "/GetRoom",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetRoomRequest.mapFields(pick(["identifier"])),
    },
    input: GetRoomRequest,
    output: GetRoomResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const listLoggingConfigurationsOperation = () =>
  ({
    name: "ListLoggingConfigurations",
    method: "POST",
    path: "/ListLoggingConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListLoggingConfigurationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListLoggingConfigurationsRequest,
    output: ListLoggingConfigurationsResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const listRoomsOperation = () =>
  ({
    name: "ListRooms",
    method: "POST",
    path: "/ListRooms",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListRoomsRequest.mapFields(
        pick([
          "nextToken",
          "maxResults",
          "loggingConfigurationIdentifier",
          "name",
          "messageReviewHandlerUri",
        ]),
      ),
    },
    input: ListRoomsRequest,
    output: ListRoomsResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      ivsChatErrorInternalServerException,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const sendEventOperation = () =>
  ({
    name: "SendEvent",
    method: "POST",
    path: "/SendEvent",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SendEventRequest.mapFields(
        pick(["roomIdentifier", "eventName", "attributes"]),
      ),
    },
    input: SendEventRequest,
    output: SendEventResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorThrottlingException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      ivsChatErrorInternalServerException,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      ivsChatErrorInternalServerException,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const updateLoggingConfigurationOperation = () =>
  ({
    name: "UpdateLoggingConfiguration",
    method: "POST",
    path: "/UpdateLoggingConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateLoggingConfigurationRequest.mapFields(
        pick(["identifier", "destinationConfiguration", "name"]),
      ),
    },
    input: UpdateLoggingConfigurationRequest,
    output: UpdateLoggingConfigurationResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorConflictException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

const updateRoomOperation = () =>
  ({
    name: "UpdateRoom",
    method: "POST",
    path: "/UpdateRoom",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateRoomRequest.mapFields(
        pick([
          "identifier",
          "maximumMessageRatePerSecond",
          "messageReviewHandler",
          "name",
          "loggingConfigurationIdentifiers",
          "maximumMessageLength",
        ]),
      ),
    },
    input: UpdateRoomRequest,
    output: UpdateRoomResponseContent,
    errors: [
      ivsChatErrorAccessDeniedException,
      ivsChatErrorPendingVerification,
      ivsChatErrorResourceNotFoundException,
      ivsChatErrorValidationException,
    ],
  }) as const;

/** Creates an encrypted token that is used by a chat participant to establish an individual WebSocket chat connection to a room. When the token is used to connect to chat, the connection is valid for the session duration specified in the request. The token becomes invalid at the token-expiration timestamp included in the response. */
export const makeCreateChatToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(createChatTokenOperation()),
  );

/** Creates a logging configuration that allows clients to store and record sent messages. */
export const makeCreateLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(createLoggingConfigurationOperation()),
  );

/** Creates a room that allows clients to connect and pass messages. */
export const makeCreateRoom = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(createRoomOperation()),
  );

/** Deletes the specified logging configuration. Success means AWS accepted the request. */
export const makeDeleteLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(deleteLoggingConfigurationOperation()),
  );

/** Sends an event to a specific room which directs clients to delete a specific message; that is, unrender it from view and delete it from the client’s chat history. This event’s EventName is aws:DELETE_MESSAGE. This replicates the DeleteMessage WebSocket operation in the Amazon IVS Chat Messaging API. */
export const makeDeleteMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(deleteMessageOperation()),
  );

/** Deletes the specified room. Success means AWS accepted the request. */
export const makeDeleteRoom = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(deleteRoomOperation()),
  );

/** Disconnects all connections using a specified user ID from a room. This replicates the DisconnectUser WebSocket operation in the Amazon IVS Chat Messaging API. Success means AWS accepted the request. */
export const makeDisconnectUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(disconnectUserOperation()),
  );

/** Gets the specified logging configuration. */
export const makeGetLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(getLoggingConfigurationOperation()),
  );

/** Gets the specified room. */
export const makeGetRoom = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(getRoomOperation()),
  );

/** Gets summary information about all your logging configurations in the AWS region where the API request is processed. This call returns one page. Use listLoggingConfigurationsPages to read subsequent pages. */
export const makeListLoggingConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(listLoggingConfigurationsOperation()),
  );

/** Gets summary information about all your rooms in the AWS region where the API request is processed. Results are sorted in descending order of updateTime. This call returns one page. Use listRoomsPages to read subsequent pages. */
export const makeListRooms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(listRoomsOperation()),
  );

/** Gets information about AWS tags for the specified ARN. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(listTagsForResourceOperation()),
  );

/** Sends an event to a room. Use this within your application’s business logic to send events to clients of a room; e.g., to notify clients to change the way the chat UI is rendered. */
export const makeSendEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(sendEventOperation()),
  );

/** Adds or updates tags for the AWS resource with the specified ARN. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(tagResourceOperation()),
  );

/** Removes tags from the resource with the specified ARN. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(untagResourceOperation()),
  );

/** Updates a specified logging configuration. */
export const makeUpdateLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(updateLoggingConfigurationOperation()),
  );

/** Updates a room’s configuration. */
export const makeUpdateRoom = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsChatService)(updateRoomOperation()),
  );

/** The makeIVSChatClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIVSChatClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ivsChatService);
  const bindOperationPages = aws.bindOperationPages(ivsChatService);
  const listLoggingConfigurationsOperationDefinition =
    listLoggingConfigurationsOperation();
  const listRoomsOperationDefinition = listRoomsOperation();
  return {
    /** Creates an encrypted token that is used by a chat participant to establish an individual WebSocket chat connection to a room. When the token is used to connect to chat, the connection is valid for the session duration specified in the request. The token becomes invalid at the token-expiration timestamp included in the response. */
    createChatToken: bindOperation(createChatTokenOperation()),
    /** Creates a logging configuration that allows clients to store and record sent messages. */
    createLoggingConfiguration: bindOperation(
      createLoggingConfigurationOperation(),
    ),
    /** Creates a room that allows clients to connect and pass messages. */
    createRoom: bindOperation(createRoomOperation()),
    /** Deletes the specified logging configuration. Success means AWS accepted the request. */
    deleteLoggingConfiguration: bindOperation(
      deleteLoggingConfigurationOperation(),
    ),
    /** Sends an event to a specific room which directs clients to delete a specific message; that is, unrender it from view and delete it from the client’s chat history. This event’s EventName is aws:DELETE_MESSAGE. This replicates the DeleteMessage WebSocket operation in the Amazon IVS Chat Messaging API. */
    deleteMessage: bindOperation(deleteMessageOperation()),
    /** Deletes the specified room. Success means AWS accepted the request. */
    deleteRoom: bindOperation(deleteRoomOperation()),
    /** Disconnects all connections using a specified user ID from a room. This replicates the DisconnectUser WebSocket operation in the Amazon IVS Chat Messaging API. Success means AWS accepted the request. */
    disconnectUser: bindOperation(disconnectUserOperation()),
    /** Gets the specified logging configuration. */
    getLoggingConfiguration: bindOperation(getLoggingConfigurationOperation()),
    /** Gets the specified room. */
    getRoom: bindOperation(getRoomOperation()),
    /** Gets summary information about all your logging configurations in the AWS region where the API request is processed. This call returns one page. Use listLoggingConfigurationsPages to read subsequent pages. */
    listLoggingConfigurations: bindOperation(
      listLoggingConfigurationsOperationDefinition,
    ),
    /** Gets summary information about all your rooms in the AWS region where the API request is processed. Results are sorted in descending order of updateTime. This call returns one page. Use listRoomsPages to read subsequent pages. */
    listRooms: bindOperation(listRoomsOperationDefinition),
    /** Gets information about AWS tags for the specified ARN. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Sends an event to a room. Use this within your application’s business logic to send events to clients of a room; e.g., to notify clients to change the way the chat UI is rendered. */
    sendEvent: bindOperation(sendEventOperation()),
    /** Adds or updates tags for the AWS resource with the specified ARN. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from the resource with the specified ARN. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates a specified logging configuration. */
    updateLoggingConfiguration: bindOperation(
      updateLoggingConfigurationOperation(),
    ),
    /** Updates a room’s configuration. */
    updateRoom: bindOperation(updateRoomOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLoggingConfigurationsPages: bindOperationPages(
      listLoggingConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoomsPages: bindOperationPages(listRoomsOperationDefinition),
  };
});
