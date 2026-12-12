import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  CancelJobRunRequest as Schemas_CancelJobRunRequest,
  CancelJobRunResponseContent as Schemas_CancelJobRunResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetDashboardForJobRunRequest as Schemas_GetDashboardForJobRunRequest,
  GetDashboardForJobRunResponseContent as Schemas_GetDashboardForJobRunResponseContent,
  GetJobRunRequest as Schemas_GetJobRunRequest,
  GetJobRunResponseContent as Schemas_GetJobRunResponseContent,
  GetResourceDashboardRequest as Schemas_GetResourceDashboardRequest,
  GetResourceDashboardResponseContent as Schemas_GetResourceDashboardResponseContent,
  GetSessionEndpointRequest as Schemas_GetSessionEndpointRequest,
  GetSessionEndpointResponseContent as Schemas_GetSessionEndpointResponseContent,
  GetSessionRequest as Schemas_GetSessionRequest,
  GetSessionResponseContent as Schemas_GetSessionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListJobRunAttemptsRequest as Schemas_ListJobRunAttemptsRequest,
  ListJobRunAttemptsResponseContent as Schemas_ListJobRunAttemptsResponseContent,
  ListJobRunsRequest as Schemas_ListJobRunsRequest,
  ListJobRunsResponseContent as Schemas_ListJobRunsResponseContent,
  ListSessionsRequest as Schemas_ListSessionsRequest,
  ListSessionsResponseContent as Schemas_ListSessionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartApplicationRequest as Schemas_StartApplicationRequest,
  StartJobRunRequest as Schemas_StartJobRunRequest,
  StartJobRunResponseContent as Schemas_StartJobRunResponseContent,
  StartSessionRequest as Schemas_StartSessionRequest,
  StartSessionResponseContent as Schemas_StartSessionResponseContent,
  StopApplicationRequest as Schemas_StopApplicationRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TerminateSessionRequest as Schemas_TerminateSessionRequest,
  TerminateSessionResponseContent as Schemas_TerminateSessionResponseContent,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateApplicationResponseContent as Schemas_UpdateApplicationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const emrServerlessService: AwsServiceDefinition = {
  service: "com.amazonaws.emrserverless#AwsToledoWebService",
  version: "2021-07-13",
  protocol: "restJson1",
  signingName: "emr-serverless",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://emr-serverless.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://emr-serverless.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://emr-serverless.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://emr-serverless.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://emr-serverless.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://emr-serverless.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://emr-serverless-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://emr-serverless-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://emr-serverless-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://emr-serverless-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://emr-serverless-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://emr-serverless-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://emr-serverless.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://emr-serverless.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://emr-serverless.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://emr-serverless.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://emr-serverless.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://emr-serverless.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://emr-serverless-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://emr-serverless-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://emr-serverless-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://emr-serverless-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://emr-serverless-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://emr-serverless-fips.{region}.api.amazonwebservices.eu",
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

const emrServerlessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const emrServerlessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const emrServerlessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const emrServerlessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const emrServerlessErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const cancelJobRunOperation = () =>
  ({
    name: "CancelJobRun",
    method: "DELETE",
    path: "/applications/:applicationId/jobruns/:jobRunId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelJobRunRequest.mapFields(
        FxStruct_pick(["applicationId", "jobRunId"]),
      ),
      query: Schemas_CancelJobRunRequest.mapFields(
        FxStruct_pick(["shutdownGracePeriodInSeconds"]),
      ),
    },
    input: Schemas_CancelJobRunRequest,
    output: Schemas_CancelJobRunResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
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
          "identityCenterConfiguration",
          "networkConfiguration",
          "clientToken",
          "interactiveConfiguration",
          "initialCapacity",
          "releaseLabel",
          "diskEncryptionConfiguration",
          "type",
          "tags",
          "autoStopConfiguration",
          "imageConfiguration",
          "runtimeConfiguration",
          "workerTypeSpecifications",
          "monitoringConfiguration",
          "name",
          "jobLevelCostAllocationConfiguration",
          "autoStartConfiguration",
          "schedulerConfiguration",
          "maximumCapacity",
          "architecture",
        ]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      emrServerlessErrorConflictException,
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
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
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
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
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const getDashboardForJobRunOperation = () =>
  ({
    name: "GetDashboardForJobRun",
    method: "GET",
    path: "/applications/:applicationId/jobruns/:jobRunId/dashboard",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDashboardForJobRunRequest.mapFields(
        FxStruct_pick(["applicationId", "jobRunId"]),
      ),
      query: Schemas_GetDashboardForJobRunRequest.mapFields(
        FxStruct_pick(["accessSystemProfileLogs", "attempt"]),
      ),
    },
    input: Schemas_GetDashboardForJobRunRequest,
    output: Schemas_GetDashboardForJobRunResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const getJobRunOperation = () =>
  ({
    name: "GetJobRun",
    method: "GET",
    path: "/applications/:applicationId/jobruns/:jobRunId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJobRunRequest.mapFields(
        FxStruct_pick(["applicationId", "jobRunId"]),
      ),
      query: Schemas_GetJobRunRequest.mapFields(FxStruct_pick(["attempt"])),
    },
    input: Schemas_GetJobRunRequest,
    output: Schemas_GetJobRunResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const getResourceDashboardOperation = () =>
  ({
    name: "GetResourceDashboard",
    method: "GET",
    path: "/applications/:applicationId/dashboard",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourceDashboardRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_GetResourceDashboardRequest.mapFields(
        FxStruct_pick([
          "resourceId",
          "accessSystemProfileLogs",
          "resourceType",
        ]),
      ),
    },
    input: Schemas_GetResourceDashboardRequest,
    output: Schemas_GetResourceDashboardResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const getSessionOperation = () =>
  ({
    name: "GetSession",
    method: "GET",
    path: "/applications/:applicationId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSessionRequest.mapFields(
        FxStruct_pick(["sessionId", "applicationId"]),
      ),
    },
    input: Schemas_GetSessionRequest,
    output: Schemas_GetSessionResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const getSessionEndpointOperation = () =>
  ({
    name: "GetSessionEndpoint",
    method: "GET",
    path: "/applications/:applicationId/sessions/:sessionId/endpoint",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSessionEndpointRequest.mapFields(
        FxStruct_pick(["sessionId", "applicationId"]),
      ),
    },
    input: Schemas_GetSessionEndpointRequest,
    output: Schemas_GetSessionEndpointResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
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
        FxStruct_pick(["nextToken", "maxResults", "states"]),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const listJobRunAttemptsOperation = () =>
  ({
    name: "ListJobRunAttempts",
    method: "GET",
    path: "/applications/:applicationId/jobruns/:jobRunId/attempts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJobRunAttemptsRequest.mapFields(
        FxStruct_pick(["applicationId", "jobRunId"]),
      ),
      query: Schemas_ListJobRunAttemptsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListJobRunAttemptsRequest,
    output: Schemas_ListJobRunAttemptsResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const listJobRunsOperation = () =>
  ({
    name: "ListJobRuns",
    method: "GET",
    path: "/applications/:applicationId/jobruns",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJobRunsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListJobRunsRequest.mapFields(
        FxStruct_pick([
          "mode",
          "createdAtAfter",
          "nextToken",
          "maxResults",
          "createdAtBefore",
          "states",
        ]),
      ),
    },
    input: Schemas_ListJobRunsRequest,
    output: Schemas_ListJobRunsResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const listSessionsOperation = () =>
  ({
    name: "ListSessions",
    method: "GET",
    path: "/applications/:applicationId/sessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      query: Schemas_ListSessionsRequest.mapFields(
        FxStruct_pick([
          "createdAtAfter",
          "nextToken",
          "maxResults",
          "createdAtBefore",
          "states",
        ]),
      ),
    },
    input: Schemas_ListSessionsRequest,
    output: Schemas_ListSessionsResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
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
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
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
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorServiceQuotaExceededException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const startJobRunOperation = () =>
  ({
    name: "StartJobRun",
    method: "POST",
    path: "/applications/:applicationId/jobruns",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartJobRunRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_StartJobRunRequest.mapFields(
        FxStruct_pick([
          "executionTimeoutMinutes",
          "mode",
          "configurationOverrides",
          "retryPolicy",
          "executionRoleArn",
          "clientToken",
          "name",
          "jobDriver",
          "executionIamPolicy",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartJobRunRequest,
    output: Schemas_StartJobRunResponseContent,
    errors: [
      emrServerlessErrorConflictException,
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const startSessionOperation = () =>
  ({
    name: "StartSession",
    method: "POST",
    path: "/applications/:applicationId/sessions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartSessionRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_StartSessionRequest.mapFields(
        FxStruct_pick([
          "configurationOverrides",
          "executionRoleArn",
          "clientToken",
          "idleTimeoutMinutes",
          "name",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartSessionRequest,
    output: Schemas_StartSessionResponseContent,
    errors: [
      emrServerlessErrorConflictException,
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorServiceQuotaExceededException,
      emrServerlessErrorValidationException,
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
    },
    input: Schemas_StopApplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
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
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const terminateSessionOperation = () =>
  ({
    name: "TerminateSession",
    method: "DELETE",
    path: "/applications/:applicationId/sessions/:sessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TerminateSessionRequest.mapFields(
        FxStruct_pick(["sessionId", "applicationId"]),
      ),
    },
    input: Schemas_TerminateSessionRequest,
    output: Schemas_TerminateSessionResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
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
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "PATCH",
    path: "/applications/:applicationId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["applicationId"]),
      ),
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick([
          "identityCenterConfiguration",
          "networkConfiguration",
          "clientToken",
          "interactiveConfiguration",
          "initialCapacity",
          "releaseLabel",
          "diskEncryptionConfiguration",
          "autoStopConfiguration",
          "imageConfiguration",
          "runtimeConfiguration",
          "workerTypeSpecifications",
          "monitoringConfiguration",
          "jobLevelCostAllocationConfiguration",
          "autoStartConfiguration",
          "schedulerConfiguration",
          "maximumCapacity",
          "architecture",
        ]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: Schemas_UpdateApplicationResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

/** Cancels a job run. */
export const makeCancelJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(cancelJobRunOperation()),
  );

/** Creates an application. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(createApplicationOperation()),
  );

/** Deletes an application. An application has to be in a stopped or created state in order to be deleted. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(deleteApplicationOperation()),
  );

/** Displays detailed information about a specified application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getApplicationOperation()),
  );

/** Creates and returns a URL that you can use to access the application UIs for a job run. */
export const makeGetDashboardForJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getDashboardForJobRunOperation()),
  );

/** Displays detailed information about a job run. */
export const makeGetJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getJobRunOperation()),
  );

/** Returns a URL that you can use to access the application UIs for a specified resource, such as a session. */
export const makeGetResourceDashboard = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getResourceDashboardOperation()),
  );

/** Displays detailed information about a session. */
export const makeGetSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getSessionOperation()),
  );

/** Returns the session endpoint URL and a time-limited authentication token for the specified session. Use the endpoint and token to connect a client to the session. Call this operation again when the authentication token expires to obtain a new token. */
export const makeGetSessionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getSessionEndpointOperation()),
  );

/** Lists applications based on a set of parameters. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listApplicationsOperation()),
  );

/** Lists all attempt of a job run. This call returns one page. Use listJobRunAttemptsPages to read subsequent pages. */
export const makeListJobRunAttempts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listJobRunAttemptsOperation()),
  );

/** Lists job runs based on a set of parameters. This call returns one page. Use listJobRunsPages to read subsequent pages. */
export const makeListJobRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listJobRunsOperation()),
  );

