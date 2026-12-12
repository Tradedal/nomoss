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
  CancelBatchJobExecutionRequest as Schemas_CancelBatchJobExecutionRequest,
  ConflictException as Schemas_ConflictException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateDataSetExportTaskRequest as Schemas_CreateDataSetExportTaskRequest,
  CreateDataSetExportTaskResponseContent as Schemas_CreateDataSetExportTaskResponseContent,
  CreateDataSetImportTaskRequest as Schemas_CreateDataSetImportTaskRequest,
  CreateDataSetImportTaskResponseContent as Schemas_CreateDataSetImportTaskResponseContent,
  CreateDeploymentRequest as Schemas_CreateDeploymentRequest,
  CreateDeploymentResponseContent as Schemas_CreateDeploymentResponseContent,
  CreateEnvironmentRequest as Schemas_CreateEnvironmentRequest,
  CreateEnvironmentResponseContent as Schemas_CreateEnvironmentResponseContent,
  DeleteApplicationFromEnvironmentRequest as Schemas_DeleteApplicationFromEnvironmentRequest,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteEnvironmentRequest as Schemas_DeleteEnvironmentRequest,
  ExecutionTimeoutException as Schemas_ExecutionTimeoutException,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetApplicationVersionRequest as Schemas_GetApplicationVersionRequest,
  GetApplicationVersionResponseContent as Schemas_GetApplicationVersionResponseContent,
  GetBatchJobExecutionRequest as Schemas_GetBatchJobExecutionRequest,
  GetBatchJobExecutionResponseContent as Schemas_GetBatchJobExecutionResponseContent,
  GetDataSetDetailsRequest as Schemas_GetDataSetDetailsRequest,
  GetDataSetDetailsResponseContent as Schemas_GetDataSetDetailsResponseContent,
  GetDataSetExportTaskRequest as Schemas_GetDataSetExportTaskRequest,
  GetDataSetExportTaskResponseContent as Schemas_GetDataSetExportTaskResponseContent,
  GetDataSetImportTaskRequest as Schemas_GetDataSetImportTaskRequest,
  GetDataSetImportTaskResponseContent as Schemas_GetDataSetImportTaskResponseContent,
  GetDeploymentRequest as Schemas_GetDeploymentRequest,
  GetDeploymentResponseContent as Schemas_GetDeploymentResponseContent,
  GetEnvironmentRequest as Schemas_GetEnvironmentRequest,
  GetEnvironmentResponseContent as Schemas_GetEnvironmentResponseContent,
  GetSignedBluinsightsUrlResponseContent as Schemas_GetSignedBluinsightsUrlResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListApplicationVersionsRequest as Schemas_ListApplicationVersionsRequest,
  ListApplicationVersionsResponseContent as Schemas_ListApplicationVersionsResponseContent,
  ListBatchJobDefinitionsRequest as Schemas_ListBatchJobDefinitionsRequest,
  ListBatchJobDefinitionsResponseContent as Schemas_ListBatchJobDefinitionsResponseContent,
  ListBatchJobExecutionsRequest as Schemas_ListBatchJobExecutionsRequest,
  ListBatchJobExecutionsResponseContent as Schemas_ListBatchJobExecutionsResponseContent,
  ListBatchJobRestartPointsRequest as Schemas_ListBatchJobRestartPointsRequest,
  ListBatchJobRestartPointsResponseContent as Schemas_ListBatchJobRestartPointsResponseContent,
  ListDataSetExportHistoryRequest as Schemas_ListDataSetExportHistoryRequest,
  ListDataSetExportHistoryResponseContent as Schemas_ListDataSetExportHistoryResponseContent,
  ListDataSetImportHistoryRequest as Schemas_ListDataSetImportHistoryRequest,
  ListDataSetImportHistoryResponseContent as Schemas_ListDataSetImportHistoryResponseContent,
  ListDataSetsRequest as Schemas_ListDataSetsRequest,
  ListDataSetsResponseContent as Schemas_ListDataSetsResponseContent,
  ListDeploymentsRequest as Schemas_ListDeploymentsRequest,
  ListDeploymentsResponseContent as Schemas_ListDeploymentsResponseContent,
  ListEngineVersionsRequest as Schemas_ListEngineVersionsRequest,
  ListEngineVersionsResponseContent as Schemas_ListEngineVersionsResponseContent,
  ListEnvironmentsRequest as Schemas_ListEnvironmentsRequest,
  ListEnvironmentsResponseContent as Schemas_ListEnvironmentsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartApplicationRequest as Schemas_StartApplicationRequest,
  StartBatchJobRequest as Schemas_StartBatchJobRequest,
  StartBatchJobResponseContent as Schemas_StartBatchJobResponseContent,
  StopApplicationRequest as Schemas_StopApplicationRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  Unit as Schemas_Unit,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponseContent as Schemas_UpdateApplicationResponseContent,
  UpdateEnvironmentRequest as Schemas_UpdateEnvironmentRequest,
  UpdateEnvironmentResponseContent as Schemas_UpdateEnvironmentResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const m2Service: AwsServiceDefinition = {
  service: "com.amazonaws.m2#AwsSupernovaControlPlaneService",
  version: "2021-04-28",
  protocol: "restJson1",
  signingName: "m2",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://m2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://m2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://m2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://m2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://m2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://m2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://m2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://m2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://m2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://m2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://m2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://m2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://m2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://m2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://m2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://m2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://m2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://m2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://m2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://m2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://m2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://m2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://m2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://m2-fips.{region}.api.amazonwebservices.eu",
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

const m2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const m2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const m2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const m2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const m2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const m2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const m2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const m2ErrorExecutionTimeoutException = {
  name: "ExecutionTimeoutException",
  retryable: {},
  schema: Schemas_ExecutionTimeoutException,
};

const m2ErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: Schemas_ServiceUnavailableException,
};

