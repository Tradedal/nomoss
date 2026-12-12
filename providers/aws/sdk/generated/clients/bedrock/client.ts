import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonPayloadText } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  asText as HttpApiSchema_asText,
  Empty as HttpApiSchema_Empty,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  encodeTo as FxSchema_encodeTo,
} from "effect/Schema";
import {
  forbidden as FxSchemaGetter_forbidden,
  transform as FxSchemaGetter_transform,
} from "effect/SchemaGetter";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AutomatedReasoningPolicyDefinition1 as Schemas_AutomatedReasoningPolicyDefinition1,
  BatchDeleteAdvancedPromptOptimizationJobRequest as Schemas_BatchDeleteAdvancedPromptOptimizationJobRequest,
  BatchDeleteAdvancedPromptOptimizationJobResponseContent as Schemas_BatchDeleteAdvancedPromptOptimizationJobResponseContent,
  BatchDeleteEvaluationJobRequest as Schemas_BatchDeleteEvaluationJobRequest,
  BatchDeleteEvaluationJobResponseContent as Schemas_BatchDeleteEvaluationJobResponseContent,
  CancelAutomatedReasoningPolicyBuildWorkflowRequest as Schemas_CancelAutomatedReasoningPolicyBuildWorkflowRequest,
  ConflictException as Schemas_ConflictException,
  CreateAdvancedPromptOptimizationJobRequest as Schemas_CreateAdvancedPromptOptimizationJobRequest,
  CreateAdvancedPromptOptimizationJobResponseContent as Schemas_CreateAdvancedPromptOptimizationJobResponseContent,
  CreateAutomatedReasoningPolicyRequest as Schemas_CreateAutomatedReasoningPolicyRequest,
  CreateAutomatedReasoningPolicyResponseContent as Schemas_CreateAutomatedReasoningPolicyResponseContent,
  CreateAutomatedReasoningPolicyTestCaseRequest as Schemas_CreateAutomatedReasoningPolicyTestCaseRequest,
  CreateAutomatedReasoningPolicyTestCaseResponseContent as Schemas_CreateAutomatedReasoningPolicyTestCaseResponseContent,
  CreateAutomatedReasoningPolicyVersionRequest as Schemas_CreateAutomatedReasoningPolicyVersionRequest,
  CreateAutomatedReasoningPolicyVersionResponseContent as Schemas_CreateAutomatedReasoningPolicyVersionResponseContent,
  CreateCustomModelDeploymentRequest as Schemas_CreateCustomModelDeploymentRequest,
  CreateCustomModelDeploymentResponseContent as Schemas_CreateCustomModelDeploymentResponseContent,
  CreateCustomModelRequest as Schemas_CreateCustomModelRequest,
  CreateCustomModelResponseContent as Schemas_CreateCustomModelResponseContent,
  CreateEvaluationJobRequest as Schemas_CreateEvaluationJobRequest,
  CreateEvaluationJobResponseContent as Schemas_CreateEvaluationJobResponseContent,
  CreateFoundationModelAgreementRequest as Schemas_CreateFoundationModelAgreementRequest,
  CreateFoundationModelAgreementResponseContent as Schemas_CreateFoundationModelAgreementResponseContent,
  CreateGuardrailRequest as Schemas_CreateGuardrailRequest,
  CreateGuardrailResponseContent as Schemas_CreateGuardrailResponseContent,
  CreateGuardrailVersionRequest as Schemas_CreateGuardrailVersionRequest,
  CreateGuardrailVersionResponseContent as Schemas_CreateGuardrailVersionResponseContent,
  CreateInferenceProfileRequest as Schemas_CreateInferenceProfileRequest,
  CreateInferenceProfileResponseContent as Schemas_CreateInferenceProfileResponseContent,
  CreateMarketplaceModelEndpointRequest as Schemas_CreateMarketplaceModelEndpointRequest,
  CreateMarketplaceModelEndpointResponseContent as Schemas_CreateMarketplaceModelEndpointResponseContent,
  CreateModelCopyJobRequest as Schemas_CreateModelCopyJobRequest,
  CreateModelCopyJobResponseContent as Schemas_CreateModelCopyJobResponseContent,
  CreateModelCustomizationJobRequest as Schemas_CreateModelCustomizationJobRequest,
  CreateModelCustomizationJobResponseContent as Schemas_CreateModelCustomizationJobResponseContent,
  CreateModelImportJobRequest as Schemas_CreateModelImportJobRequest,
  CreateModelImportJobResponseContent as Schemas_CreateModelImportJobResponseContent,
  CreateModelInvocationJobRequest as Schemas_CreateModelInvocationJobRequest,
  CreateModelInvocationJobResponseContent as Schemas_CreateModelInvocationJobResponseContent,
  CreatePromptRouterRequest as Schemas_CreatePromptRouterRequest,
  CreatePromptRouterResponseContent as Schemas_CreatePromptRouterResponseContent,
  CreateProvisionedModelThroughputRequest as Schemas_CreateProvisionedModelThroughputRequest,
  CreateProvisionedModelThroughputResponseContent as Schemas_CreateProvisionedModelThroughputResponseContent,
  DeleteAutomatedReasoningPolicyBuildWorkflowRequest as Schemas_DeleteAutomatedReasoningPolicyBuildWorkflowRequest,
  DeleteAutomatedReasoningPolicyRequest as Schemas_DeleteAutomatedReasoningPolicyRequest,
  DeleteAutomatedReasoningPolicyTestCaseRequest as Schemas_DeleteAutomatedReasoningPolicyTestCaseRequest,
  DeleteCustomModelDeploymentRequest as Schemas_DeleteCustomModelDeploymentRequest,
  DeleteCustomModelRequest as Schemas_DeleteCustomModelRequest,
  DeleteEnforcedGuardrailConfigurationRequest as Schemas_DeleteEnforcedGuardrailConfigurationRequest,
  DeleteFoundationModelAgreementRequest as Schemas_DeleteFoundationModelAgreementRequest,
  DeleteGuardrailRequest as Schemas_DeleteGuardrailRequest,
  DeleteImportedModelRequest as Schemas_DeleteImportedModelRequest,
  DeleteInferenceProfileRequest as Schemas_DeleteInferenceProfileRequest,
  DeleteMarketplaceModelEndpointRequest as Schemas_DeleteMarketplaceModelEndpointRequest,
  DeleteModelInvocationLoggingConfigurationRequest as Schemas_DeleteModelInvocationLoggingConfigurationRequest,
  DeletePromptRouterRequest as Schemas_DeletePromptRouterRequest,
  DeleteProvisionedModelThroughputRequest as Schemas_DeleteProvisionedModelThroughputRequest,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeregisterMarketplaceModelEndpointRequest as Schemas_DeregisterMarketplaceModelEndpointRequest,
  ExportAutomatedReasoningPolicyVersionRequest as Schemas_ExportAutomatedReasoningPolicyVersionRequest,
  GetAccountDataRetentionRequest as Schemas_GetAccountDataRetentionRequest,
  GetAccountDataRetentionResponseContent as Schemas_GetAccountDataRetentionResponseContent,
  GetAdvancedPromptOptimizationJobRequest as Schemas_GetAdvancedPromptOptimizationJobRequest,
  GetAdvancedPromptOptimizationJobResponseContent as Schemas_GetAdvancedPromptOptimizationJobResponseContent,
  GetAutomatedReasoningPolicyAnnotationsRequest as Schemas_GetAutomatedReasoningPolicyAnnotationsRequest,
  GetAutomatedReasoningPolicyAnnotationsResponseContent as Schemas_GetAutomatedReasoningPolicyAnnotationsResponseContent,
  GetAutomatedReasoningPolicyBuildWorkflowRequest as Schemas_GetAutomatedReasoningPolicyBuildWorkflowRequest,
  GetAutomatedReasoningPolicyBuildWorkflowResponseContent as Schemas_GetAutomatedReasoningPolicyBuildWorkflowResponseContent,
  GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest as Schemas_GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest,
  GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseContent as Schemas_GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseContent,
  GetAutomatedReasoningPolicyNextScenarioRequest as Schemas_GetAutomatedReasoningPolicyNextScenarioRequest,
  GetAutomatedReasoningPolicyNextScenarioResponseContent as Schemas_GetAutomatedReasoningPolicyNextScenarioResponseContent,
  GetAutomatedReasoningPolicyRequest as Schemas_GetAutomatedReasoningPolicyRequest,
  GetAutomatedReasoningPolicyResponseContent as Schemas_GetAutomatedReasoningPolicyResponseContent,
  GetAutomatedReasoningPolicyTestCaseRequest as Schemas_GetAutomatedReasoningPolicyTestCaseRequest,
  GetAutomatedReasoningPolicyTestCaseResponseContent as Schemas_GetAutomatedReasoningPolicyTestCaseResponseContent,
  GetAutomatedReasoningPolicyTestResultRequest as Schemas_GetAutomatedReasoningPolicyTestResultRequest,
  GetAutomatedReasoningPolicyTestResultResponseContent as Schemas_GetAutomatedReasoningPolicyTestResultResponseContent,
  GetCustomModelDeploymentRequest as Schemas_GetCustomModelDeploymentRequest,
  GetCustomModelDeploymentResponseContent as Schemas_GetCustomModelDeploymentResponseContent,
  GetCustomModelRequest as Schemas_GetCustomModelRequest,
  GetCustomModelResponseContent as Schemas_GetCustomModelResponseContent,
  GetEvaluationJobRequest as Schemas_GetEvaluationJobRequest,
  GetEvaluationJobResponseContent as Schemas_GetEvaluationJobResponseContent,
  GetFoundationModelAvailabilityRequest as Schemas_GetFoundationModelAvailabilityRequest,
  GetFoundationModelAvailabilityResponseContent as Schemas_GetFoundationModelAvailabilityResponseContent,
  GetFoundationModelRequest as Schemas_GetFoundationModelRequest,
  GetFoundationModelResponseContent as Schemas_GetFoundationModelResponseContent,
  GetGuardrailRequest as Schemas_GetGuardrailRequest,
  GetGuardrailResponseContent as Schemas_GetGuardrailResponseContent,
  GetImportedModelRequest as Schemas_GetImportedModelRequest,
  GetImportedModelResponseContent as Schemas_GetImportedModelResponseContent,
  GetInferenceProfileRequest as Schemas_GetInferenceProfileRequest,
  GetInferenceProfileResponseContent as Schemas_GetInferenceProfileResponseContent,
  GetMarketplaceModelEndpointRequest as Schemas_GetMarketplaceModelEndpointRequest,
  GetMarketplaceModelEndpointResponseContent as Schemas_GetMarketplaceModelEndpointResponseContent,
  GetModelCopyJobRequest as Schemas_GetModelCopyJobRequest,
  GetModelCopyJobResponseContent as Schemas_GetModelCopyJobResponseContent,
  GetModelCustomizationJobRequest as Schemas_GetModelCustomizationJobRequest,
  GetModelCustomizationJobResponseContent as Schemas_GetModelCustomizationJobResponseContent,
  GetModelImportJobRequest as Schemas_GetModelImportJobRequest,
  GetModelImportJobResponseContent as Schemas_GetModelImportJobResponseContent,
  GetModelInvocationJobRequest as Schemas_GetModelInvocationJobRequest,
  GetModelInvocationJobResponseContent as Schemas_GetModelInvocationJobResponseContent,
  GetModelInvocationLoggingConfigurationRequest as Schemas_GetModelInvocationLoggingConfigurationRequest,
  GetModelInvocationLoggingConfigurationResponseContent as Schemas_GetModelInvocationLoggingConfigurationResponseContent,
  GetPromptRouterRequest as Schemas_GetPromptRouterRequest,
  GetPromptRouterResponseContent as Schemas_GetPromptRouterResponseContent,
  GetProvisionedModelThroughputRequest as Schemas_GetProvisionedModelThroughputRequest,
  GetProvisionedModelThroughputResponseContent as Schemas_GetProvisionedModelThroughputResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  GetUseCaseForModelAccessRequest as Schemas_GetUseCaseForModelAccessRequest,
  GetUseCaseForModelAccessResponseContent as Schemas_GetUseCaseForModelAccessResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAdvancedPromptOptimizationJobsRequest as Schemas_ListAdvancedPromptOptimizationJobsRequest,
  ListAdvancedPromptOptimizationJobsResponseContent as Schemas_ListAdvancedPromptOptimizationJobsResponseContent,
  ListAutomatedReasoningPoliciesRequest as Schemas_ListAutomatedReasoningPoliciesRequest,
  ListAutomatedReasoningPoliciesResponseContent as Schemas_ListAutomatedReasoningPoliciesResponseContent,
  ListAutomatedReasoningPolicyBuildWorkflowsRequest as Schemas_ListAutomatedReasoningPolicyBuildWorkflowsRequest,
  ListAutomatedReasoningPolicyBuildWorkflowsResponseContent as Schemas_ListAutomatedReasoningPolicyBuildWorkflowsResponseContent,
  ListAutomatedReasoningPolicyTestCasesRequest as Schemas_ListAutomatedReasoningPolicyTestCasesRequest,
  ListAutomatedReasoningPolicyTestCasesResponseContent as Schemas_ListAutomatedReasoningPolicyTestCasesResponseContent,
  ListAutomatedReasoningPolicyTestResultsRequest as Schemas_ListAutomatedReasoningPolicyTestResultsRequest,
  ListAutomatedReasoningPolicyTestResultsResponseContent as Schemas_ListAutomatedReasoningPolicyTestResultsResponseContent,
  ListCustomModelDeploymentsRequest as Schemas_ListCustomModelDeploymentsRequest,
  ListCustomModelDeploymentsResponseContent as Schemas_ListCustomModelDeploymentsResponseContent,
  ListCustomModelsRequest as Schemas_ListCustomModelsRequest,
  ListCustomModelsResponseContent as Schemas_ListCustomModelsResponseContent,
  ListEnforcedGuardrailsConfigurationRequest as Schemas_ListEnforcedGuardrailsConfigurationRequest,
  ListEnforcedGuardrailsConfigurationResponseContent as Schemas_ListEnforcedGuardrailsConfigurationResponseContent,
  ListEvaluationJobsRequest as Schemas_ListEvaluationJobsRequest,
  ListEvaluationJobsResponseContent as Schemas_ListEvaluationJobsResponseContent,
  ListFoundationModelAgreementOffersRequest as Schemas_ListFoundationModelAgreementOffersRequest,
  ListFoundationModelAgreementOffersResponseContent as Schemas_ListFoundationModelAgreementOffersResponseContent,
  ListFoundationModelsRequest as Schemas_ListFoundationModelsRequest,
  ListFoundationModelsResponseContent as Schemas_ListFoundationModelsResponseContent,
  ListGuardrailsRequest as Schemas_ListGuardrailsRequest,
  ListGuardrailsResponseContent as Schemas_ListGuardrailsResponseContent,
  ListImportedModelsRequest as Schemas_ListImportedModelsRequest,
  ListImportedModelsResponseContent as Schemas_ListImportedModelsResponseContent,
  ListInferenceProfilesRequest as Schemas_ListInferenceProfilesRequest,
  ListInferenceProfilesResponseContent as Schemas_ListInferenceProfilesResponseContent,
  ListMarketplaceModelEndpointsRequest as Schemas_ListMarketplaceModelEndpointsRequest,
  ListMarketplaceModelEndpointsResponseContent as Schemas_ListMarketplaceModelEndpointsResponseContent,
  ListModelCopyJobsRequest as Schemas_ListModelCopyJobsRequest,
  ListModelCopyJobsResponseContent as Schemas_ListModelCopyJobsResponseContent,
  ListModelCustomizationJobsRequest as Schemas_ListModelCustomizationJobsRequest,
  ListModelCustomizationJobsResponseContent as Schemas_ListModelCustomizationJobsResponseContent,
  ListModelImportJobsRequest as Schemas_ListModelImportJobsRequest,
  ListModelImportJobsResponseContent as Schemas_ListModelImportJobsResponseContent,
  ListModelInvocationJobsRequest as Schemas_ListModelInvocationJobsRequest,
  ListModelInvocationJobsResponseContent as Schemas_ListModelInvocationJobsResponseContent,
  ListPromptRoutersRequest as Schemas_ListPromptRoutersRequest,
  ListPromptRoutersResponseContent as Schemas_ListPromptRoutersResponseContent,
  ListProvisionedModelThroughputsRequest as Schemas_ListProvisionedModelThroughputsRequest,
  ListProvisionedModelThroughputsResponseContent as Schemas_ListProvisionedModelThroughputsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutAccountDataRetentionRequest as Schemas_PutAccountDataRetentionRequest,
  PutAccountDataRetentionResponseContent as Schemas_PutAccountDataRetentionResponseContent,
  PutEnforcedGuardrailConfigurationRequest as Schemas_PutEnforcedGuardrailConfigurationRequest,
  PutEnforcedGuardrailConfigurationResponseContent as Schemas_PutEnforcedGuardrailConfigurationResponseContent,
  PutModelInvocationLoggingConfigurationRequest as Schemas_PutModelInvocationLoggingConfigurationRequest,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  PutUseCaseForModelAccessRequest as Schemas_PutUseCaseForModelAccessRequest,
  RegisterMarketplaceModelEndpointRequest as Schemas_RegisterMarketplaceModelEndpointRequest,
  RegisterMarketplaceModelEndpointResponseContent as Schemas_RegisterMarketplaceModelEndpointResponseContent,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartAutomatedReasoningPolicyBuildWorkflowRequest as Schemas_StartAutomatedReasoningPolicyBuildWorkflowRequest,
  StartAutomatedReasoningPolicyBuildWorkflowResponseContent as Schemas_StartAutomatedReasoningPolicyBuildWorkflowResponseContent,
  StartAutomatedReasoningPolicyTestWorkflowRequest as Schemas_StartAutomatedReasoningPolicyTestWorkflowRequest,
  StartAutomatedReasoningPolicyTestWorkflowResponseContent as Schemas_StartAutomatedReasoningPolicyTestWorkflowResponseContent,
  StopAdvancedPromptOptimizationJobRequest as Schemas_StopAdvancedPromptOptimizationJobRequest,
  StopEvaluationJobRequest as Schemas_StopEvaluationJobRequest,
  StopModelCustomizationJobRequest as Schemas_StopModelCustomizationJobRequest,
  StopModelInvocationJobRequest as Schemas_StopModelInvocationJobRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAutomatedReasoningPolicyAnnotationsRequest as Schemas_UpdateAutomatedReasoningPolicyAnnotationsRequest,
  UpdateAutomatedReasoningPolicyAnnotationsResponseContent as Schemas_UpdateAutomatedReasoningPolicyAnnotationsResponseContent,
  UpdateAutomatedReasoningPolicyRequest as Schemas_UpdateAutomatedReasoningPolicyRequest,
  UpdateAutomatedReasoningPolicyResponseContent as Schemas_UpdateAutomatedReasoningPolicyResponseContent,
  UpdateAutomatedReasoningPolicyTestCaseRequest as Schemas_UpdateAutomatedReasoningPolicyTestCaseRequest,
  UpdateAutomatedReasoningPolicyTestCaseResponseContent as Schemas_UpdateAutomatedReasoningPolicyTestCaseResponseContent,
  UpdateCustomModelDeploymentRequest as Schemas_UpdateCustomModelDeploymentRequest,
  UpdateCustomModelDeploymentResponseContent as Schemas_UpdateCustomModelDeploymentResponseContent,
  UpdateGuardrailRequest as Schemas_UpdateGuardrailRequest,
  UpdateGuardrailResponseContent as Schemas_UpdateGuardrailResponseContent,
  UpdateMarketplaceModelEndpointRequest as Schemas_UpdateMarketplaceModelEndpointRequest,
  UpdateMarketplaceModelEndpointResponseContent as Schemas_UpdateMarketplaceModelEndpointResponseContent,
  UpdateProvisionedModelThroughputRequest as Schemas_UpdateProvisionedModelThroughputRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bedrockService: AwsServiceDefinition = {
  service: "com.amazonaws.bedrock#AmazonBedrockControlPlaneService",
  version: "2023-04-20",
  protocol: "restJson1",
  signingName: "bedrock",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-fips.{region}.api.amazonwebservices.eu",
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

const bedrockErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bedrockErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bedrockErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bedrockErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bedrockErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const bedrockErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const bedrockErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const bedrockErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const bedrockErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const bedrockErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const batchDeleteAdvancedPromptOptimizationJobOperation = () =>
  ({
    name: "BatchDeleteAdvancedPromptOptimizationJob",
    method: "POST",
    path: "/advanced-prompt-optimization-job/batch-delete",
    rest: {
      status: 202,
    },
    requestFields: {
      payload:
        Schemas_BatchDeleteAdvancedPromptOptimizationJobRequest.mapFields(
          FxStruct_pick(["jobIdentifiers"]),
        ),
    },
    input: Schemas_BatchDeleteAdvancedPromptOptimizationJobRequest,
    output: Schemas_BatchDeleteAdvancedPromptOptimizationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const batchDeleteEvaluationJobOperation = () =>
  ({
    name: "BatchDeleteEvaluationJob",
    method: "POST",
    path: "/evaluation-jobs/batch-delete",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_BatchDeleteEvaluationJobRequest.mapFields(
        FxStruct_pick(["jobIdentifiers"]),
      ),
    },
    input: Schemas_BatchDeleteEvaluationJobRequest,
    output: Schemas_BatchDeleteEvaluationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const cancelAutomatedReasoningPolicyBuildWorkflowOperation = () =>
  ({
    name: "CancelAutomatedReasoningPolicyBuildWorkflow",
    method: "POST",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId/cancel",
    rest: {
      status: 202,
    },
    requestFields: {
      params:
        Schemas_CancelAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
          FxStruct_pick(["policyArn", "buildWorkflowId"]),
        ),
    },
    input: Schemas_CancelAutomatedReasoningPolicyBuildWorkflowRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createAdvancedPromptOptimizationJobOperation = () =>
  ({
    name: "CreateAdvancedPromptOptimizationJob",
    method: "POST",
    path: "/advanced-prompt-optimization-jobs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAdvancedPromptOptimizationJobRequest.mapFields(
        FxStruct_pick([
          "jobName",
          "modelConfigurations",
          "inputConfig",
          "encryptionKeyArn",
          "clientToken",
          "outputConfig",
          "jobDescription",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAdvancedPromptOptimizationJobRequest,
    output: Schemas_CreateAdvancedPromptOptimizationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createAutomatedReasoningPolicyOperation = () =>
  ({
    name: "CreateAutomatedReasoningPolicy",
    method: "POST",
    path: "/automated-reasoning-policies",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAutomatedReasoningPolicyRequest.mapFields(
        FxStruct_pick([
          "clientRequestToken",
          "name",
          "description",
          "kmsKeyId",
          "policyDefinition",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAutomatedReasoningPolicyRequest,
    output: Schemas_CreateAutomatedReasoningPolicyResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createAutomatedReasoningPolicyTestCaseOperation = () =>
  ({
    name: "CreateAutomatedReasoningPolicyTestCase",
    method: "POST",
    path: "/automated-reasoning-policies/:policyArn/test-cases",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAutomatedReasoningPolicyTestCaseRequest.mapFields(
        FxStruct_pick(["policyArn"]),
      ),
      payload: Schemas_CreateAutomatedReasoningPolicyTestCaseRequest.mapFields(
        FxStruct_pick([
          "queryContent",
          "clientRequestToken",
          "guardContent",
          "confidenceThreshold",
          "expectedAggregatedFindingsResult",
        ]),
      ),
    },
    input: Schemas_CreateAutomatedReasoningPolicyTestCaseRequest,
    output: Schemas_CreateAutomatedReasoningPolicyTestCaseResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createAutomatedReasoningPolicyVersionOperation = () =>
  ({
    name: "CreateAutomatedReasoningPolicyVersion",
    method: "POST",
    path: "/automated-reasoning-policies/:policyArn/versions",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAutomatedReasoningPolicyVersionRequest.mapFields(
        FxStruct_pick(["policyArn"]),
      ),
      payload: Schemas_CreateAutomatedReasoningPolicyVersionRequest.mapFields(
        FxStruct_pick([
          "clientRequestToken",
          "lastUpdatedDefinitionHash",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAutomatedReasoningPolicyVersionRequest,
    output: Schemas_CreateAutomatedReasoningPolicyVersionResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createCustomModelOperation = () =>
  ({
    name: "CreateCustomModel",
    method: "POST",
    path: "/custom-models/create-custom-model",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateCustomModelRequest.mapFields(
        FxStruct_pick([
          "modelName",
          "modelKmsKeyArn",
          "clientRequestToken",
          "customModelDataSource",
          "modelTags",
          "roleArn",
          "modelSourceConfig",
        ]),
      ),
    },
    input: Schemas_CreateCustomModelRequest,
    output: Schemas_CreateCustomModelResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createCustomModelDeploymentOperation = () =>
  ({
    name: "CreateCustomModelDeployment",
    method: "POST",
    path: "/model-customization/custom-model-deployments",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateCustomModelDeploymentRequest.mapFields(
        FxStruct_pick([
          "clientRequestToken",
          "description",
          "modelArn",
          "modelDeploymentName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCustomModelDeploymentRequest,
    output: Schemas_CreateCustomModelDeploymentResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createEvaluationJobOperation = () =>
  ({
    name: "CreateEvaluationJob",
    method: "POST",
    path: "/evaluation-jobs",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateEvaluationJobRequest.mapFields(
        FxStruct_pick([
          "jobName",
          "applicationType",
          "clientRequestToken",
          "roleArn",
          "inferenceConfig",
          "jobDescription",
          "evaluationConfig",
          "jobTags",
          "customerEncryptionKeyId",
          "outputDataConfig",
        ]),
      ),
    },
    input: Schemas_CreateEvaluationJobRequest,
    output: Schemas_CreateEvaluationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createFoundationModelAgreementOperation = () =>
  ({
    name: "CreateFoundationModelAgreement",
    method: "POST",
    path: "/create-foundation-model-agreement",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateFoundationModelAgreementRequest.mapFields(
        FxStruct_pick(["modelId", "offerToken"]),
      ),
    },
    input: Schemas_CreateFoundationModelAgreementRequest,
    output: Schemas_CreateFoundationModelAgreementResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createGuardrailOperation = () =>
  ({
    name: "CreateGuardrail",
    method: "POST",
    path: "/guardrails",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateGuardrailRequest.mapFields(
        FxStruct_pick([
          "blockedOutputsMessaging",
          "description",
          "blockedInputMessaging",
          "crossRegionConfig",
          "tags",
          "sensitiveInformationPolicyConfig",
          "contentPolicyConfig",
          "automatedReasoningPolicyConfig",
          "clientRequestToken",
          "wordPolicyConfig",
          "name",
          "kmsKeyId",
          "topicPolicyConfig",
          "contextualGroundingPolicyConfig",
        ]),
      ),
    },
    input: Schemas_CreateGuardrailRequest,
    output: Schemas_CreateGuardrailResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createGuardrailVersionOperation = () =>
  ({
    name: "CreateGuardrailVersion",
    method: "POST",
    path: "/guardrails/:guardrailIdentifier",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateGuardrailVersionRequest.mapFields(
        FxStruct_pick(["guardrailIdentifier"]),
      ),
      payload: Schemas_CreateGuardrailVersionRequest.mapFields(
        FxStruct_pick(["clientRequestToken", "description"]),
      ),
    },
    input: Schemas_CreateGuardrailVersionRequest,
    output: Schemas_CreateGuardrailVersionResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createInferenceProfileOperation = () =>
  ({
    name: "CreateInferenceProfile",
    method: "POST",
    path: "/inference-profiles",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateInferenceProfileRequest.mapFields(
        FxStruct_pick([
          "clientRequestToken",
          "modelSource",
          "inferenceProfileName",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateInferenceProfileRequest,
    output: Schemas_CreateInferenceProfileResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createMarketplaceModelEndpointOperation = () =>
  ({
    name: "CreateMarketplaceModelEndpoint",
    method: "POST",
    path: "/marketplace-model/endpoints",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMarketplaceModelEndpointRequest.mapFields(
        FxStruct_pick([
          "modelSourceIdentifier",
          "clientRequestToken",
          "endpointConfig",
          "endpointName",
          "acceptEula",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMarketplaceModelEndpointRequest,
    output: Schemas_CreateMarketplaceModelEndpointResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createModelCopyJobOperation = () =>
  ({
    name: "CreateModelCopyJob",
    method: "POST",
    path: "/model-copy-jobs",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateModelCopyJobRequest.mapFields(
        FxStruct_pick([
          "targetModelName",
          "targetModelTags",
          "clientRequestToken",
          "sourceModelArn",
          "modelKmsKeyId",
        ]),
      ),
    },
    input: Schemas_CreateModelCopyJobRequest,
    output: Schemas_CreateModelCopyJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorTooManyTagsException,
    ],
  }) as const;

const createModelCustomizationJobOperation = () =>
  ({
    name: "CreateModelCustomizationJob",
    method: "POST",
    path: "/model-customization-jobs",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateModelCustomizationJobRequest.mapFields(
        FxStruct_pick([
          "jobName",
          "customModelTags",
          "outputDataConfig",
          "customizationConfig",
          "clientRequestToken",
          "customModelKmsKeyId",
          "roleArn",
          "hyperParameters",
          "vpcConfig",
          "trainingDataConfig",
          "validationDataConfig",
          "customModelName",
          "customizationType",
          "jobTags",
          "baseModelIdentifier",
        ]),
      ),
    },
    input: Schemas_CreateModelCustomizationJobRequest,
    output: Schemas_CreateModelCustomizationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createModelImportJobOperation = () =>
  ({
    name: "CreateModelImportJob",
    method: "POST",
    path: "/model-import-jobs",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateModelImportJobRequest.mapFields(
        FxStruct_pick([
          "jobName",
          "importedModelTags",
          "importedModelKmsKeyId",
          "clientRequestToken",
          "roleArn",
          "vpcConfig",
          "importedModelName",
          "jobTags",
          "modelDataSource",
        ]),
      ),
    },
    input: Schemas_CreateModelImportJobRequest,
    output: Schemas_CreateModelImportJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createModelInvocationJobOperation = () =>
  ({
    name: "CreateModelInvocationJob",
    method: "POST",
    path: "/model-invocation-job",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateModelInvocationJobRequest.mapFields(
        FxStruct_pick([
          "jobName",
          "timeoutDurationInHours",
          "clientRequestToken",
          "modelInvocationType",
          "modelId",
          "roleArn",
          "vpcConfig",
          "inputDataConfig",
          "outputDataConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateModelInvocationJobRequest,
    output: Schemas_CreateModelInvocationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createPromptRouterOperation = () =>
  ({
    name: "CreatePromptRouter",
    method: "POST",
    path: "/prompt-routers",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePromptRouterRequest.mapFields(
        FxStruct_pick([
          "models",
          "clientRequestToken",
          "fallbackModel",
          "description",
          "routingCriteria",
          "promptRouterName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePromptRouterRequest,
    output: Schemas_CreatePromptRouterResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const createProvisionedModelThroughputOperation = () =>
  ({
    name: "CreateProvisionedModelThroughput",
    method: "POST",
    path: "/provisioned-model-throughput",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateProvisionedModelThroughputRequest.mapFields(
        FxStruct_pick([
          "clientRequestToken",
          "commitmentDuration",
          "modelId",
          "modelUnits",
          "provisionedModelName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateProvisionedModelThroughputRequest,
    output: Schemas_CreateProvisionedModelThroughputResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteAutomatedReasoningPolicyOperation = () =>
  ({
    name: "DeleteAutomatedReasoningPolicy",
    method: "DELETE",
    path: "/automated-reasoning-policies/:policyArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAutomatedReasoningPolicyRequest.mapFields(
        FxStruct_pick(["policyArn"]),
      ),
      query: Schemas_DeleteAutomatedReasoningPolicyRequest.mapFields(
        FxStruct_pick(["force"]),
      ),
    },
    input: Schemas_DeleteAutomatedReasoningPolicyRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceInUseException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteAutomatedReasoningPolicyBuildWorkflowOperation = () =>
  ({
    name: "DeleteAutomatedReasoningPolicyBuildWorkflow",
    method: "DELETE",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId",
    rest: {
      status: 202,
    },
    requestFields: {
      params:
        Schemas_DeleteAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
          FxStruct_pick(["policyArn", "buildWorkflowId"]),
        ),
      query:
        Schemas_DeleteAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
          FxStruct_pick(["lastUpdatedAt"]),
        ).pipe(
          FxSchema_encodeKeys({
            lastUpdatedAt: "updatedAt",
          }),
        ),
    },
    input: Schemas_DeleteAutomatedReasoningPolicyBuildWorkflowRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceInUseException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteAutomatedReasoningPolicyTestCaseOperation = () =>
  ({
    name: "DeleteAutomatedReasoningPolicyTestCase",
    method: "DELETE",
    path: "/automated-reasoning-policies/:policyArn/test-cases/:testCaseId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAutomatedReasoningPolicyTestCaseRequest.mapFields(
        FxStruct_pick(["policyArn", "testCaseId"]),
      ),
      query: Schemas_DeleteAutomatedReasoningPolicyTestCaseRequest.mapFields(
        FxStruct_pick(["lastUpdatedAt"]),
      ).pipe(
        FxSchema_encodeKeys({
          lastUpdatedAt: "updatedAt",
        }),
      ),
    },
    input: Schemas_DeleteAutomatedReasoningPolicyTestCaseRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceInUseException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteCustomModelOperation = () =>
  ({
    name: "DeleteCustomModel",
    method: "DELETE",
    path: "/custom-models/:modelIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCustomModelRequest.mapFields(
        FxStruct_pick(["modelIdentifier"]),
      ),
    },
    input: Schemas_DeleteCustomModelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteCustomModelDeploymentOperation = () =>
  ({
    name: "DeleteCustomModelDeployment",
    method: "DELETE",
    path: "/model-customization/custom-model-deployments/:customModelDeploymentIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCustomModelDeploymentRequest.mapFields(
        FxStruct_pick(["customModelDeploymentIdentifier"]),
      ),
    },
    input: Schemas_DeleteCustomModelDeploymentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteEnforcedGuardrailConfigurationOperation = () =>
  ({
    name: "DeleteEnforcedGuardrailConfiguration",
    method: "DELETE",
    path: "/enforcedGuardrailsConfiguration/:configId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEnforcedGuardrailConfigurationRequest.mapFields(
        FxStruct_pick(["configId"]),
      ),
    },
    input: Schemas_DeleteEnforcedGuardrailConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteFoundationModelAgreementOperation = () =>
  ({
    name: "DeleteFoundationModelAgreement",
    method: "POST",
    path: "/delete-foundation-model-agreement",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_DeleteFoundationModelAgreementRequest.mapFields(
        FxStruct_pick(["modelId"]),
      ),
    },
    input: Schemas_DeleteFoundationModelAgreementRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteGuardrailOperation = () =>
  ({
    name: "DeleteGuardrail",
    method: "DELETE",
    path: "/guardrails/:guardrailIdentifier",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteGuardrailRequest.mapFields(
        FxStruct_pick(["guardrailIdentifier"]),
      ),
      query: Schemas_DeleteGuardrailRequest.mapFields(
        FxStruct_pick(["guardrailVersion"]),
      ),
    },
    input: Schemas_DeleteGuardrailRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceInUseException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteImportedModelOperation = () =>
  ({
    name: "DeleteImportedModel",
    method: "DELETE",
    path: "/imported-models/:modelIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteImportedModelRequest.mapFields(
        FxStruct_pick(["modelIdentifier"]),
      ),
    },
    input: Schemas_DeleteImportedModelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteInferenceProfileOperation = () =>
  ({
    name: "DeleteInferenceProfile",
    method: "DELETE",
    path: "/inference-profiles/:inferenceProfileIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInferenceProfileRequest.mapFields(
        FxStruct_pick(["inferenceProfileIdentifier"]),
      ),
    },
    input: Schemas_DeleteInferenceProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteMarketplaceModelEndpointOperation = () =>
  ({
    name: "DeleteMarketplaceModelEndpoint",
    method: "DELETE",
    path: "/marketplace-model/endpoints/:endpointArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMarketplaceModelEndpointRequest.mapFields(
        FxStruct_pick(["endpointArn"]),
      ),
    },
    input: Schemas_DeleteMarketplaceModelEndpointRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteModelInvocationLoggingConfigurationOperation = () =>
  ({
    name: "DeleteModelInvocationLoggingConfiguration",
    method: "DELETE",
    path: "/logging/modelinvocations",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DeleteModelInvocationLoggingConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
    ],
  }) as const;

const deletePromptRouterOperation = () =>
  ({
    name: "DeletePromptRouter",
    method: "DELETE",
    path: "/prompt-routers/:promptRouterArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePromptRouterRequest.mapFields(
        FxStruct_pick(["promptRouterArn"]),
      ),
    },
    input: Schemas_DeletePromptRouterRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteProvisionedModelThroughputOperation = () =>
  ({
    name: "DeleteProvisionedModelThroughput",
    method: "DELETE",
    path: "/provisioned-model-throughput/:provisionedModelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProvisionedModelThroughputRequest.mapFields(
        FxStruct_pick(["provisionedModelId"]),
      ),
    },
    input: Schemas_DeleteProvisionedModelThroughputRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/resource-policy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deregisterMarketplaceModelEndpointOperation = () =>
  ({
    name: "DeregisterMarketplaceModelEndpoint",
    method: "DELETE",
    path: "/marketplace-model/endpoints/:endpointArn/registration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterMarketplaceModelEndpointRequest.mapFields(
        FxStruct_pick(["endpointArn"]),
      ),
    },
    input: Schemas_DeregisterMarketplaceModelEndpointRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceUnavailableException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const exportAutomatedReasoningPolicyVersionOperation = () =>
  ({
    name: "ExportAutomatedReasoningPolicyVersion",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/export",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExportAutomatedReasoningPolicyVersionRequest.mapFields(
        FxStruct_pick(["policyArn"]),
      ),
    },
    input: Schemas_ExportAutomatedReasoningPolicyVersionRequest,
    output: Schemas_AutomatedReasoningPolicyDefinition1,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAccountDataRetentionOperation = () =>
  ({
    name: "GetAccountDataRetention",
    method: "GET",
    path: "/data-retention",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAccountDataRetentionRequest,
    output: Schemas_GetAccountDataRetentionResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAdvancedPromptOptimizationJobOperation = () =>
  ({
    name: "GetAdvancedPromptOptimizationJob",
    method: "GET",
    path: "/advanced-prompt-optimization-jobs/:jobIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAdvancedPromptOptimizationJobRequest.mapFields(
        FxStruct_pick(["jobIdentifier"]),
      ),
    },
    input: Schemas_GetAdvancedPromptOptimizationJobRequest,
    output: Schemas_GetAdvancedPromptOptimizationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAutomatedReasoningPolicyOperation = () =>
  ({
    name: "GetAutomatedReasoningPolicy",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAutomatedReasoningPolicyRequest.mapFields(
        FxStruct_pick(["policyArn"]),
      ),
    },
    input: Schemas_GetAutomatedReasoningPolicyRequest,
    output: Schemas_GetAutomatedReasoningPolicyResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAutomatedReasoningPolicyAnnotationsOperation = () =>
  ({
    name: "GetAutomatedReasoningPolicyAnnotations",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId/annotations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAutomatedReasoningPolicyAnnotationsRequest.mapFields(
        FxStruct_pick(["policyArn", "buildWorkflowId"]),
      ),
    },
    input: Schemas_GetAutomatedReasoningPolicyAnnotationsRequest,
    output: Schemas_GetAutomatedReasoningPolicyAnnotationsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAutomatedReasoningPolicyBuildWorkflowOperation = () =>
  ({
    name: "GetAutomatedReasoningPolicyBuildWorkflow",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
        FxStruct_pick(["policyArn", "buildWorkflowId"]),
      ),
    },
    input: Schemas_GetAutomatedReasoningPolicyBuildWorkflowRequest,
    output: Schemas_GetAutomatedReasoningPolicyBuildWorkflowResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAutomatedReasoningPolicyBuildWorkflowResultAssetsOperation = () =>
  ({
    name: "GetAutomatedReasoningPolicyBuildWorkflowResultAssets",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId/result-assets",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest.mapFields(
          FxStruct_pick(["policyArn", "buildWorkflowId"]),
        ),
      query:
        Schemas_GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest.mapFields(
          FxStruct_pick(["assetId", "assetType"]),
        ),
    },
    input: Schemas_GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest,
    output:
      Schemas_GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAutomatedReasoningPolicyNextScenarioOperation = () =>
  ({
    name: "GetAutomatedReasoningPolicyNextScenario",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId/scenarios",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAutomatedReasoningPolicyNextScenarioRequest.mapFields(
        FxStruct_pick(["policyArn", "buildWorkflowId"]),
      ),
    },
    input: Schemas_GetAutomatedReasoningPolicyNextScenarioRequest,
    output: Schemas_GetAutomatedReasoningPolicyNextScenarioResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAutomatedReasoningPolicyTestCaseOperation = () =>
  ({
    name: "GetAutomatedReasoningPolicyTestCase",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/test-cases/:testCaseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAutomatedReasoningPolicyTestCaseRequest.mapFields(
        FxStruct_pick(["policyArn", "testCaseId"]),
      ),
    },
    input: Schemas_GetAutomatedReasoningPolicyTestCaseRequest,
    output: Schemas_GetAutomatedReasoningPolicyTestCaseResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAutomatedReasoningPolicyTestResultOperation = () =>
  ({
    name: "GetAutomatedReasoningPolicyTestResult",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId/test-cases/:testCaseId/test-results",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAutomatedReasoningPolicyTestResultRequest.mapFields(
        FxStruct_pick(["policyArn", "buildWorkflowId", "testCaseId"]),
      ),
    },
    input: Schemas_GetAutomatedReasoningPolicyTestResultRequest,
    output: Schemas_GetAutomatedReasoningPolicyTestResultResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getCustomModelOperation = () =>
  ({
    name: "GetCustomModel",
    method: "GET",
    path: "/custom-models/:modelIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCustomModelRequest.mapFields(
        FxStruct_pick(["modelIdentifier"]),
      ),
    },
    input: Schemas_GetCustomModelRequest,
    output: Schemas_GetCustomModelResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getCustomModelDeploymentOperation = () =>
  ({
    name: "GetCustomModelDeployment",
    method: "GET",
    path: "/model-customization/custom-model-deployments/:customModelDeploymentIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCustomModelDeploymentRequest.mapFields(
        FxStruct_pick(["customModelDeploymentIdentifier"]),
      ),
    },
    input: Schemas_GetCustomModelDeploymentRequest,
    output: Schemas_GetCustomModelDeploymentResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getEvaluationJobOperation = () =>
  ({
    name: "GetEvaluationJob",
    method: "GET",
    path: "/evaluation-jobs/:jobIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEvaluationJobRequest.mapFields(
        FxStruct_pick(["jobIdentifier"]),
      ),
    },
    input: Schemas_GetEvaluationJobRequest,
    output: Schemas_GetEvaluationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getFoundationModelOperation = () =>
  ({
    name: "GetFoundationModel",
    method: "GET",
    path: "/foundation-models/:modelIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFoundationModelRequest.mapFields(
        FxStruct_pick(["modelIdentifier"]),
      ),
    },
    input: Schemas_GetFoundationModelRequest,
    output: Schemas_GetFoundationModelResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getFoundationModelAvailabilityOperation = () =>
  ({
    name: "GetFoundationModelAvailability",
    method: "GET",
    path: "/foundation-model-availability/:modelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFoundationModelAvailabilityRequest.mapFields(
        FxStruct_pick(["modelId"]),
      ),
    },
    input: Schemas_GetFoundationModelAvailabilityRequest,
    output: Schemas_GetFoundationModelAvailabilityResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getGuardrailOperation = () =>
  ({
    name: "GetGuardrail",
    method: "GET",
    path: "/guardrails/:guardrailIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGuardrailRequest.mapFields(
        FxStruct_pick(["guardrailIdentifier"]),
      ),
      query: Schemas_GetGuardrailRequest.mapFields(
        FxStruct_pick(["guardrailVersion"]),
      ),
    },
    input: Schemas_GetGuardrailRequest,
    output: Schemas_GetGuardrailResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getImportedModelOperation = () =>
  ({
    name: "GetImportedModel",
    method: "GET",
    path: "/imported-models/:modelIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetImportedModelRequest.mapFields(
        FxStruct_pick(["modelIdentifier"]),
      ),
    },
    input: Schemas_GetImportedModelRequest,
    output: Schemas_GetImportedModelResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getInferenceProfileOperation = () =>
  ({
    name: "GetInferenceProfile",
    method: "GET",
    path: "/inference-profiles/:inferenceProfileIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInferenceProfileRequest.mapFields(
        FxStruct_pick(["inferenceProfileIdentifier"]),
      ),
    },
    input: Schemas_GetInferenceProfileRequest,
    output: Schemas_GetInferenceProfileResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getMarketplaceModelEndpointOperation = () =>
  ({
    name: "GetMarketplaceModelEndpoint",
    method: "GET",
    path: "/marketplace-model/endpoints/:endpointArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMarketplaceModelEndpointRequest.mapFields(
        FxStruct_pick(["endpointArn"]),
      ),
    },
    input: Schemas_GetMarketplaceModelEndpointRequest,
    output: Schemas_GetMarketplaceModelEndpointResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getModelCopyJobOperation = () =>
  ({
    name: "GetModelCopyJob",
    method: "GET",
    path: "/model-copy-jobs/:jobArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetModelCopyJobRequest.mapFields(
        FxStruct_pick(["jobArn"]),
      ),
    },
    input: Schemas_GetModelCopyJobRequest,
    output: Schemas_GetModelCopyJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getModelCustomizationJobOperation = () =>
  ({
    name: "GetModelCustomizationJob",
    method: "GET",
    path: "/model-customization-jobs/:jobIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetModelCustomizationJobRequest.mapFields(
        FxStruct_pick(["jobIdentifier"]),
      ),
    },
    input: Schemas_GetModelCustomizationJobRequest,
    output: Schemas_GetModelCustomizationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getModelImportJobOperation = () =>
  ({
    name: "GetModelImportJob",
    method: "GET",
    path: "/model-import-jobs/:jobIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetModelImportJobRequest.mapFields(
        FxStruct_pick(["jobIdentifier"]),
      ),
    },
    input: Schemas_GetModelImportJobRequest,
    output: Schemas_GetModelImportJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getModelInvocationJobOperation = () =>
  ({
    name: "GetModelInvocationJob",
    method: "GET",
    path: "/model-invocation-job/:jobIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetModelInvocationJobRequest.mapFields(
        FxStruct_pick(["jobIdentifier"]),
      ),
    },
    input: Schemas_GetModelInvocationJobRequest,
    output: Schemas_GetModelInvocationJobResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getModelInvocationLoggingConfigurationOperation = () =>
  ({
    name: "GetModelInvocationLoggingConfiguration",
    method: "GET",
    path: "/logging/modelinvocations",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetModelInvocationLoggingConfigurationRequest,
    output: Schemas_GetModelInvocationLoggingConfigurationResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
    ],
  }) as const;

const getPromptRouterOperation = () =>
  ({
    name: "GetPromptRouter",
    method: "GET",
    path: "/prompt-routers/:promptRouterArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPromptRouterRequest.mapFields(
        FxStruct_pick(["promptRouterArn"]),
      ),
    },
    input: Schemas_GetPromptRouterRequest,
    output: Schemas_GetPromptRouterResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getProvisionedModelThroughputOperation = () =>
  ({
    name: "GetProvisionedModelThroughput",
    method: "GET",
    path: "/provisioned-model-throughput/:provisionedModelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProvisionedModelThroughputRequest.mapFields(
        FxStruct_pick(["provisionedModelId"]),
      ),
    },
    input: Schemas_GetProvisionedModelThroughputRequest,
    output: Schemas_GetProvisionedModelThroughputResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/resource-policy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getUseCaseForModelAccessOperation = () =>
  ({
    name: "GetUseCaseForModelAccess",
    method: "GET",
    path: "/use-case-for-model-access",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetUseCaseForModelAccessRequest,
    output: Schemas_GetUseCaseForModelAccessResponseContent,
    errors: [
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listAdvancedPromptOptimizationJobsOperation = () =>
  ({
    name: "ListAdvancedPromptOptimizationJobs",
    method: "GET",
    path: "/advanced-prompt-optimization-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAdvancedPromptOptimizationJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortOrder", "sortBy"]),
      ),
    },
    input: Schemas_ListAdvancedPromptOptimizationJobsRequest,
    output: Schemas_ListAdvancedPromptOptimizationJobsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listAutomatedReasoningPoliciesOperation = () =>
  ({
    name: "ListAutomatedReasoningPolicies",
    method: "GET",
    path: "/automated-reasoning-policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAutomatedReasoningPoliciesRequest.mapFields(
        FxStruct_pick(["policyArn", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAutomatedReasoningPoliciesRequest,
    output: Schemas_ListAutomatedReasoningPoliciesResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listAutomatedReasoningPolicyBuildWorkflowsOperation = () =>
  ({
    name: "ListAutomatedReasoningPolicyBuildWorkflows",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/build-workflows",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_ListAutomatedReasoningPolicyBuildWorkflowsRequest.mapFields(
          FxStruct_pick(["policyArn"]),
        ),
      query:
        Schemas_ListAutomatedReasoningPolicyBuildWorkflowsRequest.mapFields(
          FxStruct_pick(["nextToken", "maxResults"]),
        ),
    },
    input: Schemas_ListAutomatedReasoningPolicyBuildWorkflowsRequest,
    output: Schemas_ListAutomatedReasoningPolicyBuildWorkflowsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listAutomatedReasoningPolicyTestCasesOperation = () =>
  ({
    name: "ListAutomatedReasoningPolicyTestCases",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/test-cases",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAutomatedReasoningPolicyTestCasesRequest.mapFields(
        FxStruct_pick(["policyArn"]),
      ),
      query: Schemas_ListAutomatedReasoningPolicyTestCasesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAutomatedReasoningPolicyTestCasesRequest,
    output: Schemas_ListAutomatedReasoningPolicyTestCasesResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listAutomatedReasoningPolicyTestResultsOperation = () =>
  ({
    name: "ListAutomatedReasoningPolicyTestResults",
    method: "GET",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId/test-results",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAutomatedReasoningPolicyTestResultsRequest.mapFields(
        FxStruct_pick(["policyArn", "buildWorkflowId"]),
      ),
      query: Schemas_ListAutomatedReasoningPolicyTestResultsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAutomatedReasoningPolicyTestResultsRequest,
    output: Schemas_ListAutomatedReasoningPolicyTestResultsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listCustomModelDeploymentsOperation = () =>
  ({
    name: "ListCustomModelDeployments",
    method: "GET",
    path: "/model-customization/custom-model-deployments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCustomModelDeploymentsRequest.mapFields(
        FxStruct_pick([
          "nameContains",
          "maxResults",
          "nextToken",
          "statusEquals",
          "sortOrder",
          "modelArnEquals",
          "sortBy",
          "createdBefore",
          "createdAfter",
        ]),
      ),
    },
    input: Schemas_ListCustomModelDeploymentsRequest,
    output: Schemas_ListCustomModelDeploymentsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listCustomModelsOperation = () =>
  ({
    name: "ListCustomModels",
    method: "GET",
    path: "/custom-models",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCustomModelsRequest.mapFields(
        FxStruct_pick([
          "nameContains",
          "maxResults",
          "nextToken",
          "modelStatus",
          "sortOrder",
          "isOwned",
          "creationTimeAfter",
          "baseModelArnEquals",
          "sortBy",
          "foundationModelArnEquals",
          "creationTimeBefore",
        ]),
      ),
    },
    input: Schemas_ListCustomModelsRequest,
    output: Schemas_ListCustomModelsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listEnforcedGuardrailsConfigurationOperation = () =>
  ({
    name: "ListEnforcedGuardrailsConfiguration",
    method: "GET",
    path: "/enforcedGuardrailsConfiguration",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEnforcedGuardrailsConfigurationRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ListEnforcedGuardrailsConfigurationRequest,
    output: Schemas_ListEnforcedGuardrailsConfigurationResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listEvaluationJobsOperation = () =>
  ({
    name: "ListEvaluationJobs",
    method: "GET",
    path: "/evaluation-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEvaluationJobsRequest.mapFields(
        FxStruct_pick([
          "nameContains",
          "statusEquals",
          "maxResults",
          "nextToken",
          "sortOrder",
          "creationTimeAfter",
          "applicationTypeEquals",
          "sortBy",
          "creationTimeBefore",
        ]),
      ),
    },
    input: Schemas_ListEvaluationJobsRequest,
    output: Schemas_ListEvaluationJobsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listFoundationModelAgreementOffersOperation = () =>
  ({
    name: "ListFoundationModelAgreementOffers",
    method: "GET",
    path: "/list-foundation-model-agreement-offers/:modelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFoundationModelAgreementOffersRequest.mapFields(
        FxStruct_pick(["modelId"]),
      ),
      query: Schemas_ListFoundationModelAgreementOffersRequest.mapFields(
        FxStruct_pick(["offerType"]),
      ),
    },
    input: Schemas_ListFoundationModelAgreementOffersRequest,
    output: Schemas_ListFoundationModelAgreementOffersResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listFoundationModelsOperation = () =>
  ({
    name: "ListFoundationModels",
    method: "GET",
    path: "/foundation-models",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFoundationModelsRequest.mapFields(
        FxStruct_pick([
          "byOutputModality",
          "byCustomizationType",
          "byProvider",
          "byInferenceType",
        ]),
      ),
    },
    input: Schemas_ListFoundationModelsRequest,
    output: Schemas_ListFoundationModelsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listGuardrailsOperation = () =>
  ({
    name: "ListGuardrails",
    method: "GET",
    path: "/guardrails",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGuardrailsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "guardrailIdentifier"]),
      ),
    },
    input: Schemas_ListGuardrailsRequest,
    output: Schemas_ListGuardrailsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listImportedModelsOperation = () =>
  ({
    name: "ListImportedModels",
    method: "GET",
    path: "/imported-models",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListImportedModelsRequest.mapFields(
        FxStruct_pick([
          "nameContains",
          "maxResults",
          "nextToken",
          "sortOrder",
          "creationTimeAfter",
          "sortBy",
          "creationTimeBefore",
        ]),
      ),
    },
    input: Schemas_ListImportedModelsRequest,
    output: Schemas_ListImportedModelsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listInferenceProfilesOperation = () =>
  ({
    name: "ListInferenceProfiles",
    method: "GET",
    path: "/inference-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInferenceProfilesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "typeEquals"]),
      ).pipe(
        FxSchema_encodeKeys({
          typeEquals: "type",
        }),
      ),
    },
    input: Schemas_ListInferenceProfilesRequest,
    output: Schemas_ListInferenceProfilesResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listMarketplaceModelEndpointsOperation = () =>
  ({
    name: "ListMarketplaceModelEndpoints",
    method: "GET",
    path: "/marketplace-model/endpoints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMarketplaceModelEndpointsRequest.mapFields(
        FxStruct_pick(["modelSourceEquals", "maxResults", "nextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          modelSourceEquals: "modelSourceIdentifier",
        }),
      ),
    },
    input: Schemas_ListMarketplaceModelEndpointsRequest,
    output: Schemas_ListMarketplaceModelEndpointsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listModelCopyJobsOperation = () =>
  ({
    name: "ListModelCopyJobs",
    method: "GET",
    path: "/model-copy-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListModelCopyJobsRequest.mapFields(
        FxStruct_pick([
          "sourceModelArnEquals",
          "sourceAccountEquals",
          "statusEquals",
          "maxResults",
          "nextToken",
          "sortOrder",
          "creationTimeAfter",
          "targetModelNameContains",
          "sortBy",
          "creationTimeBefore",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          targetModelNameContains: "outputModelNameContains",
        }),
      ),
    },
    input: Schemas_ListModelCopyJobsRequest,
    output: Schemas_ListModelCopyJobsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listModelCustomizationJobsOperation = () =>
  ({
    name: "ListModelCustomizationJobs",
    method: "GET",
    path: "/model-customization-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListModelCustomizationJobsRequest.mapFields(
        FxStruct_pick([
          "nameContains",
          "statusEquals",
          "maxResults",
          "nextToken",
          "sortOrder",
          "creationTimeAfter",
          "sortBy",
          "creationTimeBefore",
        ]),
      ),
    },
    input: Schemas_ListModelCustomizationJobsRequest,
    output: Schemas_ListModelCustomizationJobsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listModelImportJobsOperation = () =>
  ({
    name: "ListModelImportJobs",
    method: "GET",
    path: "/model-import-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListModelImportJobsRequest.mapFields(
        FxStruct_pick([
          "nameContains",
          "statusEquals",
          "maxResults",
          "nextToken",
          "sortOrder",
          "creationTimeAfter",
          "sortBy",
          "creationTimeBefore",
        ]),
      ),
    },
    input: Schemas_ListModelImportJobsRequest,
    output: Schemas_ListModelImportJobsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listModelInvocationJobsOperation = () =>
  ({
    name: "ListModelInvocationJobs",
    method: "GET",
    path: "/model-invocation-jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListModelInvocationJobsRequest.mapFields(
        FxStruct_pick([
          "nameContains",
          "submitTimeAfter",
          "statusEquals",
          "maxResults",
          "nextToken",
          "sortOrder",
          "submitTimeBefore",
          "sortBy",
        ]),
      ),
    },
    input: Schemas_ListModelInvocationJobsRequest,
    output: Schemas_ListModelInvocationJobsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listPromptRoutersOperation = () =>
  ({
    name: "ListPromptRouters",
    method: "GET",
    path: "/prompt-routers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPromptRoutersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "type"]),
      ),
    },
    input: Schemas_ListPromptRoutersRequest,
    output: Schemas_ListPromptRoutersResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listProvisionedModelThroughputsOperation = () =>
  ({
    name: "ListProvisionedModelThroughputs",
    method: "GET",
    path: "/provisioned-model-throughputs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProvisionedModelThroughputsRequest.mapFields(
        FxStruct_pick([
          "nameContains",
          "statusEquals",
          "maxResults",
          "nextToken",
          "sortOrder",
          "creationTimeAfter",
          "modelArnEquals",
          "sortBy",
          "creationTimeBefore",
        ]),
      ),
    },
    input: Schemas_ListProvisionedModelThroughputsRequest,
    output: Schemas_ListProvisionedModelThroughputsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/listTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putAccountDataRetentionOperation = () =>
  ({
    name: "PutAccountDataRetention",
    method: "PUT",
    path: "/data-retention",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutAccountDataRetentionRequest.mapFields(
        FxStruct_pick(["mode"]),
      ),
    },
    input: Schemas_PutAccountDataRetentionRequest,
    output: Schemas_PutAccountDataRetentionResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putEnforcedGuardrailConfigurationOperation = () =>
  ({
    name: "PutEnforcedGuardrailConfiguration",
    method: "PUT",
    path: "/enforcedGuardrailsConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutEnforcedGuardrailConfigurationRequest.mapFields(
        FxStruct_pick(["configId", "guardrailInferenceConfig"]),
      ),
    },
    input: Schemas_PutEnforcedGuardrailConfigurationRequest,
    output: Schemas_PutEnforcedGuardrailConfigurationResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putModelInvocationLoggingConfigurationOperation = () =>
  ({
    name: "PutModelInvocationLoggingConfiguration",
    method: "PUT",
    path: "/logging/modelinvocations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutModelInvocationLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["loggingConfig"]),
      ),
    },
    input: Schemas_PutModelInvocationLoggingConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/resource-policy",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourcePolicy", "resourceArn"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putUseCaseForModelAccessOperation = () =>
  ({
    name: "PutUseCaseForModelAccess",
    method: "POST",
    path: "/use-case-for-model-access",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_PutUseCaseForModelAccessRequest.mapFields(
        FxStruct_pick(["formData"]),
      ),
    },
    input: Schemas_PutUseCaseForModelAccessRequest,
    output: HttpApiSchema_Empty(201),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const registerMarketplaceModelEndpointOperation = () =>
  ({
    name: "RegisterMarketplaceModelEndpoint",
    method: "POST",
    path: "/marketplace-model/endpoints/:endpointIdentifier/registration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegisterMarketplaceModelEndpointRequest.mapFields(
        FxStruct_pick(["endpointIdentifier"]),
      ),
      payload: Schemas_RegisterMarketplaceModelEndpointRequest.mapFields(
        FxStruct_pick(["modelSourceIdentifier"]),
      ),
    },
    input: Schemas_RegisterMarketplaceModelEndpointRequest,
    output: Schemas_RegisterMarketplaceModelEndpointResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceUnavailableException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const startAutomatedReasoningPolicyBuildWorkflowOperation = () =>
  ({
    name: "StartAutomatedReasoningPolicyBuildWorkflow",
    method: "POST",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowType/start",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_StartAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
          FxStruct_pick(["policyArn", "buildWorkflowType"]),
        ),
      headers:
        Schemas_StartAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
          FxStruct_pick(["clientRequestToken"]),
        ).pipe(
          FxSchema_encodeKeys({
            clientRequestToken: "x-amz-client-token",
          }),
        ),
      payload: Schemas_StartAutomatedReasoningPolicyBuildWorkflowRequest.pipe(
        FxSchema_encodeTo(
          awsJsonPayloadText(
            Schemas_StartAutomatedReasoningPolicyBuildWorkflowRequest.fields
              .sourceContent,
          ),
          {
            encode: FxSchemaGetter_transform((value) => value.sourceContent),
            decode: FxSchemaGetter_forbidden(() => "Request encoder only"),
          },
        ),
        HttpApiSchema_asText({
          contentType: "application/json",
        }),
      ),
    },
    input: Schemas_StartAutomatedReasoningPolicyBuildWorkflowRequest,
    output: Schemas_StartAutomatedReasoningPolicyBuildWorkflowResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceInUseException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const startAutomatedReasoningPolicyTestWorkflowOperation = () =>
  ({
    name: "StartAutomatedReasoningPolicyTestWorkflow",
    method: "POST",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId/test-workflows",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_StartAutomatedReasoningPolicyTestWorkflowRequest.mapFields(
          FxStruct_pick(["policyArn", "buildWorkflowId"]),
        ),
      payload:
        Schemas_StartAutomatedReasoningPolicyTestWorkflowRequest.mapFields(
          FxStruct_pick(["clientRequestToken", "testCaseIds"]),
        ),
    },
    input: Schemas_StartAutomatedReasoningPolicyTestWorkflowRequest,
    output: Schemas_StartAutomatedReasoningPolicyTestWorkflowResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceInUseException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const stopAdvancedPromptOptimizationJobOperation = () =>
  ({
    name: "StopAdvancedPromptOptimizationJob",
    method: "POST",
    path: "/advanced-prompt-optimization-jobs/:jobIdentifier/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopAdvancedPromptOptimizationJobRequest.mapFields(
        FxStruct_pick(["jobIdentifier"]),
      ),
    },
    input: Schemas_StopAdvancedPromptOptimizationJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const stopEvaluationJobOperation = () =>
  ({
    name: "StopEvaluationJob",
    method: "POST",
    path: "/evaluation-job/:jobIdentifier/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopEvaluationJobRequest.mapFields(
        FxStruct_pick(["jobIdentifier"]),
      ),
    },
    input: Schemas_StopEvaluationJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const stopModelCustomizationJobOperation = () =>
  ({
    name: "StopModelCustomizationJob",
    method: "POST",
    path: "/model-customization-jobs/:jobIdentifier/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopModelCustomizationJobRequest.mapFields(
        FxStruct_pick(["jobIdentifier"]),
      ),
    },
    input: Schemas_StopModelCustomizationJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const stopModelInvocationJobOperation = () =>
  ({
    name: "StopModelInvocationJob",
    method: "POST",
    path: "/model-invocation-job/:jobIdentifier/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopModelInvocationJobRequest.mapFields(
        FxStruct_pick(["jobIdentifier"]),
      ),
    },
    input: Schemas_StopModelInvocationJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceARN", "tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["tagKeys", "resourceARN"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const updateAutomatedReasoningPolicyOperation = () =>
  ({
    name: "UpdateAutomatedReasoningPolicy",
    method: "PATCH",
    path: "/automated-reasoning-policies/:policyArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAutomatedReasoningPolicyRequest.mapFields(
        FxStruct_pick(["policyArn"]),
      ),
      payload: Schemas_UpdateAutomatedReasoningPolicyRequest.mapFields(
        FxStruct_pick(["name", "description", "policyDefinition"]),
      ),
    },
    input: Schemas_UpdateAutomatedReasoningPolicyRequest,
    output: Schemas_UpdateAutomatedReasoningPolicyResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
      bedrockErrorValidationException,
    ],
  }) as const;

const updateAutomatedReasoningPolicyAnnotationsOperation = () =>
  ({
    name: "UpdateAutomatedReasoningPolicyAnnotations",
    method: "PATCH",
    path: "/automated-reasoning-policies/:policyArn/build-workflows/:buildWorkflowId/annotations",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_UpdateAutomatedReasoningPolicyAnnotationsRequest.mapFields(
          FxStruct_pick(["policyArn", "buildWorkflowId"]),
        ),
      payload:
        Schemas_UpdateAutomatedReasoningPolicyAnnotationsRequest.mapFields(
          FxStruct_pick(["lastUpdatedAnnotationSetHash", "annotations"]),
        ),
    },
    input: Schemas_UpdateAutomatedReasoningPolicyAnnotationsRequest,
    output: Schemas_UpdateAutomatedReasoningPolicyAnnotationsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const updateAutomatedReasoningPolicyTestCaseOperation = () =>
  ({
    name: "UpdateAutomatedReasoningPolicyTestCase",
    method: "PATCH",
    path: "/automated-reasoning-policies/:policyArn/test-cases/:testCaseId",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAutomatedReasoningPolicyTestCaseRequest.mapFields(
        FxStruct_pick(["policyArn", "testCaseId"]),
      ),
      payload: Schemas_UpdateAutomatedReasoningPolicyTestCaseRequest.mapFields(
        FxStruct_pick([
          "queryContent",
          "clientRequestToken",
          "guardContent",
          "lastUpdatedAt",
          "confidenceThreshold",
          "expectedAggregatedFindingsResult",
        ]),
      ),
    },
    input: Schemas_UpdateAutomatedReasoningPolicyTestCaseRequest,
    output: Schemas_UpdateAutomatedReasoningPolicyTestCaseResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceInUseException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const updateCustomModelDeploymentOperation = () =>
  ({
    name: "UpdateCustomModelDeployment",
    method: "PATCH",
    path: "/model-customization/custom-model-deployments/:customModelDeploymentIdentifier",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateCustomModelDeploymentRequest.mapFields(
        FxStruct_pick(["customModelDeploymentIdentifier"]),
      ),
      payload: Schemas_UpdateCustomModelDeploymentRequest.mapFields(
        FxStruct_pick(["modelArn"]),
      ),
    },
    input: Schemas_UpdateCustomModelDeploymentRequest,
    output: Schemas_UpdateCustomModelDeploymentResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const updateGuardrailOperation = () =>
  ({
    name: "UpdateGuardrail",
    method: "PUT",
    path: "/guardrails/:guardrailIdentifier",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateGuardrailRequest.mapFields(
        FxStruct_pick(["guardrailIdentifier"]),
      ),
      payload: Schemas_UpdateGuardrailRequest.mapFields(
        FxStruct_pick([
          "blockedOutputsMessaging",
          "description",
          "blockedInputMessaging",
          "crossRegionConfig",
          "sensitiveInformationPolicyConfig",
          "contentPolicyConfig",
          "automatedReasoningPolicyConfig",
          "wordPolicyConfig",
          "name",
          "kmsKeyId",
          "topicPolicyConfig",
          "contextualGroundingPolicyConfig",
        ]),
      ),
    },
    input: Schemas_UpdateGuardrailRequest,
    output: Schemas_UpdateGuardrailResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const updateMarketplaceModelEndpointOperation = () =>
  ({
    name: "UpdateMarketplaceModelEndpoint",
    method: "PATCH",
    path: "/marketplace-model/endpoints/:endpointArn",
    idempotencyTokens: ["clientRequestToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMarketplaceModelEndpointRequest.mapFields(
        FxStruct_pick(["endpointArn"]),
      ),
      payload: Schemas_UpdateMarketplaceModelEndpointRequest.mapFields(
        FxStruct_pick(["clientRequestToken", "endpointConfig"]),
      ),
    },
    input: Schemas_UpdateMarketplaceModelEndpointRequest,
    output: Schemas_UpdateMarketplaceModelEndpointResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const updateProvisionedModelThroughputOperation = () =>
  ({
    name: "UpdateProvisionedModelThroughput",
    method: "PATCH",
    path: "/provisioned-model-throughput/:provisionedModelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProvisionedModelThroughputRequest.mapFields(
        FxStruct_pick(["provisionedModelId"]),
      ),
      payload: Schemas_UpdateProvisionedModelThroughputRequest.mapFields(
        FxStruct_pick(["desiredProvisionedModelName", "desiredModelId"]),
      ),
    },
    input: Schemas_UpdateProvisionedModelThroughputRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

/** Deletes one or more advanced prompt optimization jobs. */
export const makeBatchDeleteAdvancedPromptOptimizationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      batchDeleteAdvancedPromptOptimizationJobOperation(),
    ),
  );

/** Deletes a batch of evaluation jobs. An evaluation job can only be deleted if it has following status FAILED, COMPLETED, and STOPPED. You can request up to 25 model evaluation jobs be deleted in a single request. */
export const makeBatchDeleteEvaluationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(batchDeleteEvaluationJobOperation()),
  );

/** Cancels a running Automated Reasoning policy build workflow. This stops the policy generation process and prevents further processing of the source documents. Success means AWS accepted the request. */
export const makeCancelAutomatedReasoningPolicyBuildWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      cancelAutomatedReasoningPolicyBuildWorkflowOperation(),
    ),
  );

/** Creates an advanced prompt optimization job. The job optimizes your prompt templates for specific models using your evaluation dataset and criteria. */
export const makeCreateAdvancedPromptOptimizationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createAdvancedPromptOptimizationJobOperation(),
    ),
  );

/** Creates an Automated Reasoning policy for Amazon Bedrock Guardrails. Automated Reasoning policies use mathematical techniques to detect hallucinations, suggest corrections, and highlight unstated assumptions in the responses of your GenAI application. */
export const makeCreateAutomatedReasoningPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createAutomatedReasoningPolicyOperation(),
    ),
  );

/** Creates a test for an Automated Reasoning policy. Tests validate that your policy works as expected by providing sample inputs and expected outcomes. Use tests to verify policy behavior before deploying to production. */
export const makeCreateAutomatedReasoningPolicyTestCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createAutomatedReasoningPolicyTestCaseOperation(),
    ),
  );

/** Creates a new version of an existing Automated Reasoning policy. This allows you to iterate on your policy rules while maintaining previous versions for rollback or comparison purposes. */
export const makeCreateAutomatedReasoningPolicyVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createAutomatedReasoningPolicyVersionOperation(),
    ),
  );

/** Creates a new custom model in Amazon Bedrock. After the model is active, you can use it for inference. */
export const makeCreateCustomModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createCustomModelOperation()),
  );

/** Deploys a custom model for on-demand inference in Amazon Bedrock. After you deploy your custom model, you use the deployment's Amazon Resource Name (ARN) as the modelId parameter when you submit prompts and generate responses with model inference. */
export const makeCreateCustomModelDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createCustomModelDeploymentOperation()),
  );

/** Creates an evaluation job. */
export const makeCreateEvaluationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createEvaluationJobOperation()),
  );

/** Request a model access agreement for the specified model. */
export const makeCreateFoundationModelAgreement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createFoundationModelAgreementOperation(),
    ),
  );

/** Creates a guardrail to block topics and to implement safeguards for your generative AI applications. */
export const makeCreateGuardrail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createGuardrailOperation()),
  );

/** Creates a version of the guardrail. Use this API to create a snapshot of the guardrail when you are satisfied with a configuration, or to compare the configuration with another version. */
export const makeCreateGuardrailVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createGuardrailVersionOperation()),
  );

/** Creates an application inference profile to track metrics and costs when invoking a model. To create an application inference profile for a foundation model in one region, specify the ARN of the model in that region. To create an application inference profile for a foundation model across multiple regions, specify the ARN of the system-defined inference profile that contains the regions that you want to route requests to. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. */
export const makeCreateInferenceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createInferenceProfileOperation()),
  );

/** Creates an endpoint for a model from Amazon Bedrock Marketplace. The endpoint is hosted by Amazon SageMaker. */
export const makeCreateMarketplaceModelEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createMarketplaceModelEndpointOperation(),
    ),
  );

/** Copies a model to another region so that it can be used there. For more information, see Copy models to be used in other regions in the Amazon Bedrock User Guide. */
export const makeCreateModelCopyJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createModelCopyJobOperation()),
  );

/** Creates a fine-tuning job to customize a base model. */
export const makeCreateModelCustomizationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createModelCustomizationJobOperation()),
  );

/** Creates a model import job to import model that you have customized in other environments, such as Amazon SageMaker. For more information, see Import a customized model */
export const makeCreateModelImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createModelImportJobOperation()),
  );

/** Creates a batch inference job to invoke a model on multiple prompts. Format your data according to Format your inference data and upload it to an Amazon S3 bucket. For more information, see Process multiple prompts with batch inference. */
export const makeCreateModelInvocationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createModelInvocationJobOperation()),
  );

/** Creates a prompt router that manages the routing of requests between multiple foundation models based on the routing criteria. */
export const makeCreatePromptRouter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createPromptRouterOperation()),
  );

/** Creates dedicated throughput for a base or custom model with the model units and for the duration that you specify. For pricing details, see Amazon Bedrock Pricing. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. */
export const makeCreateProvisionedModelThroughput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createProvisionedModelThroughputOperation(),
    ),
  );

/** Deletes an Automated Reasoning policy or policy version. This operation is idempotent. If you delete a policy more than once, each call succeeds. Deleting a policy removes it permanently and cannot be undone. Success means AWS accepted the request. */
export const makeDeleteAutomatedReasoningPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteAutomatedReasoningPolicyOperation(),
    ),
  );

/** Deletes an Automated Reasoning policy build workflow and its associated artifacts. This permanently removes the workflow history and any generated assets. Success means AWS accepted the request. */
export const makeDeleteAutomatedReasoningPolicyBuildWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteAutomatedReasoningPolicyBuildWorkflowOperation(),
    ),
  );

/** Deletes an Automated Reasoning policy test. This operation is idempotent; if you delete a test more than once, each call succeeds. Success means AWS accepted the request. */
export const makeDeleteAutomatedReasoningPolicyTestCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteAutomatedReasoningPolicyTestCaseOperation(),
    ),
  );

/** Deletes a custom model that you created earlier. For more information, see Custom models in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeDeleteCustomModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteCustomModelOperation()),
  );

/** Deletes a custom model deployment. This operation stops the deployment and removes it from your account. After deletion, the deployment ARN can no longer be used for inference requests. Success means AWS accepted the request. */
export const makeDeleteCustomModelDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteCustomModelDeploymentOperation()),
  );

/** Deletes the account-level enforced guardrail configuration. Success means AWS accepted the request. */
export const makeDeleteEnforcedGuardrailConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteEnforcedGuardrailConfigurationOperation(),
    ),
  );

/** Delete the model access agreement for the specified model. Success means AWS accepted the request. */
export const makeDeleteFoundationModelAgreement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteFoundationModelAgreementOperation(),
    ),
  );

/** Deletes a guardrail. Success means AWS accepted the request. */
export const makeDeleteGuardrail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteGuardrailOperation()),
  );

/** Deletes a custom model that you imported earlier. For more information, see Import a customized model in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeDeleteImportedModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteImportedModelOperation()),
  );

/** Deletes an application inference profile. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeDeleteInferenceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteInferenceProfileOperation()),
  );

/** Deletes an endpoint for a model from Amazon Bedrock Marketplace. Success means AWS accepted the request. */
export const makeDeleteMarketplaceModelEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteMarketplaceModelEndpointOperation(),
    ),
  );

/** Delete the invocation logging. Success means AWS accepted the request. */
export const makeDeleteModelInvocationLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteModelInvocationLoggingConfigurationOperation(),
    ),
  );

/** Deletes a specified prompt router. This action cannot be undone. Success means AWS accepted the request. */
export const makeDeletePromptRouter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deletePromptRouterOperation()),
  );

/** Deletes a Provisioned Throughput. You can't delete a Provisioned Throughput before the commitment term is over. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeDeleteProvisionedModelThroughput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteProvisionedModelThroughputOperation(),
    ),
  );

/** Deletes a previously created Bedrock resource policy. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteResourcePolicyOperation()),
  );

/** Deregisters an endpoint for a model from Amazon Bedrock Marketplace. This operation removes the endpoint's association with Amazon Bedrock but does not delete the underlying Amazon SageMaker endpoint. Success means AWS accepted the request. */
export const makeDeregisterMarketplaceModelEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deregisterMarketplaceModelEndpointOperation(),
    ),
  );

/** Exports the policy definition for an Automated Reasoning policy version. Returns the complete policy definition including rules, variables, and custom variable types in a structured format. */
export const makeExportAutomatedReasoningPolicyVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      exportAutomatedReasoningPolicyVersionOperation(),
    ),
  );

/** Returns the account-wide data retention mode for Amazon Bedrock. */
export const makeGetAccountDataRetention = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getAccountDataRetentionOperation()),
  );

/** Gets information about an advanced prompt optimization job. */
export const makeGetAdvancedPromptOptimizationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAdvancedPromptOptimizationJobOperation(),
    ),
  );

/** Retrieves details about an Automated Reasoning policy or policy version. Returns information including the policy definition, metadata, and timestamps. */
export const makeGetAutomatedReasoningPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getAutomatedReasoningPolicyOperation()),
  );

/** Retrieves the current annotations for an Automated Reasoning policy build workflow. Annotations contain corrections to the rules, variables and types to be applied to the policy. */
export const makeGetAutomatedReasoningPolicyAnnotations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyAnnotationsOperation(),
    ),
  );

/** Retrieves detailed information about an Automated Reasoning policy build workflow, including its status, configuration, and metadata. */
export const makeGetAutomatedReasoningPolicyBuildWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyBuildWorkflowOperation(),
    ),
  );

