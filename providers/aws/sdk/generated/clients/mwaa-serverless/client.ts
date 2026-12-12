import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateWorkflowRequest as Schemas_CreateWorkflowRequest,
  CreateWorkflowResponse as Schemas_CreateWorkflowResponse,
  DeleteWorkflowRequest as Schemas_DeleteWorkflowRequest,
  DeleteWorkflowResponse as Schemas_DeleteWorkflowResponse,
  GetTaskInstanceRequest as Schemas_GetTaskInstanceRequest,
  GetTaskInstanceResponse as Schemas_GetTaskInstanceResponse,
  GetWorkflowRequest as Schemas_GetWorkflowRequest,
  GetWorkflowResponse as Schemas_GetWorkflowResponse,
  GetWorkflowRunRequest as Schemas_GetWorkflowRunRequest,
  GetWorkflowRunResponse as Schemas_GetWorkflowRunResponse,
  InternalServerException as Schemas_InternalServerException,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTaskInstancesRequest as Schemas_ListTaskInstancesRequest,
  ListTaskInstancesResponse as Schemas_ListTaskInstancesResponse,
  ListWorkflowRunsRequest as Schemas_ListWorkflowRunsRequest,
  ListWorkflowRunsResponse as Schemas_ListWorkflowRunsResponse,
  ListWorkflowsRequest as Schemas_ListWorkflowsRequest,
  ListWorkflowsResponse as Schemas_ListWorkflowsResponse,
  ListWorkflowVersionsRequest as Schemas_ListWorkflowVersionsRequest,
  ListWorkflowVersionsResponse as Schemas_ListWorkflowVersionsResponse,
  OperationTimeoutException as Schemas_OperationTimeoutException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartWorkflowRunRequest as Schemas_StartWorkflowRunRequest,
  StartWorkflowRunResponse as Schemas_StartWorkflowRunResponse,
  StopWorkflowRunRequest as Schemas_StopWorkflowRunRequest,
  StopWorkflowRunResponse as Schemas_StopWorkflowRunResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateWorkflowRequest as Schemas_UpdateWorkflowRequest,
  UpdateWorkflowResponse as Schemas_UpdateWorkflowResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const mwaaServerlessService: AwsServiceDefinition = {
  service: "com.amazonaws.mwaaserverless#AmazonMWAAServerless",
  version: "2024-07-26",
  protocol: "awsJson1_0",
  signingName: "airflow-serverless",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://airflow-serverless.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://airflow-serverless.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://airflow-serverless.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://airflow-serverless.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://airflow-serverless.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://airflow-serverless.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://airflow-serverless-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://airflow-serverless-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://airflow-serverless-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://airflow-serverless-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://airflow-serverless-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://airflow-serverless-fips.{region}.api.amazonwebservices.eu",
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
  },
};

const mwaaServerlessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const mwaaServerlessErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const mwaaServerlessErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const mwaaServerlessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const mwaaServerlessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const mwaaServerlessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const mwaaServerlessErrorOperationTimeoutException = {
  name: "OperationTimeoutException",
  retryable: null,
  schema: Schemas_OperationTimeoutException,
};

const mwaaServerlessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createWorkflowOperation = () =>
  ({
    name: "CreateWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.CreateWorkflow",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateWorkflowRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateWorkflowRequest,
    output: Schemas_CreateWorkflowResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorServiceQuotaExceededException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorConflictException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const deleteWorkflowOperation = () =>
  ({
    name: "DeleteWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.DeleteWorkflow",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteWorkflowRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteWorkflowRequest,
    output: Schemas_DeleteWorkflowResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const getTaskInstanceOperation = () =>
  ({
    name: "GetTaskInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.GetTaskInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetTaskInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetTaskInstanceRequest,
    output: Schemas_GetTaskInstanceResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const getWorkflowOperation = () =>
  ({
    name: "GetWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.GetWorkflow",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetWorkflowRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetWorkflowRequest,
    output: Schemas_GetWorkflowResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const getWorkflowRunOperation = () =>
  ({
    name: "GetWorkflowRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.GetWorkflowRun",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetWorkflowRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetWorkflowRunRequest,
    output: Schemas_GetWorkflowRunResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const listTaskInstancesOperation = () =>
  ({
    name: "ListTaskInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.ListTaskInstances",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTaskInstancesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTaskInstancesRequest,
    output: Schemas_ListTaskInstancesResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const listWorkflowRunsOperation = () =>
  ({
    name: "ListWorkflowRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.ListWorkflowRuns",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkflowRunsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListWorkflowRunsRequest,
    output: Schemas_ListWorkflowRunsResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const listWorkflowVersionsOperation = () =>
  ({
    name: "ListWorkflowVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.ListWorkflowVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkflowVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListWorkflowVersionsRequest,
    output: Schemas_ListWorkflowVersionsResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const listWorkflowsOperation = () =>
  ({
    name: "ListWorkflows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.ListWorkflows",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkflowsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListWorkflowsRequest,
    output: Schemas_ListWorkflowsResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const startWorkflowRunOperation = () =>
  ({
    name: "StartWorkflowRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.StartWorkflowRun",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_StartWorkflowRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartWorkflowRunRequest,
    output: Schemas_StartWorkflowRunResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorServiceQuotaExceededException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorConflictException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const stopWorkflowRunOperation = () =>
  ({
    name: "StopWorkflowRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.StopWorkflowRun",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StopWorkflowRunRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopWorkflowRunRequest,
    output: Schemas_StopWorkflowRunResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

const updateWorkflowOperation = () =>
  ({
    name: "UpdateWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.UpdateWorkflow",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateWorkflowRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateWorkflowRequest,
    output: Schemas_UpdateWorkflowResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorServiceQuotaExceededException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorResourceNotFoundException,
      mwaaServerlessErrorConflictException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

/** Creates a new workflow in Amazon Managed Workflows for Apache Airflow Serverless. This operation initializes a workflow with the specified configuration including the workflow definition, execution role, and optional settings for encryption, logging, and networking. You must provide the workflow definition as a YAML file stored in Amazon S3 that defines the DAG structure using supported Amazon Web Services operators. Amazon Managed Workflows for Apache Airflow Serverless automatically creates the first version of the workflow and sets up the necessary execution environment with multi-tenant isolation and security controls. */
export const makeCreateWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(createWorkflowOperation()),
  );

/** Deletes a workflow and all its versions. This operation permanently removes the workflow and cannot be undone. Amazon Managed Workflows for Apache Airflow Serverless ensures that all associated resources are properly cleaned up, including stopping any running executions, removing scheduled triggers, and cleaning up execution history. The deletion process respects the multi-tenant isolation boundaries and ensures that no residual data or configurations remain that could affect other customers or workflows. */
export const makeDeleteWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(deleteWorkflowOperation()),
  );

/** Retrieves detailed information about a specific task instance within a workflow run. Task instances represent individual tasks that are executed as part of a workflow in the Amazon Managed Workflows for Apache Airflow Serverless environment. Each task instance runs in an isolated ECS container with dedicated resources and security boundaries. The service tracks task execution state, retry attempts, and provides detailed timing and error information for troubleshooting and monitoring purposes. */
export const makeGetTaskInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(getTaskInstanceOperation()),
  );

/** Retrieves detailed information about a workflow, including its configuration, status, and metadata. */
export const makeGetWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(getWorkflowOperation()),
  );

/** Retrieves detailed information about a specific workflow run, including its status, execution details, and task instances. */
export const makeGetWorkflowRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(getWorkflowRunOperation()),
  );

/** Lists all tags that are associated with a specified Amazon Managed Workflows for Apache Airflow Serverless resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listTagsForResourceOperation()),
  );

/** Lists all task instances for a specific workflow run, with optional pagination support. This call returns one page. Use listTaskInstancesPages to read subsequent pages. */
export const makeListTaskInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listTaskInstancesOperation()),
  );

/** Lists all runs for a specified workflow, with optional pagination and filtering support. This call returns one page. Use listWorkflowRunsPages to read subsequent pages. */
export const makeListWorkflowRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listWorkflowRunsOperation()),
  );

/** Lists all versions of a specified workflow, with optional pagination support. This call returns one page. Use listWorkflowVersionsPages to read subsequent pages. */
export const makeListWorkflowVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listWorkflowVersionsOperation()),
  );

/** Lists all workflows in your account, with optional pagination support. This operation returns summary information for workflows, showing only the most recently created version of each workflow. Amazon Managed Workflows for Apache Airflow Serverless maintains workflow metadata in a highly available, distributed storage system that enables efficient querying and filtering. The service implements proper access controls to ensure you can only view workflows that you have permissions to access, supporting both individual and team-based workflow management scenarios. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
export const makeListWorkflows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listWorkflowsOperation()),
  );

/** Starts a new execution of a workflow. This operation creates a workflow run that executes the tasks that are defined in the workflow. Amazon Managed Workflows for Apache Airflow Serverless schedules the workflow execution across its managed Airflow environment, automatically scaling ECS worker tasks based on the workload. The service handles task isolation, dependency resolution, and provides comprehensive monitoring and logging throughout the execution lifecycle. */
export const makeStartWorkflowRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(startWorkflowRunOperation()),
  );

/** Stops a running workflow execution. This operation terminates all running tasks and prevents new tasks from starting. Amazon Managed Workflows for Apache Airflow Serverless gracefully shuts down the workflow execution by stopping task scheduling and terminating active ECS worker containers. The operation transitions the workflow run to a STOPPING state and then to STOPPED once all cleanup is complete. In-flight tasks may complete or be terminated depending on their current execution state. */
export const makeStopWorkflowRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(stopWorkflowRunOperation()),
  );

/** Adds tags to an Amazon Managed Workflows for Apache Airflow Serverless resource. Tags are key-value pairs that help you organize and categorize your resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(tagResourceOperation()),
  );

/** Removes tags from an Amazon Managed Workflows for Apache Airflow Serverless resource. This operation removes the specified tags from the resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(untagResourceOperation()),
  );

/** Updates an existing workflow with new configuration settings. This operation allows you to modify the workflow definition, role, and other settings. When you update a workflow, Amazon Managed Workflows for Apache Airflow Serverless automatically creates a new version with the updated configuration and disables scheduling on all previous versions to ensure only one version is actively scheduled at a time. The update operation maintains workflow history while providing a clean transition to the new configuration. */
export const makeUpdateWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(updateWorkflowOperation()),
  );

/** The makeMWAAServerlessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMWAAServerlessClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mwaaServerlessService);
    const bindOperationPages = aws.bindOperationPages(mwaaServerlessService);
    const listTaskInstancesOperationDefinition = listTaskInstancesOperation();
    const listWorkflowRunsOperationDefinition = listWorkflowRunsOperation();
    const listWorkflowVersionsOperationDefinition =
      listWorkflowVersionsOperation();
    const listWorkflowsOperationDefinition = listWorkflowsOperation();
    return {
      /** Creates a new workflow in Amazon Managed Workflows for Apache Airflow Serverless. This operation initializes a workflow with the specified configuration including the workflow definition, execution role, and optional settings for encryption, logging, and networking. You must provide the workflow definition as a YAML file stored in Amazon S3 that defines the DAG structure using supported Amazon Web Services operators. Amazon Managed Workflows for Apache Airflow Serverless automatically creates the first version of the workflow and sets up the necessary execution environment with multi-tenant isolation and security controls. */
      createWorkflow: bindOperation(createWorkflowOperation()),
      /** Deletes a workflow and all its versions. This operation permanently removes the workflow and cannot be undone. Amazon Managed Workflows for Apache Airflow Serverless ensures that all associated resources are properly cleaned up, including stopping any running executions, removing scheduled triggers, and cleaning up execution history. The deletion process respects the multi-tenant isolation boundaries and ensures that no residual data or configurations remain that could affect other customers or workflows. */
      deleteWorkflow: bindOperation(deleteWorkflowOperation()),
      /** Retrieves detailed information about a specific task instance within a workflow run. Task instances represent individual tasks that are executed as part of a workflow in the Amazon Managed Workflows for Apache Airflow Serverless environment. Each task instance runs in an isolated ECS container with dedicated resources and security boundaries. The service tracks task execution state, retry attempts, and provides detailed timing and error information for troubleshooting and monitoring purposes. */
      getTaskInstance: bindOperation(getTaskInstanceOperation()),
      /** Retrieves detailed information about a workflow, including its configuration, status, and metadata. */
      getWorkflow: bindOperation(getWorkflowOperation()),
      /** Retrieves detailed information about a specific workflow run, including its status, execution details, and task instances. */
      getWorkflowRun: bindOperation(getWorkflowRunOperation()),
      /** Lists all tags that are associated with a specified Amazon Managed Workflows for Apache Airflow Serverless resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists all task instances for a specific workflow run, with optional pagination support. This call returns one page. Use listTaskInstancesPages to read subsequent pages. */
      listTaskInstances: bindOperation(listTaskInstancesOperationDefinition),
      /** Lists all runs for a specified workflow, with optional pagination and filtering support. This call returns one page. Use listWorkflowRunsPages to read subsequent pages. */
      listWorkflowRuns: bindOperation(listWorkflowRunsOperationDefinition),
      /** Lists all versions of a specified workflow, with optional pagination support. This call returns one page. Use listWorkflowVersionsPages to read subsequent pages. */
      listWorkflowVersions: bindOperation(
        listWorkflowVersionsOperationDefinition,
      ),
      /** Lists all workflows in your account, with optional pagination support. This operation returns summary information for workflows, showing only the most recently created version of each workflow. Amazon Managed Workflows for Apache Airflow Serverless maintains workflow metadata in a highly available, distributed storage system that enables efficient querying and filtering. The service implements proper access controls to ensure you can only view workflows that you have permissions to access, supporting both individual and team-based workflow management scenarios. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
      listWorkflows: bindOperation(listWorkflowsOperationDefinition),
      /** Starts a new execution of a workflow. This operation creates a workflow run that executes the tasks that are defined in the workflow. Amazon Managed Workflows for Apache Airflow Serverless schedules the workflow execution across its managed Airflow environment, automatically scaling ECS worker tasks based on the workload. The service handles task isolation, dependency resolution, and provides comprehensive monitoring and logging throughout the execution lifecycle. */
      startWorkflowRun: bindOperation(startWorkflowRunOperation()),
      /** Stops a running workflow execution. This operation terminates all running tasks and prevents new tasks from starting. Amazon Managed Workflows for Apache Airflow Serverless gracefully shuts down the workflow execution by stopping task scheduling and terminating active ECS worker containers. The operation transitions the workflow run to a STOPPING state and then to STOPPED once all cleanup is complete. In-flight tasks may complete or be terminated depending on their current execution state. */
      stopWorkflowRun: bindOperation(stopWorkflowRunOperation()),
      /** Adds tags to an Amazon Managed Workflows for Apache Airflow Serverless resource. Tags are key-value pairs that help you organize and categorize your resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from an Amazon Managed Workflows for Apache Airflow Serverless resource. This operation removes the specified tags from the resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing workflow with new configuration settings. This operation allows you to modify the workflow definition, role, and other settings. When you update a workflow, Amazon Managed Workflows for Apache Airflow Serverless automatically creates a new version with the updated configuration and disables scheduling on all previous versions to ensure only one version is actively scheduled at a time. The update operation maintains workflow history while providing a clean transition to the new configuration. */
      updateWorkflow: bindOperation(updateWorkflowOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTaskInstancesPages: bindOperationPages(
        listTaskInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowRunsPages: bindOperationPages(
        listWorkflowRunsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowVersionsPages: bindOperationPages(
        listWorkflowVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowsPages: bindOperationPages(listWorkflowsOperationDefinition),
    };
  },
);
