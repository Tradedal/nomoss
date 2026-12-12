import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

export const stepFunctionsService: AwsServiceDefinition = {
  service: "com.amazonaws.sfn#AWSStepFunctions",
  version: "2016-11-23",
  protocol: "awsJson1_0",
  signingName: "states",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://states.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://states.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://states-fips.{region}.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://states.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://states-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://states.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://states-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://states.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://states-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://states-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states-fips.{region}.api.amazonwebservices.eu",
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

const stepFunctionsErrorActivityAlreadyExists = {
  name: "ActivityAlreadyExists",
  retryable: null,
  schema: Schemas.ActivityAlreadyExists,
};

const stepFunctionsErrorActivityLimitExceeded = {
  name: "ActivityLimitExceeded",
  retryable: null,
  schema: Schemas.ActivityLimitExceeded,
};

const stepFunctionsErrorInvalidEncryptionConfiguration = {
  name: "InvalidEncryptionConfiguration",
  retryable: null,
  schema: Schemas.InvalidEncryptionConfiguration,
};

const stepFunctionsErrorInvalidName = {
  name: "InvalidName",
  retryable: null,
  schema: Schemas.InvalidName,
};

const stepFunctionsErrorKmsAccessDeniedException = {
  name: "KmsAccessDeniedException",
  retryable: null,
  schema: Schemas.KmsAccessDeniedException,
};

const stepFunctionsErrorKmsThrottlingException = {
  name: "KmsThrottlingException",
  retryable: null,
  schema: Schemas.KmsThrottlingException,
};

const stepFunctionsErrorTooManyTags = {
  name: "TooManyTags",
  retryable: null,
  schema: Schemas.TooManyTags,
};

const stepFunctionsErrorInvalidArn = {
  name: "InvalidArn",
  retryable: null,
  schema: Schemas.InvalidArn,
};

const stepFunctionsErrorInvalidDefinition = {
  name: "InvalidDefinition",
  retryable: null,
  schema: Schemas.InvalidDefinition,
};

const stepFunctionsErrorInvalidLoggingConfiguration = {
  name: "InvalidLoggingConfiguration",
  retryable: null,
  schema: Schemas.InvalidLoggingConfiguration,
};

const stepFunctionsErrorInvalidTracingConfiguration = {
  name: "InvalidTracingConfiguration",
  retryable: null,
  schema: Schemas.InvalidTracingConfiguration,
};

const stepFunctionsErrorStateMachineAlreadyExists = {
  name: "StateMachineAlreadyExists",
  retryable: null,
  schema: Schemas.StateMachineAlreadyExists,
};

const stepFunctionsErrorStateMachineDeleting = {
  name: "StateMachineDeleting",
  retryable: null,
  schema: Schemas.StateMachineDeleting,
};

const stepFunctionsErrorStateMachineLimitExceeded = {
  name: "StateMachineLimitExceeded",
  retryable: null,
  schema: Schemas.StateMachineLimitExceeded,
};

const stepFunctionsErrorStateMachineTypeNotSupported = {
  name: "StateMachineTypeNotSupported",
  retryable: null,
  schema: Schemas.StateMachineTypeNotSupported,
};

const stepFunctionsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const stepFunctionsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const stepFunctionsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const stepFunctionsErrorResourceNotFound = {
  name: "ResourceNotFound",
  retryable: null,
  schema: Schemas.ResourceNotFound,
};

const stepFunctionsErrorActivityDoesNotExist = {
  name: "ActivityDoesNotExist",
  retryable: null,
  schema: Schemas.ActivityDoesNotExist,
};

const stepFunctionsErrorExecutionDoesNotExist = {
  name: "ExecutionDoesNotExist",
  retryable: null,
  schema: Schemas.ExecutionDoesNotExist,
};

const stepFunctionsErrorKmsInvalidStateException = {
  name: "KmsInvalidStateException",
  retryable: null,
  schema: Schemas.KmsInvalidStateException,
};

const stepFunctionsErrorStateMachineDoesNotExist = {
  name: "StateMachineDoesNotExist",
  retryable: null,
  schema: Schemas.StateMachineDoesNotExist,
};

const stepFunctionsErrorActivityWorkerLimitExceeded = {
  name: "ActivityWorkerLimitExceeded",
  retryable: null,
  schema: Schemas.ActivityWorkerLimitExceeded,
};

const stepFunctionsErrorInvalidToken = {
  name: "InvalidToken",
  retryable: null,
  schema: Schemas.InvalidToken,
};

const stepFunctionsErrorExecutionLimitExceeded = {
  name: "ExecutionLimitExceeded",
  retryable: null,
  schema: Schemas.ExecutionLimitExceeded,
};

const stepFunctionsErrorExecutionNotRedrivable = {
  name: "ExecutionNotRedrivable",
  retryable: null,
  schema: Schemas.ExecutionNotRedrivable,
};

const stepFunctionsErrorTaskDoesNotExist = {
  name: "TaskDoesNotExist",
  retryable: null,
  schema: Schemas.TaskDoesNotExist,
};

const stepFunctionsErrorTaskTimedOut = {
  name: "TaskTimedOut",
  retryable: null,
  schema: Schemas.TaskTimedOut,
};

const stepFunctionsErrorInvalidOutput = {
  name: "InvalidOutput",
  retryable: null,
  schema: Schemas.InvalidOutput,
};

const stepFunctionsErrorExecutionAlreadyExists = {
  name: "ExecutionAlreadyExists",
  retryable: null,
  schema: Schemas.ExecutionAlreadyExists,
};

const stepFunctionsErrorInvalidExecutionInput = {
  name: "InvalidExecutionInput",
  retryable: null,
  schema: Schemas.InvalidExecutionInput,
};

const stepFunctionsErrorMissingRequiredParameter = {
  name: "MissingRequiredParameter",
  retryable: null,
  schema: Schemas.MissingRequiredParameter,
};

const createActivityOperation = () =>
  ({
    name: "CreateActivity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.CreateActivity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.CreateActivityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CreateActivityInput,
    output: Schemas.CreateActivityOutput,
    errors: [
      stepFunctionsErrorActivityAlreadyExists,
      stepFunctionsErrorActivityLimitExceeded,
      stepFunctionsErrorInvalidEncryptionConfiguration,
      stepFunctionsErrorInvalidName,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsThrottlingException,
      stepFunctionsErrorTooManyTags,
    ],
  }) as const;

const createStateMachineOperation = () =>
  ({
    name: "CreateStateMachine",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.CreateStateMachine",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.CreateStateMachineInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CreateStateMachineInput,
    output: Schemas.CreateStateMachineOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidDefinition,
      stepFunctionsErrorInvalidEncryptionConfiguration,
      stepFunctionsErrorInvalidLoggingConfiguration,
      stepFunctionsErrorInvalidName,
      stepFunctionsErrorInvalidTracingConfiguration,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsThrottlingException,
      stepFunctionsErrorStateMachineAlreadyExists,
      stepFunctionsErrorStateMachineDeleting,
      stepFunctionsErrorStateMachineLimitExceeded,
      stepFunctionsErrorStateMachineTypeNotSupported,
      stepFunctionsErrorTooManyTags,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorConflictException,
    ],
  }) as const;

