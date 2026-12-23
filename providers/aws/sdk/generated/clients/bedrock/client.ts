import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonPayloadText } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asText, Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys, encodeTo } from "effect/Schema";
import { forbidden, transform } from "effect/SchemaGetter";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ArchiveProjectRequest,
  ArchiveProjectResponseContent,
  AutomatedReasoningPolicyDefinition1,
  BatchDeleteAdvancedPromptOptimizationJobRequest,
  BatchDeleteAdvancedPromptOptimizationJobResponseContent,
  BatchDeleteEvaluationJobRequest,
  BatchDeleteEvaluationJobResponseContent,
  CancelAutomatedReasoningPolicyBuildWorkflowRequest,
  ConflictException,
  CreateAdvancedPromptOptimizationJobRequest,
  CreateAdvancedPromptOptimizationJobResponseContent,
  CreateAutomatedReasoningPolicyRequest,
  CreateAutomatedReasoningPolicyResponseContent,
  CreateAutomatedReasoningPolicyTestCaseRequest,
  CreateAutomatedReasoningPolicyTestCaseResponseContent,
  CreateAutomatedReasoningPolicyVersionRequest,
  CreateAutomatedReasoningPolicyVersionResponseContent,
  CreateCustomModelDeploymentRequest,
  CreateCustomModelDeploymentResponseContent,
  CreateCustomModelRequest,
  CreateCustomModelResponseContent,
  CreateEvaluationJobRequest,
  CreateEvaluationJobResponseContent,
  CreateFoundationModelAgreementRequest,
  CreateFoundationModelAgreementResponseContent,
  CreateGuardrailRequest,
  CreateGuardrailResponseContent,
  CreateGuardrailVersionRequest,
  CreateGuardrailVersionResponseContent,
  CreateInferenceProfileRequest,
  CreateInferenceProfileResponseContent,
  CreateMarketplaceModelEndpointRequest,
  CreateMarketplaceModelEndpointResponseContent,
  CreateModelCopyJobRequest,
  CreateModelCopyJobResponseContent,
  CreateModelCustomizationJobRequest,
  CreateModelCustomizationJobResponseContent,
  CreateModelImportJobRequest,
  CreateModelImportJobResponseContent,
  CreateModelInvocationJobRequest,
  CreateModelInvocationJobResponseContent,
  CreateProjectRequest,
  CreateProjectResponseContent,
  CreatePromptRouterRequest,
  CreatePromptRouterResponseContent,
  CreateProvisionedModelThroughputRequest,
  CreateProvisionedModelThroughputResponseContent,
  DeleteAccountDataRetentionStorageRequest,
  DeleteAutomatedReasoningPolicyBuildWorkflowRequest,
  DeleteAutomatedReasoningPolicyRequest,
  DeleteAutomatedReasoningPolicyTestCaseRequest,
  DeleteCustomModelDeploymentRequest,
  DeleteCustomModelRequest,
  DeleteEnforcedGuardrailConfigurationRequest,
  DeleteFoundationModelAgreementRequest,
  DeleteGuardrailRequest,
  DeleteImportedModelRequest,
  DeleteInferenceProfileRequest,
  DeleteMarketplaceModelEndpointRequest,
  DeleteModelInvocationLoggingConfigurationRequest,
  DeleteOrganizationDataRetentionStorageRequest,
  DeleteProjectDataRetentionStorageRequest,
  DeletePromptRouterRequest,
  DeleteProvisionedModelThroughputRequest,
  DeleteResourcePolicyRequest,
  DeregisterMarketplaceModelEndpointRequest,
  ExportAutomatedReasoningPolicyVersionRequest,
  GetAccountDataRetentionRequest,
  GetAccountDataRetentionResponseContent,
  GetAccountDataRetentionStorageRequest,
  GetAccountDataRetentionStorageResponseContent,
  GetAdvancedPromptOptimizationJobRequest,
  GetAdvancedPromptOptimizationJobResponseContent,
  GetAutomatedReasoningPolicyAnnotationsRequest,
  GetAutomatedReasoningPolicyAnnotationsResponseContent,
  GetAutomatedReasoningPolicyBuildWorkflowRequest,
  GetAutomatedReasoningPolicyBuildWorkflowResponseContent,
  GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest,
  GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseContent,
  GetAutomatedReasoningPolicyNextScenarioRequest,
  GetAutomatedReasoningPolicyNextScenarioResponseContent,
  GetAutomatedReasoningPolicyRequest,
  GetAutomatedReasoningPolicyResponseContent,
  GetAutomatedReasoningPolicyTestCaseRequest,
  GetAutomatedReasoningPolicyTestCaseResponseContent,
  GetAutomatedReasoningPolicyTestResultRequest,
  GetAutomatedReasoningPolicyTestResultResponseContent,
  GetCustomModelDeploymentRequest,
  GetCustomModelDeploymentResponseContent,
  GetCustomModelRequest,
  GetCustomModelResponseContent,
  GetEvaluationJobRequest,
  GetEvaluationJobResponseContent,
  GetFoundationModelAvailabilityRequest,
  GetFoundationModelAvailabilityResponseContent,
  GetFoundationModelRequest,
  GetFoundationModelResponseContent,
  GetGuardrailRequest,
  GetGuardrailResponseContent,
  GetImportedModelRequest,
  GetImportedModelResponseContent,
  GetInferenceProfileRequest,
  GetInferenceProfileResponseContent,
  GetMarketplaceModelEndpointRequest,
  GetMarketplaceModelEndpointResponseContent,
  GetModelCopyJobRequest,
  GetModelCopyJobResponseContent,
  GetModelCustomizationJobRequest,
  GetModelCustomizationJobResponseContent,
  GetModelImportJobRequest,
  GetModelImportJobResponseContent,
  GetModelInvocationJobRequest,
  GetModelInvocationJobResponseContent,
  GetModelInvocationLoggingConfigurationRequest,
  GetModelInvocationLoggingConfigurationResponseContent,
  GetOrganizationDataRetentionStorageRequest,
  GetOrganizationDataRetentionStorageResponseContent,
  GetProjectDataRetentionStorageRequest,
  GetProjectDataRetentionStorageResponseContent,
  GetProjectRequest,
  GetProjectResponseContent,
  GetPromptRouterRequest,
  GetPromptRouterResponseContent,
  GetProvisionedModelThroughputRequest,
  GetProvisionedModelThroughputResponseContent,
  GetResourcePolicyRequest,
  GetResourcePolicyResponseContent,
  GetTrustedAccessProgramAccountEnrollmentRequest,
  GetTrustedAccessProgramAccountEnrollmentResponseContent,
  GetTrustedAccessProgramOrganizationEnrollmentRequest,
  GetTrustedAccessProgramOrganizationEnrollmentResponseContent,
  GetTrustedAccessProgramProjectEnrollmentRequest,
  GetTrustedAccessProgramProjectEnrollmentResponseContent,
  GetTrustedAccessProgramRequest,
  GetTrustedAccessProgramResponseContent,
  GetUseCaseForModelAccessRequest,
  GetUseCaseForModelAccessResponseContent,
  InternalServerException,
  ListAdvancedPromptOptimizationJobsRequest,
  ListAdvancedPromptOptimizationJobsResponseContent,
  ListAutomatedReasoningPoliciesRequest,
  ListAutomatedReasoningPoliciesResponseContent,
  ListAutomatedReasoningPolicyBuildWorkflowsRequest,
  ListAutomatedReasoningPolicyBuildWorkflowsResponseContent,
  ListAutomatedReasoningPolicyTestCasesRequest,
  ListAutomatedReasoningPolicyTestCasesResponseContent,
  ListAutomatedReasoningPolicyTestResultsRequest,
  ListAutomatedReasoningPolicyTestResultsResponseContent,
  ListCustomModelDeploymentsRequest,
  ListCustomModelDeploymentsResponseContent,
  ListCustomModelsRequest,
  ListCustomModelsResponseContent,
  ListEnforcedGuardrailsConfigurationRequest,
  ListEnforcedGuardrailsConfigurationResponseContent,
  ListEvaluationJobsRequest,
  ListEvaluationJobsResponseContent,
  ListFoundationModelAgreementOffersRequest,
  ListFoundationModelAgreementOffersResponseContent,
  ListFoundationModelsRequest,
  ListFoundationModelsResponseContent,
  ListGuardrailsRequest,
  ListGuardrailsResponseContent,
  ListImportedModelsRequest,
  ListImportedModelsResponseContent,
  ListInferenceProfilesRequest,
  ListInferenceProfilesResponseContent,
  ListMarketplaceModelEndpointsRequest,
  ListMarketplaceModelEndpointsResponseContent,
  ListModelCopyJobsRequest,
  ListModelCopyJobsResponseContent,
  ListModelCustomizationJobsRequest,
  ListModelCustomizationJobsResponseContent,
  ListModelImportJobsRequest,
  ListModelImportJobsResponseContent,
  ListModelInvocationJobsRequest,
  ListModelInvocationJobsResponseContent,
  ListProjectsRequest,
  ListProjectsResponseContent,
  ListPromptRoutersRequest,
  ListPromptRoutersResponseContent,
  ListProvisionedModelThroughputsRequest,
  ListProvisionedModelThroughputsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTrustedAccessProgramsRequest,
  ListTrustedAccessProgramsResponseContent,
  PutAccountDataRetentionRequest,
  PutAccountDataRetentionResponseContent,
  PutAccountDataRetentionStorageRequest,
  PutAccountDataRetentionStorageResponseContent,
  PutEnforcedGuardrailConfigurationRequest,
  PutEnforcedGuardrailConfigurationResponseContent,
  PutModelInvocationLoggingConfigurationRequest,
  PutOrganizationDataRetentionStorageRequest,
  PutOrganizationDataRetentionStorageResponseContent,
  PutProjectDataRetentionStorageRequest,
  PutProjectDataRetentionStorageResponseContent,
  PutResourcePolicyRequest,
  PutResourcePolicyResponseContent,
  PutTrustedAccessProgramAccountEnrollmentRequest,
  PutTrustedAccessProgramAccountEnrollmentResponseContent,
  PutTrustedAccessProgramOrganizationEnrollmentRequest,
  PutTrustedAccessProgramOrganizationEnrollmentResponseContent,
  PutTrustedAccessProgramProjectEnrollmentRequest,
  PutTrustedAccessProgramProjectEnrollmentResponseContent,
  PutUseCaseForModelAccessRequest,
  RegisterMarketplaceModelEndpointRequest,
  RegisterMarketplaceModelEndpointResponseContent,
  ResourceInUseException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  StartAutomatedReasoningPolicyBuildWorkflowRequest,
  StartAutomatedReasoningPolicyBuildWorkflowResponseContent,
  StartAutomatedReasoningPolicyTestWorkflowRequest,
  StartAutomatedReasoningPolicyTestWorkflowResponseContent,
  StartTrustedAccessProgramAccountApplicationRequest,
  StartTrustedAccessProgramAccountApplicationResponseContent,
  StartTrustedAccessProgramOrganizationApplicationRequest,
  StartTrustedAccessProgramOrganizationApplicationResponseContent,
  StartTrustedAccessProgramProjectApplicationRequest,
  StartTrustedAccessProgramProjectApplicationResponseContent,
  StopAdvancedPromptOptimizationJobRequest,
  StopEvaluationJobRequest,
  StopModelCustomizationJobRequest,
  StopModelInvocationJobRequest,
  TagResourceRequest,
  ThrottlingException,
  TooManyTagsException,
  UntagResourceRequest,
  UpdateAutomatedReasoningPolicyAnnotationsRequest,
  UpdateAutomatedReasoningPolicyAnnotationsResponseContent,
  UpdateAutomatedReasoningPolicyRequest,
  UpdateAutomatedReasoningPolicyResponseContent,
  UpdateAutomatedReasoningPolicyTestCaseRequest,
  UpdateAutomatedReasoningPolicyTestCaseResponseContent,
  UpdateCustomModelDeploymentRequest,
  UpdateCustomModelDeploymentResponseContent,
  UpdateGuardrailRequest,
  UpdateGuardrailResponseContent,
  UpdateMarketplaceModelEndpointRequest,
  UpdateMarketplaceModelEndpointResponseContent,
  UpdateProjectRequest,
  UpdateProjectResponseContent,
  UpdateProvisionedModelThroughputRequest,
  ValidationException,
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
  schema: AccessDeniedException,
};

const bedrockErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const bedrockErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const bedrockErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const bedrockErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const bedrockErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const bedrockErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const bedrockErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const bedrockErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const bedrockErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const archiveProjectOperation = () =>
  ({
    name: "ArchiveProject",
    method: "POST",
    path: "/projects/:projectIdentifier/archive",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ArchiveProjectRequest.mapFields(pick(["projectIdentifier"])),
    },
    input: ArchiveProjectRequest,
    output: ArchiveProjectResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const batchDeleteAdvancedPromptOptimizationJobOperation = () =>
  ({
    name: "BatchDeleteAdvancedPromptOptimizationJob",
    method: "POST",
    path: "/advanced-prompt-optimization-job/batch-delete",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: BatchDeleteAdvancedPromptOptimizationJobRequest.mapFields(
        pick(["jobIdentifiers"]),
      ),
    },
    input: BatchDeleteAdvancedPromptOptimizationJobRequest,
    output: BatchDeleteAdvancedPromptOptimizationJobResponseContent,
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
      payload: BatchDeleteEvaluationJobRequest.mapFields(
        pick(["jobIdentifiers"]),
      ),
    },
    input: BatchDeleteEvaluationJobRequest,
    output: BatchDeleteEvaluationJobResponseContent,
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
      params: CancelAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
        pick(["policyArn", "buildWorkflowId"]),
      ),
    },
    input: CancelAutomatedReasoningPolicyBuildWorkflowRequest,
    output: Empty(202),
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
      payload: CreateAdvancedPromptOptimizationJobRequest.mapFields(
        pick([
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
    input: CreateAdvancedPromptOptimizationJobRequest,
    output: CreateAdvancedPromptOptimizationJobResponseContent,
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
      payload: CreateAutomatedReasoningPolicyRequest.mapFields(
        pick([
          "clientRequestToken",
          "name",
          "description",
          "kmsKeyId",
          "policyDefinition",
          "tags",
        ]),
      ),
    },
    input: CreateAutomatedReasoningPolicyRequest,
    output: CreateAutomatedReasoningPolicyResponseContent,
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
      params: CreateAutomatedReasoningPolicyTestCaseRequest.mapFields(
        pick(["policyArn"]),
      ),
      payload: CreateAutomatedReasoningPolicyTestCaseRequest.mapFields(
        pick([
          "queryContent",
          "clientRequestToken",
          "guardContent",
          "confidenceThreshold",
          "expectedAggregatedFindingsResult",
        ]),
      ),
    },
    input: CreateAutomatedReasoningPolicyTestCaseRequest,
    output: CreateAutomatedReasoningPolicyTestCaseResponseContent,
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
      params: CreateAutomatedReasoningPolicyVersionRequest.mapFields(
        pick(["policyArn"]),
      ),
      payload: CreateAutomatedReasoningPolicyVersionRequest.mapFields(
        pick(["clientRequestToken", "lastUpdatedDefinitionHash", "tags"]),
      ),
    },
    input: CreateAutomatedReasoningPolicyVersionRequest,
    output: CreateAutomatedReasoningPolicyVersionResponseContent,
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
      payload: CreateCustomModelRequest.mapFields(
        pick([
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
    input: CreateCustomModelRequest,
    output: CreateCustomModelResponseContent,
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
      payload: CreateCustomModelDeploymentRequest.mapFields(
        pick([
          "clientRequestToken",
          "description",
          "modelArn",
          "modelDeploymentName",
          "tags",
        ]),
      ),
    },
    input: CreateCustomModelDeploymentRequest,
    output: CreateCustomModelDeploymentResponseContent,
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
      payload: CreateEvaluationJobRequest.mapFields(
        pick([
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
    input: CreateEvaluationJobRequest,
    output: CreateEvaluationJobResponseContent,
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
      payload: CreateFoundationModelAgreementRequest.mapFields(
        pick(["modelId", "offerToken"]),
      ),
    },
    input: CreateFoundationModelAgreementRequest,
    output: CreateFoundationModelAgreementResponseContent,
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
      payload: CreateGuardrailRequest.mapFields(
        pick([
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
    input: CreateGuardrailRequest,
    output: CreateGuardrailResponseContent,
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
      params: CreateGuardrailVersionRequest.mapFields(
        pick(["guardrailIdentifier"]),
      ),
      payload: CreateGuardrailVersionRequest.mapFields(
        pick(["clientRequestToken", "description"]),
      ),
    },
    input: CreateGuardrailVersionRequest,
    output: CreateGuardrailVersionResponseContent,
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
      payload: CreateInferenceProfileRequest.mapFields(
        pick([
          "clientRequestToken",
          "modelSource",
          "inferenceProfileName",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateInferenceProfileRequest,
    output: CreateInferenceProfileResponseContent,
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
      payload: CreateMarketplaceModelEndpointRequest.mapFields(
        pick([
          "modelSourceIdentifier",
          "clientRequestToken",
          "endpointConfig",
          "endpointName",
          "acceptEula",
          "tags",
        ]),
      ),
    },
    input: CreateMarketplaceModelEndpointRequest,
    output: CreateMarketplaceModelEndpointResponseContent,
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
      payload: CreateModelCopyJobRequest.mapFields(
        pick([
          "targetModelName",
          "targetModelTags",
          "clientRequestToken",
          "sourceModelArn",
          "modelKmsKeyId",
        ]),
      ),
    },
    input: CreateModelCopyJobRequest,
    output: CreateModelCopyJobResponseContent,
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
      payload: CreateModelCustomizationJobRequest.mapFields(
        pick([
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
    input: CreateModelCustomizationJobRequest,
    output: CreateModelCustomizationJobResponseContent,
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
      payload: CreateModelImportJobRequest.mapFields(
        pick([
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
    input: CreateModelImportJobRequest,
    output: CreateModelImportJobResponseContent,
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
      payload: CreateModelInvocationJobRequest.mapFields(
        pick([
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
    input: CreateModelInvocationJobRequest,
    output: CreateModelInvocationJobResponseContent,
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

const createProjectOperation = () =>
  ({
    name: "CreateProject",
    method: "POST",
    path: "/projects",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateProjectRequest.mapFields(
        pick(["dataRetention", "name", "tags"]),
      ),
    },
    input: CreateProjectRequest,
    output: CreateProjectResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorServiceQuotaExceededException,
      bedrockErrorThrottlingException,
      bedrockErrorTooManyTagsException,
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
      payload: CreatePromptRouterRequest.mapFields(
        pick([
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
    input: CreatePromptRouterRequest,
    output: CreatePromptRouterResponseContent,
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
      payload: CreateProvisionedModelThroughputRequest.mapFields(
        pick([
          "clientRequestToken",
          "commitmentDuration",
          "modelId",
          "modelUnits",
          "provisionedModelName",
          "tags",
        ]),
      ),
    },
    input: CreateProvisionedModelThroughputRequest,
    output: CreateProvisionedModelThroughputResponseContent,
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

const deleteAccountDataRetentionStorageOperation = () =>
  ({
    name: "DeleteAccountDataRetentionStorage",
    method: "DELETE",
    path: "/v1/data_retention/storage/:modelProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAccountDataRetentionStorageRequest.mapFields(
        pick(["modelProvider"]),
      ),
    },
    input: DeleteAccountDataRetentionStorageRequest,
    output: Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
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
      params: DeleteAutomatedReasoningPolicyRequest.mapFields(
        pick(["policyArn"]),
      ),
      query: DeleteAutomatedReasoningPolicyRequest.mapFields(pick(["force"])),
    },
    input: DeleteAutomatedReasoningPolicyRequest,
    output: Empty(202),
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
      params: DeleteAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
        pick(["policyArn", "buildWorkflowId"]),
      ),
      query: DeleteAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
        pick(["lastUpdatedAt"]),
      ).pipe(
        encodeKeys({
          lastUpdatedAt: "updatedAt",
        }),
      ),
    },
    input: DeleteAutomatedReasoningPolicyBuildWorkflowRequest,
    output: Empty(202),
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
      params: DeleteAutomatedReasoningPolicyTestCaseRequest.mapFields(
        pick(["policyArn", "testCaseId"]),
      ),
      query: DeleteAutomatedReasoningPolicyTestCaseRequest.mapFields(
        pick(["lastUpdatedAt"]),
      ).pipe(
        encodeKeys({
          lastUpdatedAt: "updatedAt",
        }),
      ),
    },
    input: DeleteAutomatedReasoningPolicyTestCaseRequest,
    output: Empty(202),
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
      params: DeleteCustomModelRequest.mapFields(pick(["modelIdentifier"])),
    },
    input: DeleteCustomModelRequest,
    output: Empty(200),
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
      params: DeleteCustomModelDeploymentRequest.mapFields(
        pick(["customModelDeploymentIdentifier"]),
      ),
    },
    input: DeleteCustomModelDeploymentRequest,
    output: Empty(200),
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
      params: DeleteEnforcedGuardrailConfigurationRequest.mapFields(
        pick(["configId"]),
      ),
    },
    input: DeleteEnforcedGuardrailConfigurationRequest,
    output: Empty(200),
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
      payload: DeleteFoundationModelAgreementRequest.mapFields(
        pick(["modelId"]),
      ),
    },
    input: DeleteFoundationModelAgreementRequest,
    output: Empty(202),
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
      params: DeleteGuardrailRequest.mapFields(pick(["guardrailIdentifier"])),
      query: DeleteGuardrailRequest.mapFields(pick(["guardrailVersion"])),
    },
    input: DeleteGuardrailRequest,
    output: Empty(202),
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
      params: DeleteImportedModelRequest.mapFields(pick(["modelIdentifier"])),
    },
    input: DeleteImportedModelRequest,
    output: Empty(200),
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
      params: DeleteInferenceProfileRequest.mapFields(
        pick(["inferenceProfileIdentifier"]),
      ),
    },
    input: DeleteInferenceProfileRequest,
    output: Empty(200),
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
      params: DeleteMarketplaceModelEndpointRequest.mapFields(
        pick(["endpointArn"]),
      ),
    },
    input: DeleteMarketplaceModelEndpointRequest,
    output: Empty(200),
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
    input: DeleteModelInvocationLoggingConfigurationRequest,
    output: Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
    ],
  }) as const;

const deleteOrganizationDataRetentionStorageOperation = () =>
  ({
    name: "DeleteOrganizationDataRetentionStorage",
    method: "DELETE",
    path: "/v1/data_retention/organization-storage/:modelProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteOrganizationDataRetentionStorageRequest.mapFields(
        pick(["modelProvider"]),
      ),
    },
    input: DeleteOrganizationDataRetentionStorageRequest,
    output: Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const deleteProjectDataRetentionStorageOperation = () =>
  ({
    name: "DeleteProjectDataRetentionStorage",
    method: "DELETE",
    path: "/v1/projects/:projectIdentifier/data_retention/storage/:modelProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteProjectDataRetentionStorageRequest.mapFields(
        pick(["modelProvider", "projectIdentifier"]),
      ),
    },
    input: DeleteProjectDataRetentionStorageRequest,
    output: Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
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
      params: DeletePromptRouterRequest.mapFields(pick(["promptRouterArn"])),
    },
    input: DeletePromptRouterRequest,
    output: Empty(200),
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
      params: DeleteProvisionedModelThroughputRequest.mapFields(
        pick(["provisionedModelId"]),
      ),
    },
    input: DeleteProvisionedModelThroughputRequest,
    output: Empty(200),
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
      params: DeleteResourcePolicyRequest.mapFields(pick(["resourceArn"])),
    },
    input: DeleteResourcePolicyRequest,
    output: Empty(200),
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
      params: DeregisterMarketplaceModelEndpointRequest.mapFields(
        pick(["endpointArn"]),
      ),
    },
    input: DeregisterMarketplaceModelEndpointRequest,
    output: Empty(200),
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
      params: ExportAutomatedReasoningPolicyVersionRequest.mapFields(
        pick(["policyArn"]),
      ),
    },
    input: ExportAutomatedReasoningPolicyVersionRequest,
    output: AutomatedReasoningPolicyDefinition1,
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
    input: GetAccountDataRetentionRequest,
    output: GetAccountDataRetentionResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getAccountDataRetentionStorageOperation = () =>
  ({
    name: "GetAccountDataRetentionStorage",
    method: "GET",
    path: "/v1/data_retention/storage/:modelProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAccountDataRetentionStorageRequest.mapFields(
        pick(["modelProvider"]),
      ),
    },
    input: GetAccountDataRetentionStorageRequest,
    output: GetAccountDataRetentionStorageResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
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
      params: GetAdvancedPromptOptimizationJobRequest.mapFields(
        pick(["jobIdentifier"]),
      ),
    },
    input: GetAdvancedPromptOptimizationJobRequest,
    output: GetAdvancedPromptOptimizationJobResponseContent,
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
      params: GetAutomatedReasoningPolicyRequest.mapFields(pick(["policyArn"])),
    },
    input: GetAutomatedReasoningPolicyRequest,
    output: GetAutomatedReasoningPolicyResponseContent,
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
      params: GetAutomatedReasoningPolicyAnnotationsRequest.mapFields(
        pick(["policyArn", "buildWorkflowId"]),
      ),
    },
    input: GetAutomatedReasoningPolicyAnnotationsRequest,
    output: GetAutomatedReasoningPolicyAnnotationsResponseContent,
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
      params: GetAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
        pick(["policyArn", "buildWorkflowId"]),
      ),
    },
    input: GetAutomatedReasoningPolicyBuildWorkflowRequest,
    output: GetAutomatedReasoningPolicyBuildWorkflowResponseContent,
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
        GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest.mapFields(
          pick(["policyArn", "buildWorkflowId"]),
        ),
      query:
        GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest.mapFields(
          pick(["assetId", "assetType"]),
        ),
    },
    input: GetAutomatedReasoningPolicyBuildWorkflowResultAssetsRequest,
    output: GetAutomatedReasoningPolicyBuildWorkflowResultAssetsResponseContent,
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
      params: GetAutomatedReasoningPolicyNextScenarioRequest.mapFields(
        pick(["policyArn", "buildWorkflowId"]),
      ),
    },
    input: GetAutomatedReasoningPolicyNextScenarioRequest,
    output: GetAutomatedReasoningPolicyNextScenarioResponseContent,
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
      params: GetAutomatedReasoningPolicyTestCaseRequest.mapFields(
        pick(["policyArn", "testCaseId"]),
      ),
    },
    input: GetAutomatedReasoningPolicyTestCaseRequest,
    output: GetAutomatedReasoningPolicyTestCaseResponseContent,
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
      params: GetAutomatedReasoningPolicyTestResultRequest.mapFields(
        pick(["policyArn", "buildWorkflowId", "testCaseId"]),
      ),
    },
    input: GetAutomatedReasoningPolicyTestResultRequest,
    output: GetAutomatedReasoningPolicyTestResultResponseContent,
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
      params: GetCustomModelRequest.mapFields(pick(["modelIdentifier"])),
    },
    input: GetCustomModelRequest,
    output: GetCustomModelResponseContent,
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
      params: GetCustomModelDeploymentRequest.mapFields(
        pick(["customModelDeploymentIdentifier"]),
      ),
    },
    input: GetCustomModelDeploymentRequest,
    output: GetCustomModelDeploymentResponseContent,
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
      params: GetEvaluationJobRequest.mapFields(pick(["jobIdentifier"])),
    },
    input: GetEvaluationJobRequest,
    output: GetEvaluationJobResponseContent,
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
      params: GetFoundationModelRequest.mapFields(pick(["modelIdentifier"])),
      query: GetFoundationModelRequest.mapFields(pick(["projectIdentifier"])),
    },
    input: GetFoundationModelRequest,
    output: GetFoundationModelResponseContent,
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
      params: GetFoundationModelAvailabilityRequest.mapFields(
        pick(["modelId"]),
      ),
    },
    input: GetFoundationModelAvailabilityRequest,
    output: GetFoundationModelAvailabilityResponseContent,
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
      params: GetGuardrailRequest.mapFields(pick(["guardrailIdentifier"])),
      query: GetGuardrailRequest.mapFields(pick(["guardrailVersion"])),
    },
    input: GetGuardrailRequest,
    output: GetGuardrailResponseContent,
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
      params: GetImportedModelRequest.mapFields(pick(["modelIdentifier"])),
    },
    input: GetImportedModelRequest,
    output: GetImportedModelResponseContent,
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
      params: GetInferenceProfileRequest.mapFields(
        pick(["inferenceProfileIdentifier"]),
      ),
      query: GetInferenceProfileRequest.mapFields(pick(["projectIdentifier"])),
    },
    input: GetInferenceProfileRequest,
    output: GetInferenceProfileResponseContent,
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
      params: GetMarketplaceModelEndpointRequest.mapFields(
        pick(["endpointArn"]),
      ),
    },
    input: GetMarketplaceModelEndpointRequest,
    output: GetMarketplaceModelEndpointResponseContent,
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
      params: GetModelCopyJobRequest.mapFields(pick(["jobArn"])),
    },
    input: GetModelCopyJobRequest,
    output: GetModelCopyJobResponseContent,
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
      params: GetModelCustomizationJobRequest.mapFields(
        pick(["jobIdentifier"]),
      ),
    },
    input: GetModelCustomizationJobRequest,
    output: GetModelCustomizationJobResponseContent,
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
      params: GetModelImportJobRequest.mapFields(pick(["jobIdentifier"])),
    },
    input: GetModelImportJobRequest,
    output: GetModelImportJobResponseContent,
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
      params: GetModelInvocationJobRequest.mapFields(pick(["jobIdentifier"])),
    },
    input: GetModelInvocationJobRequest,
    output: GetModelInvocationJobResponseContent,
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
    input: GetModelInvocationLoggingConfigurationRequest,
    output: GetModelInvocationLoggingConfigurationResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
    ],
  }) as const;