/** Lists sessions for the specified application. You can filter sessions by state and creation time. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listSessionsOperation()),
  );

/** Lists the tags assigned to the resources. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listTagsForResourceOperation()),
  );

/** Starts a specified application and initializes initial capacity if configured. Success means AWS accepted the request. */
export const makeStartApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(startApplicationOperation()),
  );

/** Starts a job run. */
export const makeStartJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(startJobRunOperation()),
  );

/** Creates and starts a new session on the specified application. The application must be in the STARTED state or have AutoStart enabled, and have interactive sessions enabled. This operation is supported for EMR release 7.13.0 and later. */
export const makeStartSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(startSessionOperation()),
  );

/** Stops a specified application and releases initial capacity if configured. All scheduled and running jobs must be completed or cancelled before stopping an application. Success means AWS accepted the request. */
export const makeStopApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(stopApplicationOperation()),
  );

/** Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize your Amazon Web Services resources by attributes such as purpose, owner, or environment. When you have many resources of the same type, you can quickly identify a specific resource based on the tags you've assigned to it. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(tagResourceOperation()),
  );

/** Terminates the specified session. After you terminate a session, it enters the TERMINATING state and then the TERMINATED state. You can still access the Spark History Server for a terminated session through the GetResourceDashboard operation. */
export const makeTerminateSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(terminateSessionOperation()),
  );

