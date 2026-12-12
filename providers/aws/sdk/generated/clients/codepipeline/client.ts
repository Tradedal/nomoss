import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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
  schema: Schemas.InvalidNonceException,
};

const codePipelineErrorJobNotFoundException = {
  name: "JobNotFoundException",
  retryable: null,
  schema: Schemas.JobNotFoundException,
};

const codePipelineErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const codePipelineErrorInvalidClientTokenException = {
  name: "InvalidClientTokenException",
  retryable: null,
  schema: Schemas.InvalidClientTokenException,
};

const codePipelineErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas.ConcurrentModificationException,
};

const codePipelineErrorInvalidTagsException = {
  name: "InvalidTagsException",
  retryable: null,
  schema: Schemas.InvalidTagsException,
};

const codePipelineErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const codePipelineErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas.TooManyTagsException,
};

const codePipelineErrorInvalidActionDeclarationException = {
  name: "InvalidActionDeclarationException",
  retryable: null,
  schema: Schemas.InvalidActionDeclarationException,
};

const codePipelineErrorInvalidBlockerDeclarationException = {
  name: "InvalidBlockerDeclarationException",
  retryable: null,
  schema: Schemas.InvalidBlockerDeclarationException,
};

const codePipelineErrorInvalidStageDeclarationException = {
  name: "InvalidStageDeclarationException",
  retryable: null,
  schema: Schemas.InvalidStageDeclarationException,
};

const codePipelineErrorInvalidStructureException = {
  name: "InvalidStructureException",
  retryable: null,
  schema: Schemas.InvalidStructureException,
};

const codePipelineErrorPipelineNameInUseException = {
  name: "PipelineNameInUseException",
  retryable: null,
  schema: Schemas.PipelineNameInUseException,
};

const codePipelineErrorWebhookNotFoundException = {
  name: "WebhookNotFoundException",
  retryable: null,
  schema: Schemas.WebhookNotFoundException,
};

const codePipelineErrorPipelineNotFoundException = {
  name: "PipelineNotFoundException",
  retryable: null,
  schema: Schemas.PipelineNotFoundException,
};

const codePipelineErrorStageNotFoundException = {
  name: "StageNotFoundException",
  retryable: null,
  schema: Schemas.StageNotFoundException,
};

const codePipelineErrorActionTypeNotFoundException = {
  name: "ActionTypeNotFoundException",
  retryable: null,
  schema: Schemas.ActionTypeNotFoundException,
};

const codePipelineErrorPipelineVersionNotFoundException = {
  name: "PipelineVersionNotFoundException",
  retryable: null,
  schema: Schemas.PipelineVersionNotFoundException,
};

const codePipelineErrorPipelineExecutionNotFoundException = {
  name: "PipelineExecutionNotFoundException",
  retryable: null,
  schema: Schemas.PipelineExecutionNotFoundException,
};

const codePipelineErrorInvalidJobException = {
  name: "InvalidJobException",
  retryable: null,
  schema: Schemas.InvalidJobException,
};

const codePipelineErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas.InvalidNextTokenException,
};

const codePipelineErrorActionExecutionNotFoundException = {
  name: "ActionExecutionNotFoundException",
  retryable: null,
  schema: Schemas.ActionExecutionNotFoundException,
};

const codePipelineErrorInvalidArnException = {
  name: "InvalidArnException",
  retryable: null,
  schema: Schemas.InvalidArnException,
};

const codePipelineErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const codePipelineErrorConcurrentPipelineExecutionsLimitExceededException = {
  name: "ConcurrentPipelineExecutionsLimitExceededException",
  retryable: null,
  schema: Schemas.ConcurrentPipelineExecutionsLimitExceededException,
};

const codePipelineErrorConditionNotOverridableException = {
  name: "ConditionNotOverridableException",
  retryable: null,
  schema: Schemas.ConditionNotOverridableException,
};

const codePipelineErrorNotLatestPipelineExecutionException = {
  name: "NotLatestPipelineExecutionException",
  retryable: null,
  schema: Schemas.NotLatestPipelineExecutionException,
};

const codePipelineErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const codePipelineErrorActionNotFoundException = {
  name: "ActionNotFoundException",
  retryable: null,
  schema: Schemas.ActionNotFoundException,
};