const getOrganizationDataRetentionStorageOperation = () =>
  ({
    name: "GetOrganizationDataRetentionStorage",
    method: "GET",
    path: "/v1/data_retention/organization-storage/:modelProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetOrganizationDataRetentionStorageRequest.mapFields(
        pick(["modelProvider"]),
      ),
    },
    input: GetOrganizationDataRetentionStorageRequest,
    output: GetOrganizationDataRetentionStorageResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getProjectOperation = () =>
  ({
    name: "GetProject",
    method: "GET",
    path: "/projects/:projectIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProjectRequest.mapFields(pick(["projectIdentifier"])),
    },
    input: GetProjectRequest,
    output: GetProjectResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getProjectDataRetentionStorageOperation = () =>
  ({
    name: "GetProjectDataRetentionStorage",
    method: "GET",
    path: "/v1/projects/:projectIdentifier/data_retention/storage/:modelProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProjectDataRetentionStorageRequest.mapFields(
        pick(["modelProvider", "projectIdentifier"]),
      ),
    },
    input: GetProjectDataRetentionStorageRequest,
    output: GetProjectDataRetentionStorageResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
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
      params: GetPromptRouterRequest.mapFields(pick(["promptRouterArn"])),
    },
    input: GetPromptRouterRequest,
    output: GetPromptRouterResponseContent,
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
      params: GetProvisionedModelThroughputRequest.mapFields(
        pick(["provisionedModelId"]),
      ),
    },
    input: GetProvisionedModelThroughputRequest,
    output: GetProvisionedModelThroughputResponseContent,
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
      params: GetResourcePolicyRequest.mapFields(pick(["resourceArn"])),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getTrustedAccessProgramOperation = () =>
  ({
    name: "GetTrustedAccessProgram",
    method: "GET",
    path: "/trusted-access-programs/:programIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTrustedAccessProgramRequest.mapFields(
        pick(["programIdentifier"]),
      ),
      query: GetTrustedAccessProgramRequest.mapFields(
        pick(["projectIdentifier"]),
      ),
    },
    input: GetTrustedAccessProgramRequest,
    output: GetTrustedAccessProgramResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getTrustedAccessProgramAccountEnrollmentOperation = () =>
  ({
    name: "GetTrustedAccessProgramAccountEnrollment",
    method: "GET",
    path: "/trusted-access-programs/:programIdentifier/account-enrollment",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTrustedAccessProgramAccountEnrollmentRequest.mapFields(
        pick(["programIdentifier"]),
      ),
    },
    input: GetTrustedAccessProgramAccountEnrollmentRequest,
    output: GetTrustedAccessProgramAccountEnrollmentResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getTrustedAccessProgramOrganizationEnrollmentOperation = () =>
  ({
    name: "GetTrustedAccessProgramOrganizationEnrollment",
    method: "GET",
    path: "/trusted-access-programs/:programIdentifier/organization-enrollment",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTrustedAccessProgramOrganizationEnrollmentRequest.mapFields(
        pick(["programIdentifier"]),
      ),
    },
    input: GetTrustedAccessProgramOrganizationEnrollmentRequest,
    output: GetTrustedAccessProgramOrganizationEnrollmentResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const getTrustedAccessProgramProjectEnrollmentOperation = () =>
  ({
    name: "GetTrustedAccessProgramProjectEnrollment",
    method: "GET",
    path: "/trusted-access-programs/:programIdentifier/project-enrollment/:projectIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTrustedAccessProgramProjectEnrollmentRequest.mapFields(
        pick(["programIdentifier", "projectIdentifier"]),
      ),
    },
    input: GetTrustedAccessProgramProjectEnrollmentRequest,
    output: GetTrustedAccessProgramProjectEnrollmentResponseContent,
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
    input: GetUseCaseForModelAccessRequest,
    output: GetUseCaseForModelAccessResponseContent,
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
      query: ListAdvancedPromptOptimizationJobsRequest.mapFields(
        pick(["maxResults", "nextToken", "sortOrder", "sortBy"]),
      ),
    },
    input: ListAdvancedPromptOptimizationJobsRequest,
    output: ListAdvancedPromptOptimizationJobsResponseContent,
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
      query: ListAutomatedReasoningPoliciesRequest.mapFields(
        pick(["policyArn", "nextToken", "maxResults"]),
      ),
    },
    input: ListAutomatedReasoningPoliciesRequest,
    output: ListAutomatedReasoningPoliciesResponseContent,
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
      params: ListAutomatedReasoningPolicyBuildWorkflowsRequest.mapFields(
        pick(["policyArn"]),
      ),
      query: ListAutomatedReasoningPolicyBuildWorkflowsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAutomatedReasoningPolicyBuildWorkflowsRequest,
    output: ListAutomatedReasoningPolicyBuildWorkflowsResponseContent,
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
      params: ListAutomatedReasoningPolicyTestCasesRequest.mapFields(
        pick(["policyArn"]),
      ),
      query: ListAutomatedReasoningPolicyTestCasesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAutomatedReasoningPolicyTestCasesRequest,
    output: ListAutomatedReasoningPolicyTestCasesResponseContent,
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
      params: ListAutomatedReasoningPolicyTestResultsRequest.mapFields(
        pick(["policyArn", "buildWorkflowId"]),
      ),
      query: ListAutomatedReasoningPolicyTestResultsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAutomatedReasoningPolicyTestResultsRequest,
    output: ListAutomatedReasoningPolicyTestResultsResponseContent,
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
      query: ListCustomModelDeploymentsRequest.mapFields(
        pick([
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
    input: ListCustomModelDeploymentsRequest,
    output: ListCustomModelDeploymentsResponseContent,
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
      query: ListCustomModelsRequest.mapFields(
        pick([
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
    input: ListCustomModelsRequest,
    output: ListCustomModelsResponseContent,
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
      query: ListEnforcedGuardrailsConfigurationRequest.mapFields(
        pick(["nextToken"]),
      ),
    },
    input: ListEnforcedGuardrailsConfigurationRequest,
    output: ListEnforcedGuardrailsConfigurationResponseContent,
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
      query: ListEvaluationJobsRequest.mapFields(
        pick([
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
    input: ListEvaluationJobsRequest,
    output: ListEvaluationJobsResponseContent,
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
      params: ListFoundationModelAgreementOffersRequest.mapFields(
        pick(["modelId"]),
      ),
      query: ListFoundationModelAgreementOffersRequest.mapFields(
        pick(["offerType"]),
      ),
    },
    input: ListFoundationModelAgreementOffersRequest,
    output: ListFoundationModelAgreementOffersResponseContent,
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
      query: ListFoundationModelsRequest.mapFields(
        pick([
          "byOutputModality",
          "byCustomizationType",
          "byProvider",
          "projectIdentifier",
          "byInferenceType",
        ]),
      ),
    },
    input: ListFoundationModelsRequest,
    output: ListFoundationModelsResponseContent,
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
      query: ListGuardrailsRequest.mapFields(
        pick(["maxResults", "nextToken", "guardrailIdentifier"]),
      ),
    },
    input: ListGuardrailsRequest,
    output: ListGuardrailsResponseContent,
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
      query: ListImportedModelsRequest.mapFields(
        pick([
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
    input: ListImportedModelsRequest,
    output: ListImportedModelsResponseContent,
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
      query: ListInferenceProfilesRequest.mapFields(
        pick(["maxResults", "nextToken", "projectIdentifier", "typeEquals"]),
      ).pipe(
        encodeKeys({
          typeEquals: "type",
        }),
      ),
    },
    input: ListInferenceProfilesRequest,
    output: ListInferenceProfilesResponseContent,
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
      query: ListMarketplaceModelEndpointsRequest.mapFields(
        pick(["modelSourceEquals", "maxResults", "nextToken"]),
      ).pipe(
        encodeKeys({
          modelSourceEquals: "modelSourceIdentifier",
        }),
      ),
    },
    input: ListMarketplaceModelEndpointsRequest,
    output: ListMarketplaceModelEndpointsResponseContent,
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
      query: ListModelCopyJobsRequest.mapFields(
        pick([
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
        encodeKeys({
          targetModelNameContains: "outputModelNameContains",
        }),
      ),
    },
    input: ListModelCopyJobsRequest,
    output: ListModelCopyJobsResponseContent,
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
      query: ListModelCustomizationJobsRequest.mapFields(
        pick([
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
    input: ListModelCustomizationJobsRequest,
    output: ListModelCustomizationJobsResponseContent,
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
      query: ListModelImportJobsRequest.mapFields(
        pick([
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
    input: ListModelImportJobsRequest,
    output: ListModelImportJobsResponseContent,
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
      query: ListModelInvocationJobsRequest.mapFields(
        pick([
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
    input: ListModelInvocationJobsRequest,
    output: ListModelInvocationJobsResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listProjectsOperation = () =>
  ({
    name: "ListProjects",
    method: "GET",
    path: "/projects",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListProjectsRequest.mapFields(
        pick(["statusFilter", "nextToken", "maxResults"]),
      ),
    },
    input: ListProjectsRequest,
    output: ListProjectsResponseContent,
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
      query: ListPromptRoutersRequest.mapFields(
        pick(["maxResults", "nextToken", "type"]),
      ),
    },
    input: ListPromptRoutersRequest,
    output: ListPromptRoutersResponseContent,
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
      query: ListProvisionedModelThroughputsRequest.mapFields(
        pick([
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
    input: ListProvisionedModelThroughputsRequest,
    output: ListProvisionedModelThroughputsResponseContent,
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
      payload: ListTagsForResourceRequest.mapFields(pick(["resourceARN"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const listTrustedAccessProgramsOperation = () =>
  ({
    name: "ListTrustedAccessPrograms",
    method: "GET",
    path: "/trusted-access-programs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListTrustedAccessProgramsRequest.mapFields(
        pick(["maxResults", "nextToken", "projectIdentifier"]),
      ),
    },
    input: ListTrustedAccessProgramsRequest,
    output: ListTrustedAccessProgramsResponseContent,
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
      payload: PutAccountDataRetentionRequest.mapFields(pick(["mode"])),
    },
    input: PutAccountDataRetentionRequest,
    output: PutAccountDataRetentionResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putAccountDataRetentionStorageOperation = () =>
  ({
    name: "PutAccountDataRetentionStorage",
    method: "PUT",
    path: "/v1/data_retention/storage/:modelProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutAccountDataRetentionStorageRequest.mapFields(
        pick(["modelProvider"]),
      ),
      payload: PutAccountDataRetentionStorageRequest.mapFields(
        pick(["storageConfiguration", "storageDestination"]),
      ),
    },
    input: PutAccountDataRetentionStorageRequest,
    output: PutAccountDataRetentionStorageResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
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
      payload: PutEnforcedGuardrailConfigurationRequest.mapFields(
        pick(["configId", "guardrailInferenceConfig"]),
      ),
    },
    input: PutEnforcedGuardrailConfigurationRequest,
    output: PutEnforcedGuardrailConfigurationResponseContent,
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
      payload: PutModelInvocationLoggingConfigurationRequest.mapFields(
        pick(["loggingConfig"]),
      ),
    },
    input: PutModelInvocationLoggingConfigurationRequest,
    output: Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putOrganizationDataRetentionStorageOperation = () =>
  ({
    name: "PutOrganizationDataRetentionStorage",
    method: "PUT",
    path: "/v1/data_retention/organization-storage/:modelProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutOrganizationDataRetentionStorageRequest.mapFields(
        pick(["modelProvider"]),
      ),
      payload: PutOrganizationDataRetentionStorageRequest.mapFields(
        pick(["storageConfiguration", "storageDestination"]),
      ),
    },
    input: PutOrganizationDataRetentionStorageRequest,
    output: PutOrganizationDataRetentionStorageResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putProjectDataRetentionStorageOperation = () =>
  ({
    name: "PutProjectDataRetentionStorage",
    method: "PUT",
    path: "/v1/projects/:projectIdentifier/data_retention/storage/:modelProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutProjectDataRetentionStorageRequest.mapFields(
        pick(["modelProvider", "projectIdentifier"]),
      ),
      payload: PutProjectDataRetentionStorageRequest.mapFields(
        pick(["storageConfiguration", "storageDestination"]),
      ),
    },
    input: PutProjectDataRetentionStorageRequest,
    output: PutProjectDataRetentionStorageResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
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
      payload: PutResourcePolicyRequest.mapFields(
        pick(["resourcePolicy", "resourceArn"]),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putTrustedAccessProgramAccountEnrollmentOperation = () =>
  ({
    name: "PutTrustedAccessProgramAccountEnrollment",
    method: "PUT",
    path: "/trusted-access-programs/:programIdentifier/account-enrollment",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutTrustedAccessProgramAccountEnrollmentRequest.mapFields(
        pick(["programIdentifier"]),
      ),
      payload: PutTrustedAccessProgramAccountEnrollmentRequest.mapFields(
        pick(["optIn"]),
      ),
    },
    input: PutTrustedAccessProgramAccountEnrollmentRequest,
    output: PutTrustedAccessProgramAccountEnrollmentResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putTrustedAccessProgramOrganizationEnrollmentOperation = () =>
  ({
    name: "PutTrustedAccessProgramOrganizationEnrollment",
    method: "PUT",
    path: "/trusted-access-programs/:programIdentifier/organization-enrollment",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutTrustedAccessProgramOrganizationEnrollmentRequest.mapFields(
        pick(["programIdentifier"]),
      ),
      payload: PutTrustedAccessProgramOrganizationEnrollmentRequest.mapFields(
        pick(["optIn"]),
      ),
    },
    input: PutTrustedAccessProgramOrganizationEnrollmentRequest,
    output: PutTrustedAccessProgramOrganizationEnrollmentResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const putTrustedAccessProgramProjectEnrollmentOperation = () =>
  ({
    name: "PutTrustedAccessProgramProjectEnrollment",
    method: "PUT",
    path: "/trusted-access-programs/:programIdentifier/project-enrollment/:projectIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutTrustedAccessProgramProjectEnrollmentRequest.mapFields(
        pick(["programIdentifier", "projectIdentifier"]),
      ),
      payload: PutTrustedAccessProgramProjectEnrollmentRequest.mapFields(
        pick(["optIn"]),
      ),
    },
    input: PutTrustedAccessProgramProjectEnrollmentRequest,
    output: PutTrustedAccessProgramProjectEnrollmentResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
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
      payload: PutUseCaseForModelAccessRequest.mapFields(pick(["formData"])),
    },
    input: PutUseCaseForModelAccessRequest,
    output: Empty(201),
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
      params: RegisterMarketplaceModelEndpointRequest.mapFields(
        pick(["endpointIdentifier"]),
      ),
      payload: RegisterMarketplaceModelEndpointRequest.mapFields(
        pick(["modelSourceIdentifier"]),
      ),
    },
    input: RegisterMarketplaceModelEndpointRequest,
    output: RegisterMarketplaceModelEndpointResponseContent,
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
      params: StartAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
        pick(["policyArn", "buildWorkflowType"]),
      ),
      headers: StartAutomatedReasoningPolicyBuildWorkflowRequest.mapFields(
        pick(["clientRequestToken"]),
      ).pipe(
        encodeKeys({
          clientRequestToken: "x-amz-client-token",
        }),
      ),
      payload: StartAutomatedReasoningPolicyBuildWorkflowRequest.pipe(
        encodeTo(
          awsJsonPayloadText(
            StartAutomatedReasoningPolicyBuildWorkflowRequest.fields
              .sourceContent,
          ),
          {
            encode: transform((value) => value.sourceContent),
            decode: forbidden(() => "Request encoder only"),
          },
        ),
        asText({
          contentType: "application/json",
        }),
      ),
    },
    input: StartAutomatedReasoningPolicyBuildWorkflowRequest,
    output: StartAutomatedReasoningPolicyBuildWorkflowResponseContent,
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
      params: StartAutomatedReasoningPolicyTestWorkflowRequest.mapFields(
        pick(["policyArn", "buildWorkflowId"]),
      ),
      payload: StartAutomatedReasoningPolicyTestWorkflowRequest.mapFields(
        pick(["clientRequestToken", "testCaseIds"]),
      ),
    },
    input: StartAutomatedReasoningPolicyTestWorkflowRequest,
    output: StartAutomatedReasoningPolicyTestWorkflowResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceInUseException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const startTrustedAccessProgramAccountApplicationOperation = () =>
  ({
    name: "StartTrustedAccessProgramAccountApplication",
    method: "POST",
    path: "/trusted-access-programs/:programIdentifier/account-application",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartTrustedAccessProgramAccountApplicationRequest.mapFields(
        pick(["programIdentifier"]),
      ),
    },
    input: StartTrustedAccessProgramAccountApplicationRequest,
    output: StartTrustedAccessProgramAccountApplicationResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const startTrustedAccessProgramOrganizationApplicationOperation = () =>
  ({
    name: "StartTrustedAccessProgramOrganizationApplication",
    method: "POST",
    path: "/trusted-access-programs/:programIdentifier/organization-application",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartTrustedAccessProgramOrganizationApplicationRequest.mapFields(
        pick(["programIdentifier"]),
      ),
    },
    input: StartTrustedAccessProgramOrganizationApplicationRequest,
    output: StartTrustedAccessProgramOrganizationApplicationResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

const startTrustedAccessProgramProjectApplicationOperation = () =>
  ({
    name: "StartTrustedAccessProgramProjectApplication",
    method: "POST",
    path: "/trusted-access-programs/:programIdentifier/project-application/:projectIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartTrustedAccessProgramProjectApplicationRequest.mapFields(
        pick(["programIdentifier", "projectIdentifier"]),
      ),
    },
    input: StartTrustedAccessProgramProjectApplicationRequest,
    output: StartTrustedAccessProgramProjectApplicationResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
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
      params: StopAdvancedPromptOptimizationJobRequest.mapFields(
        pick(["jobIdentifier"]),
      ),
    },
    input: StopAdvancedPromptOptimizationJobRequest,
    output: Empty(200),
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
      params: StopEvaluationJobRequest.mapFields(pick(["jobIdentifier"])),
    },
    input: StopEvaluationJobRequest,
    output: Empty(200),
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
      params: StopModelCustomizationJobRequest.mapFields(
        pick(["jobIdentifier"]),
      ),
    },
    input: StopModelCustomizationJobRequest,
    output: Empty(200),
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
      params: StopModelInvocationJobRequest.mapFields(pick(["jobIdentifier"])),
    },
    input: StopModelInvocationJobRequest,
    output: Empty(200),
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
      payload: TagResourceRequest.mapFields(pick(["resourceARN", "tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      payload: UntagResourceRequest.mapFields(pick(["tagKeys", "resourceARN"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateAutomatedReasoningPolicyRequest.mapFields(
        pick(["policyArn"]),
      ),
      payload: UpdateAutomatedReasoningPolicyRequest.mapFields(
        pick(["name", "description", "policyDefinition"]),
      ),
    },
    input: UpdateAutomatedReasoningPolicyRequest,
    output: UpdateAutomatedReasoningPolicyResponseContent,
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
      params: UpdateAutomatedReasoningPolicyAnnotationsRequest.mapFields(
        pick(["policyArn", "buildWorkflowId"]),
      ),
      payload: UpdateAutomatedReasoningPolicyAnnotationsRequest.mapFields(
        pick(["lastUpdatedAnnotationSetHash", "annotations"]),
      ),
    },
    input: UpdateAutomatedReasoningPolicyAnnotationsRequest,
    output: UpdateAutomatedReasoningPolicyAnnotationsResponseContent,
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
      params: UpdateAutomatedReasoningPolicyTestCaseRequest.mapFields(
        pick(["policyArn", "testCaseId"]),
      ),
      payload: UpdateAutomatedReasoningPolicyTestCaseRequest.mapFields(
        pick([
          "queryContent",
          "clientRequestToken",
          "guardContent",
          "lastUpdatedAt",
          "confidenceThreshold",
          "expectedAggregatedFindingsResult",
        ]),
      ),
    },
    input: UpdateAutomatedReasoningPolicyTestCaseRequest,
    output: UpdateAutomatedReasoningPolicyTestCaseResponseContent,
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
      params: UpdateCustomModelDeploymentRequest.mapFields(
        pick(["customModelDeploymentIdentifier"]),
      ),
      payload: UpdateCustomModelDeploymentRequest.mapFields(pick(["modelArn"])),
    },
    input: UpdateCustomModelDeploymentRequest,
    output: UpdateCustomModelDeploymentResponseContent,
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
      params: UpdateGuardrailRequest.mapFields(pick(["guardrailIdentifier"])),
      payload: UpdateGuardrailRequest.mapFields(
        pick([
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
    input: UpdateGuardrailRequest,
    output: UpdateGuardrailResponseContent,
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
      params: UpdateMarketplaceModelEndpointRequest.mapFields(
        pick(["endpointArn"]),
      ),
      payload: UpdateMarketplaceModelEndpointRequest.mapFields(
        pick(["clientRequestToken", "endpointConfig"]),
      ),
    },
    input: UpdateMarketplaceModelEndpointRequest,
    output: UpdateMarketplaceModelEndpointResponseContent,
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

const updateProjectOperation = () =>
  ({
    name: "UpdateProject",
    method: "POST",
    path: "/projects/:projectIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProjectRequest.mapFields(pick(["projectIdentifier"])),
      payload: UpdateProjectRequest.mapFields(pick(["dataRetention", "name"])),
    },
    input: UpdateProjectRequest,
    output: UpdateProjectResponseContent,
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorConflictException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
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
      params: UpdateProvisionedModelThroughputRequest.mapFields(
        pick(["provisionedModelId"]),
      ),
      payload: UpdateProvisionedModelThroughputRequest.mapFields(
        pick(["desiredProvisionedModelName", "desiredModelId"]),
      ),
    },
    input: UpdateProvisionedModelThroughputRequest,
    output: Empty(200),
    errors: [
      bedrockErrorAccessDeniedException,
      bedrockErrorInternalServerException,
      bedrockErrorResourceNotFoundException,
      bedrockErrorThrottlingException,
      bedrockErrorValidationException,
    ],
  }) as const;

/** Archives a project. Archiving is terminal; there is no delete. Archiving an already-archived project succeeds without effect. The default project cannot be archived. */
export const makeArchiveProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(archiveProjectOperation()),
  );

/** Deletes one or more advanced prompt optimization jobs. */
export const makeBatchDeleteAdvancedPromptOptimizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      batchDeleteAdvancedPromptOptimizationJobOperation(),
    ),
  );

/** Deletes a batch of evaluation jobs. An evaluation job can only be deleted if it has following status FAILED, COMPLETED, and STOPPED. You can request up to 25 model evaluation jobs be deleted in a single request. */
export const makeBatchDeleteEvaluationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(batchDeleteEvaluationJobOperation()),
  );

/** Cancels a running Automated Reasoning policy build workflow. This stops the policy generation process and prevents further processing of the source documents. Success means AWS accepted the request. */
export const makeCancelAutomatedReasoningPolicyBuildWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      cancelAutomatedReasoningPolicyBuildWorkflowOperation(),
    ),
  );

/** Creates an advanced prompt optimization job. The job optimizes your prompt templates for specific models using your evaluation dataset and criteria. */
export const makeCreateAdvancedPromptOptimizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createAdvancedPromptOptimizationJobOperation(),
    ),
  );

/** Creates an Automated Reasoning policy for Amazon Bedrock Guardrails. Automated Reasoning policies use mathematical techniques to detect hallucinations, suggest corrections, and highlight unstated assumptions in the responses of your GenAI application. */
export const makeCreateAutomatedReasoningPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createAutomatedReasoningPolicyOperation(),
    ),
  );

/** Creates a test for an Automated Reasoning policy. Tests validate that your policy works as expected by providing sample inputs and expected outcomes. Use tests to verify policy behavior before deploying to production. */
export const makeCreateAutomatedReasoningPolicyTestCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createAutomatedReasoningPolicyTestCaseOperation(),
    ),
  );

/** Creates a new version of an existing Automated Reasoning policy. This allows you to iterate on your policy rules while maintaining previous versions for rollback or comparison purposes. */
export const makeCreateAutomatedReasoningPolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createAutomatedReasoningPolicyVersionOperation(),
    ),
  );

