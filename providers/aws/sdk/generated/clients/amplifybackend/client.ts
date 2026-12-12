import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BadRequestException as Schemas_BadRequestException,
  CloneBackendRequest as Schemas_CloneBackendRequest,
  CloneBackendResponseContent as Schemas_CloneBackendResponseContent,
  CreateBackendAPIRequest as Schemas_CreateBackendAPIRequest,
  CreateBackendAPIResponseContent as Schemas_CreateBackendAPIResponseContent,
  CreateBackendAuthRequest as Schemas_CreateBackendAuthRequest,
  CreateBackendAuthResponseContent as Schemas_CreateBackendAuthResponseContent,
  CreateBackendConfigRequest as Schemas_CreateBackendConfigRequest,
  CreateBackendConfigResponseContent as Schemas_CreateBackendConfigResponseContent,
  CreateBackendRequest as Schemas_CreateBackendRequest,
  CreateBackendResponseContent as Schemas_CreateBackendResponseContent,
  CreateBackendStorageRequest as Schemas_CreateBackendStorageRequest,
  CreateBackendStorageResponseContent as Schemas_CreateBackendStorageResponseContent,
  CreateTokenRequest as Schemas_CreateTokenRequest,
  CreateTokenResponseContent as Schemas_CreateTokenResponseContent,
  DeleteBackendAPIRequest as Schemas_DeleteBackendAPIRequest,
  DeleteBackendAPIResponseContent as Schemas_DeleteBackendAPIResponseContent,
  DeleteBackendAuthRequest as Schemas_DeleteBackendAuthRequest,
  DeleteBackendAuthResponseContent as Schemas_DeleteBackendAuthResponseContent,
  DeleteBackendRequest as Schemas_DeleteBackendRequest,
  DeleteBackendResponseContent as Schemas_DeleteBackendResponseContent,
  DeleteBackendStorageRequest as Schemas_DeleteBackendStorageRequest,
  DeleteBackendStorageResponseContent as Schemas_DeleteBackendStorageResponseContent,
  DeleteTokenRequest as Schemas_DeleteTokenRequest,
  DeleteTokenResponseContent as Schemas_DeleteTokenResponseContent,
  GatewayTimeoutException as Schemas_GatewayTimeoutException,
  GenerateBackendAPIModelsRequest as Schemas_GenerateBackendAPIModelsRequest,
  GenerateBackendAPIModelsResponseContent as Schemas_GenerateBackendAPIModelsResponseContent,
  GetBackendAPIModelsRequest as Schemas_GetBackendAPIModelsRequest,
  GetBackendAPIModelsResponseContent as Schemas_GetBackendAPIModelsResponseContent,
  GetBackendAPIRequest as Schemas_GetBackendAPIRequest,
  GetBackendAPIResponseContent as Schemas_GetBackendAPIResponseContent,
  GetBackendAuthRequest as Schemas_GetBackendAuthRequest,
  GetBackendAuthResponseContent as Schemas_GetBackendAuthResponseContent,
  GetBackendJobRequest as Schemas_GetBackendJobRequest,
  GetBackendJobResponseContent as Schemas_GetBackendJobResponseContent,
  GetBackendRequest as Schemas_GetBackendRequest,
  GetBackendResponseContent as Schemas_GetBackendResponseContent,
  GetBackendStorageRequest as Schemas_GetBackendStorageRequest,
  GetBackendStorageResponseContent as Schemas_GetBackendStorageResponseContent,
  GetTokenRequest as Schemas_GetTokenRequest,
  GetTokenResponseContent as Schemas_GetTokenResponseContent,
  ImportBackendAuthRequest as Schemas_ImportBackendAuthRequest,
  ImportBackendAuthResponseContent as Schemas_ImportBackendAuthResponseContent,
  ImportBackendStorageRequest as Schemas_ImportBackendStorageRequest,
  ImportBackendStorageResponseContent as Schemas_ImportBackendStorageResponseContent,
  ListBackendJobsRequest as Schemas_ListBackendJobsRequest,
  ListBackendJobsResponseContent as Schemas_ListBackendJobsResponseContent,
  ListS3BucketsRequest as Schemas_ListS3BucketsRequest,
  ListS3BucketsResponseContent as Schemas_ListS3BucketsResponseContent,
  NotFoundException as Schemas_NotFoundException,
  RemoveAllBackendsRequest as Schemas_RemoveAllBackendsRequest,
  RemoveAllBackendsResponseContent as Schemas_RemoveAllBackendsResponseContent,
  RemoveBackendConfigRequest as Schemas_RemoveBackendConfigRequest,
  RemoveBackendConfigResponseContent as Schemas_RemoveBackendConfigResponseContent,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UpdateBackendAPIRequest as Schemas_UpdateBackendAPIRequest,
  UpdateBackendAPIResponseContent as Schemas_UpdateBackendAPIResponseContent,
  UpdateBackendAuthRequest as Schemas_UpdateBackendAuthRequest,
  UpdateBackendAuthResponseContent as Schemas_UpdateBackendAuthResponseContent,
  UpdateBackendConfigRequest as Schemas_UpdateBackendConfigRequest,
  UpdateBackendConfigResponseContent as Schemas_UpdateBackendConfigResponseContent,
  UpdateBackendJobRequest as Schemas_UpdateBackendJobRequest,
  UpdateBackendJobResponseContent as Schemas_UpdateBackendJobResponseContent,
  UpdateBackendStorageRequest as Schemas_UpdateBackendStorageRequest,
  UpdateBackendStorageResponseContent as Schemas_UpdateBackendStorageResponseContent,
} from "./schemas.js";

