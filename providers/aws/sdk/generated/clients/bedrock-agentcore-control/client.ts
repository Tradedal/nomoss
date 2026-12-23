import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  AddDatasetExamplesRequest,
  AddDatasetExamplesResponseContent,
  BatchPutGatewayRateLimitsRequest,
  BatchPutGatewayRateLimitsResponseContent,
  ConcurrentModificationException,
  ConflictException,
  CreateAgentRuntimeEndpointRequest,
  CreateAgentRuntimeEndpointResponseContent,
  CreateAgentRuntimeRequest,
  CreateAgentRuntimeResponseContent,
  CreateApiKeyCredentialProviderRequest,
  CreateApiKeyCredentialProviderResponseContent,
  CreateBrowserProfileRequest,
  CreateBrowserProfileResponseContent,
  CreateBrowserRequest,
  CreateBrowserResponseContent,
  CreateCapacityProviderInput,
  CreateCapacityProviderResponseContent,
  CreateCodeInterpreterRequest,
  CreateCodeInterpreterResponseContent,
  CreateConfigurationBundleRequest,
  CreateConfigurationBundleResponseContent,
  CreateConsentPortalRequest,
  CreateConsentPortalResponseContent,
  CreateDatasetRequest,
  CreateDatasetResponseContent,
  CreateDatasetVersionRequest,
  CreateDatasetVersionResponseContent,
  CreateEvaluatorRequest,
  CreateEvaluatorResponseContent,
  CreateGatewayRateLimitRequest,
  CreateGatewayRateLimitResponseContent,
  CreateGatewayRequest,
  CreateGatewayResponseContent,
  CreateGatewayRuleRequest,
  CreateGatewayRuleResponseContent,
  CreateGatewayTargetRequest,
  CreateGatewayTargetResponseContent,
  CreateHarnessEndpointRequest,
  CreateHarnessEndpointResponseContent,
  CreateHarnessRequest,
  CreateHarnessResponseContent,
  CreateMemoryInput,
  CreateMemoryResponseContent,
  CreateOauth2CredentialProviderRequest,
  CreateOauth2CredentialProviderResponseContent,
  CreateOnlineEvaluationConfigRequest,
  CreateOnlineEvaluationConfigResponseContent,
  CreatePaymentConnectorRequest,
  CreatePaymentConnectorResponseContent,
  CreatePaymentCredentialProviderRequest,
  CreatePaymentCredentialProviderResponseContent,
  CreatePaymentManagerRequest,
  CreatePaymentManagerResponseContent,
  CreatePolicyEngineRequest,
  CreatePolicyEngineResponseContent,
  CreatePolicyRequest,
  CreatePolicyResponseContent,
  CreateRegistryRecordRequest,
  CreateRegistryRecordResponseContent,
  CreateRegistryRequest,
  CreateRegistryResponseContent,
  CreateWorkloadIdentityRequest,
  CreateWorkloadIdentityResponseContent,
  DecryptionFailure,
  DeleteAgentRuntimeEndpointRequest,
  DeleteAgentRuntimeEndpointResponseContent,
  DeleteAgentRuntimeRequest,
  DeleteAgentRuntimeResponseContent,
  DeleteApiKeyCredentialProviderRequest,
  DeleteBrowserProfileRequest,
  DeleteBrowserProfileResponseContent,
  DeleteBrowserRequest,
  DeleteBrowserResponseContent,
  DeleteCapacityProviderInput,
  DeleteCapacityProviderResponseContent,
  DeleteCodeInterpreterRequest,
  DeleteCodeInterpreterResponseContent,
  DeleteConfigurationBundleRequest,
  DeleteConfigurationBundleResponseContent,
  DeleteConsentPortalRequest,
  DeleteDatasetExamplesRequest,
  DeleteDatasetExamplesResponseContent,
  DeleteDatasetRequest,
  DeleteDatasetResponseContent,
  DeleteEvaluatorRequest,
  DeleteEvaluatorResponseContent,
  DeleteGatewayRateLimitRequest,
  DeleteGatewayRateLimitResponseContent,
  DeleteGatewayRequest,
  DeleteGatewayResponseContent,
  DeleteGatewayRuleRequest,
  DeleteGatewayRuleResponseContent,
  DeleteGatewayTargetRequest,
  DeleteGatewayTargetResponseContent,
  DeleteHarnessEndpointRequest,
  DeleteHarnessEndpointResponseContent,
  DeleteHarnessRequest,
  DeleteHarnessResponseContent,
  DeleteMemoryInput,
  DeleteMemoryResponseContent,
  DeleteOauth2CredentialProviderRequest,
  DeleteOnlineEvaluationConfigRequest,
  DeleteOnlineEvaluationConfigResponseContent,
  DeletePaymentConnectorRequest,
  DeletePaymentConnectorResponseContent,
  DeletePaymentCredentialProviderRequest,
  DeletePaymentManagerRequest,
  DeletePaymentManagerResponseContent,
  DeletePolicyEngineRequest,
  DeletePolicyEngineResponseContent,
  DeletePolicyRequest,
  DeletePolicyResponseContent,
  DeleteRegistryRecordRequest,
  DeleteRegistryRequest,
  DeleteRegistryResponseContent,
  DeleteResourcePolicyRequest,
  DeleteWorkloadIdentityRequest,
  EncryptionFailure,
  GetAgentInsightStoreRequest,
  GetAgentInsightStoreResponseContent,
  GetAgentRuntimeEndpointRequest,
  GetAgentRuntimeEndpointResponseContent,
  GetAgentRuntimeRequest,
  GetAgentRuntimeResponseContent,
  GetApiKeyCredentialProviderRequest,
  GetApiKeyCredentialProviderResponseContent,
  GetBrowserProfileRequest,
  GetBrowserProfileResponseContent,
  GetBrowserRequest,
  GetBrowserResponseContent,
  GetCapacityProviderInput,
  GetCapacityProviderResponseContent,
  GetCodeInterpreterRequest,
  GetCodeInterpreterResponseContent,
  GetConfigurationBundleRequest,
  GetConfigurationBundleResponseContent,
  GetConfigurationBundleVersionRequest,
  GetConfigurationBundleVersionResponseContent,
  GetConsentPortalRequest,
  GetConsentPortalResponseContent,
  GetDatasetRequest,
  GetDatasetResponseContent,
  GetEvaluatorRequest,
  GetEvaluatorResponseContent,
  GetGatewayRateLimitRequest,
  GetGatewayRateLimitResponseContent,
  GetGatewayRequest,
  GetGatewayResponseContent,
  GetGatewayRuleRequest,
  GetGatewayRuleResponseContent,
  GetGatewayTargetRequest,
  GetGatewayTargetResponseContent,
  GetHarnessEndpointRequest,
  GetHarnessEndpointResponseContent,
  GetHarnessRequest,
  GetHarnessResponseContent,
  GetMemoryInput,
  GetMemoryResponseContent,
  GetOauth2CredentialProviderRequest,
  GetOauth2CredentialProviderResponseContent,
  GetOnlineEvaluationConfigRequest,
  GetOnlineEvaluationConfigResponseContent,
  GetPaymentConnectorRequest,
  GetPaymentConnectorResponseContent,
  GetPaymentCredentialProviderRequest,
  GetPaymentCredentialProviderResponseContent,
  GetPaymentManagerRequest,
  GetPaymentManagerResponseContent,
  GetPolicyEngineRequest,
  GetPolicyEngineResponseContent,
  GetPolicyEngineSummaryRequest,
  GetPolicyEngineSummaryResponseContent,
  GetPolicyGenerationRequest,
  GetPolicyGenerationResponseContent,
  GetPolicyGenerationSummaryRequest,
  GetPolicyGenerationSummaryResponseContent,
  GetPolicyRequest,
  GetPolicyResponseContent,
  GetPolicySummaryRequest,
  GetPolicySummaryResponseContent,
  GetRegistryRecordRequest,
  GetRegistryRecordResponseContent,
  GetRegistryRequest,
  GetRegistryResponseContent,
  GetResourcePolicyRequest,
  GetResourcePolicyResponseContent,
  GetTokenVaultRequest,
  GetTokenVaultResponseContent,
  GetWorkloadIdentityRequest,
  GetWorkloadIdentityResponseContent,
  InternalServerException,
  ListAgentInsightStoresRequest,
  ListAgentInsightStoresResponseContent,
  ListAgentRuntimeEndpointsRequest,
  ListAgentRuntimeEndpointsResponseContent,
  ListAgentRuntimesRequest,
  ListAgentRuntimesResponseContent,
  ListAgentRuntimeVersionsByCapacityProviderInput,
  ListAgentRuntimeVersionsByCapacityProviderResponseContent,
  ListAgentRuntimeVersionsRequest,
  ListAgentRuntimeVersionsResponseContent,
  ListApiKeyCredentialProvidersRequest,
  ListApiKeyCredentialProvidersResponseContent,
  ListBrowserProfilesRequest,
  ListBrowserProfilesResponseContent,
  ListBrowsersRequest,
  ListBrowsersResponseContent,
  ListCapacityProvidersInput,
  ListCapacityProvidersResponseContent,
  ListCodeInterpretersRequest,
  ListCodeInterpretersResponseContent,
  ListConfigurationBundlesRequest,
  ListConfigurationBundlesResponseContent,
  ListConfigurationBundleVersionsRequest,
  ListConfigurationBundleVersionsResponseContent,
  ListConsentPortalsRequest,
  ListConsentPortalsResponseContent,
  ListDatasetExamplesRequest,
  ListDatasetExamplesResponseContent,
  ListDatasetsRequest,
  ListDatasetsResponseContent,
  ListDatasetVersionsRequest,
  ListDatasetVersionsResponseContent,
  ListEvaluatorsRequest,
  ListEvaluatorsResponseContent,
  ListGatewayRateLimitsRequest,
  ListGatewayRateLimitsResponseContent,
  ListGatewayRulesRequest,
  ListGatewayRulesResponseContent,
  ListGatewaysRequest,
  ListGatewaysResponseContent,
  ListGatewayTargetsRequest,
  ListGatewayTargetsResponseContent,
  ListHarnessEndpointsRequest,
  ListHarnessEndpointsResponseContent,
  ListHarnessesRequest,
  ListHarnessesResponseContent,
  ListHarnessVersionsRequest,
  ListHarnessVersionsResponseContent,
  ListMemoriesInput,
  ListMemoriesResponseContent,
  ListOauth2CredentialProvidersRequest,
  ListOauth2CredentialProvidersResponseContent,
  ListOnlineEvaluationConfigsRequest,
  ListOnlineEvaluationConfigsResponseContent,
  ListPaymentConnectorsRequest,
  ListPaymentConnectorsResponseContent,
  ListPaymentCredentialProvidersRequest,
  ListPaymentCredentialProvidersResponseContent,
  ListPaymentManagersRequest,
  ListPaymentManagersResponseContent,
  ListPoliciesRequest,
  ListPoliciesResponseContent,
  ListPolicyEngineSummariesRequest,
  ListPolicyEngineSummariesResponseContent,
  ListPolicyEnginesRequest,
  ListPolicyEnginesResponseContent,
  ListPolicyGenerationAssetsRequest,
  ListPolicyGenerationAssetsResponseContent,
  ListPolicyGenerationSummariesRequest,
  ListPolicyGenerationSummariesResponseContent,
  ListPolicyGenerationsRequest,
  ListPolicyGenerationsResponseContent,
  ListPolicySummariesRequest,
  ListPolicySummariesResponseContent,
  ListRegistriesRequest,
  ListRegistriesResponseContent,
  ListRegistryRecordsRequest,
  ListRegistryRecordsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListWorkloadIdentitiesRequest,
  ListWorkloadIdentitiesResponseContent,
  PutResourcePolicyRequest,
  PutResourcePolicyResponseContent,
  ResetTokenVaultKeyMaterialRequest,
  ResetTokenVaultKeyMaterialResponseContent,
  ResourceLimitExceededException,
  ResourceNotFoundException,
  RetryableConflictException,
  RotatePaymentConnectorCredentialsRequest,
  RotatePaymentConnectorCredentialsResponseContent,
  ServiceException,
  ServiceQuotaExceededException,
  SetTokenVaultCMKRequest,
  SetTokenVaultCMKResponseContent,
  StartPolicyGenerationRequest,
  StartPolicyGenerationResponseContent,
  SubmitRegistryRecordForApprovalRequest,
  SubmitRegistryRecordForApprovalResponseContent,
  SubscriptionRequiredException,
  SynchronizeGatewayTargetsRequest,
  SynchronizeGatewayTargetsResponseContent,
  TagResourceRequest,
  ThrottledException,
  ThrottlingException,
  UnauthorizedException,
  UntagResourceRequest,
  UpdateAgentInsightStoreRequest,
  UpdateAgentInsightStoreResponseContent,
  UpdateAgentRuntimeEndpointRequest,
  UpdateAgentRuntimeEndpointResponseContent,
  UpdateAgentRuntimeRequest,
  UpdateAgentRuntimeResponseContent,
  UpdateApiKeyCredentialProviderRequest,
  UpdateApiKeyCredentialProviderResponseContent,
  UpdateCapacityProviderInput,
  UpdateCapacityProviderResponseContent,
  UpdateConfigurationBundleRequest,
  UpdateConfigurationBundleResponseContent,
  UpdateConsentPortalRequest,
  UpdateConsentPortalResponseContent,
  UpdateDatasetExamplesRequest,
  UpdateDatasetExamplesResponseContent,
  UpdateDatasetRequest,
  UpdateDatasetResponseContent,
  UpdateEvaluatorRequest,
  UpdateEvaluatorResponseContent,
  UpdateGatewayRateLimitRequest,
  UpdateGatewayRateLimitResponseContent,
  UpdateGatewayRequest,
  UpdateGatewayResponseContent,
  UpdateGatewayRuleRequest,
  UpdateGatewayRuleResponseContent,
  UpdateGatewayTargetRequest,
  UpdateGatewayTargetResponseContent,
  UpdateHarnessEndpointRequest,
  UpdateHarnessEndpointResponseContent,
  UpdateHarnessRequest,
  UpdateHarnessResponseContent,
  UpdateMemoryInput,
  UpdateMemoryResponseContent,
  UpdateOauth2CredentialProviderRequest,
  UpdateOauth2CredentialProviderResponseContent,
  UpdateOnlineEvaluationConfigRequest,
  UpdateOnlineEvaluationConfigResponseContent,
  UpdatePaymentConnectorRequest,
  UpdatePaymentConnectorResponseContent,
  UpdatePaymentCredentialProviderRequest,
  UpdatePaymentCredentialProviderResponseContent,
  UpdatePaymentManagerRequest,
  UpdatePaymentManagerResponseContent,
  UpdatePolicyEngineRequest,
  UpdatePolicyEngineResponseContent,
  UpdatePolicyRequest,
  UpdatePolicyResponseContent,
  UpdateRegistryRecordRequest,
  UpdateRegistryRecordResponseContent,
  UpdateRegistryRecordStatusRequest,
  UpdateRegistryRecordStatusResponseContent,
  UpdateRegistryRequest,
  UpdateRegistryResponseContent,
  UpdateWorkloadIdentityRequest,
  UpdateWorkloadIdentityResponseContent,
  ValidationException,
} from "./schemas.js";

export const bedrockAgentCoreControlService: AwsServiceDefinition = {
  service:
    "com.amazonaws.bedrockagentcorecontrol#AmazonBedrockAgentCoreControl",
  version: "2023-06-05",
  protocol: "restJson1",
  signingName: "bedrock-agentcore",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agentcore-control.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agentcore-control.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agentcore-control.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agentcore-control.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agentcore-control.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agentcore-control.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agentcore-control-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agentcore-control-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agentcore-control-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agentcore-control-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agentcore-control-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agentcore-control-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agentcore-control.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agentcore-control.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agentcore-control.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agentcore-control.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agentcore-control.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agentcore-control.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-agentcore-control-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-agentcore-control-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-agentcore-control-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-agentcore-control-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-agentcore-control-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-agentcore-control-fips.{region}.api.amazonwebservices.eu",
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

const bedrockAgentCoreControlErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const bedrockAgentCoreControlErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const bedrockAgentCoreControlErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const bedrockAgentCoreControlErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const bedrockAgentCoreControlErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const bedrockAgentCoreControlErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const bedrockAgentCoreControlErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const bedrockAgentCoreControlErrorDecryptionFailure = {
  name: "DecryptionFailure",
  retryable: null,
  schema: DecryptionFailure,
};

const bedrockAgentCoreControlErrorEncryptionFailure = {
  name: "EncryptionFailure",
  retryable: null,
  schema: EncryptionFailure,
};

const bedrockAgentCoreControlErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: ResourceLimitExceededException,
};

const bedrockAgentCoreControlErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const bedrockAgentCoreControlErrorRetryableConflictException = {
  name: "RetryableConflictException",
  retryable: {},
  schema: RetryableConflictException,
};

const bedrockAgentCoreControlErrorServiceException = {
  name: "ServiceException",
  retryable: {},
  schema: ServiceException,
};

const bedrockAgentCoreControlErrorThrottledException = {
  name: "ThrottledException",
  retryable: {},
  schema: ThrottledException,
};

const bedrockAgentCoreControlErrorSubscriptionRequiredException = {
  name: "SubscriptionRequiredException",
  retryable: null,
  schema: SubscriptionRequiredException,
};

const bedrockAgentCoreControlErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const addDatasetExamplesOperation = () =>
  ({
    name: "AddDatasetExamples",
    method: "POST",
    path: "/datasets/:datasetId/examples/add",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: AddDatasetExamplesRequest.mapFields(pick(["datasetId"])),
      payload: AddDatasetExamplesRequest.mapFields(
        pick(["clientToken", "source"]),
      ),
    },
    input: AddDatasetExamplesRequest,
    output: AddDatasetExamplesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const batchPutGatewayRateLimitsOperation = () =>
  ({
    name: "BatchPutGatewayRateLimits",
    method: "PUT",
    path: "/gateways/:gatewayIdentifier/rate-limits/batch",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchPutGatewayRateLimitsRequest.mapFields(
        pick(["gatewayIdentifier"]),
      ),
      payload: BatchPutGatewayRateLimitsRequest.mapFields(
        pick(["rateLimits", "clientToken"]),
      ),
    },
    input: BatchPutGatewayRateLimitsRequest,
    output: BatchPutGatewayRateLimitsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createAgentRuntimeOperation = () =>
  ({
    name: "CreateAgentRuntime",
    method: "PUT",
    path: "/runtimes/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateAgentRuntimeRequest.mapFields(
        pick([
          "agentRuntimeName",
          "workloadIdentityTemplateArn",
          "networkConfiguration",
          "agentRuntimeArtifact",
          "clientToken",
          "authorizerConfiguration",
          "description",
          "requestHeaderConfiguration",
          "resourceConfigurations",
          "cpuConfigurations",
          "tags",
          "protocolConfiguration",
          "lifecycleConfiguration",
          "hooksConfiguration",
          "roleArn",
          "environmentVariables",
          "platformVersion",
          "capacityProviderConfiguration",
          "filesystemConfigurations",
          "allowedPorts",
        ]),
      ),
    },
    input: CreateAgentRuntimeRequest,
    output: CreateAgentRuntimeResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createAgentRuntimeEndpointOperation = () =>
  ({
    name: "CreateAgentRuntimeEndpoint",
    method: "PUT",
    path: "/runtimes/:agentRuntimeId/runtime-endpoints/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: CreateAgentRuntimeEndpointRequest.mapFields(
        pick(["agentRuntimeId"]),
      ),
      payload: CreateAgentRuntimeEndpointRequest.mapFields(
        pick([
          "clientToken",
          "name",
          "description",
          "agentRuntimeVersion",
          "tags",
        ]),
      ),
    },
    input: CreateAgentRuntimeEndpointRequest,
    output: CreateAgentRuntimeEndpointResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createApiKeyCredentialProviderOperation = () =>
  ({
    name: "CreateApiKeyCredentialProvider",
    method: "POST",
    path: "/identities/CreateApiKeyCredentialProvider",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateApiKeyCredentialProviderRequest.mapFields(
        pick([
          "apiKey",
          "apiKeySecretConfig",
          "apiKeySecretSource",
          "name",
          "tags",
        ]),
      ),
    },
    input: CreateApiKeyCredentialProviderRequest,
    output: CreateApiKeyCredentialProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorDecryptionFailure,
      bedrockAgentCoreControlErrorEncryptionFailure,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceLimitExceededException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createBrowserOperation = () =>
  ({
    name: "CreateBrowser",
    method: "PUT",
    path: "/browsers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateBrowserRequest.mapFields(
        pick([
          "enterprisePolicies",
          "certificates",
          "executionRoleArn",
          "networkConfiguration",
          "clientToken",
          "browserSigning",
          "name",
          "description",
          "recording",
          "filesystemConfigurations",
          "tags",
        ]),
      ),
    },
    input: CreateBrowserRequest,
    output: CreateBrowserResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createBrowserProfileOperation = () =>
  ({
    name: "CreateBrowserProfile",
    method: "PUT",
    path: "/browser-profiles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateBrowserProfileRequest.mapFields(
        pick(["clientToken", "name", "description", "tags"]),
      ),
    },
    input: CreateBrowserProfileRequest,
    output: CreateBrowserProfileResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createCapacityProviderOperation = () =>
  ({
    name: "CreateCapacityProvider",
    method: "PUT",
    path: "/capacity-providers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateCapacityProviderInput.mapFields(
        pick([
          "computeConfiguration",
          "clientToken",
          "name",
          "description",
          "permissionsConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateCapacityProviderInput,
    output: CreateCapacityProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorRetryableConflictException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createCodeInterpreterOperation = () =>
  ({
    name: "CreateCodeInterpreter",
    method: "PUT",
    path: "/code-interpreters",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateCodeInterpreterRequest.mapFields(
        pick([
          "certificates",
          "executionRoleArn",
          "networkConfiguration",
          "clientToken",
          "name",
          "description",
          "filesystemConfigurations",
          "tags",
        ]),
      ),
    },
    input: CreateCodeInterpreterRequest,
    output: CreateCodeInterpreterResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createConfigurationBundleOperation = () =>
  ({
    name: "CreateConfigurationBundle",
    method: "POST",
    path: "/configuration-bundles/create",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateConfigurationBundleRequest.mapFields(
        pick([
          "components",
          "commitMessage",
          "createdBy",
          "clientToken",
          "kmsKeyArn",
          "bundleName",
          "description",
          "branchName",
          "tags",
        ]),
      ),
    },
    input: CreateConfigurationBundleRequest,
    output: CreateConfigurationBundleResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createConsentPortalOperation = () =>
  ({
    name: "CreateConsentPortal",
    method: "POST",
    path: "/identities/CreateConsentPortal",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateConsentPortalRequest.mapFields(
        pick([
          "idpConfig",
          "sources",
          "executionRoleArn",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateConsentPortalRequest,
    output: CreateConsentPortalResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createDatasetOperation = () =>
  ({
    name: "CreateDataset",
    method: "POST",
    path: "/datasets",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateDatasetRequest.mapFields(
        pick([
          "clientToken",
          "kmsKeyArn",
          "datasetName",
          "schemaType",
          "description",
          "source",
          "tags",
        ]),
      ),
    },
    input: CreateDatasetRequest,
    output: CreateDatasetResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createDatasetVersionOperation = () =>
  ({
    name: "CreateDatasetVersion",
    method: "POST",
    path: "/datasets/:datasetId/versions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: CreateDatasetVersionRequest.mapFields(pick(["datasetId"])),
      payload: CreateDatasetVersionRequest.mapFields(pick(["clientToken"])),
    },
    input: CreateDatasetVersionRequest,
    output: CreateDatasetVersionResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createEvaluatorOperation = () =>
  ({
    name: "CreateEvaluator",
    method: "POST",
    path: "/evaluators/create",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateEvaluatorRequest.mapFields(
        pick([
          "evaluatorName",
          "level",
          "clientToken",
          "kmsKeyArn",
          "description",
          "evaluatorConfig",
          "tags",
        ]),
      ),
    },
    input: CreateEvaluatorRequest,
    output: CreateEvaluatorResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createGatewayOperation = () =>
  ({
    name: "CreateGateway",
    method: "POST",
    path: "/gateways/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateGatewayRequest.mapFields(
        pick([
          "workloadIdentityTemplateArn",
          "clientToken",
          "kmsKeyArn",
          "interceptorConfigurations",
          "domainOverride",
          "authorizerConfiguration",
          "description",
          "exceptionLevel",
          "protocolType",
          "tags",
          "protocolConfiguration",
          "roleArn",
          "name",
          "authorizerType",
          "policyEngineConfiguration",
        ]),
      ),
    },
    input: CreateGatewayRequest,
    output: CreateGatewayResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createGatewayRateLimitOperation = () =>
  ({
    name: "CreateGatewayRateLimit",
    method: "POST",
    path: "/gateways/:gatewayIdentifier/rate-limits",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateGatewayRateLimitRequest.mapFields(
        pick(["gatewayIdentifier"]),
      ),
      payload: CreateGatewayRateLimitRequest.mapFields(
        pick([
          "entries",
          "clientToken",
          "dimensionKeys",
          "description",
          "rateLimitId",
        ]),
      ),
    },
    input: CreateGatewayRateLimitRequest,
    output: CreateGatewayRateLimitResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createGatewayRuleOperation = () =>
  ({
    name: "CreateGatewayRule",
    method: "POST",
    path: "/gateways/:gatewayIdentifier/rules",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: CreateGatewayRuleRequest.mapFields(pick(["gatewayIdentifier"])),
      payload: CreateGatewayRuleRequest.mapFields(
        pick([
          "clientToken",
          "description",
          "priority",
          "conditions",
          "actions",
        ]),
      ),
    },
    input: CreateGatewayRuleRequest,
    output: CreateGatewayRuleResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createGatewayTargetOperation = () =>
  ({
    name: "CreateGatewayTarget",
    method: "POST",
    path: "/gateways/:gatewayIdentifier/targets/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: CreateGatewayTargetRequest.mapFields(pick(["gatewayIdentifier"])),
      payload: CreateGatewayTargetRequest.mapFields(
        pick([
          "certificateConfigurations",
          "credentialProviderConfigurations",
          "clientToken",
          "targetConfiguration",
          "name",
          "description",
          "metadataConfiguration",
          "privateEndpoint",
        ]),
      ),
    },
    input: CreateGatewayTargetRequest,
    output: CreateGatewayTargetResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createHarnessOperation = () =>
  ({
    name: "CreateHarness",
    method: "POST",
    path: "/harnesses",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateHarnessRequest.mapFields(
        pick([
          "maxIterations",
          "memory",
          "clientToken",
          "authorizerConfiguration",
          "tools",
          "tags",
          "skills",
          "systemPrompt",
          "environment",
          "executionRoleArn",
          "environmentVariables",
          "harnessName",
          "maxTokens",
          "timeoutSeconds",
          "environmentArtifact",
          "model",
          "truncation",
          "hooks",
          "allowedTools",
        ]),
      ),
    },
    input: CreateHarnessRequest,
    output: CreateHarnessResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createHarnessEndpointOperation = () =>
  ({
    name: "CreateHarnessEndpoint",
    method: "POST",
    path: "/harnesses/:harnessId/endpoints",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateHarnessEndpointRequest.mapFields(pick(["harnessId"])),
      payload: CreateHarnessEndpointRequest.mapFields(
        pick([
          "clientToken",
          "endpointName",
          "description",
          "targetVersion",
          "tags",
        ]),
      ),
    },
    input: CreateHarnessEndpointRequest,
    output: CreateHarnessEndpointResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createMemoryOperation = () =>
  ({
    name: "CreateMemory",
    method: "POST",
    path: "/memories/create",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateMemoryInput.mapFields(
        pick([
          "memoryExecutionRoleArn",
          "encryptionKeyArn",
          "clientToken",
          "memoryStrategies",
          "name",
          "description",
          "eventExpiryDuration",
          "namespaceKeys",
          "indexedKeys",
          "streamDeliveryResources",
          "tags",
        ]),
      ),
    },
    input: CreateMemoryInput,
    output: CreateMemoryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottledException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createOauth2CredentialProviderOperation = () =>
  ({
    name: "CreateOauth2CredentialProvider",
    method: "POST",
    path: "/identities/CreateOauth2CredentialProvider",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateOauth2CredentialProviderRequest.mapFields(
        pick([
          "credentialProviderVendor",
          "oauth2ProviderConfigInput",
          "name",
          "tags",
        ]),
      ),
    },
    input: CreateOauth2CredentialProviderRequest,
    output: CreateOauth2CredentialProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorDecryptionFailure,
      bedrockAgentCoreControlErrorEncryptionFailure,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceLimitExceededException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createOnlineEvaluationConfigOperation = () =>
  ({
    name: "CreateOnlineEvaluationConfig",
    method: "POST",
    path: "/online-evaluation-configs/create",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateOnlineEvaluationConfigRequest.mapFields(
        pick([
          "clusteringConfig",
          "onlineEvaluationConfigName",
          "insights",
          "clientToken",
          "outputConfig",
          "evaluationExecutionRoleArn",
          "enableOnCreate",
          "evaluators",
          "description",
          "rule",
          "dataSourceConfig",
          "tags",
        ]),
      ),
    },
    input: CreateOnlineEvaluationConfigRequest,
    output: CreateOnlineEvaluationConfigResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createPaymentConnectorOperation = () =>
  ({
    name: "CreatePaymentConnector",
    method: "POST",
    path: "/payments/managers/:paymentManagerId/connectors",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: CreatePaymentConnectorRequest.mapFields(
        pick(["paymentManagerId"]),
      ),
      payload: CreatePaymentConnectorRequest.mapFields(
        pick([
          "credentialProviderConfigurations",
          "clientToken",
          "name",
          "description",
          "type",
          "provisionMode",
        ]),
      ),
    },
    input: CreatePaymentConnectorRequest,
    output: CreatePaymentConnectorResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorSubscriptionRequiredException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createPaymentCredentialProviderOperation = () =>
  ({
    name: "CreatePaymentCredentialProvider",
    method: "POST",
    path: "/identities/CreatePaymentCredentialProvider",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreatePaymentCredentialProviderRequest.mapFields(
        pick([
          "credentialProviderVendor",
          "name",
          "providerConfigurationInput",
          "tags",
        ]),
      ),
    },
    input: CreatePaymentCredentialProviderRequest,
    output: CreatePaymentCredentialProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorDecryptionFailure,
      bedrockAgentCoreControlErrorEncryptionFailure,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceLimitExceededException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createPaymentManagerOperation = () =>
  ({
    name: "CreatePaymentManager",
    method: "POST",
    path: "/payments/managers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreatePaymentManagerRequest.mapFields(
        pick([
          "roleArn",
          "clientToken",
          "kmsKeyArn",
          "name",
          "authorizerConfiguration",
          "description",
          "authorizerType",
          "tags",
        ]),
      ),
    },
    input: CreatePaymentManagerRequest,
    output: CreatePaymentManagerResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createPolicyOperation = () =>
  ({
    name: "CreatePolicy",
    method: "POST",
    path: "/policy-engines/:policyEngineId/policies",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: CreatePolicyRequest.mapFields(pick(["policyEngineId"])),
      payload: CreatePolicyRequest.mapFields(
        pick([
          "clientToken",
          "name",
          "description",
          "definition",
          "enforcementMode",
          "validationMode",
        ]),
      ),
    },
    input: CreatePolicyRequest,
    output: CreatePolicyResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createPolicyEngineOperation = () =>
  ({
    name: "CreatePolicyEngine",
    method: "POST",
    path: "/policy-engines",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreatePolicyEngineRequest.mapFields(
        pick([
          "encryptionKeyArn",
          "policyInformationProviderConfiguration",
          "clientToken",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreatePolicyEngineRequest,
    output: CreatePolicyEngineResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createRegistryOperation = () =>
  ({
    name: "CreateRegistry",
    method: "POST",
    path: "/registries",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateRegistryRequest.mapFields(
        pick([
          "clientToken",
          "name",
          "authorizerConfiguration",
          "description",
          "authorizerType",
          "approvalConfiguration",
        ]),
      ),
    },
    input: CreateRegistryRequest,
    output: CreateRegistryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createRegistryRecordOperation = () =>
  ({
    name: "CreateRegistryRecord",
    method: "POST",
    path: "/registries/:registryId/records",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: CreateRegistryRecordRequest.mapFields(pick(["registryId"])),
      payload: CreateRegistryRecordRequest.mapFields(
        pick([
          "descriptors",
          "recordVersion",
          "clientToken",
          "name",
          "description",
          "synchronizationType",
          "synchronizationConfiguration",
          "descriptorType",
        ]),
      ),
    },
    input: CreateRegistryRecordRequest,
    output: CreateRegistryRecordResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const createWorkloadIdentityOperation = () =>
  ({
    name: "CreateWorkloadIdentity",
    method: "POST",
    path: "/identities/CreateWorkloadIdentity",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateWorkloadIdentityRequest.mapFields(
        pick(["name", "allowedResourceOauth2ReturnUrls", "tags"]),
      ),
    },
    input: CreateWorkloadIdentityRequest,
    output: CreateWorkloadIdentityResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteAgentRuntimeOperation = () =>
  ({
    name: "DeleteAgentRuntime",
    method: "DELETE",
    path: "/runtimes/:agentRuntimeId/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteAgentRuntimeRequest.mapFields(pick(["agentRuntimeId"])),
      query: DeleteAgentRuntimeRequest.mapFields(
        pick(["clientToken", "agentRuntimeVersion"]),
      ).pipe(
        encodeKeys({
          agentRuntimeVersion: "version",
        }),
      ),
    },
    input: DeleteAgentRuntimeRequest,
    output: DeleteAgentRuntimeResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
    ],
  }) as const;

const deleteAgentRuntimeEndpointOperation = () =>
  ({
    name: "DeleteAgentRuntimeEndpoint",
    method: "DELETE",
    path: "/runtimes/:agentRuntimeId/runtime-endpoints/:endpointName/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteAgentRuntimeEndpointRequest.mapFields(
        pick(["endpointName", "agentRuntimeId"]),
      ),
      query: DeleteAgentRuntimeEndpointRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteAgentRuntimeEndpointRequest,
    output: DeleteAgentRuntimeEndpointResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
    ],
  }) as const;

const deleteApiKeyCredentialProviderOperation = () =>
  ({
    name: "DeleteApiKeyCredentialProvider",
    method: "POST",
    path: "/identities/DeleteApiKeyCredentialProvider",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteApiKeyCredentialProviderRequest.mapFields(pick(["name"])),
    },
    input: DeleteApiKeyCredentialProviderRequest,
    output: Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteBrowserOperation = () =>
  ({
    name: "DeleteBrowser",
    method: "DELETE",
    path: "/browsers/:browserId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteBrowserRequest.mapFields(pick(["browserId"])),
      query: DeleteBrowserRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteBrowserRequest,
    output: DeleteBrowserResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteBrowserProfileOperation = () =>
  ({
    name: "DeleteBrowserProfile",
    method: "DELETE",
    path: "/browser-profiles/:profileId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteBrowserProfileRequest.mapFields(pick(["profileId"])),
      query: DeleteBrowserProfileRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteBrowserProfileRequest,
    output: DeleteBrowserProfileResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteCapacityProviderOperation = () =>
  ({
    name: "DeleteCapacityProvider",
    method: "DELETE",
    path: "/capacity-providers/:capacityProviderId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteCapacityProviderInput.mapFields(
        pick(["capacityProviderId"]),
      ),
      query: DeleteCapacityProviderInput.mapFields(pick(["clientToken"])),
    },
    input: DeleteCapacityProviderInput,
    output: DeleteCapacityProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorRetryableConflictException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteCodeInterpreterOperation = () =>
  ({
    name: "DeleteCodeInterpreter",
    method: "DELETE",
    path: "/code-interpreters/:codeInterpreterId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteCodeInterpreterRequest.mapFields(
        pick(["codeInterpreterId"]),
      ),
      query: DeleteCodeInterpreterRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteCodeInterpreterRequest,
    output: DeleteCodeInterpreterResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteConfigurationBundleOperation = () =>
  ({
    name: "DeleteConfigurationBundle",
    method: "DELETE",
    path: "/configuration-bundles/:bundleId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteConfigurationBundleRequest.mapFields(pick(["bundleId"])),
    },
    input: DeleteConfigurationBundleRequest,
    output: DeleteConfigurationBundleResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteConsentPortalOperation = () =>
  ({
    name: "DeleteConsentPortal",
    method: "POST",
    path: "/identities/DeleteConsentPortal",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteConsentPortalRequest.mapFields(
        pick(["consentPortalIdentifier"]),
      ),
    },
    input: DeleteConsentPortalRequest,
    output: Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteDatasetOperation = () =>
  ({
    name: "DeleteDataset",
    method: "DELETE",
    path: "/datasets/:datasetId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDatasetRequest.mapFields(pick(["datasetId"])),
      query: DeleteDatasetRequest.mapFields(pick(["datasetVersion"])),
    },
    input: DeleteDatasetRequest,
    output: DeleteDatasetResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteDatasetExamplesOperation = () =>
  ({
    name: "DeleteDatasetExamples",
    method: "POST",
    path: "/datasets/:datasetId/examples/delete",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDatasetExamplesRequest.mapFields(pick(["datasetId"])),
      payload: DeleteDatasetExamplesRequest.mapFields(
        pick(["clientToken", "exampleIds"]),
      ),
    },
    input: DeleteDatasetExamplesRequest,
    output: DeleteDatasetExamplesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteEvaluatorOperation = () =>
  ({
    name: "DeleteEvaluator",
    method: "DELETE",
    path: "/evaluators/:evaluatorId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteEvaluatorRequest.mapFields(pick(["evaluatorId"])),
    },
    input: DeleteEvaluatorRequest,
    output: DeleteEvaluatorResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteGatewayOperation = () =>
  ({
    name: "DeleteGateway",
    method: "DELETE",
    path: "/gateways/:gatewayIdentifier/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteGatewayRequest.mapFields(pick(["gatewayIdentifier"])),
    },
    input: DeleteGatewayRequest,
    output: DeleteGatewayResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteGatewayRateLimitOperation = () =>
  ({
    name: "DeleteGatewayRateLimit",
    method: "DELETE",
    path: "/gateways/:gatewayIdentifier/rate-limits/:rateLimitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteGatewayRateLimitRequest.mapFields(
        pick(["gatewayIdentifier", "rateLimitId"]),
      ),
    },
    input: DeleteGatewayRateLimitRequest,
    output: DeleteGatewayRateLimitResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteGatewayRuleOperation = () =>
  ({
    name: "DeleteGatewayRule",
    method: "DELETE",
    path: "/gateways/:gatewayIdentifier/rules/:ruleId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteGatewayRuleRequest.mapFields(
        pick(["gatewayIdentifier", "ruleId"]),
      ),
    },
    input: DeleteGatewayRuleRequest,
    output: DeleteGatewayRuleResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteGatewayTargetOperation = () =>
  ({
    name: "DeleteGatewayTarget",
    method: "DELETE",
    path: "/gateways/:gatewayIdentifier/targets/:targetId/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteGatewayTargetRequest.mapFields(
        pick(["targetId", "gatewayIdentifier"]),
      ),
    },
    input: DeleteGatewayTargetRequest,
    output: DeleteGatewayTargetResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteHarnessOperation = () =>
  ({
    name: "DeleteHarness",
    method: "DELETE",
    path: "/harnesses/:harnessId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteHarnessRequest.mapFields(pick(["harnessId"])),
      query: DeleteHarnessRequest.mapFields(
        pick(["deleteManagedMemory", "clientToken"]),
      ),
    },
    input: DeleteHarnessRequest,
    output: DeleteHarnessResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteHarnessEndpointOperation = () =>
  ({
    name: "DeleteHarnessEndpoint",
    method: "DELETE",
    path: "/harnesses/:harnessId/endpoints/:endpointName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteHarnessEndpointRequest.mapFields(
        pick(["harnessId", "endpointName"]),
      ),
      query: DeleteHarnessEndpointRequest.mapFields(pick(["clientToken"])),
    },
    input: DeleteHarnessEndpointRequest,
    output: DeleteHarnessEndpointResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteMemoryOperation = () =>
  ({
    name: "DeleteMemory",
    method: "DELETE",
    path: "/memories/:memoryId/delete",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteMemoryInput.mapFields(pick(["memoryId"])),
      query: DeleteMemoryInput.mapFields(pick(["clientToken"])),
    },
    input: DeleteMemoryInput,
    output: DeleteMemoryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceException,
      bedrockAgentCoreControlErrorThrottledException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteOauth2CredentialProviderOperation = () =>
  ({
    name: "DeleteOauth2CredentialProvider",
    method: "POST",
    path: "/identities/DeleteOauth2CredentialProvider",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteOauth2CredentialProviderRequest.mapFields(pick(["name"])),
    },
    input: DeleteOauth2CredentialProviderRequest,
    output: Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteOnlineEvaluationConfigOperation = () =>
  ({
    name: "DeleteOnlineEvaluationConfig",
    method: "DELETE",
    path: "/online-evaluation-configs/:onlineEvaluationConfigId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteOnlineEvaluationConfigRequest.mapFields(
        pick(["onlineEvaluationConfigId"]),
      ),
    },
    input: DeleteOnlineEvaluationConfigRequest,
    output: DeleteOnlineEvaluationConfigResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deletePaymentConnectorOperation = () =>
  ({
    name: "DeletePaymentConnector",
    method: "DELETE",
    path: "/payments/managers/:paymentManagerId/connectors/:paymentConnectorId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeletePaymentConnectorRequest.mapFields(
        pick(["paymentConnectorId", "paymentManagerId"]),
      ),
      query: DeletePaymentConnectorRequest.mapFields(pick(["clientToken"])),
    },
    input: DeletePaymentConnectorRequest,
    output: DeletePaymentConnectorResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
    ],
  }) as const;

const deletePaymentCredentialProviderOperation = () =>
  ({
    name: "DeletePaymentCredentialProvider",
    method: "POST",
    path: "/identities/DeletePaymentCredentialProvider",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeletePaymentCredentialProviderRequest.mapFields(pick(["name"])),
    },
    input: DeletePaymentCredentialProviderRequest,
    output: Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deletePaymentManagerOperation = () =>
  ({
    name: "DeletePaymentManager",
    method: "DELETE",
    path: "/payments/managers/:paymentManagerId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeletePaymentManagerRequest.mapFields(pick(["paymentManagerId"])),
      query: DeletePaymentManagerRequest.mapFields(pick(["clientToken"])),
    },
    input: DeletePaymentManagerRequest,
    output: DeletePaymentManagerResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
    ],
  }) as const;

const deletePolicyOperation = () =>
  ({
    name: "DeletePolicy",
    method: "DELETE",
    path: "/policy-engines/:policyEngineId/policies/:policyId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeletePolicyRequest.mapFields(
        pick(["policyId", "policyEngineId"]),
      ),
    },
    input: DeletePolicyRequest,
    output: DeletePolicyResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deletePolicyEngineOperation = () =>
  ({
    name: "DeletePolicyEngine",
    method: "DELETE",
    path: "/policy-engines/:policyEngineId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeletePolicyEngineRequest.mapFields(pick(["policyEngineId"])),
    },
    input: DeletePolicyEngineRequest,
    output: DeletePolicyEngineResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteRegistryOperation = () =>
  ({
    name: "DeleteRegistry",
    method: "DELETE",
    path: "/registries/:registryId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteRegistryRequest.mapFields(pick(["registryId"])),
    },
    input: DeleteRegistryRequest,
    output: DeleteRegistryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteRegistryRecordOperation = () =>
  ({
    name: "DeleteRegistryRecord",
    method: "DELETE",
    path: "/registries/:registryId/records/:recordId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteRegistryRecordRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
    },
    input: DeleteRegistryRecordRequest,
    output: Empty(200),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/resourcepolicy/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteResourcePolicyRequest.mapFields(pick(["resourceArn"])),
    },
    input: DeleteResourcePolicyRequest,
    output: Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const deleteWorkloadIdentityOperation = () =>
  ({
    name: "DeleteWorkloadIdentity",
    method: "POST",
    path: "/identities/DeleteWorkloadIdentity",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: DeleteWorkloadIdentityRequest.mapFields(pick(["name"])),
    },
    input: DeleteWorkloadIdentityRequest,
    output: Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getAgentInsightStoreOperation = () =>
  ({
    name: "GetAgentInsightStore",
    method: "GET",
    path: "/agent-insight-stores/:agentInsightStoreId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentInsightStoreRequest.mapFields(
        pick(["agentInsightStoreId"]),
      ),
    },
    input: GetAgentInsightStoreRequest,
    output: GetAgentInsightStoreResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getAgentRuntimeOperation = () =>
  ({
    name: "GetAgentRuntime",
    method: "GET",
    path: "/runtimes/:agentRuntimeId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentRuntimeRequest.mapFields(pick(["agentRuntimeId"])),
      query: GetAgentRuntimeRequest.mapFields(
        pick(["agentRuntimeVersion"]),
      ).pipe(
        encodeKeys({
          agentRuntimeVersion: "version",
        }),
      ),
    },
    input: GetAgentRuntimeRequest,
    output: GetAgentRuntimeResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getAgentRuntimeEndpointOperation = () =>
  ({
    name: "GetAgentRuntimeEndpoint",
    method: "GET",
    path: "/runtimes/:agentRuntimeId/runtime-endpoints/:endpointName/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgentRuntimeEndpointRequest.mapFields(
        pick(["endpointName", "agentRuntimeId"]),
      ),
    },
    input: GetAgentRuntimeEndpointRequest,
    output: GetAgentRuntimeEndpointResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getApiKeyCredentialProviderOperation = () =>
  ({
    name: "GetApiKeyCredentialProvider",
    method: "POST",
    path: "/identities/GetApiKeyCredentialProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetApiKeyCredentialProviderRequest.mapFields(pick(["name"])),
    },
    input: GetApiKeyCredentialProviderRequest,
    output: GetApiKeyCredentialProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorDecryptionFailure,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getBrowserOperation = () =>
  ({
    name: "GetBrowser",
    method: "GET",
    path: "/browsers/:browserId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetBrowserRequest.mapFields(pick(["browserId"])),
    },
    input: GetBrowserRequest,
    output: GetBrowserResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
    ],
  }) as const;

const getBrowserProfileOperation = () =>
  ({
    name: "GetBrowserProfile",
    method: "GET",
    path: "/browser-profiles/:profileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetBrowserProfileRequest.mapFields(pick(["profileId"])),
    },
    input: GetBrowserProfileRequest,
    output: GetBrowserProfileResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getCapacityProviderOperation = () =>
  ({
    name: "GetCapacityProvider",
    method: "GET",
    path: "/capacity-providers/:capacityProviderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCapacityProviderInput.mapFields(pick(["capacityProviderId"])),
    },
    input: GetCapacityProviderInput,
    output: GetCapacityProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getCodeInterpreterOperation = () =>
  ({
    name: "GetCodeInterpreter",
    method: "GET",
    path: "/code-interpreters/:codeInterpreterId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCodeInterpreterRequest.mapFields(pick(["codeInterpreterId"])),
    },
    input: GetCodeInterpreterRequest,
    output: GetCodeInterpreterResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
    ],
  }) as const;

const getConfigurationBundleOperation = () =>
  ({
    name: "GetConfigurationBundle",
    method: "GET",
    path: "/configuration-bundles/:bundleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetConfigurationBundleRequest.mapFields(pick(["bundleId"])),
      query: GetConfigurationBundleRequest.mapFields(pick(["branchName"])),
    },
    input: GetConfigurationBundleRequest,
    output: GetConfigurationBundleResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getConfigurationBundleVersionOperation = () =>
  ({
    name: "GetConfigurationBundleVersion",
    method: "GET",
    path: "/configuration-bundles/:bundleId/versions/:versionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetConfigurationBundleVersionRequest.mapFields(
        pick(["versionId", "bundleId"]),
      ),
    },
    input: GetConfigurationBundleVersionRequest,
    output: GetConfigurationBundleVersionResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getConsentPortalOperation = () =>
  ({
    name: "GetConsentPortal",
    method: "POST",
    path: "/identities/GetConsentPortal",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetConsentPortalRequest.mapFields(
        pick(["consentPortalIdentifier"]),
      ),
    },
    input: GetConsentPortalRequest,
    output: GetConsentPortalResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getDatasetOperation = () =>
  ({
    name: "GetDataset",
    method: "GET",
    path: "/datasets/:datasetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDatasetRequest.mapFields(pick(["datasetId"])),
      query: GetDatasetRequest.mapFields(pick(["datasetVersion"])),
    },
    input: GetDatasetRequest,
    output: GetDatasetResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getEvaluatorOperation = () =>
  ({
    name: "GetEvaluator",
    method: "GET",
    path: "/evaluators/:evaluatorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEvaluatorRequest.mapFields(pick(["evaluatorId"])),
      query: GetEvaluatorRequest.mapFields(pick(["includedData"])),
    },
    input: GetEvaluatorRequest,
    output: GetEvaluatorResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getGatewayOperation = () =>
  ({
    name: "GetGateway",
    method: "GET",
    path: "/gateways/:gatewayIdentifier/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetGatewayRequest.mapFields(pick(["gatewayIdentifier"])),
    },
    input: GetGatewayRequest,
    output: GetGatewayResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getGatewayRateLimitOperation = () =>
  ({
    name: "GetGatewayRateLimit",
    method: "GET",
    path: "/gateways/:gatewayIdentifier/rate-limits/:rateLimitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetGatewayRateLimitRequest.mapFields(
        pick(["gatewayIdentifier", "rateLimitId"]),
      ),
    },
    input: GetGatewayRateLimitRequest,
    output: GetGatewayRateLimitResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getGatewayRuleOperation = () =>
  ({
    name: "GetGatewayRule",
    method: "GET",
    path: "/gateways/:gatewayIdentifier/rules/:ruleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetGatewayRuleRequest.mapFields(
        pick(["gatewayIdentifier", "ruleId"]),
      ),
    },
    input: GetGatewayRuleRequest,
    output: GetGatewayRuleResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getGatewayTargetOperation = () =>
  ({
    name: "GetGatewayTarget",
    method: "GET",
    path: "/gateways/:gatewayIdentifier/targets/:targetId/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetGatewayTargetRequest.mapFields(
        pick(["targetId", "gatewayIdentifier"]),
      ),
    },
    input: GetGatewayTargetRequest,
    output: GetGatewayTargetResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getHarnessOperation = () =>
  ({
    name: "GetHarness",
    method: "GET",
    path: "/harnesses/:harnessId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetHarnessRequest.mapFields(pick(["harnessId"])),
      query: GetHarnessRequest.mapFields(pick(["harnessVersion"])),
    },
    input: GetHarnessRequest,
    output: GetHarnessResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getHarnessEndpointOperation = () =>
  ({
    name: "GetHarnessEndpoint",
    method: "GET",
    path: "/harnesses/:harnessId/endpoints/:endpointName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetHarnessEndpointRequest.mapFields(
        pick(["harnessId", "endpointName"]),
      ),
    },
    input: GetHarnessEndpointRequest,
    output: GetHarnessEndpointResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getMemoryOperation = () =>
  ({
    name: "GetMemory",
    method: "GET",
    path: "/memories/:memoryId/details",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMemoryInput.mapFields(pick(["memoryId"])),
      query: GetMemoryInput.mapFields(pick(["view"])),
    },
    input: GetMemoryInput,
    output: GetMemoryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceException,
      bedrockAgentCoreControlErrorThrottledException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getOauth2CredentialProviderOperation = () =>
  ({
    name: "GetOauth2CredentialProvider",
    method: "POST",
    path: "/identities/GetOauth2CredentialProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetOauth2CredentialProviderRequest.mapFields(pick(["name"])),
    },
    input: GetOauth2CredentialProviderRequest,
    output: GetOauth2CredentialProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorDecryptionFailure,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getOnlineEvaluationConfigOperation = () =>
  ({
    name: "GetOnlineEvaluationConfig",
    method: "GET",
    path: "/online-evaluation-configs/:onlineEvaluationConfigId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetOnlineEvaluationConfigRequest.mapFields(
        pick(["onlineEvaluationConfigId"]),
      ),
    },
    input: GetOnlineEvaluationConfigRequest,
    output: GetOnlineEvaluationConfigResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getPaymentConnectorOperation = () =>
  ({
    name: "GetPaymentConnector",
    method: "GET",
    path: "/payments/managers/:paymentManagerId/connectors/:paymentConnectorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPaymentConnectorRequest.mapFields(
        pick(["paymentConnectorId", "paymentManagerId"]),
      ),
    },
    input: GetPaymentConnectorRequest,
    output: GetPaymentConnectorResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getPaymentCredentialProviderOperation = () =>
  ({
    name: "GetPaymentCredentialProvider",
    method: "POST",
    path: "/identities/GetPaymentCredentialProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetPaymentCredentialProviderRequest.mapFields(pick(["name"])),
    },
    input: GetPaymentCredentialProviderRequest,
    output: GetPaymentCredentialProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorDecryptionFailure,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getPaymentManagerOperation = () =>
  ({
    name: "GetPaymentManager",
    method: "GET",
    path: "/payments/managers/:paymentManagerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPaymentManagerRequest.mapFields(pick(["paymentManagerId"])),
    },
    input: GetPaymentManagerRequest,
    output: GetPaymentManagerResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "GET",
    path: "/policy-engines/:policyEngineId/policies/:policyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPolicyRequest.mapFields(pick(["policyId", "policyEngineId"])),
    },
    input: GetPolicyRequest,
    output: GetPolicyResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getPolicyEngineOperation = () =>
  ({
    name: "GetPolicyEngine",
    method: "GET",
    path: "/policy-engines/:policyEngineId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPolicyEngineRequest.mapFields(pick(["policyEngineId"])),
    },
    input: GetPolicyEngineRequest,
    output: GetPolicyEngineResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getPolicyEngineSummaryOperation = () =>
  ({
    name: "GetPolicyEngineSummary",
    method: "GET",
    path: "/policy-engine-summaries/:policyEngineId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPolicyEngineSummaryRequest.mapFields(pick(["policyEngineId"])),
    },
    input: GetPolicyEngineSummaryRequest,
    output: GetPolicyEngineSummaryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getPolicyGenerationOperation = () =>
  ({
    name: "GetPolicyGeneration",
    method: "GET",
    path: "/policy-engines/:policyEngineId/policy-generations/:policyGenerationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPolicyGenerationRequest.mapFields(
        pick(["policyGenerationId", "policyEngineId"]),
      ),
    },
    input: GetPolicyGenerationRequest,
    output: GetPolicyGenerationResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getPolicyGenerationSummaryOperation = () =>
  ({
    name: "GetPolicyGenerationSummary",
    method: "GET",
    path: "/policy-engines/:policyEngineId/policy-generation-summaries/:policyGenerationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPolicyGenerationSummaryRequest.mapFields(
        pick(["policyGenerationId", "policyEngineId"]),
      ),
    },
    input: GetPolicyGenerationSummaryRequest,
    output: GetPolicyGenerationSummaryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getPolicySummaryOperation = () =>
  ({
    name: "GetPolicySummary",
    method: "GET",
    path: "/policy-engines/:policyEngineId/policy-summaries/:policyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPolicySummaryRequest.mapFields(
        pick(["policyId", "policyEngineId"]),
      ),
    },
    input: GetPolicySummaryRequest,
    output: GetPolicySummaryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getRegistryOperation = () =>
  ({
    name: "GetRegistry",
    method: "GET",
    path: "/registries/:registryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRegistryRequest.mapFields(pick(["registryId"])),
    },
    input: GetRegistryRequest,
    output: GetRegistryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getRegistryRecordOperation = () =>
  ({
    name: "GetRegistryRecord",
    method: "GET",
    path: "/registries/:registryId/records/:recordId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRegistryRecordRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
    },
    input: GetRegistryRecordRequest,
    output: GetRegistryRecordResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/resourcepolicy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetResourcePolicyRequest.mapFields(pick(["resourceArn"])),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getTokenVaultOperation = () =>
  ({
    name: "GetTokenVault",
    method: "POST",
    path: "/identities/get-token-vault",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetTokenVaultRequest.mapFields(pick(["tokenVaultId"])),
    },
    input: GetTokenVaultRequest,
    output: GetTokenVaultResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const getWorkloadIdentityOperation = () =>
  ({
    name: "GetWorkloadIdentity",
    method: "POST",
    path: "/identities/GetWorkloadIdentity",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetWorkloadIdentityRequest.mapFields(pick(["name"])),
    },
    input: GetWorkloadIdentityRequest,
    output: GetWorkloadIdentityResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listAgentInsightStoresOperation = () =>
  ({
    name: "ListAgentInsightStores",
    method: "POST",
    path: "/agent-insight-stores",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAgentInsightStoresRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAgentInsightStoresRequest,
    output: ListAgentInsightStoresResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listAgentRuntimeEndpointsOperation = () =>
  ({
    name: "ListAgentRuntimeEndpoints",
    method: "POST",
    path: "/runtimes/:agentRuntimeId/runtime-endpoints/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentRuntimeEndpointsRequest.mapFields(
        pick(["agentRuntimeId"]),
      ),
      query: ListAgentRuntimeEndpointsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentRuntimeEndpointsRequest,
    output: ListAgentRuntimeEndpointsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listAgentRuntimeVersionsOperation = () =>
  ({
    name: "ListAgentRuntimeVersions",
    method: "POST",
    path: "/runtimes/:agentRuntimeId/versions/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentRuntimeVersionsRequest.mapFields(
        pick(["agentRuntimeId"]),
      ),
      query: ListAgentRuntimeVersionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentRuntimeVersionsRequest,
    output: ListAgentRuntimeVersionsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listAgentRuntimeVersionsByCapacityProviderOperation = () =>
  ({
    name: "ListAgentRuntimeVersionsByCapacityProvider",
    method: "POST",
    path: "/capacity-providers/:capacityProviderId/runtime-versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentRuntimeVersionsByCapacityProviderInput.mapFields(
        pick(["capacityProviderId"]),
      ),
      query: ListAgentRuntimeVersionsByCapacityProviderInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentRuntimeVersionsByCapacityProviderInput,
    output: ListAgentRuntimeVersionsByCapacityProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listAgentRuntimesOperation = () =>
  ({
    name: "ListAgentRuntimes",
    method: "POST",
    path: "/runtimes/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListAgentRuntimesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAgentRuntimesRequest,
    output: ListAgentRuntimesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listApiKeyCredentialProvidersOperation = () =>
  ({
    name: "ListApiKeyCredentialProviders",
    method: "POST",
    path: "/identities/ListApiKeyCredentialProviders",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListApiKeyCredentialProvidersRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListApiKeyCredentialProvidersRequest,
    output: ListApiKeyCredentialProvidersResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listBrowserProfilesOperation = () =>
  ({
    name: "ListBrowserProfiles",
    method: "POST",
    path: "/browser-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListBrowserProfilesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
      payload: ListBrowserProfilesRequest.mapFields(pick(["name"])),
    },
    input: ListBrowserProfilesRequest,
    output: ListBrowserProfilesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listBrowsersOperation = () =>
  ({
    name: "ListBrowsers",
    method: "POST",
    path: "/browsers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListBrowsersRequest.mapFields(
        pick(["maxResults", "nextToken", "type"]),
      ),
    },
    input: ListBrowsersRequest,
    output: ListBrowsersResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listCapacityProvidersOperation = () =>
  ({
    name: "ListCapacityProviders",
    method: "POST",
    path: "/capacity-providers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListCapacityProvidersInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListCapacityProvidersInput,
    output: ListCapacityProvidersResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listCodeInterpretersOperation = () =>
  ({
    name: "ListCodeInterpreters",
    method: "POST",
    path: "/code-interpreters",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListCodeInterpretersRequest.mapFields(
        pick(["maxResults", "nextToken", "type"]),
      ),
    },
    input: ListCodeInterpretersRequest,
    output: ListCodeInterpretersResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listConfigurationBundleVersionsOperation = () =>
  ({
    name: "ListConfigurationBundleVersions",
    method: "POST",
    path: "/configuration-bundles/:bundleId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListConfigurationBundleVersionsRequest.mapFields(
        pick(["bundleId"]),
      ),
      query: ListConfigurationBundleVersionsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
      payload: ListConfigurationBundleVersionsRequest.mapFields(
        pick(["filter"]),
      ),
    },
    input: ListConfigurationBundleVersionsRequest,
    output: ListConfigurationBundleVersionsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listConfigurationBundlesOperation = () =>
  ({
    name: "ListConfigurationBundles",
    method: "POST",
    path: "/configuration-bundles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListConfigurationBundlesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListConfigurationBundlesRequest,
    output: ListConfigurationBundlesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listConsentPortalsOperation = () =>
  ({
    name: "ListConsentPortals",
    method: "POST",
    path: "/identities/ListConsentPortals",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListConsentPortalsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListConsentPortalsRequest,
    output: ListConsentPortalsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listDatasetExamplesOperation = () =>
  ({
    name: "ListDatasetExamples",
    method: "POST",
    path: "/datasets/:datasetId/examples/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDatasetExamplesRequest.mapFields(pick(["datasetId"])),
      payload: ListDatasetExamplesRequest.mapFields(
        pick(["filter", "datasetVersion", "maxResults", "nextToken"]),
      ),
    },
    input: ListDatasetExamplesRequest,
    output: ListDatasetExamplesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listDatasetVersionsOperation = () =>
  ({
    name: "ListDatasetVersions",
    method: "POST",
    path: "/datasets/:datasetId/versions/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDatasetVersionsRequest.mapFields(pick(["datasetId"])),
      payload: ListDatasetVersionsRequest.mapFields(
        pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: ListDatasetVersionsRequest,
    output: ListDatasetVersionsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listDatasetsOperation = () =>
  ({
    name: "ListDatasets",
    method: "POST",
    path: "/datasets/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListDatasetsRequest.mapFields(
        pick(["filter", "nextToken", "maxResults"]),
      ),
    },
    input: ListDatasetsRequest,
    output: ListDatasetsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listEvaluatorsOperation = () =>
  ({
    name: "ListEvaluators",
    method: "POST",
    path: "/evaluators",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListEvaluatorsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListEvaluatorsRequest,
    output: ListEvaluatorsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listGatewayRateLimitsOperation = () =>
  ({
    name: "ListGatewayRateLimits",
    method: "GET",
    path: "/gateways/:gatewayIdentifier/rate-limits",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListGatewayRateLimitsRequest.mapFields(
        pick(["gatewayIdentifier"]),
      ),
      query: ListGatewayRateLimitsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListGatewayRateLimitsRequest,
    output: ListGatewayRateLimitsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listGatewayRulesOperation = () =>
  ({
    name: "ListGatewayRules",
    method: "GET",
    path: "/gateways/:gatewayIdentifier/rules",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListGatewayRulesRequest.mapFields(pick(["gatewayIdentifier"])),
      query: ListGatewayRulesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListGatewayRulesRequest,
    output: ListGatewayRulesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listGatewayTargetsOperation = () =>
  ({
    name: "ListGatewayTargets",
    method: "GET",
    path: "/gateways/:gatewayIdentifier/targets/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListGatewayTargetsRequest.mapFields(pick(["gatewayIdentifier"])),
      query: ListGatewayTargetsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListGatewayTargetsRequest,
    output: ListGatewayTargetsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listGatewaysOperation = () =>
  ({
    name: "ListGateways",
    method: "GET",
    path: "/gateways/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListGatewaysRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListGatewaysRequest,
    output: ListGatewaysResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listHarnessEndpointsOperation = () =>
  ({
    name: "ListHarnessEndpoints",
    method: "GET",
    path: "/harnesses/:harnessId/endpoints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListHarnessEndpointsRequest.mapFields(pick(["harnessId"])),
      query: ListHarnessEndpointsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListHarnessEndpointsRequest,
    output: ListHarnessEndpointsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listHarnessVersionsOperation = () =>
  ({
    name: "ListHarnessVersions",
    method: "GET",
    path: "/harnesses/:harnessId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListHarnessVersionsRequest.mapFields(pick(["harnessId"])),
      query: ListHarnessVersionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListHarnessVersionsRequest,
    output: ListHarnessVersionsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listHarnessesOperation = () =>
  ({
    name: "ListHarnesses",
    method: "GET",
    path: "/harnesses",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListHarnessesRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListHarnessesRequest,
    output: ListHarnessesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listMemoriesOperation = () =>
  ({
    name: "ListMemories",
    method: "POST",
    path: "/memories/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListMemoriesInput.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListMemoriesInput,
    output: ListMemoriesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceException,
      bedrockAgentCoreControlErrorThrottledException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listOauth2CredentialProvidersOperation = () =>
  ({
    name: "ListOauth2CredentialProviders",
    method: "POST",
    path: "/identities/ListOauth2CredentialProviders",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListOauth2CredentialProvidersRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListOauth2CredentialProvidersRequest,
    output: ListOauth2CredentialProvidersResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listOnlineEvaluationConfigsOperation = () =>
  ({
    name: "ListOnlineEvaluationConfigs",
    method: "POST",
    path: "/online-evaluation-configs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListOnlineEvaluationConfigsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListOnlineEvaluationConfigsRequest,
    output: ListOnlineEvaluationConfigsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPaymentConnectorsOperation = () =>
  ({
    name: "ListPaymentConnectors",
    method: "POST",
    path: "/payments/managers/:paymentManagerId/connectors-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPaymentConnectorsRequest.mapFields(
        pick(["paymentManagerId"]),
      ),
      query: ListPaymentConnectorsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListPaymentConnectorsRequest,
    output: ListPaymentConnectorsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPaymentCredentialProvidersOperation = () =>
  ({
    name: "ListPaymentCredentialProviders",
    method: "POST",
    path: "/identities/ListPaymentCredentialProviders",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPaymentCredentialProvidersRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListPaymentCredentialProvidersRequest,
    output: ListPaymentCredentialProvidersResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPaymentManagersOperation = () =>
  ({
    name: "ListPaymentManagers",
    method: "POST",
    path: "/payments/managers-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPaymentManagersRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListPaymentManagersRequest,
    output: ListPaymentManagersResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPoliciesOperation = () =>
  ({
    name: "ListPolicies",
    method: "GET",
    path: "/policy-engines/:policyEngineId/policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPoliciesRequest.mapFields(pick(["policyEngineId"])),
      query: ListPoliciesRequest.mapFields(
        pick(["nextToken", "maxResults", "targetResourceScope"]),
      ),
    },
    input: ListPoliciesRequest,
    output: ListPoliciesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPolicyEngineSummariesOperation = () =>
  ({
    name: "ListPolicyEngineSummaries",
    method: "GET",
    path: "/policy-engine-summaries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPolicyEngineSummariesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListPolicyEngineSummariesRequest,
    output: ListPolicyEngineSummariesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPolicyEnginesOperation = () =>
  ({
    name: "ListPolicyEngines",
    method: "GET",
    path: "/policy-engines",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListPolicyEnginesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListPolicyEnginesRequest,
    output: ListPolicyEnginesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPolicyGenerationAssetsOperation = () =>
  ({
    name: "ListPolicyGenerationAssets",
    method: "GET",
    path: "/policy-engines/:policyEngineId/policy-generations/:policyGenerationId/assets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPolicyGenerationAssetsRequest.mapFields(
        pick(["policyGenerationId", "policyEngineId"]),
      ),
      query: ListPolicyGenerationAssetsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListPolicyGenerationAssetsRequest,
    output: ListPolicyGenerationAssetsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPolicyGenerationSummariesOperation = () =>
  ({
    name: "ListPolicyGenerationSummaries",
    method: "GET",
    path: "/policy-engines/:policyEngineId/policy-generation-summaries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPolicyGenerationSummariesRequest.mapFields(
        pick(["policyEngineId"]),
      ),
      query: ListPolicyGenerationSummariesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListPolicyGenerationSummariesRequest,
    output: ListPolicyGenerationSummariesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPolicyGenerationsOperation = () =>
  ({
    name: "ListPolicyGenerations",
    method: "GET",
    path: "/policy-engines/:policyEngineId/policy-generations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPolicyGenerationsRequest.mapFields(pick(["policyEngineId"])),
      query: ListPolicyGenerationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListPolicyGenerationsRequest,
    output: ListPolicyGenerationsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listPolicySummariesOperation = () =>
  ({
    name: "ListPolicySummaries",
    method: "GET",
    path: "/policy-engines/:policyEngineId/policy-summaries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPolicySummariesRequest.mapFields(pick(["policyEngineId"])),
      query: ListPolicySummariesRequest.mapFields(
        pick(["nextToken", "maxResults", "targetResourceScope"]),
      ),
    },
    input: ListPolicySummariesRequest,
    output: ListPolicySummariesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listRegistriesOperation = () =>
  ({
    name: "ListRegistries",
    method: "GET",
    path: "/registries",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListRegistriesRequest.mapFields(
        pick(["maxResults", "nextToken", "authorizerType", "status"]),
      ),
    },
    input: ListRegistriesRequest,
    output: ListRegistriesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listRegistryRecordsOperation = () =>
  ({
    name: "ListRegistryRecords",
    method: "GET",
    path: "/registries/:registryId/records",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRegistryRecordsRequest.mapFields(pick(["registryId"])),
      query: ListRegistryRecordsRequest.mapFields(
        pick(["maxResults", "nextToken", "name", "descriptorType", "status"]),
      ),
    },
    input: ListRegistryRecordsRequest,
    output: ListRegistryRecordsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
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
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const listWorkloadIdentitiesOperation = () =>
  ({
    name: "ListWorkloadIdentities",
    method: "POST",
    path: "/identities/ListWorkloadIdentities",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListWorkloadIdentitiesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListWorkloadIdentitiesRequest,
    output: ListWorkloadIdentitiesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/resourcepolicy/:resourceArn",
    rest: {
      status: 201,
    },
    requestFields: {
      params: PutResourcePolicyRequest.mapFields(pick(["resourceArn"])),
      payload: PutResourcePolicyRequest.mapFields(pick(["policy"])),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const resetTokenVaultKeyMaterialOperation = () =>
  ({
    name: "ResetTokenVaultKeyMaterial",
    method: "POST",
    path: "/identities/reset-token-vault-key-material",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ResetTokenVaultKeyMaterialRequest.mapFields(
        pick(["tokenVaultId"]),
      ),
    },
    input: ResetTokenVaultKeyMaterialRequest,
    output: ResetTokenVaultKeyMaterialResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const rotatePaymentConnectorCredentialsOperation = () =>
  ({
    name: "RotatePaymentConnectorCredentials",
    method: "POST",
    path: "/payments/managers/:paymentManagerId/connectors/:paymentConnectorId/rotate-credentials",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: RotatePaymentConnectorCredentialsRequest.mapFields(
        pick(["paymentConnectorId", "paymentManagerId"]),
      ),
      payload: RotatePaymentConnectorCredentialsRequest.mapFields(
        pick(["clientToken", "credentialsToRotate"]),
      ),
    },
    input: RotatePaymentConnectorCredentialsRequest,
    output: RotatePaymentConnectorCredentialsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const setTokenVaultCMKOperation = () =>
  ({
    name: "SetTokenVaultCMK",
    method: "POST",
    path: "/identities/set-token-vault-cmk",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SetTokenVaultCMKRequest.mapFields(
        pick(["tokenVaultId", "kmsConfiguration"]),
      ),
    },
    input: SetTokenVaultCMKRequest,
    output: SetTokenVaultCMKResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConcurrentModificationException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const startPolicyGenerationOperation = () =>
  ({
    name: "StartPolicyGeneration",
    method: "POST",
    path: "/policy-engines/:policyEngineId/policy-generations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: StartPolicyGenerationRequest.mapFields(pick(["policyEngineId"])),
      payload: StartPolicyGenerationRequest.mapFields(
        pick(["resource", "clientToken", "name", "content"]),
      ),
    },
    input: StartPolicyGenerationRequest,
    output: StartPolicyGenerationResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const submitRegistryRecordForApprovalOperation = () =>
  ({
    name: "SubmitRegistryRecordForApproval",
    method: "POST",
    path: "/registries/:registryId/records/:recordId/submit-for-approval",
    rest: {
      status: 202,
    },
    requestFields: {
      params: SubmitRegistryRecordForApprovalRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
    },
    input: SubmitRegistryRecordForApprovalRequest,
    output: SubmitRegistryRecordForApprovalResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const synchronizeGatewayTargetsOperation = () =>
  ({
    name: "SynchronizeGatewayTargets",
    method: "PUT",
    path: "/gateways/:gatewayIdentifier/synchronizeTargets",
    rest: {
      status: 202,
    },
    requestFields: {
      params: SynchronizeGatewayTargetsRequest.mapFields(
        pick(["gatewayIdentifier"]),
      ),
      payload: SynchronizeGatewayTargetsRequest.mapFields(
        pick(["targetIdList"]),
      ),
    },
    input: SynchronizeGatewayTargetsRequest,
    output: SynchronizeGatewayTargetsResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateAgentInsightStoreOperation = () =>
  ({
    name: "UpdateAgentInsightStore",
    method: "PUT",
    path: "/agent-insight-stores/:agentInsightStoreId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateAgentInsightStoreRequest.mapFields(
        pick(["agentInsightStoreId"]),
      ),
      payload: UpdateAgentInsightStoreRequest.mapFields(
        pick(["clientToken", "encryptionConfiguration", "enablementStatus"]),
      ),
    },
    input: UpdateAgentInsightStoreRequest,
    output: UpdateAgentInsightStoreResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateAgentRuntimeOperation = () =>
  ({
    name: "UpdateAgentRuntime",
    method: "PUT",
    path: "/runtimes/:agentRuntimeId/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateAgentRuntimeRequest.mapFields(pick(["agentRuntimeId"])),
      payload: UpdateAgentRuntimeRequest.mapFields(
        pick([
          "workloadIdentityTemplateArn",
          "networkConfiguration",
          "agentRuntimeArtifact",
          "clientToken",
          "authorizerConfiguration",
          "description",
          "requestHeaderConfiguration",
          "resourceConfigurations",
          "cpuConfigurations",
          "protocolConfiguration",
          "lifecycleConfiguration",
          "hooksConfiguration",
          "roleArn",
          "environmentVariables",
          "platformVersion",
          "capacityProviderConfiguration",
          "filesystemConfigurations",
          "metadataConfiguration",
          "allowedPorts",
        ]),
      ),
    },
    input: UpdateAgentRuntimeRequest,
    output: UpdateAgentRuntimeResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateAgentRuntimeEndpointOperation = () =>
  ({
    name: "UpdateAgentRuntimeEndpoint",
    method: "PUT",
    path: "/runtimes/:agentRuntimeId/runtime-endpoints/:endpointName/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateAgentRuntimeEndpointRequest.mapFields(
        pick(["endpointName", "agentRuntimeId"]),
      ),
      payload: UpdateAgentRuntimeEndpointRequest.mapFields(
        pick(["clientToken", "description", "agentRuntimeVersion"]),
      ),
    },
    input: UpdateAgentRuntimeEndpointRequest,
    output: UpdateAgentRuntimeEndpointResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateApiKeyCredentialProviderOperation = () =>
  ({
    name: "UpdateApiKeyCredentialProvider",
    method: "POST",
    path: "/identities/UpdateApiKeyCredentialProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateApiKeyCredentialProviderRequest.mapFields(
        pick(["apiKey", "apiKeySecretConfig", "apiKeySecretSource", "name"]),
      ),
    },
    input: UpdateApiKeyCredentialProviderRequest,
    output: UpdateApiKeyCredentialProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorDecryptionFailure,
      bedrockAgentCoreControlErrorEncryptionFailure,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateCapacityProviderOperation = () =>
  ({
    name: "UpdateCapacityProvider",
    method: "PUT",
    path: "/capacity-providers/:capacityProviderId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateCapacityProviderInput.mapFields(
        pick(["capacityProviderId"]),
      ),
      payload: UpdateCapacityProviderInput.mapFields(
        pick(["clientToken", "description"]),
      ),
    },
    input: UpdateCapacityProviderInput,
    output: UpdateCapacityProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorRetryableConflictException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateConfigurationBundleOperation = () =>
  ({
    name: "UpdateConfigurationBundle",
    method: "PUT",
    path: "/configuration-bundles/:bundleId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConfigurationBundleRequest.mapFields(pick(["bundleId"])),
      payload: UpdateConfigurationBundleRequest.mapFields(
        pick([
          "parentVersionIds",
          "components",
          "commitMessage",
          "createdBy",
          "clientToken",
          "kmsKeyArn",
          "bundleName",
          "description",
          "branchName",
        ]),
      ),
    },
    input: UpdateConfigurationBundleRequest,
    output: UpdateConfigurationBundleResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateConsentPortalOperation = () =>
  ({
    name: "UpdateConsentPortal",
    method: "POST",
    path: "/identities/UpdateConsentPortal",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: UpdateConsentPortalRequest.mapFields(
        pick([
          "idpConfig",
          "executionRoleArn",
          "consentPortalIdentifier",
          "description",
        ]),
      ),
    },
    input: UpdateConsentPortalRequest,
    output: UpdateConsentPortalResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateDatasetOperation = () =>
  ({
    name: "UpdateDataset",
    method: "PUT",
    path: "/datasets/:datasetId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDatasetRequest.mapFields(pick(["datasetId"])),
      payload: UpdateDatasetRequest.mapFields(
        pick(["clientToken", "description"]),
      ),
    },
    input: UpdateDatasetRequest,
    output: UpdateDatasetResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateDatasetExamplesOperation = () =>
  ({
    name: "UpdateDatasetExamples",
    method: "POST",
    path: "/datasets/:datasetId/examples/update",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateDatasetExamplesRequest.mapFields(pick(["datasetId"])),
      payload: UpdateDatasetExamplesRequest.mapFields(
        pick(["examples", "clientToken"]),
      ),
    },
    input: UpdateDatasetExamplesRequest,
    output: UpdateDatasetExamplesResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateEvaluatorOperation = () =>
  ({
    name: "UpdateEvaluator",
    method: "PUT",
    path: "/evaluators/:evaluatorId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateEvaluatorRequest.mapFields(pick(["evaluatorId"])),
      payload: UpdateEvaluatorRequest.mapFields(
        pick([
          "level",
          "clientToken",
          "kmsKeyArn",
          "description",
          "evaluatorConfig",
        ]),
      ),
    },
    input: UpdateEvaluatorRequest,
    output: UpdateEvaluatorResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateGatewayOperation = () =>
  ({
    name: "UpdateGateway",
    method: "PUT",
    path: "/gateways/:gatewayIdentifier/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateGatewayRequest.mapFields(pick(["gatewayIdentifier"])),
      payload: UpdateGatewayRequest.mapFields(
        pick([
          "workloadIdentityTemplateArn",
          "kmsKeyArn",
          "interceptorConfigurations",
          "domainOverride",
          "authorizerConfiguration",
          "description",
          "exceptionLevel",
          "protocolType",
          "protocolConfiguration",
          "roleArn",
          "name",
          "wafConfiguration",
          "authorizerType",
          "policyEngineConfiguration",
          "customTransformConfiguration",
        ]),
      ),
    },
    input: UpdateGatewayRequest,
    output: UpdateGatewayResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateGatewayRateLimitOperation = () =>
  ({
    name: "UpdateGatewayRateLimit",
    method: "PATCH",
    path: "/gateways/:gatewayIdentifier/rate-limits/:rateLimitId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateGatewayRateLimitRequest.mapFields(
        pick(["gatewayIdentifier", "rateLimitId"]),
      ),
      payload: UpdateGatewayRateLimitRequest.mapFields(
        pick(["entries", "description"]),
      ),
    },
    input: UpdateGatewayRateLimitRequest,
    output: UpdateGatewayRateLimitResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateGatewayRuleOperation = () =>
  ({
    name: "UpdateGatewayRule",
    method: "PATCH",
    path: "/gateways/:gatewayIdentifier/rules/:ruleId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateGatewayRuleRequest.mapFields(
        pick(["gatewayIdentifier", "ruleId"]),
      ),
      payload: UpdateGatewayRuleRequest.mapFields(
        pick(["description", "priority", "conditions", "actions"]),
      ),
    },
    input: UpdateGatewayRuleRequest,
    output: UpdateGatewayRuleResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateGatewayTargetOperation = () =>
  ({
    name: "UpdateGatewayTarget",
    method: "PUT",
    path: "/gateways/:gatewayIdentifier/targets/:targetId/",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateGatewayTargetRequest.mapFields(
        pick(["targetId", "gatewayIdentifier"]),
      ),
      payload: UpdateGatewayTargetRequest.mapFields(
        pick([
          "certificateConfigurations",
          "credentialProviderConfigurations",
          "targetConfiguration",
          "name",
          "description",
          "metadataConfiguration",
          "privateEndpoint",
        ]),
      ),
    },
    input: UpdateGatewayTargetRequest,
    output: UpdateGatewayTargetResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateHarnessOperation = () =>
  ({
    name: "UpdateHarness",
    method: "PATCH",
    path: "/harnesses/:harnessId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateHarnessRequest.mapFields(pick(["harnessId"])),
      payload: UpdateHarnessRequest.mapFields(
        pick([
          "maxIterations",
          "memory",
          "clientToken",
          "authorizerConfiguration",
          "tools",
          "skills",
          "systemPrompt",
          "environment",
          "executionRoleArn",
          "environmentVariables",
          "maxTokens",
          "timeoutSeconds",
          "environmentArtifact",
          "model",
          "truncation",
          "hooks",
          "allowedTools",
        ]),
      ),
    },
    input: UpdateHarnessRequest,
    output: UpdateHarnessResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateHarnessEndpointOperation = () =>
  ({
    name: "UpdateHarnessEndpoint",
    method: "PATCH",
    path: "/harnesses/:harnessId/endpoints/:endpointName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateHarnessEndpointRequest.mapFields(
        pick(["harnessId", "endpointName"]),
      ),
      payload: UpdateHarnessEndpointRequest.mapFields(
        pick(["clientToken", "description", "targetVersion"]),
      ),
    },
    input: UpdateHarnessEndpointRequest,
    output: UpdateHarnessEndpointResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateMemoryOperation = () =>
  ({
    name: "UpdateMemory",
    method: "PUT",
    path: "/memories/:memoryId/update",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateMemoryInput.mapFields(pick(["memoryId"])),
      payload: UpdateMemoryInput.mapFields(
        pick([
          "memoryExecutionRoleArn",
          "clientToken",
          "memoryStrategies",
          "description",
          "eventExpiryDuration",
          "namespaceKeys",
          "addIndexedKeys",
          "streamDeliveryResources",
        ]),
      ),
    },
    input: UpdateMemoryInput,
    output: UpdateMemoryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottledException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateOauth2CredentialProviderOperation = () =>
  ({
    name: "UpdateOauth2CredentialProvider",
    method: "POST",
    path: "/identities/UpdateOauth2CredentialProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateOauth2CredentialProviderRequest.mapFields(
        pick(["credentialProviderVendor", "oauth2ProviderConfigInput", "name"]),
      ),
    },
    input: UpdateOauth2CredentialProviderRequest,
    output: UpdateOauth2CredentialProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorDecryptionFailure,
      bedrockAgentCoreControlErrorEncryptionFailure,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateOnlineEvaluationConfigOperation = () =>
  ({
    name: "UpdateOnlineEvaluationConfig",
    method: "PUT",
    path: "/online-evaluation-configs/:onlineEvaluationConfigId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateOnlineEvaluationConfigRequest.mapFields(
        pick(["onlineEvaluationConfigId"]),
      ),
      payload: UpdateOnlineEvaluationConfigRequest.mapFields(
        pick([
          "clusteringConfig",
          "insights",
          "clientToken",
          "outputConfig",
          "evaluationExecutionRoleArn",
          "executionStatus",
          "evaluators",
          "description",
          "rule",
          "dataSourceConfig",
        ]),
      ),
    },
    input: UpdateOnlineEvaluationConfigRequest,
    output: UpdateOnlineEvaluationConfigResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updatePaymentConnectorOperation = () =>
  ({
    name: "UpdatePaymentConnector",
    method: "PATCH",
    path: "/payments/managers/:paymentManagerId/connectors/:paymentConnectorId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdatePaymentConnectorRequest.mapFields(
        pick(["paymentConnectorId", "paymentManagerId"]),
      ),
      payload: UpdatePaymentConnectorRequest.mapFields(
        pick([
          "credentialProviderConfigurations",
          "clientToken",
          "description",
          "type",
        ]),
      ),
    },
    input: UpdatePaymentConnectorRequest,
    output: UpdatePaymentConnectorResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorSubscriptionRequiredException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updatePaymentCredentialProviderOperation = () =>
  ({
    name: "UpdatePaymentCredentialProvider",
    method: "POST",
    path: "/identities/UpdatePaymentCredentialProvider",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdatePaymentCredentialProviderRequest.mapFields(
        pick([
          "credentialProviderVendor",
          "name",
          "providerConfigurationInput",
        ]),
      ),
    },
    input: UpdatePaymentCredentialProviderRequest,
    output: UpdatePaymentCredentialProviderResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorDecryptionFailure,
      bedrockAgentCoreControlErrorEncryptionFailure,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updatePaymentManagerOperation = () =>
  ({
    name: "UpdatePaymentManager",
    method: "PATCH",
    path: "/payments/managers/:paymentManagerId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdatePaymentManagerRequest.mapFields(pick(["paymentManagerId"])),
      payload: UpdatePaymentManagerRequest.mapFields(
        pick([
          "roleArn",
          "clientToken",
          "kmsKeyArn",
          "authorizerConfiguration",
          "description",
          "authorizerType",
        ]),
      ),
    },
    input: UpdatePaymentManagerRequest,
    output: UpdatePaymentManagerResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updatePolicyOperation = () =>
  ({
    name: "UpdatePolicy",
    method: "PATCH",
    path: "/policy-engines/:policyEngineId/policies/:policyId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdatePolicyRequest.mapFields(
        pick(["policyId", "policyEngineId"]),
      ),
      payload: UpdatePolicyRequest.mapFields(
        pick([
          "description",
          "definition",
          "enforcementMode",
          "validationMode",
        ]),
      ),
    },
    input: UpdatePolicyRequest,
    output: UpdatePolicyResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updatePolicyEngineOperation = () =>
  ({
    name: "UpdatePolicyEngine",
    method: "PATCH",
    path: "/policy-engines/:policyEngineId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdatePolicyEngineRequest.mapFields(pick(["policyEngineId"])),
      payload: UpdatePolicyEngineRequest.mapFields(
        pick(["policyInformationProviderConfiguration", "description"]),
      ),
    },
    input: UpdatePolicyEngineRequest,
    output: UpdatePolicyEngineResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateRegistryOperation = () =>
  ({
    name: "UpdateRegistry",
    method: "PATCH",
    path: "/registries/:registryId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateRegistryRequest.mapFields(pick(["registryId"])),
      payload: UpdateRegistryRequest.mapFields(
        pick([
          "name",
          "authorizerConfiguration",
          "description",
          "approvalConfiguration",
        ]),
      ),
    },
    input: UpdateRegistryRequest,
    output: UpdateRegistryResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorServiceQuotaExceededException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateRegistryRecordOperation = () =>
  ({
    name: "UpdateRegistryRecord",
    method: "PATCH",
    path: "/registries/:registryId/records/:recordId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateRegistryRecordRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
      payload: UpdateRegistryRecordRequest.mapFields(
        pick([
          "descriptors",
          "recordVersion",
          "triggerSynchronization",
          "name",
          "description",
          "synchronizationType",
          "synchronizationConfiguration",
          "descriptorType",
        ]),
      ),
    },
    input: UpdateRegistryRecordRequest,
    output: UpdateRegistryRecordResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateRegistryRecordStatusOperation = () =>
  ({
    name: "UpdateRegistryRecordStatus",
    method: "PATCH",
    path: "/registries/:registryId/records/:recordId/status",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateRegistryRecordStatusRequest.mapFields(
        pick(["recordId", "registryId"]),
      ),
      payload: UpdateRegistryRecordStatusRequest.mapFields(
        pick(["statusReason", "status"]),
      ),
    },
    input: UpdateRegistryRecordStatusRequest,
    output: UpdateRegistryRecordStatusResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

const updateWorkloadIdentityOperation = () =>
  ({
    name: "UpdateWorkloadIdentity",
    method: "POST",
    path: "/identities/UpdateWorkloadIdentity",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateWorkloadIdentityRequest.mapFields(
        pick(["name", "allowedResourceOauth2ReturnUrls"]),
      ),
    },
    input: UpdateWorkloadIdentityRequest,
    output: UpdateWorkloadIdentityResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
      bedrockAgentCoreControlErrorValidationException,
    ],
  }) as const;

/** Adds examples to the dataset's DRAFT. All examples are validated against the dataset's schema type before any writes occur. If any example fails validation, the entire batch is rejected (all-or-nothing semantics). */
export const makeAddDatasetExamples = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      addDatasetExamplesOperation(),
    ),
  );

/** Atomically creates or updates multiple rate limits for a gateway. The operation updates existing limits with matching keys and creates new limits for new keys. If the operation fails, the service applies no changes. Retry the request after resolving the issue. */
export const makeBatchPutGatewayRateLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      batchPutGatewayRateLimitsOperation(),
    ),
  );

/** Creates an Amazon Bedrock AgentCore Runtime. */
export const makeCreateAgentRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createAgentRuntimeOperation(),
    ),
  );

/** Creates an AgentCore Runtime endpoint. */
export const makeCreateAgentRuntimeEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createAgentRuntimeEndpointOperation(),
    ),
  );

/** Creates a new API key credential provider. */
export const makeCreateApiKeyCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createApiKeyCredentialProviderOperation(),
    ),
  );

/** Creates a custom browser. */
export const makeCreateBrowser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createBrowserOperation()),
  );

/** Creates a browser profile in Amazon Bedrock AgentCore. A browser profile stores persistent browser data such as cookies, local storage, session storage, and browsing history that can be saved from browser sessions and reused in subsequent sessions. */
export const makeCreateBrowserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createBrowserProfileOperation(),
    ),
  );

/** Creates a capacity provider. A capacity provider defines the Amazon EC2 infrastructure for AgentCore Runtime, including the operating system, allowed instance types, networking, and storage. It also specifies the IAM permissions that AgentCore uses to manage those instances. */
export const makeCreateCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createCapacityProviderOperation(),
    ),
  );

/** Creates a custom code interpreter. */
export const makeCreateCodeInterpreter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createCodeInterpreterOperation(),
    ),
  );

/** Creates a new configuration bundle resource. A configuration bundle stores versioned component configurations for agent evaluation workflows. */
export const makeCreateConfigurationBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createConfigurationBundleOperation(),
    ),
  );

/** Creates a new consent portal. */
export const makeCreateConsentPortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createConsentPortalOperation(),
    ),
  );

/** Creates a new dataset resource asynchronously. Returns immediately with status CREATING. Poll GetDataset until status transitions to ACTIVE or CREATE_FAILED. */
export const makeCreateDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createDatasetOperation()),
  );

/** Publishes the current DRAFT as a new numbered version. The DRAFT is preserved and remains editable after publishing. Returns immediately with status UPDATING. Poll GetDataset until status transitions to ACTIVE or UPDATE_FAILED. */
export const makeCreateDatasetVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createDatasetVersionOperation(),
    ),
  );

/** Creates a custom evaluator for agent quality assessment. Custom evaluators can use either LLM-as-a-Judge configurations with user-defined prompts, rating scales, and model settings, or code-based configurations with customer-managed Lambda functions to evaluate agent performance at tool call, trace, or session levels. */
export const makeCreateEvaluator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createEvaluatorOperation(),
    ),
  );

/** Creates a gateway for Amazon Bedrock Agent. A gateway serves as an integration point between your agent and external services. */
export const makeCreateGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createGatewayOperation()),
  );

/** Creates a rate limit for a gateway. Rate limits define throttling rules for each dimension that control request rates, token consumption rates, and concurrent connections through the gateway. */
export const makeCreateGatewayRateLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createGatewayRateLimitOperation(),
    ),
  );

/** Creates a rule for a gateway. Rules define conditions and actions that control how requests are routed and processed through the gateway, including principal-based access control and path-based routing. */
export const makeCreateGatewayRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createGatewayRuleOperation(),
    ),
  );

/** Creates a target for a gateway. A target defines an endpoint that the gateway can connect to. */
export const makeCreateGatewayTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createGatewayTargetOperation(),
    ),
  );

/** Operation to create a harness. */
export const makeCreateHarness = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createHarnessOperation()),
  );

/** Operation to create a harness endpoint. */
export const makeCreateHarnessEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createHarnessEndpointOperation(),
    ),
  );

/** Creates a new Amazon Bedrock AgentCore Memory resource. */
export const makeCreateMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createMemoryOperation()),
  );

/** Creates a new OAuth2 credential provider. */
export const makeCreateOauth2CredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createOauth2CredentialProviderOperation(),
    ),
  );

/** Creates an online evaluation configuration for continuous monitoring of agent performance. Online evaluation automatically samples live traffic from CloudWatch logs at specified rates and applies evaluators to assess agent quality in production. */
export const makeCreateOnlineEvaluationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createOnlineEvaluationConfigOperation(),
    ),
  );

/** Creates a new payment connector for a payment manager. A payment connector integrates with a supported payment provider to enable payment processing capabilities. */
export const makeCreatePaymentConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createPaymentConnectorOperation(),
    ),
  );

/** Creates a new payment credential provider for storing authentication credentials used by payment connectors to communicate with external payment providers. */
export const makeCreatePaymentCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createPaymentCredentialProviderOperation(),
    ),
  );

/** Creates a new payment manager in your Amazon Web Services account. A payment manager serves as the top-level resource for managing payment processing capabilities, including payment connectors that integrate with supported payment providers. */
export const makeCreatePaymentManager = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createPaymentManagerOperation(),
    ),
  );

/** Creates a policy within the AgentCore Policy system. Policies provide real-time, deterministic control over agentic interactions with AgentCore Gateway. Using Cedar or Dogwood, you can define fine-grained policies that specify which interactions with Gateway tools are permitted based on input parameters and OAuth claims, ensuring agents operate within defined boundaries and business rules. The policy is validated during creation against the Cedar schema generated from the Gateway's tools' input schemas, which defines the available tools, their parameters, and expected data types. This is an asynchronous operation. Use the GetPolicy operation to poll the status field to track completion. */
export const makeCreatePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createPolicyOperation()),
  );

/** Creates a new policy engine within the AgentCore Policy system. A policy engine is a collection of policies that evaluates and authorizes agent tool calls. When associated with Gateways (each Gateway can be associated with at most one policy engine, but multiple Gateways can be associated with the same engine), the policy engine intercepts all agent requests and determines whether to allow or deny each action based on the defined policies. This is an asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track completion. */
export const makeCreatePolicyEngine = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createPolicyEngineOperation(),
    ),
  );

/** Creates a new registry in your Amazon Web Services account. A registry serves as a centralized catalog for organizing and managing registry records, including MCP servers, A2A agents, agent skills, and custom resource types. */
export const makeCreateRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createRegistryOperation(),
    ),
  );

/** Creates a new registry record within the specified registry. A registry record represents an individual AI resource's metadata in the registry. This could be an MCP server (and associated tools), A2A agent, agent skill, or a custom resource with a custom schema. */
export const makeCreateRegistryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createRegistryRecordOperation(),
    ),
  );

/** Creates a new workload identity. */
export const makeCreateWorkloadIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createWorkloadIdentityOperation(),
    ),
  );

/** Deletes an Amazon Bedrock AgentCore Runtime, or a single version of an AgentCore Runtime when you provide the version qualifier. */
export const makeDeleteAgentRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteAgentRuntimeOperation(),
    ),
  );

/** Deletes an AgentCore Runtime endpoint. */
export const makeDeleteAgentRuntimeEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteAgentRuntimeEndpointOperation(),
    ),
  );

/** Deletes an API key credential provider. Success means AWS accepted the request. */
export const makeDeleteApiKeyCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteApiKeyCredentialProviderOperation(),
    ),
  );

/** Deletes a custom browser. */
export const makeDeleteBrowser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteBrowserOperation()),
  );

/** Deletes a browser profile. */
export const makeDeleteBrowserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteBrowserProfileOperation(),
    ),
  );

/** Deletes a capacity provider. Before you delete a capacity provider, disassociate all agent runtimes and runtime versions that reference it. If any references remain, the operation fails. */
export const makeDeleteCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteCapacityProviderOperation(),
    ),
  );

/** Deletes a custom code interpreter. */
export const makeDeleteCodeInterpreter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteCodeInterpreterOperation(),
    ),
  );

/** Deletes a configuration bundle and all of its versions. */
export const makeDeleteConfigurationBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteConfigurationBundleOperation(),
    ),
  );

/** Deletes a consent portal. Success means AWS accepted the request. */
export const makeDeleteConsentPortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteConsentPortalOperation(),
    ),
  );

/** Deletes a dataset version or an entire dataset asynchronously. If datasetVersion is absent, deletes all versions and the dataset record itself. If provided, deletes only that specific version. */
export const makeDeleteDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteDatasetOperation()),
  );

/** Deletes specific examples by ID from DRAFT. All example IDs are validated before any deletes occur. If any ID does not exist in DRAFT, the entire batch is rejected (all-or-nothing semantics). */
export const makeDeleteDatasetExamples = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteDatasetExamplesOperation(),
    ),
  );

/** Deletes a custom evaluator. Builtin evaluators cannot be deleted. The evaluator must not be referenced by any active online evaluation configurations. */
export const makeDeleteEvaluator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteEvaluatorOperation(),
    ),
  );

/** Deletes a gateway. */
export const makeDeleteGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteGatewayOperation()),
  );

/** Deletes a gateway rate limit. */
export const makeDeleteGatewayRateLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteGatewayRateLimitOperation(),
    ),
  );

/** Deletes a gateway rule. */
export const makeDeleteGatewayRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteGatewayRuleOperation(),
    ),
  );

/** Deletes a gateway target. */
export const makeDeleteGatewayTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteGatewayTargetOperation(),
    ),
  );

/** Operation to delete a Harness. */
export const makeDeleteHarness = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteHarnessOperation()),
  );

/** Operation to delete a harness endpoint. */
export const makeDeleteHarnessEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteHarnessEndpointOperation(),
    ),
  );

/** Deletes an Amazon Bedrock AgentCore Memory resource. When you delete a memory resource, it is permanently removed. */
export const makeDeleteMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteMemoryOperation()),
  );

/** Deletes an OAuth2 credential provider. Success means AWS accepted the request. */
export const makeDeleteOauth2CredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteOauth2CredentialProviderOperation(),
    ),
  );

/** Deletes an online evaluation configuration and stops any ongoing evaluation processes associated with it. */
export const makeDeleteOnlineEvaluationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteOnlineEvaluationConfigOperation(),
    ),
  );

/** Deletes a payment connector. */
export const makeDeletePaymentConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deletePaymentConnectorOperation(),
    ),
  );

/** Deletes a payment credential provider and its associated stored credentials. Success means AWS accepted the request. */
export const makeDeletePaymentCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deletePaymentCredentialProviderOperation(),
    ),
  );

/** Deletes a payment manager. All payment connectors associated with the payment manager must be deleted before the payment manager can be deleted. This operation initiates the deletion process asynchronously. */
export const makeDeletePaymentManager = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deletePaymentManagerOperation(),
    ),
  );

/** Deletes an existing policy from the AgentCore Policy system. Once deleted, the policy can no longer be used for agent behavior control and all references to it become invalid. This is an asynchronous operation. Use the GetPolicy operation to poll the status field to track completion. */
export const makeDeletePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deletePolicyOperation()),
  );

/** Deletes an existing policy engine from the AgentCore Policy system. The policy engine must not have any associated policies before deletion. Once deleted, the policy engine and all its configurations become unavailable for policy management and evaluation. This is an asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track completion. */
export const makeDeletePolicyEngine = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deletePolicyEngineOperation(),
    ),
  );

/** Deletes a registry. The registry must contain zero records before it can be deleted. This operation initiates the deletion process asynchronously. */
export const makeDeleteRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteRegistryOperation(),
    ),
  );

/** Deletes a registry record. The record's status transitions to DELETING and the record is removed asynchronously. Success means AWS accepted the request. */
export const makeDeleteRegistryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteRegistryRecordOperation(),
    ),
  );

/** Deletes the resource-based policy for a specified resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Deletes a workload identity. Success means AWS accepted the request. */
export const makeDeleteWorkloadIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteWorkloadIdentityOperation(),
    ),
  );

/** Returns the account's service-defined default Agent Insight Store. The logical default exists for every enrolled account; its backing state may be initialized on first access. */
export const makeGetAgentInsightStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getAgentInsightStoreOperation(),
    ),
  );

/** Gets an Amazon Bedrock AgentCore Runtime. */
export const makeGetAgentRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getAgentRuntimeOperation(),
    ),
  );

/** Gets information about an Amazon Secure AgentEndpoint. */
export const makeGetAgentRuntimeEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getAgentRuntimeEndpointOperation(),
    ),
  );

/** Retrieves information about an API key credential provider. */
export const makeGetApiKeyCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getApiKeyCredentialProviderOperation(),
    ),
  );

/** Gets information about a custom browser. */
export const makeGetBrowser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getBrowserOperation()),
  );

/** Gets information about a browser profile. */
export const makeGetBrowserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getBrowserProfileOperation(),
    ),
  );

/** Retrieves information about a capacity provider, including its status, permissions configuration, and compute configuration. */
export const makeGetCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getCapacityProviderOperation(),
    ),
  );

/** Gets information about a custom code interpreter. */
export const makeGetCodeInterpreter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getCodeInterpreterOperation(),
    ),
  );

/** Gets the latest version of a configuration bundle. By default, returns the latest version on the mainline branch. Use GetConfigurationBundleVersion to retrieve a specific historical version. */
export const makeGetConfigurationBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getConfigurationBundleOperation(),
    ),
  );

/** Gets a specific version of a configuration bundle by its version identifier. */
export const makeGetConfigurationBundleVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getConfigurationBundleVersionOperation(),
    ),
  );

/** Retrieves information about a consent portal. */
export const makeGetConsentPortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getConsentPortalOperation(),
    ),
  );

/** Retrieves dataset metadata. Use the datasetVersion query parameter to retrieve a specific version's metadata. If absent, defaults to DRAFT. For paginated example content, use ListDatasetExamples. */
export const makeGetDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getDatasetOperation()),
  );

/** Retrieves detailed information about an evaluator, including its configuration, status, and metadata. Works with both built-in and custom evaluators. */
export const makeGetEvaluator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getEvaluatorOperation()),
  );