const codePipelineErrorApprovalAlreadyCompletedException = {
  name: "ApprovalAlreadyCompletedException",
  retryable: null,
  schema: Schemas.ApprovalAlreadyCompletedException,
};

const codePipelineErrorInvalidApprovalTokenException = {
  name: "InvalidApprovalTokenException",
  retryable: null,
  schema: Schemas.InvalidApprovalTokenException,
};

const codePipelineErrorInvalidJobStateException = {
  name: "InvalidJobStateException",
  retryable: null,
  schema: Schemas.InvalidJobStateException,
};

const codePipelineErrorOutputVariablesSizeExceededException = {
  name: "OutputVariablesSizeExceededException",
  retryable: null,
  schema: Schemas.OutputVariablesSizeExceededException,
};

const codePipelineErrorInvalidWebhookAuthenticationParametersException = {
  name: "InvalidWebhookAuthenticationParametersException",
  retryable: null,
  schema: Schemas.InvalidWebhookAuthenticationParametersException,
};

const codePipelineErrorInvalidWebhookFilterPatternException = {
  name: "InvalidWebhookFilterPatternException",
  retryable: null,
  schema: Schemas.InvalidWebhookFilterPatternException,
};

const codePipelineErrorStageNotRetryableException = {
  name: "StageNotRetryableException",
  retryable: null,
  schema: Schemas.StageNotRetryableException,
};

const codePipelineErrorPipelineExecutionOutdatedException = {
  name: "PipelineExecutionOutdatedException",
  retryable: null,
  schema: Schemas.PipelineExecutionOutdatedException,
};

const codePipelineErrorUnableToRollbackStageException = {
  name: "UnableToRollbackStageException",
  retryable: null,
  schema: Schemas.UnableToRollbackStageException,
};

const codePipelineErrorDuplicatedStopRequestException = {
  name: "DuplicatedStopRequestException",
  retryable: null,
  schema: Schemas.DuplicatedStopRequestException,
};

const codePipelineErrorPipelineExecutionNotStoppableException = {
  name: "PipelineExecutionNotStoppableException",
  retryable: null,
  schema: Schemas.PipelineExecutionNotStoppableException,
};

