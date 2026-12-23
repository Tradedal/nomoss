import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  CallRateLimitExceededException,
  CancelImageCreationRequest,
  CancelImageCreationResponseContent,
  CancelLifecycleExecutionRequest,
  CancelLifecycleExecutionResponseContent,
  ClientException,
  CreateComponentRequest,
  CreateComponentResponseContent,
  CreateContainerRecipeRequest,
  CreateContainerRecipeResponseContent,
  CreateDistributionConfigurationRequest,
  CreateDistributionConfigurationResponseContent,
  CreateImagePipelineRequest,
  CreateImagePipelineResponseContent,
  CreateImageRecipeRequest,
  CreateImageRecipeResponseContent,
  CreateImageRequest,
  CreateImageResponseContent,
  CreateInfrastructureConfigurationRequest,
  CreateInfrastructureConfigurationResponseContent,
  CreateLifecyclePolicyRequest,
  CreateLifecyclePolicyResponseContent,
  CreateWorkflowRequest,
  CreateWorkflowResponseContent,
  DeleteComponentRequest,
  DeleteComponentResponseContent,
  DeleteContainerRecipeRequest,
  DeleteContainerRecipeResponseContent,
  DeleteDistributionConfigurationRequest,
  DeleteDistributionConfigurationResponseContent,
  DeleteImagePipelineRequest,
  DeleteImagePipelineResponseContent,
  DeleteImageRecipeRequest,
  DeleteImageRecipeResponseContent,
  DeleteImageRequest,
  DeleteImageResponseContent,
  DeleteInfrastructureConfigurationRequest,
  DeleteInfrastructureConfigurationResponseContent,
  DeleteLifecyclePolicyRequest,
  DeleteLifecyclePolicyResponseContent,
  DeleteWorkflowRequest,
  DeleteWorkflowResponseContent,
  DistributeImageRequest,
  DistributeImageResponseContent,
  DryRunOperationException,
  ForbiddenException,
  GetComponentPolicyRequest,
  GetComponentPolicyResponseContent,
  GetComponentRequest,
  GetComponentResponseContent,
  GetContainerRecipePolicyRequest,
  GetContainerRecipePolicyResponseContent,
  GetContainerRecipeRequest,
  GetContainerRecipeResponseContent,
  GetDistributionConfigurationRequest,
  GetDistributionConfigurationResponseContent,
  GetImagePipelineRequest,
  GetImagePipelineResponseContent,
  GetImagePolicyRequest,
  GetImagePolicyResponseContent,
  GetImageRecipePolicyRequest,
  GetImageRecipePolicyResponseContent,
  GetImageRecipeRequest,
  GetImageRecipeResponseContent,
  GetImageRequest,
  GetImageResponseContent,
  GetInfrastructureConfigurationRequest,
  GetInfrastructureConfigurationResponseContent,
  GetLifecycleExecutionRequest,
  GetLifecycleExecutionResponseContent,
  GetLifecyclePolicyRequest,
  GetLifecyclePolicyResponseContent,
  GetMarketplaceResourceRequest,
  GetMarketplaceResourceResponseContent,
  GetWorkflowExecutionRequest,
  GetWorkflowExecutionResponseContent,
  GetWorkflowRequest,
  GetWorkflowResponseContent,
  GetWorkflowStepExecutionRequest,
  GetWorkflowStepExecutionResponseContent,
  IdempotentParameterMismatchException,
  ImportComponentRequest,
  ImportComponentResponseContent,
  ImportDiskImageRequest,
  ImportDiskImageResponseContent,
  ImportVmImageRequest,
  ImportVmImageResponseContent,
  InvalidPaginationTokenException,
  InvalidParameterCombinationException,
  InvalidParameterException,
  InvalidParameterValueException,
  InvalidRequestException,
  InvalidVersionNumberException,
  ListComponentBuildVersionsRequest,
  ListComponentBuildVersionsResponseContent,
  ListComponentsRequest,
  ListComponentsResponseContent,
  ListContainerRecipesRequest,
  ListContainerRecipesResponseContent,
  ListDistributionConfigurationsRequest,
  ListDistributionConfigurationsResponseContent,
  ListImageBuildVersionsRequest,
  ListImageBuildVersionsResponseContent,
  ListImagePackagesRequest,
  ListImagePackagesResponseContent,
  ListImagePipelineImagesRequest,
  ListImagePipelineImagesResponseContent,
  ListImagePipelinesRequest,
  ListImagePipelinesResponseContent,
  ListImageRecipesRequest,
  ListImageRecipesResponseContent,
  ListImageScanFindingAggregationsRequest,
  ListImageScanFindingAggregationsResponseContent,
  ListImageScanFindingsRequest,
  ListImageScanFindingsResponseContent,
  ListImagesRequest,
  ListImagesResponseContent,
  ListInfrastructureConfigurationsRequest,
  ListInfrastructureConfigurationsResponseContent,
  ListLifecycleExecutionResourcesRequest,
  ListLifecycleExecutionResourcesResponseContent,
  ListLifecycleExecutionsRequest,
  ListLifecycleExecutionsResponseContent,
  ListLifecyclePoliciesRequest,
  ListLifecyclePoliciesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListWaitingWorkflowStepsRequest,
  ListWaitingWorkflowStepsResponseContent,
  ListWorkflowBuildVersionsRequest,
  ListWorkflowBuildVersionsResponseContent,
  ListWorkflowExecutionsRequest,
  ListWorkflowExecutionsResponseContent,
  ListWorkflowStepExecutionsRequest,
  ListWorkflowStepExecutionsResponseContent,
  ListWorkflowsRequest,
  ListWorkflowsResponseContent,
  PutComponentPolicyRequest,
  PutComponentPolicyResponseContent,
  PutContainerRecipePolicyRequest,
  PutContainerRecipePolicyResponseContent,
  PutImagePolicyRequest,
  PutImagePolicyResponseContent,
  PutImageRecipePolicyRequest,
  PutImageRecipePolicyResponseContent,
  ResourceAlreadyExistsException,
  ResourceDependencyException,
  ResourceInUseException,
  ResourceNotFoundException,
  RetryImageRequest,
  RetryImageResponseContent,
  SendWorkflowStepActionRequest,
  SendWorkflowStepActionResponseContent,
  ServiceException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  StartImagePipelineExecutionRequest,
  StartImagePipelineExecutionResponseContent,
  StartResourceStateUpdateRequest,
  StartResourceStateUpdateResponseContent,
  TagResourceRequest,
  TooManyRequestsException,
  UntagResourceRequest,
  UpdateDistributionConfigurationRequest,
  UpdateDistributionConfigurationResponseContent,
  UpdateImagePipelineRequest,
  UpdateImagePipelineResponseContent,
  UpdateInfrastructureConfigurationRequest,
  UpdateInfrastructureConfigurationResponseContent,
  UpdateLifecyclePolicyRequest,
  UpdateLifecyclePolicyResponseContent,
} from "./schemas.js";

export const imagebuilderService: AwsServiceDefinition = {
  service: "com.amazonaws.imagebuilder#imagebuilder",
  version: "2019-12-02",
  protocol: "restJson1",
  signingName: "imagebuilder",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://imagebuilder.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://imagebuilder.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://imagebuilder.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://imagebuilder.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://imagebuilder.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://imagebuilder.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://imagebuilder-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://imagebuilder.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://imagebuilder-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://imagebuilder-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://imagebuilder-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://imagebuilder-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://imagebuilder-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://imagebuilder.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://imagebuilder.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://imagebuilder.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://imagebuilder.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://imagebuilder.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://imagebuilder.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://imagebuilder-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://imagebuilder-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://imagebuilder-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://imagebuilder-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://imagebuilder-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://imagebuilder-fips.{region}.api.amazonwebservices.eu",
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

const imagebuilderErrorCallRateLimitExceededException = {
  name: "CallRateLimitExceededException",
  retryable: null,
  schema: CallRateLimitExceededException,
};

const imagebuilderErrorClientException = {
  name: "ClientException",
  retryable: null,
  schema: ClientException,
};

const imagebuilderErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: ForbiddenException,
};

const imagebuilderErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const imagebuilderErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const imagebuilderErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const imagebuilderErrorServiceException = {
  name: "ServiceException",
  retryable: null,
  schema: ServiceException,
};

const imagebuilderErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const imagebuilderErrorDryRunOperationException = {
  name: "DryRunOperationException",
  retryable: null,
  schema: DryRunOperationException,
};

const imagebuilderErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  retryable: null,
  schema: InvalidParameterCombinationException,
};

const imagebuilderErrorInvalidVersionNumberException = {
  name: "InvalidVersionNumberException",
  retryable: null,
  schema: InvalidVersionNumberException,
};

const imagebuilderErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const imagebuilderErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: ResourceAlreadyExistsException,
};

const imagebuilderErrorResourceDependencyException = {
  name: "ResourceDependencyException",
  retryable: null,
  schema: ResourceDependencyException,
};

const imagebuilderErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const imagebuilderErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const imagebuilderErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const imagebuilderErrorInvalidPaginationTokenException = {
  name: "InvalidPaginationTokenException",
  retryable: null,
  schema: InvalidPaginationTokenException,
};

const imagebuilderErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const imagebuilderErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: InvalidParameterValueException,
};