/** Retrieves information about a specific Gateway. */
export const makeGetGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getGatewayOperation()),
  );

/** Retrieves information about a gateway rate limit. */
export const makeGetGatewayRateLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getGatewayRateLimitOperation(),
    ),
  );

/** Retrieves detailed information about a specific gateway rule. */
export const makeGetGatewayRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getGatewayRuleOperation(),
    ),
  );

/** Retrieves information about a specific gateway target. */
export const makeGetGatewayTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getGatewayTargetOperation(),
    ),
  );

/** Operation to get a single harness. */
export const makeGetHarness = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getHarnessOperation()),
  );

/** Operation to get a single harness endpoint. */
export const makeGetHarnessEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getHarnessEndpointOperation(),
    ),
  );

/** Retrieve an existing Amazon Bedrock AgentCore Memory resource. */
export const makeGetMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getMemoryOperation()),
  );

/** Retrieves information about an OAuth2 credential provider. */
export const makeGetOauth2CredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getOauth2CredentialProviderOperation(),
    ),
  );

/** Retrieves detailed information about an online evaluation configuration, including its rules, data sources, evaluators, and execution status. */
export const makeGetOnlineEvaluationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getOnlineEvaluationConfigOperation(),
    ),
  );

/** Retrieves information about a specific payment connector. */
export const makeGetPaymentConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPaymentConnectorOperation(),
    ),
  );