const cancelBatchJobExecutionOperation = () =>
  ({
    name: "CancelBatchJobExecution",
    method: "POST",
    path: "/applications/:applicationId/batch-job-executions/:executionId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelBatchJobExecutionRequest.mapFields(
        FxStruct_pick(["executionId", "applicationId"]),
      ),
      payload: Schemas_CancelBatchJobExecutionRequest.mapFields(
        FxStruct_pick(["authSecretsManagerArn"]),
      ),
    },
    input: Schemas_CancelBatchJobExecutionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/applications",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "roleArn",
          "name",
          "description",
          "engineType",
          "definition",
          "kmsKeyId",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorServiceQuotaExceededException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const createDataSetExportTaskOperation = () =>
  ({
    name: "CreateDataSetExportTask",
    method: "POST",
    path: "/applications/:applicationId/dataset-export-task",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataSetExportTaskRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateDataSetExportTaskRequest.mapFields(
        FxStruct_pick(["exportConfig", "clientToken", "kmsKeyId"]),
      ),
    },
    input: Schemas_CreateDataSetExportTaskRequest,
    output: Schemas_CreateDataSetExportTaskResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorServiceQuotaExceededException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const createDataSetImportTaskOperation = () =>
  ({
    name: "CreateDataSetImportTask",
    method: "POST",
    path: "/applications/:applicationId/dataset-import-task",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataSetImportTaskRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateDataSetImportTaskRequest.mapFields(
        FxStruct_pick(["importConfig", "clientToken"]),
      ),
    },
    input: Schemas_CreateDataSetImportTaskRequest,
    output: Schemas_CreateDataSetImportTaskResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorServiceQuotaExceededException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/applications/:applicationId/deployments",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDeploymentRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_CreateDeploymentRequest.mapFields(
        FxStruct_pick(["applicationVersion", "environmentId", "clientToken"]),
      ),
    },
    input: Schemas_CreateDeploymentRequest,
    output: Schemas_CreateDeploymentResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorServiceQuotaExceededException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const createEnvironmentOperation = () =>
  ({
    name: "CreateEnvironment",
    method: "POST",
    path: "/environments",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateEnvironmentRequest.mapFields(
        FxStruct_pick([
          "engineVersion",
          "clientToken",
          "instanceType",
          "description",
          "engineType",
          "highAvailabilityConfig",
          "tags",
          "securityGroupIds",
          "preferredMaintenanceWindow",
          "name",
          "publiclyAccessible",
          "storageConfigurations",
          "kmsKeyId",
          "networkType",
          "subnetIds",
        ]),
      ),
    },
    input: Schemas_CreateEnvironmentRequest,
    output: Schemas_CreateEnvironmentResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorServiceQuotaExceededException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/applications/:applicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const deleteApplicationFromEnvironmentOperation = () =>
  ({
    name: "DeleteApplicationFromEnvironment",
    method: "DELETE",
    path: "/applications/:applicationId/environment/:environmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApplicationFromEnvironmentRequest.mapFields(
        FxStruct_pick(["environmentId", "applicationId"]),
      ),
    },
    input: Schemas_DeleteApplicationFromEnvironmentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    name: "DeleteEnvironment",
    method: "DELETE",
    path: "/environments/:environmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentRequest.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
    },
    input: Schemas_DeleteEnvironmentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/applications/:applicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const getApplicationVersionOperation = () =>
  ({
    name: "GetApplicationVersion",
    method: "GET",
    path: "/applications/:applicationId/versions/:applicationVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationVersionRequest.mapFields(
        FxStruct_pick(["applicationVersion", "applicationId"]),
      ),
    },
    input: Schemas_GetApplicationVersionRequest,
    output: Schemas_GetApplicationVersionResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const getBatchJobExecutionOperation = () =>
  ({
    name: "GetBatchJobExecution",
    method: "GET",
    path: "/applications/:applicationId/batch-job-executions/:executionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBatchJobExecutionRequest.mapFields(
        FxStruct_pick(["executionId", "applicationId"]),
      ),
    },
    input: Schemas_GetBatchJobExecutionRequest,
    output: Schemas_GetBatchJobExecutionResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const getDataSetDetailsOperation = () =>
  ({
    name: "GetDataSetDetails",
    method: "GET",
    path: "/applications/:applicationId/datasets/:dataSetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataSetDetailsRequest.mapFields(
        FxStruct_pick(["dataSetName", "applicationId"]),
      ),
    },
    input: Schemas_GetDataSetDetailsRequest,
    output: Schemas_GetDataSetDetailsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorExecutionTimeoutException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorServiceUnavailableException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const getDataSetExportTaskOperation = () =>
  ({
    name: "GetDataSetExportTask",
    method: "GET",
    path: "/applications/:applicationId/dataset-export-tasks/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataSetExportTaskRequest.mapFields(
        FxStruct_pick(["applicationId", "taskId"]),
      ),
    },
    input: Schemas_GetDataSetExportTaskRequest,
    output: Schemas_GetDataSetExportTaskResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const getDataSetImportTaskOperation = () =>
  ({
    name: "GetDataSetImportTask",
    method: "GET",
    path: "/applications/:applicationId/dataset-import-tasks/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataSetImportTaskRequest.mapFields(
        FxStruct_pick(["applicationId", "taskId"]),
      ),
    },
    input: Schemas_GetDataSetImportTaskRequest,
    output: Schemas_GetDataSetImportTaskResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "GET",
    path: "/applications/:applicationId/deployments/:deploymentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeploymentRequest.mapFields(
        FxStruct_pick(["deploymentId", "applicationId"]),
      ),
    },
    input: Schemas_GetDeploymentRequest,
    output: Schemas_GetDeploymentResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    name: "GetEnvironment",
    method: "GET",
    path: "/environments/:environmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentRequest.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
    },
    input: Schemas_GetEnvironmentRequest,
    output: Schemas_GetEnvironmentResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const getSignedBluinsightsUrlOperation = () =>
  ({
    name: "GetSignedBluinsightsUrl",
    method: "GET",
    path: "/signed-bi-url",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetSignedBluinsightsUrlResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorThrottlingException,
    ],
  }) as const;