const cancelImageCreationOperation = () =>
  ({
    name: "CancelImageCreation",
    method: "PUT",
    path: "/CancelImageCreation",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CancelImageCreationRequest.mapFields(
        pick(["clientToken", "imageBuildVersionArn"]),
      ),
    },
    input: CancelImageCreationRequest,
    output: CancelImageCreationResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const cancelLifecycleExecutionOperation = () =>
  ({
    name: "CancelLifecycleExecution",
    method: "PUT",
    path: "/CancelLifecycleExecution",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CancelLifecycleExecutionRequest.mapFields(
        pick(["lifecycleExecutionId", "clientToken"]),
      ),
    },
    input: CancelLifecycleExecutionRequest,
    output: CancelLifecycleExecutionResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const createComponentOperation = () =>
  ({
    name: "CreateComponent",
    method: "PUT",
    path: "/CreateComponent",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateComponentRequest.mapFields(
        pick([
          "changeDescription",
          "dryRun",
          "data",
          "clientToken",
          "supportedOsVersions",
          "name",
          "semanticVersion",
          "description",
          "kmsKeyId",
          "uri",
          "platform",
          "tags",
        ]),
      ),
    },
    input: CreateComponentRequest,
    output: CreateComponentResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorDryRunOperationException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidParameterCombinationException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorInvalidVersionNumberException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const createContainerRecipeOperation = () =>
  ({
    name: "CreateContainerRecipe",
    method: "PUT",
    path: "/CreateContainerRecipe",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateContainerRecipeRequest.mapFields(
        pick([
          "components",
          "instanceConfiguration",
          "dryRun",
          "workingDirectory",
          "containerType",
          "dockerfileTemplateData",
          "clientToken",
          "description",
          "tags",
          "imageOsVersionOverride",
          "dockerfileTemplateUri",
          "name",
          "semanticVersion",
          "parentImage",
          "platformOverride",
          "kmsKeyId",
          "targetRepository",
        ]),
      ),
    },
    input: CreateContainerRecipeRequest,
    output: CreateContainerRecipeResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorDryRunOperationException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorInvalidVersionNumberException,
      imagebuilderErrorResourceAlreadyExistsException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const createDistributionConfigurationOperation = () =>
  ({
    name: "CreateDistributionConfiguration",
    method: "PUT",
    path: "/CreateDistributionConfiguration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateDistributionConfigurationRequest.mapFields(
        pick([
          "dryRun",
          "clientToken",
          "name",
          "description",
          "distributions",
          "tags",
        ]),
      ),
    },
    input: CreateDistributionConfigurationRequest,
    output: CreateDistributionConfigurationResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorDryRunOperationException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidParameterCombinationException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceAlreadyExistsException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const createImageOperation = () =>
  ({
    name: "CreateImage",
    method: "PUT",
    path: "/CreateImage",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateImageRequest.mapFields(
        pick([
          "distributionConfigurationArn",
          "clientToken",
          "containerRecipeArn",
          "infrastructureConfigurationArn",
          "executionRole",
          "imageRecipeArn",
          "workflows",
          "imageTestsConfiguration",
          "enhancedImageMetadataEnabled",
          "loggingConfiguration",
          "tags",
          "imageScanningConfiguration",
        ]),
      ),
    },
    input: CreateImageRequest,
    output: CreateImageResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const createImagePipelineOperation = () =>
  ({
    name: "CreateImagePipeline",
    method: "PUT",
    path: "/CreateImagePipeline",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateImagePipelineRequest.mapFields(
        pick([
          "dryRun",
          "clientToken",
          "description",
          "containerRecipeArn",
          "imageRecipeArn",
          "workflows",
          "imageTestsConfiguration",
          "loggingConfiguration",
          "tags",
          "schedule",
          "distributionConfigurationArn",
          "name",
          "infrastructureConfigurationArn",
          "executionRole",
          "enhancedImageMetadataEnabled",
          "imageTags",
          "status",
          "imageScanningConfiguration",
        ]),
      ),
    },
    input: CreateImagePipelineRequest,
    output: CreateImagePipelineResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorDryRunOperationException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceAlreadyExistsException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const createImageRecipeOperation = () =>
  ({
    name: "CreateImageRecipe",
    method: "PUT",
    path: "/CreateImageRecipe",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateImageRecipeRequest.mapFields(
        pick([
          "amiWatermarks",
          "components",
          "dryRun",
          "blockDeviceMappings",
          "workingDirectory",
          "clientToken",
          "description",
          "tags",
          "additionalInstanceConfiguration",
          "name",
          "semanticVersion",
          "parentImage",
          "amiTags",
        ]),
      ),
    },
    input: CreateImageRecipeRequest,
    output: CreateImageRecipeResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorDryRunOperationException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorInvalidVersionNumberException,
      imagebuilderErrorResourceAlreadyExistsException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const createInfrastructureConfigurationOperation = () =>
  ({
    name: "CreateInfrastructureConfiguration",
    method: "PUT",
    path: "/CreateInfrastructureConfiguration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateInfrastructureConfigurationRequest.mapFields(
        pick([
          "subnetId",
          "dryRun",
          "instanceTypes",
          "clientToken",
          "description",
          "tags",
          "resourceTags",
          "terminateInstanceOnFailure",
          "snsTopicArn",
          "securityGroupIds",
          "instanceProfileName",
          "name",
          "logging",
          "keyPair",
          "terminateInstanceOnCompletion",
          "instanceMetadataOptions",
          "parentInstance",
          "placement",
        ]),
      ),
    },
    input: CreateInfrastructureConfigurationRequest,
    output: CreateInfrastructureConfigurationResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorDryRunOperationException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceAlreadyExistsException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const createLifecyclePolicyOperation = () =>
  ({
    name: "CreateLifecyclePolicy",
    method: "PUT",
    path: "/CreateLifecyclePolicy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateLifecyclePolicyRequest.mapFields(
        pick([
          "resourceSelection",
          "dryRun",
          "clientToken",
          "name",
          "description",
          "executionRole",
          "policyDetails",
          "status",
          "resourceType",
          "tags",
        ]),
      ),
    },
    input: CreateLifecyclePolicyRequest,
    output: CreateLifecyclePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorDryRunOperationException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceAlreadyExistsException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const createWorkflowOperation = () =>
  ({
    name: "CreateWorkflow",
    method: "PUT",
    path: "/CreateWorkflow",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateWorkflowRequest.mapFields(
        pick([
          "changeDescription",
          "dryRun",
          "data",
          "clientToken",
          "name",
          "semanticVersion",
          "description",
          "kmsKeyId",
          "type",
          "uri",
          "tags",
        ]),
      ),
    },
    input: CreateWorkflowRequest,
    output: CreateWorkflowResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorDryRunOperationException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidParameterCombinationException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorInvalidVersionNumberException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const deleteComponentOperation = () =>
  ({
    name: "DeleteComponent",
    method: "DELETE",
    path: "/DeleteComponent",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteComponentRequest.mapFields(
        pick(["componentBuildVersionArn"]),
      ),
    },
    input: DeleteComponentRequest,
    output: DeleteComponentResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceDependencyException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const deleteContainerRecipeOperation = () =>
  ({
    name: "DeleteContainerRecipe",
    method: "DELETE",
    path: "/DeleteContainerRecipe",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteContainerRecipeRequest.mapFields(
        pick(["containerRecipeArn"]),
      ),
    },
    input: DeleteContainerRecipeRequest,
    output: DeleteContainerRecipeResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceDependencyException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const deleteDistributionConfigurationOperation = () =>
  ({
    name: "DeleteDistributionConfiguration",
    method: "DELETE",
    path: "/DeleteDistributionConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteDistributionConfigurationRequest.mapFields(
        pick(["distributionConfigurationArn"]),
      ),
    },
    input: DeleteDistributionConfigurationRequest,
    output: DeleteDistributionConfigurationResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceDependencyException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const deleteImageOperation = () =>
  ({
    name: "DeleteImage",
    method: "DELETE",
    path: "/DeleteImage",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteImageRequest.mapFields(pick(["imageBuildVersionArn"])),
    },
    input: DeleteImageRequest,
    output: DeleteImageResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceDependencyException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const deleteImagePipelineOperation = () =>
  ({
    name: "DeleteImagePipeline",
    method: "DELETE",
    path: "/DeleteImagePipeline",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteImagePipelineRequest.mapFields(pick(["imagePipelineArn"])),
    },
    input: DeleteImagePipelineRequest,
    output: DeleteImagePipelineResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceDependencyException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const deleteImageRecipeOperation = () =>
  ({
    name: "DeleteImageRecipe",
    method: "DELETE",
    path: "/DeleteImageRecipe",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteImageRecipeRequest.mapFields(pick(["imageRecipeArn"])),
    },
    input: DeleteImageRecipeRequest,
    output: DeleteImageRecipeResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceDependencyException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const deleteInfrastructureConfigurationOperation = () =>
  ({
    name: "DeleteInfrastructureConfiguration",
    method: "DELETE",
    path: "/DeleteInfrastructureConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteInfrastructureConfigurationRequest.mapFields(
        pick(["infrastructureConfigurationArn"]),
      ),
    },
    input: DeleteInfrastructureConfigurationRequest,
    output: DeleteInfrastructureConfigurationResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceDependencyException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const deleteLifecyclePolicyOperation = () =>
  ({
    name: "DeleteLifecyclePolicy",
    method: "DELETE",
    path: "/DeleteLifecyclePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteLifecyclePolicyRequest.mapFields(
        pick(["lifecyclePolicyArn"]),
      ),
    },
    input: DeleteLifecyclePolicyRequest,
    output: DeleteLifecyclePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceDependencyException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const deleteWorkflowOperation = () =>
  ({
    name: "DeleteWorkflow",
    method: "DELETE",
    path: "/DeleteWorkflow",
    rest: {
      status: 200,
    },
    requestFields: {
      query: DeleteWorkflowRequest.mapFields(pick(["workflowBuildVersionArn"])),
    },
    input: DeleteWorkflowRequest,
    output: DeleteWorkflowResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceDependencyException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const distributeImageOperation = () =>
  ({
    name: "DistributeImage",
    method: "PUT",
    path: "/DistributeImage",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DistributeImageRequest.mapFields(
        pick([
          "distributionConfigurationArn",
          "clientToken",
          "executionRole",
          "sourceImage",
          "loggingConfiguration",
          "tags",
        ]),
      ),
    },
    input: DistributeImageRequest,
    output: DistributeImageResponseContent,
    errors: [
      imagebuilderErrorAccessDeniedException,
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceQuotaExceededException,
      imagebuilderErrorServiceUnavailableException,
      imagebuilderErrorTooManyRequestsException,
    ],
  }) as const;

const getComponentOperation = () =>
  ({
    name: "GetComponent",
    method: "GET",
    path: "/GetComponent",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetComponentRequest.mapFields(pick(["componentBuildVersionArn"])),
    },
    input: GetComponentRequest,
    output: GetComponentResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getComponentPolicyOperation = () =>
  ({
    name: "GetComponentPolicy",
    method: "GET",
    path: "/GetComponentPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetComponentPolicyRequest.mapFields(pick(["componentArn"])),
    },
    input: GetComponentPolicyRequest,
    output: GetComponentPolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getContainerRecipeOperation = () =>
  ({
    name: "GetContainerRecipe",
    method: "GET",
    path: "/GetContainerRecipe",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetContainerRecipeRequest.mapFields(pick(["containerRecipeArn"])),
    },
    input: GetContainerRecipeRequest,
    output: GetContainerRecipeResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getContainerRecipePolicyOperation = () =>
  ({
    name: "GetContainerRecipePolicy",
    method: "GET",
    path: "/GetContainerRecipePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetContainerRecipePolicyRequest.mapFields(
        pick(["containerRecipeArn"]),
      ),
    },
    input: GetContainerRecipePolicyRequest,
    output: GetContainerRecipePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getDistributionConfigurationOperation = () =>
  ({
    name: "GetDistributionConfiguration",
    method: "GET",
    path: "/GetDistributionConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetDistributionConfigurationRequest.mapFields(
        pick(["distributionConfigurationArn"]),
      ),
    },
    input: GetDistributionConfigurationRequest,
    output: GetDistributionConfigurationResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getImageOperation = () =>
  ({
    name: "GetImage",
    method: "GET",
    path: "/GetImage",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetImageRequest.mapFields(pick(["imageBuildVersionArn"])),
    },
    input: GetImageRequest,
    output: GetImageResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getImagePipelineOperation = () =>
  ({
    name: "GetImagePipeline",
    method: "GET",
    path: "/GetImagePipeline",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetImagePipelineRequest.mapFields(pick(["imagePipelineArn"])),
    },
    input: GetImagePipelineRequest,
    output: GetImagePipelineResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getImagePolicyOperation = () =>
  ({
    name: "GetImagePolicy",
    method: "GET",
    path: "/GetImagePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetImagePolicyRequest.mapFields(pick(["imageArn"])),
    },
    input: GetImagePolicyRequest,
    output: GetImagePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getImageRecipeOperation = () =>
  ({
    name: "GetImageRecipe",
    method: "GET",
    path: "/GetImageRecipe",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetImageRecipeRequest.mapFields(pick(["imageRecipeArn"])),
    },
    input: GetImageRecipeRequest,
    output: GetImageRecipeResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getImageRecipePolicyOperation = () =>
  ({
    name: "GetImageRecipePolicy",
    method: "GET",
    path: "/GetImageRecipePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetImageRecipePolicyRequest.mapFields(pick(["imageRecipeArn"])),
    },
    input: GetImageRecipePolicyRequest,
    output: GetImageRecipePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getInfrastructureConfigurationOperation = () =>
  ({
    name: "GetInfrastructureConfiguration",
    method: "GET",
    path: "/GetInfrastructureConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetInfrastructureConfigurationRequest.mapFields(
        pick(["infrastructureConfigurationArn"]),
      ),
    },
    input: GetInfrastructureConfigurationRequest,
    output: GetInfrastructureConfigurationResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getLifecycleExecutionOperation = () =>
  ({
    name: "GetLifecycleExecution",
    method: "GET",
    path: "/GetLifecycleExecution",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetLifecycleExecutionRequest.mapFields(
        pick(["lifecycleExecutionId"]),
      ),
    },
    input: GetLifecycleExecutionRequest,
    output: GetLifecycleExecutionResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getLifecyclePolicyOperation = () =>
  ({
    name: "GetLifecyclePolicy",
    method: "GET",
    path: "/GetLifecyclePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetLifecyclePolicyRequest.mapFields(pick(["lifecyclePolicyArn"])),
    },
    input: GetLifecyclePolicyRequest,
    output: GetLifecyclePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getMarketplaceResourceOperation = () =>
  ({
    name: "GetMarketplaceResource",
    method: "POST",
    path: "/GetMarketplaceResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetMarketplaceResourceRequest.mapFields(
        pick(["resourceArn", "resourceLocation", "resourceType"]),
      ),
    },
    input: GetMarketplaceResourceRequest,
    output: GetMarketplaceResourceResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getWorkflowOperation = () =>
  ({
    name: "GetWorkflow",
    method: "GET",
    path: "/GetWorkflow",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetWorkflowRequest.mapFields(pick(["workflowBuildVersionArn"])),
    },
    input: GetWorkflowRequest,
    output: GetWorkflowResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getWorkflowExecutionOperation = () =>
  ({
    name: "GetWorkflowExecution",
    method: "GET",
    path: "/GetWorkflowExecution",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetWorkflowExecutionRequest.mapFields(
        pick(["workflowExecutionId"]),
      ),
    },
    input: GetWorkflowExecutionRequest,
    output: GetWorkflowExecutionResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const getWorkflowStepExecutionOperation = () =>
  ({
    name: "GetWorkflowStepExecution",
    method: "GET",
    path: "/GetWorkflowStepExecution",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetWorkflowStepExecutionRequest.mapFields(
        pick(["stepExecutionId"]),
      ),
    },
    input: GetWorkflowStepExecutionRequest,
    output: GetWorkflowStepExecutionResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const importComponentOperation = () =>
  ({
    name: "ImportComponent",
    method: "PUT",
    path: "/ImportComponent",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ImportComponentRequest.mapFields(
        pick([
          "changeDescription",
          "data",
          "clientToken",
          "name",
          "semanticVersion",
          "format",
          "description",
          "kmsKeyId",
          "type",
          "uri",
          "platform",
          "tags",
        ]),
      ),
    },
    input: ImportComponentRequest,
    output: ImportComponentResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidParameterCombinationException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorInvalidVersionNumberException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const importDiskImageOperation = () =>
  ({
    name: "ImportDiskImage",
    method: "PUT",
    path: "/ImportDiskImage",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ImportDiskImageRequest.mapFields(
        pick([
          "clientToken",
          "registerImageOptions",
          "description",
          "windowsConfiguration",
          "loggingConfiguration",
          "uri",
          "platform",
          "tags",
          "osVersion",
          "name",
          "semanticVersion",
          "executionRole",
          "infrastructureConfigurationArn",
        ]),
      ),
    },
    input: ImportDiskImageRequest,
    output: ImportDiskImageResponseContent,
    errors: [
      imagebuilderErrorAccessDeniedException,
      imagebuilderErrorClientException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
      imagebuilderErrorTooManyRequestsException,
    ],
  }) as const;

const importVmImageOperation = () =>
  ({
    name: "ImportVmImage",
    method: "PUT",
    path: "/ImportVmImage",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ImportVmImageRequest.mapFields(
        pick([
          "osVersion",
          "clientToken",
          "name",
          "semanticVersion",
          "description",
          "vmImportTaskId",
          "loggingConfiguration",
          "platform",
          "tags",
        ]),
      ),
    },
    input: ImportVmImageRequest,
    output: ImportVmImageResponseContent,
    errors: [
      imagebuilderErrorClientException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listComponentBuildVersionsOperation = () =>
  ({
    name: "ListComponentBuildVersions",
    method: "POST",
    path: "/ListComponentBuildVersions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListComponentBuildVersionsRequest.mapFields(
        pick(["maxResults", "nextToken", "componentVersionArn"]),
      ),
    },
    input: ListComponentBuildVersionsRequest,
    output: ListComponentBuildVersionsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listComponentsOperation = () =>
  ({
    name: "ListComponents",
    method: "POST",
    path: "/ListComponents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListComponentsRequest.mapFields(
        pick(["owner", "maxResults", "nextToken", "byName", "filters"]),
      ),
    },
    input: ListComponentsRequest,
    output: ListComponentsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listContainerRecipesOperation = () =>
  ({
    name: "ListContainerRecipes",
    method: "POST",
    path: "/ListContainerRecipes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListContainerRecipesRequest.mapFields(
        pick(["owner", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListContainerRecipesRequest,
    output: ListContainerRecipesResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listDistributionConfigurationsOperation = () =>
  ({
    name: "ListDistributionConfigurations",
    method: "POST",
    path: "/ListDistributionConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListDistributionConfigurationsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListDistributionConfigurationsRequest,
    output: ListDistributionConfigurationsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listImageBuildVersionsOperation = () =>
  ({
    name: "ListImageBuildVersions",
    method: "POST",
    path: "/ListImageBuildVersions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImageBuildVersionsRequest.mapFields(
        pick(["imageVersionArn", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListImageBuildVersionsRequest,
    output: ListImageBuildVersionsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listImagePackagesOperation = () =>
  ({
    name: "ListImagePackages",
    method: "POST",
    path: "/ListImagePackages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImagePackagesRequest.mapFields(
        pick(["maxResults", "nextToken", "imageBuildVersionArn"]),
      ),
    },
    input: ListImagePackagesRequest,
    output: ListImagePackagesResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listImagePipelineImagesOperation = () =>
  ({
    name: "ListImagePipelineImages",
    method: "POST",
    path: "/ListImagePipelineImages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImagePipelineImagesRequest.mapFields(
        pick(["imagePipelineArn", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListImagePipelineImagesRequest,
    output: ListImagePipelineImagesResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listImagePipelinesOperation = () =>
  ({
    name: "ListImagePipelines",
    method: "POST",
    path: "/ListImagePipelines",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImagePipelinesRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListImagePipelinesRequest,
    output: ListImagePipelinesResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listImageRecipesOperation = () =>
  ({
    name: "ListImageRecipes",
    method: "POST",
    path: "/ListImageRecipes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImageRecipesRequest.mapFields(
        pick(["owner", "maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListImageRecipesRequest,
    output: ListImageRecipesResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listImageScanFindingAggregationsOperation = () =>
  ({
    name: "ListImageScanFindingAggregations",
    method: "POST",
    path: "/ListImageScanFindingAggregations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImageScanFindingAggregationsRequest.mapFields(
        pick(["filter", "nextToken"]),
      ),
    },
    input: ListImageScanFindingAggregationsRequest,
    output: ListImageScanFindingAggregationsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listImageScanFindingsOperation = () =>
  ({
    name: "ListImageScanFindings",
    method: "POST",
    path: "/ListImageScanFindings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImageScanFindingsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListImageScanFindingsRequest,
    output: ListImageScanFindingsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listImagesOperation = () =>
  ({
    name: "ListImages",
    method: "POST",
    path: "/ListImages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImagesRequest.mapFields(
        pick([
          "owner",
          "includeDeprecated",
          "maxResults",
          "nextToken",
          "byName",
          "filters",
        ]),
      ),
    },
    input: ListImagesRequest,
    output: ListImagesResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listInfrastructureConfigurationsOperation = () =>
  ({
    name: "ListInfrastructureConfigurations",
    method: "POST",
    path: "/ListInfrastructureConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListInfrastructureConfigurationsRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListInfrastructureConfigurationsRequest,
    output: ListInfrastructureConfigurationsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listLifecycleExecutionResourcesOperation = () =>
  ({
    name: "ListLifecycleExecutionResources",
    method: "POST",
    path: "/ListLifecycleExecutionResources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListLifecycleExecutionResourcesRequest.mapFields(
        pick([
          "lifecycleExecutionId",
          "maxResults",
          "nextToken",
          "parentResourceId",
        ]),
      ),
    },
    input: ListLifecycleExecutionResourcesRequest,
    output: ListLifecycleExecutionResourcesResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listLifecycleExecutionsOperation = () =>
  ({
    name: "ListLifecycleExecutions",
    method: "POST",
    path: "/ListLifecycleExecutions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListLifecycleExecutionsRequest.mapFields(
        pick(["maxResults", "nextToken", "resourceArn"]),
      ),
    },
    input: ListLifecycleExecutionsRequest,
    output: ListLifecycleExecutionsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listLifecyclePoliciesOperation = () =>
  ({
    name: "ListLifecyclePolicies",
    method: "POST",
    path: "/ListLifecyclePolicies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListLifecyclePoliciesRequest.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListLifecyclePoliciesRequest,
    output: ListLifecyclePoliciesResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      imagebuilderErrorInvalidParameterException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
    ],
  }) as const;

const listWaitingWorkflowStepsOperation = () =>
  ({
    name: "ListWaitingWorkflowSteps",
    method: "POST",
    path: "/ListWaitingWorkflowSteps",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListWaitingWorkflowStepsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListWaitingWorkflowStepsRequest,
    output: ListWaitingWorkflowStepsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listWorkflowBuildVersionsOperation = () =>
  ({
    name: "ListWorkflowBuildVersions",
    method: "POST",
    path: "/ListWorkflowBuildVersions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListWorkflowBuildVersionsRequest.mapFields(
        pick(["workflowVersionArn", "maxResults", "nextToken"]),
      ),
    },
    input: ListWorkflowBuildVersionsRequest,
    output: ListWorkflowBuildVersionsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listWorkflowExecutionsOperation = () =>
  ({
    name: "ListWorkflowExecutions",
    method: "POST",
    path: "/ListWorkflowExecutions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListWorkflowExecutionsRequest.mapFields(
        pick(["maxResults", "nextToken", "imageBuildVersionArn"]),
      ),
    },
    input: ListWorkflowExecutionsRequest,
    output: ListWorkflowExecutionsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listWorkflowStepExecutionsOperation = () =>
  ({
    name: "ListWorkflowStepExecutions",
    method: "POST",
    path: "/ListWorkflowStepExecutions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListWorkflowStepExecutionsRequest.mapFields(
        pick(["maxResults", "nextToken", "workflowExecutionId"]),
      ),
    },
    input: ListWorkflowStepExecutionsRequest,
    output: ListWorkflowStepExecutionsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const listWorkflowsOperation = () =>
  ({
    name: "ListWorkflows",
    method: "POST",
    path: "/ListWorkflows",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListWorkflowsRequest.mapFields(
        pick(["owner", "maxResults", "nextToken", "byName", "filters"]),
      ),
    },
    input: ListWorkflowsRequest,
    output: ListWorkflowsResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidPaginationTokenException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const putComponentPolicyOperation = () =>
  ({
    name: "PutComponentPolicy",
    method: "PUT",
    path: "/PutComponentPolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutComponentPolicyRequest.mapFields(
        pick(["componentArn", "policy"]),
      ),
    },
    input: PutComponentPolicyRequest,
    output: PutComponentPolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidParameterValueException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const putContainerRecipePolicyOperation = () =>
  ({
    name: "PutContainerRecipePolicy",
    method: "PUT",
    path: "/PutContainerRecipePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutContainerRecipePolicyRequest.mapFields(
        pick(["containerRecipeArn", "policy"]),
      ),
    },
    input: PutContainerRecipePolicyRequest,
    output: PutContainerRecipePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidParameterValueException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const putImagePolicyOperation = () =>
  ({
    name: "PutImagePolicy",
    method: "PUT",
    path: "/PutImagePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutImagePolicyRequest.mapFields(pick(["imageArn", "policy"])),
    },
    input: PutImagePolicyRequest,
    output: PutImagePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidParameterValueException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const putImageRecipePolicyOperation = () =>
  ({
    name: "PutImageRecipePolicy",
    method: "PUT",
    path: "/PutImageRecipePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutImageRecipePolicyRequest.mapFields(
        pick(["imageRecipeArn", "policy"]),
      ),
    },
    input: PutImageRecipePolicyRequest,
    output: PutImageRecipePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorInvalidParameterValueException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const retryImageOperation = () =>
  ({
    name: "RetryImage",
    method: "PUT",
    path: "/RetryImage",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: RetryImageRequest.mapFields(
        pick(["clientToken", "imageBuildVersionArn"]),
      ),
    },
    input: RetryImageRequest,
    output: RetryImageResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const sendWorkflowStepActionOperation = () =>
  ({
    name: "SendWorkflowStepAction",
    method: "PUT",
    path: "/SendWorkflowStepAction",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SendWorkflowStepActionRequest.mapFields(
        pick([
          "stepExecutionId",
          "reason",
          "clientToken",
          "action",
          "imageBuildVersionArn",
        ]),
      ),
    },
    input: SendWorkflowStepActionRequest,
    output: SendWorkflowStepActionResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidParameterValueException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const startImagePipelineExecutionOperation = () =>
  ({
    name: "StartImagePipelineExecution",
    method: "PUT",
    path: "/StartImagePipelineExecution",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartImagePipelineExecutionRequest.mapFields(
        pick(["imagePipelineArn", "clientToken", "tags"]),
      ),
    },
    input: StartImagePipelineExecutionRequest,
    output: StartImagePipelineExecutionResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const startResourceStateUpdateOperation = () =>
  ({
    name: "StartResourceStateUpdate",
    method: "PUT",
    path: "/StartResourceStateUpdate",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartResourceStateUpdateRequest.mapFields(
        pick([
          "clientToken",
          "updateAt",
          "resourceArn",
          "executionRole",
          "state",
          "includeResources",
          "exclusionRules",
        ]),
      ),
    },
    input: StartResourceStateUpdateRequest,
    output: StartResourceStateUpdateResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      imagebuilderErrorInvalidParameterException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      imagebuilderErrorInvalidParameterException,
      imagebuilderErrorResourceNotFoundException,
      imagebuilderErrorServiceException,
    ],
  }) as const;

const updateDistributionConfigurationOperation = () =>
  ({
    name: "UpdateDistributionConfiguration",
    method: "PUT",
    path: "/UpdateDistributionConfiguration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateDistributionConfigurationRequest.mapFields(
        pick([
          "distributionConfigurationArn",
          "clientToken",
          "description",
          "distributions",
        ]),
      ),
    },
    input: UpdateDistributionConfigurationRequest,
    output: UpdateDistributionConfigurationResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidParameterCombinationException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const updateImagePipelineOperation = () =>
  ({
    name: "UpdateImagePipeline",
    method: "PUT",
    path: "/UpdateImagePipeline",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateImagePipelineRequest.mapFields(
        pick([
          "imagePipelineArn",
          "clientToken",
          "description",
          "containerRecipeArn",
          "imageRecipeArn",
          "workflows",
          "imageTestsConfiguration",
          "loggingConfiguration",
          "schedule",
          "distributionConfigurationArn",
          "infrastructureConfigurationArn",
          "executionRole",
          "enhancedImageMetadataEnabled",
          "imageTags",
          "status",
          "imageScanningConfiguration",
        ]),
      ),
    },
    input: UpdateImagePipelineRequest,
    output: UpdateImagePipelineResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const updateInfrastructureConfigurationOperation = () =>
  ({
    name: "UpdateInfrastructureConfiguration",
    method: "PUT",
    path: "/UpdateInfrastructureConfiguration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateInfrastructureConfigurationRequest.mapFields(
        pick([
          "subnetId",
          "instanceTypes",
          "clientToken",
          "description",
          "resourceTags",
          "terminateInstanceOnFailure",
          "snsTopicArn",
          "securityGroupIds",
          "instanceProfileName",
          "logging",
          "infrastructureConfigurationArn",
          "keyPair",
          "terminateInstanceOnCompletion",
          "instanceMetadataOptions",
          "parentInstance",
          "placement",
        ]),
      ),
    },
    input: UpdateInfrastructureConfigurationRequest,
    output: UpdateInfrastructureConfigurationResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

const updateLifecyclePolicyOperation = () =>
  ({
    name: "UpdateLifecyclePolicy",
    method: "PUT",
    path: "/UpdateLifecyclePolicy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateLifecyclePolicyRequest.mapFields(
        pick([
          "resourceSelection",
          "clientToken",
          "description",
          "executionRole",
          "policyDetails",
          "lifecyclePolicyArn",
          "status",
          "resourceType",
        ]),
      ),
    },
    input: UpdateLifecyclePolicyRequest,
    output: UpdateLifecyclePolicyResponseContent,
    errors: [
      imagebuilderErrorCallRateLimitExceededException,
      imagebuilderErrorClientException,
      imagebuilderErrorForbiddenException,
      imagebuilderErrorIdempotentParameterMismatchException,
      imagebuilderErrorInvalidParameterCombinationException,
      imagebuilderErrorInvalidRequestException,
      imagebuilderErrorResourceInUseException,
      imagebuilderErrorServiceException,
      imagebuilderErrorServiceUnavailableException,
    ],
  }) as const;

/** Cancels the creation of an image. This operation can only be used on images in a non-terminal state. Cancellation is asynchronous: the request returns immediately, then Image Builder stops the running build and moves the image to the CANCELLED state. Output resources that the build already created, such as AMIs and snapshots, aren't removed. */
export const makeCancelImageCreation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(cancelImageCreationOperation()),
  );

/** Cancels a lifecycle execution – a single run of lifecycle actions that a lifecycle policy or a StartResourceStateUpdate request started. You can only cancel an execution that hasn't reached a terminal state. Cancellation is asynchronous and doesn't undo completed lifecycle actions. */
export const makeCancelLifecycleExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(cancelLifecycleExecutionOperation()),
  );

/** Creates a new component that can be used to build, validate, test, and assess your image. The component is based on a YAML document that you specify using exactly one of the following methods: */
export const makeCreateComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(createComponentOperation()),
  );

/** Creates a new container recipe. Container recipes define how images are configured, tested, and assessed. */
export const makeCreateContainerRecipe = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(createContainerRecipeOperation()),
  );

/** Creates a new distribution configuration. Distribution configurations define and configure the outputs for your images, including the target Regions, accounts, and settings for each Region. */
export const makeCreateDistributionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      createDistributionConfigurationOperation(),
    ),
  );

/** Creates a new image along with all configured output resources defined in the distribution configuration. You must specify exactly one recipe for your image, using either a containerRecipeArn or an imageRecipeArn. */
export const makeCreateImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(createImageOperation()),
  );

/** Creates a new image pipeline. Use image pipelines to automate the creation and distribution of images. You must specify exactly one recipe for the pipeline, using either a containerRecipeArn or an imageRecipeArn. */
export const makeCreateImagePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(createImagePipelineOperation()),
  );

/** Creates a new image recipe. Image recipes define how images are configured, tested, and assessed. */
export const makeCreateImageRecipe = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(createImageRecipeOperation()),
  );

/** Creates a new infrastructure configuration. An infrastructure configuration defines the environment in which your image will be built and tested. */
export const makeCreateInfrastructureConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      createInfrastructureConfigurationOperation(),
    ),
  );

/** Creates a lifecycle policy resource. */
export const makeCreateLifecyclePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(createLifecyclePolicyOperation()),
  );

/** Creates a new workflow or a new version of an existing workflow. If a workflow with the same name and semantic version already exists, and your request changes its configuration, Image Builder creates a new build version. If the configuration is identical to the latest build version, the request fails because that workflow configuration already exists. */
export const makeCreateWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(createWorkflowOperation()),
  );

/** Deletes a component build version. The request fails with ResourceDependencyException if an image recipe or container recipe references this component version. It also fails if the component build version is shared with other accounts. */
export const makeDeleteComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(deleteComponentOperation()),
  );

/** Deletes a container recipe. The request fails with ResourceDependencyException if the recipe is shared with other accounts, or if an image pipeline references it. */
export const makeDeleteContainerRecipe = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(deleteContainerRecipeOperation()),
  );

/** Deletes a distribution configuration. You can't delete a configuration that an image pipeline still references. The request fails with ResourceDependencyException. Update or delete the referencing pipelines first. */
export const makeDeleteDistributionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      deleteDistributionConfigurationOperation(),
    ),
  );

/** Deletes an Image Builder image resource. This does not delete any EC2 AMIs or ECR container images that are created during the image build process. You must clean those up separately, using the appropriate Amazon EC2 or Amazon ECR console actions, or API or CLI commands. */
export const makeDeleteImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(deleteImageOperation()),
  );

/** Deletes an image pipeline. Images that the pipeline created aren't deleted - remove those separately with DeleteImage. You can delete a pipeline while a build that it started is still running. The build continues independently. */
export const makeDeleteImagePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(deleteImagePipelineOperation()),
  );

/** Deletes an image recipe. */
export const makeDeleteImageRecipe = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(deleteImageRecipeOperation()),
  );

/** Deletes an infrastructure configuration. You can't delete a configuration that an image pipeline still references. The request fails with ResourceDependencyException. Update or delete the referencing pipelines first. */
export const makeDeleteInfrastructureConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      deleteInfrastructureConfigurationOperation(),
    ),
  );

/** Deletes the specified lifecycle policy resource. Deleting the policy removes its schedule, so no further lifecycle runs occur for that policy. If a lifecycle execution is in progress for the policy, Image Builder cancels it. Deletion doesn't revert actions that the policy already applied to your resources. */
export const makeDeleteLifecyclePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(deleteLifecyclePolicyOperation()),
  );

/** Deletes a specific workflow resource. You can't delete a workflow build version while an image pipeline references it. The request fails with ResourceDependencyException. */
export const makeDeleteWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(deleteWorkflowOperation()),
  );

/** Distributes an existing AMI to target Regions and accounts without running the full image build process. This operation only runs the distribution phase on an image that has already been built. */
export const makeDistributeImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(distributeImageOperation()),
  );

/** Retrieves a component object. */
export const makeGetComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getComponentOperation()),
  );

/** Retrieves a component policy. */
export const makeGetComponentPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getComponentPolicyOperation()),
  );

/** Retrieves a container recipe. */
export const makeGetContainerRecipe = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getContainerRecipeOperation()),
  );

/** Retrieves the policy for a container recipe. */
export const makeGetContainerRecipePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getContainerRecipePolicyOperation()),
  );

/** Retrieves a distribution configuration. */
export const makeGetDistributionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      getDistributionConfigurationOperation(),
    ),
  );

/** Retrieves an image. */
export const makeGetImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getImageOperation()),
  );

/** Retrieves an image pipeline. */
export const makeGetImagePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getImagePipelineOperation()),
  );

/** Retrieves an image policy. */
export const makeGetImagePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getImagePolicyOperation()),
  );

/** Retrieves an image recipe. */
export const makeGetImageRecipe = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getImageRecipeOperation()),
  );

/** Retrieves an image recipe policy. */
export const makeGetImageRecipePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getImageRecipePolicyOperation()),
  );

/** Retrieves an infrastructure configuration. */
export const makeGetInfrastructureConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      getInfrastructureConfigurationOperation(),
    ),
  );

/** Retrieves runtime information for a lifecycle execution – a single run of lifecycle actions that a lifecycle policy or a StartResourceStateUpdate request started. */
export const makeGetLifecycleExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getLifecycleExecutionOperation()),
  );

/** Retrieves details for the specified image lifecycle policy. */
export const makeGetLifecyclePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getLifecyclePolicyOperation()),
  );

/** Verifies the subscription and performs resource dependency checks on the requested Amazon Web Services Marketplace resource. The caller must be entitled to the resource. For Amazon Web Services Marketplace components, the response contains fields to download the components and their artifacts. */
export const makeGetMarketplaceResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getMarketplaceResourceOperation()),
  );

/** Retrieves a workflow resource object. */
export const makeGetWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getWorkflowOperation()),
  );

/** Retrieves runtime information for a specific runtime instance of the workflow. */
export const makeGetWorkflowExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getWorkflowExecutionOperation()),
  );

