import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  ConflictException,
  CreateAirflowUiUrlRequest,
  CreateAirflowUiUrlResponse,
  CreateWorkflowRequest,
  CreateWorkflowResponse,
  DeleteWorkflowRequest,
  DeleteWorkflowResponse,
  GetTaskInstanceRequest,
  GetTaskInstanceResponse,
  GetWorkflowRequest,
  GetWorkflowResponse,
  GetWorkflowRunRequest,
  GetWorkflowRunResponse,
  InternalServerException,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTaskInstancesRequest,
  ListTaskInstancesResponse,
  ListWorkflowRunsRequest,
  ListWorkflowRunsResponse,
  ListWorkflowsRequest,
  ListWorkflowsResponse,
  ListWorkflowVersionsRequest,
  ListWorkflowVersionsResponse,
  OperationTimeoutException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartWorkflowRunRequest,
  StartWorkflowRunResponse,
  StopWorkflowRunRequest,
  StopWorkflowRunResponse,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateWorkflowRequest,
  UpdateWorkflowResponse,
  ValidationException,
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
  schema: ValidationException,
};

const mwaaServerlessErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const mwaaServerlessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const mwaaServerlessErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const mwaaServerlessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const mwaaServerlessErrorOperationTimeoutException = {
  name: "OperationTimeoutException",
  retryable: null,
  schema: OperationTimeoutException,
};

const mwaaServerlessErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const mwaaServerlessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const createAirflowUiUrlOperation = () =>
  ({
    name: "CreateAirflowUiUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMWAAServerless.CreateAirflowUiUrl",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: CreateAirflowUiUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAirflowUiUrlRequest,
    output: CreateAirflowUiUrlResponse,
    errors: [
      mwaaServerlessErrorValidationException,
      mwaaServerlessErrorAccessDeniedException,
      mwaaServerlessErrorConflictException,
      mwaaServerlessErrorThrottlingException,
      mwaaServerlessErrorInternalServerException,
      mwaaServerlessErrorOperationTimeoutException,
    ],
  }) as const;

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
      payload: CreateWorkflowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateWorkflowRequest,
    output: CreateWorkflowResponse,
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
      payload: DeleteWorkflowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteWorkflowRequest,
    output: DeleteWorkflowResponse,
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
      payload: GetTaskInstanceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetTaskInstanceRequest,
    output: GetTaskInstanceResponse,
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
      payload: GetWorkflowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetWorkflowRequest,
    output: GetWorkflowResponse,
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
      payload: GetWorkflowRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetWorkflowRunRequest,
    output: GetWorkflowRunResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ListTaskInstancesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTaskInstancesRequest,
    output: ListTaskInstancesResponse,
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
      payload: ListWorkflowRunsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListWorkflowRunsRequest,
    output: ListWorkflowRunsResponse,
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
      payload: ListWorkflowVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListWorkflowVersionsRequest,
    output: ListWorkflowVersionsResponse,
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
      payload: ListWorkflowsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListWorkflowsRequest,
    output: ListWorkflowsResponse,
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
      payload: StartWorkflowRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartWorkflowRunRequest,
    output: StartWorkflowRunResponse,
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
      payload: StopWorkflowRunRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopWorkflowRunRequest,
    output: StopWorkflowRunResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateWorkflowRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateWorkflowRequest,
    output: UpdateWorkflowResponse,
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

/** Creates a launch URL that opens the Apache Airflow UI for your workflows in Amazon Managed Workflows for Apache Airflow Serverless. The UI shows the workflows in your account in the current AWS Region. To start a UI session, open the URL in a browser before it expires. */
export const makeCreateAirflowUiUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(createAirflowUiUrlOperation()),
  );

/** Creates a new workflow in Amazon Managed Workflows for Apache Airflow Serverless. This operation initializes a workflow with the specified configuration including the workflow definition, execution role, and optional settings for encryption, logging, and networking. You must provide the workflow definition as a YAML file stored in Amazon S3 that defines the DAG structure using supported Amazon Web Services operators. Amazon Managed Workflows for Apache Airflow Serverless automatically creates the first version of the workflow and sets up the necessary execution environment with multi-tenant isolation and security controls. */
export const makeCreateWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(createWorkflowOperation()),
  );

/** Deletes a workflow. By default, this operation deletes the workflow and all of its versions. To delete only a specific version, provide the WorkflowVersion parameter. This operation is permanent and can't be undone. */
export const makeDeleteWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(deleteWorkflowOperation()),
  );

