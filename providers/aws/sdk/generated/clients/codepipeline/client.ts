import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AcknowledgeJobInput,
  AcknowledgeJobOutput,
  AcknowledgeThirdPartyJobInput,
  AcknowledgeThirdPartyJobOutput,
  ActionExecutionNotFoundException,
  ActionNotFoundException,
  ActionTypeNotFoundException,
  ApprovalAlreadyCompletedException,
  ConcurrentModificationException,
  ConcurrentPipelineExecutionsLimitExceededException,
  ConditionNotOverridableException,
  ConflictException,
  CreateCustomActionTypeInput,
  CreateCustomActionTypeOutput,
  CreatePipelineInput,
  CreatePipelineOutput,
  DeleteCustomActionTypeInput,
  DeletePipelineInput,
  DeleteWebhookInput,
  DeregisterWebhookWithThirdPartyInput,
  DisableStageTransitionInput,
  DuplicatedStopRequestException,
  EnableStageTransitionInput,
  GetActionTypeInput,
  GetActionTypeOutput,
  GetJobDetailsInput,
  GetJobDetailsOutput,
  GetPipelineExecutionInput,
  GetPipelineExecutionOutput,
  GetPipelineInput,
  GetPipelineOutput,
  GetPipelineStateInput,
  GetPipelineStateOutput,
  GetThirdPartyJobDetailsInput,
  GetThirdPartyJobDetailsOutput,
  InvalidActionDeclarationException,
  InvalidApprovalTokenException,
  InvalidArnException,
  InvalidBlockerDeclarationException,
  InvalidClientTokenException,
  InvalidJobException,
  InvalidJobStateException,
  InvalidNextTokenException,
  InvalidNonceException,
  InvalidStageDeclarationException,
  InvalidStructureException,
  InvalidTagsException,
  InvalidWebhookAuthenticationParametersException,
  InvalidWebhookFilterPatternException,
  JobNotFoundException,
  LimitExceededException,
  ListActionExecutionsInput,
  ListActionExecutionsOutput,
  ListActionTypesInput,
  ListActionTypesOutput,
  ListDeployActionExecutionTargetsInput,
  ListDeployActionExecutionTargetsOutput,
  ListPipelineExecutionsInput,
  ListPipelineExecutionsOutput,
  ListPipelinesInput,
  ListPipelinesOutput,
  ListRuleExecutionsInput,
  ListRuleExecutionsOutput,
  ListRuleTypesInput,
  ListRuleTypesOutput,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  ListWebhooksInput,
  ListWebhooksOutput,
  NotLatestPipelineExecutionException,
  OutputVariablesSizeExceededException,
  OverrideStageConditionInput,
  PipelineExecutionNotFoundException,
  PipelineExecutionNotStoppableException,
  PipelineExecutionOutdatedException,
  PipelineNameInUseException,
  PipelineNotFoundException,
  PipelineVersionNotFoundException,
  PollForJobsInput,
  PollForJobsOutput,
  PollForThirdPartyJobsInput,
  PollForThirdPartyJobsOutput,
  PutActionRevisionInput,
  PutActionRevisionOutput,
  PutApprovalResultInput,
  PutApprovalResultOutput,
  PutJobFailureResultInput,
  PutJobSuccessResultInput,
  PutThirdPartyJobFailureResultInput,
  PutThirdPartyJobSuccessResultInput,
  PutWebhookInput,
  PutWebhookOutput,
  RegisterWebhookWithThirdPartyInput,
  RequestFailedException,
  ResourceNotFoundException,
  RetryStageExecutionInput,
  RetryStageExecutionOutput,
  RollbackStageInput,
  RollbackStageOutput,
  StageNotFoundException,
  StageNotRetryableException,
  StartPipelineExecutionInput,
  StartPipelineExecutionOutput,
  StopPipelineExecutionInput,
  StopPipelineExecutionOutput,
  TagResourceInput,
  TooManyTagsException,
  UnableToRollbackStageException,
  UntagResourceInput,
  UpdateActionTypeInput,
  UpdatePipelineInput,
  UpdatePipelineOutput,
  ValidationException,
  WebhookNotFoundException,
} from "./schemas.js";