const listApplicationVersionsOperation = () =>
  ({
    name: "ListApplicationVersions",
    method: "GET",
    path: "/applications/:applicationId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListApplicationVersionsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListApplicationVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListApplicationVersionsRequest,
    output: Schemas_ListApplicationVersionsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "GET",
    path: "/applications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["names", "environmentId", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listBatchJobDefinitionsOperation = () =>
  ({
    name: "ListBatchJobDefinitions",
    method: "GET",
    path: "/applications/:applicationId/batch-job-definitions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBatchJobDefinitionsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListBatchJobDefinitionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "prefix"]),
      ),
    },
    input: Schemas_ListBatchJobDefinitionsRequest,
    output: Schemas_ListBatchJobDefinitionsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listBatchJobExecutionsOperation = () =>
  ({
    name: "ListBatchJobExecutions",
    method: "GET",
    path: "/applications/:applicationId/batch-job-executions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBatchJobExecutionsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListBatchJobExecutionsRequest.mapFields(
        FxStruct_pick([
          "jobName",
          "executionIds",
          "nextToken",
          "maxResults",
          "startedAfter",
          "startedBefore",
          "status",
        ]),
      ),
    },
    input: Schemas_ListBatchJobExecutionsRequest,
    output: Schemas_ListBatchJobExecutionsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listBatchJobRestartPointsOperation = () =>
  ({
    name: "ListBatchJobRestartPoints",
    method: "GET",
    path: "/applications/:applicationId/batch-job-executions/:executionId/steps",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBatchJobRestartPointsRequest.mapFields(
        FxStruct_pick(["executionId", "applicationId"]),
      ),
      query: Schemas_ListBatchJobRestartPointsRequest.mapFields(
        FxStruct_pick(["authSecretsManagerArn"]),
      ),
    },
    input: Schemas_ListBatchJobRestartPointsRequest,
    output: Schemas_ListBatchJobRestartPointsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listDataSetExportHistoryOperation = () =>
  ({
    name: "ListDataSetExportHistory",
    method: "GET",
    path: "/applications/:applicationId/dataset-export-tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSetExportHistoryRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListDataSetExportHistoryRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataSetExportHistoryRequest,
    output: Schemas_ListDataSetExportHistoryResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listDataSetImportHistoryOperation = () =>
  ({
    name: "ListDataSetImportHistory",
    method: "GET",
    path: "/applications/:applicationId/dataset-import-tasks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSetImportHistoryRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListDataSetImportHistoryRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDataSetImportHistoryRequest,
    output: Schemas_ListDataSetImportHistoryResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listDataSetsOperation = () =>
  ({
    name: "ListDataSets",
    method: "GET",
    path: "/applications/:applicationId/datasets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSetsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListDataSetsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "prefix", "nameFilter"]),
      ),
    },
    input: Schemas_ListDataSetsRequest,
    output: Schemas_ListDataSetsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorExecutionTimeoutException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorServiceUnavailableException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listDeploymentsOperation = () =>
  ({
    name: "ListDeployments",
    method: "GET",
    path: "/applications/:applicationId/deployments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDeploymentsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListDeploymentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDeploymentsRequest,
    output: Schemas_ListDeploymentsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listEngineVersionsOperation = () =>
  ({
    name: "ListEngineVersions",
    method: "GET",
    path: "/engine-versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEngineVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "engineType"]),
      ),
    },
    input: Schemas_ListEngineVersionsRequest,
    output: Schemas_ListEngineVersionsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "GET",
    path: "/environments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEnvironmentsRequest.mapFields(
        FxStruct_pick(["names", "nextToken", "maxResults", "engineType"]),
      ),
    },
    input: Schemas_ListEnvironmentsRequest,
    output: Schemas_ListEnvironmentsResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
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
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const startApplicationOperation = () =>
  ({
    name: "StartApplication",
    method: "POST",
    path: "/applications/:applicationId/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
    },
    input: Schemas_StartApplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const startBatchJobOperation = () =>
  ({
    name: "StartBatchJob",
    method: "POST",
    path: "/applications/:applicationId/batch-job",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartBatchJobRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_StartBatchJobRequest.mapFields(
        FxStruct_pick([
          "batchJobIdentifier",
          "authSecretsManagerArn",
          "jobParams",
        ]),
      ),
    },
    input: Schemas_StartBatchJobRequest,
    output: Schemas_StartBatchJobResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const stopApplicationOperation = () =>
  ({
    name: "StopApplication",
    method: "POST",
    path: "/applications/:applicationId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_StopApplicationRequest.mapFields(
        FxStruct_pick(["forceStop"]),
      ),
    },
    input: Schemas_StopApplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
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
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorServiceQuotaExceededException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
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
      m2ErrorAccessDeniedException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "PATCH",
    path: "/applications/:applicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick([
          "description",
          "definition",
          "currentApplicationVersion",
        ]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

const updateEnvironmentOperation = () =>
  ({
    name: "UpdateEnvironment",
    method: "PATCH",
    path: "/environments/:environmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEnvironmentRequest.mapFields(
        FxStruct_pick(["environmentId"]),
      ),
      payload: Schemas_UpdateEnvironmentRequest.mapFields(
        FxStruct_pick([
          "engineVersion",
          "applyDuringMaintenanceWindow",
          "instanceType",
          "preferredMaintenanceWindow",
          "forceUpdate",
          "desiredCapacity",
        ]),
      ),
    },
    input: Schemas_UpdateEnvironmentRequest,
    output: Schemas_UpdateEnvironmentResponseContent,
    errors: [
      m2ErrorAccessDeniedException,
      m2ErrorConflictException,
      m2ErrorInternalServerException,
      m2ErrorResourceNotFoundException,
      m2ErrorServiceQuotaExceededException,
      m2ErrorThrottlingException,
      m2ErrorValidationException,
    ],
  }) as const;

/** Cancels the running of a specific batch job execution. Success means AWS accepted the request. */
export const makeCancelBatchJobExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(cancelBatchJobExecutionOperation()),
  );

/** Creates a new application with given parameters. Requires an existing runtime environment and application definition file. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(createApplicationOperation()),
  );

/** Starts a data set export task for a specific application. */
export const makeCreateDataSetExportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(createDataSetExportTaskOperation()),
  );

/** Starts a data set import task for a specific application. */
export const makeCreateDataSetImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(createDataSetImportTaskOperation()),
  );

/** Creates and starts a deployment to deploy an application into a runtime environment. */
export const makeCreateDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(createDeploymentOperation()),
  );

/** Creates a runtime environment for a given runtime engine. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(createEnvironmentOperation()),
  );

/** Deletes a specific application. You cannot delete a running application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(deleteApplicationOperation()),
  );

/** Deletes a specific application from the specific runtime environment where it was previously deployed. You cannot delete a runtime environment using DeleteEnvironment if any application has ever been deployed to it. This API removes the association of the application with the runtime environment so you can delete the environment smoothly. Success means AWS accepted the request. */
export const makeDeleteApplicationFromEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(deleteApplicationFromEnvironmentOperation()),
  );

/** Deletes a specific runtime environment. The environment cannot contain deployed applications. If it does, you must delete those applications before you delete the environment. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(deleteEnvironmentOperation()),
  );

/** Describes the details of a specific application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(getApplicationOperation()),
  );

/** Returns details about a specific version of a specific application. */
export const makeGetApplicationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(getApplicationVersionOperation()),
  );

