import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ActivatePipelineInput as Schemas_ActivatePipelineInput,
  AddTagsInput as Schemas_AddTagsInput,
  CreatePipelineInput as Schemas_CreatePipelineInput,
  CreatePipelineOutput as Schemas_CreatePipelineOutput,
  DeactivatePipelineInput as Schemas_DeactivatePipelineInput,
  DeletePipelineInput as Schemas_DeletePipelineInput,
  DescribeObjectsInput as Schemas_DescribeObjectsInput,
  DescribeObjectsOutput as Schemas_DescribeObjectsOutput,
  DescribePipelinesInput as Schemas_DescribePipelinesInput,
  DescribePipelinesOutput as Schemas_DescribePipelinesOutput,
  EvaluateExpressionInput as Schemas_EvaluateExpressionInput,
  EvaluateExpressionOutput as Schemas_EvaluateExpressionOutput,
  GetPipelineDefinitionInput as Schemas_GetPipelineDefinitionInput,
  GetPipelineDefinitionOutput as Schemas_GetPipelineDefinitionOutput,
  InternalServiceError as Schemas_InternalServiceError,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListPipelinesInput as Schemas_ListPipelinesInput,
  ListPipelinesOutput as Schemas_ListPipelinesOutput,
  PipelineDeletedException as Schemas_PipelineDeletedException,
  PipelineNotFoundException as Schemas_PipelineNotFoundException,
  PollForTaskInput as Schemas_PollForTaskInput,
  PollForTaskOutput as Schemas_PollForTaskOutput,
  PutPipelineDefinitionInput as Schemas_PutPipelineDefinitionInput,
  PutPipelineDefinitionOutput as Schemas_PutPipelineDefinitionOutput,
  QueryObjectsInput as Schemas_QueryObjectsInput,
  QueryObjectsOutput as Schemas_QueryObjectsOutput,
  RemoveTagsInput as Schemas_RemoveTagsInput,
  ReportTaskProgressInput as Schemas_ReportTaskProgressInput,
  ReportTaskProgressOutput as Schemas_ReportTaskProgressOutput,
  ReportTaskRunnerHeartbeatInput as Schemas_ReportTaskRunnerHeartbeatInput,
  ReportTaskRunnerHeartbeatOutput as Schemas_ReportTaskRunnerHeartbeatOutput,
  SetStatusInput as Schemas_SetStatusInput,
  SetTaskStatusInput as Schemas_SetTaskStatusInput,
  TaskNotFoundException as Schemas_TaskNotFoundException,
  ValidatePipelineDefinitionInput as Schemas_ValidatePipelineDefinitionInput,
  ValidatePipelineDefinitionOutput as Schemas_ValidatePipelineDefinitionOutput,
} from "./schemas.js";

