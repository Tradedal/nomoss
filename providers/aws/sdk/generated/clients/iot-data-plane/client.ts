import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
  awsHttpBlobRequest,
  awsHttpRequiredBlobBody,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  Empty as HttpApiSchema_Empty,
  encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders,
} from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  ConflictException as Schemas_ConflictException,
  DeleteConnectionRequest as Schemas_DeleteConnectionRequest,
  DeleteThingShadowRequest as Schemas_DeleteThingShadowRequest,
  DeleteThingShadowResponse as Schemas_DeleteThingShadowResponse,
  ForbiddenException as Schemas_ForbiddenException,
  GatewayTimeoutException as Schemas_GatewayTimeoutException,
  GetConnectionRequest as Schemas_GetConnectionRequest,
  GetConnectionResponseContent as Schemas_GetConnectionResponseContent,
  GetRetainedMessageRequest as Schemas_GetRetainedMessageRequest,
  GetRetainedMessageResponseContent as Schemas_GetRetainedMessageResponseContent,
  GetThingShadowRequest as Schemas_GetThingShadowRequest,
  GetThingShadowResponse as Schemas_GetThingShadowResponse,
  InternalFailureException as Schemas_InternalFailureException,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListNamedShadowsForThingRequest as Schemas_ListNamedShadowsForThingRequest,
  ListNamedShadowsForThingResponseContent as Schemas_ListNamedShadowsForThingResponseContent,
  ListRetainedMessagesRequest as Schemas_ListRetainedMessagesRequest,
  ListRetainedMessagesResponseContent as Schemas_ListRetainedMessagesResponseContent,
  ListSubscriptionsRequest as Schemas_ListSubscriptionsRequest,
  ListSubscriptionsResponseContent as Schemas_ListSubscriptionsResponseContent,
  MethodNotAllowedException as Schemas_MethodNotAllowedException,
  PublishRequest as Schemas_PublishRequest,
  RequestEntityTooLargeException as Schemas_RequestEntityTooLargeException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendDirectMessageRequest as Schemas_SendDirectMessageRequest,
  SendDirectMessageResponseContent as Schemas_SendDirectMessageResponseContent,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UnsupportedDocumentEncodingException as Schemas_UnsupportedDocumentEncodingException,
  UpdateThingShadowRequest as Schemas_UpdateThingShadowRequest,
  UpdateThingShadowResponse as Schemas_UpdateThingShadowResponse,
} from "./schemas.js";

export const ioTDataPlaneService: AwsServiceDefinition = {
  service: "com.amazonaws.iotdataplane#IotMoonrakerService",
  version: "2015-05-28",
  protocol: "restJson1",
  signingName: "iotdata",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data-ats.iot.{region}.amazonaws.com",
      },
      {
        locations: ["cn-north-1"],
        url: "https://data.ats.iot.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-cn"],
        url: "https://data-ats.iot.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data-ats.iot.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data-ats.iot.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data-ats.iot.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data-ats.iot.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://data-ats.iot-fips.{region}.amazonaws.com",
      },
      {
        locations: [
          "ca-central-1",
          "us-east-1",
          "us-east-2",
          "us-west-1",
          "us-west-2",
          "aws-us-gov",
        ],
        url: "https://data.iot-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://data-ats.iot-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data-ats.iot-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data-ats.iot-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data-ats.iot-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data-ats.iot-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data-ats.iot.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data-ats.iot.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data-ats.iot.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data-ats.iot.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data-ats.iot.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data-ats.iot.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://data-ats.iot-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://data-ats.iot-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://data-ats.iot-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://data-ats.iot-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://data-ats.iot-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://data-ats.iot-fips.{region}.api.amazonwebservices.eu",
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

const ioTDataPlaneErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const ioTDataPlaneErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const ioTDataPlaneErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const ioTDataPlaneErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTDataPlaneErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ioTDataPlaneErrorMethodNotAllowedException = {
  name: "MethodNotAllowedException",
  retryable: null,
  schema: Schemas_MethodNotAllowedException,
};

const ioTDataPlaneErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const ioTDataPlaneErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const ioTDataPlaneErrorUnsupportedDocumentEncodingException = {
  name: "UnsupportedDocumentEncodingException",
  retryable: null,
  schema: Schemas_UnsupportedDocumentEncodingException,
};

const ioTDataPlaneErrorGatewayTimeoutException = {
  name: "GatewayTimeoutException",
  retryable: null,
  schema: Schemas_GatewayTimeoutException,
};

const ioTDataPlaneErrorRequestEntityTooLargeException = {
  name: "RequestEntityTooLargeException",
  retryable: null,
  schema: Schemas_RequestEntityTooLargeException,
};

const ioTDataPlaneErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "DELETE",
    path: "/connections/:clientId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectionRequest.mapFields(
        FxStruct_pick(["clientId"]),
      ),
      query: Schemas_DeleteConnectionRequest.mapFields(
        FxStruct_pick(["preventWillMessage", "cleanSession"]),
      ),
    },
    input: Schemas_DeleteConnectionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTDataPlaneErrorForbiddenException,
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorResourceNotFoundException,
      ioTDataPlaneErrorThrottlingException,
    ],
  }) as const;

