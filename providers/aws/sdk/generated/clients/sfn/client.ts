import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  ActivityAlreadyExists,
  ActivityDoesNotExist,
  ActivityLimitExceeded,
  ActivityWorkerLimitExceeded,
  ConflictException,
  CreateActivityInput,
  CreateActivityOutput,
  CreateStateMachineAliasInput,
  CreateStateMachineAliasOutput,
  CreateStateMachineInput,
  CreateStateMachineOutput,
  DeleteActivityInput,
  DeleteStateMachineAliasInput,
  DeleteStateMachineInput,
  DeleteStateMachineVersionInput,
  DescribeActivityInput,
  DescribeActivityOutput,
  DescribeExecutionInput,
  DescribeExecutionOutput,
  DescribeMapRunInput,
  DescribeMapRunOutput,
  DescribeStateMachineAliasInput,
  DescribeStateMachineAliasOutput,
  DescribeStateMachineForExecutionInput,
  DescribeStateMachineForExecutionOutput,
  DescribeStateMachineInput,
  DescribeStateMachineOutput,
  ExecutionAlreadyExists,
  ExecutionDoesNotExist,
  ExecutionLimitExceeded,
  ExecutionNotRedrivable,
  GetActivityTaskInput,
  GetActivityTaskOutput,
  GetExecutionHistoryInput,
  GetExecutionHistoryOutput,
  InvalidArn,
  InvalidDefinition,
  InvalidEncryptionConfiguration,
  InvalidExecutionInput,
  InvalidLoggingConfiguration,
  InvalidName,
  InvalidOutput,
  InvalidToken,
  InvalidTracingConfiguration,
  KmsAccessDeniedException,
  KmsInvalidStateException,
  KmsThrottlingException,
  ListActivitiesInput,
  ListActivitiesOutput,
  ListExecutionsInput,
  ListExecutionsOutput,
  ListMapRunsInput,
  ListMapRunsOutput,
  ListStateMachineAliasesInput,
  ListStateMachineAliasesOutput,
  ListStateMachinesInput,
  ListStateMachinesOutput,
  ListStateMachineVersionsInput,
  ListStateMachineVersionsOutput,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  MissingRequiredParameter,
  PublishStateMachineVersionInput,
  PublishStateMachineVersionOutput,
  RedriveExecutionInput,
  RedriveExecutionOutput,
  ResourceNotFound,
  SendTaskFailureInput,
  SendTaskHeartbeatInput,
  SendTaskSuccessInput,
  ServiceQuotaExceededException,
  StartExecutionInput,
  StartExecutionOutput,
  StartSyncExecutionInput,
  StartSyncExecutionOutput,
  StateMachineAlreadyExists,
  StateMachineDeleting,
  StateMachineDoesNotExist,
  StateMachineLimitExceeded,
  StateMachineTypeNotSupported,
  StopExecutionInput,
  StopExecutionOutput,
  TagResourceInput,
  TaskDoesNotExist,
  TaskTimedOut,
  TestStateInput,
  TestStateOutput,
  TooManyTags,
  UntagResourceInput,
  UpdateMapRunInput,
  UpdateStateMachineAliasInput,
  UpdateStateMachineAliasOutput,
  UpdateStateMachineInput,
  UpdateStateMachineOutput,
  ValidateStateMachineDefinitionInput,
  ValidateStateMachineDefinitionOutput,
  ValidationException,
} from "./schemas.js";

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
        locations: ["aws", "us-gov-east-1", "aws-us-gov-global"],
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