const createStateMachineAliasOperation = () =>
  ({
    name: "CreateStateMachineAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.CreateStateMachineAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.CreateStateMachineAliasInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.CreateStateMachineAliasInput,
    output: Schemas.CreateStateMachineAliasOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidName,
      stepFunctionsErrorStateMachineDeleting,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorServiceQuotaExceededException,
      stepFunctionsErrorResourceNotFound,
      stepFunctionsErrorConflictException,
    ],
  }) as const;

const deleteActivityOperation = () =>
  ({
    name: "DeleteActivity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DeleteActivity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteActivityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteActivityInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [stepFunctionsErrorInvalidArn],
  }) as const;

const deleteStateMachineOperation = () =>
  ({
    name: "DeleteStateMachine",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DeleteStateMachine",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteStateMachineInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteStateMachineInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorValidationException,
    ],
  }) as const;

const deleteStateMachineAliasOperation = () =>
  ({
    name: "DeleteStateMachineAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DeleteStateMachineAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteStateMachineAliasInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteStateMachineAliasInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorResourceNotFound,
      stepFunctionsErrorConflictException,
    ],
  }) as const;

const deleteStateMachineVersionOperation = () =>
  ({
    name: "DeleteStateMachineVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DeleteStateMachineVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DeleteStateMachineVersionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DeleteStateMachineVersionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorConflictException,
    ],
  }) as const;

const describeActivityOperation = () =>
  ({
    name: "DescribeActivity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DescribeActivity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeActivityInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeActivityInput,
    output: Schemas.DescribeActivityOutput,
    errors: [
      stepFunctionsErrorActivityDoesNotExist,
      stepFunctionsErrorInvalidArn,
    ],
  }) as const;

const describeExecutionOperation = () =>
  ({
    name: "DescribeExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DescribeExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeExecutionInput,
    output: Schemas.DescribeExecutionOutput,
    errors: [
      stepFunctionsErrorExecutionDoesNotExist,
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
    ],
  }) as const;

const describeMapRunOperation = () =>
  ({
    name: "DescribeMapRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DescribeMapRun",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeMapRunInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeMapRunInput,
    output: Schemas.DescribeMapRunOutput,
    errors: [stepFunctionsErrorInvalidArn, stepFunctionsErrorResourceNotFound],
  }) as const;