/** Retrieves the resulting assets from a completed Automated Reasoning policy build workflow, including build logs, quality reports, and generated policy artifacts. */
export const makeGetAutomatedReasoningPolicyBuildWorkflowResultAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyBuildWorkflowResultAssetsOperation(),
    ),
  );

/** Retrieves the next test scenario for validating an Automated Reasoning policy. This is used during the interactive policy refinement process to test policy behavior. */
export const makeGetAutomatedReasoningPolicyNextScenario = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyNextScenarioOperation(),
    ),
  );

/** Retrieves details about a specific Automated Reasoning policy test. */
export const makeGetAutomatedReasoningPolicyTestCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyTestCaseOperation(),
    ),
  );

/** Retrieves the test result for a specific Automated Reasoning policy test. Returns detailed validation findings and execution status. */
export const makeGetAutomatedReasoningPolicyTestResult = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyTestResultOperation(),
    ),
  );

/** Get the properties associated with a Amazon Bedrock custom model that you have created. For more information, see Custom models in the Amazon Bedrock User Guide. */
export const makeGetCustomModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getCustomModelOperation()),
  );

/** Retrieves information about a custom model deployment, including its status, configuration, and metadata. Use this operation to monitor the deployment status and retrieve details needed for inference requests. */
export const makeGetCustomModelDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getCustomModelDeploymentOperation()),
  );