const stepFunctionsErrors = {
  ActivityAlreadyExists: {
    name: "ActivityAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ActivityAlreadyExists,
  },
  ActivityLimitExceeded: {
    name: "ActivityLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ActivityLimitExceeded,
  },
  InvalidEncryptionConfiguration: {
    name: "InvalidEncryptionConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEncryptionConfiguration,
  },
  InvalidName: {
    name: "InvalidName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidName,
  },
  KmsAccessDeniedException: {
    name: "KmsAccessDeniedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsAccessDeniedException,
  },
  KmsThrottlingException: {
    name: "KmsThrottlingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsThrottlingException,
  },
  TooManyTags: {
    name: "TooManyTags",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTags,
  },
  InvalidArn: {
    name: "InvalidArn",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidArn,
  },
  InvalidDefinition: {
    name: "InvalidDefinition",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDefinition,
  },
  InvalidLoggingConfiguration: {
    name: "InvalidLoggingConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLoggingConfiguration,
  },
  InvalidTracingConfiguration: {
    name: "InvalidTracingConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTracingConfiguration,
  },
  StateMachineAlreadyExists: {
    name: "StateMachineAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineAlreadyExists,
  },
  StateMachineDeleting: {
    name: "StateMachineDeleting",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineDeleting,
  },
  StateMachineLimitExceeded: {
    name: "StateMachineLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineLimitExceeded,
  },
  StateMachineTypeNotSupported: {
    name: "StateMachineTypeNotSupported",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineTypeNotSupported,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    fault: "client",
    httpStatus: 402,
    retryable: null,
    schema: ServiceQuotaExceededException,
  },
  ResourceNotFound: {
    name: "ResourceNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFound,
  },
  ActivityDoesNotExist: {
    name: "ActivityDoesNotExist",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ActivityDoesNotExist,
  },
  ExecutionDoesNotExist: {
    name: "ExecutionDoesNotExist",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExecutionDoesNotExist,
  },
  KmsInvalidStateException: {
    name: "KmsInvalidStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsInvalidStateException,
  },
  StateMachineDoesNotExist: {
    name: "StateMachineDoesNotExist",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineDoesNotExist,
  },
  ActivityWorkerLimitExceeded: {
    name: "ActivityWorkerLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ActivityWorkerLimitExceeded,
  },
  InvalidToken: {
    name: "InvalidToken",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidToken,
  },
  ExecutionLimitExceeded: {
    name: "ExecutionLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExecutionLimitExceeded,
  },
  ExecutionNotRedrivable: {
    name: "ExecutionNotRedrivable",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExecutionNotRedrivable,
  },
  TaskDoesNotExist: {
    name: "TaskDoesNotExist",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TaskDoesNotExist,
  },
  TaskTimedOut: {
    name: "TaskTimedOut",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TaskTimedOut,
  },
  InvalidOutput: {
    name: "InvalidOutput",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidOutput,
  },
  ExecutionAlreadyExists: {
    name: "ExecutionAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExecutionAlreadyExists,
  },
  InvalidExecutionInput: {
    name: "InvalidExecutionInput",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExecutionInput,
  },
  MissingRequiredParameter: {
    name: "MissingRequiredParameter",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MissingRequiredParameter,
  },
};

const createActivityOperation = {
  name: "CreateActivity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.CreateActivity",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateActivityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateActivityInput,
  output: CreateActivityOutput,
  errors: [
    stepFunctionsErrors.ActivityAlreadyExists,
    stepFunctionsErrors.ActivityLimitExceeded,
    stepFunctionsErrors.InvalidEncryptionConfiguration,
    stepFunctionsErrors.InvalidName,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.TooManyTags,
  ],
} as const;

const createStateMachineOperation = {
  name: "CreateStateMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.CreateStateMachine",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateStateMachineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateStateMachineInput,
  output: CreateStateMachineOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidDefinition,
    stepFunctionsErrors.InvalidEncryptionConfiguration,
    stepFunctionsErrors.InvalidLoggingConfiguration,
    stepFunctionsErrors.InvalidName,
    stepFunctionsErrors.InvalidTracingConfiguration,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.StateMachineAlreadyExists,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.StateMachineLimitExceeded,
    stepFunctionsErrors.StateMachineTypeNotSupported,
    stepFunctionsErrors.TooManyTags,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ConflictException,
  ],
} as const;

