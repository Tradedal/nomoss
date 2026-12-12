import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BadRequestException as Schemas_BadRequestException,
  CreateAppRequest as Schemas_CreateAppRequest,
  CreateAppResponseContent as Schemas_CreateAppResponseContent,
  CreateBackendEnvironmentRequest as Schemas_CreateBackendEnvironmentRequest,
  CreateBackendEnvironmentResponseContent as Schemas_CreateBackendEnvironmentResponseContent,
  CreateBranchRequest as Schemas_CreateBranchRequest,
  CreateBranchResponseContent as Schemas_CreateBranchResponseContent,
  CreateDeploymentRequest as Schemas_CreateDeploymentRequest,
  CreateDeploymentResponseContent as Schemas_CreateDeploymentResponseContent,
  CreateDomainAssociationRequest as Schemas_CreateDomainAssociationRequest,
  CreateDomainAssociationResponseContent as Schemas_CreateDomainAssociationResponseContent,
  CreateWebhookRequest as Schemas_CreateWebhookRequest,
  CreateWebhookResponseContent as Schemas_CreateWebhookResponseContent,
  DeleteAppRequest as Schemas_DeleteAppRequest,
  DeleteAppResponseContent as Schemas_DeleteAppResponseContent,
  DeleteBackendEnvironmentRequest as Schemas_DeleteBackendEnvironmentRequest,
  DeleteBackendEnvironmentResponseContent as Schemas_DeleteBackendEnvironmentResponseContent,
  DeleteBranchRequest as Schemas_DeleteBranchRequest,
  DeleteBranchResponseContent as Schemas_DeleteBranchResponseContent,
  DeleteDomainAssociationRequest as Schemas_DeleteDomainAssociationRequest,
  DeleteDomainAssociationResponseContent as Schemas_DeleteDomainAssociationResponseContent,
  DeleteJobRequest as Schemas_DeleteJobRequest,
  DeleteJobResponseContent as Schemas_DeleteJobResponseContent,
  DeleteWebhookRequest as Schemas_DeleteWebhookRequest,
  DeleteWebhookResponseContent as Schemas_DeleteWebhookResponseContent,
  DependentServiceFailureException as Schemas_DependentServiceFailureException,
  GenerateAccessLogsRequest as Schemas_GenerateAccessLogsRequest,
  GenerateAccessLogsResponseContent as Schemas_GenerateAccessLogsResponseContent,
  GetAppRequest as Schemas_GetAppRequest,
  GetAppResponseContent as Schemas_GetAppResponseContent,
  GetArtifactUrlRequest as Schemas_GetArtifactUrlRequest,
  GetArtifactUrlResponseContent as Schemas_GetArtifactUrlResponseContent,
  GetBackendEnvironmentRequest as Schemas_GetBackendEnvironmentRequest,
  GetBackendEnvironmentResponseContent as Schemas_GetBackendEnvironmentResponseContent,
  GetBranchRequest as Schemas_GetBranchRequest,
  GetBranchResponseContent as Schemas_GetBranchResponseContent,
  GetDomainAssociationRequest as Schemas_GetDomainAssociationRequest,
  GetDomainAssociationResponseContent as Schemas_GetDomainAssociationResponseContent,
  GetJobRequest as Schemas_GetJobRequest,
  GetJobResponseContent as Schemas_GetJobResponseContent,
  GetWebhookRequest as Schemas_GetWebhookRequest,
  GetWebhookResponseContent as Schemas_GetWebhookResponseContent,
  InternalFailureException as Schemas_InternalFailureException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAppsRequest as Schemas_ListAppsRequest,
  ListAppsResponseContent as Schemas_ListAppsResponseContent,
  ListArtifactsRequest as Schemas_ListArtifactsRequest,
  ListArtifactsResponseContent as Schemas_ListArtifactsResponseContent,
  ListBackendEnvironmentsRequest as Schemas_ListBackendEnvironmentsRequest,
  ListBackendEnvironmentsResponseContent as Schemas_ListBackendEnvironmentsResponseContent,
  ListBranchesRequest as Schemas_ListBranchesRequest,
  ListBranchesResponseContent as Schemas_ListBranchesResponseContent,
  ListDomainAssociationsRequest as Schemas_ListDomainAssociationsRequest,
  ListDomainAssociationsResponseContent as Schemas_ListDomainAssociationsResponseContent,
  ListJobsRequest as Schemas_ListJobsRequest,
  ListJobsResponseContent as Schemas_ListJobsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListWebhooksRequest as Schemas_ListWebhooksRequest,
  ListWebhooksResponseContent as Schemas_ListWebhooksResponseContent,
  NotFoundException as Schemas_NotFoundException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartDeploymentRequest as Schemas_StartDeploymentRequest,
  StartDeploymentResponseContent as Schemas_StartDeploymentResponseContent,
  StartJobRequest as Schemas_StartJobRequest,
  StartJobResponseContent as Schemas_StartJobResponseContent,
  StopJobRequest as Schemas_StopJobRequest,
  StopJobResponseContent as Schemas_StopJobResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAppRequest as Schemas_UpdateAppRequest,
  UpdateAppResponseContent as Schemas_UpdateAppResponseContent,
  UpdateBranchRequest as Schemas_UpdateBranchRequest,
  UpdateBranchResponseContent as Schemas_UpdateBranchResponseContent,
  UpdateDomainAssociationRequest as Schemas_UpdateDomainAssociationRequest,
  UpdateDomainAssociationResponseContent as Schemas_UpdateDomainAssociationResponseContent,
  UpdateWebhookRequest as Schemas_UpdateWebhookRequest,
  UpdateWebhookResponseContent as Schemas_UpdateWebhookResponseContent,
} from "./schemas.js";