/** Gets information about an evaluation job, such as the status of the job. */
export const makeGetEvaluationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getEvaluationJobOperation()),
  );

/** Get details about a Amazon Bedrock foundation model. */
export const makeGetFoundationModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getFoundationModelOperation()),
  );

/** Get information about the Foundation model availability. */
export const makeGetFoundationModelAvailability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getFoundationModelAvailabilityOperation(),
    ),
  );

/** Gets details about a guardrail. If you don't specify a version, the response returns details for the DRAFT version. */
export const makeGetGuardrail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getGuardrailOperation()),
  );

/** Gets properties associated with a customized model you imported. */
export const makeGetImportedModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getImportedModelOperation()),
  );

/** Gets information about an inference profile. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. */
export const makeGetInferenceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getInferenceProfileOperation()),
  );

/** Retrieves details about a specific endpoint for a model from Amazon Bedrock Marketplace. */
export const makeGetMarketplaceModelEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getMarketplaceModelEndpointOperation()),
  );

/** Retrieves information about a model copy job. For more information, see Copy models to be used in other regions in the Amazon Bedrock User Guide. */
export const makeGetModelCopyJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getModelCopyJobOperation()),
  );

/** Retrieves the properties associated with a model-customization job, including the status of the job. For more information, see Custom models in the Amazon Bedrock User Guide. */
export const makeGetModelCustomizationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getModelCustomizationJobOperation()),
  );