const describeStateMachineOperation = () =>
  ({
    name: "DescribeStateMachine",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DescribeStateMachine",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeStateMachineInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeStateMachineInput,
    output: Schemas.DescribeStateMachineOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
      stepFunctionsErrorStateMachineDoesNotExist,
    ],
  }) as const;

const describeStateMachineAliasOperation = () =>
  ({
    name: "DescribeStateMachineAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DescribeStateMachineAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeStateMachineAliasInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeStateMachineAliasInput,
    output: Schemas.DescribeStateMachineAliasOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorResourceNotFound,
    ],
  }) as const;

const describeStateMachineForExecutionOperation = () =>
  ({
    name: "DescribeStateMachineForExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.DescribeStateMachineForExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.DescribeStateMachineForExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.DescribeStateMachineForExecutionInput,
    output: Schemas.DescribeStateMachineForExecutionOutput,
    errors: [
      stepFunctionsErrorExecutionDoesNotExist,
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
    ],
  }) as const;

const getActivityTaskOperation = () =>
  ({
    name: "GetActivityTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.GetActivityTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.GetActivityTaskInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.GetActivityTaskInput,
    output: Schemas.GetActivityTaskOutput,
    errors: [
      stepFunctionsErrorActivityDoesNotExist,
      stepFunctionsErrorActivityWorkerLimitExceeded,
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
    ],
  }) as const;

const getExecutionHistoryOperation = () =>
  ({
    name: "GetExecutionHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.GetExecutionHistory",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.GetExecutionHistoryInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.GetExecutionHistoryInput,
    output: Schemas.GetExecutionHistoryOutput,
    errors: [
      stepFunctionsErrorExecutionDoesNotExist,
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidToken,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
    ],
  }) as const;

const listActivitiesOperation = () =>
  ({
    name: "ListActivities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.ListActivities",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListActivitiesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListActivitiesInput,
    output: Schemas.ListActivitiesOutput,
    errors: [stepFunctionsErrorInvalidToken],
  }) as const;

const listExecutionsOperation = () =>
  ({
    name: "ListExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.ListExecutions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListExecutionsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListExecutionsInput,
    output: Schemas.ListExecutionsOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidToken,
      stepFunctionsErrorStateMachineDoesNotExist,
      stepFunctionsErrorStateMachineTypeNotSupported,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorResourceNotFound,
    ],
  }) as const;

const listMapRunsOperation = () =>
  ({
    name: "ListMapRuns",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.ListMapRuns",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListMapRunsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListMapRunsInput,
    output: Schemas.ListMapRunsOutput,
    errors: [
      stepFunctionsErrorExecutionDoesNotExist,
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidToken,
    ],
  }) as const;

const listStateMachineAliasesOperation = () =>
  ({
    name: "ListStateMachineAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.ListStateMachineAliases",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ListStateMachineAliasesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListStateMachineAliasesInput,
    output: Schemas.ListStateMachineAliasesOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidToken,
      stepFunctionsErrorStateMachineDeleting,
      stepFunctionsErrorStateMachineDoesNotExist,
      stepFunctionsErrorResourceNotFound,
    ],
  }) as const;

const listStateMachineVersionsOperation = () =>
  ({
    name: "ListStateMachineVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.ListStateMachineVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ListStateMachineVersionsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListStateMachineVersionsInput,
    output: Schemas.ListStateMachineVersionsOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidToken,
      stepFunctionsErrorValidationException,
    ],
  }) as const;

const listStateMachinesOperation = () =>
  ({
    name: "ListStateMachines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.ListStateMachines",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas.ListStateMachinesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListStateMachinesInput,
    output: Schemas.ListStateMachinesOutput,
    errors: [stepFunctionsErrorInvalidToken],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ListTagsForResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceInput,
    output: Schemas.ListTagsForResourceOutput,
    errors: [stepFunctionsErrorInvalidArn, stepFunctionsErrorResourceNotFound],
  }) as const;

const publishStateMachineVersionOperation = () =>
  ({
    name: "PublishStateMachineVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.PublishStateMachineVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.PublishStateMachineVersionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.PublishStateMachineVersionInput,
    output: Schemas.PublishStateMachineVersionOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorStateMachineDeleting,
      stepFunctionsErrorStateMachineDoesNotExist,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorServiceQuotaExceededException,
      stepFunctionsErrorConflictException,
    ],
  }) as const;

const redriveExecutionOperation = () =>
  ({
    name: "RedriveExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.RedriveExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas.RedriveExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.RedriveExecutionInput,
    output: Schemas.RedriveExecutionOutput,
    errors: [
      stepFunctionsErrorExecutionDoesNotExist,
      stepFunctionsErrorExecutionLimitExceeded,
      stepFunctionsErrorExecutionNotRedrivable,
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorValidationException,
    ],
  }) as const;