/** Retrieves information about a specific payment credential provider. */
export const makeGetPaymentCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPaymentCredentialProviderOperation(),
    ),
  );

/** Retrieves information about a specific payment manager. */
export const makeGetPaymentManager = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPaymentManagerOperation(),
    ),
  );

/** Retrieves detailed information about a specific policy within the AgentCore Policy system. This operation returns the complete policy definition, metadata, and current status, allowing administrators to review and manage policy configurations. */
export const makeGetPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getPolicyOperation()),
  );

/** Retrieves detailed information about a specific policy engine within the AgentCore Policy system. This operation returns the complete policy engine configuration, metadata, and current status, allowing administrators to review and manage policy engine settings. */
export const makeGetPolicyEngine = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicyEngineOperation(),
    ),
  );

/** Retrieves a metadata-only summary of a specific policy engine without decrypting customer content. This lightweight read operation returns resource identifiers, status, timestamps, and the encryption key ARN, but does not include the description or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. */
export const makeGetPolicyEngineSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicyEngineSummaryOperation(),
    ),
  );

/** Retrieves information about a policy generation request within the AgentCore Policy system. Policy generation converts natural language descriptions into Dogwood policy statements using AI-powered translation, enabling non-technical users to create policies. */
export const makeGetPolicyGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicyGenerationOperation(),
    ),
  );

