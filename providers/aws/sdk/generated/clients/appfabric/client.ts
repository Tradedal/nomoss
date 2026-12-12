import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchGetUserAccessTasksRequest as Schemas_BatchGetUserAccessTasksRequest,
  BatchGetUserAccessTasksResponseContent as Schemas_BatchGetUserAccessTasksResponseContent,
  ConflictException as Schemas_ConflictException,
  ConnectAppAuthorizationRequest as Schemas_ConnectAppAuthorizationRequest,
  ConnectAppAuthorizationResponseContent as Schemas_ConnectAppAuthorizationResponseContent,
  CreateAppAuthorizationRequest as Schemas_CreateAppAuthorizationRequest,
  CreateAppAuthorizationResponseContent as Schemas_CreateAppAuthorizationResponseContent,
  CreateAppBundleRequest as Schemas_CreateAppBundleRequest,
  CreateAppBundleResponseContent as Schemas_CreateAppBundleResponseContent,
  CreateIngestionDestinationRequest as Schemas_CreateIngestionDestinationRequest,
  CreateIngestionDestinationResponseContent as Schemas_CreateIngestionDestinationResponseContent,
  CreateIngestionRequest as Schemas_CreateIngestionRequest,
  CreateIngestionResponseContent as Schemas_CreateIngestionResponseContent,
  DeleteAppAuthorizationRequest as Schemas_DeleteAppAuthorizationRequest,
  DeleteAppBundleRequest as Schemas_DeleteAppBundleRequest,
  DeleteIngestionDestinationRequest as Schemas_DeleteIngestionDestinationRequest,
  DeleteIngestionRequest as Schemas_DeleteIngestionRequest,
  GetAppAuthorizationRequest as Schemas_GetAppAuthorizationRequest,
  GetAppAuthorizationResponseContent as Schemas_GetAppAuthorizationResponseContent,
  GetAppBundleRequest as Schemas_GetAppBundleRequest,
  GetAppBundleResponseContent as Schemas_GetAppBundleResponseContent,
  GetIngestionDestinationRequest as Schemas_GetIngestionDestinationRequest,
  GetIngestionDestinationResponseContent as Schemas_GetIngestionDestinationResponseContent,
  GetIngestionRequest as Schemas_GetIngestionRequest,
  GetIngestionResponseContent as Schemas_GetIngestionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAppAuthorizationsRequest as Schemas_ListAppAuthorizationsRequest,
  ListAppAuthorizationsResponseContent as Schemas_ListAppAuthorizationsResponseContent,
  ListAppBundlesRequest as Schemas_ListAppBundlesRequest,
  ListAppBundlesResponseContent as Schemas_ListAppBundlesResponseContent,
  ListIngestionDestinationsRequest as Schemas_ListIngestionDestinationsRequest,
  ListIngestionDestinationsResponseContent as Schemas_ListIngestionDestinationsResponseContent,
  ListIngestionsRequest as Schemas_ListIngestionsRequest,
  ListIngestionsResponseContent as Schemas_ListIngestionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartIngestionRequest as Schemas_StartIngestionRequest,
  StartUserAccessTasksRequest as Schemas_StartUserAccessTasksRequest,
  StartUserAccessTasksResponseContent as Schemas_StartUserAccessTasksResponseContent,
  StopIngestionRequest as Schemas_StopIngestionRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAppAuthorizationRequest as Schemas_UpdateAppAuthorizationRequest,
  UpdateAppAuthorizationResponseContent as Schemas_UpdateAppAuthorizationResponseContent,
  UpdateIngestionDestinationRequest as Schemas_UpdateIngestionDestinationRequest,
  UpdateIngestionDestinationResponseContent as Schemas_UpdateIngestionDestinationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const appFabricService: AwsServiceDefinition = {
  service: "com.amazonaws.appfabric#FabricFrontEndService",
  version: "2023-05-19",
  protocol: "restJson1",
  signingName: "appfabric",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appfabric.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appfabric.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appfabric.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appfabric.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appfabric.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appfabric.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appfabric-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appfabric-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appfabric-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appfabric-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appfabric-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appfabric-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appfabric.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appfabric.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appfabric.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appfabric.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appfabric.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appfabric.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appfabric-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appfabric-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appfabric-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appfabric-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appfabric-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appfabric-fips.{region}.api.amazonwebservices.eu",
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

const appFabricErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const appFabricErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const appFabricErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const appFabricErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const appFabricErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const appFabricErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const appFabricErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const batchGetUserAccessTasksOperation = () =>
  ({
    name: "BatchGetUserAccessTasks",
    method: "POST",
    path: "/useraccess/batchget",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetUserAccessTasksRequest.mapFields(
        FxStruct_pick(["taskIdList", "appBundleIdentifier"]),
      ),
    },
    input: Schemas_BatchGetUserAccessTasksRequest,
    output: Schemas_BatchGetUserAccessTasksResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const connectAppAuthorizationOperation = () =>
  ({
    name: "ConnectAppAuthorization",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/appauthorizations/:appAuthorizationIdentifier/connect",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ConnectAppAuthorizationRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier", "appAuthorizationIdentifier"]),
      ),
      payload: Schemas_ConnectAppAuthorizationRequest.mapFields(
        FxStruct_pick(["authRequest"]),
      ),
    },
    input: Schemas_ConnectAppAuthorizationRequest,
    output: Schemas_ConnectAppAuthorizationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const createAppAuthorizationOperation = () =>
  ({
    name: "CreateAppAuthorization",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/appauthorizations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateAppAuthorizationRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier"]),
      ),
      payload: Schemas_CreateAppAuthorizationRequest.mapFields(
        FxStruct_pick([
          "app",
          "credential",
          "clientToken",
          "authType",
          "tenant",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAppAuthorizationRequest,
    output: Schemas_CreateAppAuthorizationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const createAppBundleOperation = () =>
  ({
    name: "CreateAppBundle",
    method: "POST",
    path: "/appbundles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAppBundleRequest.mapFields(
        FxStruct_pick(["clientToken", "customerManagedKeyIdentifier", "tags"]),
      ),
    },
    input: Schemas_CreateAppBundleRequest,
    output: Schemas_CreateAppBundleResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const createIngestionOperation = () =>
  ({
    name: "CreateIngestion",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/ingestions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateIngestionRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier"]),
      ),
      payload: Schemas_CreateIngestionRequest.mapFields(
        FxStruct_pick([
          "app",
          "clientToken",
          "tenantId",
          "ingestionType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIngestionRequest,
    output: Schemas_CreateIngestionResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const createIngestionDestinationOperation = () =>
  ({
    name: "CreateIngestionDestination",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateIngestionDestinationRequest.mapFields(
        FxStruct_pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
      payload: Schemas_CreateIngestionDestinationRequest.mapFields(
        FxStruct_pick([
          "processingConfiguration",
          "destinationConfiguration",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIngestionDestinationRequest,
    output: Schemas_CreateIngestionDestinationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const deleteAppAuthorizationOperation = () =>
  ({
    name: "DeleteAppAuthorization",
    method: "DELETE",
    path: "/appbundles/:appBundleIdentifier/appauthorizations/:appAuthorizationIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAppAuthorizationRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier", "appAuthorizationIdentifier"]),
      ),
    },
    input: Schemas_DeleteAppAuthorizationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const deleteAppBundleOperation = () =>
  ({
    name: "DeleteAppBundle",
    method: "DELETE",
    path: "/appbundles/:appBundleIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAppBundleRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier"]),
      ),
    },
    input: Schemas_DeleteAppBundleRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const deleteIngestionOperation = () =>
  ({
    name: "DeleteIngestion",
    method: "DELETE",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteIngestionRequest.mapFields(
        FxStruct_pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
    },
    input: Schemas_DeleteIngestionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const deleteIngestionDestinationOperation = () =>
  ({
    name: "DeleteIngestionDestination",
    method: "DELETE",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations/:ingestionDestinationIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteIngestionDestinationRequest.mapFields(
        FxStruct_pick([
          "ingestionIdentifier",
          "ingestionDestinationIdentifier",
          "appBundleIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteIngestionDestinationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const getAppAuthorizationOperation = () =>
  ({
    name: "GetAppAuthorization",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/appauthorizations/:appAuthorizationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAppAuthorizationRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier", "appAuthorizationIdentifier"]),
      ),
    },
    input: Schemas_GetAppAuthorizationRequest,
    output: Schemas_GetAppAuthorizationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const getAppBundleOperation = () =>
  ({
    name: "GetAppBundle",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAppBundleRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier"]),
      ),
    },
    input: Schemas_GetAppBundleRequest,
    output: Schemas_GetAppBundleResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const getIngestionOperation = () =>
  ({
    name: "GetIngestion",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIngestionRequest.mapFields(
        FxStruct_pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
    },
    input: Schemas_GetIngestionRequest,
    output: Schemas_GetIngestionResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const getIngestionDestinationOperation = () =>
  ({
    name: "GetIngestionDestination",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations/:ingestionDestinationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIngestionDestinationRequest.mapFields(
        FxStruct_pick([
          "ingestionIdentifier",
          "ingestionDestinationIdentifier",
          "appBundleIdentifier",
        ]),
      ),
    },
    input: Schemas_GetIngestionDestinationRequest,
    output: Schemas_GetIngestionDestinationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const listAppAuthorizationsOperation = () =>
  ({
    name: "ListAppAuthorizations",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/appauthorizations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAppAuthorizationsRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier"]),
      ),
      query: Schemas_ListAppAuthorizationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAppAuthorizationsRequest,
    output: Schemas_ListAppAuthorizationsResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const listAppBundlesOperation = () =>
  ({
    name: "ListAppBundles",
    method: "GET",
    path: "/appbundles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAppBundlesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAppBundlesRequest,
    output: Schemas_ListAppBundlesResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const listIngestionDestinationsOperation = () =>
  ({
    name: "ListIngestionDestinations",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIngestionDestinationsRequest.mapFields(
        FxStruct_pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
      query: Schemas_ListIngestionDestinationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListIngestionDestinationsRequest,
    output: Schemas_ListIngestionDestinationsResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const listIngestionsOperation = () =>
  ({
    name: "ListIngestions",
    method: "GET",
    path: "/appbundles/:appBundleIdentifier/ingestions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIngestionsRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier"]),
      ),
      query: Schemas_ListIngestionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListIngestionsRequest,
    output: Schemas_ListIngestionsResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const startIngestionOperation = () =>
  ({
    name: "StartIngestion",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartIngestionRequest.mapFields(
        FxStruct_pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
    },
    input: Schemas_StartIngestionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const startUserAccessTasksOperation = () =>
  ({
    name: "StartUserAccessTasks",
    method: "POST",
    path: "/useraccess/start",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartUserAccessTasksRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier", "email"]),
      ),
    },
    input: Schemas_StartUserAccessTasksRequest,
    output: Schemas_StartUserAccessTasksResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const stopIngestionOperation = () =>
  ({
    name: "StopIngestion",
    method: "POST",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopIngestionRequest.mapFields(
        FxStruct_pick(["ingestionIdentifier", "appBundleIdentifier"]),
      ),
    },
    input: Schemas_StopIngestionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const updateAppAuthorizationOperation = () =>
  ({
    name: "UpdateAppAuthorization",
    method: "PATCH",
    path: "/appbundles/:appBundleIdentifier/appauthorizations/:appAuthorizationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAppAuthorizationRequest.mapFields(
        FxStruct_pick(["appBundleIdentifier", "appAuthorizationIdentifier"]),
      ),
      payload: Schemas_UpdateAppAuthorizationRequest.mapFields(
        FxStruct_pick(["credential", "tenant"]),
      ),
    },
    input: Schemas_UpdateAppAuthorizationRequest,
    output: Schemas_UpdateAppAuthorizationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

const updateIngestionDestinationOperation = () =>
  ({
    name: "UpdateIngestionDestination",
    method: "PATCH",
    path: "/appbundles/:appBundleIdentifier/ingestions/:ingestionIdentifier/ingestiondestinations/:ingestionDestinationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateIngestionDestinationRequest.mapFields(
        FxStruct_pick([
          "ingestionIdentifier",
          "ingestionDestinationIdentifier",
          "appBundleIdentifier",
        ]),
      ),
      payload: Schemas_UpdateIngestionDestinationRequest.mapFields(
        FxStruct_pick(["destinationConfiguration"]),
      ),
    },
    input: Schemas_UpdateIngestionDestinationRequest,
    output: Schemas_UpdateIngestionDestinationResponseContent,
    errors: [
      appFabricErrorAccessDeniedException,
      appFabricErrorConflictException,
      appFabricErrorInternalServerException,
      appFabricErrorResourceNotFoundException,
      appFabricErrorServiceQuotaExceededException,
      appFabricErrorThrottlingException,
      appFabricErrorValidationException,
    ],
  }) as const;

/** Gets user access details in a batch request. */
export const makeBatchGetUserAccessTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(batchGetUserAccessTasksOperation()),
  );

/** Establishes a connection between Amazon Web Services AppFabric and an application, which allows AppFabric to call the APIs of the application. */
export const makeConnectAppAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(connectAppAuthorizationOperation()),
  );

/** Creates an app authorization within an app bundle, which allows AppFabric to connect to an application. */
export const makeCreateAppAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(createAppAuthorizationOperation()),
  );

/** Creates an app bundle to collect data from an application using AppFabric. */
export const makeCreateAppBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(createAppBundleOperation()),
  );

/** Creates a data ingestion for an application. */
export const makeCreateIngestion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(createIngestionOperation()),
  );

/** Creates an ingestion destination, which specifies how an application's ingested data is processed by Amazon Web Services AppFabric and where it's delivered. */
export const makeCreateIngestionDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(createIngestionDestinationOperation()),
  );

/** Deletes an app authorization. You must delete the associated ingestion before you can delete an app authorization. Success means AWS accepted the request. */
export const makeDeleteAppAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(deleteAppAuthorizationOperation()),
  );

/** Deletes an app bundle. You must delete all associated app authorizations before you can delete an app bundle. Success means AWS accepted the request. */
export const makeDeleteAppBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(deleteAppBundleOperation()),
  );

/** Deletes an ingestion. You must stop (disable) the ingestion and you must delete all associated ingestion destinations before you can delete an app ingestion. Success means AWS accepted the request. */
export const makeDeleteIngestion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(deleteIngestionOperation()),
  );

/** Deletes an ingestion destination. Success means AWS accepted the request. */
export const makeDeleteIngestionDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(deleteIngestionDestinationOperation()),
  );

/** Returns information about an app authorization. */
export const makeGetAppAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(getAppAuthorizationOperation()),
  );

/** Returns information about an app bundle. */
export const makeGetAppBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(getAppBundleOperation()),
  );

/** Returns information about an ingestion. */
export const makeGetIngestion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(getIngestionOperation()),
  );

/** Returns information about an ingestion destination. */
export const makeGetIngestionDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(getIngestionDestinationOperation()),
  );

/** Returns a list of all app authorizations configured for an app bundle. This call returns one page. Use listAppAuthorizationsPages to read subsequent pages. */
export const makeListAppAuthorizations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listAppAuthorizationsOperation()),
  );

/** Returns a list of app bundles. This call returns one page. Use listAppBundlesPages to read subsequent pages. */
export const makeListAppBundles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listAppBundlesOperation()),
  );

/** Returns a list of all ingestion destinations configured for an ingestion. This call returns one page. Use listIngestionDestinationsPages to read subsequent pages. */
export const makeListIngestionDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listIngestionDestinationsOperation()),
  );

/** Returns a list of all ingestions configured for an app bundle. This call returns one page. Use listIngestionsPages to read subsequent pages. */
export const makeListIngestions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listIngestionsOperation()),
  );

/** Returns a list of tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(listTagsForResourceOperation()),
  );

/** Starts (enables) an ingestion, which collects data from an application. Success means AWS accepted the request. */
export const makeStartIngestion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(startIngestionOperation()),
  );

/** Starts the tasks to search user access status for a specific email address. */
export const makeStartUserAccessTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(startUserAccessTasksOperation()),
  );

/** Stops (disables) an ingestion. Success means AWS accepted the request. */
export const makeStopIngestion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(stopIngestionOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(tagResourceOperation()),
  );

/** Removes a tag or tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(untagResourceOperation()),
  );

/** Updates an app authorization within an app bundle, which allows AppFabric to connect to an application. */
export const makeUpdateAppAuthorization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(updateAppAuthorizationOperation()),
  );

/** Updates an ingestion destination, which specifies how an application's ingested data is processed by Amazon Web Services AppFabric and where it's delivered. */
export const makeUpdateIngestionDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appFabricService)(updateIngestionDestinationOperation()),
  );