/** Removes tags from resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(untagResourceOperation()),
  );

/** Updates a specified application. An application has to be in a stopped or created state in order to be updated. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(updateApplicationOperation()),
  );

/** The makeEMRServerlessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEMRServerlessClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(emrServerlessService);
    const bindOperationPages = aws.bindOperationPages(emrServerlessService);
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listJobRunAttemptsOperationDefinition = listJobRunAttemptsOperation();
    const listJobRunsOperationDefinition = listJobRunsOperation();
    const listSessionsOperationDefinition = listSessionsOperation();
    return {
      /** Cancels a job run. */
      cancelJobRun: bindOperation(cancelJobRunOperation()),
      /** Creates an application. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Deletes an application. An application has to be in a stopped or created state in order to be deleted. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Displays detailed information about a specified application. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Creates and returns a URL that you can use to access the application UIs for a job run. */
      getDashboardForJobRun: bindOperation(getDashboardForJobRunOperation()),
      /** Displays detailed information about a job run. */
      getJobRun: bindOperation(getJobRunOperation()),
      /** Returns a URL that you can use to access the application UIs for a specified resource, such as a session. */
      getResourceDashboard: bindOperation(getResourceDashboardOperation()),
      /** Displays detailed information about a session. */
      getSession: bindOperation(getSessionOperation()),
      /** Returns the session endpoint URL and a time-limited authentication token for the specified session. Use the endpoint and token to connect a client to the session. Call this operation again when the authentication token expires to obtain a new token. */
      getSessionEndpoint: bindOperation(getSessionEndpointOperation()),
      /** Lists applications based on a set of parameters. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Lists all attempt of a job run. This call returns one page. Use listJobRunAttemptsPages to read subsequent pages. */
      listJobRunAttempts: bindOperation(listJobRunAttemptsOperationDefinition),
      /** Lists job runs based on a set of parameters. This call returns one page. Use listJobRunsPages to read subsequent pages. */
      listJobRuns: bindOperation(listJobRunsOperationDefinition),
      /** Lists sessions for the specified application. You can filter sessions by state and creation time. This call returns one page. Use listSessionsPages to read subsequent pages. */
      listSessions: bindOperation(listSessionsOperationDefinition),
      /** Lists the tags assigned to the resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts a specified application and initializes initial capacity if configured. Success means AWS accepted the request. */
      startApplication: bindOperation(startApplicationOperation()),
      /** Starts a job run. */
      startJobRun: bindOperation(startJobRunOperation()),
      /** Creates and starts a new session on the specified application. The application must be in the STARTED state or have AutoStart enabled, and have interactive sessions enabled. This operation is supported for EMR release 7.13.0 and later. */
      startSession: bindOperation(startSessionOperation()),
      /** Stops a specified application and releases initial capacity if configured. All scheduled and running jobs must be completed or cancelled before stopping an application. Success means AWS accepted the request. */
      stopApplication: bindOperation(stopApplicationOperation()),
      /** Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize your Amazon Web Services resources by attributes such as purpose, owner, or environment. When you have many resources of the same type, you can quickly identify a specific resource based on the tags you've assigned to it. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Terminates the specified session. After you terminate a session, it enters the TERMINATING state and then the TERMINATED state. You can still access the Spark History Server for a terminated session through the GetResourceDashboard operation. */
      terminateSession: bindOperation(terminateSessionOperation()),
      /** Removes tags from resources. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a specified application. An application has to be in a stopped or created state in order to be updated. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobRunAttemptsPages: bindOperationPages(
        listJobRunAttemptsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobRunsPages: bindOperationPages(listJobRunsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSessionsPages: bindOperationPages(listSessionsOperationDefinition),
    };
  },
);