/** Retrieves runtime information for a specific runtime instance of the workflow step. */
export const makeGetWorkflowStepExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(getWorkflowStepExecutionOperation()),
  );

/** Imports a component and transforms its data into a component document. For the SHELL format, Image Builder wraps your script in a component document with a single step that runs the script. */
export const makeImportComponent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(importComponentOperation()),
  );

/** Imports a Windows operating system image from a verified Microsoft ISO disk file. The following disk images are supported: */
export const makeImportDiskImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(importDiskImageOperation()),
  );

/** Creates an Image Builder image resource from an Amazon EC2 VM import task. The response returns as soon as Image Builder creates the image resource in the PENDING state. Image Builder then monitors the import task asynchronously. When the task completes, Image Builder records the AMI that it produced as the new image's output resource and marks the image AVAILABLE. You can then use the imported image as the base image for your recipes. */
export const makeImportVmImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(importVmImageOperation()),
  );

/** Returns a list of component build versions for the specified component version ARN. You can only list build versions for components that your account owns. Deprecated build versions aren't included in the results. This call returns one page. Use listComponentBuildVersionsPages to read subsequent pages. */
export const makeListComponentBuildVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      listComponentBuildVersionsOperation(),
    ),
  );

/** Returns the list of components that you have access to. By default, the response doesn't include components in the DEPRECATED state. To list deprecated components, use the status filter with the value DEPRECATED. This call returns one page. Use listComponentsPages to read subsequent pages. */
export const makeListComponents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listComponentsOperation()),
  );