export const amplifyService: AwsServiceDefinition = {
  service: "com.amazonaws.amplify#Amplify",
  version: "2017-07-25",
  protocol: "restJson1",
  signingName: "amplify",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplify.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplify.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplify.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplify.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplify.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplify.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplify-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplify-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplify-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplify-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplify-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplify-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplify.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplify.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplify.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplify.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplify.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplify.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://amplify-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://amplify-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://amplify-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://amplify-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://amplify-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://amplify-fips.{region}.api.amazonwebservices.eu",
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

const amplifyErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const amplifyErrorDependentServiceFailureException = {
  name: "DependentServiceFailureException",
  retryable: null,
  schema: Schemas_DependentServiceFailureException,
};

const amplifyErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const amplifyErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const amplifyErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const amplifyErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const amplifyErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createAppOperation = () =>
  ({
    name: "CreateApp",
    method: "POST",
    path: "/apps",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAppRequest.mapFields(
        FxStruct_pick([
          "jobConfig",
          "basicAuthCredentials",
          "enableBasicAuth",
          "description",
          "computeRoleArn",
          "enableAutoBranchCreation",
          "cacheConfig",
          "repository",
          "oauthToken",
          "accessToken",
          "enableBranchAutoBuild",
          "platform",
          "tags",
          "customRules",
          "autoBranchCreationPatterns",
          "iamServiceRoleArn",
          "environmentVariables",
          "buildSpec",
          "autoBranchCreationConfig",
          "name",
          "customHeaders",
          "enableBranchAutoDeletion",
        ]),
      ),
    },
    input: Schemas_CreateAppRequest,
    output: Schemas_CreateAppResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const createBackendEnvironmentOperation = () =>
  ({
    name: "CreateBackendEnvironment",
    method: "POST",
    path: "/apps/:appId/backendenvironments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBackendEnvironmentRequest.mapFields(
        FxStruct_pick(["appId"]),
      ),
      payload: Schemas_CreateBackendEnvironmentRequest.mapFields(
        FxStruct_pick(["environmentName", "deploymentArtifacts", "stackName"]),
      ),
    },
    input: Schemas_CreateBackendEnvironmentRequest,
    output: Schemas_CreateBackendEnvironmentResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const createBranchOperation = () =>
  ({
    name: "CreateBranch",
    method: "POST",
    path: "/apps/:appId/branches",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBranchRequest.mapFields(FxStruct_pick(["appId"])),
      payload: Schemas_CreateBranchRequest.mapFields(
        FxStruct_pick([
          "enableAutoBuild",
          "basicAuthCredentials",
          "displayName",
          "enablePerformanceMode",
          "enablePullRequestPreview",
          "enableSkewProtection",
          "enableBasicAuth",
          "branchName",
          "description",
          "computeRoleArn",
          "ttl",
          "tags",
          "backendEnvironmentArn",
          "framework",
          "stage",
          "environmentVariables",
          "buildSpec",
          "enableNotification",
          "backend",
          "pullRequestEnvironmentName",
        ]),
      ),
    },
    input: Schemas_CreateBranchRequest,
    output: Schemas_CreateBranchResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/apps/:appId/branches/:branchName/deployments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDeploymentRequest.mapFields(
        FxStruct_pick(["appId", "branchName"]),
      ),
      payload: Schemas_CreateDeploymentRequest.mapFields(
        FxStruct_pick(["fileMap"]),
      ),
    },
    input: Schemas_CreateDeploymentRequest,
    output: Schemas_CreateDeploymentResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const createDomainAssociationOperation = () =>
  ({
    name: "CreateDomainAssociation",
    method: "POST",
    path: "/apps/:appId/domains",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDomainAssociationRequest.mapFields(
        FxStruct_pick(["appId"]),
      ),
      payload: Schemas_CreateDomainAssociationRequest.mapFields(
        FxStruct_pick([
          "autoSubDomainCreationPatterns",
          "enableAutoSubDomain",
          "certificateSettings",
          "domainName",
          "subDomainSettings",
          "autoSubDomainIAMRole",
        ]),
      ),
    },
    input: Schemas_CreateDomainAssociationRequest,
    output: Schemas_CreateDomainAssociationResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const createWebhookOperation = () =>
  ({
    name: "CreateWebhook",
    method: "POST",
    path: "/apps/:appId/webhooks",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateWebhookRequest.mapFields(FxStruct_pick(["appId"])),
      payload: Schemas_CreateWebhookRequest.mapFields(
        FxStruct_pick(["branchName", "description"]),
      ),
    },
    input: Schemas_CreateWebhookRequest,
    output: Schemas_CreateWebhookResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const deleteAppOperation = () =>
  ({
    name: "DeleteApp",
    method: "DELETE",
    path: "/apps/:appId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAppRequest.mapFields(FxStruct_pick(["appId"])),
    },
    input: Schemas_DeleteAppRequest,
    output: Schemas_DeleteAppResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const deleteBackendEnvironmentOperation = () =>
  ({
    name: "DeleteBackendEnvironment",
    method: "DELETE",
    path: "/apps/:appId/backendenvironments/:environmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBackendEnvironmentRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
    },
    input: Schemas_DeleteBackendEnvironmentRequest,
    output: Schemas_DeleteBackendEnvironmentResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const deleteBranchOperation = () =>
  ({
    name: "DeleteBranch",
    method: "DELETE",
    path: "/apps/:appId/branches/:branchName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBranchRequest.mapFields(
        FxStruct_pick(["appId", "branchName"]),
      ),
    },
    input: Schemas_DeleteBranchRequest,
    output: Schemas_DeleteBranchResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const deleteDomainAssociationOperation = () =>
  ({
    name: "DeleteDomainAssociation",
    method: "DELETE",
    path: "/apps/:appId/domains/:domainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDomainAssociationRequest.mapFields(
        FxStruct_pick(["appId", "domainName"]),
      ),
    },
    input: Schemas_DeleteDomainAssociationRequest,
    output: Schemas_DeleteDomainAssociationResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const deleteJobOperation = () =>
  ({
    name: "DeleteJob",
    method: "DELETE",
    path: "/apps/:appId/branches/:branchName/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteJobRequest.mapFields(
        FxStruct_pick(["jobId", "appId", "branchName"]),
      ),
    },
    input: Schemas_DeleteJobRequest,
    output: Schemas_DeleteJobResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const deleteWebhookOperation = () =>
  ({
    name: "DeleteWebhook",
    method: "DELETE",
    path: "/webhooks/:webhookId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWebhookRequest.mapFields(
        FxStruct_pick(["webhookId"]),
      ),
    },
    input: Schemas_DeleteWebhookRequest,
    output: Schemas_DeleteWebhookResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const generateAccessLogsOperation = () =>
  ({
    name: "GenerateAccessLogs",
    method: "POST",
    path: "/apps/:appId/accesslogs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GenerateAccessLogsRequest.mapFields(
        FxStruct_pick(["appId"]),
      ),
      payload: Schemas_GenerateAccessLogsRequest.mapFields(
        FxStruct_pick(["domainName", "startTime", "endTime"]),
      ),
    },
    input: Schemas_GenerateAccessLogsRequest,
    output: Schemas_GenerateAccessLogsResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const getAppOperation = () =>
  ({
    name: "GetApp",
    method: "GET",
    path: "/apps/:appId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAppRequest.mapFields(FxStruct_pick(["appId"])),
    },
    input: Schemas_GetAppRequest,
    output: Schemas_GetAppResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const getArtifactUrlOperation = () =>
  ({
    name: "GetArtifactUrl",
    method: "GET",
    path: "/artifacts/:artifactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetArtifactUrlRequest.mapFields(
        FxStruct_pick(["artifactId"]),
      ),
    },
    input: Schemas_GetArtifactUrlRequest,
    output: Schemas_GetArtifactUrlResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const getBackendEnvironmentOperation = () =>
  ({
    name: "GetBackendEnvironment",
    method: "GET",
    path: "/apps/:appId/backendenvironments/:environmentName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBackendEnvironmentRequest.mapFields(
        FxStruct_pick(["environmentName", "appId"]),
      ),
    },
    input: Schemas_GetBackendEnvironmentRequest,
    output: Schemas_GetBackendEnvironmentResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const getBranchOperation = () =>
  ({
    name: "GetBranch",
    method: "GET",
    path: "/apps/:appId/branches/:branchName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBranchRequest.mapFields(
        FxStruct_pick(["appId", "branchName"]),
      ),
    },
    input: Schemas_GetBranchRequest,
    output: Schemas_GetBranchResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const getDomainAssociationOperation = () =>
  ({
    name: "GetDomainAssociation",
    method: "GET",
    path: "/apps/:appId/domains/:domainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainAssociationRequest.mapFields(
        FxStruct_pick(["appId", "domainName"]),
      ),
    },
    input: Schemas_GetDomainAssociationRequest,
    output: Schemas_GetDomainAssociationResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const getJobOperation = () =>
  ({
    name: "GetJob",
    method: "GET",
    path: "/apps/:appId/branches/:branchName/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJobRequest.mapFields(
        FxStruct_pick(["jobId", "appId", "branchName"]),
      ),
    },
    input: Schemas_GetJobRequest,
    output: Schemas_GetJobResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const getWebhookOperation = () =>
  ({
    name: "GetWebhook",
    method: "GET",
    path: "/webhooks/:webhookId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWebhookRequest.mapFields(FxStruct_pick(["webhookId"])),
    },
    input: Schemas_GetWebhookRequest,
    output: Schemas_GetWebhookResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const listAppsOperation = () =>
  ({
    name: "ListApps",
    method: "GET",
    path: "/apps",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAppsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAppsRequest,
    output: Schemas_ListAppsResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const listArtifactsOperation = () =>
  ({
    name: "ListArtifacts",
    method: "GET",
    path: "/apps/:appId/branches/:branchName/jobs/:jobId/artifacts",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListArtifactsRequest.mapFields(
        FxStruct_pick(["jobId", "appId", "branchName"]),
      ),
      query: Schemas_ListArtifactsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListArtifactsRequest,
    output: Schemas_ListArtifactsResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const listBackendEnvironmentsOperation = () =>
  ({
    name: "ListBackendEnvironments",
    method: "GET",
    path: "/apps/:appId/backendenvironments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBackendEnvironmentsRequest.mapFields(
        FxStruct_pick(["appId"]),
      ),
      query: Schemas_ListBackendEnvironmentsRequest.mapFields(
        FxStruct_pick(["environmentName", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListBackendEnvironmentsRequest,
    output: Schemas_ListBackendEnvironmentsResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const listBranchesOperation = () =>
  ({
    name: "ListBranches",
    method: "GET",
    path: "/apps/:appId/branches",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBranchesRequest.mapFields(FxStruct_pick(["appId"])),
      query: Schemas_ListBranchesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListBranchesRequest,
    output: Schemas_ListBranchesResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const listDomainAssociationsOperation = () =>
  ({
    name: "ListDomainAssociations",
    method: "GET",
    path: "/apps/:appId/domains",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDomainAssociationsRequest.mapFields(
        FxStruct_pick(["appId"]),
      ),
      query: Schemas_ListDomainAssociationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDomainAssociationsRequest,
    output: Schemas_ListDomainAssociationsResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "GET",
    path: "/apps/:appId/branches/:branchName/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJobsRequest.mapFields(
        FxStruct_pick(["appId", "branchName"]),
      ),
      query: Schemas_ListJobsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListJobsRequest,
    output: Schemas_ListJobsResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorUnauthorizedException,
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
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorResourceNotFoundException,
    ],
  }) as const;

const listWebhooksOperation = () =>
  ({
    name: "ListWebhooks",
    method: "GET",
    path: "/apps/:appId/webhooks",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWebhooksRequest.mapFields(FxStruct_pick(["appId"])),
      query: Schemas_ListWebhooksRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListWebhooksRequest,
    output: Schemas_ListWebhooksResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const startDeploymentOperation = () =>
  ({
    name: "StartDeployment",
    method: "POST",
    path: "/apps/:appId/branches/:branchName/deployments/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartDeploymentRequest.mapFields(
        FxStruct_pick(["appId", "branchName"]),
      ),
      payload: Schemas_StartDeploymentRequest.mapFields(
        FxStruct_pick(["sourceUrl", "sourceUrlType", "jobId"]),
      ),
    },
    input: Schemas_StartDeploymentRequest,
    output: Schemas_StartDeploymentResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const startJobOperation = () =>
  ({
    name: "StartJob",
    method: "POST",
    path: "/apps/:appId/branches/:branchName/jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartJobRequest.mapFields(
        FxStruct_pick(["appId", "branchName"]),
      ),
      payload: Schemas_StartJobRequest.mapFields(
        FxStruct_pick([
          "jobId",
          "jobReason",
          "commitMessage",
          "commitTime",
          "commitId",
          "jobType",
        ]),
      ),
    },
    input: Schemas_StartJobRequest,
    output: Schemas_StartJobResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const stopJobOperation = () =>
  ({
    name: "StopJob",
    method: "DELETE",
    path: "/apps/:appId/branches/:branchName/jobs/:jobId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopJobRequest.mapFields(
        FxStruct_pick(["jobId", "appId", "branchName"]),
      ),
    },
    input: Schemas_StopJobRequest,
    output: Schemas_StopJobResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorLimitExceededException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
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
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorResourceNotFoundException,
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
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorResourceNotFoundException,
    ],
  }) as const;

const updateAppOperation = () =>
  ({
    name: "UpdateApp",
    method: "POST",
    path: "/apps/:appId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAppRequest.mapFields(FxStruct_pick(["appId"])),
      payload: Schemas_UpdateAppRequest.mapFields(
        FxStruct_pick([
          "jobConfig",
          "basicAuthCredentials",
          "enableBasicAuth",
          "description",
          "computeRoleArn",
          "enableAutoBranchCreation",
          "cacheConfig",
          "enableBranchAutoBuild",
          "repository",
          "oauthToken",
          "accessToken",
          "platform",
          "customRules",
          "autoBranchCreationPatterns",
          "iamServiceRoleArn",
          "environmentVariables",
          "buildSpec",
          "autoBranchCreationConfig",
          "name",
          "customHeaders",
          "enableBranchAutoDeletion",
        ]),
      ),
    },
    input: Schemas_UpdateAppRequest,
    output: Schemas_UpdateAppResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const updateBranchOperation = () =>
  ({
    name: "UpdateBranch",
    method: "POST",
    path: "/apps/:appId/branches/:branchName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBranchRequest.mapFields(
        FxStruct_pick(["branchName", "appId"]),
      ),
      payload: Schemas_UpdateBranchRequest.mapFields(
        FxStruct_pick([
          "enableAutoBuild",
          "basicAuthCredentials",
          "displayName",
          "enablePerformanceMode",
          "enablePullRequestPreview",
          "enableSkewProtection",
          "enableBasicAuth",
          "description",
          "computeRoleArn",
          "ttl",
          "backendEnvironmentArn",
          "framework",
          "stage",
          "environmentVariables",
          "buildSpec",
          "enableNotification",
          "backend",
          "pullRequestEnvironmentName",
        ]),
      ),
    },
    input: Schemas_UpdateBranchRequest,
    output: Schemas_UpdateBranchResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const updateDomainAssociationOperation = () =>
  ({
    name: "UpdateDomainAssociation",
    method: "POST",
    path: "/apps/:appId/domains/:domainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDomainAssociationRequest.mapFields(
        FxStruct_pick(["appId", "domainName"]),
      ),
      payload: Schemas_UpdateDomainAssociationRequest.mapFields(
        FxStruct_pick([
          "autoSubDomainCreationPatterns",
          "enableAutoSubDomain",
          "certificateSettings",
          "subDomainSettings",
          "autoSubDomainIAMRole",
        ]),
      ),
    },
    input: Schemas_UpdateDomainAssociationRequest,
    output: Schemas_UpdateDomainAssociationResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

const updateWebhookOperation = () =>
  ({
    name: "UpdateWebhook",
    method: "POST",
    path: "/webhooks/:webhookId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateWebhookRequest.mapFields(
        FxStruct_pick(["webhookId"]),
      ),
      payload: Schemas_UpdateWebhookRequest.mapFields(
        FxStruct_pick(["branchName", "description"]),
      ),
    },
    input: Schemas_UpdateWebhookRequest,
    output: Schemas_UpdateWebhookResponseContent,
    errors: [
      amplifyErrorBadRequestException,
      amplifyErrorDependentServiceFailureException,
      amplifyErrorInternalFailureException,
      amplifyErrorNotFoundException,
      amplifyErrorUnauthorizedException,
    ],
  }) as const;

/** Creates a new Amplify app. */
export const makeCreateApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(createAppOperation()),
  );

/** Creates a new backend environment for an Amplify app. */
export const makeCreateBackendEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(createBackendEnvironmentOperation()),
  );

/** Creates a new branch for an Amplify app. */
export const makeCreateBranch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(createBranchOperation()),
  );

/** Creates a deployment for a manually deployed Amplify app. Manually deployed apps are not connected to a Git repository. */
export const makeCreateDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(createDeploymentOperation()),
  );

/** Creates a new domain association for an Amplify app. This action associates a custom domain with the Amplify app */
export const makeCreateDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(createDomainAssociationOperation()),
  );

/** Creates a new webhook on an Amplify app. */
export const makeCreateWebhook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(createWebhookOperation()),
  );

/** Deletes an existing Amplify app specified by an app ID. */
export const makeDeleteApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(deleteAppOperation()),
  );

/** Deletes a backend environment for an Amplify app. */
export const makeDeleteBackendEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(deleteBackendEnvironmentOperation()),
  );

/** Deletes a branch for an Amplify app. */
export const makeDeleteBranch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(deleteBranchOperation()),
  );

/** Deletes a domain association for an Amplify app. */
export const makeDeleteDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(deleteDomainAssociationOperation()),
  );

/** Deletes a job for a branch of an Amplify app. */
export const makeDeleteJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(deleteJobOperation()),
  );

/** Deletes a webhook. */
export const makeDeleteWebhook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(deleteWebhookOperation()),
  );

/** Returns the website access logs for a specific time range using a presigned URL. */
export const makeGenerateAccessLogs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(generateAccessLogsOperation()),
  );

/** Returns an existing Amplify app specified by an app ID. */
export const makeGetApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(getAppOperation()),
  );