/** Gets the details of a specific batch job execution for a specific application. */
export const makeGetBatchJobExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(getBatchJobExecutionOperation()),
  );

/** Gets the details of a specific data set. */
export const makeGetDataSetDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(getDataSetDetailsOperation()),
  );

/** Gets the status of a data set import task initiated with the CreateDataSetExportTask operation. */
export const makeGetDataSetExportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(getDataSetExportTaskOperation()),
  );

/** Gets the status of a data set import task initiated with the CreateDataSetImportTask operation. */
export const makeGetDataSetImportTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(getDataSetImportTaskOperation()),
  );

/** Gets details of a specific deployment with a given deployment identifier. */
export const makeGetDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(getDeploymentOperation()),
  );

/** Describes a specific runtime environment. */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(getEnvironmentOperation()),
  );

/** Gets a single sign-on URL that can be used to connect to AWS Blu Insights. */
export const makeGetSignedBluinsightsUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(getSignedBluinsightsUrlOperation()),
  );

/** Returns a list of the application versions for a specific application. This call returns one page. Use listApplicationVersionsPages to read subsequent pages. */
export const makeListApplicationVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listApplicationVersionsOperation()),
  );

/** Lists the applications associated with a specific Amazon Web Services account. You can provide the unique identifier of a specific runtime environment in a query parameter to see all applications associated with that environment. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listApplicationsOperation()),
  );

/** Lists all the available batch job definitions based on the batch job resources uploaded during the application creation. You can use the batch job definitions in the list to start a batch job. This call returns one page. Use listBatchJobDefinitionsPages to read subsequent pages. */
export const makeListBatchJobDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listBatchJobDefinitionsOperation()),
  );