const codePipelineErrorRequestFailedException = {
  name: "RequestFailedException",
  retryable: null,
  schema: Schemas.RequestFailedException,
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
      payload: Schemas.AcknowledgeJobInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AcknowledgeJobInput,
    output: Schemas.AcknowledgeJobOutput,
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
      payload: Schemas.AcknowledgeThirdPartyJobInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AcknowledgeThirdPartyJobInput,
    output: Schemas.AcknowledgeThirdPartyJobOutput,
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
      payload: Schemas.CreateCustomActionTypeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateCustomActionTypeInput,
    output: Schemas.CreateCustomActionTypeOutput,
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
      payload: Schemas.CreatePipelineInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreatePipelineInput,
    output: Schemas.CreatePipelineOutput,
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
      payload: Schemas.DeleteCustomActionTypeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteCustomActionTypeInput,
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
      payload: Schemas.DeletePipelineInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeletePipelineInput,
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
      payload: Schemas.DeleteWebhookInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteWebhookInput,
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
      payload: Schemas.DeregisterWebhookWithThirdPartyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterWebhookWithThirdPartyInput,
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
      payload: Schemas.DisableStageTransitionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DisableStageTransitionInput,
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
      payload: Schemas.EnableStageTransitionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.EnableStageTransitionInput,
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
      payload: Schemas.GetActionTypeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetActionTypeInput,
    output: Schemas.GetActionTypeOutput,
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
      payload: Schemas.GetJobDetailsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetJobDetailsInput,
    output: Schemas.GetJobDetailsOutput,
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
      payload: Schemas.GetPipelineInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetPipelineInput,
    output: Schemas.GetPipelineOutput,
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
      payload: Schemas.GetPipelineExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetPipelineExecutionInput,
    output: Schemas.GetPipelineExecutionOutput,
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
      payload: Schemas.GetPipelineStateInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetPipelineStateInput,
    output: Schemas.GetPipelineStateOutput,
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
      payload: Schemas.GetThirdPartyJobDetailsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetThirdPartyJobDetailsInput,
    output: Schemas.GetThirdPartyJobDetailsOutput,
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
      payload: Schemas.ListActionExecutionsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListActionExecutionsInput,
    output: Schemas.ListActionExecutionsOutput,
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
      payload: Schemas.ListActionTypesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListActionTypesInput,
    output: Schemas.ListActionTypesOutput,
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
      payload: Schemas.ListDeployActionExecutionTargetsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDeployActionExecutionTargetsInput,
    output: Schemas.ListDeployActionExecutionTargetsOutput,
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
      payload: Schemas.ListPipelineExecutionsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListPipelineExecutionsInput,
    output: Schemas.ListPipelineExecutionsOutput,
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
      payload: Schemas.ListPipelinesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListPipelinesInput,
    output: Schemas.ListPipelinesOutput,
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
      payload: Schemas.ListRuleExecutionsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListRuleExecutionsInput,
    output: Schemas.ListRuleExecutionsOutput,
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
      payload: Schemas.ListRuleTypesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListRuleTypesInput,
    output: Schemas.ListRuleTypesOutput,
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
      payload: Schemas.ListTagsForResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceInput,
    output: Schemas.ListTagsForResourceOutput,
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
      payload: Schemas.ListWebhooksInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListWebhooksInput,
    output: Schemas.ListWebhooksOutput,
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
      payload: Schemas.OverrideStageConditionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.OverrideStageConditionInput,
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
      payload: Schemas.PollForJobsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PollForJobsInput,
    output: Schemas.PollForJobsOutput,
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
      payload: Schemas.PollForThirdPartyJobsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PollForThirdPartyJobsInput,
    output: Schemas.PollForThirdPartyJobsOutput,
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
      payload: Schemas.PutActionRevisionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutActionRevisionInput,
    output: Schemas.PutActionRevisionOutput,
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
      payload: Schemas.PutApprovalResultInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutApprovalResultInput,
    output: Schemas.PutApprovalResultOutput,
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
      payload: Schemas.PutJobFailureResultInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutJobFailureResultInput,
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
      payload: Schemas.PutJobSuccessResultInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutJobSuccessResultInput,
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
      payload: Schemas.PutThirdPartyJobFailureResultInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutThirdPartyJobFailureResultInput,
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
      payload: Schemas.PutThirdPartyJobSuccessResultInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutThirdPartyJobSuccessResultInput,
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
      payload: Schemas.PutWebhookInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutWebhookInput,
    output: Schemas.PutWebhookOutput,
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
      payload: Schemas.RegisterWebhookWithThirdPartyInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterWebhookWithThirdPartyInput,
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
      payload: Schemas.RetryStageExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RetryStageExecutionInput,
    output: Schemas.RetryStageExecutionOutput,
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
      payload: Schemas.RollbackStageInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RollbackStageInput,
    output: Schemas.RollbackStageOutput,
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
      payload: Schemas.StartPipelineExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StartPipelineExecutionInput,
    output: Schemas.StartPipelineExecutionOutput,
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
      payload: Schemas.StopPipelineExecutionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopPipelineExecutionInput,
    output: Schemas.StopPipelineExecutionOutput,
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
      payload: Schemas.TagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceInput,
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
      payload: Schemas.UntagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceInput,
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
      payload: Schemas.UpdateActionTypeInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateActionTypeInput,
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
      payload: Schemas.UpdatePipelineInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdatePipelineInput,
    output: Schemas.UpdatePipelineOutput,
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
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(acknowledgeJobOperation()),
  );

/** Confirms a job worker has received the specified job. Used for partner actions only. */
export const makeAcknowledgeThirdPartyJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(acknowledgeThirdPartyJobOperation()),
  );

/** Creates a new custom action that can be used in all pipelines associated with the Amazon Web Services account. Only used for custom actions. */
export const makeCreateCustomActionType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(createCustomActionTypeOperation()),
  );

/** Creates a pipeline. */
export const makeCreatePipeline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(createPipelineOperation()),
  );

/** Marks a custom action as deleted. PollForJobs for the custom action fails after the action is marked for deletion. Used for custom actions only. Success means AWS accepted the request. */
export const makeDeleteCustomActionType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(deleteCustomActionTypeOperation()),
  );

/** Deletes the specified pipeline. Success means AWS accepted the request. */
export const makeDeletePipeline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(deletePipelineOperation()),
  );