/** Returns the artifact info that corresponds to an artifact id. */
export const makeGetArtifactUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(getArtifactUrlOperation()),
  );

/** Returns a backend environment for an Amplify app. */
export const makeGetBackendEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(getBackendEnvironmentOperation()),
  );

/** Returns a branch for an Amplify app. */
export const makeGetBranch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(getBranchOperation()),
  );

/** Returns the domain information for an Amplify app. */
export const makeGetDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(getDomainAssociationOperation()),
  );

/** Returns a job for a branch of an Amplify app. */
export const makeGetJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(getJobOperation()),
  );

/** Returns the webhook information that corresponds to a specified webhook ID. */
export const makeGetWebhook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(getWebhookOperation()),
  );

/** Returns a list of the existing Amplify apps. This call returns one page. Use listAppsPages to read subsequent pages. */
export const makeListApps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(listAppsOperation()),
  );

/** Returns a list of end-to-end testing artifacts for a specified app, branch, and job. */
export const makeListArtifacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(listArtifactsOperation()),
  );

/** Lists the backend environments for an Amplify app. */
export const makeListBackendEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(listBackendEnvironmentsOperation()),
  );

/** Lists the branches of an Amplify app. This call returns one page. Use listBranchesPages to read subsequent pages. */
export const makeListBranches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(listBranchesOperation()),
  );