/** Creates a new custom model in Amazon Bedrock. After the model is active, you can use it for inference. */
export const makeCreateCustomModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createCustomModelOperation()),
  );

/** Deploys a custom model for on-demand inference in Amazon Bedrock. After you deploy your custom model, you use the deployment's Amazon Resource Name (ARN) as the modelId parameter when you submit prompts and generate responses with model inference. */
export const makeCreateCustomModelDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createCustomModelDeploymentOperation()),
  );

/** Creates an evaluation job. */
export const makeCreateEvaluationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createEvaluationJobOperation()),
  );

/** Request a model access agreement for the specified model. */
export const makeCreateFoundationModelAgreement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createFoundationModelAgreementOperation(),
    ),
  );

/** Creates a guardrail to block topics and to implement safeguards for your generative AI applications. */
export const makeCreateGuardrail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createGuardrailOperation()),
  );

/** Creates a version of the guardrail. Use this API to create a snapshot of the guardrail when you are satisfied with a configuration, or to compare the configuration with another version. */
export const makeCreateGuardrailVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createGuardrailVersionOperation()),
  );

/** Creates an application inference profile to track metrics and costs when invoking a model. To create an application inference profile for a foundation model in one region, specify the ARN of the model in that region. To create an application inference profile for a foundation model across multiple regions, specify the ARN of the system-defined inference profile that contains the regions that you want to route requests to. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. */
export const makeCreateInferenceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createInferenceProfileOperation()),
  );

