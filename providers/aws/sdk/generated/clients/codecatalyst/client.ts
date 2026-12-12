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
  ConflictException as Schemas_ConflictException,
  CreateAccessTokenRequest as Schemas_CreateAccessTokenRequest,
  CreateAccessTokenResponseContent as Schemas_CreateAccessTokenResponseContent,
  CreateDevEnvironmentRequest as Schemas_CreateDevEnvironmentRequest,
  CreateDevEnvironmentResponseContent as Schemas_CreateDevEnvironmentResponseContent,
  CreateProjectRequest as Schemas_CreateProjectRequest,
  CreateProjectResponseContent as Schemas_CreateProjectResponseContent,
  CreateSourceRepositoryBranchRequest as Schemas_CreateSourceRepositoryBranchRequest,
  CreateSourceRepositoryBranchResponseContent as Schemas_CreateSourceRepositoryBranchResponseContent,
  CreateSourceRepositoryRequest as Schemas_CreateSourceRepositoryRequest,
  CreateSourceRepositoryResponseContent as Schemas_CreateSourceRepositoryResponseContent,
  DeleteAccessTokenRequest as Schemas_DeleteAccessTokenRequest,
  DeleteDevEnvironmentRequest as Schemas_DeleteDevEnvironmentRequest,
  DeleteDevEnvironmentResponseContent as Schemas_DeleteDevEnvironmentResponseContent,
  DeleteProjectRequest as Schemas_DeleteProjectRequest,
  DeleteProjectResponseContent as Schemas_DeleteProjectResponseContent,
  DeleteSourceRepositoryRequest as Schemas_DeleteSourceRepositoryRequest,
  DeleteSourceRepositoryResponseContent as Schemas_DeleteSourceRepositoryResponseContent,
  DeleteSpaceRequest as Schemas_DeleteSpaceRequest,
  DeleteSpaceResponseContent as Schemas_DeleteSpaceResponseContent,
  GetDevEnvironmentRequest as Schemas_GetDevEnvironmentRequest,
  GetDevEnvironmentResponseContent as Schemas_GetDevEnvironmentResponseContent,
  GetProjectRequest as Schemas_GetProjectRequest,
  GetProjectResponseContent as Schemas_GetProjectResponseContent,
  GetSourceRepositoryCloneUrlsRequest as Schemas_GetSourceRepositoryCloneUrlsRequest,
  GetSourceRepositoryCloneUrlsResponseContent as Schemas_GetSourceRepositoryCloneUrlsResponseContent,
  GetSourceRepositoryRequest as Schemas_GetSourceRepositoryRequest,
  GetSourceRepositoryResponseContent as Schemas_GetSourceRepositoryResponseContent,
  GetSpaceRequest as Schemas_GetSpaceRequest,
  GetSpaceResponseContent as Schemas_GetSpaceResponseContent,
  GetSubscriptionRequest as Schemas_GetSubscriptionRequest,
  GetSubscriptionResponseContent as Schemas_GetSubscriptionResponseContent,
  GetUserDetailsRequest as Schemas_GetUserDetailsRequest,
  GetUserDetailsResponseContent as Schemas_GetUserDetailsResponseContent,
  GetWorkflowRequest as Schemas_GetWorkflowRequest,
  GetWorkflowResponseContent as Schemas_GetWorkflowResponseContent,
  GetWorkflowRunRequest as Schemas_GetWorkflowRunRequest,
  GetWorkflowRunResponseContent as Schemas_GetWorkflowRunResponseContent,
  ListAccessTokensRequest as Schemas_ListAccessTokensRequest,
  ListAccessTokensResponseContent as Schemas_ListAccessTokensResponseContent,
  ListDevEnvironmentSessionsRequest as Schemas_ListDevEnvironmentSessionsRequest,
  ListDevEnvironmentSessionsResponseContent as Schemas_ListDevEnvironmentSessionsResponseContent,
  ListDevEnvironmentsRequest as Schemas_ListDevEnvironmentsRequest,
  ListDevEnvironmentsResponseContent as Schemas_ListDevEnvironmentsResponseContent,
  ListEventLogsRequest as Schemas_ListEventLogsRequest,
  ListEventLogsResponseContent as Schemas_ListEventLogsResponseContent,
  ListProjectsRequest as Schemas_ListProjectsRequest,
  ListProjectsResponseContent as Schemas_ListProjectsResponseContent,
  ListSourceRepositoriesRequest as Schemas_ListSourceRepositoriesRequest,
  ListSourceRepositoriesResponseContent as Schemas_ListSourceRepositoriesResponseContent,
  ListSourceRepositoryBranchesRequest as Schemas_ListSourceRepositoryBranchesRequest,
  ListSourceRepositoryBranchesResponseContent as Schemas_ListSourceRepositoryBranchesResponseContent,
  ListSpacesRequest as Schemas_ListSpacesRequest,
  ListSpacesResponseContent as Schemas_ListSpacesResponseContent,
  ListWorkflowRunsRequest as Schemas_ListWorkflowRunsRequest,
  ListWorkflowRunsResponseContent as Schemas_ListWorkflowRunsResponseContent,
  ListWorkflowsRequest as Schemas_ListWorkflowsRequest,
  ListWorkflowsResponseContent as Schemas_ListWorkflowsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDevEnvironmentRequest as Schemas_StartDevEnvironmentRequest,
  StartDevEnvironmentResponseContent as Schemas_StartDevEnvironmentResponseContent,
  StartDevEnvironmentSessionRequest as Schemas_StartDevEnvironmentSessionRequest,
  StartDevEnvironmentSessionResponseContent as Schemas_StartDevEnvironmentSessionResponseContent,
  StartWorkflowRunRequest as Schemas_StartWorkflowRunRequest,
  StartWorkflowRunResponseContent as Schemas_StartWorkflowRunResponseContent,
  StopDevEnvironmentRequest as Schemas_StopDevEnvironmentRequest,
  StopDevEnvironmentResponseContent as Schemas_StopDevEnvironmentResponseContent,
  StopDevEnvironmentSessionRequest as Schemas_StopDevEnvironmentSessionRequest,
  StopDevEnvironmentSessionResponseContent as Schemas_StopDevEnvironmentSessionResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  Unit as Schemas_Unit,
  UpdateDevEnvironmentRequest as Schemas_UpdateDevEnvironmentRequest,
  UpdateDevEnvironmentResponseContent as Schemas_UpdateDevEnvironmentResponseContent,
  UpdateProjectRequest as Schemas_UpdateProjectRequest,
  UpdateProjectResponseContent as Schemas_UpdateProjectResponseContent,
  UpdateSpaceRequest as Schemas_UpdateSpaceRequest,
  UpdateSpaceResponseContent as Schemas_UpdateSpaceResponseContent,
  ValidationException as Schemas_ValidationException,
  VerifySessionResponseContent as Schemas_VerifySessionResponseContent,
} from "./schemas.js";