/** Deletes a previously created webhook by name. Deleting the webhook stops CodePipeline from starting a pipeline every time an external event occurs. The API returns successfully when trying to delete a webhook that is already deleted. If a deleted webhook is re-created by calling PutWebhook with the same name, it will have a different URL. Success means AWS accepted the request. */
export const makeDeleteWebhook = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(deleteWebhookOperation()),
  );

/** Removes the connection between the webhook that was created by CodePipeline and the external tool with events to be detected. Currently supported only for webhooks that target an action type of GitHub. Success means AWS accepted the request. */
export const makeDeregisterWebhookWithThirdParty = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      deregisterWebhookWithThirdPartyOperation(),
    ),
  );

/** Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline. Success means AWS accepted the request. */
export const makeDisableStageTransition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(disableStageTransitionOperation()),
  );

/** Enables artifacts in a pipeline to transition to a stage in a pipeline. Success means AWS accepted the request. */
export const makeEnableStageTransition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(enableStageTransitionOperation()),
  );

/** Returns information about an action type created for an external provider, where the action is to be used by customers of the external provider. The action can be created with any supported integration model. */
export const makeGetActionType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(getActionTypeOperation()),
  );

/** Returns information about a job. Used for custom actions only. */
export const makeGetJobDetails = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(getJobDetailsOperation()),
  );

/** Returns the metadata, structure, stages, and actions of a pipeline. Can be used to return the entire structure of a pipeline in JSON format, which can then be modified and used to update the pipeline structure with UpdatePipeline. */
export const makeGetPipeline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(getPipelineOperation()),
  );

/** Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline. */
export const makeGetPipelineExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(getPipelineExecutionOperation()),
  );

/** Returns information about the state of a pipeline, including the stages and actions. */
export const makeGetPipelineState = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(getPipelineStateOperation()),
  );

/** Requests the details of a job for a third party action. Used for partner actions only. */
export const makeGetThirdPartyJobDetails = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(getThirdPartyJobDetailsOperation()),
  );

/** Lists the action executions that have occurred in a pipeline. This call returns one page. Use listActionExecutionsPages to read subsequent pages. */
export const makeListActionExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(listActionExecutionsOperation()),
  );

/** Gets a summary of all CodePipeline action types associated with your account. This call returns one page. Use listActionTypesPages to read subsequent pages. */
export const makeListActionTypes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(listActionTypesOperation()),
  );

/** Lists the targets for the deploy action. This call returns one page. Use listDeployActionExecutionTargetsPages to read subsequent pages. */
export const makeListDeployActionExecutionTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      listDeployActionExecutionTargetsOperation(),
    ),
  );

/** Gets a summary of the most recent executions for a pipeline. This call returns one page. Use listPipelineExecutionsPages to read subsequent pages. */
export const makeListPipelineExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(listPipelineExecutionsOperation()),
  );

/** Gets a summary of all of the pipelines associated with your account. This call returns one page. Use listPipelinesPages to read subsequent pages. */
export const makeListPipelines = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(listPipelinesOperation()),
  );

/** Lists the rule executions that have occurred in a pipeline configured for conditions with rules. This call returns one page. Use listRuleExecutionsPages to read subsequent pages. */
export const makeListRuleExecutions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(listRuleExecutionsOperation()),
  );

/** Lists the rules for the condition. For more information about conditions, see Stage conditions and How do stage conditions work?.For more information about rules, see the CodePipeline rule reference. */
export const makeListRuleTypes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(listRuleTypesOperation()),
  );

/** Gets the set of key-value pairs (metadata) that are used to manage the resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(listTagsForResourceOperation()),
  );

/** Gets a listing of all the webhooks in this Amazon Web Services Region for this account. The output lists all webhooks and includes the webhook URL and ARN and the configuration for each webhook. This call returns one page. Use listWebhooksPages to read subsequent pages. */
export const makeListWebhooks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(listWebhooksOperation()),
  );

/** Used to override a stage condition. For more information about conditions, see Stage conditions and How do stage conditions work?. Success means AWS accepted the request. */
export const makeOverrideStageCondition = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(overrideStageConditionOperation()),
  );