/** Retrieves the properties associated with import model job, including the status of the job. For more information, see Import a customized model in the Amazon Bedrock User Guide. */
export const makeGetModelImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getModelImportJobOperation()),
  );

/** Gets details about a batch inference job. For more information, see Monitor batch inference jobs */
export const makeGetModelInvocationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getModelInvocationJobOperation()),
  );

/** Get the current configuration values for model invocation logging. */
export const makeGetModelInvocationLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getModelInvocationLoggingConfigurationOperation(),
    ),
  );

/** Retrieves details about a prompt router. */
export const makeGetPromptRouter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getPromptRouterOperation()),
  );

/** Returns details for a Provisioned Throughput. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. */
export const makeGetProvisionedModelThroughput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getProvisionedModelThroughputOperation()),
  );

/** Gets the resource policy document for a Bedrock resource */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getResourcePolicyOperation()),
  );

/** Get usecase for model access. */
export const makeGetUseCaseForModelAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getUseCaseForModelAccessOperation()),
  );

/** Lists the advanced prompt optimization jobs in your account. This call returns one page. Use listAdvancedPromptOptimizationJobsPages to read subsequent pages. */
export const makeListAdvancedPromptOptimizationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAdvancedPromptOptimizationJobsOperation(),
    ),
  );

/** Lists all Automated Reasoning policies in your account, with optional filtering by policy ARN. This helps you manage and discover existing policies. This call returns one page. Use listAutomatedReasoningPoliciesPages to read subsequent pages. */
export const makeListAutomatedReasoningPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAutomatedReasoningPoliciesOperation(),
    ),
  );