/** Creates an endpoint for a model from Amazon Bedrock Marketplace. The endpoint is hosted by Amazon SageMaker. */
export const makeCreateMarketplaceModelEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createMarketplaceModelEndpointOperation(),
    ),
  );

/** Copies a model to another region so that it can be used there. For more information, see Copy models to be used in other regions in the Amazon Bedrock User Guide. */
export const makeCreateModelCopyJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createModelCopyJobOperation()),
  );

/** Creates a fine-tuning job to customize a base model. */
export const makeCreateModelCustomizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createModelCustomizationJobOperation()),
  );

/** Creates a model import job to import model that you have customized in other environments, such as Amazon SageMaker. For more information, see Import a customized model */
export const makeCreateModelImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createModelImportJobOperation()),
  );

/** Creates a batch inference job to invoke a model on multiple prompts. Format your data according to Format your inference data and upload it to an Amazon S3 bucket. For more information, see Process multiple prompts with batch inference. */
export const makeCreateModelInvocationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createModelInvocationJobOperation()),
  );

/** Creates a project: a workload boundary within the account that inference requests can be associated with. */
export const makeCreateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createProjectOperation()),
  );

/** Creates a prompt router that manages the routing of requests between multiple foundation models based on the routing criteria. */
export const makeCreatePromptRouter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(createPromptRouterOperation()),
  );

/** Creates dedicated throughput for a base or custom model with the model units and for the duration that you specify. For pricing details, see Amazon Bedrock Pricing. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. */
export const makeCreateProvisionedModelThroughput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      createProvisionedModelThroughputOperation(),
    ),
  );

/** Deletes your account's retention storage configuration for a model provider. Deleting an absent configuration succeeds. You do not need to participate in the program to delete the configuration. You can delete it even if your account is ineligible or its eligibility is revoked. Success means AWS accepted the request. */
export const makeDeleteAccountDataRetentionStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteAccountDataRetentionStorageOperation(),
    ),
  );

/** Deletes an Automated Reasoning policy or policy version. This operation is idempotent. If you delete a policy more than once, each call succeeds. Deleting a policy removes it permanently and cannot be undone. Success means AWS accepted the request. */
export const makeDeleteAutomatedReasoningPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteAutomatedReasoningPolicyOperation(),
    ),
  );

/** Deletes an Automated Reasoning policy build workflow and its associated artifacts. This permanently removes the workflow history and any generated assets. Success means AWS accepted the request. */
export const makeDeleteAutomatedReasoningPolicyBuildWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteAutomatedReasoningPolicyBuildWorkflowOperation(),
    ),
  );

/** Deletes an Automated Reasoning policy test. This operation is idempotent; if you delete a test more than once, each call succeeds. Success means AWS accepted the request. */
export const makeDeleteAutomatedReasoningPolicyTestCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteAutomatedReasoningPolicyTestCaseOperation(),
    ),
  );

/** Deletes a custom model that you created earlier. For more information, see Custom models in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeDeleteCustomModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteCustomModelOperation()),
  );

/** Deletes a custom model deployment. This operation stops the deployment and removes it from your account. After deletion, the deployment ARN can no longer be used for inference requests. Success means AWS accepted the request. */
export const makeDeleteCustomModelDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteCustomModelDeploymentOperation()),
  );

/** Deletes the account-level enforced guardrail configuration. Success means AWS accepted the request. */
export const makeDeleteEnforcedGuardrailConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteEnforcedGuardrailConfigurationOperation(),
    ),
  );

/** Delete the model access agreement for the specified model. Success means AWS accepted the request. */
export const makeDeleteFoundationModelAgreement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteFoundationModelAgreementOperation(),
    ),
  );

/** Deletes a guardrail. Success means AWS accepted the request. */
export const makeDeleteGuardrail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteGuardrailOperation()),
  );

/** Deletes a custom model that you imported earlier. For more information, see Import a customized model in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeDeleteImportedModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteImportedModelOperation()),
  );

/** Deletes an application inference profile. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeDeleteInferenceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteInferenceProfileOperation()),
  );

/** Deletes an endpoint for a model from Amazon Bedrock Marketplace. Success means AWS accepted the request. */
export const makeDeleteMarketplaceModelEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteMarketplaceModelEndpointOperation(),
    ),
  );

/** Delete the invocation logging. Success means AWS accepted the request. */
export const makeDeleteModelInvocationLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteModelInvocationLoggingConfigurationOperation(),
    ),
  );