const sendTaskFailureOperation = () =>
  ({
    name: "SendTaskFailure",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.SendTaskFailure",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.SendTaskFailureInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.SendTaskFailureInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      stepFunctionsErrorInvalidToken,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
      stepFunctionsErrorTaskDoesNotExist,
      stepFunctionsErrorTaskTimedOut,
    ],
  }) as const;

const sendTaskHeartbeatOperation = () =>
  ({
    name: "SendTaskHeartbeat",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.SendTaskHeartbeat",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.SendTaskHeartbeatInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.SendTaskHeartbeatInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      stepFunctionsErrorInvalidToken,
      stepFunctionsErrorTaskDoesNotExist,
      stepFunctionsErrorTaskTimedOut,
    ],
  }) as const;

const sendTaskSuccessOperation = () =>
  ({
    name: "SendTaskSuccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.SendTaskSuccess",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.SendTaskSuccessInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.SendTaskSuccessInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      stepFunctionsErrorInvalidOutput,
      stepFunctionsErrorInvalidToken,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
      stepFunctionsErrorTaskDoesNotExist,
      stepFunctionsErrorTaskTimedOut,
    ],
  }) as const;

const startExecutionOperation = () =>
  ({
    name: "StartExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.StartExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.StartExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.StartExecutionInput,
    output: Schemas.StartExecutionOutput,
    errors: [
      stepFunctionsErrorExecutionAlreadyExists,
      stepFunctionsErrorExecutionLimitExceeded,
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidExecutionInput,
      stepFunctionsErrorInvalidName,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
      stepFunctionsErrorStateMachineDeleting,
      stepFunctionsErrorStateMachineDoesNotExist,
      stepFunctionsErrorValidationException,
    ],
  }) as const;

const startSyncExecutionOperation = () =>
  ({
    hostPrefix: "sync-",
    name: "StartSyncExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.StartSyncExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.StartSyncExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.StartSyncExecutionInput,
    output: Schemas.StartSyncExecutionOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidExecutionInput,
      stepFunctionsErrorInvalidName,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
      stepFunctionsErrorStateMachineDeleting,
      stepFunctionsErrorStateMachineDoesNotExist,
      stepFunctionsErrorStateMachineTypeNotSupported,
    ],
  }) as const;

const stopExecutionOperation = () =>
  ({
    name: "StopExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.StopExecution",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.StopExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.StopExecutionInput,
    output: Schemas.StopExecutionOutput,
    errors: [
      stepFunctionsErrorExecutionDoesNotExist,
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsInvalidStateException,
      stepFunctionsErrorKmsThrottlingException,
      stepFunctionsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.TagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorTooManyTags,
      stepFunctionsErrorResourceNotFound,
    ],
  }) as const;

const testStateOperation = () =>
  ({
    hostPrefix: "sync-",
    name: "TestState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.TestState",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.TestStateInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.TestStateInput,
    output: Schemas.TestStateOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidDefinition,
      stepFunctionsErrorInvalidExecutionInput,
      stepFunctionsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UntagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [stepFunctionsErrorInvalidArn, stepFunctionsErrorResourceNotFound],
  }) as const;

const updateMapRunOperation = () =>
  ({
    name: "UpdateMapRun",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.UpdateMapRun",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateMapRunInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateMapRunInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorResourceNotFound,
    ],
  }) as const;

const updateStateMachineOperation = () =>
  ({
    name: "UpdateStateMachine",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.UpdateStateMachine",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateStateMachineInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateStateMachineInput,
    output: Schemas.UpdateStateMachineOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorInvalidDefinition,
      stepFunctionsErrorInvalidEncryptionConfiguration,
      stepFunctionsErrorInvalidLoggingConfiguration,
      stepFunctionsErrorInvalidTracingConfiguration,
      stepFunctionsErrorKmsAccessDeniedException,
      stepFunctionsErrorKmsThrottlingException,
      stepFunctionsErrorMissingRequiredParameter,
      stepFunctionsErrorStateMachineDeleting,
      stepFunctionsErrorStateMachineDoesNotExist,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorServiceQuotaExceededException,
      stepFunctionsErrorConflictException,
    ],
  }) as const;

const updateStateMachineAliasOperation = () =>
  ({
    name: "UpdateStateMachineAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.UpdateStateMachineAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.UpdateStateMachineAliasInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.UpdateStateMachineAliasInput,
    output: Schemas.UpdateStateMachineAliasOutput,
    errors: [
      stepFunctionsErrorInvalidArn,
      stepFunctionsErrorStateMachineDeleting,
      stepFunctionsErrorValidationException,
      stepFunctionsErrorResourceNotFound,
      stepFunctionsErrorConflictException,
    ],
  }) as const;