const createStateMachineAliasOperation = {
  name: "CreateStateMachineAlias",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.CreateStateMachineAlias",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateStateMachineAliasInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateStateMachineAliasInput,
  output: CreateStateMachineAliasOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidName,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ServiceQuotaExceededException,
    stepFunctionsErrors.ResourceNotFound,
    stepFunctionsErrors.ConflictException,
  ],
} as const;

const deleteActivityOperation = {
  name: "DeleteActivity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DeleteActivity",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteActivityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteActivityInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [stepFunctionsErrors.InvalidArn],
} as const;

const deleteStateMachineOperation = {
  name: "DeleteStateMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DeleteStateMachine",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteStateMachineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteStateMachineInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ValidationException,
  ],
} as const;

const deleteStateMachineAliasOperation = {
  name: "DeleteStateMachineAlias",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DeleteStateMachineAlias",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteStateMachineAliasInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteStateMachineAliasInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ResourceNotFound,
    stepFunctionsErrors.ConflictException,
  ],
} as const;

const deleteStateMachineVersionOperation = {
  name: "DeleteStateMachineVersion",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DeleteStateMachineVersion",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteStateMachineVersionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteStateMachineVersionInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ConflictException,
  ],
} as const;

const describeActivityOperation = {
  name: "DescribeActivity",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DescribeActivity",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeActivityInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeActivityInput,
  output: DescribeActivityOutput,
  errors: [
    stepFunctionsErrors.ActivityDoesNotExist,
    stepFunctionsErrors.InvalidArn,
  ],
} as const;

const describeExecutionOperation = {
  name: "DescribeExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DescribeExecution",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeExecutionInput,
  output: DescribeExecutionOutput,
  errors: [
    stepFunctionsErrors.ExecutionDoesNotExist,
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
  ],
} as const;

const describeMapRunOperation = {
  name: "DescribeMapRun",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DescribeMapRun",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeMapRunInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeMapRunInput,
  output: DescribeMapRunOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ResourceNotFound,
  ],
} as const;

const describeStateMachineOperation = {
  name: "DescribeStateMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DescribeStateMachine",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeStateMachineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeStateMachineInput,
  output: DescribeStateMachineOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.StateMachineDoesNotExist,
  ],
} as const;

const describeStateMachineAliasOperation = {
  name: "DescribeStateMachineAlias",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DescribeStateMachineAlias",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeStateMachineAliasInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeStateMachineAliasInput,
  output: DescribeStateMachineAliasOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ResourceNotFound,
  ],
} as const;

const describeStateMachineForExecutionOperation = {
  name: "DescribeStateMachineForExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DescribeStateMachineForExecution",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeStateMachineForExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeStateMachineForExecutionInput,
  output: DescribeStateMachineForExecutionOutput,
  errors: [
    stepFunctionsErrors.ExecutionDoesNotExist,
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
  ],
} as const;

const getActivityTaskOperation = {
  name: "GetActivityTask",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.GetActivityTask",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetActivityTaskInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetActivityTaskInput,
  output: GetActivityTaskOutput,
  errors: [
    stepFunctionsErrors.ActivityDoesNotExist,
    stepFunctionsErrors.ActivityWorkerLimitExceeded,
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
  ],
} as const;

const getExecutionHistoryOperation = {
  name: "GetExecutionHistory",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.GetExecutionHistory",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "events",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: GetExecutionHistoryInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: GetExecutionHistoryInput,
  output: GetExecutionHistoryOutput,
  errors: [
    stepFunctionsErrors.ExecutionDoesNotExist,
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidToken,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
  ],
} as const;

const listActivitiesOperation = {
  name: "ListActivities",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.ListActivities",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "activities",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListActivitiesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListActivitiesInput,
  output: ListActivitiesOutput,
  errors: [stepFunctionsErrors.InvalidToken],
} as const;