/** Lists all build workflows for an Automated Reasoning policy, showing the history of policy creation and modification attempts. This call returns one page. Use listAutomatedReasoningPolicyBuildWorkflowsPages to read subsequent pages. */
export const makeListAutomatedReasoningPolicyBuildWorkflows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAutomatedReasoningPolicyBuildWorkflowsOperation(),
    ),
  );

/** Lists tests for an Automated Reasoning policy. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listAutomatedReasoningPolicyTestCasesPages to read subsequent pages. */
export const makeListAutomatedReasoningPolicyTestCases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAutomatedReasoningPolicyTestCasesOperation(),
    ),
  );

/** Lists test results for an Automated Reasoning policy, showing how the policy performed against various test scenarios and validation checks. This call returns one page. Use listAutomatedReasoningPolicyTestResultsPages to read subsequent pages. */
export const makeListAutomatedReasoningPolicyTestResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAutomatedReasoningPolicyTestResultsOperation(),
    ),
  );

/** Lists custom model deployments in your account. You can filter the results by creation time, name, status, and associated model. Use this operation to manage and monitor your custom model deployments. This call returns one page. Use listCustomModelDeploymentsPages to read subsequent pages. */
export const makeListCustomModelDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listCustomModelDeploymentsOperation()),
  );

/** Returns a list of the custom models that you have created with the CreateModelCustomizationJob operation. This call returns one page. Use listCustomModelsPages to read subsequent pages. */
export const makeListCustomModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listCustomModelsOperation()),
  );