/** Returns a list of container recipes. This call returns one page. Use listContainerRecipesPages to read subsequent pages. */
export const makeListContainerRecipes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listContainerRecipesOperation()),
  );

/** Returns a list of distribution configurations. This call returns one page. Use listDistributionConfigurationsPages to read subsequent pages. */
export const makeListDistributionConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      listDistributionConfigurationsOperation(),
    ),
  );

/** Returns a list of image build versions. This call returns one page. Use listImageBuildVersionsPages to read subsequent pages. */
export const makeListImageBuildVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listImageBuildVersionsOperation()),
  );

/** Lists the packages that are associated with an image build version, as determined by Amazon Web Services Systems Manager Inventory at build time. This call returns one page. Use listImagePackagesPages to read subsequent pages. */
export const makeListImagePackages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listImagePackagesOperation()),
  );

/** Returns a list of images created by the specified pipeline. This call returns one page. Use listImagePipelineImagesPages to read subsequent pages. */
export const makeListImagePipelineImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listImagePipelineImagesOperation()),
  );

/** Returns a list of image pipelines. This call returns one page. Use listImagePipelinesPages to read subsequent pages. */
export const makeListImagePipelines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listImagePipelinesOperation()),
  );

/** Returns a list of image recipes. This call returns one page. Use listImageRecipesPages to read subsequent pages. */
export const makeListImageRecipes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listImageRecipesOperation()),
  );