export const codePipelineService: AwsServiceDefinition = {
  service: "com.amazonaws.codepipeline#CodePipeline_20150709",
  version: "2015-07-09",
  protocol: "awsJson1_1",
  signingName: "codepipeline",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codepipeline.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codepipeline.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codepipeline.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codepipeline.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codepipeline.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codepipeline.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codepipeline-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codepipeline-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codepipeline-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codepipeline-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codepipeline-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codepipeline-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codepipeline.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codepipeline.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codepipeline.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codepipeline.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codepipeline.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codepipeline.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codepipeline-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codepipeline-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codepipeline-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codepipeline-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codepipeline-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codepipeline-fips.{region}.api.amazonwebservices.eu",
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

const codePipelineErrors = {
  InvalidNonceException: {
    name: "InvalidNonceException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidNonceException,
  },
  JobNotFoundException: {
    name: "JobNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: JobNotFoundException,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  InvalidClientTokenException: {
    name: "InvalidClientTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidClientTokenException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConcurrentModificationException,
  },
  InvalidTagsException: {
    name: "InvalidTagsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTagsException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTagsException,
  },
  InvalidActionDeclarationException: {
    name: "InvalidActionDeclarationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidActionDeclarationException,
  },
  InvalidBlockerDeclarationException: {
    name: "InvalidBlockerDeclarationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidBlockerDeclarationException,
  },
  InvalidStageDeclarationException: {
    name: "InvalidStageDeclarationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidStageDeclarationException,
  },
  InvalidStructureException: {
    name: "InvalidStructureException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidStructureException,
  },
  PipelineNameInUseException: {
    name: "PipelineNameInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PipelineNameInUseException,
  },
  WebhookNotFoundException: {
    name: "WebhookNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: WebhookNotFoundException,
  },
  PipelineNotFoundException: {
    name: "PipelineNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PipelineNotFoundException,
  },
  StageNotFoundException: {
    name: "StageNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StageNotFoundException,
  },
  ActionTypeNotFoundException: {
    name: "ActionTypeNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ActionTypeNotFoundException,
  },
  PipelineVersionNotFoundException: {
    name: "PipelineVersionNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PipelineVersionNotFoundException,
  },
  PipelineExecutionNotFoundException: {
    name: "PipelineExecutionNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PipelineExecutionNotFoundException,
  },
  InvalidJobException: {
    name: "InvalidJobException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidJobException,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidNextTokenException,
  },
  ActionExecutionNotFoundException: {
    name: "ActionExecutionNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ActionExecutionNotFoundException,
  },
  InvalidArnException: {
    name: "InvalidArnException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidArnException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ConcurrentPipelineExecutionsLimitExceededException: {
    name: "ConcurrentPipelineExecutionsLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConcurrentPipelineExecutionsLimitExceededException,
  },
  ConditionNotOverridableException: {
    name: "ConditionNotOverridableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConditionNotOverridableException,
  },
  NotLatestPipelineExecutionException: {
    name: "NotLatestPipelineExecutionException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotLatestPipelineExecutionException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  ActionNotFoundException: {
    name: "ActionNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ActionNotFoundException,
  },
  ApprovalAlreadyCompletedException: {
    name: "ApprovalAlreadyCompletedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ApprovalAlreadyCompletedException,
  },
  InvalidApprovalTokenException: {
    name: "InvalidApprovalTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidApprovalTokenException,
  },
  InvalidJobStateException: {
    name: "InvalidJobStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidJobStateException,
  },
  OutputVariablesSizeExceededException: {
    name: "OutputVariablesSizeExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OutputVariablesSizeExceededException,
  },
  InvalidWebhookAuthenticationParametersException: {
    name: "InvalidWebhookAuthenticationParametersException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidWebhookAuthenticationParametersException,
  },
  InvalidWebhookFilterPatternException: {
    name: "InvalidWebhookFilterPatternException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidWebhookFilterPatternException,
  },
  StageNotRetryableException: {
    name: "StageNotRetryableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StageNotRetryableException,
  },
  PipelineExecutionOutdatedException: {
    name: "PipelineExecutionOutdatedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PipelineExecutionOutdatedException,
  },
  UnableToRollbackStageException: {
    name: "UnableToRollbackStageException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnableToRollbackStageException,
  },
  DuplicatedStopRequestException: {
    name: "DuplicatedStopRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DuplicatedStopRequestException,
  },
  PipelineExecutionNotStoppableException: {
    name: "PipelineExecutionNotStoppableException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PipelineExecutionNotStoppableException,
  },
  RequestFailedException: {
    name: "RequestFailedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RequestFailedException,
  },
};

const acknowledgeJobOperation = {
  name: "AcknowledgeJob",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.AcknowledgeJob",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AcknowledgeJobInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AcknowledgeJobInput,
  output: AcknowledgeJobOutput,
  errors: [
    codePipelineErrors.InvalidNonceException,
    codePipelineErrors.JobNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const acknowledgeThirdPartyJobOperation = {
  name: "AcknowledgeThirdPartyJob",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.AcknowledgeThirdPartyJob",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AcknowledgeThirdPartyJobInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AcknowledgeThirdPartyJobInput,
  output: AcknowledgeThirdPartyJobOutput,
  errors: [
    codePipelineErrors.InvalidClientTokenException,
    codePipelineErrors.InvalidNonceException,
    codePipelineErrors.JobNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const createCustomActionTypeOperation = {
  name: "CreateCustomActionType",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.CreateCustomActionType",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateCustomActionTypeInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateCustomActionTypeInput,
  output: CreateCustomActionTypeOutput,
  errors: [
    codePipelineErrors.ConcurrentModificationException,
    codePipelineErrors.InvalidTagsException,
    codePipelineErrors.LimitExceededException,
    codePipelineErrors.TooManyTagsException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const createPipelineOperation = {
  name: "CreatePipeline",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.CreatePipeline",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreatePipelineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreatePipelineInput,
  output: CreatePipelineOutput,
  errors: [
    codePipelineErrors.ConcurrentModificationException,
    codePipelineErrors.InvalidActionDeclarationException,
    codePipelineErrors.InvalidBlockerDeclarationException,
    codePipelineErrors.InvalidStageDeclarationException,
    codePipelineErrors.InvalidStructureException,
    codePipelineErrors.InvalidTagsException,
    codePipelineErrors.LimitExceededException,
    codePipelineErrors.PipelineNameInUseException,
    codePipelineErrors.TooManyTagsException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const deleteCustomActionTypeOperation = {
  name: "DeleteCustomActionType",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.DeleteCustomActionType",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteCustomActionTypeInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteCustomActionTypeInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.ConcurrentModificationException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const deletePipelineOperation = {
  name: "DeletePipeline",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.DeletePipeline",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeletePipelineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeletePipelineInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.ConcurrentModificationException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const deleteWebhookOperation = {
  name: "DeleteWebhook",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.DeleteWebhook",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteWebhookInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteWebhookInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.ConcurrentModificationException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const deregisterWebhookWithThirdPartyOperation = {
  name: "DeregisterWebhookWithThirdParty",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.DeregisterWebhookWithThirdParty",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeregisterWebhookWithThirdPartyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeregisterWebhookWithThirdPartyInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.ValidationException,
    codePipelineErrors.WebhookNotFoundException,
  ],
} as const;

const disableStageTransitionOperation = {
  name: "DisableStageTransition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.DisableStageTransition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisableStageTransitionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisableStageTransitionInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.StageNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const enableStageTransitionOperation = {
  name: "EnableStageTransition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.EnableStageTransition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableStageTransitionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EnableStageTransitionInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.StageNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const getActionTypeOperation = {
  name: "GetActionType",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.GetActionType",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetActionTypeInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetActionTypeInput,
  output: GetActionTypeOutput,
  errors: [
    codePipelineErrors.ActionTypeNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const getJobDetailsOperation = {
  name: "GetJobDetails",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.GetJobDetails",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetJobDetailsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetJobDetailsInput,
  output: GetJobDetailsOutput,
  errors: [
    codePipelineErrors.JobNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const getPipelineOperation = {
  name: "GetPipeline",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.GetPipeline",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetPipelineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetPipelineInput,
  output: GetPipelineOutput,
  errors: [
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.PipelineVersionNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const getPipelineExecutionOperation = {
  name: "GetPipelineExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.GetPipelineExecution",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetPipelineExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetPipelineExecutionInput,
  output: GetPipelineExecutionOutput,
  errors: [
    codePipelineErrors.PipelineExecutionNotFoundException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const getPipelineStateOperation = {
  name: "GetPipelineState",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.GetPipelineState",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetPipelineStateInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetPipelineStateInput,
  output: GetPipelineStateOutput,
  errors: [
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const getThirdPartyJobDetailsOperation = {
  name: "GetThirdPartyJobDetails",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.GetThirdPartyJobDetails",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetThirdPartyJobDetailsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetThirdPartyJobDetailsInput,
  output: GetThirdPartyJobDetailsOutput,
  errors: [
    codePipelineErrors.InvalidClientTokenException,
    codePipelineErrors.InvalidJobException,
    codePipelineErrors.JobNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const listActionExecutionsOperation = {
  name: "ListActionExecutions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.ListActionExecutions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "actionExecutionDetails",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListActionExecutionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListActionExecutionsInput,
  output: ListActionExecutionsOutput,
  errors: [
    codePipelineErrors.InvalidNextTokenException,
    codePipelineErrors.PipelineExecutionNotFoundException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const listActionTypesOperation = {
  name: "ListActionTypes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.ListActionTypes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "actionTypes",
  },
  requestFields: {
    payload: ListActionTypesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListActionTypesInput,
  output: ListActionTypesOutput,
  errors: [
    codePipelineErrors.InvalidNextTokenException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const listDeployActionExecutionTargetsOperation = {
  name: "ListDeployActionExecutionTargets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.ListDeployActionExecutionTargets",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "targets",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListDeployActionExecutionTargetsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDeployActionExecutionTargetsInput,
  output: ListDeployActionExecutionTargetsOutput,
  errors: [
    codePipelineErrors.ActionExecutionNotFoundException,
    codePipelineErrors.InvalidNextTokenException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const listPipelineExecutionsOperation = {
  name: "ListPipelineExecutions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.ListPipelineExecutions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "pipelineExecutionSummaries",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListPipelineExecutionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListPipelineExecutionsInput,
  output: ListPipelineExecutionsOutput,
  errors: [
    codePipelineErrors.InvalidNextTokenException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const listPipelinesOperation = {
  name: "ListPipelines",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.ListPipelines",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "pipelines",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListPipelinesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListPipelinesInput,
  output: ListPipelinesOutput,
  errors: [
    codePipelineErrors.InvalidNextTokenException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const listRuleExecutionsOperation = {
  name: "ListRuleExecutions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.ListRuleExecutions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "ruleExecutionDetails",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListRuleExecutionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListRuleExecutionsInput,
  output: ListRuleExecutionsOutput,
  errors: [
    codePipelineErrors.InvalidNextTokenException,
    codePipelineErrors.PipelineExecutionNotFoundException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const listRuleTypesOperation = {
  name: "ListRuleTypes",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.ListRuleTypes",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListRuleTypesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListRuleTypesInput,
  output: ListRuleTypesOutput,
  errors: [
    codePipelineErrors.InvalidNextTokenException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "tags",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListTagsForResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceInput,
  output: ListTagsForResourceOutput,
  errors: [
    codePipelineErrors.InvalidArnException,
    codePipelineErrors.InvalidNextTokenException,
    codePipelineErrors.ResourceNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const listWebhooksOperation = {
  name: "ListWebhooks",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.ListWebhooks",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "webhooks",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListWebhooksInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListWebhooksInput,
  output: ListWebhooksOutput,
  errors: [
    codePipelineErrors.InvalidNextTokenException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const overrideStageConditionOperation = {
  name: "OverrideStageCondition",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.OverrideStageCondition",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: OverrideStageConditionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: OverrideStageConditionInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.ConcurrentPipelineExecutionsLimitExceededException,
    codePipelineErrors.ConditionNotOverridableException,
    codePipelineErrors.NotLatestPipelineExecutionException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.StageNotFoundException,
    codePipelineErrors.ValidationException,
    codePipelineErrors.ConflictException,
  ],
} as const;

const pollForJobsOperation = {
  name: "PollForJobs",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.PollForJobs",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PollForJobsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PollForJobsInput,
  output: PollForJobsOutput,
  errors: [
    codePipelineErrors.ActionTypeNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const pollForThirdPartyJobsOperation = {
  name: "PollForThirdPartyJobs",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.PollForThirdPartyJobs",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PollForThirdPartyJobsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PollForThirdPartyJobsInput,
  output: PollForThirdPartyJobsOutput,
  errors: [
    codePipelineErrors.ActionTypeNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const putActionRevisionOperation = {
  name: "PutActionRevision",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.PutActionRevision",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutActionRevisionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutActionRevisionInput,
  output: PutActionRevisionOutput,
  errors: [
    codePipelineErrors.ActionNotFoundException,
    codePipelineErrors.ConcurrentPipelineExecutionsLimitExceededException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.StageNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const putApprovalResultOperation = {
  name: "PutApprovalResult",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.PutApprovalResult",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutApprovalResultInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutApprovalResultInput,
  output: PutApprovalResultOutput,
  errors: [
    codePipelineErrors.ActionNotFoundException,
    codePipelineErrors.ApprovalAlreadyCompletedException,
    codePipelineErrors.InvalidApprovalTokenException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.StageNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const putJobFailureResultOperation = {
  name: "PutJobFailureResult",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.PutJobFailureResult",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutJobFailureResultInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutJobFailureResultInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.InvalidJobStateException,
    codePipelineErrors.JobNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const putJobSuccessResultOperation = {
  name: "PutJobSuccessResult",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.PutJobSuccessResult",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutJobSuccessResultInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutJobSuccessResultInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.InvalidJobStateException,
    codePipelineErrors.JobNotFoundException,
    codePipelineErrors.OutputVariablesSizeExceededException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const putThirdPartyJobFailureResultOperation = {
  name: "PutThirdPartyJobFailureResult",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.PutThirdPartyJobFailureResult",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutThirdPartyJobFailureResultInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutThirdPartyJobFailureResultInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.InvalidClientTokenException,
    codePipelineErrors.InvalidJobStateException,
    codePipelineErrors.JobNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const putThirdPartyJobSuccessResultOperation = {
  name: "PutThirdPartyJobSuccessResult",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.PutThirdPartyJobSuccessResult",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutThirdPartyJobSuccessResultInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutThirdPartyJobSuccessResultInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.InvalidClientTokenException,
    codePipelineErrors.InvalidJobStateException,
    codePipelineErrors.JobNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const putWebhookOperation = {
  name: "PutWebhook",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.PutWebhook",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutWebhookInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutWebhookInput,
  output: PutWebhookOutput,
  errors: [
    codePipelineErrors.ConcurrentModificationException,
    codePipelineErrors.InvalidTagsException,
    codePipelineErrors.InvalidWebhookAuthenticationParametersException,
    codePipelineErrors.InvalidWebhookFilterPatternException,
    codePipelineErrors.LimitExceededException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.TooManyTagsException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const registerWebhookWithThirdPartyOperation = {
  name: "RegisterWebhookWithThirdParty",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.RegisterWebhookWithThirdParty",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterWebhookWithThirdPartyInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterWebhookWithThirdPartyInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.ValidationException,
    codePipelineErrors.WebhookNotFoundException,
  ],
} as const;

const retryStageExecutionOperation = {
  name: "RetryStageExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.RetryStageExecution",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RetryStageExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RetryStageExecutionInput,
  output: RetryStageExecutionOutput,
  errors: [
    codePipelineErrors.ConcurrentPipelineExecutionsLimitExceededException,
    codePipelineErrors.NotLatestPipelineExecutionException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.StageNotFoundException,
    codePipelineErrors.StageNotRetryableException,
    codePipelineErrors.ValidationException,
    codePipelineErrors.ConflictException,
  ],
} as const;

const rollbackStageOperation = {
  name: "RollbackStage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.RollbackStage",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RollbackStageInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RollbackStageInput,
  output: RollbackStageOutput,
  errors: [
    codePipelineErrors.PipelineExecutionNotFoundException,
    codePipelineErrors.PipelineExecutionOutdatedException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.StageNotFoundException,
    codePipelineErrors.UnableToRollbackStageException,
    codePipelineErrors.ValidationException,
    codePipelineErrors.ConflictException,
  ],
} as const;

const startPipelineExecutionOperation = {
  name: "StartPipelineExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.StartPipelineExecution",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  requestFields: {
    payload: StartPipelineExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartPipelineExecutionInput,
  output: StartPipelineExecutionOutput,
  errors: [
    codePipelineErrors.ConcurrentPipelineExecutionsLimitExceededException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.ValidationException,
    codePipelineErrors.ConflictException,
  ],
} as const;

const stopPipelineExecutionOperation = {
  name: "StopPipelineExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.StopPipelineExecution",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopPipelineExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopPipelineExecutionInput,
  output: StopPipelineExecutionOutput,
  errors: [
    codePipelineErrors.DuplicatedStopRequestException,
    codePipelineErrors.PipelineExecutionNotStoppableException,
    codePipelineErrors.PipelineNotFoundException,
    codePipelineErrors.ValidationException,
    codePipelineErrors.ConflictException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.ConcurrentModificationException,
    codePipelineErrors.InvalidArnException,
    codePipelineErrors.InvalidTagsException,
    codePipelineErrors.ResourceNotFoundException,
    codePipelineErrors.TooManyTagsException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.ConcurrentModificationException,
    codePipelineErrors.InvalidArnException,
    codePipelineErrors.InvalidTagsException,
    codePipelineErrors.ResourceNotFoundException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const updateActionTypeOperation = {
  name: "UpdateActionType",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.UpdateActionType",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateActionTypeInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateActionTypeInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codePipelineErrors.ActionTypeNotFoundException,
    codePipelineErrors.RequestFailedException,
    codePipelineErrors.ValidationException,
  ],
} as const;

const updatePipelineOperation = {
  name: "UpdatePipeline",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodePipeline_20150709.UpdatePipeline",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdatePipelineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdatePipelineInput,
  output: UpdatePipelineOutput,
  errors: [
    codePipelineErrors.InvalidActionDeclarationException,
    codePipelineErrors.InvalidBlockerDeclarationException,
    codePipelineErrors.InvalidStageDeclarationException,
    codePipelineErrors.InvalidStructureException,
    codePipelineErrors.LimitExceededException,
    codePipelineErrors.ValidationException,
  ],
} as const;

/** The makeCodePipelineClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodePipelineClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(codePipelineService);
  const bindOperationPages = aws.bindOperationPages(codePipelineService);
  return {
    /** Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only. */
    acknowledgeJob: bindOperation(acknowledgeJobOperation),
    /** Confirms a job worker has received the specified job. Used for partner actions only. */
    acknowledgeThirdPartyJob: bindOperation(acknowledgeThirdPartyJobOperation),
    /** Creates a new custom action that can be used in all pipelines associated with the Amazon Web Services account. Only used for custom actions. */
    createCustomActionType: bindOperation(createCustomActionTypeOperation),
    /** Creates a pipeline. */
    createPipeline: bindOperation(createPipelineOperation),
    /** Marks a custom action as deleted. PollForJobs for the custom action fails after the action is marked for deletion. Used for custom actions only. Success means AWS accepted the request. */
    deleteCustomActionType: bindOperation(deleteCustomActionTypeOperation),
    /** Deletes the specified pipeline. Success means AWS accepted the request. */
    deletePipeline: bindOperation(deletePipelineOperation),
    /** Deletes a previously created webhook by name. Deleting the webhook stops CodePipeline from starting a pipeline every time an external event occurs. The API returns successfully when trying to delete a webhook that is already deleted. If a deleted webhook is re-created by calling PutWebhook with the same name, it will have a different URL. Success means AWS accepted the request. */
    deleteWebhook: bindOperation(deleteWebhookOperation),
    /** Removes the connection between the webhook that was created by CodePipeline and the external tool with events to be detected. Currently supported only for webhooks that target an action type of GitHub. Success means AWS accepted the request. */
    deregisterWebhookWithThirdParty: bindOperation(
      deregisterWebhookWithThirdPartyOperation,
    ),
    /** Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline. Success means AWS accepted the request. */
    disableStageTransition: bindOperation(disableStageTransitionOperation),
    /** Enables artifacts in a pipeline to transition to a stage in a pipeline. Success means AWS accepted the request. */
    enableStageTransition: bindOperation(enableStageTransitionOperation),
    /** Returns information about an action type created for an external provider, where the action is to be used by customers of the external provider. The action can be created with any supported integration model. */
    getActionType: bindOperation(getActionTypeOperation),
    /** Returns information about a job. Used for custom actions only. */
    getJobDetails: bindOperation(getJobDetailsOperation),
    /** Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the entire structure of a pipeline in JSON format, which can then be modified and used to update the pipeline structure with UpdatePipeline. */
    getPipeline: bindOperation(getPipelineOperation),
    /** Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline. */
    getPipelineExecution: bindOperation(getPipelineExecutionOperation),
    /** Returns information about the state of a pipeline, including the stages and actions. */
    getPipelineState: bindOperation(getPipelineStateOperation),
    /** Requests the details of a job for a third party action. Used for partner actions only. */
    getThirdPartyJobDetails: bindOperation(getThirdPartyJobDetailsOperation),
    /** Lists the action executions that have occurred in a pipeline. This call returns one page. Use listActionExecutionsPages to read subsequent pages. */
    listActionExecutions: bindOperation(listActionExecutionsOperation),
    /** Gets a summary of all CodePipeline action types associated with your account. This call returns one page. Use listActionTypesPages to read subsequent pages. */
    listActionTypes: bindOperation(listActionTypesOperation),
    /** Lists the targets for the deploy action. This call returns one page. Use listDeployActionExecutionTargetsPages to read subsequent pages. */
    listDeployActionExecutionTargets: bindOperation(
      listDeployActionExecutionTargetsOperation,
    ),
    /** Gets a summary of the most recent executions for a pipeline. This call returns one page. Use listPipelineExecutionsPages to read subsequent pages. */
    listPipelineExecutions: bindOperation(listPipelineExecutionsOperation),
    /** Gets a summary of all of the pipelines associated with your account. This call returns one page. Use listPipelinesPages to read subsequent pages. */
    listPipelines: bindOperation(listPipelinesOperation),
    /** Lists the rule executions that have occurred in a pipeline configured for conditions with rules. This call returns one page. Use listRuleExecutionsPages to read subsequent pages. */
    listRuleExecutions: bindOperation(listRuleExecutionsOperation),
    /** Lists the rules for the condition. For more information about conditions, see Stage conditions and How do stage conditions work?.For more information about rules, see the CodePipeline rule reference. */
    listRuleTypes: bindOperation(listRuleTypesOperation),
    /** Gets the set of key-value pairs (metadata) that are used to manage the resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Gets a listing of all the webhooks in this Amazon Web Services Region for this account. The output lists all webhooks and includes the webhook URL and ARN and the configuration for each webhook. This call returns one page. Use listWebhooksPages to read subsequent pages. */
    listWebhooks: bindOperation(listWebhooksOperation),
    /** Used to override a stage condition. For more information about conditions, see Stage conditions and How do stage conditions work?. Success means AWS accepted the request. */
    overrideStageCondition: bindOperation(overrideStageConditionOperation),
    /** Returns information about any jobs for CodePipeline to act on. PollForJobs is valid only for action types with "Custom" in the owner field. If the action type contains AWS or ThirdParty in the owner field, the PollForJobs action returns an error. */
    pollForJobs: bindOperation(pollForJobsOperation),
    /** Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only. */
    pollForThirdPartyJobs: bindOperation(pollForThirdPartyJobsOperation),
    /** Provides information to CodePipeline about new revisions to a source. */
    putActionRevision: bindOperation(putActionRevisionOperation),
    /** Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected. */
    putApprovalResult: bindOperation(putApprovalResultOperation),
    /** Represents the failure of a job as returned to the pipeline by a job worker. Used for custom actions only. Success means AWS accepted the request. */
    putJobFailureResult: bindOperation(putJobFailureResultOperation),
    /** Represents the success of a job as returned to the pipeline by a job worker. Used for custom actions only. Success means AWS accepted the request. */
    putJobSuccessResult: bindOperation(putJobSuccessResultOperation),
    /** Represents the failure of a third party job as returned to the pipeline by a job worker. Used for partner actions only. Success means AWS accepted the request. */
    putThirdPartyJobFailureResult: bindOperation(
      putThirdPartyJobFailureResultOperation,
    ),
    /** Represents the success of a third party job as returned to the pipeline by a job worker. Used for partner actions only. Success means AWS accepted the request. */
    putThirdPartyJobSuccessResult: bindOperation(
      putThirdPartyJobSuccessResultOperation,
    ),
    /** Defines a webhook and returns a unique webhook URL generated by CodePipeline. This URL can be supplied to third party source hosting providers to call every time there's a code change. When CodePipeline receives a POST request on this URL, the pipeline defined in the webhook is started as long as the POST request satisfied the authentication and filtering requirements supplied when defining the webhook. RegisterWebhookWithThirdParty and DeregisterWebhookWithThirdParty APIs can be used to automatically configure supported third parties to call the generated webhook URL. */
    putWebhook: bindOperation(putWebhookOperation),
    /** Configures a connection between the webhook that was created and the external tool with events to be detected. Success means AWS accepted the request. */
    registerWebhookWithThirdParty: bindOperation(
      registerWebhookWithThirdPartyOperation,
    ),
    /** You can retry a stage that has failed without having to run a pipeline again from the beginning. You do this by either retrying the failed actions in a stage or by retrying all actions in the stage starting from the first action in the stage. When you retry the failed actions in a stage, all actions that are still in progress continue working, and failed actions are triggered again. When you retry a failed stage from the first action in the stage, the stage cannot have any actions in progress. Before a stage can be retried, it must either have all actions failed or some actions failed and some succeeded. */
    retryStageExecution: bindOperation(retryStageExecutionOperation),
    /** Rolls back a stage execution. */
    rollbackStage: bindOperation(rollbackStageOperation),
    /** Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline. */
    startPipelineExecution: bindOperation(startPipelineExecutionOperation),
    /** Stops the specified pipeline execution. You choose to either stop the pipeline execution by completing in-progress actions without starting subsequent actions, or by abandoning in-progress actions. While completing or abandoning in-progress actions, the pipeline execution is in a Stopping state. After all in-progress actions are completed or abandoned, the pipeline execution is in a Stopped state. */
    stopPipelineExecution: bindOperation(stopPipelineExecutionOperation),
    /** Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Removes tags from an Amazon Web Services resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates an action type that was created with any supported integration model, where the action type is to be used by customers of the action type provider. Use a JSON file with the action definition and UpdateActionType to provide the full structure. Success means AWS accepted the request. */
    updateActionType: bindOperation(updateActionTypeOperation),
    /** Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the pipeline structure and UpdatePipeline to provide the full structure of the pipeline. Updating the pipeline increases the version number of the pipeline by 1. */
    updatePipeline: bindOperation(updatePipelineOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActionExecutionsPages: bindOperationPages(
      listActionExecutionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActionTypesPages: bindOperationPages(listActionTypesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeployActionExecutionTargetsPages: bindOperationPages(
      listDeployActionExecutionTargetsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelineExecutionsPages: bindOperationPages(
      listPipelineExecutionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelinesPages: bindOperationPages(listPipelinesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRuleExecutionsPages: bindOperationPages(listRuleExecutionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(listTagsForResourceOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWebhooksPages: bindOperationPages(listWebhooksOperation),
  };
});