export const amplifyBackendService: AwsServiceDefinition = {
  service: "com.amazonaws.amplifybackend#AmplifyBackend",
  version: "2020-08-11",
  protocol: "restJson1",
  signingName: "amplifybackend",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifybackend.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifybackend.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifybackend.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifybackend.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifybackend.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifybackend.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifybackend-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifybackend-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifybackend-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifybackend-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifybackend-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifybackend-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifybackend.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifybackend.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifybackend.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifybackend.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifybackend.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifybackend.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplifybackend-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplifybackend-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplifybackend-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplifybackend-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplifybackend-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplifybackend-fips.{region}.api.amazonwebservices.eu",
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

const amplifyBackendErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const amplifyBackendErrorGatewayTimeoutException = {
  name: "GatewayTimeoutException",
  retryable: null,
  schema: Schemas_GatewayTimeoutException,
};

const amplifyBackendErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const amplifyBackendErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const cloneBackendOperation = () =>
  ({
    name: "CloneBackend",
    method: "POST",
    path: "/backend/:AppId/environments/:BackendEnvironmentName/clone",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CloneBackendRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_CloneBackendRequest.mapFields(
        FxStruct_pick(["targetEnvironmentName"]),
      ),
    },
    input: Schemas_CloneBackendRequest,
    output: Schemas_CloneBackendResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const createBackendOperation = () =>
  ({
    name: "CreateBackend",
    method: "POST",
    path: "/backend",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateBackendRequest.mapFields(
        FxStruct_pick([
          "appId",
          "resourceName",
          "backendEnvironmentName",
          "resourceConfig",
          "appName",
        ]),
      ),
    },
    input: Schemas_CreateBackendRequest,
    output: Schemas_CreateBackendResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const createBackendAPIOperation = () =>
  ({
    name: "CreateBackendAPI",
    method: "POST",
    path: "/backend/:AppId/api",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBackendAPIRequest.mapFields(
        FxStruct_pick(["AppId"]),
      ),
      payload: Schemas_CreateBackendAPIRequest.mapFields(
        FxStruct_pick([
          "resourceName",
          "backendEnvironmentName",
          "resourceConfig",
        ]),
      ),
    },
    input: Schemas_CreateBackendAPIRequest,
    output: Schemas_CreateBackendAPIResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const createBackendAuthOperation = () =>
  ({
    name: "CreateBackendAuth",
    method: "POST",
    path: "/backend/:AppId/auth",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBackendAuthRequest.mapFields(
        FxStruct_pick(["AppId"]),
      ),
      payload: Schemas_CreateBackendAuthRequest.mapFields(
        FxStruct_pick([
          "resourceName",
          "backendEnvironmentName",
          "resourceConfig",
        ]),
      ),
    },
    input: Schemas_CreateBackendAuthRequest,
    output: Schemas_CreateBackendAuthResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const createBackendConfigOperation = () =>
  ({
    name: "CreateBackendConfig",
    method: "POST",
    path: "/backend/:AppId/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBackendConfigRequest.mapFields(
        FxStruct_pick(["AppId"]),
      ),
      payload: Schemas_CreateBackendConfigRequest.mapFields(
        FxStruct_pick(["backendManagerAppId"]),
      ),
    },
    input: Schemas_CreateBackendConfigRequest,
    output: Schemas_CreateBackendConfigResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const createBackendStorageOperation = () =>
  ({
    name: "CreateBackendStorage",
    method: "POST",
    path: "/backend/:AppId/storage",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBackendStorageRequest.mapFields(
        FxStruct_pick(["AppId"]),
      ),
      payload: Schemas_CreateBackendStorageRequest.mapFields(
        FxStruct_pick([
          "resourceName",
          "backendEnvironmentName",
          "resourceConfig",
        ]),
      ),
    },
    input: Schemas_CreateBackendStorageRequest,
    output: Schemas_CreateBackendStorageResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const createTokenOperation = () =>
  ({
    name: "CreateToken",
    method: "POST",
    path: "/backend/:AppId/challenge",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateTokenRequest.mapFields(FxStruct_pick(["AppId"])),
    },
    input: Schemas_CreateTokenRequest,
    output: Schemas_CreateTokenResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const deleteBackendOperation = () =>
  ({
    name: "DeleteBackend",
    method: "POST",
    path: "/backend/:AppId/environments/:BackendEnvironmentName/remove",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBackendRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
    },
    input: Schemas_DeleteBackendRequest,
    output: Schemas_DeleteBackendResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const deleteBackendAPIOperation = () =>
  ({
    name: "DeleteBackendAPI",
    method: "POST",
    path: "/backend/:AppId/api/:BackendEnvironmentName/remove",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBackendAPIRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_DeleteBackendAPIRequest.mapFields(
        FxStruct_pick(["resourceName", "resourceConfig"]),
      ),
    },
    input: Schemas_DeleteBackendAPIRequest,
    output: Schemas_DeleteBackendAPIResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const deleteBackendAuthOperation = () =>
  ({
    name: "DeleteBackendAuth",
    method: "POST",
    path: "/backend/:AppId/auth/:BackendEnvironmentName/remove",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBackendAuthRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_DeleteBackendAuthRequest.mapFields(
        FxStruct_pick(["resourceName"]),
      ),
    },
    input: Schemas_DeleteBackendAuthRequest,
    output: Schemas_DeleteBackendAuthResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const deleteBackendStorageOperation = () =>
  ({
    name: "DeleteBackendStorage",
    method: "POST",
    path: "/backend/:AppId/storage/:BackendEnvironmentName/remove",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBackendStorageRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_DeleteBackendStorageRequest.mapFields(
        FxStruct_pick(["serviceName", "resourceName"]),
      ),
    },
    input: Schemas_DeleteBackendStorageRequest,
    output: Schemas_DeleteBackendStorageResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTokenOperation = () =>
  ({
    name: "DeleteToken",
    method: "POST",
    path: "/backend/:AppId/challenge/:SessionId/remove",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTokenRequest.mapFields(
        FxStruct_pick(["AppId", "SessionId"]),
      ),
    },
    input: Schemas_DeleteTokenRequest,
    output: Schemas_DeleteTokenResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const generateBackendAPIModelsOperation = () =>
  ({
    name: "GenerateBackendAPIModels",
    method: "POST",
    path: "/backend/:AppId/api/:BackendEnvironmentName/generateModels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GenerateBackendAPIModelsRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_GenerateBackendAPIModelsRequest.mapFields(
        FxStruct_pick(["resourceName"]),
      ),
    },
    input: Schemas_GenerateBackendAPIModelsRequest,
    output: Schemas_GenerateBackendAPIModelsResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const getBackendOperation = () =>
  ({
    name: "GetBackend",
    method: "POST",
    path: "/backend/:AppId/details",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBackendRequest.mapFields(FxStruct_pick(["AppId"])),
      payload: Schemas_GetBackendRequest.mapFields(
        FxStruct_pick(["backendEnvironmentName"]),
      ),
    },
    input: Schemas_GetBackendRequest,
    output: Schemas_GetBackendResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const getBackendAPIOperation = () =>
  ({
    name: "GetBackendAPI",
    method: "POST",
    path: "/backend/:AppId/api/:BackendEnvironmentName/details",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBackendAPIRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_GetBackendAPIRequest.mapFields(
        FxStruct_pick(["resourceName", "resourceConfig"]),
      ),
    },
    input: Schemas_GetBackendAPIRequest,
    output: Schemas_GetBackendAPIResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const getBackendAPIModelsOperation = () =>
  ({
    name: "GetBackendAPIModels",
    method: "POST",
    path: "/backend/:AppId/api/:BackendEnvironmentName/getModels",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBackendAPIModelsRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_GetBackendAPIModelsRequest.mapFields(
        FxStruct_pick(["resourceName"]),
      ),
    },
    input: Schemas_GetBackendAPIModelsRequest,
    output: Schemas_GetBackendAPIModelsResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const getBackendAuthOperation = () =>
  ({
    name: "GetBackendAuth",
    method: "POST",
    path: "/backend/:AppId/auth/:BackendEnvironmentName/details",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBackendAuthRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_GetBackendAuthRequest.mapFields(
        FxStruct_pick(["resourceName"]),
      ),
    },
    input: Schemas_GetBackendAuthRequest,
    output: Schemas_GetBackendAuthResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const getBackendJobOperation = () =>
  ({
    name: "GetBackendJob",
    method: "GET",
    path: "/backend/:AppId/job/:BackendEnvironmentName/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBackendJobRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName", "JobId"]),
      ),
    },
    input: Schemas_GetBackendJobRequest,
    output: Schemas_GetBackendJobResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const getBackendStorageOperation = () =>
  ({
    name: "GetBackendStorage",
    method: "POST",
    path: "/backend/:AppId/storage/:BackendEnvironmentName/details",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBackendStorageRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_GetBackendStorageRequest.mapFields(
        FxStruct_pick(["resourceName"]),
      ),
    },
    input: Schemas_GetBackendStorageRequest,
    output: Schemas_GetBackendStorageResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const getTokenOperation = () =>
  ({
    name: "GetToken",
    method: "GET",
    path: "/backend/:AppId/challenge/:SessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTokenRequest.mapFields(
        FxStruct_pick(["AppId", "SessionId"]),
      ),
    },
    input: Schemas_GetTokenRequest,
    output: Schemas_GetTokenResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const importBackendAuthOperation = () =>
  ({
    name: "ImportBackendAuth",
    method: "POST",
    path: "/backend/:AppId/auth/:BackendEnvironmentName/import",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ImportBackendAuthRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_ImportBackendAuthRequest.mapFields(
        FxStruct_pick([
          "nativeClientId",
          "userPoolId",
          "identityPoolId",
          "webClientId",
        ]),
      ),
    },
    input: Schemas_ImportBackendAuthRequest,
    output: Schemas_ImportBackendAuthResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const importBackendStorageOperation = () =>
  ({
    name: "ImportBackendStorage",
    method: "POST",
    path: "/backend/:AppId/storage/:BackendEnvironmentName/import",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ImportBackendStorageRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_ImportBackendStorageRequest.mapFields(
        FxStruct_pick(["bucketName", "serviceName"]),
      ),
    },
    input: Schemas_ImportBackendStorageRequest,
    output: Schemas_ImportBackendStorageResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const listBackendJobsOperation = () =>
  ({
    name: "ListBackendJobs",
    method: "POST",
    path: "/backend/:AppId/job/:BackendEnvironmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBackendJobsRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_ListBackendJobsRequest.mapFields(
        FxStruct_pick([
          "status",
          "nextToken",
          "maxResults",
          "operation",
          "jobId",
        ]),
      ),
    },
    input: Schemas_ListBackendJobsRequest,
    output: Schemas_ListBackendJobsResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const listS3BucketsOperation = () =>
  ({
    name: "ListS3Buckets",
    method: "POST",
    path: "/s3Buckets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListS3BucketsRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ListS3BucketsRequest,
    output: Schemas_ListS3BucketsResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const removeAllBackendsOperation = () =>
  ({
    name: "RemoveAllBackends",
    method: "POST",
    path: "/backend/:AppId/remove",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveAllBackendsRequest.mapFields(
        FxStruct_pick(["AppId"]),
      ),
      payload: Schemas_RemoveAllBackendsRequest.mapFields(
        FxStruct_pick(["cleanAmplifyApp"]),
      ),
    },
    input: Schemas_RemoveAllBackendsRequest,
    output: Schemas_RemoveAllBackendsResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const removeBackendConfigOperation = () =>
  ({
    name: "RemoveBackendConfig",
    method: "POST",
    path: "/backend/:AppId/config/remove",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveBackendConfigRequest.mapFields(
        FxStruct_pick(["AppId"]),
      ),
    },
    input: Schemas_RemoveBackendConfigRequest,
    output: Schemas_RemoveBackendConfigResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const updateBackendAPIOperation = () =>
  ({
    name: "UpdateBackendAPI",
    method: "POST",
    path: "/backend/:AppId/api/:BackendEnvironmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBackendAPIRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_UpdateBackendAPIRequest.mapFields(
        FxStruct_pick(["resourceName", "resourceConfig"]),
      ),
    },
    input: Schemas_UpdateBackendAPIRequest,
    output: Schemas_UpdateBackendAPIResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const updateBackendAuthOperation = () =>
  ({
    name: "UpdateBackendAuth",
    method: "POST",
    path: "/backend/:AppId/auth/:BackendEnvironmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBackendAuthRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_UpdateBackendAuthRequest.mapFields(
        FxStruct_pick(["resourceName", "resourceConfig"]),
      ),
    },
    input: Schemas_UpdateBackendAuthRequest,
    output: Schemas_UpdateBackendAuthResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const updateBackendConfigOperation = () =>
  ({
    name: "UpdateBackendConfig",
    method: "POST",
    path: "/backend/:AppId/config/update",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBackendConfigRequest.mapFields(
        FxStruct_pick(["AppId"]),
      ),
      payload: Schemas_UpdateBackendConfigRequest.mapFields(
        FxStruct_pick(["loginAuthConfig"]),
      ),
    },
    input: Schemas_UpdateBackendConfigRequest,
    output: Schemas_UpdateBackendConfigResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const updateBackendJobOperation = () =>
  ({
    name: "UpdateBackendJob",
    method: "POST",
    path: "/backend/:AppId/job/:BackendEnvironmentName/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBackendJobRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName", "JobId"]),
      ),
      payload: Schemas_UpdateBackendJobRequest.mapFields(
        FxStruct_pick(["status", "operation"]),
      ),
    },
    input: Schemas_UpdateBackendJobRequest,
    output: Schemas_UpdateBackendJobResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

const updateBackendStorageOperation = () =>
  ({
    name: "UpdateBackendStorage",
    method: "POST",
    path: "/backend/:AppId/storage/:BackendEnvironmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBackendStorageRequest.mapFields(
        FxStruct_pick(["AppId", "BackendEnvironmentName"]),
      ),
      payload: Schemas_UpdateBackendStorageRequest.mapFields(
        FxStruct_pick(["resourceName", "resourceConfig"]),
      ),
    },
    input: Schemas_UpdateBackendStorageRequest,
    output: Schemas_UpdateBackendStorageResponseContent,
    errors: [
      amplifyBackendErrorBadRequestException,
      amplifyBackendErrorGatewayTimeoutException,
      amplifyBackendErrorNotFoundException,
      amplifyBackendErrorTooManyRequestsException,
    ],
  }) as const;

/** This operation clones an existing backend. */
export const makeCloneBackend = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(cloneBackendOperation()),
  );

/** This operation creates a backend for an Amplify app. Backends are automatically created at the time of app creation. */
export const makeCreateBackend = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(createBackendOperation()),
  );

/** Creates a new backend API resource. */
export const makeCreateBackendAPI = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(createBackendAPIOperation()),
  );

/** Creates a new backend authentication resource. */
export const makeCreateBackendAuth = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(createBackendAuthOperation()),
  );

/** Creates a config object for a backend. */
export const makeCreateBackendConfig = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(createBackendConfigOperation()),
  );

/** Creates a backend storage resource. */
export const makeCreateBackendStorage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(createBackendStorageOperation()),
  );

/** Generates a one-time challenge code to authenticate a user into your Amplify Admin UI. */
export const makeCreateToken = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(createTokenOperation()),
  );

/** Removes an existing environment from your Amplify project. */
export const makeDeleteBackend = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(deleteBackendOperation()),
  );

/** Deletes an existing backend API resource. */
export const makeDeleteBackendAPI = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(deleteBackendAPIOperation()),
  );

/** Deletes an existing backend authentication resource. */
export const makeDeleteBackendAuth = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(deleteBackendAuthOperation()),
  );

/** Removes the specified backend storage resource. */
export const makeDeleteBackendStorage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(deleteBackendStorageOperation()),
  );

/** Deletes the challenge token based on the given appId and sessionId. */
export const makeDeleteToken = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(deleteTokenOperation()),
  );

/** Generates a model schema for an existing backend API resource. */
export const makeGenerateBackendAPIModels = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(
      generateBackendAPIModelsOperation(),
    ),
  );

/** Provides project-level details for your Amplify UI project. */
export const makeGetBackend = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(getBackendOperation()),
  );

/** Gets the details for a backend API. */
export const makeGetBackendAPI = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(getBackendAPIOperation()),
  );

/** Gets a model introspection schema for an existing backend API resource. */
export const makeGetBackendAPIModels = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(getBackendAPIModelsOperation()),
  );

/** Gets a backend auth details. */
export const makeGetBackendAuth = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(getBackendAuthOperation()),
  );

/** Returns information about a specific job. */
export const makeGetBackendJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(getBackendJobOperation()),
  );