/** Retrieves a metadata-only summary of a specific policy generation request without decrypting customer content. This lightweight read operation returns resource identifiers, status, timestamps, and findings, but does not include status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. */
export const makeGetPolicyGenerationSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicyGenerationSummaryOperation(),
    ),
  );

/** Retrieves a metadata-only summary of a specific policy without decrypting customer content. This lightweight read operation returns resource identifiers, status, and timestamps, but does not include the policy definition, description, or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. */
export const makeGetPolicySummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicySummaryOperation(),
    ),
  );

/** Retrieves information about a specific registry. */
export const makeGetRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getRegistryOperation()),
  );

/** Retrieves information about a specific registry record. */
export const makeGetRegistryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getRegistryRecordOperation(),
    ),
  );

/** Retrieves the resource-based policy for a specified resource. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getResourcePolicyOperation(),
    ),
  );

/** Retrieves information about a token vault. */
export const makeGetTokenVault = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getTokenVaultOperation()),
  );

/** Retrieves information about a workload identity. */
export const makeGetWorkloadIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getWorkloadIdentityOperation(),
    ),
  );

/** Lists the account's service-defined default Agent Insight Store. The singleton backing state may be initialized on first access. This call returns one page. Use listAgentInsightStoresPages to read subsequent pages. */
export const makeListAgentInsightStores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listAgentInsightStoresOperation(),
    ),
  );