/** Returns a list of image scan aggregations for your account. You can filter by the type of key that Image Builder uses to group results. For example, if you want to get a list of findings by severity level for one of your pipelines, you might specify your pipeline with the imagePipelineArn filter. If you don't specify a filter, Image Builder returns an aggregation for your account. This call returns one page. Use listImageScanFindingAggregationsPages to read subsequent pages. */
export const makeListImageScanFindingAggregations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      listImageScanFindingAggregationsOperation(),
    ),
  );

/** Returns a list of image scan findings for your account. Amazon Inspector generates the findings when it scans images that have scanning enabled. This call returns one page. Use listImageScanFindingsPages to read subsequent pages. */
export const makeListImageScanFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listImageScanFindingsOperation()),
  );

/** Returns the list of images that you have access to. This call returns one page. Use listImagesPages to read subsequent pages. */
export const makeListImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listImagesOperation()),
  );

/** Returns a list of infrastructure configurations. This call returns one page. Use listInfrastructureConfigurationsPages to read subsequent pages. */
export const makeListInfrastructureConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      listInfrastructureConfigurationsOperation(),
    ),
  );

/** Lists resources that the runtime instance of the image lifecycle identified for lifecycle actions. This call returns one page. Use listLifecycleExecutionResourcesPages to read subsequent pages. */
export const makeListLifecycleExecutionResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      listLifecycleExecutionResourcesOperation(),
    ),
  );