/** Gets details for a backend storage resource. */
export const makeGetBackendStorage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(getBackendStorageOperation()),
  );

/** Gets the challenge token based on the given appId and sessionId. */
export const makeGetToken = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(getTokenOperation()),
  );

/** Imports an existing backend authentication resource. */
export const makeImportBackendAuth = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(importBackendAuthOperation()),
  );

/** Imports an existing backend storage resource. */
export const makeImportBackendStorage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(importBackendStorageOperation()),
  );

/** Lists the jobs for the backend of an Amplify app. */
export const makeListBackendJobs = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(listBackendJobsOperation()),
  );

/** The list of S3 buckets in your account. */
export const makeListS3Buckets = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(listS3BucketsOperation()),
  );

/** Removes all backend environments from your Amplify project. */
export const makeRemoveAllBackends = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(removeAllBackendsOperation()),
  );

/** Removes the AWS resources required to access the Amplify Admin UI. */
export const makeRemoveBackendConfig = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(removeBackendConfigOperation()),
  );

/** Updates an existing backend API resource. */
export const makeUpdateBackendAPI = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(updateBackendAPIOperation()),
  );

/** Updates an existing backend authentication resource. */
export const makeUpdateBackendAuth = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(updateBackendAuthOperation()),
  );

/** Updates the AWS resources required to access the Amplify Admin UI. */
export const makeUpdateBackendConfig = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(updateBackendConfigOperation()),
  );