/** Lists all endpoints for a specific Amazon Secure Agent. This call returns one page. Use listAgentRuntimeEndpointsPages to read subsequent pages. */
export const makeListAgentRuntimeEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listAgentRuntimeEndpointsOperation(),
    ),
  );

/** Lists all versions of a specific Amazon Secure Agent. This call returns one page. Use listAgentRuntimeVersionsPages to read subsequent pages. */
export const makeListAgentRuntimeVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listAgentRuntimeVersionsOperation(),
    ),
  );

/** Lists the agent runtime versions that are associated with a capacity provider. Use this operation to identify the runtimes you must disassociate before you can delete the capacity provider. Results are paginated; use the nextToken parameter to retrieve additional results. This call returns one page. Use listAgentRuntimeVersionsByCapacityProviderPages to read subsequent pages. */
export const makeListAgentRuntimeVersionsByCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listAgentRuntimeVersionsByCapacityProviderOperation(),
    ),
  );

/** Lists all Amazon Secure Agents in your account. This call returns one page. Use listAgentRuntimesPages to read subsequent pages. */
export const makeListAgentRuntimes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listAgentRuntimesOperation(),
    ),
  );

/** Lists all API key credential providers in your account. This call returns one page. Use listApiKeyCredentialProvidersPages to read subsequent pages. */
export const makeListApiKeyCredentialProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listApiKeyCredentialProvidersOperation(),
    ),
  );

/** Lists all browser profiles in your account. This call returns one page. Use listBrowserProfilesPages to read subsequent pages. */
export const makeListBrowserProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listBrowserProfilesOperation(),
    ),
  );

/** Lists all custom browsers in your account. This call returns one page. Use listBrowsersPages to read subsequent pages. */
export const makeListBrowsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listBrowsersOperation()),
  );

/** Lists the capacity providers in your account and returns summary information for each one. To retrieve the full configuration for a specific capacity provider, use GetCapacityProvider. Results are paginated; use the nextToken parameter to retrieve additional results. This call returns one page. Use listCapacityProvidersPages to read subsequent pages. */
export const makeListCapacityProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listCapacityProvidersOperation(),
    ),
  );

/** Lists all custom code interpreters in your account. This call returns one page. Use listCodeInterpretersPages to read subsequent pages. */
export const makeListCodeInterpreters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listCodeInterpretersOperation(),
    ),
  );

/** Lists all versions of a configuration bundle, with optional filtering by branch name or creation source. This call returns one page. Use listConfigurationBundleVersionsPages to read subsequent pages. */
export const makeListConfigurationBundleVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listConfigurationBundleVersionsOperation(),
    ),
  );

/** Lists all configuration bundles in the account. This call returns one page. Use listConfigurationBundlesPages to read subsequent pages. */
export const makeListConfigurationBundles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listConfigurationBundlesOperation(),
    ),
  );

/** Lists all of the consent portals in your account. This call returns one page. Use listConsentPortalsPages to read subsequent pages. */
export const makeListConsentPortals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listConsentPortalsOperation(),
    ),
  );

/** Returns paginated examples from the dataset. The server embeds the resolved version in the pagination token. Once pagination begins, all subsequent pages are pinned to that version regardless of concurrent mutations. A request with a pagination token can omit datasetVersion. If it sets a version that differs from the token's version, the request fails with a ValidationException. This call returns one page. Use listDatasetExamplesPages to read subsequent pages. */
export const makeListDatasetExamples = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listDatasetExamplesOperation(),
    ),
  );

/** Lists all published versions of a dataset, sorted by version number descending (newest first). Does not include the DRAFT working copy. This call returns one page. Use listDatasetVersionsPages to read subsequent pages. */
export const makeListDatasetVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listDatasetVersionsOperation(),
    ),
  );

/** Lists all datasets in the caller's account, paginated. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listDatasetsOperation()),
  );

/** Lists all available evaluators, including both builtin evaluators provided by the service and custom evaluators created by the user. This call returns one page. Use listEvaluatorsPages to read subsequent pages. */
export const makeListEvaluators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listEvaluatorsOperation(),
    ),
  );

/** Lists all rate limits for a gateway. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listGatewayRateLimitsPages to read subsequent pages. */
export const makeListGatewayRateLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listGatewayRateLimitsOperation(),
    ),
  );

/** Lists all rules for a gateway. This call returns one page. Use listGatewayRulesPages to read subsequent pages. */
export const makeListGatewayRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listGatewayRulesOperation(),
    ),
  );

/** Lists all targets for a specific gateway. This call returns one page. Use listGatewayTargetsPages to read subsequent pages. */
export const makeListGatewayTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listGatewayTargetsOperation(),
    ),
  );

/** Lists all gateways in the account. This call returns one page. Use listGatewaysPages to read subsequent pages. */
export const makeListGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listGatewaysOperation()),
  );

/** Operation to list the endpoints of a harness. This call returns one page. Use listHarnessEndpointsPages to read subsequent pages. */
export const makeListHarnessEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listHarnessEndpointsOperation(),
    ),
  );

/** Operation to list the versions of a Harness. This call returns one page. Use listHarnessVersionsPages to read subsequent pages. */
export const makeListHarnessVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listHarnessVersionsOperation(),
    ),
  );

/** Operation to list harnesses. This call returns one page. Use listHarnessesPages to read subsequent pages. */
export const makeListHarnesses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listHarnessesOperation()),
  );

/** Lists the available Amazon Bedrock AgentCore Memory resources in the current Amazon Web Services Region. This call returns one page. Use listMemoriesPages to read subsequent pages. */
export const makeListMemories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listMemoriesOperation()),
  );

/** Lists all OAuth2 credential providers in your account. This call returns one page. Use listOauth2CredentialProvidersPages to read subsequent pages. */
export const makeListOauth2CredentialProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listOauth2CredentialProvidersOperation(),
    ),
  );

/** Lists all online evaluation configurations in the account, providing summary information about each configuration's status and settings. This call returns one page. Use listOnlineEvaluationConfigsPages to read subsequent pages. */
export const makeListOnlineEvaluationConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listOnlineEvaluationConfigsOperation(),
    ),
  );

/** Lists all payment connectors for a specified payment manager. This call returns one page. Use listPaymentConnectorsPages to read subsequent pages. */
export const makeListPaymentConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPaymentConnectorsOperation(),
    ),
  );

/** Lists all payment credential providers in the account. This call returns one page. Use listPaymentCredentialProvidersPages to read subsequent pages. */
export const makeListPaymentCredentialProviders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPaymentCredentialProvidersOperation(),
    ),
  );

/** Lists all payment managers in the account. This call returns one page. Use listPaymentManagersPages to read subsequent pages. */
export const makeListPaymentManagers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPaymentManagersOperation(),
    ),
  );

/** Retrieves a list of policies within the AgentCore Policy engine. This operation supports pagination and filtering to help administrators manage and discover policies across policy engines. Results can be filtered by policy engine or resource associations. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listPoliciesOperation()),
  );

/** Retrieves a paginated list of metadata-only policy engine summaries without decrypting customer content. This lightweight read operation returns resource identifiers, status, and timestamps for each policy engine, but does not include descriptions or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. This call returns one page. Use listPolicyEngineSummariesPages to read subsequent pages. */
export const makeListPolicyEngineSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyEngineSummariesOperation(),
    ),
  );

/** Retrieves a list of policy engines within the AgentCore Policy system. This operation supports pagination to help administrators discover and manage policy engines across their account. Each policy engine serves as a container for related policies. This call returns one page. Use listPolicyEnginesPages to read subsequent pages. */
export const makeListPolicyEngines = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyEnginesOperation(),
    ),
  );

/** Retrieves a list of generated policy assets from a policy generation request within the AgentCore Policy system. This operation returns the actual Dogwood policies and related artifacts produced by the AI-powered policy generation process, allowing users to review and select from multiple generated policy options. This call returns one page. Use listPolicyGenerationAssetsPages to read subsequent pages. */
export const makeListPolicyGenerationAssets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyGenerationAssetsOperation(),
    ),
  );

/** Retrieves a paginated list of metadata-only policy generation summaries within a policy engine without decrypting customer content. This lightweight read operation returns resource identifiers, status, timestamps, and findings for each policy generation, but does not include status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. This call returns one page. Use listPolicyGenerationSummariesPages to read subsequent pages. */
export const makeListPolicyGenerationSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyGenerationSummariesOperation(),
    ),
  );

/** Retrieves a list of policy generation requests within the AgentCore Policy system. This operation supports pagination and filtering to help track and manage AI-powered policy generation operations. This call returns one page. Use listPolicyGenerationsPages to read subsequent pages. */
export const makeListPolicyGenerations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyGenerationsOperation(),
    ),
  );

/** Retrieves a paginated list of metadata-only policy summaries within a policy engine without decrypting customer content. This lightweight read operation returns resource identifiers, status, and timestamps for each policy, but does not include policy definitions, descriptions, or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. This call returns one page. Use listPolicySummariesPages to read subsequent pages. */
export const makeListPolicySummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicySummariesOperation(),
    ),
  );

/** Lists all registries in the account. You can optionally filter results by status using the status parameter, or by authorizer type using the authorizerType parameter. This call returns one page. Use listRegistriesPages to read subsequent pages. */
export const makeListRegistries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listRegistriesOperation(),
    ),
  );

/** Lists registry records within a registry. You can optionally filter results using the name, status, and descriptorType parameters. When multiple filters are specified, they are combined using AND logic. This call returns one page. Use listRegistryRecordsPages to read subsequent pages. */
export const makeListRegistryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listRegistryRecordsOperation(),
    ),
  );

/** Lists the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listTagsForResourceOperation(),
    ),
  );

/** Lists all workload identities in your account. This call returns one page. Use listWorkloadIdentitiesPages to read subsequent pages. */
export const makeListWorkloadIdentities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listWorkloadIdentitiesOperation(),
    ),
  );

/** Creates or updates a resource-based policy for a resource with the specified resourceArn. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      putResourcePolicyOperation(),
    ),
  );

/** Resets the key material for a token vault whose customer managed KMS key has been deleted, and re-encrypts the token vault with an Amazon Web Services managed key so that you can use the token vault again. */
export const makeResetTokenVaultKeyMaterial = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      resetTokenVaultKeyMaterialOperation(),
    ),
  );

/** Replaces the service-managed credentials of a payment connector with newly issued credentials. */
export const makeRotatePaymentConnectorCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      rotatePaymentConnectorCredentialsOperation(),
    ),
  );

/** Sets the customer master key (CMK) for a token vault. */
export const makeSetTokenVaultCMK = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      setTokenVaultCMKOperation(),
    ),
  );

/** Initiates the AI-powered generation of Dogwood policies from natural language descriptions within the AgentCore Policy system. This feature enables both technical and non-technical users to create policies by describing their authorization requirements in plain English, which is then automatically translated into formal Dogwood policy statements. The generation process analyzes the natural language input along with the Gateway's tool context to produce validated policy options. Generated policy assets are automatically deleted after 7 days, so you should review and create policies from the generated assets within this timeframe. Once created, policies are permanent and not subject to this expiration. Generated policies should be reviewed and tested in log-only mode before deploying to production. Use this when you want to describe policy intent naturally rather than learning Dogwood syntax, though generated policies may require refinement for complex scenarios. */
export const makeStartPolicyGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      startPolicyGenerationOperation(),
    ),
  );

/** Submits a registry record for approval. This transitions the record from DRAFT status to PENDING_APPROVAL status. If the registry has auto-approval enabled, the record is automatically approved. */
export const makeSubmitRegistryRecordForApproval = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      submitRegistryRecordForApprovalOperation(),
    ),
  );

/** Synchronizes the gateway targets by fetching the latest tool definitions from the target endpoints. */
export const makeSynchronizeGatewayTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      synchronizeGatewayTargetsOperation(),
    ),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(untagResourceOperation()),
  );

/** Updates the enablement status or encryption configuration of an Agent Insight Store. */
export const makeUpdateAgentInsightStore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateAgentInsightStoreOperation(),
    ),
  );

/** Updates an existing Amazon Secure Agent. */
export const makeUpdateAgentRuntime = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateAgentRuntimeOperation(),
    ),
  );

/** Updates an existing Amazon Bedrock AgentCore Runtime endpoint. */
export const makeUpdateAgentRuntimeEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateAgentRuntimeEndpointOperation(),
    ),
  );

/** Updates an existing API key credential provider. */
export const makeUpdateApiKeyCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateApiKeyCredentialProviderOperation(),
    ),
  );

/** Updates a capacity provider. Only the description can be changed. To change other configuration, such as instance types, networking, or storage, create a new capacity provider. */
export const makeUpdateCapacityProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateCapacityProviderOperation(),
    ),
  );

/** Updates a configuration bundle by creating a new version with the specified changes. Each update creates a new version in the version history. */
export const makeUpdateConfigurationBundle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateConfigurationBundleOperation(),
    ),
  );

/** Updates an existing consent portal. */
export const makeUpdateConsentPortal = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateConsentPortalOperation(),
    ),
  );

/** Updates a dataset's metadata. Synchronous operation. Only provided fields are updated; omitted fields remain unchanged. To modify dataset content, use AddDatasetExamples, UpdateDatasetExamples, or DeleteDatasetExamples. */
export const makeUpdateDataset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updateDatasetOperation()),
  );

/** Updates multiple existing examples in-place on DRAFT. All examples are validated against the dataset's schema type before any writes occur. If any example fails validation, the entire batch is rejected (all-or-nothing semantics). */
export const makeUpdateDatasetExamples = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateDatasetExamplesOperation(),
    ),
  );

/** Updates a custom evaluator's configuration, description, or evaluation level. Built-in evaluators cannot be updated. The evaluator must not be locked for modification. */
export const makeUpdateEvaluator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateEvaluatorOperation(),
    ),
  );

/** Updates an existing gateway. */
export const makeUpdateGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updateGatewayOperation()),
  );

/** Updates the entries of a gateway rate limit. The dimension keys are immutable after creation. */
export const makeUpdateGatewayRateLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateGatewayRateLimitOperation(),
    ),
  );

/** Updates a gateway rule's priority, conditions, actions, or description. */
export const makeUpdateGatewayRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateGatewayRuleOperation(),
    ),
  );

/** Updates an existing gateway target. */
export const makeUpdateGatewayTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateGatewayTargetOperation(),
    ),
  );

/** Operation to update a harness. */
export const makeUpdateHarness = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updateHarnessOperation()),
  );

/** Operation to update a harness endpoint. */
export const makeUpdateHarnessEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateHarnessEndpointOperation(),
    ),
  );

/** Update an Amazon Bedrock AgentCore Memory resource memory. */
export const makeUpdateMemory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updateMemoryOperation()),
  );

/** Updates an existing OAuth2 credential provider. */
export const makeUpdateOauth2CredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateOauth2CredentialProviderOperation(),
    ),
  );

/** Updates an online evaluation configuration's settings, including rules, data sources, evaluators, and execution status. Changes take effect immediately for ongoing evaluations. */
export const makeUpdateOnlineEvaluationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateOnlineEvaluationConfigOperation(),
    ),
  );

/** Updates an existing payment connector. This operation uses PATCH semantics, so you only need to specify the fields you want to change. */
export const makeUpdatePaymentConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updatePaymentConnectorOperation(),
    ),
  );

/** Updates an existing payment credential provider with new authentication credentials. */
export const makeUpdatePaymentCredentialProvider = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updatePaymentCredentialProviderOperation(),
    ),
  );

/** Updates an existing payment manager. This operation uses PATCH semantics, so you only need to specify the fields you want to change. */
export const makeUpdatePaymentManager = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updatePaymentManagerOperation(),
    ),
  );

/** Updates an existing policy within the AgentCore Policy system. This operation allows modification of the policy description and definition while maintaining the policy's identity. The updated policy is validated against the Cedar schema before being applied. This is an asynchronous operation. Use the GetPolicy operation to poll the status field to track completion. */
export const makeUpdatePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updatePolicyOperation()),
  );

/** Updates an existing policy engine within the AgentCore Policy system. This operation allows modification of the policy engine description while maintaining its identity. This is an asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track completion. */
export const makeUpdatePolicyEngine = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updatePolicyEngineOperation(),
    ),
  );

/** Updates an existing registry. This operation uses PATCH semantics, so you only need to specify the fields you want to change. */
export const makeUpdateRegistry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateRegistryOperation(),
    ),
  );

/** Updates an existing registry record. This operation uses PATCH semantics, so you only need to specify the fields you want to change. The update is processed asynchronously and returns HTTP 202 Accepted. */
export const makeUpdateRegistryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateRegistryRecordOperation(),
    ),
  );

/** Updates the status of a registry record. Use this operation to approve, reject, or deprecate a registry record. */
export const makeUpdateRegistryRecordStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateRegistryRecordStatusOperation(),
    ),
  );

/** Updates an existing workload identity. */
export const makeUpdateWorkloadIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateWorkloadIdentityOperation(),
    ),
  );

/** The makeBedrockAgentCoreControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockAgentCoreControlClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bedrockAgentCoreControlService);
    const bindOperationPages = aws.bindOperationPages(
      bedrockAgentCoreControlService,
    );
    const listAgentInsightStoresOperationDefinition =
      listAgentInsightStoresOperation();
    const listAgentRuntimeEndpointsOperationDefinition =
      listAgentRuntimeEndpointsOperation();
    const listAgentRuntimeVersionsOperationDefinition =
      listAgentRuntimeVersionsOperation();
    const listAgentRuntimeVersionsByCapacityProviderOperationDefinition =
      listAgentRuntimeVersionsByCapacityProviderOperation();
    const listAgentRuntimesOperationDefinition = listAgentRuntimesOperation();
    const listApiKeyCredentialProvidersOperationDefinition =
      listApiKeyCredentialProvidersOperation();
    const listBrowserProfilesOperationDefinition =
      listBrowserProfilesOperation();
    const listBrowsersOperationDefinition = listBrowsersOperation();
    const listCapacityProvidersOperationDefinition =
      listCapacityProvidersOperation();
    const listCodeInterpretersOperationDefinition =
      listCodeInterpretersOperation();
    const listConfigurationBundleVersionsOperationDefinition =
      listConfigurationBundleVersionsOperation();
    const listConfigurationBundlesOperationDefinition =
      listConfigurationBundlesOperation();
    const listConsentPortalsOperationDefinition = listConsentPortalsOperation();
    const listDatasetExamplesOperationDefinition =
      listDatasetExamplesOperation();
    const listDatasetVersionsOperationDefinition =
      listDatasetVersionsOperation();
    const listDatasetsOperationDefinition = listDatasetsOperation();
    const listEvaluatorsOperationDefinition = listEvaluatorsOperation();
    const listGatewayRateLimitsOperationDefinition =
      listGatewayRateLimitsOperation();
    const listGatewayRulesOperationDefinition = listGatewayRulesOperation();
    const listGatewayTargetsOperationDefinition = listGatewayTargetsOperation();
    const listGatewaysOperationDefinition = listGatewaysOperation();
    const listHarnessEndpointsOperationDefinition =
      listHarnessEndpointsOperation();
    const listHarnessVersionsOperationDefinition =
      listHarnessVersionsOperation();
    const listHarnessesOperationDefinition = listHarnessesOperation();
    const listMemoriesOperationDefinition = listMemoriesOperation();
    const listOauth2CredentialProvidersOperationDefinition =
      listOauth2CredentialProvidersOperation();
    const listOnlineEvaluationConfigsOperationDefinition =
      listOnlineEvaluationConfigsOperation();
    const listPaymentConnectorsOperationDefinition =
      listPaymentConnectorsOperation();
    const listPaymentCredentialProvidersOperationDefinition =
      listPaymentCredentialProvidersOperation();
    const listPaymentManagersOperationDefinition =
      listPaymentManagersOperation();
    const listPoliciesOperationDefinition = listPoliciesOperation();
    const listPolicyEngineSummariesOperationDefinition =
      listPolicyEngineSummariesOperation();
    const listPolicyEnginesOperationDefinition = listPolicyEnginesOperation();
    const listPolicyGenerationAssetsOperationDefinition =
      listPolicyGenerationAssetsOperation();
    const listPolicyGenerationSummariesOperationDefinition =
      listPolicyGenerationSummariesOperation();
    const listPolicyGenerationsOperationDefinition =
      listPolicyGenerationsOperation();
    const listPolicySummariesOperationDefinition =
      listPolicySummariesOperation();
    const listRegistriesOperationDefinition = listRegistriesOperation();
    const listRegistryRecordsOperationDefinition =
      listRegistryRecordsOperation();
    const listWorkloadIdentitiesOperationDefinition =
      listWorkloadIdentitiesOperation();
    return {
      /** Adds examples to the dataset's DRAFT. All examples are validated against the dataset's schema type before any writes occur. If any example fails validation, the entire batch is rejected (all-or-nothing semantics). */
      addDatasetExamples: bindOperation(addDatasetExamplesOperation()),
      /** Atomically creates or updates multiple rate limits for a gateway. The operation updates existing limits with matching keys and creates new limits for new keys. If the operation fails, the service applies no changes. Retry the request after resolving the issue. */
      batchPutGatewayRateLimits: bindOperation(
        batchPutGatewayRateLimitsOperation(),
      ),
      /** Creates an Amazon Bedrock AgentCore Runtime. */
      createAgentRuntime: bindOperation(createAgentRuntimeOperation()),
      /** Creates an AgentCore Runtime endpoint. */
      createAgentRuntimeEndpoint: bindOperation(
        createAgentRuntimeEndpointOperation(),
      ),
      /** Creates a new API key credential provider. */
      createApiKeyCredentialProvider: bindOperation(
        createApiKeyCredentialProviderOperation(),
      ),
      /** Creates a custom browser. */
      createBrowser: bindOperation(createBrowserOperation()),
      /** Creates a browser profile in Amazon Bedrock AgentCore. A browser profile stores persistent browser data such as cookies, local storage, session storage, and browsing history that can be saved from browser sessions and reused in subsequent sessions. */
      createBrowserProfile: bindOperation(createBrowserProfileOperation()),
      /** Creates a capacity provider. A capacity provider defines the Amazon EC2 infrastructure for AgentCore Runtime, including the operating system, allowed instance types, networking, and storage. It also specifies the IAM permissions that AgentCore uses to manage those instances. */
      createCapacityProvider: bindOperation(createCapacityProviderOperation()),
      /** Creates a custom code interpreter. */
      createCodeInterpreter: bindOperation(createCodeInterpreterOperation()),
      /** Creates a new configuration bundle resource. A configuration bundle stores versioned component configurations for agent evaluation workflows. */
      createConfigurationBundle: bindOperation(
        createConfigurationBundleOperation(),
      ),
      /** Creates a new consent portal. */
      createConsentPortal: bindOperation(createConsentPortalOperation()),
      /** Creates a new dataset resource asynchronously. Returns immediately with status CREATING. Poll GetDataset until status transitions to ACTIVE or CREATE_FAILED. */
      createDataset: bindOperation(createDatasetOperation()),
      /** Publishes the current DRAFT as a new numbered version. The DRAFT is preserved and remains editable after publishing. Returns immediately with status UPDATING. Poll GetDataset until status transitions to ACTIVE or UPDATE_FAILED. */
      createDatasetVersion: bindOperation(createDatasetVersionOperation()),
      /** Creates a custom evaluator for agent quality assessment. Custom evaluators can use either LLM-as-a-Judge configurations with user-defined prompts, rating scales, and model settings, or code-based configurations with customer-managed Lambda functions to evaluate agent performance at tool call, trace, or session levels. */
      createEvaluator: bindOperation(createEvaluatorOperation()),
      /** Creates a gateway for Amazon Bedrock Agent. A gateway serves as an integration point between your agent and external services. */
      createGateway: bindOperation(createGatewayOperation()),
      /** Creates a rate limit for a gateway. Rate limits define throttling rules for each dimension that control request rates, token consumption rates, and concurrent connections through the gateway. */
      createGatewayRateLimit: bindOperation(createGatewayRateLimitOperation()),
      /** Creates a rule for a gateway. Rules define conditions and actions that control how requests are routed and processed through the gateway, including principal-based access control and path-based routing. */
      createGatewayRule: bindOperation(createGatewayRuleOperation()),
      /** Creates a target for a gateway. A target defines an endpoint that the gateway can connect to. */
      createGatewayTarget: bindOperation(createGatewayTargetOperation()),
      /** Operation to create a harness. */
      createHarness: bindOperation(createHarnessOperation()),
      /** Operation to create a harness endpoint. */
      createHarnessEndpoint: bindOperation(createHarnessEndpointOperation()),
      /** Creates a new Amazon Bedrock AgentCore Memory resource. */
      createMemory: bindOperation(createMemoryOperation()),
      /** Creates a new OAuth2 credential provider. */
      createOauth2CredentialProvider: bindOperation(
        createOauth2CredentialProviderOperation(),
      ),
      /** Creates an online evaluation configuration for continuous monitoring of agent performance. Online evaluation automatically samples live traffic from CloudWatch logs at specified rates and applies evaluators to assess agent quality in production. */
      createOnlineEvaluationConfig: bindOperation(
        createOnlineEvaluationConfigOperation(),
      ),
      /** Creates a new payment connector for a payment manager. A payment connector integrates with a supported payment provider to enable payment processing capabilities. */
      createPaymentConnector: bindOperation(createPaymentConnectorOperation()),
      /** Creates a new payment credential provider for storing authentication credentials used by payment connectors to communicate with external payment providers. */
      createPaymentCredentialProvider: bindOperation(
        createPaymentCredentialProviderOperation(),
      ),
      /** Creates a new payment manager in your Amazon Web Services account. A payment manager serves as the top-level resource for managing payment processing capabilities, including payment connectors that integrate with supported payment providers. */
      createPaymentManager: bindOperation(createPaymentManagerOperation()),
      /** Creates a policy within the AgentCore Policy system. Policies provide real-time, deterministic control over agentic interactions with AgentCore Gateway. Using Cedar or Dogwood, you can define fine-grained policies that specify which interactions with Gateway tools are permitted based on input parameters and OAuth claims, ensuring agents operate within defined boundaries and business rules. The policy is validated during creation against the Cedar schema generated from the Gateway's tools' input schemas, which defines the available tools, their parameters, and expected data types. This is an asynchronous operation. Use the GetPolicy operation to poll the status field to track completion. */
      createPolicy: bindOperation(createPolicyOperation()),
      /** Creates a new policy engine within the AgentCore Policy system. A policy engine is a collection of policies that evaluates and authorizes agent tool calls. When associated with Gateways (each Gateway can be associated with at most one policy engine, but multiple Gateways can be associated with the same engine), the policy engine intercepts all agent requests and determines whether to allow or deny each action based on the defined policies. This is an asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track completion. */
      createPolicyEngine: bindOperation(createPolicyEngineOperation()),
      /** Creates a new registry in your Amazon Web Services account. A registry serves as a centralized catalog for organizing and managing registry records, including MCP servers, A2A agents, agent skills, and custom resource types. */
      createRegistry: bindOperation(createRegistryOperation()),
      /** Creates a new registry record within the specified registry. A registry record represents an individual AI resource's metadata in the registry. This could be an MCP server (and associated tools), A2A agent, agent skill, or a custom resource with a custom schema. */
      createRegistryRecord: bindOperation(createRegistryRecordOperation()),
      /** Creates a new workload identity. */
      createWorkloadIdentity: bindOperation(createWorkloadIdentityOperation()),
      /** Deletes an Amazon Bedrock AgentCore Runtime, or a single version of an AgentCore Runtime when you provide the version qualifier. */
      deleteAgentRuntime: bindOperation(deleteAgentRuntimeOperation()),
      /** Deletes an AgentCore Runtime endpoint. */
      deleteAgentRuntimeEndpoint: bindOperation(
        deleteAgentRuntimeEndpointOperation(),
      ),
      /** Deletes an API key credential provider. Success means AWS accepted the request. */
      deleteApiKeyCredentialProvider: bindOperation(
        deleteApiKeyCredentialProviderOperation(),
      ),
      /** Deletes a custom browser. */
      deleteBrowser: bindOperation(deleteBrowserOperation()),
      /** Deletes a browser profile. */
      deleteBrowserProfile: bindOperation(deleteBrowserProfileOperation()),
      /** Deletes a capacity provider. Before you delete a capacity provider, disassociate all agent runtimes and runtime versions that reference it. If any references remain, the operation fails. */
      deleteCapacityProvider: bindOperation(deleteCapacityProviderOperation()),
      /** Deletes a custom code interpreter. */
      deleteCodeInterpreter: bindOperation(deleteCodeInterpreterOperation()),
      /** Deletes a configuration bundle and all of its versions. */
      deleteConfigurationBundle: bindOperation(
        deleteConfigurationBundleOperation(),
      ),
      /** Deletes a consent portal. Success means AWS accepted the request. */
      deleteConsentPortal: bindOperation(deleteConsentPortalOperation()),
      /** Deletes a dataset version or an entire dataset asynchronously. If datasetVersion is absent, deletes all versions and the dataset record itself. If provided, deletes only that specific version. */
      deleteDataset: bindOperation(deleteDatasetOperation()),
      /** Deletes specific examples by ID from DRAFT. All example IDs are validated before any deletes occur. If any ID does not exist in DRAFT, the entire batch is rejected (all-or-nothing semantics). */
      deleteDatasetExamples: bindOperation(deleteDatasetExamplesOperation()),
      /** Deletes a custom evaluator. Builtin evaluators cannot be deleted. The evaluator must not be referenced by any active online evaluation configurations. */
      deleteEvaluator: bindOperation(deleteEvaluatorOperation()),
      /** Deletes a gateway. */
      deleteGateway: bindOperation(deleteGatewayOperation()),
      /** Deletes a gateway rate limit. */
      deleteGatewayRateLimit: bindOperation(deleteGatewayRateLimitOperation()),
      /** Deletes a gateway rule. */
      deleteGatewayRule: bindOperation(deleteGatewayRuleOperation()),
      /** Deletes a gateway target. */
      deleteGatewayTarget: bindOperation(deleteGatewayTargetOperation()),
      /** Operation to delete a Harness. */
      deleteHarness: bindOperation(deleteHarnessOperation()),
      /** Operation to delete a harness endpoint. */
      deleteHarnessEndpoint: bindOperation(deleteHarnessEndpointOperation()),
      /** Deletes an Amazon Bedrock AgentCore Memory resource. When you delete a memory resource, it is permanently removed. */
      deleteMemory: bindOperation(deleteMemoryOperation()),
      /** Deletes an OAuth2 credential provider. Success means AWS accepted the request. */
      deleteOauth2CredentialProvider: bindOperation(
        deleteOauth2CredentialProviderOperation(),
      ),
      /** Deletes an online evaluation configuration and stops any ongoing evaluation processes associated with it. */
      deleteOnlineEvaluationConfig: bindOperation(
        deleteOnlineEvaluationConfigOperation(),
      ),
      /** Deletes a payment connector. */
      deletePaymentConnector: bindOperation(deletePaymentConnectorOperation()),
      /** Deletes a payment credential provider and its associated stored credentials. Success means AWS accepted the request. */
      deletePaymentCredentialProvider: bindOperation(
        deletePaymentCredentialProviderOperation(),
      ),
      /** Deletes a payment manager. All payment connectors associated with the payment manager must be deleted before the payment manager can be deleted. This operation initiates the deletion process asynchronously. */
      deletePaymentManager: bindOperation(deletePaymentManagerOperation()),
      /** Deletes an existing policy from the AgentCore Policy system. Once deleted, the policy can no longer be used for agent behavior control and all references to it become invalid. This is an asynchronous operation. Use the GetPolicy operation to poll the status field to track completion. */
      deletePolicy: bindOperation(deletePolicyOperation()),
      /** Deletes an existing policy engine from the AgentCore Policy system. The policy engine must not have any associated policies before deletion. Once deleted, the policy engine and all its configurations become unavailable for policy management and evaluation. This is an asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track completion. */
      deletePolicyEngine: bindOperation(deletePolicyEngineOperation()),
      /** Deletes a registry. The registry must contain zero records before it can be deleted. This operation initiates the deletion process asynchronously. */
      deleteRegistry: bindOperation(deleteRegistryOperation()),
      /** Deletes a registry record. The record's status transitions to DELETING and the record is removed asynchronously. Success means AWS accepted the request. */
      deleteRegistryRecord: bindOperation(deleteRegistryRecordOperation()),
      /** Deletes the resource-based policy for a specified resource. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a workload identity. Success means AWS accepted the request. */
      deleteWorkloadIdentity: bindOperation(deleteWorkloadIdentityOperation()),
      /** Returns the account's service-defined default Agent Insight Store. The logical default exists for every enrolled account; its backing state may be initialized on first access. */
      getAgentInsightStore: bindOperation(getAgentInsightStoreOperation()),
      /** Gets an Amazon Bedrock AgentCore Runtime. */
      getAgentRuntime: bindOperation(getAgentRuntimeOperation()),
      /** Gets information about an Amazon Secure AgentEndpoint. */
      getAgentRuntimeEndpoint: bindOperation(
        getAgentRuntimeEndpointOperation(),
      ),
      /** Retrieves information about an API key credential provider. */
      getApiKeyCredentialProvider: bindOperation(
        getApiKeyCredentialProviderOperation(),
      ),
      /** Gets information about a custom browser. */
      getBrowser: bindOperation(getBrowserOperation()),
      /** Gets information about a browser profile. */
      getBrowserProfile: bindOperation(getBrowserProfileOperation()),
      /** Retrieves information about a capacity provider, including its status, permissions configuration, and compute configuration. */
      getCapacityProvider: bindOperation(getCapacityProviderOperation()),
      /** Gets information about a custom code interpreter. */
      getCodeInterpreter: bindOperation(getCodeInterpreterOperation()),
      /** Gets the latest version of a configuration bundle. By default, returns the latest version on the mainline branch. Use GetConfigurationBundleVersion to retrieve a specific historical version. */
      getConfigurationBundle: bindOperation(getConfigurationBundleOperation()),
      /** Gets a specific version of a configuration bundle by its version identifier. */
      getConfigurationBundleVersion: bindOperation(
        getConfigurationBundleVersionOperation(),
      ),
      /** Retrieves information about a consent portal. */
      getConsentPortal: bindOperation(getConsentPortalOperation()),
      /** Retrieves dataset metadata. Use the datasetVersion query parameter to retrieve a specific version's metadata. If absent, defaults to DRAFT. For paginated example content, use ListDatasetExamples. */
      getDataset: bindOperation(getDatasetOperation()),
      /** Retrieves detailed information about an evaluator, including its configuration, status, and metadata. Works with both built-in and custom evaluators. */
      getEvaluator: bindOperation(getEvaluatorOperation()),
      /** Retrieves information about a specific Gateway. */
      getGateway: bindOperation(getGatewayOperation()),
      /** Retrieves information about a gateway rate limit. */
      getGatewayRateLimit: bindOperation(getGatewayRateLimitOperation()),
      /** Retrieves detailed information about a specific gateway rule. */
      getGatewayRule: bindOperation(getGatewayRuleOperation()),
      /** Retrieves information about a specific gateway target. */
      getGatewayTarget: bindOperation(getGatewayTargetOperation()),
      /** Operation to get a single harness. */
      getHarness: bindOperation(getHarnessOperation()),
      /** Operation to get a single harness endpoint. */
      getHarnessEndpoint: bindOperation(getHarnessEndpointOperation()),
      /** Retrieve an existing Amazon Bedrock AgentCore Memory resource. */
      getMemory: bindOperation(getMemoryOperation()),
      /** Retrieves information about an OAuth2 credential provider. */
      getOauth2CredentialProvider: bindOperation(
        getOauth2CredentialProviderOperation(),
      ),
      /** Retrieves detailed information about an online evaluation configuration, including its rules, data sources, evaluators, and execution status. */
      getOnlineEvaluationConfig: bindOperation(
        getOnlineEvaluationConfigOperation(),
      ),
      /** Retrieves information about a specific payment connector. */
      getPaymentConnector: bindOperation(getPaymentConnectorOperation()),
      /** Retrieves information about a specific payment credential provider. */
      getPaymentCredentialProvider: bindOperation(
        getPaymentCredentialProviderOperation(),
      ),
      /** Retrieves information about a specific payment manager. */
      getPaymentManager: bindOperation(getPaymentManagerOperation()),
      /** Retrieves detailed information about a specific policy within the AgentCore Policy system. This operation returns the complete policy definition, metadata, and current status, allowing administrators to review and manage policy configurations. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Retrieves detailed information about a specific policy engine within the AgentCore Policy system. This operation returns the complete policy engine configuration, metadata, and current status, allowing administrators to review and manage policy engine settings. */
      getPolicyEngine: bindOperation(getPolicyEngineOperation()),
      /** Retrieves a metadata-only summary of a specific policy engine without decrypting customer content. This lightweight read operation returns resource identifiers, status, timestamps, and the encryption key ARN, but does not include the description or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. */
      getPolicyEngineSummary: bindOperation(getPolicyEngineSummaryOperation()),
      /** Retrieves information about a policy generation request within the AgentCore Policy system. Policy generation converts natural language descriptions into Dogwood policy statements using AI-powered translation, enabling non-technical users to create policies. */
      getPolicyGeneration: bindOperation(getPolicyGenerationOperation()),
      /** Retrieves a metadata-only summary of a specific policy generation request without decrypting customer content. This lightweight read operation returns resource identifiers, status, timestamps, and findings, but does not include status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. */
      getPolicyGenerationSummary: bindOperation(
        getPolicyGenerationSummaryOperation(),
      ),
      /** Retrieves a metadata-only summary of a specific policy without decrypting customer content. This lightweight read operation returns resource identifiers, status, and timestamps, but does not include the policy definition, description, or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. */
      getPolicySummary: bindOperation(getPolicySummaryOperation()),
      /** Retrieves information about a specific registry. */
      getRegistry: bindOperation(getRegistryOperation()),
      /** Retrieves information about a specific registry record. */
      getRegistryRecord: bindOperation(getRegistryRecordOperation()),
      /** Retrieves the resource-based policy for a specified resource. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Retrieves information about a token vault. */
      getTokenVault: bindOperation(getTokenVaultOperation()),
      /** Retrieves information about a workload identity. */
      getWorkloadIdentity: bindOperation(getWorkloadIdentityOperation()),
      /** Lists the account's service-defined default Agent Insight Store. The singleton backing state may be initialized on first access. This call returns one page. Use listAgentInsightStoresPages to read subsequent pages. */
      listAgentInsightStores: bindOperation(
        listAgentInsightStoresOperationDefinition,
      ),
      /** Lists all endpoints for a specific Amazon Secure Agent. This call returns one page. Use listAgentRuntimeEndpointsPages to read subsequent pages. */
      listAgentRuntimeEndpoints: bindOperation(
        listAgentRuntimeEndpointsOperationDefinition,
      ),
      /** Lists all versions of a specific Amazon Secure Agent. This call returns one page. Use listAgentRuntimeVersionsPages to read subsequent pages. */
      listAgentRuntimeVersions: bindOperation(
        listAgentRuntimeVersionsOperationDefinition,
      ),
      /** Lists the agent runtime versions that are associated with a capacity provider. Use this operation to identify the runtimes you must disassociate before you can delete the capacity provider. Results are paginated; use the nextToken parameter to retrieve additional results. This call returns one page. Use listAgentRuntimeVersionsByCapacityProviderPages to read subsequent pages. */
      listAgentRuntimeVersionsByCapacityProvider: bindOperation(
        listAgentRuntimeVersionsByCapacityProviderOperationDefinition,
      ),
      /** Lists all Amazon Secure Agents in your account. This call returns one page. Use listAgentRuntimesPages to read subsequent pages. */
      listAgentRuntimes: bindOperation(listAgentRuntimesOperationDefinition),
      /** Lists all API key credential providers in your account. This call returns one page. Use listApiKeyCredentialProvidersPages to read subsequent pages. */
      listApiKeyCredentialProviders: bindOperation(
        listApiKeyCredentialProvidersOperationDefinition,
      ),
      /** Lists all browser profiles in your account. This call returns one page. Use listBrowserProfilesPages to read subsequent pages. */
      listBrowserProfiles: bindOperation(
        listBrowserProfilesOperationDefinition,
      ),
      /** Lists all custom browsers in your account. This call returns one page. Use listBrowsersPages to read subsequent pages. */
      listBrowsers: bindOperation(listBrowsersOperationDefinition),
      /** Lists the capacity providers in your account and returns summary information for each one. To retrieve the full configuration for a specific capacity provider, use GetCapacityProvider. Results are paginated; use the nextToken parameter to retrieve additional results. This call returns one page. Use listCapacityProvidersPages to read subsequent pages. */
      listCapacityProviders: bindOperation(
        listCapacityProvidersOperationDefinition,
      ),
      /** Lists all custom code interpreters in your account. This call returns one page. Use listCodeInterpretersPages to read subsequent pages. */
      listCodeInterpreters: bindOperation(
        listCodeInterpretersOperationDefinition,
      ),
      /** Lists all versions of a configuration bundle, with optional filtering by branch name or creation source. This call returns one page. Use listConfigurationBundleVersionsPages to read subsequent pages. */
      listConfigurationBundleVersions: bindOperation(
        listConfigurationBundleVersionsOperationDefinition,
      ),
      /** Lists all configuration bundles in the account. This call returns one page. Use listConfigurationBundlesPages to read subsequent pages. */
      listConfigurationBundles: bindOperation(
        listConfigurationBundlesOperationDefinition,
      ),
      /** Lists all of the consent portals in your account. This call returns one page. Use listConsentPortalsPages to read subsequent pages. */
      listConsentPortals: bindOperation(listConsentPortalsOperationDefinition),
      /** Returns paginated examples from the dataset. The server embeds the resolved version in the pagination token. Once pagination begins, all subsequent pages are pinned to that version regardless of concurrent mutations. A request with a pagination token can omit datasetVersion. If it sets a version that differs from the token's version, the request fails with a ValidationException. This call returns one page. Use listDatasetExamplesPages to read subsequent pages. */
      listDatasetExamples: bindOperation(
        listDatasetExamplesOperationDefinition,
      ),
      /** Lists all published versions of a dataset, sorted by version number descending (newest first). Does not include the DRAFT working copy. This call returns one page. Use listDatasetVersionsPages to read subsequent pages. */
      listDatasetVersions: bindOperation(
        listDatasetVersionsOperationDefinition,
      ),
      /** Lists all datasets in the caller's account, paginated. This call returns one page. Use listDatasetsPages to read subsequent pages. */
      listDatasets: bindOperation(listDatasetsOperationDefinition),
      /** Lists all available evaluators, including both builtin evaluators provided by the service and custom evaluators created by the user. This call returns one page. Use listEvaluatorsPages to read subsequent pages. */
      listEvaluators: bindOperation(listEvaluatorsOperationDefinition),
      /** Lists all rate limits for a gateway. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listGatewayRateLimitsPages to read subsequent pages. */
      listGatewayRateLimits: bindOperation(
        listGatewayRateLimitsOperationDefinition,
      ),
      /** Lists all rules for a gateway. This call returns one page. Use listGatewayRulesPages to read subsequent pages. */
      listGatewayRules: bindOperation(listGatewayRulesOperationDefinition),
      /** Lists all targets for a specific gateway. This call returns one page. Use listGatewayTargetsPages to read subsequent pages. */
      listGatewayTargets: bindOperation(listGatewayTargetsOperationDefinition),
      /** Lists all gateways in the account. This call returns one page. Use listGatewaysPages to read subsequent pages. */
      listGateways: bindOperation(listGatewaysOperationDefinition),
      /** Operation to list the endpoints of a harness. This call returns one page. Use listHarnessEndpointsPages to read subsequent pages. */
      listHarnessEndpoints: bindOperation(
        listHarnessEndpointsOperationDefinition,
      ),
      /** Operation to list the versions of a Harness. This call returns one page. Use listHarnessVersionsPages to read subsequent pages. */
      listHarnessVersions: bindOperation(
        listHarnessVersionsOperationDefinition,
      ),
      /** Operation to list harnesses. This call returns one page. Use listHarnessesPages to read subsequent pages. */
      listHarnesses: bindOperation(listHarnessesOperationDefinition),
      /** Lists the available Amazon Bedrock AgentCore Memory resources in the current Amazon Web Services Region. This call returns one page. Use listMemoriesPages to read subsequent pages. */
      listMemories: bindOperation(listMemoriesOperationDefinition),
      /** Lists all OAuth2 credential providers in your account. This call returns one page. Use listOauth2CredentialProvidersPages to read subsequent pages. */
      listOauth2CredentialProviders: bindOperation(
        listOauth2CredentialProvidersOperationDefinition,
      ),
      /** Lists all online evaluation configurations in the account, providing summary information about each configuration's status and settings. This call returns one page. Use listOnlineEvaluationConfigsPages to read subsequent pages. */
      listOnlineEvaluationConfigs: bindOperation(
        listOnlineEvaluationConfigsOperationDefinition,
      ),
      /** Lists all payment connectors for a specified payment manager. This call returns one page. Use listPaymentConnectorsPages to read subsequent pages. */
      listPaymentConnectors: bindOperation(
        listPaymentConnectorsOperationDefinition,
      ),
      /** Lists all payment credential providers in the account. This call returns one page. Use listPaymentCredentialProvidersPages to read subsequent pages. */
      listPaymentCredentialProviders: bindOperation(
        listPaymentCredentialProvidersOperationDefinition,
      ),
      /** Lists all payment managers in the account. This call returns one page. Use listPaymentManagersPages to read subsequent pages. */
      listPaymentManagers: bindOperation(
        listPaymentManagersOperationDefinition,
      ),
      /** Retrieves a list of policies within the AgentCore Policy engine. This operation supports pagination and filtering to help administrators manage and discover policies across policy engines. Results can be filtered by policy engine or resource associations. This call returns one page. Use listPoliciesPages to read subsequent pages. */
      listPolicies: bindOperation(listPoliciesOperationDefinition),
      /** Retrieves a paginated list of metadata-only policy engine summaries without decrypting customer content. This lightweight read operation returns resource identifiers, status, and timestamps for each policy engine, but does not include descriptions or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. This call returns one page. Use listPolicyEngineSummariesPages to read subsequent pages. */
      listPolicyEngineSummaries: bindOperation(
        listPolicyEngineSummariesOperationDefinition,
      ),
      /** Retrieves a list of policy engines within the AgentCore Policy system. This operation supports pagination to help administrators discover and manage policy engines across their account. Each policy engine serves as a container for related policies. This call returns one page. Use listPolicyEnginesPages to read subsequent pages. */
      listPolicyEngines: bindOperation(listPolicyEnginesOperationDefinition),
      /** Retrieves a list of generated policy assets from a policy generation request within the AgentCore Policy system. This operation returns the actual Dogwood policies and related artifacts produced by the AI-powered policy generation process, allowing users to review and select from multiple generated policy options. This call returns one page. Use listPolicyGenerationAssetsPages to read subsequent pages. */
      listPolicyGenerationAssets: bindOperation(
        listPolicyGenerationAssetsOperationDefinition,
      ),
      /** Retrieves a paginated list of metadata-only policy generation summaries within a policy engine without decrypting customer content. This lightweight read operation returns resource identifiers, status, timestamps, and findings for each policy generation, but does not include status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. This call returns one page. Use listPolicyGenerationSummariesPages to read subsequent pages. */
      listPolicyGenerationSummaries: bindOperation(
        listPolicyGenerationSummariesOperationDefinition,
      ),
      /** Retrieves a list of policy generation requests within the AgentCore Policy system. This operation supports pagination and filtering to help track and manage AI-powered policy generation operations. This call returns one page. Use listPolicyGenerationsPages to read subsequent pages. */
      listPolicyGenerations: bindOperation(
        listPolicyGenerationsOperationDefinition,
      ),
      /** Retrieves a paginated list of metadata-only policy summaries within a policy engine without decrypting customer content. This lightweight read operation returns resource identifiers, status, and timestamps for each policy, but does not include policy definitions, descriptions, or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. This call returns one page. Use listPolicySummariesPages to read subsequent pages. */
      listPolicySummaries: bindOperation(
        listPolicySummariesOperationDefinition,
      ),
      /** Lists all registries in the account. You can optionally filter results by status using the status parameter, or by authorizer type using the authorizerType parameter. This call returns one page. Use listRegistriesPages to read subsequent pages. */
      listRegistries: bindOperation(listRegistriesOperationDefinition),
      /** Lists registry records within a registry. You can optionally filter results using the name, status, and descriptorType parameters. When multiple filters are specified, they are combined using AND logic. This call returns one page. Use listRegistryRecordsPages to read subsequent pages. */
      listRegistryRecords: bindOperation(
        listRegistryRecordsOperationDefinition,
      ),
      /** Lists the tags associated with the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists all workload identities in your account. This call returns one page. Use listWorkloadIdentitiesPages to read subsequent pages. */
      listWorkloadIdentities: bindOperation(
        listWorkloadIdentitiesOperationDefinition,
      ),
      /** Creates or updates a resource-based policy for a resource with the specified resourceArn. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Resets the key material for a token vault whose customer managed KMS key has been deleted, and re-encrypts the token vault with an Amazon Web Services managed key so that you can use the token vault again. */
      resetTokenVaultKeyMaterial: bindOperation(
        resetTokenVaultKeyMaterialOperation(),
      ),
      /** Replaces the service-managed credentials of a payment connector with newly issued credentials. */
      rotatePaymentConnectorCredentials: bindOperation(
        rotatePaymentConnectorCredentialsOperation(),
      ),
      /** Sets the customer master key (CMK) for a token vault. */
      setTokenVaultCMK: bindOperation(setTokenVaultCMKOperation()),
      /** Initiates the AI-powered generation of Dogwood policies from natural language descriptions within the AgentCore Policy system. This feature enables both technical and non-technical users to create policies by describing their authorization requirements in plain English, which is then automatically translated into formal Dogwood policy statements. The generation process analyzes the natural language input along with the Gateway's tool context to produce validated policy options. Generated policy assets are automatically deleted after 7 days, so you should review and create policies from the generated assets within this timeframe. Once created, policies are permanent and not subject to this expiration. Generated policies should be reviewed and tested in log-only mode before deploying to production. Use this when you want to describe policy intent naturally rather than learning Dogwood syntax, though generated policies may require refinement for complex scenarios. */
      startPolicyGeneration: bindOperation(startPolicyGenerationOperation()),
      /** Submits a registry record for approval. This transitions the record from DRAFT status to PENDING_APPROVAL status. If the registry has auto-approval enabled, the record is automatically approved. */
      submitRegistryRecordForApproval: bindOperation(
        submitRegistryRecordForApprovalOperation(),
      ),
      /** Synchronizes the gateway targets by fetching the latest tool definitions from the target endpoints. */
      synchronizeGatewayTargets: bindOperation(
        synchronizeGatewayTargetsOperation(),
      ),
      /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the enablement status or encryption configuration of an Agent Insight Store. */
      updateAgentInsightStore: bindOperation(
        updateAgentInsightStoreOperation(),
      ),
      /** Updates an existing Amazon Secure Agent. */
      updateAgentRuntime: bindOperation(updateAgentRuntimeOperation()),
      /** Updates an existing Amazon Bedrock AgentCore Runtime endpoint. */
      updateAgentRuntimeEndpoint: bindOperation(
        updateAgentRuntimeEndpointOperation(),
      ),
      /** Updates an existing API key credential provider. */
      updateApiKeyCredentialProvider: bindOperation(
        updateApiKeyCredentialProviderOperation(),
      ),
      /** Updates a capacity provider. Only the description can be changed. To change other configuration, such as instance types, networking, or storage, create a new capacity provider. */
      updateCapacityProvider: bindOperation(updateCapacityProviderOperation()),
      /** Updates a configuration bundle by creating a new version with the specified changes. Each update creates a new version in the version history. */
      updateConfigurationBundle: bindOperation(
        updateConfigurationBundleOperation(),
      ),
      /** Updates an existing consent portal. */
      updateConsentPortal: bindOperation(updateConsentPortalOperation()),
      /** Updates a dataset's metadata. Synchronous operation. Only provided fields are updated; omitted fields remain unchanged. To modify dataset content, use AddDatasetExamples, UpdateDatasetExamples, or DeleteDatasetExamples. */
      updateDataset: bindOperation(updateDatasetOperation()),
      /** Updates multiple existing examples in-place on DRAFT. All examples are validated against the dataset's schema type before any writes occur. If any example fails validation, the entire batch is rejected (all-or-nothing semantics). */
      updateDatasetExamples: bindOperation(updateDatasetExamplesOperation()),
      /** Updates a custom evaluator's configuration, description, or evaluation level. Built-in evaluators cannot be updated. The evaluator must not be locked for modification. */
      updateEvaluator: bindOperation(updateEvaluatorOperation()),
      /** Updates an existing gateway. */
      updateGateway: bindOperation(updateGatewayOperation()),
      /** Updates the entries of a gateway rate limit. The dimension keys are immutable after creation. */
      updateGatewayRateLimit: bindOperation(updateGatewayRateLimitOperation()),
      /** Updates a gateway rule's priority, conditions, actions, or description. */
      updateGatewayRule: bindOperation(updateGatewayRuleOperation()),
      /** Updates an existing gateway target. */
      updateGatewayTarget: bindOperation(updateGatewayTargetOperation()),
      /** Operation to update a harness. */
      updateHarness: bindOperation(updateHarnessOperation()),
      /** Operation to update a harness endpoint. */
      updateHarnessEndpoint: bindOperation(updateHarnessEndpointOperation()),
      /** Update an Amazon Bedrock AgentCore Memory resource memory. */
      updateMemory: bindOperation(updateMemoryOperation()),
      /** Updates an existing OAuth2 credential provider. */
      updateOauth2CredentialProvider: bindOperation(
        updateOauth2CredentialProviderOperation(),
      ),
      /** Updates an online evaluation configuration's settings, including rules, data sources, evaluators, and execution status. Changes take effect immediately for ongoing evaluations. */
      updateOnlineEvaluationConfig: bindOperation(
        updateOnlineEvaluationConfigOperation(),
      ),
      /** Updates an existing payment connector. This operation uses PATCH semantics, so you only need to specify the fields you want to change. */
      updatePaymentConnector: bindOperation(updatePaymentConnectorOperation()),
      /** Updates an existing payment credential provider with new authentication credentials. */
      updatePaymentCredentialProvider: bindOperation(
        updatePaymentCredentialProviderOperation(),
      ),
      /** Updates an existing payment manager. This operation uses PATCH semantics, so you only need to specify the fields you want to change. */
      updatePaymentManager: bindOperation(updatePaymentManagerOperation()),
      /** Updates an existing policy within the AgentCore Policy system. This operation allows modification of the policy description and definition while maintaining the policy's identity. The updated policy is validated against the Cedar schema before being applied. This is an asynchronous operation. Use the GetPolicy operation to poll the status field to track completion. */
      updatePolicy: bindOperation(updatePolicyOperation()),
      /** Updates an existing policy engine within the AgentCore Policy system. This operation allows modification of the policy engine description while maintaining its identity. This is an asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track completion. */
      updatePolicyEngine: bindOperation(updatePolicyEngineOperation()),
      /** Updates an existing registry. This operation uses PATCH semantics, so you only need to specify the fields you want to change. */
      updateRegistry: bindOperation(updateRegistryOperation()),
      /** Updates an existing registry record. This operation uses PATCH semantics, so you only need to specify the fields you want to change. The update is processed asynchronously and returns HTTP 202 Accepted. */
      updateRegistryRecord: bindOperation(updateRegistryRecordOperation()),
      /** Updates the status of a registry record. Use this operation to approve, reject, or deprecate a registry record. */
      updateRegistryRecordStatus: bindOperation(
        updateRegistryRecordStatusOperation(),
      ),
      /** Updates an existing workload identity. */
      updateWorkloadIdentity: bindOperation(updateWorkloadIdentityOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentInsightStoresPages: bindOperationPages(
        listAgentInsightStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentRuntimeEndpointsPages: bindOperationPages(
        listAgentRuntimeEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentRuntimeVersionsPages: bindOperationPages(
        listAgentRuntimeVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentRuntimeVersionsByCapacityProviderPages: bindOperationPages(
        listAgentRuntimeVersionsByCapacityProviderOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgentRuntimesPages: bindOperationPages(
        listAgentRuntimesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApiKeyCredentialProvidersPages: bindOperationPages(
        listApiKeyCredentialProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBrowserProfilesPages: bindOperationPages(
        listBrowserProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBrowsersPages: bindOperationPages(listBrowsersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCapacityProvidersPages: bindOperationPages(
        listCapacityProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCodeInterpretersPages: bindOperationPages(
        listCodeInterpretersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationBundleVersionsPages: bindOperationPages(
        listConfigurationBundleVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationBundlesPages: bindOperationPages(
        listConfigurationBundlesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConsentPortalsPages: bindOperationPages(
        listConsentPortalsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetExamplesPages: bindOperationPages(
        listDatasetExamplesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetVersionsPages: bindOperationPages(
        listDatasetVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetsPages: bindOperationPages(listDatasetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEvaluatorsPages: bindOperationPages(
        listEvaluatorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewayRateLimitsPages: bindOperationPages(
        listGatewayRateLimitsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewayRulesPages: bindOperationPages(
        listGatewayRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewayTargetsPages: bindOperationPages(
        listGatewayTargetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGatewaysPages: bindOperationPages(listGatewaysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHarnessEndpointsPages: bindOperationPages(
        listHarnessEndpointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHarnessVersionsPages: bindOperationPages(
        listHarnessVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHarnessesPages: bindOperationPages(listHarnessesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMemoriesPages: bindOperationPages(listMemoriesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOauth2CredentialProvidersPages: bindOperationPages(
        listOauth2CredentialProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOnlineEvaluationConfigsPages: bindOperationPages(
        listOnlineEvaluationConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPaymentConnectorsPages: bindOperationPages(
        listPaymentConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPaymentCredentialProvidersPages: bindOperationPages(
        listPaymentCredentialProvidersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPaymentManagersPages: bindOperationPages(
        listPaymentManagersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyEngineSummariesPages: bindOperationPages(
        listPolicyEngineSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyEnginesPages: bindOperationPages(
        listPolicyEnginesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyGenerationAssetsPages: bindOperationPages(
        listPolicyGenerationAssetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyGenerationSummariesPages: bindOperationPages(
        listPolicyGenerationSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyGenerationsPages: bindOperationPages(
        listPolicyGenerationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicySummariesPages: bindOperationPages(
        listPolicySummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegistriesPages: bindOperationPages(
        listRegistriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegistryRecordsPages: bindOperationPages(
        listRegistryRecordsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkloadIdentitiesPages: bindOperationPages(
        listWorkloadIdentitiesOperationDefinition,
      ),
    };
  },
);