export const dataPipelineService: AwsServiceDefinition = {
  service: "com.amazonaws.datapipeline#DataPipeline",
  version: "2012-10-29",
  protocol: "awsJson1_1",
  signingName: "datapipeline",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datapipeline.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://datapipeline.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datapipeline.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datapipeline.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datapipeline.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datapipeline.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datapipeline-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://datapipeline-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datapipeline-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datapipeline-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datapipeline-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datapipeline-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datapipeline.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://datapipeline.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datapipeline.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datapipeline.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datapipeline.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datapipeline.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datapipeline-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://datapipeline-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datapipeline-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datapipeline-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datapipeline-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datapipeline-fips.{region}.api.amazonwebservices.eu",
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

const dataPipelineErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const dataPipelineErrorPipelineDeletedException = {
  name: "PipelineDeletedException",
  retryable: null,
  schema: Schemas_PipelineDeletedException,
};

const dataPipelineErrorPipelineNotFoundException = {
  name: "PipelineNotFoundException",
  retryable: null,
  schema: Schemas_PipelineNotFoundException,
};

const dataPipelineErrorInternalServiceError = {
  name: "InternalServiceError",
  retryable: null,
  schema: Schemas_InternalServiceError,
};

const dataPipelineErrorTaskNotFoundException = {
  name: "TaskNotFoundException",
  retryable: null,
  schema: Schemas_TaskNotFoundException,
};

const activatePipelineOperation = () =>
  ({
    name: "ActivatePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.ActivatePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ActivatePipelineInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ActivatePipelineInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const addTagsOperation = () =>
  ({
    name: "AddTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.AddTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddTagsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddTagsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const createPipelineOperation = () =>
  ({
    name: "CreatePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.CreatePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreatePipelineInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePipelineInput,
    output: Schemas_CreatePipelineOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const deactivatePipelineOperation = () =>
  ({
    name: "DeactivatePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.DeactivatePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeactivatePipelineInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeactivatePipelineInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const deletePipelineOperation = () =>
  ({
    name: "DeletePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.DeletePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePipelineInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePipelineInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const describeObjectsOperation = () =>
  ({
    name: "DescribeObjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.DescribeObjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "marker",
      outputToken: "marker",
    },
    requestFields: {
      payload: Schemas_DescribeObjectsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeObjectsInput,
    output: Schemas_DescribeObjectsOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const describePipelinesOperation = () =>
  ({
    name: "DescribePipelines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.DescribePipelines",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePipelinesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePipelinesInput,
    output: Schemas_DescribePipelinesOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const evaluateExpressionOperation = () =>
  ({
    name: "EvaluateExpression",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.EvaluateExpression",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_EvaluateExpressionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_EvaluateExpressionInput,
    output: Schemas_EvaluateExpressionOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorTaskNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const getPipelineDefinitionOperation = () =>
  ({
    name: "GetPipelineDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.GetPipelineDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetPipelineDefinitionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPipelineDefinitionInput,
    output: Schemas_GetPipelineDefinitionOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const listPipelinesOperation = () =>
  ({
    name: "ListPipelines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.ListPipelines",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "marker",
      outputToken: "marker",
    },
    requestFields: {
      payload: Schemas_ListPipelinesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPipelinesInput,
    output: Schemas_ListPipelinesOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const pollForTaskOperation = () =>
  ({
    name: "PollForTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.PollForTask",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PollForTaskInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PollForTaskInput,
    output: Schemas_PollForTaskOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorTaskNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const putPipelineDefinitionOperation = () =>
  ({
    name: "PutPipelineDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.PutPipelineDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutPipelineDefinitionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutPipelineDefinitionInput,
    output: Schemas_PutPipelineDefinitionOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const queryObjectsOperation = () =>
  ({
    name: "QueryObjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.QueryObjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "marker",
      outputToken: "marker",
    },
    requestFields: {
      payload: Schemas_QueryObjectsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_QueryObjectsInput,
    output: Schemas_QueryObjectsOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const removeTagsOperation = () =>
  ({
    name: "RemoveTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.RemoveTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveTagsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveTagsInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const reportTaskProgressOperation = () =>
  ({
    name: "ReportTaskProgress",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.ReportTaskProgress",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ReportTaskProgressInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ReportTaskProgressInput,
    output: Schemas_ReportTaskProgressOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorTaskNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const reportTaskRunnerHeartbeatOperation = () =>
  ({
    name: "ReportTaskRunnerHeartbeat",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.ReportTaskRunnerHeartbeat",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ReportTaskRunnerHeartbeatInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ReportTaskRunnerHeartbeatInput,
    output: Schemas_ReportTaskRunnerHeartbeatOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const setStatusOperation = () =>
  ({
    name: "SetStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.SetStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SetStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SetStatusInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const setTaskStatusOperation = () =>
  ({
    name: "SetTaskStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.SetTaskStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SetTaskStatusInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SetTaskStatusInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorTaskNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

const validatePipelineDefinitionOperation = () =>
  ({
    name: "ValidatePipelineDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "DataPipeline.ValidatePipelineDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ValidatePipelineDefinitionInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ValidatePipelineDefinitionInput,
    output: Schemas_ValidatePipelineDefinitionOutput,
    errors: [
      dataPipelineErrorInvalidRequestException,
      dataPipelineErrorPipelineDeletedException,
      dataPipelineErrorPipelineNotFoundException,
      dataPipelineErrorInternalServiceError,
    ],
  }) as const;

/** Validates the specified pipeline and starts processing pipeline tasks. If the pipeline does not pass validation, activation fails. Success means AWS accepted the request. */
export const makeActivatePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(activatePipelineOperation()),
  );

/** Adds or modifies tags for the specified pipeline. Success means AWS accepted the request. */
export const makeAddTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(addTagsOperation()),
  );

/** Creates a new, empty pipeline. Use PutPipelineDefinition to populate the pipeline. */
export const makeCreatePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(createPipelineOperation()),
  );

/** Deactivates the specified running pipeline. The pipeline is set to the DEACTIVATING state until the deactivation process completes. Success means AWS accepted the request. */
export const makeDeactivatePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(deactivatePipelineOperation()),
  );

/** Deletes a pipeline, its pipeline definition, and its run history. AWS Data Pipeline attempts to cancel instances associated with the pipeline that are currently being processed by task runners. Success means AWS accepted the request. */
export const makeDeletePipeline = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(deletePipelineOperation()),
  );

/** Gets the object definitions for a set of objects associated with the pipeline. Object definitions are composed of a set of fields that define the properties of the object. This call returns one page. Use describeObjectsPages to read subsequent pages. */
export const makeDescribeObjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(describeObjectsOperation()),
  );

/** Retrieves metadata about one or more pipelines. The information retrieved includes the name of the pipeline, the pipeline identifier, its current state, and the user account that owns the pipeline. Using account credentials, you can retrieve metadata about pipelines that you or your IAM users have created. If you are using an IAM user account, you can retrieve metadata about only those pipelines for which you have read permissions. */
export const makeDescribePipelines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(describePipelinesOperation()),
  );

/** Task runners call EvaluateExpression to evaluate a string in the context of the specified object. For example, a task runner can evaluate SQL queries stored in Amazon S3. */
export const makeEvaluateExpression = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(evaluateExpressionOperation()),
  );

/** Gets the definition of the specified pipeline. You can call GetPipelineDefinition to retrieve the pipeline definition that you provided using PutPipelineDefinition. */
export const makeGetPipelineDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(getPipelineDefinitionOperation()),
  );

/** Lists the pipeline identifiers for all active pipelines that you have permission to access. This call returns one page. Use listPipelinesPages to read subsequent pages. */
export const makeListPipelines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(listPipelinesOperation()),
  );

/** Task runners call PollForTask to receive a task to perform from AWS Data Pipeline. The task runner specifies which tasks it can perform by setting a value for the workerGroup parameter. The task returned can come from any of the pipelines that match the workerGroup value passed in by the task runner and that was launched using the IAM user credentials specified by the task runner. */
export const makePollForTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(pollForTaskOperation()),
  );

/** Adds tasks, schedules, and preconditions to the specified pipeline. You can use PutPipelineDefinition to populate a new pipeline. */
export const makePutPipelineDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(putPipelineDefinitionOperation()),
  );

/** Queries the specified pipeline for the names of objects that match the specified set of conditions. This call returns one page. Use queryObjectsPages to read subsequent pages. */
export const makeQueryObjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(queryObjectsOperation()),
  );

/** Removes existing tags from the specified pipeline. Success means AWS accepted the request. */
export const makeRemoveTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(removeTagsOperation()),
  );

/** Task runners call ReportTaskProgress when assigned a task to acknowledge that it has the task. If the web service does not receive this acknowledgement within 2 minutes, it assigns the task in a subsequent PollForTask call. After this initial acknowledgement, the task runner only needs to report progress every 15 minutes to maintain its ownership of the task. You can change this reporting time from 15 minutes by specifying a reportProgressTimeout field in your pipeline. */
export const makeReportTaskProgress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(reportTaskProgressOperation()),
  );

/** Task runners call ReportTaskRunnerHeartbeat every 15 minutes to indicate that they are operational. If the AWS Data Pipeline Task Runner is launched on a resource managed by AWS Data Pipeline, the web service can use this call to detect when the task runner application has failed and restart a new instance. */
export const makeReportTaskRunnerHeartbeat = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(
      reportTaskRunnerHeartbeatOperation(),
    ),
  );

/** Requests that the status of the specified physical or logical pipeline objects be updated in the specified pipeline. This update might not occur immediately, but is eventually consistent. The status that can be set depends on the type of object (for example, DataNode or Activity). You cannot perform this operation on FINISHED pipelines and attempting to do so returns InvalidRequestException. Success means AWS accepted the request. */
export const makeSetStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(setStatusOperation()),
  );

/** Task runners call SetTaskStatus to notify AWS Data Pipeline that a task is completed and provide information about the final status. A task runner makes this call regardless of whether the task was sucessful. A task runner does not need to call SetTaskStatus for tasks that are canceled by the web service during a call to ReportTaskProgress. Success means AWS accepted the request. */
export const makeSetTaskStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(setTaskStatusOperation()),
  );

/** Validates the specified pipeline definition to ensure that it is well formed and can be run without error. */
export const makeValidatePipelineDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataPipelineService)(
      validatePipelineDefinitionOperation(),
    ),
  );

/** The makeDataPipelineClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDataPipelineClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(dataPipelineService);
    const bindOperationPages = aws.bindOperationPages(dataPipelineService);
    const describeObjectsOperationDefinition = describeObjectsOperation();
    const listPipelinesOperationDefinition = listPipelinesOperation();
    const queryObjectsOperationDefinition = queryObjectsOperation();
    return {
      /** Validates the specified pipeline and starts processing pipeline tasks. If the pipeline does not pass validation, activation fails. Success means AWS accepted the request. */
      activatePipeline: bindOperation(activatePipelineOperation()),
      /** Adds or modifies tags for the specified pipeline. Success means AWS accepted the request. */
      addTags: bindOperation(addTagsOperation()),
      /** Creates a new, empty pipeline. Use PutPipelineDefinition to populate the pipeline. */
      createPipeline: bindOperation(createPipelineOperation()),
      /** Deactivates the specified running pipeline. The pipeline is set to the DEACTIVATING state until the deactivation process completes. Success means AWS accepted the request. */
      deactivatePipeline: bindOperation(deactivatePipelineOperation()),
      /** Deletes a pipeline, its pipeline definition, and its run history. AWS Data Pipeline attempts to cancel instances associated with the pipeline that are currently being processed by task runners. Success means AWS accepted the request. */
      deletePipeline: bindOperation(deletePipelineOperation()),
      /** Gets the object definitions for a set of objects associated with the pipeline. Object definitions are composed of a set of fields that define the properties of the object. This call returns one page. Use describeObjectsPages to read subsequent pages. */
      describeObjects: bindOperation(describeObjectsOperationDefinition),
      /** Retrieves metadata about one or more pipelines. The information retrieved includes the name of the pipeline, the pipeline identifier, its current state, and the user account that owns the pipeline. Using account credentials, you can retrieve metadata about pipelines that you or your IAM users have created. If you are using an IAM user account, you can retrieve metadata about only those pipelines for which you have read permissions. */
      describePipelines: bindOperation(describePipelinesOperation()),
      /** Task runners call EvaluateExpression to evaluate a string in the context of the specified object. For example, a task runner can evaluate SQL queries stored in Amazon S3. */
      evaluateExpression: bindOperation(evaluateExpressionOperation()),
      /** Gets the definition of the specified pipeline. You can call GetPipelineDefinition to retrieve the pipeline definition that you provided using PutPipelineDefinition. */
      getPipelineDefinition: bindOperation(getPipelineDefinitionOperation()),
      /** Lists the pipeline identifiers for all active pipelines that you have permission to access. This call returns one page. Use listPipelinesPages to read subsequent pages. */
      listPipelines: bindOperation(listPipelinesOperationDefinition),
      /** Task runners call PollForTask to receive a task to perform from AWS Data Pipeline. The task runner specifies which tasks it can perform by setting a value for the workerGroup parameter. The task returned can come from any of the pipelines that match the workerGroup value passed in by the task runner and that was launched using the IAM user credentials specified by the task runner. */
      pollForTask: bindOperation(pollForTaskOperation()),
      /** Adds tasks, schedules, and preconditions to the specified pipeline. You can use PutPipelineDefinition to populate a new pipeline. */
      putPipelineDefinition: bindOperation(putPipelineDefinitionOperation()),
      /** Queries the specified pipeline for the names of objects that match the specified set of conditions. This call returns one page. Use queryObjectsPages to read subsequent pages. */
      queryObjects: bindOperation(queryObjectsOperationDefinition),
      /** Removes existing tags from the specified pipeline. Success means AWS accepted the request. */
      removeTags: bindOperation(removeTagsOperation()),
      /** Task runners call ReportTaskProgress when assigned a task to acknowledge that it has the task. If the web service does not receive this acknowledgement within 2 minutes, it assigns the task in a subsequent PollForTask call. After this initial acknowledgement, the task runner only needs to report progress every 15 minutes to maintain its ownership of the task. You can change this reporting time from 15 minutes by specifying a reportProgressTimeout field in your pipeline. */
      reportTaskProgress: bindOperation(reportTaskProgressOperation()),
      /** Task runners call ReportTaskRunnerHeartbeat every 15 minutes to indicate that they are operational. If the AWS Data Pipeline Task Runner is launched on a resource managed by AWS Data Pipeline, the web service can use this call to detect when the task runner application has failed and restart a new instance. */
      reportTaskRunnerHeartbeat: bindOperation(
        reportTaskRunnerHeartbeatOperation(),
      ),
      /** Requests that the status of the specified physical or logical pipeline objects be updated in the specified pipeline. This update might not occur immediately, but is eventually consistent. The status that can be set depends on the type of object (for example, DataNode or Activity). You cannot perform this operation on FINISHED pipelines and attempting to do so returns InvalidRequestException. Success means AWS accepted the request. */
      setStatus: bindOperation(setStatusOperation()),
      /** Task runners call SetTaskStatus to notify AWS Data Pipeline that a task is completed and provide information about the final status. A task runner makes this call regardless of whether the task was sucessful. A task runner does not need to call SetTaskStatus for tasks that are canceled by the web service during a call to ReportTaskProgress. Success means AWS accepted the request. */
      setTaskStatus: bindOperation(setTaskStatusOperation()),
      /** Validates the specified pipeline definition to ensure that it is well formed and can be run without error. */
      validatePipelineDefinition: bindOperation(
        validatePipelineDefinitionOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeObjectsPages: bindOperationPages(
        describeObjectsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPipelinesPages: bindOperationPages(listPipelinesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      queryObjectsPages: bindOperationPages(queryObjectsOperationDefinition),
    };
  },
);