const deleteThingShadowOperation = () =>
  ({
    name: "DeleteThingShadow",
    method: "DELETE",
    path: "/things/:thingName/shadow",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteThingShadowRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_DeleteThingShadowRequest.mapFields(
        FxStruct_pick(["shadowName"]),
      ).pipe(
        FxSchema_encodeKeys({
          shadowName: "name",
        }),
      ),
    },
    input: Schemas_DeleteThingShadowRequest,
    output: Schemas_DeleteThingShadowResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpRequiredBlobBody("payload", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["payload"]),
            headers: FxStruct_renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorMethodNotAllowedException,
      ioTDataPlaneErrorResourceNotFoundException,
      ioTDataPlaneErrorServiceUnavailableException,
      ioTDataPlaneErrorThrottlingException,
      ioTDataPlaneErrorUnauthorizedException,
      ioTDataPlaneErrorUnsupportedDocumentEncodingException,
    ],
  }) as const;

const getConnectionOperation = () =>
  ({
    name: "GetConnection",
    method: "GET",
    path: "/connections/:clientId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectionRequest.mapFields(
        FxStruct_pick(["clientId"]),
      ),
      query: Schemas_GetConnectionRequest.mapFields(
        FxStruct_pick(["includeSocketInformation"]),
      ),
    },
    input: Schemas_GetConnectionRequest,
    output: Schemas_GetConnectionResponseContent,
    errors: [
      ioTDataPlaneErrorForbiddenException,
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorResourceNotFoundException,
      ioTDataPlaneErrorThrottlingException,
    ],
  }) as const;

const getRetainedMessageOperation = () =>
  ({
    name: "GetRetainedMessage",
    method: "GET",
    path: "/retainedMessage/:topic",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRetainedMessageRequest.mapFields(
        FxStruct_pick(["topic"]),
      ),
    },
    input: Schemas_GetRetainedMessageRequest,
    output: Schemas_GetRetainedMessageResponseContent,
    errors: [
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorMethodNotAllowedException,
      ioTDataPlaneErrorResourceNotFoundException,
      ioTDataPlaneErrorServiceUnavailableException,
      ioTDataPlaneErrorThrottlingException,
      ioTDataPlaneErrorUnauthorizedException,
    ],
  }) as const;

const getThingShadowOperation = () =>
  ({
    name: "GetThingShadow",
    method: "GET",
    path: "/things/:thingName/shadow",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetThingShadowRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_GetThingShadowRequest.mapFields(
        FxStruct_pick(["shadowName"]),
      ).pipe(
        FxSchema_encodeKeys({
          shadowName: "name",
        }),
      ),
    },
    input: Schemas_GetThingShadowRequest,
    output: Schemas_GetThingShadowResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("payload", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["payload"]),
            headers: FxStruct_renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorMethodNotAllowedException,
      ioTDataPlaneErrorResourceNotFoundException,
      ioTDataPlaneErrorServiceUnavailableException,
      ioTDataPlaneErrorThrottlingException,
      ioTDataPlaneErrorUnauthorizedException,
      ioTDataPlaneErrorUnsupportedDocumentEncodingException,
    ],
  }) as const;

const listNamedShadowsForThingOperation = () =>
  ({
    name: "ListNamedShadowsForThing",
    method: "GET",
    path: "/api/things/shadow/ListNamedShadowsForThing/:thingName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListNamedShadowsForThingRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_ListNamedShadowsForThingRequest.mapFields(
        FxStruct_pick(["nextToken", "pageSize"]),
      ),
    },
    input: Schemas_ListNamedShadowsForThingRequest,
    output: Schemas_ListNamedShadowsForThingResponseContent,
    errors: [
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorMethodNotAllowedException,
      ioTDataPlaneErrorResourceNotFoundException,
      ioTDataPlaneErrorServiceUnavailableException,
      ioTDataPlaneErrorThrottlingException,
      ioTDataPlaneErrorUnauthorizedException,
    ],
  }) as const;