/** Retrieves detailed information about a specific task instance within a workflow run. Task instances represent individual tasks that are executed as part of a workflow in the Amazon Managed Workflows for Apache Airflow Serverless environment. Each task instance runs in an isolated ECS container with dedicated resources and security boundaries. The service tracks task execution state, retry attempts, and provides detailed timing and error information for troubleshooting and monitoring purposes. */
export const makeGetTaskInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(getTaskInstanceOperation()),
  );

/** Retrieves detailed information about a workflow, including its configuration, status, and metadata. */
export const makeGetWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(getWorkflowOperation()),
  );

/** Retrieves detailed information about a specific workflow run, including its status, execution details, and task instances. */
export const makeGetWorkflowRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(getWorkflowRunOperation()),
  );

/** Lists all tags that are associated with a specified Amazon Managed Workflows for Apache Airflow Serverless resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listTagsForResourceOperation()),
  );

/** Lists all task instances for a specific workflow run, with optional pagination support. This call returns one page. Use listTaskInstancesPages to read subsequent pages. */
export const makeListTaskInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listTaskInstancesOperation()),
  );

/** Lists all runs for a specified workflow, with optional pagination and filtering support. This call returns one page. Use listWorkflowRunsPages to read subsequent pages. */
export const makeListWorkflowRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listWorkflowRunsOperation()),
  );

/** Lists all versions of a specified workflow, with optional pagination support. This call returns one page. Use listWorkflowVersionsPages to read subsequent pages. */
export const makeListWorkflowVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listWorkflowVersionsOperation()),
  );

/** Lists all workflows in your account, with optional pagination support. This operation returns summary information for workflows, showing only the most recently created version of each workflow. Amazon Managed Workflows for Apache Airflow Serverless maintains workflow metadata in a highly available, distributed storage system that enables efficient querying and filtering. The service implements proper access controls to ensure you can only view workflows that you have permissions to access, supporting both individual and team-based workflow management scenarios. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
export const makeListWorkflows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(listWorkflowsOperation()),
  );

/** Starts a new execution of a workflow. This operation creates a workflow run that executes the tasks that are defined in the workflow. Amazon Managed Workflows for Apache Airflow Serverless schedules the workflow execution across its managed Airflow environment, automatically scaling ECS worker tasks based on the workload. The service handles task isolation, dependency resolution, and provides comprehensive monitoring and logging throughout the execution lifecycle. */
export const makeStartWorkflowRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(startWorkflowRunOperation()),
  );

/** Stops a running workflow execution. This operation terminates all running tasks and prevents new tasks from starting. Amazon Managed Workflows for Apache Airflow Serverless gracefully shuts down the workflow execution by stopping task scheduling and terminating active ECS worker containers. The operation transitions the workflow run to a STOPPING state and then to STOPPED once all cleanup is complete. In-flight tasks may complete or be terminated depending on their current execution state. */
export const makeStopWorkflowRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(stopWorkflowRunOperation()),
  );

/** Adds tags to an Amazon Managed Workflows for Apache Airflow Serverless resource. Tags are key-value pairs that help you organize and categorize your resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(tagResourceOperation()),
  );

/** Removes tags from an Amazon Managed Workflows for Apache Airflow Serverless resource. This operation removes the specified tags from the resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(untagResourceOperation()),
  );

/** Updates an existing workflow with new configuration settings. This operation allows you to modify the workflow definition, role, and other settings. When you update a workflow, Amazon Managed Workflows for Apache Airflow Serverless automatically creates a new version with the updated configuration and disables scheduling on all previous versions to ensure only one version is actively scheduled at a time. The update operation maintains workflow history while providing a clean transition to the new configuration. */
export const makeUpdateWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mwaaServerlessService)(updateWorkflowOperation()),
  );

/** The makeMWAAServerlessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMWAAServerlessClient = /* @__PURE__ */ map(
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
      /** Creates a launch URL that opens the Apache Airflow UI for your workflows in Amazon Managed Workflows for Apache Airflow Serverless. The UI shows the workflows in your account in the current AWS Region. To start a UI session, open the URL in a browser before it expires. */
      createAirflowUiUrl: bindOperation(createAirflowUiUrlOperation()),
      /** Creates a new workflow in Amazon Managed Workflows for Apache Airflow Serverless. This operation initializes a workflow with the specified configuration including the workflow definition, execution role, and optional settings for encryption, logging, and networking. You must provide the workflow definition as a YAML file stored in Amazon S3 that defines the DAG structure using supported Amazon Web Services operators. Amazon Managed Workflows for Apache Airflow Serverless automatically creates the first version of the workflow and sets up the necessary execution environment with multi-tenant isolation and security controls. */
      createWorkflow: bindOperation(createWorkflowOperation()),
      /** Deletes a workflow. By default, this operation deletes the workflow and all of its versions. To delete only a specific version, provide the WorkflowVersion parameter. This operation is permanent and can't be undone. */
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