/** Lists the account-level enforced guardrail configurations. This call returns one page. Use listEnforcedGuardrailsConfigurationPages to read subsequent pages. */
export const makeListEnforcedGuardrailsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listEnforcedGuardrailsConfigurationOperation(),
    ),
  );

/** Lists all existing evaluation jobs. This call returns one page. Use listEvaluationJobsPages to read subsequent pages. */
export const makeListEvaluationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listEvaluationJobsOperation()),
  );

/** Get the offers associated with the specified model. */
export const makeListFoundationModelAgreementOffers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listFoundationModelAgreementOffersOperation(),
    ),
  );

/** Lists Amazon Bedrock foundation models that you can use. You can filter the results with the request parameters. For more information, see Foundation models in the Amazon Bedrock User Guide. */
export const makeListFoundationModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listFoundationModelsOperation()),
  );

/** Lists details about all the guardrails in an account. To list the DRAFT version of all your guardrails, don't specify the guardrailIdentifier field. To list all versions of a guardrail, specify the ARN of the guardrail in the guardrailIdentifier field. This call returns one page. Use listGuardrailsPages to read subsequent pages. */
export const makeListGuardrails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listGuardrailsOperation()),
  );

/** Returns a list of models you've imported. You can filter the results to return based on one or more criteria. For more information, see Import a customized model in the Amazon Bedrock User Guide. This call returns one page. Use listImportedModelsPages to read subsequent pages. */
export const makeListImportedModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listImportedModelsOperation()),
  );

/** Returns a list of inference profiles that you can use. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. This call returns one page. Use listInferenceProfilesPages to read subsequent pages. */
export const makeListInferenceProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listInferenceProfilesOperation()),
  );

/** Lists the endpoints for models from Amazon Bedrock Marketplace in your Amazon Web Services account. This call returns one page. Use listMarketplaceModelEndpointsPages to read subsequent pages. */
export const makeListMarketplaceModelEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listMarketplaceModelEndpointsOperation()),
  );

/** Returns a list of model copy jobs that you have submitted. You can filter the jobs to return based on one or more criteria. For more information, see Copy models to be used in other regions in the Amazon Bedrock User Guide. This call returns one page. Use listModelCopyJobsPages to read subsequent pages. */
export const makeListModelCopyJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listModelCopyJobsOperation()),
  );

/** Returns a list of model customization jobs that you have submitted. You can filter the jobs to return based on one or more criteria. This call returns one page. Use listModelCustomizationJobsPages to read subsequent pages. */
export const makeListModelCustomizationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listModelCustomizationJobsOperation()),
  );

/** Returns a list of import jobs you've submitted. You can filter the results to return based on one or more criteria. For more information, see Import a customized model in the Amazon Bedrock User Guide. This call returns one page. Use listModelImportJobsPages to read subsequent pages. */
export const makeListModelImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listModelImportJobsOperation()),
  );

/** Lists all batch inference jobs in the account. For more information, see View details about a batch inference job. This call returns one page. Use listModelInvocationJobsPages to read subsequent pages. */
export const makeListModelInvocationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listModelInvocationJobsOperation()),
  );

/** Retrieves a list of prompt routers. This call returns one page. Use listPromptRoutersPages to read subsequent pages. */
export const makeListPromptRouters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listPromptRoutersOperation()),
  );

/** Lists the Provisioned Throughputs in the account. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. This call returns one page. Use listProvisionedModelThroughputsPages to read subsequent pages. */
export const makeListProvisionedModelThroughputs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listProvisionedModelThroughputsOperation(),
    ),
  );

/** List the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listTagsForResourceOperation()),
  );

/** Sets the account-wide data retention mode for Amazon Bedrock. */
export const makePutAccountDataRetention = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(putAccountDataRetentionOperation()),
  );

/** Sets the account-level enforced guardrail configuration. */
export const makePutEnforcedGuardrailConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putEnforcedGuardrailConfigurationOperation(),
    ),
  );

/** Set the configuration values for model invocation logging. Success means AWS accepted the request. */
export const makePutModelInvocationLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putModelInvocationLoggingConfigurationOperation(),
    ),
  );

/** Adds a resource policy for a Bedrock resource. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(putResourcePolicyOperation()),
  );

/** Put usecase for model access. Success means AWS accepted the request. */
export const makePutUseCaseForModelAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(putUseCaseForModelAccessOperation()),
  );

/** Registers an existing Amazon SageMaker endpoint with Amazon Bedrock Marketplace, allowing it to be used with Amazon Bedrock APIs. */
export const makeRegisterMarketplaceModelEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      registerMarketplaceModelEndpointOperation(),
    ),
  );

/** Starts a new build workflow for an Automated Reasoning policy. This initiates the process of analyzing source documents and generating policy rules, variables, and types. */
export const makeStartAutomatedReasoningPolicyBuildWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      startAutomatedReasoningPolicyBuildWorkflowOperation(),
    ),
  );

