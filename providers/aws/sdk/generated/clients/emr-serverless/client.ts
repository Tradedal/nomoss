import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  CancelJobRunRequest,
  CancelJobRunResponseContent,
  ConflictException,
  CreateApplicationRequest,
  CreateApplicationResponseContent,
  DeleteApplicationRequest,
  GetApplicationRequest,
  GetApplicationResponseContent,
  GetDashboardForJobRunRequest,
  GetDashboardForJobRunResponseContent,
  GetJobRunRequest,
  GetJobRunResponseContent,
  GetResourceDashboardRequest,
  GetResourceDashboardResponseContent,
  GetSessionEndpointRequest,
  GetSessionEndpointResponseContent,
  GetSessionRequest,
  GetSessionResponseContent,
  InternalServerException,
  ListApplicationsRequest,
  ListApplicationsResponseContent,
  ListJobRunAttemptsRequest,
  ListJobRunAttemptsResponseContent,
  ListJobRunsRequest,
  ListJobRunsResponseContent,
  ListSessionsRequest,
  ListSessionsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartApplicationRequest,
  StartJobRunRequest,
  StartJobRunResponseContent,
  StartSessionRequest,
  StartSessionResponseContent,
  StopApplicationRequest,
  TagResourceRequest,
  TerminateSessionRequest,
  TerminateSessionResponseContent,
  UntagResourceRequest,
  UpdateApplicationRequest,
  UpdateApplicationResponseContent,
  ValidationException,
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
  schema: InternalServerException,
};

const emrServerlessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const emrServerlessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const emrServerlessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const emrServerlessErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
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
      params: CancelJobRunRequest.mapFields(
        pick(["applicationId", "jobRunId"]),
      ),
      query: CancelJobRunRequest.mapFields(
        pick(["shutdownGracePeriodInSeconds"]),
      ),
    },
    input: CancelJobRunRequest,
    output: CancelJobRunResponseContent,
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
      payload: CreateApplicationRequest.mapFields(
        pick([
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
    input: CreateApplicationRequest,
    output: CreateApplicationResponseContent,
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
      params: DeleteApplicationRequest.mapFields(pick(["applicationId"])),
    },
    input: DeleteApplicationRequest,
    output: Empty(200),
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
      params: GetApplicationRequest.mapFields(pick(["applicationId"])),
    },
    input: GetApplicationRequest,
    output: GetApplicationResponseContent,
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
      params: GetDashboardForJobRunRequest.mapFields(
        pick(["applicationId", "jobRunId"]),
      ),
      query: GetDashboardForJobRunRequest.mapFields(
        pick(["accessSystemProfileLogs", "attempt"]),
      ),
    },
    input: GetDashboardForJobRunRequest,
    output: GetDashboardForJobRunResponseContent,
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
      params: GetJobRunRequest.mapFields(pick(["applicationId", "jobRunId"])),
      query: GetJobRunRequest.mapFields(pick(["attempt"])),
    },
    input: GetJobRunRequest,
    output: GetJobRunResponseContent,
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
      params: GetResourceDashboardRequest.mapFields(pick(["applicationId"])),
      query: GetResourceDashboardRequest.mapFields(
        pick(["resourceId", "accessSystemProfileLogs", "resourceType"]),
      ),
    },
    input: GetResourceDashboardRequest,
    output: GetResourceDashboardResponseContent,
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
      params: GetSessionRequest.mapFields(pick(["sessionId", "applicationId"])),
    },
    input: GetSessionRequest,
    output: GetSessionResponseContent,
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
      params: GetSessionEndpointRequest.mapFields(
        pick(["sessionId", "applicationId"]),
      ),
    },
    input: GetSessionEndpointRequest,
    output: GetSessionEndpointResponseContent,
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
      query: ListApplicationsRequest.mapFields(
        pick(["nextToken", "maxResults", "states"]),
      ),
    },
    input: ListApplicationsRequest,
    output: ListApplicationsResponseContent,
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
      params: ListJobRunAttemptsRequest.mapFields(
        pick(["applicationId", "jobRunId"]),
      ),
      query: ListJobRunAttemptsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListJobRunAttemptsRequest,
    output: ListJobRunAttemptsResponseContent,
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
      params: ListJobRunsRequest.mapFields(pick(["applicationId"])),
      query: ListJobRunsRequest.mapFields(
        pick([
          "mode",
          "createdAtAfter",
          "nextToken",
          "maxResults",
          "createdAtBefore",
          "states",
        ]),
      ),
    },
    input: ListJobRunsRequest,
    output: ListJobRunsResponseContent,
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
      params: ListSessionsRequest.mapFields(pick(["applicationId"])),
      query: ListSessionsRequest.mapFields(
        pick([
          "createdAtAfter",
          "nextToken",
          "maxResults",
          "createdAtBefore",
          "states",
        ]),
      ),
    },
    input: ListSessionsRequest,
    output: ListSessionsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: StartApplicationRequest.mapFields(pick(["applicationId"])),
    },
    input: StartApplicationRequest,
    output: Empty(200),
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
      params: StartJobRunRequest.mapFields(pick(["applicationId"])),
      payload: StartJobRunRequest.mapFields(
        pick([
          "executionTimeoutMinutes",
          "mode",
          "configurationOverrides",
          "retryPolicy",
          "executionRoleArn",
          "clientToken",
          "flexExecution",
          "name",
          "jobDriver",
          "executionIamPolicy",
          "tags",
        ]),
      ),
    },
    input: StartJobRunRequest,
    output: StartJobRunResponseContent,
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
      params: StartSessionRequest.mapFields(pick(["applicationId"])),
      payload: StartSessionRequest.mapFields(
        pick([
          "configurationOverrides",
          "executionRoleArn",
          "clientToken",
          "idleTimeoutMinutes",
          "name",
          "tags",
        ]),
      ),
    },
    input: StartSessionRequest,
    output: StartSessionResponseContent,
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
      params: StopApplicationRequest.mapFields(pick(["applicationId"])),
    },
    input: StopApplicationRequest,
    output: Empty(200),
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: TerminateSessionRequest.mapFields(
        pick(["sessionId", "applicationId"]),
      ),
    },
    input: TerminateSessionRequest,
    output: TerminateSessionResponseContent,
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateApplicationRequest.mapFields(pick(["applicationId"])),
      payload: UpdateApplicationRequest.mapFields(
        pick([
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
    input: UpdateApplicationRequest,
    output: UpdateApplicationResponseContent,
    errors: [
      emrServerlessErrorInternalServerException,
      emrServerlessErrorResourceNotFoundException,
      emrServerlessErrorValidationException,
    ],
  }) as const;

/** Cancels a job run. */
export const makeCancelJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(cancelJobRunOperation()),
  );