const listExecutionsOperation = {
  name: "ListExecutions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.ListExecutions",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "executions",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListExecutionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListExecutionsInput,
  output: ListExecutionsOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidToken,
    stepFunctionsErrors.StateMachineDoesNotExist,
    stepFunctionsErrors.StateMachineTypeNotSupported,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ResourceNotFound,
  ],
} as const;

const listMapRunsOperation = {
  name: "ListMapRuns",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.ListMapRuns",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "mapRuns",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListMapRunsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListMapRunsInput,
  output: ListMapRunsOutput,
  errors: [
    stepFunctionsErrors.ExecutionDoesNotExist,
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidToken,
  ],
} as const;

const listStateMachineAliasesOperation = {
  name: "ListStateMachineAliases",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.ListStateMachineAliases",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListStateMachineAliasesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListStateMachineAliasesInput,
  output: ListStateMachineAliasesOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidToken,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.StateMachineDoesNotExist,
    stepFunctionsErrors.ResourceNotFound,
  ],
} as const;

const listStateMachineVersionsOperation = {
  name: "ListStateMachineVersions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.ListStateMachineVersions",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListStateMachineVersionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListStateMachineVersionsInput,
  output: ListStateMachineVersionsOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidToken,
    stepFunctionsErrors.ValidationException,
  ],
} as const;

const listStateMachinesOperation = {
  name: "ListStateMachines",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.ListStateMachines",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "stateMachines",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListStateMachinesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListStateMachinesInput,
  output: ListStateMachinesOutput,
  errors: [stepFunctionsErrors.InvalidToken],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.ListTagsForResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ListTagsForResourceInput,
  output: ListTagsForResourceOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ResourceNotFound,
  ],
} as const;

const publishStateMachineVersionOperation = {
  name: "PublishStateMachineVersion",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.PublishStateMachineVersion",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PublishStateMachineVersionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: PublishStateMachineVersionInput,
  output: PublishStateMachineVersionOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.StateMachineDoesNotExist,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ServiceQuotaExceededException,
    stepFunctionsErrors.ConflictException,
  ],
} as const;

const redriveExecutionOperation = {
  name: "RedriveExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.RedriveExecution",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: ["clientToken"],
  pagination: {},
  requestFields: {
    payload: RedriveExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: RedriveExecutionInput,
  output: RedriveExecutionOutput,
  errors: [
    stepFunctionsErrors.ExecutionDoesNotExist,
    stepFunctionsErrors.ExecutionLimitExceeded,
    stepFunctionsErrors.ExecutionNotRedrivable,
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ValidationException,
  ],
} as const;

const sendTaskFailureOperation = {
  name: "SendTaskFailure",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.SendTaskFailure",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SendTaskFailureInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: SendTaskFailureInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidToken,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.TaskDoesNotExist,
    stepFunctionsErrors.TaskTimedOut,
  ],
} as const;

const sendTaskHeartbeatOperation = {
  name: "SendTaskHeartbeat",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.SendTaskHeartbeat",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SendTaskHeartbeatInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: SendTaskHeartbeatInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidToken,
    stepFunctionsErrors.TaskDoesNotExist,
    stepFunctionsErrors.TaskTimedOut,
  ],
} as const;

const sendTaskSuccessOperation = {
  name: "SendTaskSuccess",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.SendTaskSuccess",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SendTaskSuccessInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: SendTaskSuccessInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidOutput,
    stepFunctionsErrors.InvalidToken,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.TaskDoesNotExist,
    stepFunctionsErrors.TaskTimedOut,
  ],
} as const;

const startExecutionOperation = {
  name: "StartExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.StartExecution",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StartExecutionInput,
  output: StartExecutionOutput,
  errors: [
    stepFunctionsErrors.ExecutionAlreadyExists,
    stepFunctionsErrors.ExecutionLimitExceeded,
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidExecutionInput,
    stepFunctionsErrors.InvalidName,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.StateMachineDoesNotExist,
    stepFunctionsErrors.ValidationException,
  ],
} as const;

