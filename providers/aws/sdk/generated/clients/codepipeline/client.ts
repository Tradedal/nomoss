import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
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

const codePipelineErrorInvalidNonceException = {
  name: "InvalidNonceException",
  retryable: null,
  schema: InvalidNonceException,
};

const codePipelineErrorJobNotFoundException = {
  name: "JobNotFoundException",
  retryable: null,
  schema: JobNotFoundException,
};

const codePipelineErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const codePipelineErrorInvalidClientTokenException = {
  name: "InvalidClientTokenException",
  retryable: null,
  schema: InvalidClientTokenException,
};

const codePipelineErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const codePipelineErrorInvalidTagsException = {
  name: "InvalidTagsException",
  retryable: null,
  schema: InvalidTagsException,
};

const codePipelineErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const codePipelineErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const codePipelineErrorInvalidActionDeclarationException = {
  name: "InvalidActionDeclarationException",
  retryable: null,
  schema: InvalidActionDeclarationException,
};

const codePipelineErrorInvalidBlockerDeclarationException = {
  name: "InvalidBlockerDeclarationException",
  retryable: null,
  schema: InvalidBlockerDeclarationException,
};

const codePipelineErrorInvalidStageDeclarationException = {
  name: "InvalidStageDeclarationException",
  retryable: null,
  schema: InvalidStageDeclarationException,
};

const codePipelineErrorInvalidStructureException = {
  name: "InvalidStructureException",
  retryable: null,
  schema: InvalidStructureException,
};

const codePipelineErrorPipelineNameInUseException = {
  name: "PipelineNameInUseException",
  retryable: null,
  schema: PipelineNameInUseException,
};

const codePipelineErrorWebhookNotFoundException = {
  name: "WebhookNotFoundException",
  retryable: null,
  schema: WebhookNotFoundException,
};

const codePipelineErrorPipelineNotFoundException = {
  name: "PipelineNotFoundException",
  retryable: null,
  schema: PipelineNotFoundException,
};

const codePipelineErrorStageNotFoundException = {
  name: "StageNotFoundException",
  retryable: null,
  schema: StageNotFoundException,
};

const codePipelineErrorActionTypeNotFoundException = {
  name: "ActionTypeNotFoundException",
  retryable: null,
  schema: ActionTypeNotFoundException,
};

const codePipelineErrorPipelineVersionNotFoundException = {
  name: "PipelineVersionNotFoundException",
  retryable: null,
  schema: PipelineVersionNotFoundException,
};

const codePipelineErrorPipelineExecutionNotFoundException = {
  name: "PipelineExecutionNotFoundException",
  retryable: null,
  schema: PipelineExecutionNotFoundException,
};

const codePipelineErrorInvalidJobException = {
  name: "InvalidJobException",
  retryable: null,
  schema: InvalidJobException,
};

const codePipelineErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const codePipelineErrorActionExecutionNotFoundException = {
  name: "ActionExecutionNotFoundException",
  retryable: null,
  schema: ActionExecutionNotFoundException,
};

const codePipelineErrorInvalidArnException = {
  name: "InvalidArnException",
  retryable: null,
  schema: InvalidArnException,
};

const codePipelineErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const codePipelineErrorConcurrentPipelineExecutionsLimitExceededException = {
  name: "ConcurrentPipelineExecutionsLimitExceededException",
  retryable: null,
  schema: ConcurrentPipelineExecutionsLimitExceededException,
};

const codePipelineErrorConditionNotOverridableException = {
  name: "ConditionNotOverridableException",
  retryable: null,
  schema: ConditionNotOverridableException,
};

const codePipelineErrorNotLatestPipelineExecutionException = {
  name: "NotLatestPipelineExecutionException",
  retryable: null,
  schema: NotLatestPipelineExecutionException,
};

const codePipelineErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const codePipelineErrorActionNotFoundException = {
  name: "ActionNotFoundException",
  retryable: null,
  schema: ActionNotFoundException,
};

const codePipelineErrorApprovalAlreadyCompletedException = {
  name: "ApprovalAlreadyCompletedException",
  retryable: null,
  schema: ApprovalAlreadyCompletedException,
};

const codePipelineErrorInvalidApprovalTokenException = {
  name: "InvalidApprovalTokenException",
  retryable: null,
  schema: InvalidApprovalTokenException,
};

const codePipelineErrorInvalidJobStateException = {
  name: "InvalidJobStateException",
  retryable: null,
  schema: InvalidJobStateException,
};

const codePipelineErrorOutputVariablesSizeExceededException = {
  name: "OutputVariablesSizeExceededException",
  retryable: null,
  schema: OutputVariablesSizeExceededException,
};

const codePipelineErrorInvalidWebhookAuthenticationParametersException = {
  name: "InvalidWebhookAuthenticationParametersException",
  retryable: null,
  schema: InvalidWebhookAuthenticationParametersException,
};