/** Lists historical, current, and scheduled batch job executions for a specific application. This call returns one page. Use listBatchJobExecutionsPages to read subsequent pages. */
export const makeListBatchJobExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listBatchJobExecutionsOperation()),
  );

/** Lists all the job steps for a JCL file to restart a batch job. This is only applicable for Micro Focus engine with versions 8.0.6 and above. */
export const makeListBatchJobRestartPoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listBatchJobRestartPointsOperation()),
  );

/** Lists the data set exports for the specified application. This call returns one page. Use listDataSetExportHistoryPages to read subsequent pages. */
export const makeListDataSetExportHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listDataSetExportHistoryOperation()),
  );

/** Lists the data set imports for the specified application. This call returns one page. Use listDataSetImportHistoryPages to read subsequent pages. */
export const makeListDataSetImportHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listDataSetImportHistoryOperation()),
  );

/** Lists the data sets imported for a specific application. In Amazon Web Services Mainframe Modernization, data sets are associated with applications deployed on runtime environments. This is known as importing data sets. Currently, Amazon Web Services Mainframe Modernization can import data sets into catalogs using CreateDataSetImportTask. This call returns one page. Use listDataSetsPages to read subsequent pages. */
export const makeListDataSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listDataSetsOperation()),
  );

/** Returns a list of all deployments of a specific application. A deployment is a combination of a specific application and a specific version of that application. Each deployment is mapped to a particular application version. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
export const makeListDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listDeploymentsOperation()),
  );

/** Lists the available engine versions. This call returns one page. Use listEngineVersionsPages to read subsequent pages. */
export const makeListEngineVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listEngineVersionsOperation()),
  );