/** Creates an application. */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(createApplicationOperation()),
  );

/** Deletes an application. An application has to be in a stopped or created state in order to be deleted. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(deleteApplicationOperation()),
  );

/** Displays detailed information about a specified application. */
export const makeGetApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getApplicationOperation()),
  );

/** Creates and returns a URL that you can use to access the application UIs for a job run. */
export const makeGetDashboardForJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getDashboardForJobRunOperation()),
  );

/** Displays detailed information about a job run. */
export const makeGetJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getJobRunOperation()),
  );

/** Returns a URL that you can use to access the application UIs for a specified resource, such as a session. */
export const makeGetResourceDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getResourceDashboardOperation()),
  );

/** Displays detailed information about a session. */
export const makeGetSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getSessionOperation()),
  );

/** Returns the session endpoint URL and a time-limited authentication token for the specified session. Use the endpoint and token to connect a client to the session. Call this operation again when the authentication token expires to obtain a new token. */
export const makeGetSessionEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(getSessionEndpointOperation()),
  );

/** Lists applications based on a set of parameters. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listApplicationsOperation()),
  );

/** Lists all attempt of a job run. This call returns one page. Use listJobRunAttemptsPages to read subsequent pages. */
export const makeListJobRunAttempts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listJobRunAttemptsOperation()),
  );

/** Lists job runs based on a set of parameters. This call returns one page. Use listJobRunsPages to read subsequent pages. */
export const makeListJobRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listJobRunsOperation()),
  );

/** Lists sessions for the specified application. You can filter sessions by state and creation time. This call returns one page. Use listSessionsPages to read subsequent pages. */
export const makeListSessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listSessionsOperation()),
  );

/** Lists the tags assigned to the resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(listTagsForResourceOperation()),
  );

/** Starts a specified application and initializes initial capacity if configured. Success means AWS accepted the request. */
export const makeStartApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(startApplicationOperation()),
  );

/** Starts a job run. */
export const makeStartJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(startJobRunOperation()),
  );

/** Creates and starts a new session on the specified application. The application must be in the STARTED state or have AutoStart enabled, and have interactive sessions enabled. This operation is supported for EMR release 7.13.0 and later. */
export const makeStartSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(startSessionOperation()),
  );

/** Stops a specified application and releases initial capacity if configured. All scheduled and running jobs must be completed or cancelled before stopping an application. Success means AWS accepted the request. */
export const makeStopApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(stopApplicationOperation()),
  );

/** Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize your Amazon Web Services resources by attributes such as purpose, owner, or environment. When you have many resources of the same type, you can quickly identify a specific resource based on the tags you've assigned to it. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(tagResourceOperation()),
  );

/** Terminates the specified session. After you terminate a session, it enters the TERMINATING state and then the TERMINATED state. You can still access the Spark History Server for a terminated session through the GetResourceDashboard operation. */
export const makeTerminateSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(terminateSessionOperation()),
  );

/** Removes tags from resources. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(untagResourceOperation()),
  );

/** Updates a specified application. An application has to be in a stopped or created state in order to be updated. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(emrServerlessService)(updateApplicationOperation()),
  );

/** The makeEMRServerlessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEMRServerlessClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
});
