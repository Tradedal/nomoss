import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  DeleteConnectionRequest as Schemas_DeleteConnectionRequest,
  ForbiddenException as Schemas_ForbiddenException,
  GetConnectionRequest as Schemas_GetConnectionRequest,
  GetConnectionResponseContent as Schemas_GetConnectionResponseContent,
  GoneException as Schemas_GoneException,
  LimitExceededException as Schemas_LimitExceededException,
  PayloadTooLargeException as Schemas_PayloadTooLargeException,
  PostToConnectionRequest as Schemas_PostToConnectionRequest,
} from "./schemas.js";

export const apiGatewayManagementApiService: AwsServiceDefinition = {
  service: "com.amazonaws.apigatewaymanagementapi#ApiGatewayManagementApi",
  version: "2018-11-29",
  protocol: "restJson1",
  signingName: "execute-api",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://execute-api.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://execute-api.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://execute-api.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://execute-api.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://execute-api.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://execute-api.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://execute-api-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://execute-api-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://execute-api-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://execute-api-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://execute-api-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://execute-api-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://execute-api.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://execute-api.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://execute-api.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://execute-api.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://execute-api.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://execute-api.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://execute-api-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://execute-api-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://execute-api-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://execute-api-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://execute-api-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://execute-api-fips.{region}.api.amazonwebservices.eu",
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

const apiGatewayManagementApiErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const apiGatewayManagementApiErrorGoneException = {
  name: "GoneException",
  retryable: null,
  schema: Schemas_GoneException,
};

const apiGatewayManagementApiErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const apiGatewayManagementApiErrorPayloadTooLargeException = {
  name: "PayloadTooLargeException",
  retryable: null,
  schema: Schemas_PayloadTooLargeException,
};

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "DELETE",
    path: "/@connections/:ConnectionId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId"]),
      ),
    },
    input: Schemas_DeleteConnectionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      apiGatewayManagementApiErrorForbiddenException,
      apiGatewayManagementApiErrorGoneException,
      apiGatewayManagementApiErrorLimitExceededException,
    ],
  }) as const;

const getConnectionOperation = () =>
  ({
    name: "GetConnection",
    method: "GET",
    path: "/@connections/:ConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId"]),
      ),
    },
    input: Schemas_GetConnectionRequest,
    output: Schemas_GetConnectionResponseContent,
    errors: [
      apiGatewayManagementApiErrorForbiddenException,
      apiGatewayManagementApiErrorGoneException,
      apiGatewayManagementApiErrorLimitExceededException,
    ],
  }) as const;

const postToConnectionOperation = () =>
  ({
    name: "PostToConnection",
    method: "POST",
    path: "/@connections/:ConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PostToConnectionRequest.mapFields(
        FxStruct_pick(["ConnectionId"]),
      ),
      payload: awsHttpBlobRequest(
        Schemas_PostToConnectionRequest,
        (value) => value.Data,
        "application/octet-stream",
      ),
    },
    input: Schemas_PostToConnectionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      apiGatewayManagementApiErrorForbiddenException,
      apiGatewayManagementApiErrorGoneException,
      apiGatewayManagementApiErrorLimitExceededException,
      apiGatewayManagementApiErrorPayloadTooLargeException,
    ],
  }) as const;

/** Delete the connection with the provided id. Success means AWS accepted the request. */
export const makeDeleteConnection = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayManagementApiService)(
      deleteConnectionOperation(),
    ),
  );

/** Get information about the connection with the provided id. */
export const makeGetConnection = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayManagementApiService)(getConnectionOperation()),
  );

/** Sends the provided data to the specified connection. Success means AWS accepted the request. */
export const makePostToConnection = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayManagementApiService)(
      postToConnectionOperation(),
    ),
  );

/** The makeApiGatewayManagementApiClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApiGatewayManagementApiClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(apiGatewayManagementApiService);
    return {
      /** Delete the connection with the provided id. Success means AWS accepted the request. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** Get information about the connection with the provided id. */
      getConnection: bindOperation(getConnectionOperation()),
      /** Sends the provided data to the specified connection. Success means AWS accepted the request. */
      postToConnection: bindOperation(postToConnectionOperation()),
    };
  },
);