const listRetainedMessagesOperation = () =>
  ({
    name: "ListRetainedMessages",
    method: "GET",
    path: "/retainedMessage",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRetainedMessagesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListRetainedMessagesRequest,
    output: Schemas_ListRetainedMessagesResponseContent,
    errors: [
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorMethodNotAllowedException,
      ioTDataPlaneErrorServiceUnavailableException,
      ioTDataPlaneErrorThrottlingException,
      ioTDataPlaneErrorUnauthorizedException,
    ],
  }) as const;

const listSubscriptionsOperation = () =>
  ({
    name: "ListSubscriptions",
    method: "GET",
    path: "/connections/:clientId/subscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSubscriptionsRequest.mapFields(
        FxStruct_pick(["clientId"]),
      ),
      query: Schemas_ListSubscriptionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSubscriptionsRequest,
    output: Schemas_ListSubscriptionsResponseContent,
    errors: [
      ioTDataPlaneErrorForbiddenException,
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorResourceNotFoundException,
      ioTDataPlaneErrorThrottlingException,
    ],
  }) as const;

const publishOperation = () =>
  ({
    name: "Publish",
    method: "POST",
    path: "/topics/:topic",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PublishRequest.mapFields(FxStruct_pick(["topic"])),
      query: Schemas_PublishRequest.mapFields(
        FxStruct_pick([
          "qos",
          "retain",
          "responseTopic",
          "contentType",
          "messageExpiry",
        ]),
      ),
      headers: Schemas_PublishRequest.mapFields(
        FxStruct_pick([
          "correlationData",
          "userProperties",
          "payloadFormatIndicator",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          correlationData: "x-amz-mqtt5-correlation-data",
          userProperties: "x-amz-mqtt5-user-properties",
          payloadFormatIndicator: "x-amz-mqtt5-payload-format-indicator",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_PublishRequest,
        (value) => value.payload,
        "application/octet-stream",
      ),
    },
    input: Schemas_PublishRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorMethodNotAllowedException,
      ioTDataPlaneErrorThrottlingException,
      ioTDataPlaneErrorUnauthorizedException,
    ],
  }) as const;

const sendDirectMessageOperation = () =>
  ({
    name: "SendDirectMessage",
    method: "POST",
    path: "/connections/:clientId/messages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendDirectMessageRequest.mapFields(
        FxStruct_pick(["clientId"]),
      ),
      query: Schemas_SendDirectMessageRequest.mapFields(
        FxStruct_pick([
          "topic",
          "responseTopic",
          "confirmation",
          "contentType",
          "timeout",
        ]),
      ),
      headers: Schemas_SendDirectMessageRequest.mapFields(
        FxStruct_pick([
          "correlationData",
          "userProperties",
          "payloadFormatIndicator",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          correlationData: "x-amz-mqtt5-correlation-data",
          userProperties: "x-amz-mqtt5-user-properties",
          payloadFormatIndicator: "x-amz-mqtt5-payload-format-indicator",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_SendDirectMessageRequest,
        (value) => value.payload,
        "application/octet-stream",
      ),
    },
    input: Schemas_SendDirectMessageRequest,
    output: Schemas_SendDirectMessageResponseContent,
    errors: [
      ioTDataPlaneErrorForbiddenException,
      ioTDataPlaneErrorGatewayTimeoutException,
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorRequestEntityTooLargeException,
      ioTDataPlaneErrorResourceNotFoundException,
      ioTDataPlaneErrorThrottlingException,
      ioTDataPlaneErrorUnauthorizedException,
    ],
  }) as const;

const updateThingShadowOperation = () =>
  ({
    name: "UpdateThingShadow",
    method: "POST",
    path: "/things/:thingName/shadow",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateThingShadowRequest.mapFields(
        FxStruct_pick(["thingName"]),
      ),
      query: Schemas_UpdateThingShadowRequest.mapFields(
        FxStruct_pick(["shadowName"]),
      ).pipe(
        FxSchema_encodeKeys({
          shadowName: "name",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_UpdateThingShadowRequest,
        (value) => value.payload,
        "application/octet-stream",
      ),
    },
    input: Schemas_UpdateThingShadowRequest,
    output: Schemas_UpdateThingShadowResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("payload", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["payload"]),
            headers: FxStruct_renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      ioTDataPlaneErrorConflictException,
      ioTDataPlaneErrorInternalFailureException,
      ioTDataPlaneErrorInvalidRequestException,
      ioTDataPlaneErrorMethodNotAllowedException,
      ioTDataPlaneErrorRequestEntityTooLargeException,
      ioTDataPlaneErrorServiceUnavailableException,
      ioTDataPlaneErrorThrottlingException,
      ioTDataPlaneErrorUnauthorizedException,
      ioTDataPlaneErrorUnsupportedDocumentEncodingException,
    ],
  }) as const;