const codePipelineErrorInvalidWebhookFilterPatternException = {
  name: "InvalidWebhookFilterPatternException",
  retryable: null,
  schema: InvalidWebhookFilterPatternException,
};

const codePipelineErrorStageNotRetryableException = {
  name: "StageNotRetryableException",
  retryable: null,
  schema: StageNotRetryableException,
};

const codePipelineErrorPipelineExecutionOutdatedException = {
  name: "PipelineExecutionOutdatedException",
  retryable: null,
  schema: PipelineExecutionOutdatedException,
};

const codePipelineErrorUnableToRollbackStageException = {
  name: "UnableToRollbackStageException",
  retryable: null,
  schema: UnableToRollbackStageException,
};

const codePipelineErrorDuplicatedStopRequestException = {
  name: "DuplicatedStopRequestException",
  retryable: null,
  schema: DuplicatedStopRequestException,
};

const codePipelineErrorPipelineExecutionNotStoppableException = {
  name: "PipelineExecutionNotStoppableException",
  retryable: null,
  schema: PipelineExecutionNotStoppableException,
};

const codePipelineErrorRequestFailedException = {
  name: "RequestFailedException",
  retryable: null,
  schema: RequestFailedException,
};

const acknowledgeJobOperation = () =>
  ({
    name: "AcknowledgeJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.AcknowledgeJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AcknowledgeJobInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcknowledgeJobInput,
    output: AcknowledgeJobOutput,
    errors: [
      codePipelineErrorInvalidNonceException,
      codePipelineErrorJobNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const acknowledgeThirdPartyJobOperation = () =>
  ({
    name: "AcknowledgeThirdPartyJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.AcknowledgeThirdPartyJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AcknowledgeThirdPartyJobInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AcknowledgeThirdPartyJobInput,
    output: AcknowledgeThirdPartyJobOutput,
    errors: [
      codePipelineErrorInvalidClientTokenException,
      codePipelineErrorInvalidNonceException,
      codePipelineErrorJobNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const createCustomActionTypeOperation = () =>
  ({
    name: "CreateCustomActionType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.CreateCustomActionType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCustomActionTypeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCustomActionTypeInput,
    output: CreateCustomActionTypeOutput,
    errors: [
      codePipelineErrorConcurrentModificationException,
      codePipelineErrorInvalidTagsException,
      codePipelineErrorLimitExceededException,
      codePipelineErrorTooManyTagsException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const createPipelineOperation = () =>
  ({
    name: "CreatePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.CreatePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePipelineInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePipelineInput,
    output: CreatePipelineOutput,
    errors: [
      codePipelineErrorConcurrentModificationException,
      codePipelineErrorInvalidActionDeclarationException,
      codePipelineErrorInvalidBlockerDeclarationException,
      codePipelineErrorInvalidStageDeclarationException,
      codePipelineErrorInvalidStructureException,
      codePipelineErrorInvalidTagsException,
      codePipelineErrorLimitExceededException,
      codePipelineErrorPipelineNameInUseException,
      codePipelineErrorTooManyTagsException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const deleteCustomActionTypeOperation = () =>
  ({
    name: "DeleteCustomActionType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.DeleteCustomActionType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCustomActionTypeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCustomActionTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorConcurrentModificationException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const deletePipelineOperation = () =>
  ({
    name: "DeletePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.DeletePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeletePipelineInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePipelineInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorConcurrentModificationException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const deleteWebhookOperation = () =>
  ({
    name: "DeleteWebhook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.DeleteWebhook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteWebhookInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteWebhookInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorConcurrentModificationException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const deregisterWebhookWithThirdPartyOperation = () =>
  ({
    name: "DeregisterWebhookWithThirdParty",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.DeregisterWebhookWithThirdParty",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeregisterWebhookWithThirdPartyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterWebhookWithThirdPartyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorValidationException,
      codePipelineErrorWebhookNotFoundException,
    ],
  }) as const;

const disableStageTransitionOperation = () =>
  ({
    name: "DisableStageTransition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.DisableStageTransition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisableStageTransitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisableStageTransitionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorStageNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const enableStageTransitionOperation = () =>
  ({
    name: "EnableStageTransition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.EnableStageTransition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: EnableStageTransitionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: EnableStageTransitionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorStageNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const getActionTypeOperation = () =>
  ({
    name: "GetActionType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.GetActionType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetActionTypeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetActionTypeInput,
    output: GetActionTypeOutput,
    errors: [
      codePipelineErrorActionTypeNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const getJobDetailsOperation = () =>
  ({
    name: "GetJobDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.GetJobDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetJobDetailsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetJobDetailsInput,
    output: GetJobDetailsOutput,
    errors: [
      codePipelineErrorJobNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const getPipelineOperation = () =>
  ({
    name: "GetPipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.GetPipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPipelineInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPipelineInput,
    output: GetPipelineOutput,
    errors: [
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorPipelineVersionNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const getPipelineExecutionOperation = () =>
  ({
    name: "GetPipelineExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.GetPipelineExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPipelineExecutionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPipelineExecutionInput,
    output: GetPipelineExecutionOutput,
    errors: [
      codePipelineErrorPipelineExecutionNotFoundException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const getPipelineStateOperation = () =>
  ({
    name: "GetPipelineState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.GetPipelineState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPipelineStateInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPipelineStateInput,
    output: GetPipelineStateOutput,
    errors: [
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const getThirdPartyJobDetailsOperation = () =>
  ({
    name: "GetThirdPartyJobDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.GetThirdPartyJobDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetThirdPartyJobDetailsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetThirdPartyJobDetailsInput,
    output: GetThirdPartyJobDetailsOutput,
    errors: [
      codePipelineErrorInvalidClientTokenException,
      codePipelineErrorInvalidJobException,
      codePipelineErrorJobNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const listActionExecutionsOperation = () =>
  ({
    name: "ListActionExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.ListActionExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListActionExecutionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListActionExecutionsInput,
    output: ListActionExecutionsOutput,
    errors: [
      codePipelineErrorInvalidNextTokenException,
      codePipelineErrorPipelineExecutionNotFoundException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const listActionTypesOperation = () =>
  ({
    name: "ListActionTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.ListActionTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListActionTypesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListActionTypesInput,
    output: ListActionTypesOutput,
    errors: [
      codePipelineErrorInvalidNextTokenException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const listDeployActionExecutionTargetsOperation = () =>
  ({
    name: "ListDeployActionExecutionTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.ListDeployActionExecutionTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListDeployActionExecutionTargetsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDeployActionExecutionTargetsInput,
    output: ListDeployActionExecutionTargetsOutput,
    errors: [
      codePipelineErrorActionExecutionNotFoundException,
      codePipelineErrorInvalidNextTokenException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const listPipelineExecutionsOperation = () =>
  ({
    name: "ListPipelineExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.ListPipelineExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListPipelineExecutionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPipelineExecutionsInput,
    output: ListPipelineExecutionsOutput,
    errors: [
      codePipelineErrorInvalidNextTokenException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const listPipelinesOperation = () =>
  ({
    name: "ListPipelines",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.ListPipelines",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListPipelinesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPipelinesInput,
    output: ListPipelinesOutput,
    errors: [
      codePipelineErrorInvalidNextTokenException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const listRuleExecutionsOperation = () =>
  ({
    name: "ListRuleExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.ListRuleExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListRuleExecutionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRuleExecutionsInput,
    output: ListRuleExecutionsOutput,
    errors: [
      codePipelineErrorInvalidNextTokenException,
      codePipelineErrorPipelineExecutionNotFoundException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const listRuleTypesOperation = () =>
  ({
    name: "ListRuleTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.ListRuleTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListRuleTypesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListRuleTypesInput,
    output: ListRuleTypesOutput,
    errors: [
      codePipelineErrorInvalidNextTokenException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListTagsForResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceOutput,
    errors: [
      codePipelineErrorInvalidArnException,
      codePipelineErrorInvalidNextTokenException,
      codePipelineErrorResourceNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const listWebhooksOperation = () =>
  ({
    name: "ListWebhooks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.ListWebhooks",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListWebhooksInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListWebhooksInput,
    output: ListWebhooksOutput,
    errors: [
      codePipelineErrorInvalidNextTokenException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const overrideStageConditionOperation = () =>
  ({
    name: "OverrideStageCondition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.OverrideStageCondition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: OverrideStageConditionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: OverrideStageConditionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorConcurrentPipelineExecutionsLimitExceededException,
      codePipelineErrorConditionNotOverridableException,
      codePipelineErrorNotLatestPipelineExecutionException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorStageNotFoundException,
      codePipelineErrorValidationException,
      codePipelineErrorConflictException,
    ],
  }) as const;

const pollForJobsOperation = () =>
  ({
    name: "PollForJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.PollForJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PollForJobsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PollForJobsInput,
    output: PollForJobsOutput,
    errors: [
      codePipelineErrorActionTypeNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const pollForThirdPartyJobsOperation = () =>
  ({
    name: "PollForThirdPartyJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.PollForThirdPartyJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PollForThirdPartyJobsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PollForThirdPartyJobsInput,
    output: PollForThirdPartyJobsOutput,
    errors: [
      codePipelineErrorActionTypeNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const putActionRevisionOperation = () =>
  ({
    name: "PutActionRevision",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.PutActionRevision",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutActionRevisionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutActionRevisionInput,
    output: PutActionRevisionOutput,
    errors: [
      codePipelineErrorActionNotFoundException,
      codePipelineErrorConcurrentPipelineExecutionsLimitExceededException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorStageNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const putApprovalResultOperation = () =>
  ({
    name: "PutApprovalResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.PutApprovalResult",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutApprovalResultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutApprovalResultInput,
    output: PutApprovalResultOutput,
    errors: [
      codePipelineErrorActionNotFoundException,
      codePipelineErrorApprovalAlreadyCompletedException,
      codePipelineErrorInvalidApprovalTokenException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorStageNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const putJobFailureResultOperation = () =>
  ({
    name: "PutJobFailureResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.PutJobFailureResult",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutJobFailureResultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutJobFailureResultInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorInvalidJobStateException,
      codePipelineErrorJobNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const putJobSuccessResultOperation = () =>
  ({
    name: "PutJobSuccessResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.PutJobSuccessResult",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutJobSuccessResultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutJobSuccessResultInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorInvalidJobStateException,
      codePipelineErrorJobNotFoundException,
      codePipelineErrorOutputVariablesSizeExceededException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const putThirdPartyJobFailureResultOperation = () =>
  ({
    name: "PutThirdPartyJobFailureResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.PutThirdPartyJobFailureResult",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutThirdPartyJobFailureResultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutThirdPartyJobFailureResultInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorInvalidClientTokenException,
      codePipelineErrorInvalidJobStateException,
      codePipelineErrorJobNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const putThirdPartyJobSuccessResultOperation = () =>
  ({
    name: "PutThirdPartyJobSuccessResult",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.PutThirdPartyJobSuccessResult",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutThirdPartyJobSuccessResultInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutThirdPartyJobSuccessResultInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorInvalidClientTokenException,
      codePipelineErrorInvalidJobStateException,
      codePipelineErrorJobNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const putWebhookOperation = () =>
  ({
    name: "PutWebhook",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.PutWebhook",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutWebhookInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutWebhookInput,
    output: PutWebhookOutput,
    errors: [
      codePipelineErrorConcurrentModificationException,
      codePipelineErrorInvalidTagsException,
      codePipelineErrorInvalidWebhookAuthenticationParametersException,
      codePipelineErrorInvalidWebhookFilterPatternException,
      codePipelineErrorLimitExceededException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorTooManyTagsException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const registerWebhookWithThirdPartyOperation = () =>
  ({
    name: "RegisterWebhookWithThirdParty",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.RegisterWebhookWithThirdParty",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterWebhookWithThirdPartyInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterWebhookWithThirdPartyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorValidationException,
      codePipelineErrorWebhookNotFoundException,
    ],
  }) as const;

const retryStageExecutionOperation = () =>
  ({
    name: "RetryStageExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.RetryStageExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RetryStageExecutionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RetryStageExecutionInput,
    output: RetryStageExecutionOutput,
    errors: [
      codePipelineErrorConcurrentPipelineExecutionsLimitExceededException,
      codePipelineErrorNotLatestPipelineExecutionException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorStageNotFoundException,
      codePipelineErrorStageNotRetryableException,
      codePipelineErrorValidationException,
      codePipelineErrorConflictException,
    ],
  }) as const;

const rollbackStageOperation = () =>
  ({
    name: "RollbackStage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.RollbackStage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RollbackStageInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RollbackStageInput,
    output: RollbackStageOutput,
    errors: [
      codePipelineErrorPipelineExecutionNotFoundException,
      codePipelineErrorPipelineExecutionOutdatedException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorStageNotFoundException,
      codePipelineErrorUnableToRollbackStageException,
      codePipelineErrorValidationException,
      codePipelineErrorConflictException,
    ],
  }) as const;

const startPipelineExecutionOperation = () =>
  ({
    name: "StartPipelineExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.StartPipelineExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["clientRequestToken"],
    requestFields: {
      payload: StartPipelineExecutionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartPipelineExecutionInput,
    output: StartPipelineExecutionOutput,
    errors: [
      codePipelineErrorConcurrentPipelineExecutionsLimitExceededException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorValidationException,
      codePipelineErrorConflictException,
    ],
  }) as const;

const stopPipelineExecutionOperation = () =>
  ({
    name: "StopPipelineExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.StopPipelineExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopPipelineExecutionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopPipelineExecutionInput,
    output: StopPipelineExecutionOutput,
    errors: [
      codePipelineErrorDuplicatedStopRequestException,
      codePipelineErrorPipelineExecutionNotStoppableException,
      codePipelineErrorPipelineNotFoundException,
      codePipelineErrorValidationException,
      codePipelineErrorConflictException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorConcurrentModificationException,
      codePipelineErrorInvalidArnException,
      codePipelineErrorInvalidTagsException,
      codePipelineErrorResourceNotFoundException,
      codePipelineErrorTooManyTagsException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorConcurrentModificationException,
      codePipelineErrorInvalidArnException,
      codePipelineErrorInvalidTagsException,
      codePipelineErrorResourceNotFoundException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const updateActionTypeOperation = () =>
  ({
    name: "UpdateActionType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.UpdateActionType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateActionTypeInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateActionTypeInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codePipelineErrorActionTypeNotFoundException,
      codePipelineErrorRequestFailedException,
      codePipelineErrorValidationException,
    ],
  }) as const;

const updatePipelineOperation = () =>
  ({
    name: "UpdatePipeline",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodePipeline_20150709.UpdatePipeline",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdatePipelineInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdatePipelineInput,
    output: UpdatePipelineOutput,
    errors: [
      codePipelineErrorInvalidActionDeclarationException,
      codePipelineErrorInvalidBlockerDeclarationException,
      codePipelineErrorInvalidStageDeclarationException,
      codePipelineErrorInvalidStructureException,
      codePipelineErrorLimitExceededException,
      codePipelineErrorValidationException,
    ],
  }) as const;

/** Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only. */
export const makeAcknowledgeJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(acknowledgeJobOperation()),
  );

/** Confirms a job worker has received the specified job. Used for partner actions only. */
export const makeAcknowledgeThirdPartyJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(acknowledgeThirdPartyJobOperation()),
  );

/** Creates a new custom action that can be used in all pipelines associated with the Amazon Web Services account. Only used for custom actions. */
export const makeCreateCustomActionType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(createCustomActionTypeOperation()),
  );

/** Creates a pipeline. */
export const makeCreatePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(createPipelineOperation()),
  );

/** Marks a custom action as deleted. PollForJobs for the custom action fails after the action is marked for deletion. Used for custom actions only. Success means AWS accepted the request. */
export const makeDeleteCustomActionType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(deleteCustomActionTypeOperation()),
  );

/** Deletes the specified pipeline. Success means AWS accepted the request. */
export const makeDeletePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(deletePipelineOperation()),
  );

/** Deletes a previously created webhook by name. Deleting the webhook stops CodePipeline from starting a pipeline every time an external event occurs. The API returns successfully when trying to delete a webhook that is already deleted. If a deleted webhook is re-created by calling PutWebhook with the same name, it will have a different URL. Success means AWS accepted the request. */
export const makeDeleteWebhook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(deleteWebhookOperation()),
  );

/** Removes the connection between the webhook that was created by CodePipeline and the external tool with events to be detected. Currently supported only for webhooks that target an action type of GitHub. Success means AWS accepted the request. */
export const makeDeregisterWebhookWithThirdParty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      deregisterWebhookWithThirdPartyOperation(),
    ),
  );

/** Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline. Success means AWS accepted the request. */
export const makeDisableStageTransition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(disableStageTransitionOperation()),
  );

/** Enables artifacts in a pipeline to transition to a stage in a pipeline. Success means AWS accepted the request. */
export const makeEnableStageTransition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(enableStageTransitionOperation()),
  );

/** Returns information about an action type created for an external provider, where the action is to be used by customers of the external provider. The action can be created with any supported integration model. */
export const makeGetActionType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(getActionTypeOperation()),
  );

/** Returns information about a job. Used for custom actions only. */
export const makeGetJobDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(getJobDetailsOperation()),
  );

/** Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the entire structure of a pipeline in JSON format, which can then be modified and used to update the pipeline structure with UpdatePipeline. */
export const makeGetPipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(getPipelineOperation()),
  );

/** Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline. */
export const makeGetPipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(getPipelineExecutionOperation()),
  );

/** Returns information about the state of a pipeline, including the stages and actions. */
export const makeGetPipelineState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(getPipelineStateOperation()),
  );

/** Requests the details of a job for a third party action. Used for partner actions only. */
export const makeGetThirdPartyJobDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(getThirdPartyJobDetailsOperation()),
  );

/** Lists the action executions that have occurred in a pipeline. This call returns one page. Use listActionExecutionsPages to read subsequent pages. */
export const makeListActionExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(listActionExecutionsOperation()),
  );

/** Gets a summary of all CodePipeline action types associated with your account. This call returns one page. Use listActionTypesPages to read subsequent pages. */
export const makeListActionTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(listActionTypesOperation()),
  );

/** Lists the targets for the deploy action. This call returns one page. Use listDeployActionExecutionTargetsPages to read subsequent pages. */
export const makeListDeployActionExecutionTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      listDeployActionExecutionTargetsOperation(),
    ),
  );

/** Gets a summary of the most recent executions for a pipeline. This call returns one page. Use listPipelineExecutionsPages to read subsequent pages. */
export const makeListPipelineExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(listPipelineExecutionsOperation()),
  );

/** Gets a summary of all of the pipelines associated with your account. This call returns one page. Use listPipelinesPages to read subsequent pages. */
export const makeListPipelines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(listPipelinesOperation()),
  );

/** Lists the rule executions that have occurred in a pipeline configured for conditions with rules. This call returns one page. Use listRuleExecutionsPages to read subsequent pages. */
export const makeListRuleExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(listRuleExecutionsOperation()),
  );

/** Lists the rules for the condition. For more information about conditions, see Stage conditions and How do stage conditions work?.For more information about rules, see the CodePipeline rule reference. */
export const makeListRuleTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(listRuleTypesOperation()),
  );

/** Gets the set of key-value pairs (metadata) that are used to manage the resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(listTagsForResourceOperation()),
  );

/** Gets a listing of all the webhooks in this Amazon Web Services Region for this account. The output lists all webhooks and includes the webhook URL and ARN and the configuration for each webhook. This call returns one page. Use listWebhooksPages to read subsequent pages. */
export const makeListWebhooks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(listWebhooksOperation()),
  );

/** Used to override a stage condition. For more information about conditions, see Stage conditions and How do stage conditions work?. Success means AWS accepted the request. */
export const makeOverrideStageCondition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(overrideStageConditionOperation()),
  );

/** Returns information about any jobs for CodePipeline to act on. PollForJobs is valid only for action types with "Custom" in the owner field. If the action type contains AWS or ThirdParty in the owner field, the PollForJobs action returns an error. */
export const makePollForJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(pollForJobsOperation()),
  );

/** Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only. */
export const makePollForThirdPartyJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(pollForThirdPartyJobsOperation()),
  );

/** Provides information to CodePipeline about new revisions to a source. */
export const makePutActionRevision = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(putActionRevisionOperation()),
  );

/** Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected. */
export const makePutApprovalResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(putApprovalResultOperation()),
  );

/** Represents the failure of a job as returned to the pipeline by a job worker. Used for custom actions only. Success means AWS accepted the request. */
export const makePutJobFailureResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(putJobFailureResultOperation()),
  );

/** Represents the success of a job as returned to the pipeline by a job worker. Used for custom actions only. Success means AWS accepted the request. */
export const makePutJobSuccessResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(putJobSuccessResultOperation()),
  );

/** Represents the failure of a third party job as returned to the pipeline by a job worker. Used for partner actions only. Success means AWS accepted the request. */
export const makePutThirdPartyJobFailureResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      putThirdPartyJobFailureResultOperation(),
    ),
  );

/** Represents the success of a third party job as returned to the pipeline by a job worker. Used for partner actions only. Success means AWS accepted the request. */
export const makePutThirdPartyJobSuccessResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      putThirdPartyJobSuccessResultOperation(),
    ),
  );

/** Defines a webhook and returns a unique webhook URL generated by CodePipeline. This URL can be supplied to third party source hosting providers to call every time there's a code change. When CodePipeline receives a POST request on this URL, the pipeline defined in the webhook is started as long as the POST request satisfied the authentication and filtering requirements supplied when defining the webhook. RegisterWebhookWithThirdParty and DeregisterWebhookWithThirdParty APIs can be used to automatically configure supported third parties to call the generated webhook URL. */
export const makePutWebhook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(putWebhookOperation()),
  );

/** Configures a connection between the webhook that was created and the external tool with events to be detected. Success means AWS accepted the request. */
export const makeRegisterWebhookWithThirdParty = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      registerWebhookWithThirdPartyOperation(),
    ),
  );

/** You can retry a stage that has failed without having to run a pipeline again from the beginning. You do this by either retrying the failed actions in a stage or by retrying all actions in the stage starting from the first action in the stage. When you retry the failed actions in a stage, all actions that are still in progress continue working, and failed actions are triggered again. When you retry a failed stage from the first action in the stage, the stage cannot have any actions in progress. Before a stage can be retried, it must either have all actions failed or some actions failed and some succeeded. */
export const makeRetryStageExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(retryStageExecutionOperation()),
  );

/** Rolls back a stage execution. */
export const makeRollbackStage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(rollbackStageOperation()),
  );

/** Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline. */
export const makeStartPipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(startPipelineExecutionOperation()),
  );

/** Stops the specified pipeline execution. You choose to either stop the pipeline execution by completing in-progress actions without starting subsequent actions, or by abandoning in-progress actions. While completing or abandoning in-progress actions, the pipeline execution is in a Stopping state. After all in-progress actions are completed or abandoned, the pipeline execution is in a Stopped state. */
export const makeStopPipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(stopPipelineExecutionOperation()),
  );

/** Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(tagResourceOperation()),
  );

/** Removes tags from an Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(untagResourceOperation()),
  );

/** Updates an action type that was created with any supported integration model, where the action type is to be used by customers of the action type provider. Use a JSON file with the action definition and UpdateActionType to provide the full structure. Success means AWS accepted the request. */
export const makeUpdateActionType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(updateActionTypeOperation()),
  );

/** Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the pipeline structure and UpdatePipeline to provide the full structure of the pipeline. Updating the pipeline increases the version number of the pipeline by 1. */
export const makeUpdatePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codePipelineService)(updatePipelineOperation()),
  );

/** The makeCodePipelineClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodePipelineClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(codePipelineService);
  const bindOperationPages = aws.bindOperationPages(codePipelineService);
  const listActionExecutionsOperationDefinition =
    listActionExecutionsOperation();
  const listActionTypesOperationDefinition = listActionTypesOperation();
  const listDeployActionExecutionTargetsOperationDefinition =
    listDeployActionExecutionTargetsOperation();
  const listPipelineExecutionsOperationDefinition =
    listPipelineExecutionsOperation();
  const listPipelinesOperationDefinition = listPipelinesOperation();
  const listRuleExecutionsOperationDefinition = listRuleExecutionsOperation();
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
  const listWebhooksOperationDefinition = listWebhooksOperation();
  return {
    /** Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only. */
    acknowledgeJob: bindOperation(acknowledgeJobOperation()),
    /** Confirms a job worker has received the specified job. Used for partner actions only. */
    acknowledgeThirdPartyJob: bindOperation(
      acknowledgeThirdPartyJobOperation(),
    ),
    /** Creates a new custom action that can be used in all pipelines associated with the Amazon Web Services account. Only used for custom actions. */
    createCustomActionType: bindOperation(createCustomActionTypeOperation()),
    /** Creates a pipeline. */
    createPipeline: bindOperation(createPipelineOperation()),
    /** Marks a custom action as deleted. PollForJobs for the custom action fails after the action is marked for deletion. Used for custom actions only. Success means AWS accepted the request. */
    deleteCustomActionType: bindOperation(deleteCustomActionTypeOperation()),
    /** Deletes the specified pipeline. Success means AWS accepted the request. */
    deletePipeline: bindOperation(deletePipelineOperation()),
    /** Deletes a previously created webhook by name. Deleting the webhook stops CodePipeline from starting a pipeline every time an external event occurs. The API returns successfully when trying to delete a webhook that is already deleted. If a deleted webhook is re-created by calling PutWebhook with the same name, it will have a different URL. Success means AWS accepted the request. */
    deleteWebhook: bindOperation(deleteWebhookOperation()),
    /** Removes the connection between the webhook that was created by CodePipeline and the external tool with events to be detected. Currently supported only for webhooks that target an action type of GitHub. Success means AWS accepted the request. */
    deregisterWebhookWithThirdParty: bindOperation(
      deregisterWebhookWithThirdPartyOperation(),
    ),
    /** Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline. Success means AWS accepted the request. */
    disableStageTransition: bindOperation(disableStageTransitionOperation()),
    /** Enables artifacts in a pipeline to transition to a stage in a pipeline. Success means AWS accepted the request. */
    enableStageTransition: bindOperation(enableStageTransitionOperation()),
    /** Returns information about an action type created for an external provider, where the action is to be used by customers of the external provider. The action can be created with any supported integration model. */
    getActionType: bindOperation(getActionTypeOperation()),
    /** Returns information about a job. Used for custom actions only. */
    getJobDetails: bindOperation(getJobDetailsOperation()),
    /** Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the entire structure of a pipeline in JSON format, which can then be modified and used to update the pipeline structure with UpdatePipeline. */
    getPipeline: bindOperation(getPipelineOperation()),
    /** Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline. */
    getPipelineExecution: bindOperation(getPipelineExecutionOperation()),
    /** Returns information about the state of a pipeline, including the stages and actions. */
    getPipelineState: bindOperation(getPipelineStateOperation()),
    /** Requests the details of a job for a third party action. Used for partner actions only. */
    getThirdPartyJobDetails: bindOperation(getThirdPartyJobDetailsOperation()),
    /** Lists the action executions that have occurred in a pipeline. This call returns one page. Use listActionExecutionsPages to read subsequent pages. */
    listActionExecutions: bindOperation(
      listActionExecutionsOperationDefinition,
    ),
    /** Gets a summary of all CodePipeline action types associated with your account. This call returns one page. Use listActionTypesPages to read subsequent pages. */
    listActionTypes: bindOperation(listActionTypesOperationDefinition),
    /** Lists the targets for the deploy action. This call returns one page. Use listDeployActionExecutionTargetsPages to read subsequent pages. */
    listDeployActionExecutionTargets: bindOperation(
      listDeployActionExecutionTargetsOperationDefinition,
    ),
    /** Gets a summary of the most recent executions for a pipeline. This call returns one page. Use listPipelineExecutionsPages to read subsequent pages. */
    listPipelineExecutions: bindOperation(
      listPipelineExecutionsOperationDefinition,
    ),
    /** Gets a summary of all of the pipelines associated with your account. This call returns one page. Use listPipelinesPages to read subsequent pages. */
    listPipelines: bindOperation(listPipelinesOperationDefinition),
    /** Lists the rule executions that have occurred in a pipeline configured for conditions with rules. This call returns one page. Use listRuleExecutionsPages to read subsequent pages. */
    listRuleExecutions: bindOperation(listRuleExecutionsOperationDefinition),
    /** Lists the rules for the condition. For more information about conditions, see Stage conditions and How do stage conditions work?.For more information about rules, see the CodePipeline rule reference. */
    listRuleTypes: bindOperation(listRuleTypesOperation()),
    /** Gets the set of key-value pairs (metadata) that are used to manage the resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
    /** Gets a listing of all the webhooks in this Amazon Web Services Region for this account. The output lists all webhooks and includes the webhook URL and ARN and the configuration for each webhook. This call returns one page. Use listWebhooksPages to read subsequent pages. */
    listWebhooks: bindOperation(listWebhooksOperationDefinition),
    /** Used to override a stage condition. For more information about conditions, see Stage conditions and How do stage conditions work?. Success means AWS accepted the request. */
    overrideStageCondition: bindOperation(overrideStageConditionOperation()),
    /** Returns information about any jobs for CodePipeline to act on. PollForJobs is valid only for action types with "Custom" in the owner field. If the action type contains AWS or ThirdParty in the owner field, the PollForJobs action returns an error. */
    pollForJobs: bindOperation(pollForJobsOperation()),
    /** Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only. */
    pollForThirdPartyJobs: bindOperation(pollForThirdPartyJobsOperation()),
    /** Provides information to CodePipeline about new revisions to a source. */
    putActionRevision: bindOperation(putActionRevisionOperation()),
    /** Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected. */
    putApprovalResult: bindOperation(putApprovalResultOperation()),
    /** Represents the failure of a job as returned to the pipeline by a job worker. Used for custom actions only. Success means AWS accepted the request. */
    putJobFailureResult: bindOperation(putJobFailureResultOperation()),
    /** Represents the success of a job as returned to the pipeline by a job worker. Used for custom actions only. Success means AWS accepted the request. */
    putJobSuccessResult: bindOperation(putJobSuccessResultOperation()),
    /** Represents the failure of a third party job as returned to the pipeline by a job worker. Used for partner actions only. Success means AWS accepted the request. */
    putThirdPartyJobFailureResult: bindOperation(
      putThirdPartyJobFailureResultOperation(),
    ),
    /** Represents the success of a third party job as returned to the pipeline by a job worker. Used for partner actions only. Success means AWS accepted the request. */
    putThirdPartyJobSuccessResult: bindOperation(
      putThirdPartyJobSuccessResultOperation(),
    ),
    /** Defines a webhook and returns a unique webhook URL generated by CodePipeline. This URL can be supplied to third party source hosting providers to call every time there's a code change. When CodePipeline receives a POST request on this URL, the pipeline defined in the webhook is started as long as the POST request satisfied the authentication and filtering requirements supplied when defining the webhook. RegisterWebhookWithThirdParty and DeregisterWebhookWithThirdParty APIs can be used to automatically configure supported third parties to call the generated webhook URL. */
    putWebhook: bindOperation(putWebhookOperation()),
    /** Configures a connection between the webhook that was created and the external tool with events to be detected. Success means AWS accepted the request. */
    registerWebhookWithThirdParty: bindOperation(
      registerWebhookWithThirdPartyOperation(),
    ),
    /** You can retry a stage that has failed without having to run a pipeline again from the beginning. You do this by either retrying the failed actions in a stage or by retrying all actions in the stage starting from the first action in the stage. When you retry the failed actions in a stage, all actions that are still in progress continue working, and failed actions are triggered again. When you retry a failed stage from the first action in the stage, the stage cannot have any actions in progress. Before a stage can be retried, it must either have all actions failed or some actions failed and some succeeded. */
    retryStageExecution: bindOperation(retryStageExecutionOperation()),
    /** Rolls back a stage execution. */
    rollbackStage: bindOperation(rollbackStageOperation()),
    /** Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline. */
    startPipelineExecution: bindOperation(startPipelineExecutionOperation()),
    /** Stops the specified pipeline execution. You choose to either stop the pipeline execution by completing in-progress actions without starting subsequent actions, or by abandoning in-progress actions. While completing or abandoning in-progress actions, the pipeline execution is in a Stopping state. After all in-progress actions are completed or abandoned, the pipeline execution is in a Stopped state. */
    stopPipelineExecution: bindOperation(stopPipelineExecutionOperation()),
    /** Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from an Amazon Web Services resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an action type that was created with any supported integration model, where the action type is to be used by customers of the action type provider. Use a JSON file with the action definition and UpdateActionType to provide the full structure. Success means AWS accepted the request. */
    updateActionType: bindOperation(updateActionTypeOperation()),
    /** Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the pipeline structure and UpdatePipeline to provide the full structure of the pipeline. Updating the pipeline increases the version number of the pipeline by 1. */
    updatePipeline: bindOperation(updatePipelineOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActionExecutionsPages: bindOperationPages(
      listActionExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActionTypesPages: bindOperationPages(
      listActionTypesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeployActionExecutionTargetsPages: bindOperationPages(
      listDeployActionExecutionTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelineExecutionsPages: bindOperationPages(
      listPipelineExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPipelinesPages: bindOperationPages(listPipelinesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRuleExecutionsPages: bindOperationPages(
      listRuleExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(
      listTagsForResourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWebhooksPages: bindOperationPages(listWebhooksOperationDefinition),
  };
});