/** Updates a specific job. */
export const makeUpdateBackendJob = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(updateBackendJobOperation()),
  );

/** Updates an existing backend storage resource. */
export const makeUpdateBackendStorage = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(amplifyBackendService)(updateBackendStorageOperation()),
  );

/** The makeAmplifyBackendClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAmplifyBackendClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(amplifyBackendService);
    return {
      /** This operation clones an existing backend. */
      cloneBackend: bindOperation(cloneBackendOperation()),
      /** This operation creates a backend for an Amplify app. Backends are automatically created at the time of app creation. */
      createBackend: bindOperation(createBackendOperation()),
      /** Creates a new backend API resource. */
      createBackendAPI: bindOperation(createBackendAPIOperation()),
      /** Creates a new backend authentication resource. */
      createBackendAuth: bindOperation(createBackendAuthOperation()),
      /** Creates a config object for a backend. */
      createBackendConfig: bindOperation(createBackendConfigOperation()),
      /** Creates a backend storage resource. */
      createBackendStorage: bindOperation(createBackendStorageOperation()),
      /** Generates a one-time challenge code to authenticate a user into your Amplify Admin UI. */
      createToken: bindOperation(createTokenOperation()),
      /** Removes an existing environment from your Amplify project. */
      deleteBackend: bindOperation(deleteBackendOperation()),
      /** Deletes an existing backend API resource. */
      deleteBackendAPI: bindOperation(deleteBackendAPIOperation()),
      /** Deletes an existing backend authentication resource. */
      deleteBackendAuth: bindOperation(deleteBackendAuthOperation()),
      /** Removes the specified backend storage resource. */
      deleteBackendStorage: bindOperation(deleteBackendStorageOperation()),
      /** Deletes the challenge token based on the given appId and sessionId. */
      deleteToken: bindOperation(deleteTokenOperation()),
      /** Generates a model schema for an existing backend API resource. */
      generateBackendAPIModels: bindOperation(
        generateBackendAPIModelsOperation(),
      ),
      /** Provides project-level details for your Amplify UI project. */
      getBackend: bindOperation(getBackendOperation()),
      /** Gets the details for a backend API. */
      getBackendAPI: bindOperation(getBackendAPIOperation()),
      /** Gets a model introspection schema for an existing backend API resource. */
      getBackendAPIModels: bindOperation(getBackendAPIModelsOperation()),
      /** Gets a backend auth details. */
      getBackendAuth: bindOperation(getBackendAuthOperation()),
      /** Returns information about a specific job. */
      getBackendJob: bindOperation(getBackendJobOperation()),
      /** Gets details for a backend storage resource. */
      getBackendStorage: bindOperation(getBackendStorageOperation()),
      /** Gets the challenge token based on the given appId and sessionId. */
      getToken: bindOperation(getTokenOperation()),
      /** Imports an existing backend authentication resource. */
      importBackendAuth: bindOperation(importBackendAuthOperation()),
      /** Imports an existing backend storage resource. */
      importBackendStorage: bindOperation(importBackendStorageOperation()),
      /** Lists the jobs for the backend of an Amplify app. */
      listBackendJobs: bindOperation(listBackendJobsOperation()),
      /** The list of S3 buckets in your account. */
      listS3Buckets: bindOperation(listS3BucketsOperation()),
      /** Removes all backend environments from your Amplify project. */
      removeAllBackends: bindOperation(removeAllBackendsOperation()),
      /** Removes the AWS resources required to access the Amplify Admin UI. */
      removeBackendConfig: bindOperation(removeBackendConfigOperation()),
      /** Updates an existing backend API resource. */
      updateBackendAPI: bindOperation(updateBackendAPIOperation()),
      /** Updates an existing backend authentication resource. */
      updateBackendAuth: bindOperation(updateBackendAuthOperation()),
      /** Updates the AWS resources required to access the Amplify Admin UI. */
      updateBackendConfig: bindOperation(updateBackendConfigOperation()),
      /** Updates a specific job. */
      updateBackendJob: bindOperation(updateBackendJobOperation()),
      /** Updates an existing backend storage resource. */
      updateBackendStorage: bindOperation(updateBackendStorageOperation()),
    };
  },
);