export const codeCatalystService: AwsServiceDefinition = {
  service: "com.amazonaws.codecatalyst#CodeCatalyst",
  version: "2022-09-28",
  protocol: "restJson1",
  authScheme: "httpBearerAuth",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codecatalyst.global.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codecatalyst.global.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codecatalyst.global.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codecatalyst.global.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codecatalyst.global.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codecatalyst.global.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codecatalyst-fips.global.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codecatalyst-fips.global.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codecatalyst-fips.global.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codecatalyst-fips.global.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codecatalyst-fips.global.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codecatalyst-fips.global.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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
    customFips: [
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

const codeCatalystErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const codeCatalystErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const codeCatalystErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const codeCatalystErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const codeCatalystErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const codeCatalystErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createAccessTokenOperation = () =>
  ({
    name: "CreateAccessToken",
    method: "PUT",
    path: "/v1/accessTokens",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAccessTokenRequest.mapFields(
        FxStruct_pick(["name", "expiresTime"]),
      ),
    },
    input: Schemas_CreateAccessTokenRequest,
    output: Schemas_CreateAccessTokenResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const createDevEnvironmentOperation = () =>
  ({
    name: "CreateDevEnvironment",
    method: "PUT",
    path: "/v1/spaces/:spaceName/projects/:projectName/devEnvironments",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateDevEnvironmentRequest.mapFields(
        FxStruct_pick(["spaceName", "projectName"]),
      ),
      payload: Schemas_CreateDevEnvironmentRequest.mapFields(
        FxStruct_pick([
          "vpcConnectionName",
          "repositories",
          "clientToken",
          "instanceType",
          "persistentStorage",
          "ides",
          "alias",
          "inactivityTimeoutMinutes",
        ]),
      ),
    },
    input: Schemas_CreateDevEnvironmentRequest,
    output: Schemas_CreateDevEnvironmentResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const createProjectOperation = () =>
  ({
    name: "CreateProject",
    method: "PUT",
    path: "/v1/spaces/:spaceName/projects",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateProjectRequest.mapFields(
        FxStruct_pick(["spaceName"]),
      ),
      payload: Schemas_CreateProjectRequest.mapFields(
        FxStruct_pick(["displayName", "description"]),
      ),
    },
    input: Schemas_CreateProjectRequest,
    output: Schemas_CreateProjectResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const createSourceRepositoryOperation = () =>
  ({
    name: "CreateSourceRepository",
    method: "PUT",
    path: "/v1/spaces/:spaceName/projects/:projectName/sourceRepositories/:name",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateSourceRepositoryRequest.mapFields(
        FxStruct_pick(["spaceName", "name", "projectName"]),
      ),
      payload: Schemas_CreateSourceRepositoryRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_CreateSourceRepositoryRequest,
    output: Schemas_CreateSourceRepositoryResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const createSourceRepositoryBranchOperation = () =>
  ({
    name: "CreateSourceRepositoryBranch",
    method: "PUT",
    path: "/v1/spaces/:spaceName/projects/:projectName/sourceRepositories/:sourceRepositoryName/branches/:name",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateSourceRepositoryBranchRequest.mapFields(
        FxStruct_pick([
          "spaceName",
          "name",
          "projectName",
          "sourceRepositoryName",
        ]),
      ),
      payload: Schemas_CreateSourceRepositoryBranchRequest.mapFields(
        FxStruct_pick(["headCommitId"]),
      ),
    },
    input: Schemas_CreateSourceRepositoryBranchRequest,
    output: Schemas_CreateSourceRepositoryBranchResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const deleteAccessTokenOperation = () =>
  ({
    name: "DeleteAccessToken",
    method: "DELETE",
    path: "/v1/accessTokens/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAccessTokenRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteAccessTokenRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const deleteDevEnvironmentOperation = () =>
  ({
    name: "DeleteDevEnvironment",
    method: "DELETE",
    path: "/v1/spaces/:spaceName/projects/:projectName/devEnvironments/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDevEnvironmentRequest.mapFields(
        FxStruct_pick(["spaceName", "id", "projectName"]),
      ),
    },
    input: Schemas_DeleteDevEnvironmentRequest,
    output: Schemas_DeleteDevEnvironmentResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const deleteProjectOperation = () =>
  ({
    name: "DeleteProject",
    method: "DELETE",
    path: "/v1/spaces/:spaceName/projects/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProjectRequest.mapFields(
        FxStruct_pick(["spaceName", "name"]),
      ),
    },
    input: Schemas_DeleteProjectRequest,
    output: Schemas_DeleteProjectResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const deleteSourceRepositoryOperation = () =>
  ({
    name: "DeleteSourceRepository",
    method: "DELETE",
    path: "/v1/spaces/:spaceName/projects/:projectName/sourceRepositories/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSourceRepositoryRequest.mapFields(
        FxStruct_pick(["spaceName", "name", "projectName"]),
      ),
    },
    input: Schemas_DeleteSourceRepositoryRequest,
    output: Schemas_DeleteSourceRepositoryResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const deleteSpaceOperation = () =>
  ({
    name: "DeleteSpace",
    method: "DELETE",
    path: "/v1/spaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSpaceRequest.mapFields(FxStruct_pick(["name"])),
    },
    input: Schemas_DeleteSpaceRequest,
    output: Schemas_DeleteSpaceResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const getDevEnvironmentOperation = () =>
  ({
    name: "GetDevEnvironment",
    method: "GET",
    path: "/v1/spaces/:spaceName/projects/:projectName/devEnvironments/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDevEnvironmentRequest.mapFields(
        FxStruct_pick(["spaceName", "id", "projectName"]),
      ),
    },
    input: Schemas_GetDevEnvironmentRequest,
    output: Schemas_GetDevEnvironmentResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const getProjectOperation = () =>
  ({
    name: "GetProject",
    method: "GET",
    path: "/v1/spaces/:spaceName/projects/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProjectRequest.mapFields(
        FxStruct_pick(["spaceName", "name"]),
      ),
    },
    input: Schemas_GetProjectRequest,
    output: Schemas_GetProjectResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const getSourceRepositoryOperation = () =>
  ({
    name: "GetSourceRepository",
    method: "GET",
    path: "/v1/spaces/:spaceName/projects/:projectName/sourceRepositories/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSourceRepositoryRequest.mapFields(
        FxStruct_pick(["spaceName", "name", "projectName"]),
      ),
    },
    input: Schemas_GetSourceRepositoryRequest,
    output: Schemas_GetSourceRepositoryResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const getSourceRepositoryCloneUrlsOperation = () =>
  ({
    name: "GetSourceRepositoryCloneUrls",
    method: "GET",
    path: "/v1/spaces/:spaceName/projects/:projectName/sourceRepositories/:sourceRepositoryName/cloneUrls",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSourceRepositoryCloneUrlsRequest.mapFields(
        FxStruct_pick(["spaceName", "projectName", "sourceRepositoryName"]),
      ),
    },
    input: Schemas_GetSourceRepositoryCloneUrlsRequest,
    output: Schemas_GetSourceRepositoryCloneUrlsResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const getSpaceOperation = () =>
  ({
    name: "GetSpace",
    method: "GET",
    path: "/v1/spaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSpaceRequest.mapFields(FxStruct_pick(["name"])),
    },
    input: Schemas_GetSpaceRequest,
    output: Schemas_GetSpaceResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const getSubscriptionOperation = () =>
  ({
    name: "GetSubscription",
    method: "GET",
    path: "/v1/spaces/:spaceName/subscription",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSubscriptionRequest.mapFields(
        FxStruct_pick(["spaceName"]),
      ),
    },
    input: Schemas_GetSubscriptionRequest,
    output: Schemas_GetSubscriptionResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const getUserDetailsOperation = () =>
  ({
    name: "GetUserDetails",
    method: "GET",
    path: "/userDetails",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetUserDetailsRequest.mapFields(
        FxStruct_pick(["id", "userName"]),
      ),
    },
    input: Schemas_GetUserDetailsRequest,
    output: Schemas_GetUserDetailsResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const getWorkflowOperation = () =>
  ({
    name: "GetWorkflow",
    method: "GET",
    path: "/v1/spaces/:spaceName/projects/:projectName/workflows/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowRequest.mapFields(
        FxStruct_pick(["spaceName", "id", "projectName"]),
      ),
    },
    input: Schemas_GetWorkflowRequest,
    output: Schemas_GetWorkflowResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const getWorkflowRunOperation = () =>
  ({
    name: "GetWorkflowRun",
    method: "GET",
    path: "/v1/spaces/:spaceName/projects/:projectName/workflowRuns/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowRunRequest.mapFields(
        FxStruct_pick(["spaceName", "id", "projectName"]),
      ),
    },
    input: Schemas_GetWorkflowRunRequest,
    output: Schemas_GetWorkflowRunResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listAccessTokensOperation = () =>
  ({
    name: "ListAccessTokens",
    method: "POST",
    path: "/v1/accessTokens",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAccessTokensRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAccessTokensRequest,
    output: Schemas_ListAccessTokensResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listDevEnvironmentSessionsOperation = () =>
  ({
    name: "ListDevEnvironmentSessions",
    method: "POST",
    path: "/v1/spaces/:spaceName/projects/:projectName/devEnvironments/:devEnvironmentId/sessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDevEnvironmentSessionsRequest.mapFields(
        FxStruct_pick(["spaceName", "devEnvironmentId", "projectName"]),
      ),
      payload: Schemas_ListDevEnvironmentSessionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDevEnvironmentSessionsRequest,
    output: Schemas_ListDevEnvironmentSessionsResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listDevEnvironmentsOperation = () =>
  ({
    name: "ListDevEnvironments",
    method: "POST",
    path: "/v1/spaces/:spaceName/devEnvironments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDevEnvironmentsRequest.mapFields(
        FxStruct_pick(["spaceName"]),
      ),
      payload: Schemas_ListDevEnvironmentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "filters", "projectName"]),
      ),
    },
    input: Schemas_ListDevEnvironmentsRequest,
    output: Schemas_ListDevEnvironmentsResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listEventLogsOperation = () =>
  ({
    name: "ListEventLogs",
    method: "POST",
    path: "/v1/spaces/:spaceName/eventLogs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEventLogsRequest.mapFields(
        FxStruct_pick(["spaceName"]),
      ),
      payload: Schemas_ListEventLogsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "eventName",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: Schemas_ListEventLogsRequest,
    output: Schemas_ListEventLogsResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listProjectsOperation = () =>
  ({
    name: "ListProjects",
    method: "POST",
    path: "/v1/spaces/:spaceName/projects",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProjectsRequest.mapFields(
        FxStruct_pick(["spaceName"]),
      ),
      payload: Schemas_ListProjectsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: Schemas_ListProjectsRequest,
    output: Schemas_ListProjectsResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listSourceRepositoriesOperation = () =>
  ({
    name: "ListSourceRepositories",
    method: "POST",
    path: "/v1/spaces/:spaceName/projects/:projectName/sourceRepositories",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSourceRepositoriesRequest.mapFields(
        FxStruct_pick(["spaceName", "projectName"]),
      ),
      payload: Schemas_ListSourceRepositoriesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSourceRepositoriesRequest,
    output: Schemas_ListSourceRepositoriesResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listSourceRepositoryBranchesOperation = () =>
  ({
    name: "ListSourceRepositoryBranches",
    method: "POST",
    path: "/v1/spaces/:spaceName/projects/:projectName/sourceRepositories/:sourceRepositoryName/branches",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSourceRepositoryBranchesRequest.mapFields(
        FxStruct_pick(["spaceName", "projectName", "sourceRepositoryName"]),
      ),
      payload: Schemas_ListSourceRepositoryBranchesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSourceRepositoryBranchesRequest,
    output: Schemas_ListSourceRepositoryBranchesResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listSpacesOperation = () =>
  ({
    name: "ListSpaces",
    method: "POST",
    path: "/v1/spaces",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSpacesRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ListSpacesRequest,
    output: Schemas_ListSpacesResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listWorkflowRunsOperation = () =>
  ({
    name: "ListWorkflowRuns",
    method: "POST",
    path: "/v1/spaces/:spaceName/projects/:projectName/workflowRuns",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWorkflowRunsRequest.mapFields(
        FxStruct_pick(["spaceName", "projectName"]),
      ),
      query: Schemas_ListWorkflowRunsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "workflowId"]),
      ),
      payload: Schemas_ListWorkflowRunsRequest.mapFields(
        FxStruct_pick(["sortBy"]),
      ),
    },
    input: Schemas_ListWorkflowRunsRequest,
    output: Schemas_ListWorkflowRunsResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const listWorkflowsOperation = () =>
  ({
    name: "ListWorkflows",
    method: "POST",
    path: "/v1/spaces/:spaceName/projects/:projectName/workflows",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWorkflowsRequest.mapFields(
        FxStruct_pick(["spaceName", "projectName"]),
      ),
      query: Schemas_ListWorkflowsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
      payload: Schemas_ListWorkflowsRequest.mapFields(
        FxStruct_pick(["sortBy"]),
      ),
    },
    input: Schemas_ListWorkflowsRequest,
    output: Schemas_ListWorkflowsResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const startDevEnvironmentOperation = () =>
  ({
    name: "StartDevEnvironment",
    method: "PUT",
    path: "/v1/spaces/:spaceName/projects/:projectName/devEnvironments/:id/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartDevEnvironmentRequest.mapFields(
        FxStruct_pick(["spaceName", "id", "projectName"]),
      ),
      payload: Schemas_StartDevEnvironmentRequest.mapFields(
        FxStruct_pick(["instanceType", "ides", "inactivityTimeoutMinutes"]),
      ),
    },
    input: Schemas_StartDevEnvironmentRequest,
    output: Schemas_StartDevEnvironmentResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const startDevEnvironmentSessionOperation = () =>
  ({
    name: "StartDevEnvironmentSession",
    method: "PUT",
    path: "/v1/spaces/:spaceName/projects/:projectName/devEnvironments/:id/session",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartDevEnvironmentSessionRequest.mapFields(
        FxStruct_pick(["spaceName", "id", "projectName"]),
      ),
      payload: Schemas_StartDevEnvironmentSessionRequest.mapFields(
        FxStruct_pick(["sessionConfiguration"]),
      ),
    },
    input: Schemas_StartDevEnvironmentSessionRequest,
    output: Schemas_StartDevEnvironmentSessionResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const startWorkflowRunOperation = () =>
  ({
    name: "StartWorkflowRun",
    method: "PUT",
    path: "/v1/spaces/:spaceName/projects/:projectName/workflowRuns",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartWorkflowRunRequest.mapFields(
        FxStruct_pick(["spaceName", "projectName"]),
      ),
      query: Schemas_StartWorkflowRunRequest.mapFields(
        FxStruct_pick(["workflowId"]),
      ),
      payload: Schemas_StartWorkflowRunRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_StartWorkflowRunRequest,
    output: Schemas_StartWorkflowRunResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const stopDevEnvironmentOperation = () =>
  ({
    name: "StopDevEnvironment",
    method: "PUT",
    path: "/v1/spaces/:spaceName/projects/:projectName/devEnvironments/:id/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopDevEnvironmentRequest.mapFields(
        FxStruct_pick(["spaceName", "id", "projectName"]),
      ),
    },
    input: Schemas_StopDevEnvironmentRequest,
    output: Schemas_StopDevEnvironmentResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const stopDevEnvironmentSessionOperation = () =>
  ({
    name: "StopDevEnvironmentSession",
    method: "DELETE",
    path: "/v1/spaces/:spaceName/projects/:projectName/devEnvironments/:id/session/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopDevEnvironmentSessionRequest.mapFields(
        FxStruct_pick(["spaceName", "id", "sessionId", "projectName"]),
      ),
    },
    input: Schemas_StopDevEnvironmentSessionRequest,
    output: Schemas_StopDevEnvironmentSessionResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const updateDevEnvironmentOperation = () =>
  ({
    name: "UpdateDevEnvironment",
    method: "PATCH",
    path: "/v1/spaces/:spaceName/projects/:projectName/devEnvironments/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDevEnvironmentRequest.mapFields(
        FxStruct_pick(["spaceName", "id", "projectName"]),
      ),
      payload: Schemas_UpdateDevEnvironmentRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "instanceType",
          "ides",
          "alias",
          "inactivityTimeoutMinutes",
        ]),
      ),
    },
    input: Schemas_UpdateDevEnvironmentRequest,
    output: Schemas_UpdateDevEnvironmentResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const updateProjectOperation = () =>
  ({
    name: "UpdateProject",
    method: "PATCH",
    path: "/v1/spaces/:spaceName/projects/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProjectRequest.mapFields(
        FxStruct_pick(["spaceName", "name"]),
      ),
      payload: Schemas_UpdateProjectRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateProjectRequest,
    output: Schemas_UpdateProjectResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const updateSpaceOperation = () =>
  ({
    name: "UpdateSpace",
    method: "PATCH",
    path: "/v1/spaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSpaceRequest.mapFields(FxStruct_pick(["name"])),
      payload: Schemas_UpdateSpaceRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdateSpaceRequest,
    output: Schemas_UpdateSpaceResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

const verifySessionOperation = () =>
  ({
    name: "VerifySession",
    method: "GET",
    path: "/session",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_VerifySessionResponseContent,
    errors: [
      codeCatalystErrorAccessDeniedException,
      codeCatalystErrorConflictException,
      codeCatalystErrorResourceNotFoundException,
      codeCatalystErrorServiceQuotaExceededException,
      codeCatalystErrorThrottlingException,
      codeCatalystErrorValidationException,
    ],
  }) as const;

/** Creates a personal access token (PAT) for the current user. A personal access token (PAT) is similar to a password. It is associated with your user identity for use across all spaces and projects in Amazon CodeCatalyst. You use PATs to access CodeCatalyst from resources that include integrated development environments (IDEs) and Git-based source repositories. PATs represent you in Amazon CodeCatalyst and you can manage them in your user settings.For more information, see Managing personal access tokens in Amazon CodeCatalyst. */
export const makeCreateAccessToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(createAccessTokenOperation()),
  );

/** Creates a Dev Environment in Amazon CodeCatalyst, a cloud-based development environment that you can use to quickly work on the code stored in the source repositories of your project. */
export const makeCreateDevEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(createDevEnvironmentOperation()),
  );

/** Creates a project in a specified space. */
export const makeCreateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(createProjectOperation()),
  );

/** Creates an empty Git-based source repository in a specified project. The repository is created with an initial empty commit with a default branch named main. */
export const makeCreateSourceRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(createSourceRepositoryOperation()),
  );

/** Creates a branch in a specified source repository in Amazon CodeCatalyst. */
export const makeCreateSourceRepositoryBranch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(
      createSourceRepositoryBranchOperation(),
    ),
  );

/** Deletes a specified personal access token (PAT). A personal access token can only be deleted by the user who created it. Success means AWS accepted the request. */
export const makeDeleteAccessToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(deleteAccessTokenOperation()),
  );

/** Deletes a Dev Environment. */
export const makeDeleteDevEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(deleteDevEnvironmentOperation()),
  );

/** Deletes a project in a space. */
export const makeDeleteProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(deleteProjectOperation()),
  );

/** Deletes a source repository in Amazon CodeCatalyst. You cannot use this API to delete a linked repository. It can only be used to delete a Amazon CodeCatalyst source repository. */
export const makeDeleteSourceRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(deleteSourceRepositoryOperation()),
  );

/** Deletes a space. */
export const makeDeleteSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(deleteSpaceOperation()),
  );

/** Returns information about a Dev Environment for a source repository in a project. Dev Environments are specific to the user who creates them. */
export const makeGetDevEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(getDevEnvironmentOperation()),
  );

/** Returns information about a project. */
export const makeGetProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(getProjectOperation()),
  );

/** Returns information about a source repository. */
export const makeGetSourceRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(getSourceRepositoryOperation()),
  );

/** Returns information about the URLs that can be used with a Git client to clone a source repository. */
export const makeGetSourceRepositoryCloneUrls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(
      getSourceRepositoryCloneUrlsOperation(),
    ),
  );

/** Returns information about an space. */
export const makeGetSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(getSpaceOperation()),
  );

/** Returns information about the Amazon Web Services account used for billing purposes and the billing plan for the space. */
export const makeGetSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(getSubscriptionOperation()),
  );

/** Returns information about a user. */
export const makeGetUserDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(getUserDetailsOperation()),
  );

/** Returns information about a workflow. */
export const makeGetWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(getWorkflowOperation()),
  );

/** Returns information about a specified run of a workflow. */
export const makeGetWorkflowRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(getWorkflowRunOperation()),
  );

/** Lists all personal access tokens (PATs) associated with the user who calls the API. You can only list PATs associated with your Amazon Web Services Builder ID. This call returns one page. Use listAccessTokensPages to read subsequent pages. */
export const makeListAccessTokens = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(listAccessTokensOperation()),
  );

/** Retrieves a list of active sessions for a Dev Environment in a project. This call returns one page. Use listDevEnvironmentSessionsPages to read subsequent pages. */
export const makeListDevEnvironmentSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(
      listDevEnvironmentSessionsOperation(),
    ),
  );

/** Retrieves a list of Dev Environments in a project. This call returns one page. Use listDevEnvironmentsPages to read subsequent pages. */
export const makeListDevEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(listDevEnvironmentsOperation()),
  );

/** Retrieves a list of events that occurred during a specific time in a space. You can use these events to audit user and system activity in a space. For more information, see Monitoring in the Amazon CodeCatalyst User Guide. This call returns one page. Use listEventLogsPages to read subsequent pages. */
export const makeListEventLogs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(listEventLogsOperation()),
  );

/** Retrieves a list of projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(listProjectsOperation()),
  );

/** Retrieves a list of source repositories in a project. This call returns one page. Use listSourceRepositoriesPages to read subsequent pages. */
export const makeListSourceRepositories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(listSourceRepositoriesOperation()),
  );

/** Retrieves a list of branches in a specified source repository. This call returns one page. Use listSourceRepositoryBranchesPages to read subsequent pages. */
export const makeListSourceRepositoryBranches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(
      listSourceRepositoryBranchesOperation(),
    ),
  );

/** Retrieves a list of spaces. This call returns one page. Use listSpacesPages to read subsequent pages. */
export const makeListSpaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(listSpacesOperation()),
  );