const validateStateMachineDefinitionOperation = () =>
  ({
    name: "ValidateStateMachineDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSStepFunctions.ValidateStateMachineDefinition",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas.ValidateStateMachineDefinitionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas.ValidateStateMachineDefinitionInput,
    output: Schemas.ValidateStateMachineDefinitionOutput,
    errors: [stepFunctionsErrorValidationException],
  }) as const;

/** Creates an activity. An activity is a task that you write in any programming language and host on any machine that has access to Step Functions. Activities must poll Step Functions using the GetActivityTask API action and respond using SendTask* API actions. This function lets Step Functions know the existence of your activity and returns an identifier for use in a state machine and when polling from the activity. */
export const makeCreateActivity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(createActivityOperation()),
  );

/** Creates a state machine. A state machine consists of a collection of states that can do work (Task states), determine to which states to transition next (Choice states), stop an execution with an error (Fail states), and so on. State machines are specified using a JSON-based, structured language. For more information, see Amazon States Language in the Step Functions User Guide. */
export const makeCreateStateMachine = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(createStateMachineOperation()),
  );

/** Creates an alias for a state machine that points to one or two versions of the same state machine. You can set your application to call StartExecution with an alias and update the version the alias uses without changing the client's code. */
export const makeCreateStateMachineAlias = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(createStateMachineAliasOperation()),
  );

/** Deletes an activity. Success means AWS accepted the request. */
export const makeDeleteActivity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(deleteActivityOperation()),
  );

/** Deletes a state machine. This is an asynchronous operation. It sets the state machine's status to DELETING and begins the deletion process. A state machine is deleted only when all its executions are completed. On the next state transition, the state machine's executions are terminated. Success means AWS accepted the request. */
export const makeDeleteStateMachine = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(deleteStateMachineOperation()),
  );

/** Deletes a state machine alias. Success means AWS accepted the request. */
export const makeDeleteStateMachineAlias = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(deleteStateMachineAliasOperation()),
  );

/** Deletes a state machine version. After you delete a version, you can't call StartExecution using that version's ARN or use the version with a state machine alias. Success means AWS accepted the request. */
export const makeDeleteStateMachineVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(
      deleteStateMachineVersionOperation(),
    ),
  );

/** Describes an activity. */
export const makeDescribeActivity = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(describeActivityOperation()),
  );

/** Provides information about a state machine execution, such as the state machine associated with the execution, the execution input and output, and relevant execution metadata. If you've redriven an execution, you can use this API action to return information about the redrives of that execution. In addition, you can use this API action to return the Map Run Amazon Resource Name (ARN) if the execution was dispatched by a Map Run. */
export const makeDescribeExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(describeExecutionOperation()),
  );

/** Provides information about a Map Run's configuration, progress, and results. If you've redriven a Map Run, this API action also returns information about the redrives of that Map Run. For more information, see Examining Map Run in the Step Functions Developer Guide. */
export const makeDescribeMapRun = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(describeMapRunOperation()),
  );

/** Provides information about a state machine's definition, its IAM role Amazon Resource Name (ARN), and configuration. */
export const makeDescribeStateMachine = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(describeStateMachineOperation()),
  );

/** Returns details about a state machine alias. */
export const makeDescribeStateMachineAlias = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(
      describeStateMachineAliasOperation(),
    ),
  );

/** Provides information about a state machine's definition, its execution role ARN, and configuration. If a Map Run dispatched the execution, this action returns the Map Run Amazon Resource Name (ARN) in the response. The state machine returned is the state machine associated with the Map Run. */
export const makeDescribeStateMachineForExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(
      describeStateMachineForExecutionOperation(),
    ),
  );

/** Used by workers to retrieve a task (with the specified activity ARN) which has been scheduled for execution by a running state machine. This initiates a long poll, where the service holds the HTTP connection open and responds as soon as a task becomes available (i.e. an execution of a task of this type is needed.) The maximum time the service holds on to the request before responding is 60 seconds. If no task is available within 60 seconds, the poll returns a taskToken with a null string. */
export const makeGetActivityTask = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(getActivityTaskOperation()),
  );

/** Returns the history of the specified execution as a list of events. By default, the results are returned in ascending order of the timeStamp of the events. Use the reverseOrder parameter to get the latest events first. This call returns one page. Use getExecutionHistoryPages to read subsequent pages. */
export const makeGetExecutionHistory = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(getExecutionHistoryOperation()),
  );

/** Lists the existing activities. This call returns one page. Use listActivitiesPages to read subsequent pages. */
export const makeListActivities = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(listActivitiesOperation()),
  );

/** Lists all executions of a state machine or a Map Run. You can list all executions related to a state machine by specifying a state machine Amazon Resource Name (ARN), or those related to a Map Run by specifying a Map Run ARN. Using this API action, you can also list all redriven executions. This call returns one page. Use listExecutionsPages to read subsequent pages. */
export const makeListExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(listExecutionsOperation()),
  );