/** Lists the runtime environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listEnvironmentsOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(listTagsForResourceOperation()),
  );

/** Starts an application that is currently stopped. Success means AWS accepted the request. */
export const makeStartApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(startApplicationOperation()),
  );

/** Starts a batch job and returns the unique identifier of this execution of the batch job. The associated application must be running in order to start the batch job. */
export const makeStartBatchJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(startBatchJobOperation()),
  );

/** Stops a running application. Success means AWS accepted the request. */
export const makeStopApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(stopApplicationOperation()),
  );

/** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(untagResourceOperation()),
  );

/** Updates an application and creates a new version. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(updateApplicationOperation()),
  );

/** Updates the configuration details for a specific runtime environment. */
export const makeUpdateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(m2Service)(updateEnvironmentOperation()),
  );

/** The makem2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makem2Client = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(m2Service);
  const bindOperationPages = aws.bindOperationPages(m2Service);
  const listApplicationVersionsOperationDefinition =
    listApplicationVersionsOperation();
  const listApplicationsOperationDefinition = listApplicationsOperation();
  const listBatchJobDefinitionsOperationDefinition =
    listBatchJobDefinitionsOperation();
  const listBatchJobExecutionsOperationDefinition =
    listBatchJobExecutionsOperation();
  const listDataSetExportHistoryOperationDefinition =
    listDataSetExportHistoryOperation();
  const listDataSetImportHistoryOperationDefinition =
    listDataSetImportHistoryOperation();
  const listDataSetsOperationDefinition = listDataSetsOperation();
  const listDeploymentsOperationDefinition = listDeploymentsOperation();
  const listEngineVersionsOperationDefinition = listEngineVersionsOperation();
  const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
  return {
    /** Cancels the running of a specific batch job execution. Success means AWS accepted the request. */
    cancelBatchJobExecution: bindOperation(cancelBatchJobExecutionOperation()),
    /** Creates a new application with given parameters. Requires an existing runtime environment and application definition file. */
    createApplication: bindOperation(createApplicationOperation()),
    /** Starts a data set export task for a specific application. */
    createDataSetExportTask: bindOperation(createDataSetExportTaskOperation()),
    /** Starts a data set import task for a specific application. */
    createDataSetImportTask: bindOperation(createDataSetImportTaskOperation()),
    /** Creates and starts a deployment to deploy an application into a runtime environment. */
    createDeployment: bindOperation(createDeploymentOperation()),
    /** Creates a runtime environment for a given runtime engine. */
    createEnvironment: bindOperation(createEnvironmentOperation()),
    /** Deletes a specific application. You cannot delete a running application. Success means AWS accepted the request. */
    deleteApplication: bindOperation(deleteApplicationOperation()),
    /** Deletes a specific application from the specific runtime environment where it was previously deployed. You cannot delete a runtime environment using DeleteEnvironment if any application has ever been deployed to it. This API removes the association of the application with the runtime environment so you can delete the environment smoothly. Success means AWS accepted the request. */
    deleteApplicationFromEnvironment: bindOperation(
      deleteApplicationFromEnvironmentOperation(),
    ),
    /** Deletes a specific runtime environment. The environment cannot contain deployed applications. If it does, you must delete those applications before you delete the environment. Success means AWS accepted the request. */
    deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
    /** Describes the details of a specific application. */
    getApplication: bindOperation(getApplicationOperation()),
    /** Returns details about a specific version of a specific application. */
    getApplicationVersion: bindOperation(getApplicationVersionOperation()),
    /** Gets the details of a specific batch job execution for a specific application. */
    getBatchJobExecution: bindOperation(getBatchJobExecutionOperation()),
    /** Gets the details of a specific data set. */
    getDataSetDetails: bindOperation(getDataSetDetailsOperation()),
    /** Gets the status of a data set import task initiated with the CreateDataSetExportTask operation. */
    getDataSetExportTask: bindOperation(getDataSetExportTaskOperation()),
    /** Gets the status of a data set import task initiated with the CreateDataSetImportTask operation. */
    getDataSetImportTask: bindOperation(getDataSetImportTaskOperation()),
    /** Gets details of a specific deployment with a given deployment identifier. */
    getDeployment: bindOperation(getDeploymentOperation()),
    /** Describes a specific runtime environment. */
    getEnvironment: bindOperation(getEnvironmentOperation()),
    /** Gets a single sign-on URL that can be used to connect to AWS Blu Insights. */
    getSignedBluinsightsUrl: bindOperation(getSignedBluinsightsUrlOperation()),
    /** Returns a list of the application versions for a specific application. This call returns one page. Use listApplicationVersionsPages to read subsequent pages. */
    listApplicationVersions: bindOperation(
      listApplicationVersionsOperationDefinition,
    ),
    /** Lists the applications associated with a specific Amazon Web Services account. You can provide the unique identifier of a specific runtime environment in a query parameter to see all applications associated with that environment. This call returns one page. Use listApplicationsPages to read subsequent pages. */
    listApplications: bindOperation(listApplicationsOperationDefinition),
    /** Lists all the available batch job definitions based on the batch job resources uploaded during the application creation. You can use the batch job definitions in the list to start a batch job. This call returns one page. Use listBatchJobDefinitionsPages to read subsequent pages. */
    listBatchJobDefinitions: bindOperation(
      listBatchJobDefinitionsOperationDefinition,
    ),
    /** Lists historical, current, and scheduled batch job executions for a specific application. This call returns one page. Use listBatchJobExecutionsPages to read subsequent pages. */
    listBatchJobExecutions: bindOperation(
      listBatchJobExecutionsOperationDefinition,
    ),
    /** Lists all the job steps for a JCL file to restart a batch job. This is only applicable for Micro Focus engine with versions 8.0.6 and above. */
    listBatchJobRestartPoints: bindOperation(
      listBatchJobRestartPointsOperation(),
    ),
    /** Lists the data set exports for the specified application. This call returns one page. Use listDataSetExportHistoryPages to read subsequent pages. */
    listDataSetExportHistory: bindOperation(
      listDataSetExportHistoryOperationDefinition,
    ),
    /** Lists the data set imports for the specified application. This call returns one page. Use listDataSetImportHistoryPages to read subsequent pages. */
    listDataSetImportHistory: bindOperation(
      listDataSetImportHistoryOperationDefinition,
    ),
    /** Lists the data sets imported for a specific application. In Amazon Web Services Mainframe Modernization, data sets are associated with applications deployed on runtime environments. This is known as importing data sets. Currently, Amazon Web Services Mainframe Modernization can import data sets into catalogs using CreateDataSetImportTask. This call returns one page. Use listDataSetsPages to read subsequent pages. */
    listDataSets: bindOperation(listDataSetsOperationDefinition),
    /** Returns a list of all deployments of a specific application. A deployment is a combination of a specific application and a specific version of that application. Each deployment is mapped to a particular application version. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
    listDeployments: bindOperation(listDeploymentsOperationDefinition),
    /** Lists the available engine versions. This call returns one page. Use listEngineVersionsPages to read subsequent pages. */
    listEngineVersions: bindOperation(listEngineVersionsOperationDefinition),
    /** Lists the runtime environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
    listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
    /** Lists the tags for the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Starts an application that is currently stopped. Success means AWS accepted the request. */
    startApplication: bindOperation(startApplicationOperation()),
    /** Starts a batch job and returns the unique identifier of this execution of the batch job. The associated application must be running in order to start the batch job. */
    startBatchJob: bindOperation(startBatchJobOperation()),
    /** Stops a running application. Success means AWS accepted the request. */
    stopApplication: bindOperation(stopApplicationOperation()),
    /** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an application and creates a new version. */
    updateApplication: bindOperation(updateApplicationOperation()),
    /** Updates the configuration details for a specific runtime environment. */
    updateEnvironment: bindOperation(updateEnvironmentOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationVersionsPages: bindOperationPages(
      listApplicationVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationsPages: bindOperationPages(
      listApplicationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBatchJobDefinitionsPages: bindOperationPages(
      listBatchJobDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBatchJobExecutionsPages: bindOperationPages(
      listBatchJobExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataSetExportHistoryPages: bindOperationPages(
      listDataSetExportHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataSetImportHistoryPages: bindOperationPages(
      listDataSetImportHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataSetsPages: bindOperationPages(listDataSetsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentsPages: bindOperationPages(
      listDeploymentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEngineVersionsPages: bindOperationPages(
      listEngineVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEnvironmentsPages: bindOperationPages(
      listEnvironmentsOperationDefinition,
    ),
  };
});