/** Returns information about any jobs for CodePipeline to act on. PollForJobs is valid only for action types with "Custom" in the owner field. If the action type contains AWS or ThirdParty in the owner field, the PollForJobs action returns an error. */
export const makePollForJobs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(pollForJobsOperation()),
  );

/** Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only. */
export const makePollForThirdPartyJobs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(pollForThirdPartyJobsOperation()),
  );

/** Provides information to CodePipeline about new revisions to a source. */
export const makePutActionRevision = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(putActionRevisionOperation()),
  );

/** Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected. */
export const makePutApprovalResult = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(putApprovalResultOperation()),
  );

/** Represents the failure of a job as returned to the pipeline by a job worker. Used for custom actions only. Success means AWS accepted the request. */
export const makePutJobFailureResult = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(putJobFailureResultOperation()),
  );

/** Represents the success of a job as returned to the pipeline by a job worker. Used for custom actions only. Success means AWS accepted the request. */
export const makePutJobSuccessResult = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(putJobSuccessResultOperation()),
  );

/** Represents the failure of a third party job as returned to the pipeline by a job worker. Used for partner actions only. Success means AWS accepted the request. */
export const makePutThirdPartyJobFailureResult = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      putThirdPartyJobFailureResultOperation(),
    ),
  );

/** Represents the success of a third party job as returned to the pipeline by a job worker. Used for partner actions only. Success means AWS accepted the request. */
export const makePutThirdPartyJobSuccessResult = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      putThirdPartyJobSuccessResultOperation(),
    ),
  );

/** Defines a webhook and returns a unique webhook URL generated by CodePipeline. This URL can be supplied to third party source hosting providers to call every time there's a code change. When CodePipeline receives a POST request on this URL, the pipeline defined in the webhook is started as long as the POST request satisfied the authentication and filtering requirements supplied when defining the webhook. RegisterWebhookWithThirdParty and DeregisterWebhookWithThirdParty APIs can be used to automatically configure supported third parties to call the generated webhook URL. */
export const makePutWebhook = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(putWebhookOperation()),
  );

/** Configures a connection between the webhook that was created and the external tool with events to be detected. Success means AWS accepted the request. */
export const makeRegisterWebhookWithThirdParty = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(
      registerWebhookWithThirdPartyOperation(),
    ),
  );

/** You can retry a stage that has failed without having to run a pipeline again from the beginning. You do this by either retrying the failed actions in a stage or by retrying all actions in the stage starting from the first action in the stage. When you retry the failed actions in a stage, all actions that are still in progress continue working, and failed actions are triggered again. When you retry a failed stage from the first action in the stage, the stage cannot have any actions in progress. Before a stage can be retried, it must either have all actions failed or some actions failed and some succeeded. */
export const makeRetryStageExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(retryStageExecutionOperation()),
  );

/** Rolls back a stage execution. */
export const makeRollbackStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(rollbackStageOperation()),
  );

/** Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline. */
export const makeStartPipelineExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(startPipelineExecutionOperation()),
  );

/** Stops the specified pipeline execution. You choose to either stop the pipeline execution by completing in-progress actions without starting subsequent actions, or by abandoning in-progress actions. While completing or abandoning in-progress actions, the pipeline execution is in a Stopping state. After all in-progress actions are completed or abandoned, the pipeline execution is in a Stopped state. */
export const makeStopPipelineExecution = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(stopPipelineExecutionOperation()),
  );

/** Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(tagResourceOperation()),
  );

/** Removes tags from an Amazon Web Services resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(untagResourceOperation()),
  );

/** Updates an action type that was created with any supported integration model, where the action type is to be used by customers of the action type provider. Use a JSON file with the action definition and UpdateActionType to provide the full structure. Success means AWS accepted the request. */
export const makeUpdateActionType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(updateActionTypeOperation()),
  );

/** Updates a specified pipeline with edits or changes to its structure. Use a JSON file with the pipeline structure and UpdatePipeline to provide the full structure of the pipeline. Updating the pipeline increases the version number of the pipeline by 1. */
export const makeUpdatePipeline = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codePipelineService)(updatePipelineOperation()),
  );

/** The makeCodePipelineClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodePipelineClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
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
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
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
      getThirdPartyJobDetails: bindOperation(
        getThirdPartyJobDetailsOperation(),
      ),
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
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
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
  },
);