/** Lists all Map Runs that were started by a given state machine execution. Use this API action to obtain Map Run ARNs, and then call DescribeMapRun to obtain more information, if needed. This call returns one page. Use listMapRunsPages to read subsequent pages. */
export const makeListMapRuns = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(listMapRunsOperation()),
  );

/** Lists aliases for a specified state machine ARN. Results are sorted by time, with the most recently created aliases listed first. */
export const makeListStateMachineAliases = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(listStateMachineAliasesOperation()),
  );

/** Lists versions for the specified state machine Amazon Resource Name (ARN). */
export const makeListStateMachineVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(
      listStateMachineVersionsOperation(),
    ),
  );

/** Lists the existing state machines. This call returns one page. Use listStateMachinesPages to read subsequent pages. */
export const makeListStateMachines = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(listStateMachinesOperation()),
  );

/** List tags for a given resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(listTagsForResourceOperation()),
  );

/** Creates a version from the current revision of a state machine. Use versions to create immutable snapshots of your state machine. You can start executions from versions either directly or with an alias. To create an alias, use CreateStateMachineAlias. */
export const makePublishStateMachineVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(
      publishStateMachineVersionOperation(),
    ),
  );

/** Restarts unsuccessful executions of Standard workflows that didn't complete successfully in the last 14 days. These include failed, aborted, or timed out executions. When you redrive an execution, it continues the failed execution from the unsuccessful step and uses the same input. Step Functions preserves the results and execution history of the successful steps, and doesn't rerun these steps when you redrive an execution. Redriven executions use the same state machine definition and execution ARN as the original execution attempt. */
export const makeRedriveExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(redriveExecutionOperation()),
  );

/** Used by activity workers, Task states using the callback pattern, and optionally Task states using the job run pattern to report that the task identified by the taskToken failed. Success means AWS accepted the request. */
export const makeSendTaskFailure = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(sendTaskFailureOperation()),
  );

/** Used by activity workers and Task states using the callback pattern, and optionally Task states using the job run pattern to report to Step Functions that the task represented by the specified taskToken is still making progress. This action resets the Heartbeat clock. The Heartbeat threshold is specified in the state machine's Amazon States Language definition (HeartbeatSeconds). This action does not in itself create an event in the execution history. However, if the task times out, the execution history contains an ActivityTimedOut entry for activities, or a TaskTimedOut entry for tasks using the job run or callback pattern. Success means AWS accepted the request. */
export const makeSendTaskHeartbeat = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(sendTaskHeartbeatOperation()),
  );

/** Used by activity workers, Task states using the callback pattern, and optionally Task states using the job run pattern to report that the task identified by the taskToken completed successfully. Success means AWS accepted the request. */
export const makeSendTaskSuccess = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(sendTaskSuccessOperation()),
  );

/** Starts a state machine execution. */
export const makeStartExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(startExecutionOperation()),
  );

/** Starts a Synchronous Express state machine execution. StartSyncExecution is not available for STANDARD workflows. */
export const makeStartSyncExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(startSyncExecutionOperation()),
  );

/** Stops an execution. */
export const makeStopExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(stopExecutionOperation()),
  );

/** Add a tag to a Step Functions resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(tagResourceOperation()),
  );

/** Accepts the definition of a single state and executes it. You can test a state without creating a state machine or updating an existing state machine. Using this API, you can test the following: */
export const makeTestState = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(testStateOperation()),
  );

/** Remove a tag from a Step Functions resource Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(untagResourceOperation()),
  );

/** Updates an in-progress Map Run's configuration to include changes to the settings that control maximum concurrency and Map Run failure. Success means AWS accepted the request. */
export const makeUpdateMapRun = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(updateMapRunOperation()),
  );

/** Updates an existing state machine by modifying its definition, roleArn, loggingConfiguration, or EncryptionConfiguration. Running executions will continue to use the previous definition and roleArn. You must include at least one of definition or roleArn or you will receive a MissingRequiredParameter error. */
export const makeUpdateStateMachine = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(updateStateMachineOperation()),
  );

/** Updates the configuration of an existing state machine alias by modifying its description or routingConfiguration. */
export const makeUpdateStateMachineAlias = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(updateStateMachineAliasOperation()),
  );

/** Validates the syntax of a state machine definition specified in Amazon States Language (ASL), a JSON-based, structured language. */
export const makeValidateStateMachineDefinition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(stepFunctionsService)(
      validateStateMachineDefinitionOperation(),
    ),
  );