/** Deletes the organization's retention storage configuration for a model provider. The caller must be the organization's management account or a delegated administrator. Deleting an absent configuration succeeds; no program participation is required to delete. Success means AWS accepted the request. */
export const makeDeleteOrganizationDataRetentionStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteOrganizationDataRetentionStorageOperation(),
    ),
  );

/** Deletes a project's retention storage configuration for a model provider. Deleting an absent configuration on an active project succeeds. If the project does not exist or your account does not own it, the operation returns ResourceNotFoundException. For an archived project, the operation returns ValidationException. You can read the archived project's stored configuration until Amazon Bedrock purges the project. You do not need to participate in the program to delete the configuration. Success means AWS accepted the request. */
export const makeDeleteProjectDataRetentionStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteProjectDataRetentionStorageOperation(),
    ),
  );

/** Deletes a specified prompt router. This action cannot be undone. Success means AWS accepted the request. */
export const makeDeletePromptRouter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deletePromptRouterOperation()),
  );

/** Deletes a Provisioned Throughput. You can't delete a Provisioned Throughput before the commitment term is over. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeDeleteProvisionedModelThroughput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deleteProvisionedModelThroughputOperation(),
    ),
  );

/** Deletes a previously created Bedrock resource policy. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(deleteResourcePolicyOperation()),
  );

/** Deregisters an endpoint for a model from Amazon Bedrock Marketplace. This operation removes the endpoint's association with Amazon Bedrock but does not delete the underlying Amazon SageMaker endpoint. Success means AWS accepted the request. */
export const makeDeregisterMarketplaceModelEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      deregisterMarketplaceModelEndpointOperation(),
    ),
  );

/** Exports the policy definition for an Automated Reasoning policy version. Returns the complete policy definition including rules, variables, and custom variable types in a structured format. */
export const makeExportAutomatedReasoningPolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      exportAutomatedReasoningPolicyVersionOperation(),
    ),
  );

/** Returns the account-wide data retention mode for Amazon Bedrock. */
export const makeGetAccountDataRetention = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getAccountDataRetentionOperation()),
  );

/** Returns your account's stored retention storage configuration for a model provider. Amazon Bedrock determines whether the configuration applies when processing an inference request. Returns ResourceNotFoundException when no configuration exists. */
export const makeGetAccountDataRetentionStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAccountDataRetentionStorageOperation(),
    ),
  );

/** Gets information about an advanced prompt optimization job. */
export const makeGetAdvancedPromptOptimizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAdvancedPromptOptimizationJobOperation(),
    ),
  );

/** Retrieves details about an Automated Reasoning policy or policy version. Returns information including the policy definition, metadata, and timestamps. */
export const makeGetAutomatedReasoningPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getAutomatedReasoningPolicyOperation()),
  );

/** Retrieves the current annotations for an Automated Reasoning policy build workflow. Annotations contain corrections to the rules, variables and types to be applied to the policy. */
export const makeGetAutomatedReasoningPolicyAnnotations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyAnnotationsOperation(),
    ),
  );

/** Retrieves detailed information about an Automated Reasoning policy build workflow, including its status, configuration, and metadata. */
export const makeGetAutomatedReasoningPolicyBuildWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyBuildWorkflowOperation(),
    ),
  );

/** Retrieves the resulting assets from a completed Automated Reasoning policy build workflow, including build logs, quality reports, and generated policy artifacts. */
export const makeGetAutomatedReasoningPolicyBuildWorkflowResultAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyBuildWorkflowResultAssetsOperation(),
    ),
  );

/** Retrieves the next test scenario for validating an Automated Reasoning policy. This is used during the interactive policy refinement process to test policy behavior. */
export const makeGetAutomatedReasoningPolicyNextScenario = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyNextScenarioOperation(),
    ),
  );

/** Retrieves details about a specific Automated Reasoning policy test. */
export const makeGetAutomatedReasoningPolicyTestCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyTestCaseOperation(),
    ),
  );

/** Retrieves the test result for a specific Automated Reasoning policy test. Returns detailed validation findings and execution status. */
export const makeGetAutomatedReasoningPolicyTestResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getAutomatedReasoningPolicyTestResultOperation(),
    ),
  );

/** Get the properties associated with a Amazon Bedrock custom model that you have created. For more information, see Custom models in the Amazon Bedrock User Guide. */
export const makeGetCustomModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getCustomModelOperation()),
  );

/** Retrieves information about a custom model deployment, including its status, configuration, and metadata. Use this operation to monitor the deployment status and retrieve details needed for inference requests. */
export const makeGetCustomModelDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getCustomModelDeploymentOperation()),
  );

/** Gets information about an evaluation job, such as the status of the job. */
export const makeGetEvaluationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getEvaluationJobOperation()),
  );

/** Get details about a Amazon Bedrock foundation model. */
export const makeGetFoundationModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getFoundationModelOperation()),
  );

/** Get information about the Foundation model availability. */
export const makeGetFoundationModelAvailability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getFoundationModelAvailabilityOperation(),
    ),
  );

/** Gets details about a guardrail. If you don't specify a version, the response returns details for the DRAFT version. */
export const makeGetGuardrail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getGuardrailOperation()),
  );

/** Gets properties associated with a customized model you imported. */
export const makeGetImportedModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getImportedModelOperation()),
  );

/** Gets information about an inference profile. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. */
export const makeGetInferenceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getInferenceProfileOperation()),
  );

/** Retrieves details about a specific endpoint for a model from Amazon Bedrock Marketplace. */
export const makeGetMarketplaceModelEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getMarketplaceModelEndpointOperation()),
  );

/** Retrieves information about a model copy job. For more information, see Copy models to be used in other regions in the Amazon Bedrock User Guide. */
export const makeGetModelCopyJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getModelCopyJobOperation()),
  );

/** Retrieves the properties associated with a model-customization job, including the status of the job. For more information, see Custom models in the Amazon Bedrock User Guide. */
export const makeGetModelCustomizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getModelCustomizationJobOperation()),
  );

/** Retrieves the properties associated with import model job, including the status of the job. For more information, see Import a customized model in the Amazon Bedrock User Guide. */
export const makeGetModelImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getModelImportJobOperation()),
  );

/** Gets details about a batch inference job. For more information, see Monitor batch inference jobs */
export const makeGetModelInvocationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getModelInvocationJobOperation()),
  );

/** Get the current configuration values for model invocation logging. */
export const makeGetModelInvocationLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getModelInvocationLoggingConfigurationOperation(),
    ),
  );

/** Returns the organization's retention storage configuration for a model provider. The caller must be the organization's management account or a delegated administrator. Returns ResourceNotFoundException when no configuration exists. */
export const makeGetOrganizationDataRetentionStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getOrganizationDataRetentionStorageOperation(),
    ),
  );

/** Retrieves a project. */
export const makeGetProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getProjectOperation()),
  );

/** Returns a project's retention storage configuration for a model provider. Returns ResourceNotFoundException when the project does not exist, is not owned by the calling account, or has no configuration. */
export const makeGetProjectDataRetentionStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getProjectDataRetentionStorageOperation(),
    ),
  );

/** Retrieves details about a prompt router. */
export const makeGetPromptRouter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getPromptRouterOperation()),
  );

/** Returns details for a Provisioned Throughput. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. */
export const makeGetProvisionedModelThroughput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getProvisionedModelThroughputOperation()),
  );

/** Gets the resource policy document for a Bedrock resource */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getResourcePolicyOperation()),
  );

/** Gets trusted access program details and resolves participation for your account and its current organization. If you specify a project, Amazon Bedrock resolves participation for the project, including inheritance from the account and organization. Archived projects remain readable until they expire. Returns the same flat summary as a ListTrustedAccessPrograms item. An absent or invisible program returns ResourceNotFoundException. */
export const makeGetTrustedAccessProgram = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getTrustedAccessProgramOperation()),
  );

/** Gets the calling account's stored enrollment setting for a trusted access program. The account is derived from the authenticated caller. Use GetTrustedAccessProgram to retrieve the resolved participation status, including organization inheritance. If no enrollment is stored, returns inherit without timestamps. */
export const makeGetTrustedAccessProgramAccountEnrollment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getTrustedAccessProgramAccountEnrollmentOperation(),
    ),
  );

/** Gets the current organization's stored enrollment setting for a trusted access program. The organization and payer account are derived from the authenticated context. Requires operation permission and management-account or Bedrock-specific delegated-administrator authority. The setting can differ from the caller's resolved status returned by GetTrustedAccessProgram. If no enrollment is stored, returns inherit without timestamps. */
export const makeGetTrustedAccessProgramOrganizationEnrollment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getTrustedAccessProgramOrganizationEnrollmentOperation(),
    ),
  );

/** Gets a named project's stored enrollment setting for a trusted access program. The project must exist in this Region and be owned by the calling account. Archived projects remain readable until they expire. Use GetTrustedAccessProgram with projectIdentifier to retrieve resolved participation, including account and organization inheritance. If no enrollment is stored, returns inherit without timestamps. */
export const makeGetTrustedAccessProgramProjectEnrollment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      getTrustedAccessProgramProjectEnrollmentOperation(),
    ),
  );

/** Get usecase for model access. */
export const makeGetUseCaseForModelAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(getUseCaseForModelAccessOperation()),
  );

/** Lists the advanced prompt optimization jobs in your account. This call returns one page. Use listAdvancedPromptOptimizationJobsPages to read subsequent pages. */
export const makeListAdvancedPromptOptimizationJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAdvancedPromptOptimizationJobsOperation(),
    ),
  );

/** Lists all Automated Reasoning policies in your account, with optional filtering by policy ARN. This helps you manage and discover existing policies. This call returns one page. Use listAutomatedReasoningPoliciesPages to read subsequent pages. */
export const makeListAutomatedReasoningPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAutomatedReasoningPoliciesOperation(),
    ),
  );

/** Lists all build workflows for an Automated Reasoning policy, showing the history of policy creation and modification attempts. This call returns one page. Use listAutomatedReasoningPolicyBuildWorkflowsPages to read subsequent pages. */
export const makeListAutomatedReasoningPolicyBuildWorkflows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAutomatedReasoningPolicyBuildWorkflowsOperation(),
    ),
  );

/** Lists tests for an Automated Reasoning policy. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listAutomatedReasoningPolicyTestCasesPages to read subsequent pages. */
export const makeListAutomatedReasoningPolicyTestCases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAutomatedReasoningPolicyTestCasesOperation(),
    ),
  );

/** Lists test results for an Automated Reasoning policy, showing how the policy performed against various test scenarios and validation checks. This call returns one page. Use listAutomatedReasoningPolicyTestResultsPages to read subsequent pages. */
export const makeListAutomatedReasoningPolicyTestResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listAutomatedReasoningPolicyTestResultsOperation(),
    ),
  );

/** Lists custom model deployments in your account. You can filter the results by creation time, name, status, and associated model. Use this operation to manage and monitor your custom model deployments. This call returns one page. Use listCustomModelDeploymentsPages to read subsequent pages. */
export const makeListCustomModelDeployments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listCustomModelDeploymentsOperation()),
  );

/** Returns a list of the custom models that you have created with the CreateModelCustomizationJob operation. This call returns one page. Use listCustomModelsPages to read subsequent pages. */
export const makeListCustomModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listCustomModelsOperation()),
  );

/** Lists the account-level enforced guardrail configurations. This call returns one page. Use listEnforcedGuardrailsConfigurationPages to read subsequent pages. */
export const makeListEnforcedGuardrailsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listEnforcedGuardrailsConfigurationOperation(),
    ),
  );

/** Lists all existing evaluation jobs. This call returns one page. Use listEvaluationJobsPages to read subsequent pages. */
export const makeListEvaluationJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listEvaluationJobsOperation()),
  );

/** Get the offers associated with the specified model. */
export const makeListFoundationModelAgreementOffers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listFoundationModelAgreementOffersOperation(),
    ),
  );

/** Lists Amazon Bedrock foundation models that you can use. You can filter the results with the request parameters. For more information, see Foundation models in the Amazon Bedrock User Guide. */
export const makeListFoundationModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listFoundationModelsOperation()),
  );