const startSyncExecutionOperation = {
  hostPrefix: "sync-",
  name: "StartSyncExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.StartSyncExecution",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartSyncExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StartSyncExecutionInput,
  output: StartSyncExecutionOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidExecutionInput,
    stepFunctionsErrors.InvalidName,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.StateMachineDoesNotExist,
    stepFunctionsErrors.StateMachineTypeNotSupported,
  ],
} as const;

const stopExecutionOperation = {
  name: "StopExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.StopExecution",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StopExecutionInput,
  output: StopExecutionOutput,
  errors: [
    stepFunctionsErrors.ExecutionDoesNotExist,
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.ValidationException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.TagResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.TooManyTags,
    stepFunctionsErrors.ResourceNotFound,
  ],
} as const;

const testStateOperation = {
  hostPrefix: "sync-",
  name: "TestState",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.TestState",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TestStateInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: TestStateInput,
  output: TestStateOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidDefinition,
    stepFunctionsErrors.InvalidExecutionInput,
    stepFunctionsErrors.ValidationException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.UntagResource",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UntagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ResourceNotFound,
  ],
} as const;

const updateMapRunOperation = {
  name: "UpdateMapRun",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.UpdateMapRun",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateMapRunInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateMapRunInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ResourceNotFound,
  ],
} as const;

const updateStateMachineOperation = {
  name: "UpdateStateMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.UpdateStateMachine",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateStateMachineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateStateMachineInput,
  output: UpdateStateMachineOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidDefinition,
    stepFunctionsErrors.InvalidEncryptionConfiguration,
    stepFunctionsErrors.InvalidLoggingConfiguration,
    stepFunctionsErrors.InvalidTracingConfiguration,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.MissingRequiredParameter,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.StateMachineDoesNotExist,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ServiceQuotaExceededException,
    stepFunctionsErrors.ConflictException,
  ],
} as const;

const updateStateMachineAliasOperation = {
  name: "UpdateStateMachineAlias",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.UpdateStateMachineAlias",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateStateMachineAliasInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateStateMachineAliasInput,
  output: UpdateStateMachineAliasOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ResourceNotFound,
    stepFunctionsErrors.ConflictException,
  ],
} as const;

const validateStateMachineDefinitionOperation = {
  name: "ValidateStateMachineDefinition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.ValidateStateMachineDefinition",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ValidateStateMachineDefinitionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: ValidateStateMachineDefinitionInput,
  output: ValidateStateMachineDefinitionOutput,
  errors: [stepFunctionsErrors.ValidationException],
} as const;