/** The makeStepFunctionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeStepFunctionsClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(stepFunctionsService);
    const bindOperationPages = aws.bindOperationPages(stepFunctionsService);
    const getExecutionHistoryOperationDefinition =
      getExecutionHistoryOperation();
    const listActivitiesOperationDefinition = listActivitiesOperation();
    const listExecutionsOperationDefinition = listExecutionsOperation();
    const listMapRunsOperationDefinition = listMapRunsOperation();
    const listStateMachinesOperationDefinition = listStateMachinesOperation();
    return {
      /** Creates an activity. An activity is a task that you write in any programming language and host on any machine that has access to Step Functions. Activities must poll Step Functions using the GetActivityTask API action and respond using SendTask* API actions. This function lets Step Functions know the existence of your activity and returns an identifier for use in a state machine and when polling from the activity. */
      createActivity: bindOperation(createActivityOperation()),
      /** Creates a state machine. A state machine consists of a collection of states that can do work (Task states), determine to which states to transition next (Choice states), stop an execution with an error (Fail states), and so on. State machines are specified using a JSON-based, structured language. For more information, see Amazon States Language in the Step Functions User Guide. */
      createStateMachine: bindOperation(createStateMachineOperation()),
      /** Creates an alias for a state machine that points to one or two versions of the same state machine. You can set your application to call StartExecution with an alias and update the version the alias uses without changing the client's code. */
      createStateMachineAlias: bindOperation(
        createStateMachineAliasOperation(),
      ),
      /** Deletes an activity. Success means AWS accepted the request. */
      deleteActivity: bindOperation(deleteActivityOperation()),
      /** Deletes a state machine. This is an asynchronous operation. It sets the state machine's status to DELETING and begins the deletion process. A state machine is deleted only when all its executions are completed. On the next state transition, the state machine's executions are terminated. Success means AWS accepted the request. */
      deleteStateMachine: bindOperation(deleteStateMachineOperation()),
      /** Deletes a state machine alias. Success means AWS accepted the request. */
      deleteStateMachineAlias: bindOperation(
        deleteStateMachineAliasOperation(),
      ),
      /** Deletes a state machine version. After you delete a version, you can't call StartExecution using that version's ARN or use the version with a state machine alias. Success means AWS accepted the request. */
      deleteStateMachineVersion: bindOperation(
        deleteStateMachineVersionOperation(),
      ),
      /** Describes an activity. */
      describeActivity: bindOperation(describeActivityOperation()),
      /** Provides information about a state machine execution, such as the state machine associated with the execution, the execution input and output, and relevant execution metadata. If you've redriven an execution, you can use this API action to return information about the redrives of that execution. In addition, you can use this API action to return the Map Run Amazon Resource Name (ARN) if the execution was dispatched by a Map Run. */
      describeExecution: bindOperation(describeExecutionOperation()),
      /** Provides information about a Map Run's configuration, progress, and results. If you've redriven a Map Run, this API action also returns information about the redrives of that Map Run. For more information, see Examining Map Run in the Step Functions Developer Guide. */
      describeMapRun: bindOperation(describeMapRunOperation()),
      /** Provides information about a state machine's definition, its IAM role Amazon Resource Name (ARN), and configuration. */
      describeStateMachine: bindOperation(describeStateMachineOperation()),
      /** Returns details about a state machine alias. */
      describeStateMachineAlias: bindOperation(
        describeStateMachineAliasOperation(),
      ),
      /** Provides information about a state machine's definition, its execution role ARN, and configuration. If a Map Run dispatched the execution, this action returns the Map Run Amazon Resource Name (ARN) in the response. The state machine returned is the state machine associated with the Map Run. */
      describeStateMachineForExecution: bindOperation(
        describeStateMachineForExecutionOperation(),
      ),
      /** Used by workers to retrieve a task (with the specified activity ARN) which has been scheduled for execution by a running state machine. This initiates a long poll, where the service holds the HTTP connection open and responds as soon as a task becomes available (i.e. an execution of a task of this type is needed.) The maximum time the service holds on to the request before responding is 60 seconds. If no task is available within 60 seconds, the poll returns a taskToken with a null string. */
      getActivityTask: bindOperation(getActivityTaskOperation()),
      /** Returns the history of the specified execution as a list of events. By default, the results are returned in ascending order of the timeStamp of the events. Use the reverseOrder parameter to get the latest events first. This call returns one page. Use getExecutionHistoryPages to read subsequent pages. */
      getExecutionHistory: bindOperation(
        getExecutionHistoryOperationDefinition,
      ),
      /** Lists the existing activities. This call returns one page. Use listActivitiesPages to read subsequent pages. */
      listActivities: bindOperation(listActivitiesOperationDefinition),
      /** Lists all executions of a state machine or a Map Run. You can list all executions related to a state machine by specifying a state machine Amazon Resource Name (ARN), or those related to a Map Run by specifying a Map Run ARN. Using this API action, you can also list all redriven executions. This call returns one page. Use listExecutionsPages to read subsequent pages. */
      listExecutions: bindOperation(listExecutionsOperationDefinition),
      /** Lists all Map Runs that were started by a given state machine execution. Use this API action to obtain Map Run ARNs, and then call DescribeMapRun to obtain more information, if needed. This call returns one page. Use listMapRunsPages to read subsequent pages. */
      listMapRuns: bindOperation(listMapRunsOperationDefinition),
      /** Lists aliases for a specified state machine ARN. Results are sorted by time, with the most recently created aliases listed first. */
      listStateMachineAliases: bindOperation(
        listStateMachineAliasesOperation(),
      ),
      /** Lists versions for the specified state machine Amazon Resource Name (ARN). */
      listStateMachineVersions: bindOperation(
        listStateMachineVersionsOperation(),
      ),
      /** Lists the existing state machines. This call returns one page. Use listStateMachinesPages to read subsequent pages. */
      listStateMachines: bindOperation(listStateMachinesOperationDefinition),
      /** List tags for a given resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates a version from the current revision of a state machine. Use versions to create immutable snapshots of your state machine. You can start executions from versions either directly or with an alias. To create an alias, use CreateStateMachineAlias. */
      publishStateMachineVersion: bindOperation(
        publishStateMachineVersionOperation(),
      ),
      /** Restarts unsuccessful executions of Standard workflows that didn't complete successfully in the last 14 days. These include failed, aborted, or timed out executions. When you redrive an execution, it continues the failed execution from the unsuccessful step and uses the same input. Step Functions preserves the results and execution history of the successful steps, and doesn't rerun these steps when you redrive an execution. Redriven executions use the same state machine definition and execution ARN as the original execution attempt. */
      redriveExecution: bindOperation(redriveExecutionOperation()),
      /** Used by activity workers, Task states using the callback pattern, and optionally Task states using the job run pattern to report that the task identified by the taskToken failed. Success means AWS accepted the request. */
      sendTaskFailure: bindOperation(sendTaskFailureOperation()),
      /** Used by activity workers and Task states using the callback pattern, and optionally Task states using the job run pattern to report to Step Functions that the task represented by the specified taskToken is still making progress. This action resets the Heartbeat clock. The Heartbeat threshold is specified in the state machine's Amazon States Language definition (HeartbeatSeconds). This action does not in itself create an event in the execution history. However, if the task times out, the execution history contains an ActivityTimedOut entry for activities, or a TaskTimedOut entry for tasks using the job run or callback pattern. Success means AWS accepted the request. */
      sendTaskHeartbeat: bindOperation(sendTaskHeartbeatOperation()),
      /** Used by activity workers, Task states using the callback pattern, and optionally Task states using the job run pattern to report that the task identified by the taskToken completed successfully. Success means AWS accepted the request. */
      sendTaskSuccess: bindOperation(sendTaskSuccessOperation()),
      /** Starts a state machine execution. */
      startExecution: bindOperation(startExecutionOperation()),
      /** Starts a Synchronous Express state machine execution. StartSyncExecution is not available for STANDARD workflows. */
      startSyncExecution: bindOperation(startSyncExecutionOperation()),
      /** Stops an execution. */
      stopExecution: bindOperation(stopExecutionOperation()),
      /** Add a tag to a Step Functions resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Accepts the definition of a single state and executes it. You can test a state without creating a state machine or updating an existing state machine. Using this API, you can test the following: */
      testState: bindOperation(testStateOperation()),
      /** Remove a tag from a Step Functions resource Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an in-progress Map Run's configuration to include changes to the settings that control maximum concurrency and Map Run failure. Success means AWS accepted the request. */
      updateMapRun: bindOperation(updateMapRunOperation()),
      /** Updates an existing state machine by modifying its definition, roleArn, loggingConfiguration, or EncryptionConfiguration. Running executions will continue to use the previous definition and roleArn. You must include at least one of definition or roleArn or you will receive a MissingRequiredParameter error. */
      updateStateMachine: bindOperation(updateStateMachineOperation()),
      /** Updates the configuration of an existing state machine alias by modifying its description or routingConfiguration. */
      updateStateMachineAlias: bindOperation(
        updateStateMachineAliasOperation(),
      ),
      /** Validates the syntax of a state machine definition specified in Amazon States Language (ASL), a JSON-based, structured language. */
      validateStateMachineDefinition: bindOperation(
        validateStateMachineDefinitionOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getExecutionHistoryPages: bindOperationPages(
        getExecutionHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listActivitiesPages: bindOperationPages(
        listActivitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExecutionsPages: bindOperationPages(
        listExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMapRunsPages: bindOperationPages(listMapRunsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStateMachinesPages: bindOperationPages(
        listStateMachinesOperationDefinition,
      ),
    };
  },
);