/** Lists details about all the guardrails in an account. To list the DRAFT version of all your guardrails, don't specify the guardrailIdentifier field. To list all versions of a guardrail, specify the ARN of the guardrail in the guardrailIdentifier field. This call returns one page. Use listGuardrailsPages to read subsequent pages. */
export const makeListGuardrails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listGuardrailsOperation()),
  );

/** Returns a list of models you've imported. You can filter the results to return based on one or more criteria. For more information, see Import a customized model in the Amazon Bedrock User Guide. This call returns one page. Use listImportedModelsPages to read subsequent pages. */
export const makeListImportedModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listImportedModelsOperation()),
  );

/** Returns a list of inference profiles that you can use. For more information, see Increase throughput and resilience with cross-region inference in Amazon Bedrock. in the Amazon Bedrock User Guide. This call returns one page. Use listInferenceProfilesPages to read subsequent pages. */
export const makeListInferenceProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listInferenceProfilesOperation()),
  );

/** Lists the endpoints for models from Amazon Bedrock Marketplace in your Amazon Web Services account. This call returns one page. Use listMarketplaceModelEndpointsPages to read subsequent pages. */
export const makeListMarketplaceModelEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listMarketplaceModelEndpointsOperation()),
  );

/** Returns a list of model copy jobs that you have submitted. You can filter the jobs to return based on one or more criteria. For more information, see Copy models to be used in other regions in the Amazon Bedrock User Guide. This call returns one page. Use listModelCopyJobsPages to read subsequent pages. */
export const makeListModelCopyJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listModelCopyJobsOperation()),
  );

/** Returns a list of model customization jobs that you have submitted. You can filter the jobs to return based on one or more criteria. This call returns one page. Use listModelCustomizationJobsPages to read subsequent pages. */
export const makeListModelCustomizationJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listModelCustomizationJobsOperation()),
  );

/** Returns a list of import jobs you've submitted. You can filter the results to return based on one or more criteria. For more information, see Import a customized model in the Amazon Bedrock User Guide. This call returns one page. Use listModelImportJobsPages to read subsequent pages. */
export const makeListModelImportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listModelImportJobsOperation()),
  );

/** Lists all batch inference jobs in the account. For more information, see View details about a batch inference job. This call returns one page. Use listModelInvocationJobsPages to read subsequent pages. */
export const makeListModelInvocationJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listModelInvocationJobsOperation()),
  );

/** Lists the account's projects. Results are paginated: when the response includes nextToken, pass it in the next request to fetch the following page. Page size is 1-100, default 20. By default every project is returned regardless of status; set statusFilter to list only active or only archived projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listProjectsOperation()),
  );

/** Retrieves a list of prompt routers. This call returns one page. Use listPromptRoutersPages to read subsequent pages. */
export const makeListPromptRouters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listPromptRoutersOperation()),
  );

/** Lists the Provisioned Throughputs in the account. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. This call returns one page. Use listProvisionedModelThroughputsPages to read subsequent pages. */
export const makeListProvisionedModelThroughputs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      listProvisionedModelThroughputsOperation(),
    ),
  );

/** List the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listTagsForResourceOperation()),
  );

/** Lists all trusted access programs visible to your account, ordered by program ID. Amazon Bedrock resolves participation for your account and its current organization. If you specify a project, Amazon Bedrock resolves participation for the project, including inheritance from the account and organization. Archived projects remain readable until they expire. Amazon Bedrock returns all visible programs in one response. This call returns one page. Use listTrustedAccessProgramsPages to read subsequent pages. */
export const makeListTrustedAccessPrograms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(listTrustedAccessProgramsOperation()),
  );

/** Sets the account-wide data retention mode for Amazon Bedrock. */
export const makePutAccountDataRetention = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(putAccountDataRetentionOperation()),
  );

/** Creates or replaces the calling account's retention storage record for a model provider. Amazon Bedrock identifies the account from your authenticated request. Requires resolved trusted access eligibility for a storage-capable program of the provider at a covering scope; otherwise returns ConflictException. Writes replace the whole record; the last write wins. */
export const makePutAccountDataRetentionStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putAccountDataRetentionStorageOperation(),
    ),
  );

/** Sets the account-level enforced guardrail configuration. */
export const makePutEnforcedGuardrailConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putEnforcedGuardrailConfigurationOperation(),
    ),
  );

/** Set the configuration values for model invocation logging. Success means AWS accepted the request. */
export const makePutModelInvocationLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putModelInvocationLoggingConfigurationOperation(),
    ),
  );

/** Creates or replaces the organization's retention storage record for a model provider. The organization is resolved from the authenticated caller's management context; the caller must be the organization's management account or a delegated administrator. Requires resolved organization-scope trusted access eligibility for a storage-capable program of the provider; otherwise returns ConflictException. Writes replace the whole record; the last write wins. */
export const makePutOrganizationDataRetentionStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putOrganizationDataRetentionStorageOperation(),
    ),
  );

/** Creates or replaces a project's retention storage record for a model provider. The project must be active in this AWS Region and owned by the calling account. A missing or unowned project returns ResourceNotFoundException; an archived project returns ValidationException. */
export const makePutProjectDataRetentionStorage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putProjectDataRetentionStorageOperation(),
    ),
  );

/** Adds a resource policy for a Bedrock resource. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(putResourcePolicyOperation()),
  );

/** Sets your account's enrollment preference for a trusted access program. Amazon Bedrock identifies the account from your authenticated request. To enable enrollment, your account needs applicable approval and no applicable revocation, including when you repeat an enabled setting. Otherwise, Amazon Bedrock returns ConflictException and preserves the stored setting. With the required permissions, you can set disabled or inherit even if your account is ineligible or its eligibility is revoked. */
export const makePutTrustedAccessProgramAccountEnrollment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putTrustedAccessProgramAccountEnrollmentOperation(),
    ),
  );

/** Sets the current organization's enrollment preference for a trusted access program. The organization and payer account are derived from the authenticated context. Every write requires operation permission and management-account or Bedrock-specific delegated-administrator authority. Enabling requires approval and no revocation for the organization, including when repeating an enabled setting; otherwise returns ConflictException and preserves the stored setting. Account approval alone is insufficient. If you have the required permissions, you can set the enrollment preference to disabled or inherit even if your organization is ineligible or its eligibility is revoked. */
export const makePutTrustedAccessProgramOrganizationEnrollment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putTrustedAccessProgramOrganizationEnrollmentOperation(),
    ),
  );

/** Sets a named project's enrollment preference for a trusted access program. The project must be active in this Region and owned by the calling account. Enabling requires applicable project, account, or organization approval and no applicable revocation, including when repeating an enabled setting; otherwise returns ConflictException and preserves the stored setting. Authorized disable and inherit writes are allowed while ineligible or revoked. Archived projects reject all writes with ValidationException. */
export const makePutTrustedAccessProgramProjectEnrollment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      putTrustedAccessProgramProjectEnrollmentOperation(),
    ),
  );

/** Put usecase for model access. Success means AWS accepted the request. */
export const makePutUseCaseForModelAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(putUseCaseForModelAccessOperation()),
  );

/** Registers an existing Amazon SageMaker endpoint with Amazon Bedrock Marketplace, allowing it to be used with Amazon Bedrock APIs. */
export const makeRegisterMarketplaceModelEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      registerMarketplaceModelEndpointOperation(),
    ),
  );

/** Starts a new build workflow for an Automated Reasoning policy. This initiates the process of analyzing source documents and generating policy rules, variables, and types. */
export const makeStartAutomatedReasoningPolicyBuildWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      startAutomatedReasoningPolicyBuildWorkflowOperation(),
    ),
  );

/** Initiates a test workflow to validate Automated Reasoning policy tests. The workflow executes the specified tests against the policy and generates validation results. */
export const makeStartAutomatedReasoningPolicyTestWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      startAutomatedReasoningPolicyTestWorkflowOperation(),
    ),
  );

/** Prepare a provider application handoff for the calling account. This does not submit an application, grant eligibility, or change enrollment. Programs without self-service applications return ValidationException with guidance to contact the AWS account team. Repeated calls can issue fresh tokens. Successful responses use Cache-Control: no-store. */
export const makeStartTrustedAccessProgramAccountApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      startTrustedAccessProgramAccountApplicationOperation(),
    ),
  );

/** Prepare a provider application handoff for the calling account's current organization. Requires operation permission and management-account or Bedrock-specific delegated-administrator authority. This does not submit an application, grant eligibility, or change enrollment. Programs without self-service applications return ValidationException with guidance to contact the AWS account team. Repeated calls can issue fresh tokens. Successful responses use Cache-Control: no-store. */
export const makeStartTrustedAccessProgramOrganizationApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      startTrustedAccessProgramOrganizationApplicationOperation(),
    ),
  );

/** Prepare a provider application handoff for a named project. The project must be active in this Region and owned by the calling account. Archived projects return ValidationException. This does not submit an application, grant eligibility, or change enrollment. Programs without self-service applications return ValidationException with guidance to contact the AWS account team. Repeated calls can issue fresh tokens. Successful responses use Cache-Control: no-store. */
export const makeStartTrustedAccessProgramProjectApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      startTrustedAccessProgramProjectApplicationOperation(),
    ),
  );

/** Stops an advanced prompt optimization job that is in progress. Success means AWS accepted the request. */
export const makeStopAdvancedPromptOptimizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      stopAdvancedPromptOptimizationJobOperation(),
    ),
  );

/** Stops an evaluation job that is current being created or running. Success means AWS accepted the request. */
export const makeStopEvaluationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(stopEvaluationJobOperation()),
  );

/** Stops an active model customization job. For more information, see Custom models in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeStopModelCustomizationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(stopModelCustomizationJobOperation()),
  );

/** Stops a batch inference job. You're only charged for tokens that were already processed. For more information, see Stop a batch inference job. Success means AWS accepted the request. */
export const makeStopModelInvocationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(stopModelInvocationJobOperation()),
  );

/** Associate tags with a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(tagResourceOperation()),
  );

/** Remove one or more tags from a resource. For more information, see Tagging resources in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(untagResourceOperation()),
  );

/** Updates an existing Automated Reasoning policy with new rules, variables, or configuration. This creates a new version of the policy while preserving the previous version. */
export const makeUpdateAutomatedReasoningPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateAutomatedReasoningPolicyOperation(),
    ),
  );

/** Updates the annotations for an Automated Reasoning policy build workflow. This allows you to modify extracted rules, variables, and types before finalizing the policy. */
export const makeUpdateAutomatedReasoningPolicyAnnotations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateAutomatedReasoningPolicyAnnotationsOperation(),
    ),
  );

/** Updates an existing Automated Reasoning policy test. You can modify the content, query, expected result, and confidence threshold. */
export const makeUpdateAutomatedReasoningPolicyTestCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateAutomatedReasoningPolicyTestCaseOperation(),
    ),
  );

/** Updates a custom model deployment with a new custom model. This allows you to deploy updated models without creating new deployment endpoints. */
export const makeUpdateCustomModelDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(updateCustomModelDeploymentOperation()),
  );

/** Updates a guardrail with the values you specify. */
export const makeUpdateGuardrail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(updateGuardrailOperation()),
  );

/** Updates the configuration of an existing endpoint for a model from Amazon Bedrock Marketplace. */
export const makeUpdateMarketplaceModelEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateMarketplaceModelEndpointOperation(),
    ),
  );

/** Updates one mutable project field per call: exactly one of name or dataRetention must be set. The default project and archived projects cannot be updated. */
export const makeUpdateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(updateProjectOperation()),
  );

/** Updates the name or associated model for a Provisioned Throughput. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. Success means AWS accepted the request. */
export const makeUpdateProvisionedModelThroughput = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockService)(
      updateProvisionedModelThroughputOperation(),
    ),
  );