/** The makeAppFabricClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppFabricClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appFabricService);
    const bindOperationPages = aws.bindOperationPages(appFabricService);
    const listAppAuthorizationsOperationDefinition =
      listAppAuthorizationsOperation();
    const listAppBundlesOperationDefinition = listAppBundlesOperation();
    const listIngestionDestinationsOperationDefinition =
      listIngestionDestinationsOperation();
    const listIngestionsOperationDefinition = listIngestionsOperation();
    return {
      /** Gets user access details in a batch request. */
      batchGetUserAccessTasks: bindOperation(
        batchGetUserAccessTasksOperation(),
      ),
      /** Establishes a connection between Amazon Web Services AppFabric and an application, which allows AppFabric to call the APIs of the application. */
      connectAppAuthorization: bindOperation(
        connectAppAuthorizationOperation(),
      ),
      /** Creates an app authorization within an app bundle, which allows AppFabric to connect to an application. */
      createAppAuthorization: bindOperation(createAppAuthorizationOperation()),
      /** Creates an app bundle to collect data from an application using AppFabric. */
      createAppBundle: bindOperation(createAppBundleOperation()),
      /** Creates a data ingestion for an application. */
      createIngestion: bindOperation(createIngestionOperation()),
      /** Creates an ingestion destination, which specifies how an application's ingested data is processed by Amazon Web Services AppFabric and where it's delivered. */
      createIngestionDestination: bindOperation(
        createIngestionDestinationOperation(),
      ),
      /** Deletes an app authorization. You must delete the associated ingestion before you can delete an app authorization. Success means AWS accepted the request. */
      deleteAppAuthorization: bindOperation(deleteAppAuthorizationOperation()),
      /** Deletes an app bundle. You must delete all associated app authorizations before you can delete an app bundle. Success means AWS accepted the request. */
      deleteAppBundle: bindOperation(deleteAppBundleOperation()),
      /** Deletes an ingestion. You must stop (disable) the ingestion and you must delete all associated ingestion destinations before you can delete an app ingestion. Success means AWS accepted the request. */
      deleteIngestion: bindOperation(deleteIngestionOperation()),
      /** Deletes an ingestion destination. Success means AWS accepted the request. */
      deleteIngestionDestination: bindOperation(
        deleteIngestionDestinationOperation(),
      ),
      /** Returns information about an app authorization. */
      getAppAuthorization: bindOperation(getAppAuthorizationOperation()),
      /** Returns information about an app bundle. */
      getAppBundle: bindOperation(getAppBundleOperation()),
      /** Returns information about an ingestion. */
      getIngestion: bindOperation(getIngestionOperation()),
      /** Returns information about an ingestion destination. */
      getIngestionDestination: bindOperation(
        getIngestionDestinationOperation(),
      ),
      /** Returns a list of all app authorizations configured for an app bundle. This call returns one page. Use listAppAuthorizationsPages to read subsequent pages. */
      listAppAuthorizations: bindOperation(
        listAppAuthorizationsOperationDefinition,
      ),
      /** Returns a list of app bundles. This call returns one page. Use listAppBundlesPages to read subsequent pages. */
      listAppBundles: bindOperation(listAppBundlesOperationDefinition),
      /** Returns a list of all ingestion destinations configured for an ingestion. This call returns one page. Use listIngestionDestinationsPages to read subsequent pages. */
      listIngestionDestinations: bindOperation(
        listIngestionDestinationsOperationDefinition,
      ),
      /** Returns a list of all ingestions configured for an app bundle. This call returns one page. Use listIngestionsPages to read subsequent pages. */
      listIngestions: bindOperation(listIngestionsOperationDefinition),
      /** Returns a list of tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts (enables) an ingestion, which collects data from an application. Success means AWS accepted the request. */
      startIngestion: bindOperation(startIngestionOperation()),
      /** Starts the tasks to search user access status for a specific email address. */
      startUserAccessTasks: bindOperation(startUserAccessTasksOperation()),
      /** Stops (disables) an ingestion. Success means AWS accepted the request. */
      stopIngestion: bindOperation(stopIngestionOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag or tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an app authorization within an app bundle, which allows AppFabric to connect to an application. */
      updateAppAuthorization: bindOperation(updateAppAuthorizationOperation()),
      /** Updates an ingestion destination, which specifies how an application's ingested data is processed by Amazon Web Services AppFabric and where it's delivered. */
      updateIngestionDestination: bindOperation(
        updateIngestionDestinationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppAuthorizationsPages: bindOperationPages(
        listAppAuthorizationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppBundlesPages: bindOperationPages(
        listAppBundlesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIngestionDestinationsPages: bindOperationPages(
        listIngestionDestinationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIngestionsPages: bindOperationPages(
        listIngestionsOperationDefinition,
      ),
    };
  },
);