/** Initiates a test workflow to validate Automated Reasoning policy tests. The workflow executes the specified tests against the policy and generates validation results. */
export const makeStartAutomatedReasoningPolicyTestWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      startAutomatedReasoningPolicyTestWorkflowOperation(),
    ),
  );

/** Stops an advanced prompt optimization job that is in progress. Success means AWS accepted the request. */
export const makeStopAdvancedPromptOptimizationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      stopAdvancedPromptOptimizationJobOperation(),
    ),
  );

/** Stops an evaluation job that is current being created or running. Success means AWS accepted the request. */
export const makeStopEvaluationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(stopEvaluationJobOperation()),
  );

/** Stops an active model customization job. For more information, see Custom models in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeStopModelCustomizationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(stopModelCustomizationJobOperation()),
  );

/** Stops a batch inference job. You're only charged for tokens that were already processed. For more information, see Stop a batch inference job. Success means AWS accepted the request. */
export const makeStopModelInvocationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(stopModelInvocationJobOperation()),
  );

/** Associate tags with a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(tagResourceOperation()),
  );

/** Remove one or more tags from a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(untagResourceOperation()),
  );

/** Updates an existing Automated Reasoning policy with new rules, variables, or configuration. This creates a new version of the policy while preserving the previous version. */
export const makeUpdateAutomatedReasoningPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateAutomatedReasoningPolicyOperation(),
    ),
  );

/** Updates the annotations for an Automated Reasoning policy build workflow. This allows you to modify extracted rules, variables, and types before finalizing the policy. */
export const makeUpdateAutomatedReasoningPolicyAnnotations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateAutomatedReasoningPolicyAnnotationsOperation(),
    ),
  );

/** Updates an existing Automated Reasoning policy test. You can modify the content, query, expected result, and confidence threshold. */
export const makeUpdateAutomatedReasoningPolicyTestCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateAutomatedReasoningPolicyTestCaseOperation(),
    ),
  );

/** Updates a custom model deployment with a new custom model. This allows you to deploy updated models without creating new deployment endpoints. */
export const makeUpdateCustomModelDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(updateCustomModelDeploymentOperation()),
  );

/** Updates a guardrail with the values you specify. */
export const makeUpdateGuardrail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(updateGuardrailOperation()),
  );

/** Updates the configuration of an existing endpoint for a model from Amazon Bedrock Marketplace. */
export const makeUpdateMarketplaceModelEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateMarketplaceModelEndpointOperation(),
    ),
  );