/** Retrieves a list of workflow runs of a specified workflow. This call returns one page. Use listWorkflowRunsPages to read subsequent pages. */
export const makeListWorkflowRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(listWorkflowRunsOperation()),
  );

/** Retrieves a list of workflows in a specified project. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
export const makeListWorkflows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(listWorkflowsOperation()),
  );

/** Starts a specified Dev Environment and puts it into an active state. */
export const makeStartDevEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(startDevEnvironmentOperation()),
  );

/** Starts a session for a specified Dev Environment. */
export const makeStartDevEnvironmentSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(
      startDevEnvironmentSessionOperation(),
    ),
  );

/** Begins a run of a specified workflow. */
export const makeStartWorkflowRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(startWorkflowRunOperation()),
  );

/** Pauses a specified Dev Environment and places it in a non-running state. Stopped Dev Environments do not consume compute minutes. */
export const makeStopDevEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(stopDevEnvironmentOperation()),
  );

/** Stops a session for a specified Dev Environment. */
export const makeStopDevEnvironmentSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(
      stopDevEnvironmentSessionOperation(),
    ),
  );

/** Changes one or more values for a Dev Environment. Updating certain values of the Dev Environment will cause a restart. */
export const makeUpdateDevEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(updateDevEnvironmentOperation()),
  );