/** The makeBedrockClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listModelImportJobsOperationDefinition = listModelImportJobsOperation();
  const listModelInvocationJobsOperationDefinition =
    listModelInvocationJobsOperation();
  const listProjectsOperationDefinition = listProjectsOperation();
  const listPromptRoutersOperationDefinition = listPromptRoutersOperation();
  const listProvisionedModelThroughputsOperationDefinition =
    listProvisionedModelThroughputsOperation();
  const listTrustedAccessProgramsOperationDefinition =
    listTrustedAccessProgramsOperation();
  return {
    /** Archives a project. Archiving is terminal; there is no delete. Archiving an already-archived project succeeds without effect. The default project cannot be archived. */
    archiveProject: bindOperation(archiveProjectOperation()),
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
    /** Creates a project: a workload boundary within the account that inference requests can be associated with. */
    createProject: bindOperation(createProjectOperation()),
    /** Creates a prompt router that manages the routing of requests between multiple foundation models based on the routing criteria. */
    createPromptRouter: bindOperation(createPromptRouterOperation()),
    /** Creates dedicated throughput for a base or custom model with the model units and for the duration that you specify. For pricing details, see Amazon Bedrock Pricing. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. */
    createProvisionedModelThroughput: bindOperation(
      createProvisionedModelThroughputOperation(),
    ),
    /** Deletes your account's retention storage configuration for a model provider. Deleting an absent configuration succeeds. You do not need to participate in the program to delete the configuration. You can delete it even if your account is ineligible or its eligibility is revoked. Success means AWS accepted the request. */
    deleteAccountDataRetentionStorage: bindOperation(
      deleteAccountDataRetentionStorageOperation(),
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
    /** Deletes the organization's retention storage configuration for a model provider. The caller must be the organization's management account or a delegated administrator. Deleting an absent configuration succeeds; no program participation is required to delete. Success means AWS accepted the request. */
    deleteOrganizationDataRetentionStorage: bindOperation(
      deleteOrganizationDataRetentionStorageOperation(),
    ),
    /** Deletes a project's retention storage configuration for a model provider. Deleting an absent configuration on an active project succeeds. If the project does not exist or your account does not own it, the operation returns ResourceNotFoundException. For an archived project, the operation returns ValidationException. You can read the archived project's stored configuration until Amazon Bedrock purges the project. You do not need to participate in the program to delete the configuration. Success means AWS accepted the request. */
    deleteProjectDataRetentionStorage: bindOperation(
      deleteProjectDataRetentionStorageOperation(),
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
    getAccountDataRetention: bindOperation(getAccountDataRetentionOperation()),
    /** Returns your account's stored retention storage configuration for a model provider. Amazon Bedrock determines whether the configuration applies when processing an inference request. Returns ResourceNotFoundException when no configuration exists. */
    getAccountDataRetentionStorage: bindOperation(
      getAccountDataRetentionStorageOperation(),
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
    /** Returns the organization's retention storage configuration for a model provider. The caller must be the organization's management account or a delegated administrator. Returns ResourceNotFoundException when no configuration exists. */
    getOrganizationDataRetentionStorage: bindOperation(
      getOrganizationDataRetentionStorageOperation(),
    ),
    /** Retrieves a project. */
    getProject: bindOperation(getProjectOperation()),
    /** Returns a project's retention storage configuration for a model provider. Returns ResourceNotFoundException when the project does not exist, is not owned by the calling account, or has no configuration. */
    getProjectDataRetentionStorage: bindOperation(
      getProjectDataRetentionStorageOperation(),
    ),
    /** Retrieves details about a prompt router. */
    getPromptRouter: bindOperation(getPromptRouterOperation()),
    /** Returns details for a Provisioned Throughput. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. */
    getProvisionedModelThroughput: bindOperation(
      getProvisionedModelThroughputOperation(),
    ),
    /** Gets the resource policy document for a Bedrock resource */
    getResourcePolicy: bindOperation(getResourcePolicyOperation()),
    /** Gets trusted access program details and resolves participation for your account and its current organization. If you specify a project, Amazon Bedrock resolves participation for the project, including inheritance from the account and organization. Archived projects remain readable until they expire. Returns the same flat summary as a ListTrustedAccessPrograms item. An absent or invisible program returns ResourceNotFoundException. */
    getTrustedAccessProgram: bindOperation(getTrustedAccessProgramOperation()),
    /** Gets the calling account's stored enrollment setting for a trusted access program. The account is derived from the authenticated caller. Use GetTrustedAccessProgram to retrieve the resolved participation status, including organization inheritance. If no enrollment is stored, returns inherit without timestamps. */
    getTrustedAccessProgramAccountEnrollment: bindOperation(
      getTrustedAccessProgramAccountEnrollmentOperation(),
    ),
    /** Gets the current organization's stored enrollment setting for a trusted access program. The organization and payer account are derived from the authenticated context. Requires operation permission and management-account or Bedrock-specific delegated-administrator authority. The setting can differ from the caller's resolved status returned by GetTrustedAccessProgram. If no enrollment is stored, returns inherit without timestamps. */
    getTrustedAccessProgramOrganizationEnrollment: bindOperation(
      getTrustedAccessProgramOrganizationEnrollmentOperation(),
    ),
    /** Gets a named project's stored enrollment setting for a trusted access program. The project must exist in this Region and be owned by the calling account. Archived projects remain readable until they expire. Use GetTrustedAccessProgram with projectIdentifier to retrieve resolved participation, including account and organization inheritance. If no enrollment is stored, returns inherit without timestamps. */
    getTrustedAccessProgramProjectEnrollment: bindOperation(
      getTrustedAccessProgramProjectEnrollmentOperation(),
    ),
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
    listModelImportJobs: bindOperation(listModelImportJobsOperationDefinition),
    /** Lists all batch inference jobs in the account. For more information, see View details about a batch inference job. This call returns one page. Use listModelInvocationJobsPages to read subsequent pages. */
    listModelInvocationJobs: bindOperation(
      listModelInvocationJobsOperationDefinition,
    ),
    /** Lists the account's projects. Results are paginated: when the response includes nextToken, pass it in the next request to fetch the following page. Page size is 1-100, default 20. By default every project is returned regardless of status; set statusFilter to list only active or only archived projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
    listProjects: bindOperation(listProjectsOperationDefinition),
    /** Retrieves a list of prompt routers. This call returns one page. Use listPromptRoutersPages to read subsequent pages. */
    listPromptRouters: bindOperation(listPromptRoutersOperationDefinition),
    /** Lists the Provisioned Throughputs in the account. For more information, see Provisioned Throughput in the Amazon Bedrock User Guide. This call returns one page. Use listProvisionedModelThroughputsPages to read subsequent pages. */
    listProvisionedModelThroughputs: bindOperation(
      listProvisionedModelThroughputsOperationDefinition,
    ),
    /** List the tags associated with the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists all trusted access programs visible to your account, ordered by program ID. Amazon Bedrock resolves participation for your account and its current organization. If you specify a project, Amazon Bedrock resolves participation for the project, including inheritance from the account and organization. Archived projects remain readable until they expire. Amazon Bedrock returns all visible programs in one response. This call returns one page. Use listTrustedAccessProgramsPages to read subsequent pages. */
    listTrustedAccessPrograms: bindOperation(
      listTrustedAccessProgramsOperationDefinition,
    ),
    /** Sets the account-wide data retention mode for Amazon Bedrock. */
    putAccountDataRetention: bindOperation(putAccountDataRetentionOperation()),
    /** Creates or replaces the calling account's retention storage record for a model provider. Amazon Bedrock identifies the account from your authenticated request. Requires resolved trusted access eligibility for a storage-capable program of the provider at a covering scope; otherwise returns ConflictException. Writes replace the whole record; the last write wins. */
    putAccountDataRetentionStorage: bindOperation(
      putAccountDataRetentionStorageOperation(),
    ),
    /** Sets the account-level enforced guardrail configuration. */
    putEnforcedGuardrailConfiguration: bindOperation(
      putEnforcedGuardrailConfigurationOperation(),
    ),
    /** Set the configuration values for model invocation logging. Success means AWS accepted the request. */
    putModelInvocationLoggingConfiguration: bindOperation(
      putModelInvocationLoggingConfigurationOperation(),
    ),
    /** Creates or replaces the organization's retention storage record for a model provider. The organization is resolved from the authenticated caller's management context; the caller must be the organization's management account or a delegated administrator. Requires resolved organization-scope trusted access eligibility for a storage-capable program of the provider; otherwise returns ConflictException. Writes replace the whole record; the last write wins. */
    putOrganizationDataRetentionStorage: bindOperation(
      putOrganizationDataRetentionStorageOperation(),
    ),
    /** Creates or replaces a project's retention storage record for a model provider. The project must be active in this AWS Region and owned by the calling account. A missing or unowned project returns ResourceNotFoundException; an archived project returns ValidationException. */
    putProjectDataRetentionStorage: bindOperation(
      putProjectDataRetentionStorageOperation(),
    ),
    /** Adds a resource policy for a Bedrock resource. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Sets your account's enrollment preference for a trusted access program. Amazon Bedrock identifies the account from your authenticated request. To enable enrollment, your account needs applicable approval and no applicable revocation, including when you repeat an enabled setting. Otherwise, Amazon Bedrock returns ConflictException and preserves the stored setting. With the required permissions, you can set disabled or inherit even if your account is ineligible or its eligibility is revoked. */
    putTrustedAccessProgramAccountEnrollment: bindOperation(
      putTrustedAccessProgramAccountEnrollmentOperation(),
    ),
    /** Sets the current organization's enrollment preference for a trusted access program. The organization and payer account are derived from the authenticated context. Every write requires operation permission and management-account or Bedrock-specific delegated-administrator authority. Enabling requires approval and no revocation for the organization, including when repeating an enabled setting; otherwise returns ConflictException and preserves the stored setting. Account approval alone is insufficient. If you have the required permissions, you can set the enrollment preference to disabled or inherit even if your organization is ineligible or its eligibility is revoked. */
    putTrustedAccessProgramOrganizationEnrollment: bindOperation(
      putTrustedAccessProgramOrganizationEnrollmentOperation(),
    ),
    /** Sets a named project's enrollment preference for a trusted access program. The project must be active in this Region and owned by the calling account. Enabling requires applicable project, account, or organization approval and no applicable revocation, including when repeating an enabled setting; otherwise returns ConflictException and preserves the stored setting. Authorized disable and inherit writes are allowed while ineligible or revoked. Archived projects reject all writes with ValidationException. */
    putTrustedAccessProgramProjectEnrollment: bindOperation(
      putTrustedAccessProgramProjectEnrollmentOperation(),
    ),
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
    /** Prepare a provider application handoff for the calling account. This does not submit an application, grant eligibility, or change enrollment. Programs without self-service applications return ValidationException with guidance to contact the AWS account team. Repeated calls can issue fresh tokens. Successful responses use Cache-Control: no-store. */
    startTrustedAccessProgramAccountApplication: bindOperation(
      startTrustedAccessProgramAccountApplicationOperation(),
    ),
    /** Prepare a provider application handoff for the calling account's current organization. Requires operation permission and management-account or Bedrock-specific delegated-administrator authority. This does not submit an application, grant eligibility, or change enrollment. Programs without self-service applications return ValidationException with guidance to contact the AWS account team. Repeated calls can issue fresh tokens. Successful responses use Cache-Control: no-store. */
    startTrustedAccessProgramOrganizationApplication: bindOperation(
      startTrustedAccessProgramOrganizationApplicationOperation(),
    ),
    /** Prepare a provider application handoff for a named project. The project must be active in this Region and owned by the calling account. Archived projects return ValidationException. This does not submit an application, grant eligibility, or change enrollment. Programs without self-service applications return ValidationException with guidance to contact the AWS account team. Repeated calls can issue fresh tokens. Successful responses use Cache-Control: no-store. */
    startTrustedAccessProgramProjectApplication: bindOperation(
      startTrustedAccessProgramProjectApplicationOperation(),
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
    /** Updates one mutable project field per call: exactly one of name or dataRetention must be set. The default project and archived projects cannot be updated. */
    updateProject: bindOperation(updateProjectOperation()),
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
    listGuardrailsPages: bindOperationPages(listGuardrailsOperationDefinition),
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
    listProjectsPages: bindOperationPages(listProjectsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPromptRoutersPages: bindOperationPages(
      listPromptRoutersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProvisionedModelThroughputsPages: bindOperationPages(
      listProvisionedModelThroughputsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrustedAccessProgramsPages: bindOperationPages(
      listTrustedAccessProgramsOperationDefinition,
    ),
  };
});