/** Retrieves the lifecycle runtime history for the specified resource. This call returns one page. Use listLifecycleExecutionsPages to read subsequent pages. */
export const makeListLifecycleExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listLifecycleExecutionsOperation()),
  );

/** Retrieves a list of lifecycle policies in your Amazon Web Services account. This call returns one page. Use listLifecyclePoliciesPages to read subsequent pages. */
export const makeListLifecyclePolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listLifecyclePoliciesOperation()),
  );

/** Returns the list of tags for the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listTagsForResourceOperation()),
  );

/** Lists the workflow steps in your Amazon Web Services account that have paused at a WaitForAction step, and are waiting for you to respond. To send a response, call SendWorkflowStepAction. This call returns one page. Use listWaitingWorkflowStepsPages to read subsequent pages. */
export const makeListWaitingWorkflowSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listWaitingWorkflowStepsOperation()),
  );

/** Returns a list of build versions for a specific workflow resource. This call returns one page. Use listWorkflowBuildVersionsPages to read subsequent pages. */
export const makeListWorkflowBuildVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      listWorkflowBuildVersionsOperation(),
    ),
  );

/** Returns a list of workflow runtime instance metadata objects for a specific image build version. This call returns one page. Use listWorkflowExecutionsPages to read subsequent pages. */
export const makeListWorkflowExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listWorkflowExecutionsOperation()),
  );

/** Returns runtime data for each step in a runtime instance of the workflow that you specify in the request. This call returns one page. Use listWorkflowStepExecutionsPages to read subsequent pages. */
export const makeListWorkflowStepExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      listWorkflowStepExecutionsOperation(),
    ),
  );

/** Lists workflow versions based on filtering parameters. To list the build versions of a specific workflow version, call ListWorkflowBuildVersions. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
export const makeListWorkflows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(listWorkflowsOperation()),
  );

/** Applies a policy to a component. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutComponentPolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with. */
export const makePutComponentPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(putComponentPolicyOperation()),
  );

/** Applies a policy to a container recipe. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutContainerRecipePolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with. */
export const makePutContainerRecipePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(putContainerRecipePolicyOperation()),
  );

/** Applies a policy to an image. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutImagePolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with. */
export const makePutImagePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(putImagePolicyOperation()),
  );

/** Applies a policy to an image recipe. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutImageRecipePolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with. */
export const makePutImageRecipePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(putImageRecipePolicyOperation()),
  );

/** Retries a failed or canceled image build without rebuilding the phases that already completed. The image re-runs asynchronously in place: the same build version returns to the test or distribution phase where it failed and continues from there. No new image build version is created. Retry is only supported for AMI-based images. */
export const makeRetryImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(retryImageOperation()),
  );

/** Sends an action to a workflow step that has paused at a WaitForAction step, so that image creation can continue. To find the steps that are waiting for an action, call ListWaitingWorkflowSteps. */
export const makeSendWorkflowStepAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(sendWorkflowStepActionOperation()),
  );

/** Manually triggers a pipeline to create an image. You can start a build this way whether the pipeline is enabled or disabled. The response returns as soon as Image Builder creates the new image resource and queues the build. Use the returned imageBuildVersionArn with GetImage to track build progress. */
export const makeStartImagePipelineExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      startImagePipelineExecutionOperation(),
    ),
  );

/** Begins an ad-hoc state change for the specified image build version. This is a one-time operation - if you schedule the update, it runs only once. If the request includes underlying resources, or schedules the update far enough in the future, Image Builder runs the update as an asynchronous lifecycle execution and returns its identifier. Otherwise, for target states other than DELETED, the state change applies immediately. If a request that starts a lifecycle execution arrives while the image already has one in progress, Image Builder rejects it. */
export const makeStartResourceStateUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(startResourceStateUpdateOperation()),
  );

/** Adds a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(tagResourceOperation()),
  );

/** Removes a tag from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(untagResourceOperation()),
  );

/** Updates a distribution configuration. Distribution configurations define and configure the outputs for your images, including the target Regions, accounts, and settings for each Region. */
export const makeUpdateDistributionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      updateDistributionConfigurationOperation(),
    ),
  );

/** Updates an image pipeline. Use image pipelines to automate the creation and distribution of images. You must specify exactly one recipe for your image, using either a containerRecipeArn or an imageRecipeArn. The recipe must be the same type, image or container, as the pipeline's current recipe. */
export const makeUpdateImagePipeline = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(updateImagePipelineOperation()),
  );

/** Updates an infrastructure configuration. An infrastructure configuration defines the environment in which Image Builder builds and tests your image. */
export const makeUpdateInfrastructureConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(
      updateInfrastructureConfigurationOperation(),
    ),
  );

/** Updates the specified lifecycle policy. The resourceType must match the existing policy's value. */
export const makeUpdateLifecyclePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(imagebuilderService)(updateLifecyclePolicyOperation()),
  );