/** The makeStepFunctionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeStepFunctionsClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(stepFunctionsService);
  const bindOperationPages = aws.bindOperationPages(stepFunctionsService);
  return {
    /** Creates an activity. An activity is a task that you write in any programming language and host on any machine that has access to Step Functions. Activities must poll Step Functions using the GetActivityTask API action and respond using SendTask* API actions. This function lets Step Functions know the existence of your activity and returns an identifier for use in a state machine and when polling from the activity. */
    createActivity: bindOperation(createActivityOperation),
    /** Creates a state machine. A state machine consists of a collection of states that can do work (Task states), determine to which states to transition next (Choice states), stop an execution with an error (Fail states), and so on. State machines are specified using a JSON-based, structured language. For more information, see Amazon States Language in the Step Functions User Guide. */
    createStateMachine: bindOperation(createStateMachineOperation),
    /** Creates an alias for a state machine that points to one or two versions of the same state machine. You can set your application to call StartExecution with an alias and update the version the alias uses without changing the client's code. */
    createStateMachineAlias: bindOperation(createStateMachineAliasOperation),
    /** Deletes an activity. Success means AWS accepted the request. */
    deleteActivity: bindOperation(deleteActivityOperation),
    /** Deletes a state machine. This is an asynchronous operation. It sets the state machine's status to DELETING and begins the deletion process. A state machine is deleted only when all its executions are completed. On the next state transition, the state machine's executions are terminated. Success means AWS accepted the request. */
    deleteStateMachine: bindOperation(deleteStateMachineOperation),
    /** Deletes a state machine alias. Success means AWS accepted the request. */
    deleteStateMachineAlias: bindOperation(deleteStateMachineAliasOperation),
    /** Deletes a state machine version. After you delete a version, you can't call StartExecution using that version's ARN or use the version with a state machine alias. Success means AWS accepted the request. */
    deleteStateMachineVersion: bindOperation(
      deleteStateMachineVersionOperation,
    ),
    /** Describes an activity. */
    describeActivity: bindOperation(describeActivityOperation),
    /** Provides information about a state machine execution, such as the state machine associated with the execution, the execution input and output, and relevant execution metadata. If you've redriven an execution, you can use this API action to return information about the redrives of that execution. In addition, you can use this API action to return the Map Run Amazon Resource Name (ARN) if the execution was dispatched by a Map Run. */
    describeExecution: bindOperation(describeExecutionOperation),
    /** Provides information about a Map Run's configuration, progress, and results. If you've redriven a Map Run, this API action also returns information about the redrives of that Map Run. For more information, see Examining Map Run in the Step Functions Developer Guide. */
    describeMapRun: bindOperation(describeMapRunOperation),
    /** Provides information about a state machine's definition, its IAM role Amazon Resource Name (ARN), and configuration. */
    describeStateMachine: bindOperation(describeStateMachineOperation),
    /** Returns details about a state machine alias. */
    describeStateMachineAlias: bindOperation(
      describeStateMachineAliasOperation,
    ),
    /** Provides information about a state machine's definition, its execution role ARN, and configuration. If a Map Run dispatched the execution, this action returns the Map Run Amazon Resource Name (ARN) in the response. The state machine returned is the state machine associated with the Map Run. */
    describeStateMachineForExecution: bindOperation(
      describeStateMachineForExecutionOperation,
    ),
    /** Used by workers to retrieve a task (with the specified activity ARN) which has been scheduled for execution by a running state machine. This initiates a long poll, where the service holds the HTTP connection open and responds as soon as a task becomes available (i.e. an execution of a task of this type is needed.) The maximum time the service holds on to the request before responding is 60 seconds. If no task is available within 60 seconds, the poll returns a taskToken with a null string. */
    getActivityTask: bindOperation(getActivityTaskOperation),
    /** Returns the history of the specified execution as a list of events. By default, the results are returned in ascending order of the timeStamp of the events. Use the reverseOrder parameter to get the latest events first. This call returns one page. Use getExecutionHistoryPages to read subsequent pages. */
    getExecutionHistory: bindOperation(getExecutionHistoryOperation),
    /** Lists the existing activities. This call returns one page. Use listActivitiesPages to read subsequent pages. */
    listActivities: bindOperation(listActivitiesOperation),
    /** Lists all executions of a state machine or a Map Run. You can list all executions related to a state machine by specifying a state machine Amazon Resource Name (ARN), or those related to a Map Run by specifying a Map Run ARN. Using this API action, you can also list all redriven executions. This call returns one page. Use listExecutionsPages to read subsequent pages. */
    listExecutions: bindOperation(listExecutionsOperation),
    /** Lists all Map Runs that were started by a given state machine execution. Use this API action to obtain Map Run ARNs, and then call DescribeMapRun to obtain more information, if needed. This call returns one page. Use listMapRunsPages to read subsequent pages. */
    listMapRuns: bindOperation(listMapRunsOperation),
    /** Lists aliases for a specified state machine ARN. Results are sorted by time, with the most recently created aliases listed first. */
    listStateMachineAliases: bindOperation(listStateMachineAliasesOperation),
    /** Lists versions for the specified state machine Amazon Resource Name (ARN). */
    listStateMachineVersions: bindOperation(listStateMachineVersionsOperation),
    /** Lists the existing state machines. This call returns one page. Use listStateMachinesPages to read subsequent pages. */
    listStateMachines: bindOperation(listStateMachinesOperation),
    /** List tags for a given resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Creates a version from the current revision of a state machine. Use versions to create immutable snapshots of your state machine. You can start executions from versions either directly or with an alias. To create an alias, use CreateStateMachineAlias. */
    publishStateMachineVersion: bindOperation(
      publishStateMachineVersionOperation,
    ),
    /** Restarts unsuccessful executions of Standard workflows that didn't complete successfully in the last 14 days. These include failed, aborted, or timed out executions. When you redrive an execution, it continues the failed execution from the unsuccessful step and uses the same input. Step Functions preserves the results and execution history of the successful steps, and doesn't rerun these steps when you redrive an execution. Redriven executions use the same state machine definition and execution ARN as the original execution attempt. */
    redriveExecution: bindOperation(redriveExecutionOperation),
    /** Used by activity workers, Task states using the callback pattern, and optionally Task states using the job run pattern to report that the task identified by the taskToken failed. Success means AWS accepted the request. */
    sendTaskFailure: bindOperation(sendTaskFailureOperation),
    /** Used by activity workers and Task states using the callback pattern, and optionally Task states using the job run pattern to report to Step Functions that the task represented by the specified taskToken is still making progress. This action resets the Heartbeat clock. The Heartbeat threshold is specified in the state machine's Amazon States Language definition (HeartbeatSeconds). This action does not in itself create an event in the execution history. However, if the task times out, the execution history contains an ActivityTimedOut entry for activities, or a TaskTimedOut entry for tasks using the job run or callback pattern. Success means AWS accepted the request. */
    sendTaskHeartbeat: bindOperation(sendTaskHeartbeatOperation),
    /** Used by activity workers, Task states using the callback pattern, and optionally Task states using the job run pattern to report that the task identified by the taskToken completed successfully. Success means AWS accepted the request. */
    sendTaskSuccess: bindOperation(sendTaskSuccessOperation),
    /** Starts a state machine execution. */
    startExecution: bindOperation(startExecutionOperation),
    /** Starts a Synchronous Express state machine execution. StartSyncExecution is not available for STANDARD workflows. */
    startSyncExecution: bindOperation(startSyncExecutionOperation),
    /** Stops an execution. */
    stopExecution: bindOperation(stopExecutionOperation),
    /** Add a tag to a Step Functions resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Accepts the definition of a single state and executes it. You can test a state without creating a state machine or updating an existing state machine. Using this API, you can test the following: */
    testState: bindOperation(testStateOperation),
    /** Remove a tag from a Step Functions resource Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates an in-progress Map Run's configuration to include changes to the settings that control maximum concurrency and Map Run failure. Success means AWS accepted the request. */
    updateMapRun: bindOperation(updateMapRunOperation),
    /** Updates an existing state machine by modifying its definition, roleArn, loggingConfiguration, or EncryptionConfiguration. Running executions will continue to use the previous definition and roleArn. You must include at least one of definition or roleArn or you will receive a MissingRequiredParameter error. */
    updateStateMachine: bindOperation(updateStateMachineOperation),
    /** Updates the configuration of an existing state machine alias by modifying its description or routingConfiguration. */
    updateStateMachineAlias: bindOperation(updateStateMachineAliasOperation),
    /** Validates the syntax of a state machine definition specified in Amazon States Language (ASL), a JSON-based, structured language. */
    validateStateMachineDefinition: bindOperation(
      validateStateMachineDefinitionOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getExecutionHistoryPages: bindOperationPages(getExecutionHistoryOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActivitiesPages: bindOperationPages(listActivitiesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExecutionsPages: bindOperationPages(listExecutionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMapRunsPages: bindOperationPages(listMapRunsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStateMachinesPages: bindOperationPages(listStateMachinesOperation),
  };
});