/** Changes one or more values for a project. */
export const makeUpdateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(updateProjectOperation()),
  );

/** Changes one or more values for a space. */
export const makeUpdateSpace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(updateSpaceOperation()),
  );

/** Verifies whether the calling user has a valid Amazon CodeCatalyst login and session. If successful, this returns the ID of the user in Amazon CodeCatalyst. */
export const makeVerifySession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeCatalystService)(verifySessionOperation()),
  );

/** The makeCodeCatalystClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeCatalystClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codeCatalystService);
    const bindOperationPages = aws.bindOperationPages(codeCatalystService);
    const listAccessTokensOperationDefinition = listAccessTokensOperation();
    const listDevEnvironmentSessionsOperationDefinition =
      listDevEnvironmentSessionsOperation();
    const listDevEnvironmentsOperationDefinition =
      listDevEnvironmentsOperation();
    const listEventLogsOperationDefinition = listEventLogsOperation();
    const listProjectsOperationDefinition = listProjectsOperation();
    const listSourceRepositoriesOperationDefinition =
      listSourceRepositoriesOperation();
    const listSourceRepositoryBranchesOperationDefinition =
      listSourceRepositoryBranchesOperation();
    const listSpacesOperationDefinition = listSpacesOperation();
    const listWorkflowRunsOperationDefinition = listWorkflowRunsOperation();
    const listWorkflowsOperationDefinition = listWorkflowsOperation();
    return {
      /** Creates a personal access token (PAT) for the current user. A personal access token (PAT) is similar to a password. It is associated with your user identity for use across all spaces and projects in Amazon CodeCatalyst. You use PATs to access CodeCatalyst from resources that include integrated development environments (IDEs) and Git-based source repositories. PATs represent you in Amazon CodeCatalyst and you can manage them in your user settings.For more information, see Managing personal access tokens in Amazon CodeCatalyst. */
      createAccessToken: bindOperation(createAccessTokenOperation()),
      /** Creates a Dev Environment in Amazon CodeCatalyst, a cloud-based development environment that you can use to quickly work on the code stored in the source repositories of your project. */
      createDevEnvironment: bindOperation(createDevEnvironmentOperation()),
      /** Creates a project in a specified space. */
      createProject: bindOperation(createProjectOperation()),
      /** Creates an empty Git-based source repository in a specified project. The repository is created with an initial empty commit with a default branch named main. */
      createSourceRepository: bindOperation(createSourceRepositoryOperation()),
      /** Creates a branch in a specified source repository in Amazon CodeCatalyst. */
      createSourceRepositoryBranch: bindOperation(
        createSourceRepositoryBranchOperation(),
      ),
      /** Deletes a specified personal access token (PAT). A personal access token can only be deleted by the user who created it. Success means AWS accepted the request. */
      deleteAccessToken: bindOperation(deleteAccessTokenOperation()),
      /** Deletes a Dev Environment. */
      deleteDevEnvironment: bindOperation(deleteDevEnvironmentOperation()),
      /** Deletes a project in a space. */
      deleteProject: bindOperation(deleteProjectOperation()),
      /** Deletes a source repository in Amazon CodeCatalyst. You cannot use this API to delete a linked repository. It can only be used to delete a Amazon CodeCatalyst source repository. */
      deleteSourceRepository: bindOperation(deleteSourceRepositoryOperation()),
      /** Deletes a space. */
      deleteSpace: bindOperation(deleteSpaceOperation()),
      /** Returns information about a Dev Environment for a source repository in a project. Dev Environments are specific to the user who creates them. */
      getDevEnvironment: bindOperation(getDevEnvironmentOperation()),
      /** Returns information about a project. */
      getProject: bindOperation(getProjectOperation()),
      /** Returns information about a source repository. */
      getSourceRepository: bindOperation(getSourceRepositoryOperation()),
      /** Returns information about the URLs that can be used with a Git client to clone a source repository. */
      getSourceRepositoryCloneUrls: bindOperation(
        getSourceRepositoryCloneUrlsOperation(),
      ),
      /** Returns information about an space. */
      getSpace: bindOperation(getSpaceOperation()),
      /** Returns information about the Amazon Web Services account used for billing purposes and the billing plan for the space. */
      getSubscription: bindOperation(getSubscriptionOperation()),
      /** Returns information about a user. */
      getUserDetails: bindOperation(getUserDetailsOperation()),
      /** Returns information about a workflow. */
      getWorkflow: bindOperation(getWorkflowOperation()),
      /** Returns information about a specified run of a workflow. */
      getWorkflowRun: bindOperation(getWorkflowRunOperation()),
      /** Lists all personal access tokens (PATs) associated with the user who calls the API. You can only list PATs associated with your Amazon Web Services Builder ID. This call returns one page. Use listAccessTokensPages to read subsequent pages. */
      listAccessTokens: bindOperation(listAccessTokensOperationDefinition),
      /** Retrieves a list of active sessions for a Dev Environment in a project. This call returns one page. Use listDevEnvironmentSessionsPages to read subsequent pages. */
      listDevEnvironmentSessions: bindOperation(
        listDevEnvironmentSessionsOperationDefinition,
      ),
      /** Retrieves a list of Dev Environments in a project. This call returns one page. Use listDevEnvironmentsPages to read subsequent pages. */
      listDevEnvironments: bindOperation(
        listDevEnvironmentsOperationDefinition,
      ),
      /** Retrieves a list of events that occurred during a specific time in a space. You can use these events to audit user and system activity in a space. For more information, see Monitoring in the Amazon CodeCatalyst User Guide. This call returns one page. Use listEventLogsPages to read subsequent pages. */
      listEventLogs: bindOperation(listEventLogsOperationDefinition),
      /** Retrieves a list of projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
      listProjects: bindOperation(listProjectsOperationDefinition),
      /** Retrieves a list of source repositories in a project. This call returns one page. Use listSourceRepositoriesPages to read subsequent pages. */
      listSourceRepositories: bindOperation(
        listSourceRepositoriesOperationDefinition,
      ),
      /** Retrieves a list of branches in a specified source repository. This call returns one page. Use listSourceRepositoryBranchesPages to read subsequent pages. */
      listSourceRepositoryBranches: bindOperation(
        listSourceRepositoryBranchesOperationDefinition,
      ),
      /** Retrieves a list of spaces. This call returns one page. Use listSpacesPages to read subsequent pages. */
      listSpaces: bindOperation(listSpacesOperationDefinition),
      /** Retrieves a list of workflow runs of a specified workflow. This call returns one page. Use listWorkflowRunsPages to read subsequent pages. */
      listWorkflowRuns: bindOperation(listWorkflowRunsOperationDefinition),
      /** Retrieves a list of workflows in a specified project. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
      listWorkflows: bindOperation(listWorkflowsOperationDefinition),
      /** Starts a specified Dev Environment and puts it into an active state. */
      startDevEnvironment: bindOperation(startDevEnvironmentOperation()),
      /** Starts a session for a specified Dev Environment. */
      startDevEnvironmentSession: bindOperation(
        startDevEnvironmentSessionOperation(),
      ),
      /** Begins a run of a specified workflow. */
      startWorkflowRun: bindOperation(startWorkflowRunOperation()),
      /** Pauses a specified Dev Environment and places it in a non-running state. Stopped Dev Environments do not consume compute minutes. */
      stopDevEnvironment: bindOperation(stopDevEnvironmentOperation()),
      /** Stops a session for a specified Dev Environment. */
      stopDevEnvironmentSession: bindOperation(
        stopDevEnvironmentSessionOperation(),
      ),
      /** Changes one or more values for a Dev Environment. Updating certain values of the Dev Environment will cause a restart. */
      updateDevEnvironment: bindOperation(updateDevEnvironmentOperation()),
      /** Changes one or more values for a project. */
      updateProject: bindOperation(updateProjectOperation()),
      /** Changes one or more values for a space. */
      updateSpace: bindOperation(updateSpaceOperation()),
      /** Verifies whether the calling user has a valid Amazon CodeCatalyst login and session. If successful, this returns the ID of the user in Amazon CodeCatalyst. */
      verifySession: bindOperation(verifySessionOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessTokensPages: bindOperationPages(
        listAccessTokensOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDevEnvironmentSessionsPages: bindOperationPages(
        listDevEnvironmentSessionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDevEnvironmentsPages: bindOperationPages(
        listDevEnvironmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventLogsPages: bindOperationPages(listEventLogsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectsPages: bindOperationPages(listProjectsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSourceRepositoriesPages: bindOperationPages(
        listSourceRepositoriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSourceRepositoryBranchesPages: bindOperationPages(
        listSourceRepositoryBranchesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSpacesPages: bindOperationPages(listSpacesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowRunsPages: bindOperationPages(
        listWorkflowRunsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowsPages: bindOperationPages(listWorkflowsOperationDefinition),
    };
  },
);