/** Disconnects a connected MQTT client from Amazon Web Services IoT Core. When you disconnect a client, Amazon Web Services IoT Core closes the client's network connection and optionally cleans the session state. Success means AWS accepted the request. */
export const makeDeleteConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(deleteConnectionOperation()),
  );

/** Deletes the shadow for the specified thing. */
export const makeDeleteThingShadow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(deleteThingShadowOperation()),
  );

/** Retrieves connection information for the specified MQTT client. */
export const makeGetConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(getConnectionOperation()),
  );

/** Gets the details of a single retained message for the specified topic. */
export const makeGetRetainedMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(getRetainedMessageOperation()),
  );

/** Gets the shadow for the specified thing. */
export const makeGetThingShadow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(getThingShadowOperation()),
  );

/** Lists the shadows for the specified thing. */
export const makeListNamedShadowsForThing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(listNamedShadowsForThingOperation()),
  );

/** Lists summary information about the retained messages stored for the account. This call returns one page. Use listRetainedMessagesPages to read subsequent pages. */
export const makeListRetainedMessages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(listRetainedMessagesOperation()),
  );

/** Returns a list of all subscriptions for MQTT clients with active sessions, including offline clients with persistent sessions. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
export const makeListSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(listSubscriptionsOperation()),
  );

/** Publishes an MQTT message. Success means AWS accepted the request. */
export const makePublish = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(publishOperation()),
  );

/** Sends an MQTT message directly to a specific client identified by its client ID. */
export const makeSendDirectMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(sendDirectMessageOperation()),
  );

/** Updates the shadow for the specified thing. */
export const makeUpdateThingShadow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTDataPlaneService)(updateThingShadowOperation()),
  );

/** The makeIoTDataPlaneClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTDataPlaneClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ioTDataPlaneService);
    const bindOperationPages = aws.bindOperationPages(ioTDataPlaneService);
    const listRetainedMessagesOperationDefinition =
      listRetainedMessagesOperation();
    const listSubscriptionsOperationDefinition = listSubscriptionsOperation();
    return {
      /** Disconnects a connected MQTT client from Amazon Web Services IoT Core. When you disconnect a client, Amazon Web Services IoT Core closes the client's network connection and optionally cleans the session state. Success means AWS accepted the request. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** Deletes the shadow for the specified thing. */
      deleteThingShadow: bindOperation(deleteThingShadowOperation()),
      /** Retrieves connection information for the specified MQTT client. */
      getConnection: bindOperation(getConnectionOperation()),
      /** Gets the details of a single retained message for the specified topic. */
      getRetainedMessage: bindOperation(getRetainedMessageOperation()),
      /** Gets the shadow for the specified thing. */
      getThingShadow: bindOperation(getThingShadowOperation()),
      /** Lists the shadows for the specified thing. */
      listNamedShadowsForThing: bindOperation(
        listNamedShadowsForThingOperation(),
      ),
      /** Lists summary information about the retained messages stored for the account. This call returns one page. Use listRetainedMessagesPages to read subsequent pages. */
      listRetainedMessages: bindOperation(
        listRetainedMessagesOperationDefinition,
      ),
      /** Returns a list of all subscriptions for MQTT clients with active sessions, including offline clients with persistent sessions. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
      listSubscriptions: bindOperation(listSubscriptionsOperationDefinition),
      /** Publishes an MQTT message. Success means AWS accepted the request. */
      publish: bindOperation(publishOperation()),
      /** Sends an MQTT message directly to a specific client identified by its client ID. */
      sendDirectMessage: bindOperation(sendDirectMessageOperation()),
      /** Updates the shadow for the specified thing. */
      updateThingShadow: bindOperation(updateThingShadowOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRetainedMessagesPages: bindOperationPages(
        listRetainedMessagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscriptionsPages: bindOperationPages(
        listSubscriptionsOperationDefinition,
      ),
    };
  },
);