/** Returns the domain associations for an Amplify app. This call returns one page. Use listDomainAssociationsPages to read subsequent pages. */
export const makeListDomainAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(listDomainAssociationsOperation()),
  );

/** Lists the jobs for a branch of an Amplify app. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(listJobsOperation()),
  );

/** Returns a list of tags for a specified Amazon Resource Name (ARN). */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(listTagsForResourceOperation()),
  );

/** Returns a list of webhooks for an Amplify app. */
export const makeListWebhooks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(listWebhooksOperation()),
  );

/** Starts a deployment for a manually deployed app. Manually deployed apps are not connected to a Git repository. */
export const makeStartDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(startDeploymentOperation()),
  );

/** Starts a new job for a branch of an Amplify app. */
export const makeStartJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(startJobOperation()),
  );

/** Stops a job that is in progress for a branch of an Amplify app. */
export const makeStopJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(stopJobOperation()),
  );

/** Tags the resource with a tag key and value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(tagResourceOperation()),
  );

/** Untags a resource with a specified Amazon Resource Name (ARN). Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(untagResourceOperation()),
  );

/** Updates an existing Amplify app. */
export const makeUpdateApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(updateAppOperation()),
  );

/** Updates a branch for an Amplify app. */
export const makeUpdateBranch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(updateBranchOperation()),
  );