/** The makeImagebuilderClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeImagebuilderClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(imagebuilderService);
  const bindOperationPages = aws.bindOperationPages(imagebuilderService);
  const listComponentBuildVersionsOperationDefinition =
    listComponentBuildVersionsOperation();
  const listComponentsOperationDefinition = listComponentsOperation();
  const listContainerRecipesOperationDefinition =
    listContainerRecipesOperation();
  const listDistributionConfigurationsOperationDefinition =
    listDistributionConfigurationsOperation();
  const listImageBuildVersionsOperationDefinition =
    listImageBuildVersionsOperation();
  const listImagePackagesOperationDefinition = listImagePackagesOperation();
  const listImagePipelineImagesOperationDefinition =
    listImagePipelineImagesOperation();
  const listImagePipelinesOperationDefinition = listImagePipelinesOperation();
  const listImageRecipesOperationDefinition = listImageRecipesOperation();
  const listImageScanFindingAggregationsOperationDefinition =
    listImageScanFindingAggregationsOperation();
  const listImageScanFindingsOperationDefinition =
    listImageScanFindingsOperation();
  const listImagesOperationDefinition = listImagesOperation();
  const listInfrastructureConfigurationsOperationDefinition =
    listInfrastructureConfigurationsOperation();
  const listLifecycleExecutionResourcesOperationDefinition =
    listLifecycleExecutionResourcesOperation();
  const listLifecycleExecutionsOperationDefinition =
    listLifecycleExecutionsOperation();
  const listLifecyclePoliciesOperationDefinition =
    listLifecyclePoliciesOperation();
  const listWaitingWorkflowStepsOperationDefinition =
    listWaitingWorkflowStepsOperation();
  const listWorkflowBuildVersionsOperationDefinition =
    listWorkflowBuildVersionsOperation();
  const listWorkflowExecutionsOperationDefinition =
    listWorkflowExecutionsOperation();
  const listWorkflowStepExecutionsOperationDefinition =
    listWorkflowStepExecutionsOperation();
  const listWorkflowsOperationDefinition = listWorkflowsOperation();
  return {
    /** Cancels the creation of an image. This operation can only be used on images in a non-terminal state. Cancellation is asynchronous: the request returns immediately, then Image Builder stops the running build and moves the image to the CANCELLED state. Output resources that the build already created, such as AMIs and snapshots, aren't removed. */
    cancelImageCreation: bindOperation(cancelImageCreationOperation()),
    /** Cancels a lifecycle execution – a single run of lifecycle actions that a lifecycle policy or a StartResourceStateUpdate request started. You can only cancel an execution that hasn't reached a terminal state. Cancellation is asynchronous and doesn't undo completed lifecycle actions. */
    cancelLifecycleExecution: bindOperation(
      cancelLifecycleExecutionOperation(),
    ),
    /** Creates a new component that can be used to build, validate, test, and assess your image. The component is based on a YAML document that you specify using exactly one of the following methods: */
    createComponent: bindOperation(createComponentOperation()),
    /** Creates a new container recipe. Container recipes define how images are configured, tested, and assessed. */
    createContainerRecipe: bindOperation(createContainerRecipeOperation()),
    /** Creates a new distribution configuration. Distribution configurations define and configure the outputs for your images, including the target Regions, accounts, and settings for each Region. */
    createDistributionConfiguration: bindOperation(
      createDistributionConfigurationOperation(),
    ),
    /** Creates a new image along with all configured output resources defined in the distribution configuration. You must specify exactly one recipe for your image, using either a containerRecipeArn or an imageRecipeArn. */
    createImage: bindOperation(createImageOperation()),
    /** Creates a new image pipeline. Use image pipelines to automate the creation and distribution of images. You must specify exactly one recipe for the pipeline, using either a containerRecipeArn or an imageRecipeArn. */
    createImagePipeline: bindOperation(createImagePipelineOperation()),
    /** Creates a new image recipe. Image recipes define how images are configured, tested, and assessed. */
    createImageRecipe: bindOperation(createImageRecipeOperation()),
    /** Creates a new infrastructure configuration. An infrastructure configuration defines the environment in which your image will be built and tested. */
    createInfrastructureConfiguration: bindOperation(
      createInfrastructureConfigurationOperation(),
    ),
    /** Creates a lifecycle policy resource. */
    createLifecyclePolicy: bindOperation(createLifecyclePolicyOperation()),
    /** Creates a new workflow or a new version of an existing workflow. If a workflow with the same name and semantic version already exists, and your request changes its configuration, Image Builder creates a new build version. If the configuration is identical to the latest build version, the request fails because that workflow configuration already exists. */
    createWorkflow: bindOperation(createWorkflowOperation()),
    /** Deletes a component build version. The request fails with ResourceDependencyException if an image recipe or container recipe references this component version. It also fails if the component build version is shared with other accounts. */
    deleteComponent: bindOperation(deleteComponentOperation()),
    /** Deletes a container recipe. The request fails with ResourceDependencyException if the recipe is shared with other accounts, or if an image pipeline references it. */
    deleteContainerRecipe: bindOperation(deleteContainerRecipeOperation()),
    /** Deletes a distribution configuration. You can't delete a configuration that an image pipeline still references. The request fails with ResourceDependencyException. Update or delete the referencing pipelines first. */
    deleteDistributionConfiguration: bindOperation(
      deleteDistributionConfigurationOperation(),
    ),
    /** Deletes an Image Builder image resource. This does not delete any EC2 AMIs or ECR container images that are created during the image build process. You must clean those up separately, using the appropriate Amazon EC2 or Amazon ECR console actions, or API or CLI commands. */
    deleteImage: bindOperation(deleteImageOperation()),
    /** Deletes an image pipeline. Images that the pipeline created aren't deleted - remove those separately with DeleteImage. You can delete a pipeline while a build that it started is still running. The build continues independently. */
    deleteImagePipeline: bindOperation(deleteImagePipelineOperation()),
    /** Deletes an image recipe. */
    deleteImageRecipe: bindOperation(deleteImageRecipeOperation()),
    /** Deletes an infrastructure configuration. You can't delete a configuration that an image pipeline still references. The request fails with ResourceDependencyException. Update or delete the referencing pipelines first. */
    deleteInfrastructureConfiguration: bindOperation(
      deleteInfrastructureConfigurationOperation(),
    ),
    /** Deletes the specified lifecycle policy resource. Deleting the policy removes its schedule, so no further lifecycle runs occur for that policy. If a lifecycle execution is in progress for the policy, Image Builder cancels it. Deletion doesn't revert actions that the policy already applied to your resources. */
    deleteLifecyclePolicy: bindOperation(deleteLifecyclePolicyOperation()),
    /** Deletes a specific workflow resource. You can't delete a workflow build version while an image pipeline references it. The request fails with ResourceDependencyException. */
    deleteWorkflow: bindOperation(deleteWorkflowOperation()),
    /** Distributes an existing AMI to target Regions and accounts without running the full image build process. This operation only runs the distribution phase on an image that has already been built. */
    distributeImage: bindOperation(distributeImageOperation()),
    /** Retrieves a component object. */
    getComponent: bindOperation(getComponentOperation()),
    /** Retrieves a component policy. */
    getComponentPolicy: bindOperation(getComponentPolicyOperation()),
    /** Retrieves a container recipe. */
    getContainerRecipe: bindOperation(getContainerRecipeOperation()),
    /** Retrieves the policy for a container recipe. */
    getContainerRecipePolicy: bindOperation(
      getContainerRecipePolicyOperation(),
    ),
    /** Retrieves a distribution configuration. */
    getDistributionConfiguration: bindOperation(
      getDistributionConfigurationOperation(),
    ),
    /** Retrieves an image. */
    getImage: bindOperation(getImageOperation()),
    /** Retrieves an image pipeline. */
    getImagePipeline: bindOperation(getImagePipelineOperation()),
    /** Retrieves an image policy. */
    getImagePolicy: bindOperation(getImagePolicyOperation()),
    /** Retrieves an image recipe. */
    getImageRecipe: bindOperation(getImageRecipeOperation()),
    /** Retrieves an image recipe policy. */
    getImageRecipePolicy: bindOperation(getImageRecipePolicyOperation()),
    /** Retrieves an infrastructure configuration. */
    getInfrastructureConfiguration: bindOperation(
      getInfrastructureConfigurationOperation(),
    ),
    /** Retrieves runtime information for a lifecycle execution – a single run of lifecycle actions that a lifecycle policy or a StartResourceStateUpdate request started. */
    getLifecycleExecution: bindOperation(getLifecycleExecutionOperation()),
    /** Retrieves details for the specified image lifecycle policy. */
    getLifecyclePolicy: bindOperation(getLifecyclePolicyOperation()),
    /** Verifies the subscription and performs resource dependency checks on the requested Amazon Web Services Marketplace resource. The caller must be entitled to the resource. For Amazon Web Services Marketplace components, the response contains fields to download the components and their artifacts. */
    getMarketplaceResource: bindOperation(getMarketplaceResourceOperation()),
    /** Retrieves a workflow resource object. */
    getWorkflow: bindOperation(getWorkflowOperation()),
    /** Retrieves runtime information for a specific runtime instance of the workflow. */
    getWorkflowExecution: bindOperation(getWorkflowExecutionOperation()),
    /** Retrieves runtime information for a specific runtime instance of the workflow step. */
    getWorkflowStepExecution: bindOperation(
      getWorkflowStepExecutionOperation(),
    ),
    /** Imports a component and transforms its data into a component document. For the SHELL format, Image Builder wraps your script in a component document with a single step that runs the script. */
    importComponent: bindOperation(importComponentOperation()),
    /** Imports a Windows operating system image from a verified Microsoft ISO disk file. The following disk images are supported: */
    importDiskImage: bindOperation(importDiskImageOperation()),
    /** Creates an Image Builder image resource from an Amazon EC2 VM import task. The response returns as soon as Image Builder creates the image resource in the PENDING state. Image Builder then monitors the import task asynchronously. When the task completes, Image Builder records the AMI that it produced as the new image's output resource and marks the image AVAILABLE. You can then use the imported image as the base image for your recipes. */
    importVmImage: bindOperation(importVmImageOperation()),
    /** Returns a list of component build versions for the specified component version ARN. You can only list build versions for components that your account owns. Deprecated build versions aren't included in the results. This call returns one page. Use listComponentBuildVersionsPages to read subsequent pages. */
    listComponentBuildVersions: bindOperation(
      listComponentBuildVersionsOperationDefinition,
    ),
    /** Returns the list of components that you have access to. By default, the response doesn't include components in the DEPRECATED state. To list deprecated components, use the status filter with the value DEPRECATED. This call returns one page. Use listComponentsPages to read subsequent pages. */
    listComponents: bindOperation(listComponentsOperationDefinition),
    /** Returns a list of container recipes. This call returns one page. Use listContainerRecipesPages to read subsequent pages. */
    listContainerRecipes: bindOperation(
      listContainerRecipesOperationDefinition,
    ),
    /** Returns a list of distribution configurations. This call returns one page. Use listDistributionConfigurationsPages to read subsequent pages. */
    listDistributionConfigurations: bindOperation(
      listDistributionConfigurationsOperationDefinition,
    ),
    /** Returns a list of image build versions. This call returns one page. Use listImageBuildVersionsPages to read subsequent pages. */
    listImageBuildVersions: bindOperation(
      listImageBuildVersionsOperationDefinition,
    ),
    /** Lists the packages that are associated with an image build version, as determined by Amazon Web Services Systems Manager Inventory at build time. This call returns one page. Use listImagePackagesPages to read subsequent pages. */
    listImagePackages: bindOperation(listImagePackagesOperationDefinition),
    /** Returns a list of images created by the specified pipeline. This call returns one page. Use listImagePipelineImagesPages to read subsequent pages. */
    listImagePipelineImages: bindOperation(
      listImagePipelineImagesOperationDefinition,
    ),
    /** Returns a list of image pipelines. This call returns one page. Use listImagePipelinesPages to read subsequent pages. */
    listImagePipelines: bindOperation(listImagePipelinesOperationDefinition),
    /** Returns a list of image recipes. This call returns one page. Use listImageRecipesPages to read subsequent pages. */
    listImageRecipes: bindOperation(listImageRecipesOperationDefinition),
    /** Returns a list of image scan aggregations for your account. You can filter by the type of key that Image Builder uses to group results. For example, if you want to get a list of findings by severity level for one of your pipelines, you might specify your pipeline with the imagePipelineArn filter. If you don't specify a filter, Image Builder returns an aggregation for your account. This call returns one page. Use listImageScanFindingAggregationsPages to read subsequent pages. */
    listImageScanFindingAggregations: bindOperation(
      listImageScanFindingAggregationsOperationDefinition,
    ),
    /** Returns a list of image scan findings for your account. Amazon Inspector generates the findings when it scans images that have scanning enabled. This call returns one page. Use listImageScanFindingsPages to read subsequent pages. */
    listImageScanFindings: bindOperation(
      listImageScanFindingsOperationDefinition,
    ),
    /** Returns the list of images that you have access to. This call returns one page. Use listImagesPages to read subsequent pages. */
    listImages: bindOperation(listImagesOperationDefinition),
    /** Returns a list of infrastructure configurations. This call returns one page. Use listInfrastructureConfigurationsPages to read subsequent pages. */
    listInfrastructureConfigurations: bindOperation(
      listInfrastructureConfigurationsOperationDefinition,
    ),
    /** Lists resources that the runtime instance of the image lifecycle identified for lifecycle actions. This call returns one page. Use listLifecycleExecutionResourcesPages to read subsequent pages. */
    listLifecycleExecutionResources: bindOperation(
      listLifecycleExecutionResourcesOperationDefinition,
    ),
    /** Retrieves the lifecycle runtime history for the specified resource. This call returns one page. Use listLifecycleExecutionsPages to read subsequent pages. */
    listLifecycleExecutions: bindOperation(
      listLifecycleExecutionsOperationDefinition,
    ),
    /** Retrieves a list of lifecycle policies in your Amazon Web Services account. This call returns one page. Use listLifecyclePoliciesPages to read subsequent pages. */
    listLifecyclePolicies: bindOperation(
      listLifecyclePoliciesOperationDefinition,
    ),
    /** Returns the list of tags for the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists the workflow steps in your Amazon Web Services account that have paused at a WaitForAction step, and are waiting for you to respond. To send a response, call SendWorkflowStepAction. This call returns one page. Use listWaitingWorkflowStepsPages to read subsequent pages. */
    listWaitingWorkflowSteps: bindOperation(
      listWaitingWorkflowStepsOperationDefinition,
    ),
    /** Returns a list of build versions for a specific workflow resource. This call returns one page. Use listWorkflowBuildVersionsPages to read subsequent pages. */
    listWorkflowBuildVersions: bindOperation(
      listWorkflowBuildVersionsOperationDefinition,
    ),
    /** Returns a list of workflow runtime instance metadata objects for a specific image build version. This call returns one page. Use listWorkflowExecutionsPages to read subsequent pages. */
    listWorkflowExecutions: bindOperation(
      listWorkflowExecutionsOperationDefinition,
    ),
    /** Returns runtime data for each step in a runtime instance of the workflow that you specify in the request. This call returns one page. Use listWorkflowStepExecutionsPages to read subsequent pages. */
    listWorkflowStepExecutions: bindOperation(
      listWorkflowStepExecutionsOperationDefinition,
    ),
    /** Lists workflow versions based on filtering parameters. To list the build versions of a specific workflow version, call ListWorkflowBuildVersions. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
    listWorkflows: bindOperation(listWorkflowsOperationDefinition),
    /** Applies a policy to a component. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutComponentPolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with. */
    putComponentPolicy: bindOperation(putComponentPolicyOperation()),
    /** Applies a policy to a container recipe. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutContainerRecipePolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with. */
    putContainerRecipePolicy: bindOperation(
      putContainerRecipePolicyOperation(),
    ),
    /** Applies a policy to an image. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutImagePolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with. */
    putImagePolicy: bindOperation(putImagePolicyOperation()),
    /** Applies a policy to an image recipe. The preferred way to share resources is with the RAM API CreateResourceShare. If you use the PutImageRecipePolicy operation instead, you must also call the RAM API PromoteResourceShareCreatedFromPolicy. Otherwise, the resource isn't visible to the principals that it's shared with. */
    putImageRecipePolicy: bindOperation(putImageRecipePolicyOperation()),
    /** Retries a failed or canceled image build without rebuilding the phases that already completed. The image re-runs asynchronously in place: the same build version returns to the test or distribution phase where it failed and continues from there. No new image build version is created. Retry is only supported for AMI-based images. */
    retryImage: bindOperation(retryImageOperation()),
    /** Sends an action to a workflow step that has paused at a WaitForAction step, so that image creation can continue. To find the steps that are waiting for an action, call ListWaitingWorkflowSteps. */
    sendWorkflowStepAction: bindOperation(sendWorkflowStepActionOperation()),
    /** Manually triggers a pipeline to create an image. You can start a build this way whether the pipeline is enabled or disabled. The response returns as soon as Image Builder creates the new image resource and queues the build. Use the returned imageBuildVersionArn with GetImage to track build progress. */
    startImagePipelineExecution: bindOperation(
      startImagePipelineExecutionOperation(),
    ),
    /** Begins an ad-hoc state change for the specified image build version. This is a one-time operation - if you schedule the update, it runs only once. If the request includes underlying resources, or schedules the update far enough in the future, Image Builder runs the update as an asynchronous lifecycle execution and returns its identifier. Otherwise, for target states other than DELETED, the state change applies immediately. If a request that starts a lifecycle execution arrives while the image already has one in progress, Image Builder rejects it. */
    startResourceStateUpdate: bindOperation(
      startResourceStateUpdateOperation(),
    ),
    /** Adds a tag to a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes a tag from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates a distribution configuration. Distribution configurations define and configure the outputs for your images, including the target Regions, accounts, and settings for each Region. */
    updateDistributionConfiguration: bindOperation(
      updateDistributionConfigurationOperation(),
    ),
    /** Updates an image pipeline. Use image pipelines to automate the creation and distribution of images. You must specify exactly one recipe for your image, using either a containerRecipeArn or an imageRecipeArn. The recipe must be the same type, image or container, as the pipeline's current recipe. */
    updateImagePipeline: bindOperation(updateImagePipelineOperation()),
    /** Updates an infrastructure configuration. An infrastructure configuration defines the environment in which Image Builder builds and tests your image. */
    updateInfrastructureConfiguration: bindOperation(
      updateInfrastructureConfigurationOperation(),
    ),
    /** Updates the specified lifecycle policy. The resourceType must match the existing policy's value. */
    updateLifecyclePolicy: bindOperation(updateLifecyclePolicyOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComponentBuildVersionsPages: bindOperationPages(
      listComponentBuildVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listComponentsPages: bindOperationPages(listComponentsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContainerRecipesPages: bindOperationPages(
      listContainerRecipesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDistributionConfigurationsPages: bindOperationPages(
      listDistributionConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImageBuildVersionsPages: bindOperationPages(
      listImageBuildVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImagePackagesPages: bindOperationPages(
      listImagePackagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImagePipelineImagesPages: bindOperationPages(
      listImagePipelineImagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImagePipelinesPages: bindOperationPages(
      listImagePipelinesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImageRecipesPages: bindOperationPages(
      listImageRecipesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImageScanFindingAggregationsPages: bindOperationPages(
      listImageScanFindingAggregationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImageScanFindingsPages: bindOperationPages(
      listImageScanFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImagesPages: bindOperationPages(listImagesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInfrastructureConfigurationsPages: bindOperationPages(
      listInfrastructureConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLifecycleExecutionResourcesPages: bindOperationPages(
      listLifecycleExecutionResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLifecycleExecutionsPages: bindOperationPages(
      listLifecycleExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLifecyclePoliciesPages: bindOperationPages(
      listLifecyclePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWaitingWorkflowStepsPages: bindOperationPages(
      listWaitingWorkflowStepsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkflowBuildVersionsPages: bindOperationPages(
      listWorkflowBuildVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkflowExecutionsPages: bindOperationPages(
      listWorkflowExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkflowStepExecutionsPages: bindOperationPages(
      listWorkflowStepExecutionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkflowsPages: bindOperationPages(listWorkflowsOperationDefinition),
  };
});