/** Updates the name or associated model for a Provisioned Throughput. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeUpdateProvisionedModelThroughput = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateProvisionedModelThroughputOperation(),
    ),
  );

/** The makeBedrockClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bedrockService);
    const bindOperationPages = aws.bindOperationPages(bedrockService);
    const listAdvancedPromptOptimizationJobsOperationDefinition =
      listAdvancedPromptOptimizationJobsOperation();
    const listAutomatedReasoningPoliciesOperationDefinition =
      listAutomatedReasoningPoliciesOperation();
    const listAutomatedReasoningPolicyBuildWorkflowsOperationDefinition =
      listAutomatedReasoningPolicyBuildWorkflowsOperation();
    const listAutomatedReasoningPolicyTestCasesOperationDefinition =
      listAutomatedReasoningPolicyTestCasesOperation();
    const listAutomatedReasoningPolicyTestResultsOperationDefinition =
      listAutomatedReasoningPolicyTestResultsOperation();
    const listCustomModelDeploymentsOperationDefinition =
      listCustomModelDeploymentsOperation();
    const listCustomModelsOperationDefinition = listCustomModelsOperation();
    const listEnforcedGuardrailsConfigurationOperationDefinition =
      listEnforcedGuardrailsConfigurationOperation();
    const listEvaluationJobsOperationDefinition = listEvaluationJobsOperation();
    const listGuardrailsOperationDefinition = listGuardrailsOperation();
    const listImportedModelsOperationDefinition = listImportedModelsOperation();
    const listInferenceProfilesOperationDefinition =
      listInferenceProfilesOperation();
    const listMarketplaceModelEndpointsOperationDefinition =
      listMarketplaceModelEndpointsOperation();
    const listModelCopyJobsOperationDefinition = listModelCopyJobsOperation();
    const listModelCustomizationJobsOperationDefinition =
      listModelCustomizationJobsOperation();
    const listModelImportJobsOperationDefinition =
      listModelImportJobsOperation();
    const listModelInvocationJobsOperationDefinition =
      listModelInvocationJobsOperation();
    const listPromptRoutersOperationDefinition = listPromptRoutersOperation();
    const listProvisionedModelThroughputsOperationDefinition =
      listProvisionedModelThroughputsOperation();
    return {
      /** Deletes one or more advanced prompt optimization jobs. */
      batchDeleteAdvancedPromptOptimizationJob: bindOperation(
        batchDeleteAdvancedPromptOptimizationJobOperation(),
      ),
      /** Deletes a batch of evaluation jobs. An evaluation job can only be deleted if it has following status FAILED, COMPLETED, and STOPPED. You can request up to 25 model evaluation jobs be deleted in a single request. */
      batchDeleteEvaluationJob: bindOperation(
        batchDeleteEvaluationJobOperation(),
      ),
      /** Cancels a running Automated Reasoning policy build workflow. This stops the policy generation process and prevents further processing of the source documents. Success means AWS accepted the request. */
      cancelAutomatedReasoningPolicyBuildWorkflow: bindOperation(
        cancelAutomatedReasoningPolicyBuildWorkflowOperation(),
      ),
      /** Creates an advanced prompt optimization job. The job optimizes your prompt templates for specific models using your evaluation dataset and criteria. */
      createAdvancedPromptOptimizationJob: bindOperation(
        createAdvancedPromptOptimizationJobOperation(),
      ),
      /** Creates an Automated Reasoning policy for Amazon Bedrock Guardrails. Automated Reasoning policies use mathematical techniques to detect hallucinations, suggest corrections, and highlight unstated assumptions in the responses of your GenAI application. */
      createAutomatedReasoningPolicy: bindOperation(
        createAutomatedReasoningPolicyOperation(),
      ),
      /** Creates a test for an Automated Reasoning policy. Tests validate that your policy works as expected by providing sample inputs and expected outcomes. Use tests to verify policy behavior before deploying to production. */
      createAutomatedReasoningPolicyTestCase: bindOperation(
        createAutomatedReasoningPolicyTestCaseOperation(),
      ),
      /** Creates a new version of an existing Automated Reasoning policy. This allows you to iterate on your policy rules while maintaining previous versions for rollback or comparison purposes. */
      createAutomatedReasoningPolicyVersion: bindOperation(
        createAutomatedReasoningPolicyVersionOperation(),
      ),
      /** Creates a new custom model in Amazon Bedrock. After the model is active, you can use it for inference. */
      createCustomModel: bindOperation(createCustomModelOperation()),
      /** Deploys a custom model for on-demand inference in Amazon Bedrock. After you deploy your custom model, you use the deployment's Amazon Resource Name (ARN) as the modelId parameter when you submit prompts and generate responses with model inference. */
      createCustomModelDeployment: bindOperation(
        createCustomModelDeploymentOperation(),
      ),
      /** Creates an evaluation job. */
      createEvaluationJob: bindOperation(createEvaluationJobOperation()),
      /** Request a model access agreement for the specified model. */
      createFoundationModelAgreement: bindOperation(
        createFoundationModelAgreementOperation(),
      ),
      /** Creates a guardrail to block topics and to implement safeguards for your generative AI applications. */
      createGuardrail: bindOperation(createGuardrailOperation()),
      /** Creates a version of the guardrail. Use this API to create a snapshot of the guardrail when you are satisfied with a configuration, or to compare the configuration with another version. */
      createGuardrailVersion: bindOperation(createGuardrailVersionOperation()),
      /** Creates an application inference profile to track metrics and costs when invoking a model. To create an application inference profile for a foundation model in one region, specify the ARN of the model in that region. To create an application inference profile for a foundation model across multiple regions, specify the ARN of the system-defined inference profile that contains the regions that you want to route requests to. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. */
      createInferenceProfile: bindOperation(createInferenceProfileOperation()),
      /** Creates an endpoint for a model from Amazon Bedrock Marketplace. The endpoint is hosted by Amazon SageMaker. */
      createMarketplaceModelEndpoint: bindOperation(
        createMarketplaceModelEndpointOperation(),
      ),
      /** Copies a model to another region so that it can be used there. For more information, see Copy models to be used in other regions in the Amazon Bedrock User Guide. */
      createModelCopyJob: bindOperation(createModelCopyJobOperation()),
      /** Creates a fine-tuning job to customize a base model. */
      createModelCustomizationJob: bindOperation(
        createModelCustomizationJobOperation(),
      ),
      /** Creates a model import job to import model that you have customized in other environments, such as Amazon SageMaker. For more information, see Import a customized model */
      createModelImportJob: bindOperation(createModelImportJobOperation()),
      /** Creates a batch inference job to invoke a model on multiple prompts. Format your data according to Format your inference data and upload it to an Amazon S3 bucket. For more information, see Process multiple prompts with batch inference. */
      createModelInvocationJob: bindOperation(
        createModelInvocationJobOperation(),
      ),
      /** Creates a prompt router that manages the routing of requests between multiple foundation models based on the routing criteria. */
      createPromptRouter: bindOperation(createPromptRouterOperation()),
      /** Creates dedicated throughput for a base or custom model with the model units and for the duration that you specify. For pricing details, see Amazon Bedrock Pricing. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. */
      createProvisionedModelThroughput: bindOperation(
        createProvisionedModelThroughputOperation(),
      ),
      /** Deletes an Automated Reasoning policy or policy version. This operation is idempotent. If you delete a policy more than once, each call succeeds. Deleting a policy removes it permanently and cannot be undone. Success means AWS accepted the request. */
      deleteAutomatedReasoningPolicy: bindOperation(
        deleteAutomatedReasoningPolicyOperation(),
      ),
      /** Deletes an Automated Reasoning policy build workflow and its associated artifacts. This permanently removes the workflow history and any generated assets. Success means AWS accepted the request. */
      deleteAutomatedReasoningPolicyBuildWorkflow: bindOperation(
        deleteAutomatedReasoningPolicyBuildWorkflowOperation(),
      ),
      /** Deletes an Automated Reasoning policy test. This operation is idempotent; if you delete a test more than once, each call succeeds. Success means AWS accepted the request. */
      deleteAutomatedReasoningPolicyTestCase: bindOperation(
        deleteAutomatedReasoningPolicyTestCaseOperation(),
      ),
      /** Deletes a custom model that you created earlier. For more information, see Custom models in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      deleteCustomModel: bindOperation(deleteCustomModelOperation()),
      /** Deletes a custom model deployment. This operation stops the deployment and removes it from your account. After deletion, the deployment ARN can no longer be used for inference requests. Success means AWS accepted the request. */
      deleteCustomModelDeployment: bindOperation(
        deleteCustomModelDeploymentOperation(),
      ),
      /** Deletes the account-level enforced guardrail configuration. Success means AWS accepted the request. */
      deleteEnforcedGuardrailConfiguration: bindOperation(
        deleteEnforcedGuardrailConfigurationOperation(),
      ),
      /** Delete the model access agreement for the specified model. Success means AWS accepted the request. */
      deleteFoundationModelAgreement: bindOperation(
        deleteFoundationModelAgreementOperation(),
      ),
      /** Deletes a guardrail. Success means AWS accepted the request. */
      deleteGuardrail: bindOperation(deleteGuardrailOperation()),
      /** Deletes a custom model that you imported earlier. For more information, see Import a customized model in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      deleteImportedModel: bindOperation(deleteImportedModelOperation()),
      /** Deletes an application inference profile. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      deleteInferenceProfile: bindOperation(deleteInferenceProfileOperation()),
      /** Deletes an endpoint for a model from Amazon Bedrock Marketplace. Success means AWS accepted the request. */
      deleteMarketplaceModelEndpoint: bindOperation(
        deleteMarketplaceModelEndpointOperation(),
      ),
      /** Delete the invocation logging. Success means AWS accepted the request. */
      deleteModelInvocationLoggingConfiguration: bindOperation(
        deleteModelInvocationLoggingConfigurationOperation(),
      ),
      /** Deletes a specified prompt router. This action cannot be undone. Success means AWS accepted the request. */
      deletePromptRouter: bindOperation(deletePromptRouterOperation()),
      /** Deletes a Provisioned Throughput. You can't delete a Provisioned Throughput before the commitment term is over. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      deleteProvisionedModelThroughput: bindOperation(
        deleteProvisionedModelThroughputOperation(),
      ),
      /** Deletes a previously created Bedrock resource policy. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deregisters an endpoint for a model from Amazon Bedrock Marketplace. This operation removes the endpoint's association with Amazon Bedrock but does not delete the underlying Amazon SageMaker endpoint. Success means AWS accepted the request. */
      deregisterMarketplaceModelEndpoint: bindOperation(
        deregisterMarketplaceModelEndpointOperation(),
      ),
      /** Exports the policy definition for an Automated Reasoning policy version. Returns the complete policy definition including rules, variables, and custom variable types in a structured format. */
      exportAutomatedReasoningPolicyVersion: bindOperation(
        exportAutomatedReasoningPolicyVersionOperation(),
      ),
      /** Returns the account-wide data retention mode for Amazon Bedrock. */
      getAccountDataRetention: bindOperation(
        getAccountDataRetentionOperation(),
      ),
      /** Gets information about an advanced prompt optimization job. */
      getAdvancedPromptOptimizationJob: bindOperation(
        getAdvancedPromptOptimizationJobOperation(),
      ),
      /** Retrieves details about an Automated Reasoning policy or policy version. Returns information including the policy definition, metadata, and timestamps. */
      getAutomatedReasoningPolicy: bindOperation(
        getAutomatedReasoningPolicyOperation(),
      ),
      /** Retrieves the current annotations for an Automated Reasoning policy build workflow. Annotations contain corrections to the rules, variables and types to be applied to the policy. */
      getAutomatedReasoningPolicyAnnotations: bindOperation(
        getAutomatedReasoningPolicyAnnotationsOperation(),
      ),
      /** Retrieves detailed information about an Automated Reasoning policy build workflow, including its status, configuration, and metadata. */
      getAutomatedReasoningPolicyBuildWorkflow: bindOperation(
        getAutomatedReasoningPolicyBuildWorkflowOperation(),
      ),
      /** Retrieves the resulting assets from a completed Automated Reasoning policy build workflow, including build logs, quality reports, and generated policy artifacts. */
      getAutomatedReasoningPolicyBuildWorkflowResultAssets: bindOperation(
        getAutomatedReasoningPolicyBuildWorkflowResultAssetsOperation(),
      ),
      /** Retrieves the next test scenario for validating an Automated Reasoning policy. This is used during the interactive policy refinement process to test policy behavior. */
      getAutomatedReasoningPolicyNextScenario: bindOperation(
        getAutomatedReasoningPolicyNextScenarioOperation(),
      ),
      /** Retrieves details about a specific Automated Reasoning policy test. */
      getAutomatedReasoningPolicyTestCase: bindOperation(
        getAutomatedReasoningPolicyTestCaseOperation(),
      ),
      /** Retrieves the test result for a specific Automated Reasoning policy test. Returns detailed validation findings and execution status. */
      getAutomatedReasoningPolicyTestResult: bindOperation(
        getAutomatedReasoningPolicyTestResultOperation(),
      ),
      /** Get the properties associated with a Amazon Bedrock custom model that you have created. For more information, see Custom models in the Amazon Bedrock User Guide. */
      getCustomModel: bindOperation(getCustomModelOperation()),
      /** Retrieves information about a custom model deployment, including its status, configuration, and metadata. Use this operation to monitor the deployment status and retrieve details needed for inference requests. */
      getCustomModelDeployment: bindOperation(
        getCustomModelDeploymentOperation(),
      ),
      /** Gets information about an evaluation job, such as the status of the job. */
      getEvaluationJob: bindOperation(getEvaluationJobOperation()),
      /** Get details about a Amazon Bedrock foundation model. */
      getFoundationModel: bindOperation(getFoundationModelOperation()),
      /** Get information about the Foundation model availability. */
      getFoundationModelAvailability: bindOperation(
        getFoundationModelAvailabilityOperation(),
      ),
      /** Gets details about a guardrail. If you don't specify a version, the response returns details for the DRAFT version. */
      getGuardrail: bindOperation(getGuardrailOperation()),
      /** Gets properties associated with a customized model you imported. */
      getImportedModel: bindOperation(getImportedModelOperation()),
      /** Gets information about an inference profile. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. */
      getInferenceProfile: bindOperation(getInferenceProfileOperation()),
      /** Retrieves details about a specific endpoint for a model from Amazon Bedrock Marketplace. */
      getMarketplaceModelEndpoint: bindOperation(
        getMarketplaceModelEndpointOperation(),
      ),
      /** Retrieves information about a model copy job. For more information, see Copy models to be used in other regions in the Amazon Bedrock User Guide. */
      getModelCopyJob: bindOperation(getModelCopyJobOperation()),
      /** Retrieves the properties associated with a model-customization job, including the status of the job. For more information, see Custom models in the Amazon Bedrock User Guide. */
      getModelCustomizationJob: bindOperation(
        getModelCustomizationJobOperation(),
      ),
      /** Retrieves the properties associated with import model job, including the status of the job. For more information, see Import a customized model in the Amazon Bedrock User Guide. */
      getModelImportJob: bindOperation(getModelImportJobOperation()),
      /** Gets details about a batch inference job. For more information, see Monitor batch inference jobs */
      getModelInvocationJob: bindOperation(getModelInvocationJobOperation()),
      /** Get the current configuration values for model invocation logging. */
      getModelInvocationLoggingConfiguration: bindOperation(
        getModelInvocationLoggingConfigurationOperation(),
      ),
      /** Retrieves details about a prompt router. */
      getPromptRouter: bindOperation(getPromptRouterOperation()),
      /** Returns details for a Provisioned Throughput. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. */
      getProvisionedModelThroughput: bindOperation(
        getProvisionedModelThroughputOperation(),
      ),
      /** Gets the resource policy document for a Bedrock resource */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Get usecase for model access. */
      getUseCaseForModelAccess: bindOperation(
        getUseCaseForModelAccessOperation(),
      ),
      /** Lists the advanced prompt optimization jobs in your account. This call returns one page. Use listAdvancedPromptOptimizationJobsPages to read subsequent pages. */
      listAdvancedPromptOptimizationJobs: bindOperation(
        listAdvancedPromptOptimizationJobsOperationDefinition,
      ),
      /** Lists all Automated Reasoning policies in your account, with optional filtering by policy ARN. This helps you manage and discover existing policies. This call returns one page. Use listAutomatedReasoningPoliciesPages to read subsequent pages. */
      listAutomatedReasoningPolicies: bindOperation(
        listAutomatedReasoningPoliciesOperationDefinition,
      ),
      /** Lists all build workflows for an Automated Reasoning policy, showing the history of policy creation and modification attempts. This call returns one page. Use listAutomatedReasoningPolicyBuildWorkflowsPages to read subsequent pages. */
      listAutomatedReasoningPolicyBuildWorkflows: bindOperation(
        listAutomatedReasoningPolicyBuildWorkflowsOperationDefinition,
      ),
      /** Lists tests for an Automated Reasoning policy. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listAutomatedReasoningPolicyTestCasesPages to read subsequent pages. */
      listAutomatedReasoningPolicyTestCases: bindOperation(
        listAutomatedReasoningPolicyTestCasesOperationDefinition,
      ),
      /** Lists test results for an Automated Reasoning policy, showing how the policy performed against various test scenarios and validation checks. This call returns one page. Use listAutomatedReasoningPolicyTestResultsPages to read subsequent pages. */
      listAutomatedReasoningPolicyTestResults: bindOperation(
        listAutomatedReasoningPolicyTestResultsOperationDefinition,
      ),
      /** Lists custom model deployments in your account. You can filter the results by creation time, name, status, and associated model. Use this operation to manage and monitor your custom model deployments. This call returns one page. Use listCustomModelDeploymentsPages to read subsequent pages. */
      listCustomModelDeployments: bindOperation(
        listCustomModelDeploymentsOperationDefinition,
      ),
      /** Returns a list of the custom models that you have created with the CreateModelCustomizationJob operation. This call returns one page. Use listCustomModelsPages to read subsequent pages. */
      listCustomModels: bindOperation(listCustomModelsOperationDefinition),
      /** Lists the account-level enforced guardrail configurations. This call returns one page. Use listEnforcedGuardrailsConfigurationPages to read subsequent pages. */
      listEnforcedGuardrailsConfiguration: bindOperation(
        listEnforcedGuardrailsConfigurationOperationDefinition,
      ),
      /** Lists all existing evaluation jobs. This call returns one page. Use listEvaluationJobsPages to read subsequent pages. */
      listEvaluationJobs: bindOperation(listEvaluationJobsOperationDefinition),
      /** Get the offers associated with the specified model. */
      listFoundationModelAgreementOffers: bindOperation(
        listFoundationModelAgreementOffersOperation(),
      ),
      /** Lists Amazon Bedrock foundation models that you can use. You can filter the results with the request parameters. For more information, see Foundation models in the Amazon Bedrock User Guide. */
      listFoundationModels: bindOperation(listFoundationModelsOperation()),
      /** Lists details about all the guardrails in an account. To list the DRAFT version of all your guardrails, don't specify the guardrailIdentifier field. To list all versions of a guardrail, specify the ARN of the guardrail in the guardrailIdentifier field. This call returns one page. Use listGuardrailsPages to read subsequent pages. */
      listGuardrails: bindOperation(listGuardrailsOperationDefinition),
      /** Returns a list of models you've imported. You can filter the results to return based on one or more criteria. For more information, see Import a customized model in the Amazon Bedrock User Guide. This call returns one page. Use listImportedModelsPages to read subsequent pages. */
      listImportedModels: bindOperation(listImportedModelsOperationDefinition),
      /** Returns a list of inference profiles that you can use. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. This call returns one page. Use listInferenceProfilesPages to read subsequent pages. */
      listInferenceProfiles: bindOperation(
        listInferenceProfilesOperationDefinition,
      ),
      /** Lists the endpoints for models from Amazon Bedrock Marketplace in your Amazon Web Services account. This call returns one page. Use listMarketplaceModelEndpointsPages to read subsequent pages. */
      listMarketplaceModelEndpoints: bindOperation(
        listMarketplaceModelEndpointsOperationDefinition,
      ),
      /** Returns a list of model copy jobs that you have submitted. You can filter the jobs to return based on one or more criteria. For more information, see Copy models to be used in other regions in the Amazon Bedrock User Guide. This call returns one page. Use listModelCopyJobsPages to read subsequent pages. */
      listModelCopyJobs: bindOperation(listModelCopyJobsOperationDefinition),
      /** Returns a list of model customization jobs that you have submitted. You can filter the jobs to return based on one or more criteria. This call returns one page. Use listModelCustomizationJobsPages to read subsequent pages. */
      listModelCustomizationJobs: bindOperation(
        listModelCustomizationJobsOperationDefinition,
      ),
      /** Returns a list of import jobs you've submitted. You can filter the results to return based on one or more criteria. For more information, see Import a customized model in the Amazon Bedrock User Guide. This call returns one page. Use listModelImportJobsPages to read subsequent pages. */
      listModelImportJobs: bindOperation(
        listModelImportJobsOperationDefinition,
      ),
      /** Lists all batch inference jobs in the account. For more information, see View details about a batch inference job. This call returns one page. Use listModelInvocationJobsPages to read subsequent pages. */
      listModelInvocationJobs: bindOperation(
        listModelInvocationJobsOperationDefinition,
      ),
      /** Retrieves a list of prompt routers. This call returns one page. Use listPromptRoutersPages to read subsequent pages. */
      listPromptRouters: bindOperation(listPromptRoutersOperationDefinition),
      /** Lists the Provisioned Throughputs in the account. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. This call returns one page. Use listProvisionedModelThroughputsPages to read subsequent pages. */
      listProvisionedModelThroughputs: bindOperation(
        listProvisionedModelThroughputsOperationDefinition,
      ),
      /** List the tags associated with the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Sets the account-wide data retention mode for Amazon Bedrock. */
      putAccountDataRetention: bindOperation(
        putAccountDataRetentionOperation(),
      ),
      /** Sets the account-level enforced guardrail configuration. */
      putEnforcedGuardrailConfiguration: bindOperation(
        putEnforcedGuardrailConfigurationOperation(),
      ),
      /** Set the configuration values for model invocation logging. Success means AWS accepted the request. */
      putModelInvocationLoggingConfiguration: bindOperation(
        putModelInvocationLoggingConfigurationOperation(),
      ),
      /** Adds a resource policy for a Bedrock resource. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Put usecase for model access. Success means AWS accepted the request. */
      putUseCaseForModelAccess: bindOperation(
        putUseCaseForModelAccessOperation(),
      ),
      /** Registers an existing Amazon SageMaker endpoint with Amazon Bedrock Marketplace, allowing it to be used with Amazon Bedrock APIs. */
      registerMarketplaceModelEndpoint: bindOperation(
        registerMarketplaceModelEndpointOperation(),
      ),
      /** Starts a new build workflow for an Automated Reasoning policy. This initiates the process of analyzing source documents and generating policy rules, variables, and types. */
      startAutomatedReasoningPolicyBuildWorkflow: bindOperation(
        startAutomatedReasoningPolicyBuildWorkflowOperation(),
      ),
      /** Initiates a test workflow to validate Automated Reasoning policy tests. The workflow executes the specified tests against the policy and generates validation results. */
      startAutomatedReasoningPolicyTestWorkflow: bindOperation(
        startAutomatedReasoningPolicyTestWorkflowOperation(),
      ),
      /** Stops an advanced prompt optimization job that is in progress. Success means AWS accepted the request. */
      stopAdvancedPromptOptimizationJob: bindOperation(
        stopAdvancedPromptOptimizationJobOperation(),
      ),
      /** Stops an evaluation job that is current being created or running. Success means AWS accepted the request. */
      stopEvaluationJob: bindOperation(stopEvaluationJobOperation()),
      /** Stops an active model customization job. For more information, see Custom models in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      stopModelCustomizationJob: bindOperation(
        stopModelCustomizationJobOperation(),
      ),
      /** Stops a batch inference job. You're only charged for tokens that were already processed. For more information, see Stop a batch inference job. Success means AWS accepted the request. */
      stopModelInvocationJob: bindOperation(stopModelInvocationJobOperation()),
      /** Associate tags with a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove one or more tags from a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing Automated Reasoning policy with new rules, variables, or configuration. This creates a new version of the policy while preserving the previous version. */
      updateAutomatedReasoningPolicy: bindOperation(
        updateAutomatedReasoningPolicyOperation(),
      ),
      /** Updates the annotations for an Automated Reasoning policy build workflow. This allows you to modify extracted rules, variables, and types before finalizing the policy. */
      updateAutomatedReasoningPolicyAnnotations: bindOperation(
        updateAutomatedReasoningPolicyAnnotationsOperation(),
      ),
      /** Updates an existing Automated Reasoning policy test. You can modify the content, query, expected result, and confidence threshold. */
      updateAutomatedReasoningPolicyTestCase: bindOperation(
        updateAutomatedReasoningPolicyTestCaseOperation(),
      ),
      /** Updates a custom model deployment with a new custom model. This allows you to deploy updated models without creating new deployment endpoints. */
      updateCustomModelDeployment: bindOperation(
        updateCustomModelDeploymentOperation(),
      ),
      /** Updates a guardrail with the values you specify. */
      updateGuardrail: bindOperation(updateGuardrailOperation()),
      /** Updates the configuration of an existing endpoint for a model from Amazon Bedrock Marketplace. */
      updateMarketplaceModelEndpoint: bindOperation(
        updateMarketplaceModelEndpointOperation(),
      ),
      /** Updates the name or associated model for a Provisioned Throughput. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
      updateProvisionedModelThroughput: bindOperation(
        updateProvisionedModelThroughputOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAdvancedPromptOptimizationJobsPages: bindOperationPages(
        listAdvancedPromptOptimizationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomatedReasoningPoliciesPages: bindOperationPages(
        listAutomatedReasoningPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomatedReasoningPolicyBuildWorkflowsPages: bindOperationPages(
        listAutomatedReasoningPolicyBuildWorkflowsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomatedReasoningPolicyTestCasesPages: bindOperationPages(
        listAutomatedReasoningPolicyTestCasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomatedReasoningPolicyTestResultsPages: bindOperationPages(
        listAutomatedReasoningPolicyTestResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomModelDeploymentsPages: bindOperationPages(
        listCustomModelDeploymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomModelsPages: bindOperationPages(
        listCustomModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnforcedGuardrailsConfigurationPages: bindOperationPages(
        listEnforcedGuardrailsConfigurationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEvaluationJobsPages: bindOperationPages(
        listEvaluationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGuardrailsPages: bindOperationPages(
        listGuardrailsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImportedModelsPages: bindOperationPages(
        listImportedModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInferenceProfilesPages: bindOperationPages(
        listInferenceProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMarketplaceModelEndpointsPages: bindOperationPages(
        listMarketplaceModelEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listModelCopyJobsPages: bindOperationPages(
        listModelCopyJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listModelCustomizationJobsPages: bindOperationPages(
        listModelCustomizationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listModelImportJobsPages: bindOperationPages(
        listModelImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listModelInvocationJobsPages: bindOperationPages(
        listModelInvocationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPromptRoutersPages: bindOperationPages(
        listPromptRoutersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProvisionedModelThroughputsPages: bindOperationPages(
        listProvisionedModelThroughputsOperationDefinition,
      ),
    };
  },
);