/** Creates a new domain association for an Amplify app. */
export const makeUpdateDomainAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(updateDomainAssociationOperation()),
  );

/** Updates a webhook. */
export const makeUpdateWebhook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(amplifyService)(updateWebhookOperation()),
  );

/** The makeAmplifyClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAmplifyClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(amplifyService);
    const bindOperationPages = aws.bindOperationPages(amplifyService);
    const listAppsOperationDefinition = listAppsOperation();
    const listBranchesOperationDefinition = listBranchesOperation();
    const listDomainAssociationsOperationDefinition =
      listDomainAssociationsOperation();
    const listJobsOperationDefinition = listJobsOperation();
    return {
      /** Creates a new Amplify app. */
      createApp: bindOperation(createAppOperation()),
      /** Creates a new backend environment for an Amplify app. */
      createBackendEnvironment: bindOperation(
        createBackendEnvironmentOperation(),
      ),
      /** Creates a new branch for an Amplify app. */
      createBranch: bindOperation(createBranchOperation()),
      /** Creates a deployment for a manually deployed Amplify app. Manually deployed apps are not connected to a Git repository. */
      createDeployment: bindOperation(createDeploymentOperation()),
      /** Creates a new domain association for an Amplify app. This action associates a custom domain with the Amplify app */
      createDomainAssociation: bindOperation(
        createDomainAssociationOperation(),
      ),
      /** Creates a new webhook on an Amplify app. */
      createWebhook: bindOperation(createWebhookOperation()),
      /** Deletes an existing Amplify app specified by an app ID. */
      deleteApp: bindOperation(deleteAppOperation()),
      /** Deletes a backend environment for an Amplify app. */
      deleteBackendEnvironment: bindOperation(
        deleteBackendEnvironmentOperation(),
      ),
      /** Deletes a branch for an Amplify app. */
      deleteBranch: bindOperation(deleteBranchOperation()),
      /** Deletes a domain association for an Amplify app. */
      deleteDomainAssociation: bindOperation(
        deleteDomainAssociationOperation(),
      ),
      /** Deletes a job for a branch of an Amplify app. */
      deleteJob: bindOperation(deleteJobOperation()),
      /** Deletes a webhook. */
      deleteWebhook: bindOperation(deleteWebhookOperation()),
      /** Returns the website access logs for a specific time range using a presigned URL. */
      generateAccessLogs: bindOperation(generateAccessLogsOperation()),
      /** Returns an existing Amplify app specified by an app ID. */
      getApp: bindOperation(getAppOperation()),
      /** Returns the artifact info that corresponds to an artifact id. */
      getArtifactUrl: bindOperation(getArtifactUrlOperation()),
      /** Returns a backend environment for an Amplify app. */
      getBackendEnvironment: bindOperation(getBackendEnvironmentOperation()),
      /** Returns a branch for an Amplify app. */
      getBranch: bindOperation(getBranchOperation()),
      /** Returns the domain information for an Amplify app. */
      getDomainAssociation: bindOperation(getDomainAssociationOperation()),
      /** Returns a job for a branch of an Amplify app. */
      getJob: bindOperation(getJobOperation()),
      /** Returns the webhook information that corresponds to a specified webhook ID. */
      getWebhook: bindOperation(getWebhookOperation()),
      /** Returns a list of the existing Amplify apps. This call returns one page. Use listAppsPages to read subsequent pages. */
      listApps: bindOperation(listAppsOperationDefinition),
      /** Returns a list of end-to-end testing artifacts for a specified app, branch, and job. */
      listArtifacts: bindOperation(listArtifactsOperation()),
      /** Lists the backend environments for an Amplify app. */
      listBackendEnvironments: bindOperation(
        listBackendEnvironmentsOperation(),
      ),
      /** Lists the branches of an Amplify app. This call returns one page. Use listBranchesPages to read subsequent pages. */
      listBranches: bindOperation(listBranchesOperationDefinition),
      /** Returns the domain associations for an Amplify app. This call returns one page. Use listDomainAssociationsPages to read subsequent pages. */
      listDomainAssociations: bindOperation(
        listDomainAssociationsOperationDefinition,
      ),
      /** Lists the jobs for a branch of an Amplify app. This call returns one page. Use listJobsPages to read subsequent pages. */
      listJobs: bindOperation(listJobsOperationDefinition),
      /** Returns a list of tags for a specified Amazon Resource Name (ARN). */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns a list of webhooks for an Amplify app. */
      listWebhooks: bindOperation(listWebhooksOperation()),
      /** Starts a deployment for a manually deployed app. Manually deployed apps are not connected to a Git repository. */
      startDeployment: bindOperation(startDeploymentOperation()),
      /** Starts a new job for a branch of an Amplify app. */
      startJob: bindOperation(startJobOperation()),
      /** Stops a job that is in progress for a branch of an Amplify app. */
      stopJob: bindOperation(stopJobOperation()),
      /** Tags the resource with a tag key and value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Untags a resource with a specified Amazon Resource Name (ARN). Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing Amplify app. */
      updateApp: bindOperation(updateAppOperation()),
      /** Updates a branch for an Amplify app. */
      updateBranch: bindOperation(updateBranchOperation()),
      /** Creates a new domain association for an Amplify app. */
      updateDomainAssociation: bindOperation(
        updateDomainAssociationOperation(),
      ),
      /** Updates a webhook. */
      updateWebhook: bindOperation(updateWebhookOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppsPages: bindOperationPages(listAppsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBranchesPages: bindOperationPages(listBranchesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainAssociationsPages: bindOperationPages(
        listDomainAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobsPages: bindOperationPages(listJobsOperationDefinition),
    };
  },
);
