import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AddDatasetExamplesRequest as Schemas_AddDatasetExamplesRequest,
  AddDatasetExamplesResponseContent as Schemas_AddDatasetExamplesResponseContent,
  BatchPutGatewayRateLimitsRequest as Schemas_BatchPutGatewayRateLimitsRequest,
  BatchPutGatewayRateLimitsResponseContent as Schemas_BatchPutGatewayRateLimitsResponseContent,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ConflictException as Schemas_ConflictException,
  CreateAgentRuntimeEndpointRequest as Schemas_CreateAgentRuntimeEndpointRequest,
  CreateAgentRuntimeEndpointResponseContent as Schemas_CreateAgentRuntimeEndpointResponseContent,
  CreateAgentRuntimeRequest as Schemas_CreateAgentRuntimeRequest,
  CreateAgentRuntimeResponseContent as Schemas_CreateAgentRuntimeResponseContent,
  CreateApiKeyCredentialProviderRequest as Schemas_CreateApiKeyCredentialProviderRequest,
  CreateApiKeyCredentialProviderResponseContent as Schemas_CreateApiKeyCredentialProviderResponseContent,
  CreateBrowserProfileRequest as Schemas_CreateBrowserProfileRequest,
  CreateBrowserProfileResponseContent as Schemas_CreateBrowserProfileResponseContent,
  CreateBrowserRequest as Schemas_CreateBrowserRequest,
  CreateBrowserResponseContent as Schemas_CreateBrowserResponseContent,
  CreateCapacityProviderInput as Schemas_CreateCapacityProviderInput,
  CreateCapacityProviderResponseContent as Schemas_CreateCapacityProviderResponseContent,
  CreateCodeInterpreterRequest as Schemas_CreateCodeInterpreterRequest,
  CreateCodeInterpreterResponseContent as Schemas_CreateCodeInterpreterResponseContent,
  CreateConfigurationBundleRequest as Schemas_CreateConfigurationBundleRequest,
  CreateConfigurationBundleResponseContent as Schemas_CreateConfigurationBundleResponseContent,
  CreateConsentPortalRequest as Schemas_CreateConsentPortalRequest,
  CreateConsentPortalResponseContent as Schemas_CreateConsentPortalResponseContent,
  CreateDatasetRequest as Schemas_CreateDatasetRequest,
  CreateDatasetResponseContent as Schemas_CreateDatasetResponseContent,
  CreateDatasetVersionRequest as Schemas_CreateDatasetVersionRequest,
  CreateDatasetVersionResponseContent as Schemas_CreateDatasetVersionResponseContent,
  CreateEvaluatorRequest as Schemas_CreateEvaluatorRequest,
  CreateEvaluatorResponseContent as Schemas_CreateEvaluatorResponseContent,
  CreateGatewayRateLimitRequest as Schemas_CreateGatewayRateLimitRequest,
  CreateGatewayRateLimitResponseContent as Schemas_CreateGatewayRateLimitResponseContent,
  CreateGatewayRequest as Schemas_CreateGatewayRequest,
  CreateGatewayResponseContent as Schemas_CreateGatewayResponseContent,
  CreateGatewayRuleRequest as Schemas_CreateGatewayRuleRequest,
  CreateGatewayRuleResponseContent as Schemas_CreateGatewayRuleResponseContent,
  CreateGatewayTargetRequest as Schemas_CreateGatewayTargetRequest,
  CreateGatewayTargetResponseContent as Schemas_CreateGatewayTargetResponseContent,
  CreateHarnessEndpointRequest as Schemas_CreateHarnessEndpointRequest,
  CreateHarnessEndpointResponseContent as Schemas_CreateHarnessEndpointResponseContent,
  CreateHarnessRequest as Schemas_CreateHarnessRequest,
  CreateHarnessResponseContent as Schemas_CreateHarnessResponseContent,
  CreateMemoryInput as Schemas_CreateMemoryInput,
  CreateMemoryResponseContent as Schemas_CreateMemoryResponseContent,
  CreateOauth2CredentialProviderRequest as Schemas_CreateOauth2CredentialProviderRequest,
  CreateOauth2CredentialProviderResponseContent as Schemas_CreateOauth2CredentialProviderResponseContent,
  CreateOnlineEvaluationConfigRequest as Schemas_CreateOnlineEvaluationConfigRequest,
  CreateOnlineEvaluationConfigResponseContent as Schemas_CreateOnlineEvaluationConfigResponseContent,
  CreatePaymentConnectorRequest as Schemas_CreatePaymentConnectorRequest,
  CreatePaymentConnectorResponseContent as Schemas_CreatePaymentConnectorResponseContent,
  CreatePaymentCredentialProviderRequest as Schemas_CreatePaymentCredentialProviderRequest,
  CreatePaymentCredentialProviderResponseContent as Schemas_CreatePaymentCredentialProviderResponseContent,
  CreatePaymentManagerRequest as Schemas_CreatePaymentManagerRequest,
  CreatePaymentManagerResponseContent as Schemas_CreatePaymentManagerResponseContent,
  CreatePolicyEngineRequest as Schemas_CreatePolicyEngineRequest,
  CreatePolicyEngineResponseContent as Schemas_CreatePolicyEngineResponseContent,
  CreatePolicyRequest as Schemas_CreatePolicyRequest,
  CreatePolicyResponseContent as Schemas_CreatePolicyResponseContent,
  CreateRegistryRecordRequest as Schemas_CreateRegistryRecordRequest,
  CreateRegistryRecordResponseContent as Schemas_CreateRegistryRecordResponseContent,
  CreateRegistryRequest as Schemas_CreateRegistryRequest,
  CreateRegistryResponseContent as Schemas_CreateRegistryResponseContent,
  CreateWorkloadIdentityRequest as Schemas_CreateWorkloadIdentityRequest,
  CreateWorkloadIdentityResponseContent as Schemas_CreateWorkloadIdentityResponseContent,
  DecryptionFailure as Schemas_DecryptionFailure,
  DeleteAgentRuntimeEndpointRequest as Schemas_DeleteAgentRuntimeEndpointRequest,
  DeleteAgentRuntimeEndpointResponseContent as Schemas_DeleteAgentRuntimeEndpointResponseContent,
  DeleteAgentRuntimeRequest as Schemas_DeleteAgentRuntimeRequest,
  DeleteAgentRuntimeResponseContent as Schemas_DeleteAgentRuntimeResponseContent,
  DeleteApiKeyCredentialProviderRequest as Schemas_DeleteApiKeyCredentialProviderRequest,
  DeleteBrowserProfileRequest as Schemas_DeleteBrowserProfileRequest,
  DeleteBrowserProfileResponseContent as Schemas_DeleteBrowserProfileResponseContent,
  DeleteBrowserRequest as Schemas_DeleteBrowserRequest,
  DeleteBrowserResponseContent as Schemas_DeleteBrowserResponseContent,
  DeleteCapacityProviderInput as Schemas_DeleteCapacityProviderInput,
  DeleteCapacityProviderResponseContent as Schemas_DeleteCapacityProviderResponseContent,
  DeleteCodeInterpreterRequest as Schemas_DeleteCodeInterpreterRequest,
  DeleteCodeInterpreterResponseContent as Schemas_DeleteCodeInterpreterResponseContent,
  DeleteConfigurationBundleRequest as Schemas_DeleteConfigurationBundleRequest,
  DeleteConfigurationBundleResponseContent as Schemas_DeleteConfigurationBundleResponseContent,
  DeleteConsentPortalRequest as Schemas_DeleteConsentPortalRequest,
  DeleteDatasetExamplesRequest as Schemas_DeleteDatasetExamplesRequest,
  DeleteDatasetExamplesResponseContent as Schemas_DeleteDatasetExamplesResponseContent,
  DeleteDatasetRequest as Schemas_DeleteDatasetRequest,
  DeleteDatasetResponseContent as Schemas_DeleteDatasetResponseContent,
  DeleteEvaluatorRequest as Schemas_DeleteEvaluatorRequest,
  DeleteEvaluatorResponseContent as Schemas_DeleteEvaluatorResponseContent,
  DeleteGatewayRateLimitRequest as Schemas_DeleteGatewayRateLimitRequest,
  DeleteGatewayRateLimitResponseContent as Schemas_DeleteGatewayRateLimitResponseContent,
  DeleteGatewayRequest as Schemas_DeleteGatewayRequest,
  DeleteGatewayResponseContent as Schemas_DeleteGatewayResponseContent,
  DeleteGatewayRuleRequest as Schemas_DeleteGatewayRuleRequest,
  DeleteGatewayRuleResponseContent as Schemas_DeleteGatewayRuleResponseContent,
  DeleteGatewayTargetRequest as Schemas_DeleteGatewayTargetRequest,
  DeleteGatewayTargetResponseContent as Schemas_DeleteGatewayTargetResponseContent,
  DeleteHarnessEndpointRequest as Schemas_DeleteHarnessEndpointRequest,
  DeleteHarnessEndpointResponseContent as Schemas_DeleteHarnessEndpointResponseContent,
  DeleteHarnessRequest as Schemas_DeleteHarnessRequest,
  DeleteHarnessResponseContent as Schemas_DeleteHarnessResponseContent,
  DeleteMemoryInput as Schemas_DeleteMemoryInput,
  DeleteMemoryResponseContent as Schemas_DeleteMemoryResponseContent,
  DeleteOauth2CredentialProviderRequest as Schemas_DeleteOauth2CredentialProviderRequest,
  DeleteOnlineEvaluationConfigRequest as Schemas_DeleteOnlineEvaluationConfigRequest,
  DeleteOnlineEvaluationConfigResponseContent as Schemas_DeleteOnlineEvaluationConfigResponseContent,
  DeletePaymentConnectorRequest as Schemas_DeletePaymentConnectorRequest,
  DeletePaymentConnectorResponseContent as Schemas_DeletePaymentConnectorResponseContent,
  DeletePaymentCredentialProviderRequest as Schemas_DeletePaymentCredentialProviderRequest,
  DeletePaymentManagerRequest as Schemas_DeletePaymentManagerRequest,
  DeletePaymentManagerResponseContent as Schemas_DeletePaymentManagerResponseContent,
  DeletePolicyEngineRequest as Schemas_DeletePolicyEngineRequest,
  DeletePolicyEngineResponseContent as Schemas_DeletePolicyEngineResponseContent,
  DeletePolicyRequest as Schemas_DeletePolicyRequest,
  DeletePolicyResponseContent as Schemas_DeletePolicyResponseContent,
  DeleteRegistryRecordRequest as Schemas_DeleteRegistryRecordRequest,
  DeleteRegistryRequest as Schemas_DeleteRegistryRequest,
  DeleteRegistryResponseContent as Schemas_DeleteRegistryResponseContent,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteWorkloadIdentityRequest as Schemas_DeleteWorkloadIdentityRequest,
  EncryptionFailure as Schemas_EncryptionFailure,
  GetAgentRuntimeEndpointRequest as Schemas_GetAgentRuntimeEndpointRequest,
  GetAgentRuntimeEndpointResponseContent as Schemas_GetAgentRuntimeEndpointResponseContent,
  GetAgentRuntimeRequest as Schemas_GetAgentRuntimeRequest,
  GetAgentRuntimeResponseContent as Schemas_GetAgentRuntimeResponseContent,
  GetApiKeyCredentialProviderRequest as Schemas_GetApiKeyCredentialProviderRequest,
  GetApiKeyCredentialProviderResponseContent as Schemas_GetApiKeyCredentialProviderResponseContent,
  GetBrowserProfileRequest as Schemas_GetBrowserProfileRequest,
  GetBrowserProfileResponseContent as Schemas_GetBrowserProfileResponseContent,
  GetBrowserRequest as Schemas_GetBrowserRequest,
  GetBrowserResponseContent as Schemas_GetBrowserResponseContent,
  GetCapacityProviderInput as Schemas_GetCapacityProviderInput,
  GetCapacityProviderResponseContent as Schemas_GetCapacityProviderResponseContent,
  GetCodeInterpreterRequest as Schemas_GetCodeInterpreterRequest,
  GetCodeInterpreterResponseContent as Schemas_GetCodeInterpreterResponseContent,
  GetConfigurationBundleRequest as Schemas_GetConfigurationBundleRequest,
  GetConfigurationBundleResponseContent as Schemas_GetConfigurationBundleResponseContent,
  GetConfigurationBundleVersionRequest as Schemas_GetConfigurationBundleVersionRequest,
  GetConfigurationBundleVersionResponseContent as Schemas_GetConfigurationBundleVersionResponseContent,
  GetConsentPortalRequest as Schemas_GetConsentPortalRequest,
  GetConsentPortalResponseContent as Schemas_GetConsentPortalResponseContent,
  GetDatasetRequest as Schemas_GetDatasetRequest,
  GetDatasetResponseContent as Schemas_GetDatasetResponseContent,
  GetEvaluatorRequest as Schemas_GetEvaluatorRequest,
  GetEvaluatorResponseContent as Schemas_GetEvaluatorResponseContent,
  GetGatewayRateLimitRequest as Schemas_GetGatewayRateLimitRequest,
  GetGatewayRateLimitResponseContent as Schemas_GetGatewayRateLimitResponseContent,
  GetGatewayRequest as Schemas_GetGatewayRequest,
  GetGatewayResponseContent as Schemas_GetGatewayResponseContent,
  GetGatewayRuleRequest as Schemas_GetGatewayRuleRequest,
  GetGatewayRuleResponseContent as Schemas_GetGatewayRuleResponseContent,
  GetGatewayTargetRequest as Schemas_GetGatewayTargetRequest,
  GetGatewayTargetResponseContent as Schemas_GetGatewayTargetResponseContent,
  GetHarnessEndpointRequest as Schemas_GetHarnessEndpointRequest,
  GetHarnessEndpointResponseContent as Schemas_GetHarnessEndpointResponseContent,
  GetHarnessRequest as Schemas_GetHarnessRequest,
  GetHarnessResponseContent as Schemas_GetHarnessResponseContent,
  GetMemoryInput as Schemas_GetMemoryInput,
  GetMemoryResponseContent as Schemas_GetMemoryResponseContent,
  GetOauth2CredentialProviderRequest as Schemas_GetOauth2CredentialProviderRequest,
  GetOauth2CredentialProviderResponseContent as Schemas_GetOauth2CredentialProviderResponseContent,
  GetOnlineEvaluationConfigRequest as Schemas_GetOnlineEvaluationConfigRequest,
  GetOnlineEvaluationConfigResponseContent as Schemas_GetOnlineEvaluationConfigResponseContent,
  GetPaymentConnectorRequest as Schemas_GetPaymentConnectorRequest,
  GetPaymentConnectorResponseContent as Schemas_GetPaymentConnectorResponseContent,
  GetPaymentCredentialProviderRequest as Schemas_GetPaymentCredentialProviderRequest,
  GetPaymentCredentialProviderResponseContent as Schemas_GetPaymentCredentialProviderResponseContent,
  GetPaymentManagerRequest as Schemas_GetPaymentManagerRequest,
  GetPaymentManagerResponseContent as Schemas_GetPaymentManagerResponseContent,
  GetPolicyEngineRequest as Schemas_GetPolicyEngineRequest,
  GetPolicyEngineResponseContent as Schemas_GetPolicyEngineResponseContent,
  GetPolicyEngineSummaryRequest as Schemas_GetPolicyEngineSummaryRequest,
  GetPolicyEngineSummaryResponseContent as Schemas_GetPolicyEngineSummaryResponseContent,
  GetPolicyGenerationRequest as Schemas_GetPolicyGenerationRequest,
  GetPolicyGenerationResponseContent as Schemas_GetPolicyGenerationResponseContent,
  GetPolicyGenerationSummaryRequest as Schemas_GetPolicyGenerationSummaryRequest,
  GetPolicyGenerationSummaryResponseContent as Schemas_GetPolicyGenerationSummaryResponseContent,
  GetPolicyRequest as Schemas_GetPolicyRequest,
  GetPolicyResponseContent as Schemas_GetPolicyResponseContent,
  GetPolicySummaryRequest as Schemas_GetPolicySummaryRequest,
  GetPolicySummaryResponseContent as Schemas_GetPolicySummaryResponseContent,
  GetRegistryRecordRequest as Schemas_GetRegistryRecordRequest,
  GetRegistryRecordResponseContent as Schemas_GetRegistryRecordResponseContent,
  GetRegistryRequest as Schemas_GetRegistryRequest,
  GetRegistryResponseContent as Schemas_GetRegistryResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  GetTokenVaultRequest as Schemas_GetTokenVaultRequest,
  GetTokenVaultResponseContent as Schemas_GetTokenVaultResponseContent,
  GetWorkloadIdentityRequest as Schemas_GetWorkloadIdentityRequest,
  GetWorkloadIdentityResponseContent as Schemas_GetWorkloadIdentityResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAgentRuntimeEndpointsRequest as Schemas_ListAgentRuntimeEndpointsRequest,
  ListAgentRuntimeEndpointsResponseContent as Schemas_ListAgentRuntimeEndpointsResponseContent,
  ListAgentRuntimesRequest as Schemas_ListAgentRuntimesRequest,
  ListAgentRuntimesResponseContent as Schemas_ListAgentRuntimesResponseContent,
  ListAgentRuntimeVersionsByCapacityProviderInput as Schemas_ListAgentRuntimeVersionsByCapacityProviderInput,
  ListAgentRuntimeVersionsByCapacityProviderResponseContent as Schemas_ListAgentRuntimeVersionsByCapacityProviderResponseContent,
  ListAgentRuntimeVersionsRequest as Schemas_ListAgentRuntimeVersionsRequest,
  ListAgentRuntimeVersionsResponseContent as Schemas_ListAgentRuntimeVersionsResponseContent,
  ListApiKeyCredentialProvidersRequest as Schemas_ListApiKeyCredentialProvidersRequest,
  ListApiKeyCredentialProvidersResponseContent as Schemas_ListApiKeyCredentialProvidersResponseContent,
  ListBrowserProfilesRequest as Schemas_ListBrowserProfilesRequest,
  ListBrowserProfilesResponseContent as Schemas_ListBrowserProfilesResponseContent,
  ListBrowsersRequest as Schemas_ListBrowsersRequest,
  ListBrowsersResponseContent as Schemas_ListBrowsersResponseContent,
  ListCapacityProvidersInput as Schemas_ListCapacityProvidersInput,
  ListCapacityProvidersResponseContent as Schemas_ListCapacityProvidersResponseContent,
  ListCodeInterpretersRequest as Schemas_ListCodeInterpretersRequest,
  ListCodeInterpretersResponseContent as Schemas_ListCodeInterpretersResponseContent,
  ListConfigurationBundlesRequest as Schemas_ListConfigurationBundlesRequest,
  ListConfigurationBundlesResponseContent as Schemas_ListConfigurationBundlesResponseContent,
  ListConfigurationBundleVersionsRequest as Schemas_ListConfigurationBundleVersionsRequest,
  ListConfigurationBundleVersionsResponseContent as Schemas_ListConfigurationBundleVersionsResponseContent,
  ListConsentPortalsRequest as Schemas_ListConsentPortalsRequest,
  ListConsentPortalsResponseContent as Schemas_ListConsentPortalsResponseContent,
  ListDatasetExamplesRequest as Schemas_ListDatasetExamplesRequest,
  ListDatasetExamplesResponseContent as Schemas_ListDatasetExamplesResponseContent,
  ListDatasetsRequest as Schemas_ListDatasetsRequest,
  ListDatasetsResponseContent as Schemas_ListDatasetsResponseContent,
  ListDatasetVersionsRequest as Schemas_ListDatasetVersionsRequest,
  ListDatasetVersionsResponseContent as Schemas_ListDatasetVersionsResponseContent,
  ListEvaluatorsRequest as Schemas_ListEvaluatorsRequest,
  ListEvaluatorsResponseContent as Schemas_ListEvaluatorsResponseContent,
  ListGatewayRateLimitsRequest as Schemas_ListGatewayRateLimitsRequest,
  ListGatewayRateLimitsResponseContent as Schemas_ListGatewayRateLimitsResponseContent,
  ListGatewayRulesRequest as Schemas_ListGatewayRulesRequest,
  ListGatewayRulesResponseContent as Schemas_ListGatewayRulesResponseContent,
  ListGatewaysRequest as Schemas_ListGatewaysRequest,
  ListGatewaysResponseContent as Schemas_ListGatewaysResponseContent,
  ListGatewayTargetsRequest as Schemas_ListGatewayTargetsRequest,
  ListGatewayTargetsResponseContent as Schemas_ListGatewayTargetsResponseContent,
  ListHarnessEndpointsRequest as Schemas_ListHarnessEndpointsRequest,
  ListHarnessEndpointsResponseContent as Schemas_ListHarnessEndpointsResponseContent,
  ListHarnessesRequest as Schemas_ListHarnessesRequest,
  ListHarnessesResponseContent as Schemas_ListHarnessesResponseContent,
  ListHarnessVersionsRequest as Schemas_ListHarnessVersionsRequest,
  ListHarnessVersionsResponseContent as Schemas_ListHarnessVersionsResponseContent,
  ListMemoriesInput as Schemas_ListMemoriesInput,
  ListMemoriesResponseContent as Schemas_ListMemoriesResponseContent,
  ListOauth2CredentialProvidersRequest as Schemas_ListOauth2CredentialProvidersRequest,
  ListOauth2CredentialProvidersResponseContent as Schemas_ListOauth2CredentialProvidersResponseContent,
  ListOnlineEvaluationConfigsRequest as Schemas_ListOnlineEvaluationConfigsRequest,
  ListOnlineEvaluationConfigsResponseContent as Schemas_ListOnlineEvaluationConfigsResponseContent,
  ListPaymentConnectorsRequest as Schemas_ListPaymentConnectorsRequest,
  ListPaymentConnectorsResponseContent as Schemas_ListPaymentConnectorsResponseContent,
  ListPaymentCredentialProvidersRequest as Schemas_ListPaymentCredentialProvidersRequest,
  ListPaymentCredentialProvidersResponseContent as Schemas_ListPaymentCredentialProvidersResponseContent,
  ListPaymentManagersRequest as Schemas_ListPaymentManagersRequest,
  ListPaymentManagersResponseContent as Schemas_ListPaymentManagersResponseContent,
  ListPoliciesRequest as Schemas_ListPoliciesRequest,
  ListPoliciesResponseContent as Schemas_ListPoliciesResponseContent,
  ListPolicyEngineSummariesRequest as Schemas_ListPolicyEngineSummariesRequest,
  ListPolicyEngineSummariesResponseContent as Schemas_ListPolicyEngineSummariesResponseContent,
  ListPolicyEnginesRequest as Schemas_ListPolicyEnginesRequest,
  ListPolicyEnginesResponseContent as Schemas_ListPolicyEnginesResponseContent,
  ListPolicyGenerationAssetsRequest as Schemas_ListPolicyGenerationAssetsRequest,
  ListPolicyGenerationAssetsResponseContent as Schemas_ListPolicyGenerationAssetsResponseContent,
  ListPolicyGenerationSummariesRequest as Schemas_ListPolicyGenerationSummariesRequest,
  ListPolicyGenerationSummariesResponseContent as Schemas_ListPolicyGenerationSummariesResponseContent,
  ListPolicyGenerationsRequest as Schemas_ListPolicyGenerationsRequest,
  ListPolicyGenerationsResponseContent as Schemas_ListPolicyGenerationsResponseContent,
  ListPolicySummariesRequest as Schemas_ListPolicySummariesRequest,
  ListPolicySummariesResponseContent as Schemas_ListPolicySummariesResponseContent,
  ListRegistriesRequest as Schemas_ListRegistriesRequest,
  ListRegistriesResponseContent as Schemas_ListRegistriesResponseContent,
  ListRegistryRecordsRequest as Schemas_ListRegistryRecordsRequest,
  ListRegistryRecordsResponseContent as Schemas_ListRegistryRecordsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListWorkloadIdentitiesRequest as Schemas_ListWorkloadIdentitiesRequest,
  ListWorkloadIdentitiesResponseContent as Schemas_ListWorkloadIdentitiesResponseContent,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  ResetTokenVaultKeyMaterialRequest as Schemas_ResetTokenVaultKeyMaterialRequest,
  ResetTokenVaultKeyMaterialResponseContent as Schemas_ResetTokenVaultKeyMaterialResponseContent,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RetryableConflictException as Schemas_RetryableConflictException,
  RotatePaymentConnectorCredentialsRequest as Schemas_RotatePaymentConnectorCredentialsRequest,
  RotatePaymentConnectorCredentialsResponseContent as Schemas_RotatePaymentConnectorCredentialsResponseContent,
  ServiceException as Schemas_ServiceException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SetTokenVaultCMKRequest as Schemas_SetTokenVaultCMKRequest,
  SetTokenVaultCMKResponseContent as Schemas_SetTokenVaultCMKResponseContent,
  StartPolicyGenerationRequest as Schemas_StartPolicyGenerationRequest,
  StartPolicyGenerationResponseContent as Schemas_StartPolicyGenerationResponseContent,
  SubmitRegistryRecordForApprovalRequest as Schemas_SubmitRegistryRecordForApprovalRequest,
  SubmitRegistryRecordForApprovalResponseContent as Schemas_SubmitRegistryRecordForApprovalResponseContent,
  SubscriptionRequiredException as Schemas_SubscriptionRequiredException,
  SynchronizeGatewayTargetsRequest as Schemas_SynchronizeGatewayTargetsRequest,
  SynchronizeGatewayTargetsResponseContent as Schemas_SynchronizeGatewayTargetsResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottledException as Schemas_ThrottledException,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAgentRuntimeEndpointRequest as Schemas_UpdateAgentRuntimeEndpointRequest,
  UpdateAgentRuntimeEndpointResponseContent as Schemas_UpdateAgentRuntimeEndpointResponseContent,
  UpdateAgentRuntimeRequest as Schemas_UpdateAgentRuntimeRequest,
  UpdateAgentRuntimeResponseContent as Schemas_UpdateAgentRuntimeResponseContent,
  UpdateApiKeyCredentialProviderRequest as Schemas_UpdateApiKeyCredentialProviderRequest,
  UpdateApiKeyCredentialProviderResponseContent as Schemas_UpdateApiKeyCredentialProviderResponseContent,
  UpdateCapacityProviderInput as Schemas_UpdateCapacityProviderInput,
  UpdateCapacityProviderResponseContent as Schemas_UpdateCapacityProviderResponseContent,
  UpdateConfigurationBundleRequest as Schemas_UpdateConfigurationBundleRequest,
  UpdateConfigurationBundleResponseContent as Schemas_UpdateConfigurationBundleResponseContent,
  UpdateConsentPortalRequest as Schemas_UpdateConsentPortalRequest,
  UpdateConsentPortalResponseContent as Schemas_UpdateConsentPortalResponseContent,
  UpdateDatasetExamplesRequest as Schemas_UpdateDatasetExamplesRequest,
  UpdateDatasetExamplesResponseContent as Schemas_UpdateDatasetExamplesResponseContent,
  UpdateDatasetRequest as Schemas_UpdateDatasetRequest,
  UpdateDatasetResponseContent as Schemas_UpdateDatasetResponseContent,
  UpdateEvaluatorRequest as Schemas_UpdateEvaluatorRequest,
  UpdateEvaluatorResponseContent as Schemas_UpdateEvaluatorResponseContent,
  UpdateGatewayRateLimitRequest as Schemas_UpdateGatewayRateLimitRequest,
  UpdateGatewayRateLimitResponseContent as Schemas_UpdateGatewayRateLimitResponseContent,
  UpdateGatewayRequest as Schemas_UpdateGatewayRequest,
  UpdateGatewayResponseContent as Schemas_UpdateGatewayResponseContent,
  UpdateGatewayRuleRequest as Schemas_UpdateGatewayRuleRequest,
  UpdateGatewayRuleResponseContent as Schemas_UpdateGatewayRuleResponseContent,
  UpdateGatewayTargetRequest as Schemas_UpdateGatewayTargetRequest,
  UpdateGatewayTargetResponseContent as Schemas_UpdateGatewayTargetResponseContent,
  UpdateHarnessEndpointRequest as Schemas_UpdateHarnessEndpointRequest,
  UpdateHarnessEndpointResponseContent as Schemas_UpdateHarnessEndpointResponseContent,
  UpdateHarnessRequest as Schemas_UpdateHarnessRequest,
  UpdateHarnessResponseContent as Schemas_UpdateHarnessResponseContent,
  UpdateMemoryInput as Schemas_UpdateMemoryInput,
  UpdateMemoryResponseContent as Schemas_UpdateMemoryResponseContent,
  UpdateOauth2CredentialProviderRequest as Schemas_UpdateOauth2CredentialProviderRequest,
  UpdateOauth2CredentialProviderResponseContent as Schemas_UpdateOauth2CredentialProviderResponseContent,
  UpdateOnlineEvaluationConfigRequest as Schemas_UpdateOnlineEvaluationConfigRequest,
  UpdateOnlineEvaluationConfigResponseContent as Schemas_UpdateOnlineEvaluationConfigResponseContent,
  UpdatePaymentConnectorRequest as Schemas_UpdatePaymentConnectorRequest,
  UpdatePaymentConnectorResponseContent as Schemas_UpdatePaymentConnectorResponseContent,
  UpdatePaymentCredentialProviderRequest as Schemas_UpdatePaymentCredentialProviderRequest,
  UpdatePaymentCredentialProviderResponseContent as Schemas_UpdatePaymentCredentialProviderResponseContent,
  UpdatePaymentManagerRequest as Schemas_UpdatePaymentManagerRequest,
  UpdatePaymentManagerResponseContent as Schemas_UpdatePaymentManagerResponseContent,
  UpdatePolicyEngineRequest as Schemas_UpdatePolicyEngineRequest,
  UpdatePolicyEngineResponseContent as Schemas_UpdatePolicyEngineResponseContent,
  UpdatePolicyRequest as Schemas_UpdatePolicyRequest,
  UpdatePolicyResponseContent as Schemas_UpdatePolicyResponseContent,
  UpdateRegistryRecordRequest as Schemas_UpdateRegistryRecordRequest,
  UpdateRegistryRecordResponseContent as Schemas_UpdateRegistryRecordResponseContent,
  UpdateRegistryRecordStatusRequest as Schemas_UpdateRegistryRecordStatusRequest,
  UpdateRegistryRecordStatusResponseContent as Schemas_UpdateRegistryRecordStatusResponseContent,
  UpdateRegistryRequest as Schemas_UpdateRegistryRequest,
  UpdateRegistryResponseContent as Schemas_UpdateRegistryResponseContent,
  UpdateWorkloadIdentityRequest as Schemas_UpdateWorkloadIdentityRequest,
  UpdateWorkloadIdentityResponseContent as Schemas_UpdateWorkloadIdentityResponseContent,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_AccessDeniedException,
};

const bedrockAgentCoreControlErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const bedrockAgentCoreControlErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bedrockAgentCoreControlErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const bedrockAgentCoreControlErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const bedrockAgentCoreControlErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bedrockAgentCoreControlErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bedrockAgentCoreControlErrorDecryptionFailure = {
  name: "DecryptionFailure",
  retryable: null,
  schema: Schemas_DecryptionFailure,
};

const bedrockAgentCoreControlErrorEncryptionFailure = {
  name: "EncryptionFailure",
  retryable: null,
  schema: Schemas_EncryptionFailure,
};

const bedrockAgentCoreControlErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const bedrockAgentCoreControlErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const bedrockAgentCoreControlErrorRetryableConflictException = {
  name: "RetryableConflictException",
  retryable: {},
  schema: Schemas_RetryableConflictException,
};

const bedrockAgentCoreControlErrorServiceException = {
  name: "ServiceException",
  retryable: {},
  schema: Schemas_ServiceException,
};

const bedrockAgentCoreControlErrorThrottledException = {
  name: "ThrottledException",
  retryable: {},
  schema: Schemas_ThrottledException,
};

const bedrockAgentCoreControlErrorSubscriptionRequiredException = {
  name: "SubscriptionRequiredException",
  retryable: null,
  schema: Schemas_SubscriptionRequiredException,
};

const bedrockAgentCoreControlErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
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
      params: Schemas_AddDatasetExamplesRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      payload: Schemas_AddDatasetExamplesRequest.mapFields(
        FxStruct_pick(["clientToken", "source"]),
      ),
    },
    input: Schemas_AddDatasetExamplesRequest,
    output: Schemas_AddDatasetExamplesResponseContent,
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
      params: Schemas_BatchPutGatewayRateLimitsRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
      payload: Schemas_BatchPutGatewayRateLimitsRequest.mapFields(
        FxStruct_pick(["rateLimits", "clientToken"]),
      ),
    },
    input: Schemas_BatchPutGatewayRateLimitsRequest,
    output: Schemas_BatchPutGatewayRateLimitsResponseContent,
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
      payload: Schemas_CreateAgentRuntimeRequest.mapFields(
        FxStruct_pick([
          "agentRuntimeName",
          "networkConfiguration",
          "agentRuntimeArtifact",
          "clientToken",
          "authorizerConfiguration",
          "description",
          "requestHeaderConfiguration",
          "tags",
          "protocolConfiguration",
          "lifecycleConfiguration",
          "roleArn",
          "environmentVariables",
          "platformVersion",
          "capacityProviderConfiguration",
          "filesystemConfigurations",
          "allowedPorts",
        ]),
      ),
    },
    input: Schemas_CreateAgentRuntimeRequest,
    output: Schemas_CreateAgentRuntimeResponseContent,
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
      params: Schemas_CreateAgentRuntimeEndpointRequest.mapFields(
        FxStruct_pick(["agentRuntimeId"]),
      ),
      payload: Schemas_CreateAgentRuntimeEndpointRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "description",
          "agentRuntimeVersion",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAgentRuntimeEndpointRequest,
    output: Schemas_CreateAgentRuntimeEndpointResponseContent,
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
      payload: Schemas_CreateApiKeyCredentialProviderRequest.mapFields(
        FxStruct_pick([
          "apiKey",
          "apiKeySecretConfig",
          "apiKeySecretSource",
          "name",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateApiKeyCredentialProviderRequest,
    output: Schemas_CreateApiKeyCredentialProviderResponseContent,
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
      payload: Schemas_CreateBrowserRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateBrowserRequest,
    output: Schemas_CreateBrowserResponseContent,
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
      payload: Schemas_CreateBrowserProfileRequest.mapFields(
        FxStruct_pick(["clientToken", "name", "description", "tags"]),
      ),
    },
    input: Schemas_CreateBrowserProfileRequest,
    output: Schemas_CreateBrowserProfileResponseContent,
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
      payload: Schemas_CreateCapacityProviderInput.mapFields(
        FxStruct_pick([
          "computeConfiguration",
          "clientToken",
          "name",
          "description",
          "permissionsConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCapacityProviderInput,
    output: Schemas_CreateCapacityProviderResponseContent,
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
      payload: Schemas_CreateCodeInterpreterRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateCodeInterpreterRequest,
    output: Schemas_CreateCodeInterpreterResponseContent,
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
      payload: Schemas_CreateConfigurationBundleRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateConfigurationBundleRequest,
    output: Schemas_CreateConfigurationBundleResponseContent,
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
      payload: Schemas_CreateConsentPortalRequest.mapFields(
        FxStruct_pick([
          "idpConfig",
          "sources",
          "executionRoleArn",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateConsentPortalRequest,
    output: Schemas_CreateConsentPortalResponseContent,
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
      payload: Schemas_CreateDatasetRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateDatasetRequest,
    output: Schemas_CreateDatasetResponseContent,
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
      params: Schemas_CreateDatasetVersionRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      payload: Schemas_CreateDatasetVersionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_CreateDatasetVersionRequest,
    output: Schemas_CreateDatasetVersionResponseContent,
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
      payload: Schemas_CreateEvaluatorRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateEvaluatorRequest,
    output: Schemas_CreateEvaluatorResponseContent,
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
      payload: Schemas_CreateGatewayRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "kmsKeyArn",
          "interceptorConfigurations",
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
    input: Schemas_CreateGatewayRequest,
    output: Schemas_CreateGatewayResponseContent,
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
      params: Schemas_CreateGatewayRateLimitRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
      payload: Schemas_CreateGatewayRateLimitRequest.mapFields(
        FxStruct_pick([
          "entries",
          "clientToken",
          "dimensionKeys",
          "description",
          "rateLimitId",
        ]),
      ),
    },
    input: Schemas_CreateGatewayRateLimitRequest,
    output: Schemas_CreateGatewayRateLimitResponseContent,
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
      params: Schemas_CreateGatewayRuleRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
      payload: Schemas_CreateGatewayRuleRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "description",
          "priority",
          "conditions",
          "actions",
        ]),
      ),
    },
    input: Schemas_CreateGatewayRuleRequest,
    output: Schemas_CreateGatewayRuleResponseContent,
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
      params: Schemas_CreateGatewayTargetRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
      payload: Schemas_CreateGatewayTargetRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateGatewayTargetRequest,
    output: Schemas_CreateGatewayTargetResponseContent,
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
      payload: Schemas_CreateHarnessRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateHarnessRequest,
    output: Schemas_CreateHarnessResponseContent,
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
      params: Schemas_CreateHarnessEndpointRequest.mapFields(
        FxStruct_pick(["harnessId"]),
      ),
      payload: Schemas_CreateHarnessEndpointRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "endpointName",
          "description",
          "targetVersion",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateHarnessEndpointRequest,
    output: Schemas_CreateHarnessEndpointResponseContent,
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
      payload: Schemas_CreateMemoryInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateMemoryInput,
    output: Schemas_CreateMemoryResponseContent,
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
      payload: Schemas_CreateOauth2CredentialProviderRequest.mapFields(
        FxStruct_pick([
          "credentialProviderVendor",
          "oauth2ProviderConfigInput",
          "name",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateOauth2CredentialProviderRequest,
    output: Schemas_CreateOauth2CredentialProviderResponseContent,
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
      payload: Schemas_CreateOnlineEvaluationConfigRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateOnlineEvaluationConfigRequest,
    output: Schemas_CreateOnlineEvaluationConfigResponseContent,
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
      params: Schemas_CreatePaymentConnectorRequest.mapFields(
        FxStruct_pick(["paymentManagerId"]),
      ),
      payload: Schemas_CreatePaymentConnectorRequest.mapFields(
        FxStruct_pick([
          "credentialProviderConfigurations",
          "clientToken",
          "name",
          "description",
          "type",
          "provisionMode",
        ]),
      ),
    },
    input: Schemas_CreatePaymentConnectorRequest,
    output: Schemas_CreatePaymentConnectorResponseContent,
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
      payload: Schemas_CreatePaymentCredentialProviderRequest.mapFields(
        FxStruct_pick([
          "credentialProviderVendor",
          "name",
          "providerConfigurationInput",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePaymentCredentialProviderRequest,
    output: Schemas_CreatePaymentCredentialProviderResponseContent,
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
      payload: Schemas_CreatePaymentManagerRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreatePaymentManagerRequest,
    output: Schemas_CreatePaymentManagerResponseContent,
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
      params: Schemas_CreatePolicyRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
      payload: Schemas_CreatePolicyRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "description",
          "definition",
          "enforcementMode",
          "validationMode",
        ]),
      ),
    },
    input: Schemas_CreatePolicyRequest,
    output: Schemas_CreatePolicyResponseContent,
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
      payload: Schemas_CreatePolicyEngineRequest.mapFields(
        FxStruct_pick([
          "encryptionKeyArn",
          "clientToken",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePolicyEngineRequest,
    output: Schemas_CreatePolicyEngineResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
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
      payload: Schemas_CreateRegistryRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "authorizerConfiguration",
          "description",
          "authorizerType",
          "approvalConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateRegistryRequest,
    output: Schemas_CreateRegistryResponseContent,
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
      params: Schemas_CreateRegistryRecordRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
      payload: Schemas_CreateRegistryRecordRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateRegistryRecordRequest,
    output: Schemas_CreateRegistryRecordResponseContent,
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
      payload: Schemas_CreateWorkloadIdentityRequest.mapFields(
        FxStruct_pick(["name", "allowedResourceOauth2ReturnUrls", "tags"]),
      ),
    },
    input: Schemas_CreateWorkloadIdentityRequest,
    output: Schemas_CreateWorkloadIdentityResponseContent,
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
      params: Schemas_DeleteAgentRuntimeRequest.mapFields(
        FxStruct_pick(["agentRuntimeId"]),
      ),
      query: Schemas_DeleteAgentRuntimeRequest.mapFields(
        FxStruct_pick(["clientToken", "agentRuntimeVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentRuntimeVersion: "version",
        }),
      ),
    },
    input: Schemas_DeleteAgentRuntimeRequest,
    output: Schemas_DeleteAgentRuntimeResponseContent,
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
      params: Schemas_DeleteAgentRuntimeEndpointRequest.mapFields(
        FxStruct_pick(["endpointName", "agentRuntimeId"]),
      ),
      query: Schemas_DeleteAgentRuntimeEndpointRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteAgentRuntimeEndpointRequest,
    output: Schemas_DeleteAgentRuntimeEndpointResponseContent,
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
      payload: Schemas_DeleteApiKeyCredentialProviderRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_DeleteApiKeyCredentialProviderRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteBrowserRequest.mapFields(
        FxStruct_pick(["browserId"]),
      ),
      query: Schemas_DeleteBrowserRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteBrowserRequest,
    output: Schemas_DeleteBrowserResponseContent,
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
      params: Schemas_DeleteBrowserProfileRequest.mapFields(
        FxStruct_pick(["profileId"]),
      ),
      query: Schemas_DeleteBrowserProfileRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteBrowserProfileRequest,
    output: Schemas_DeleteBrowserProfileResponseContent,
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
      params: Schemas_DeleteCapacityProviderInput.mapFields(
        FxStruct_pick(["capacityProviderId"]),
      ),
      query: Schemas_DeleteCapacityProviderInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteCapacityProviderInput,
    output: Schemas_DeleteCapacityProviderResponseContent,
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
      params: Schemas_DeleteCodeInterpreterRequest.mapFields(
        FxStruct_pick(["codeInterpreterId"]),
      ),
      query: Schemas_DeleteCodeInterpreterRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteCodeInterpreterRequest,
    output: Schemas_DeleteCodeInterpreterResponseContent,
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
      params: Schemas_DeleteConfigurationBundleRequest.mapFields(
        FxStruct_pick(["bundleId"]),
      ),
    },
    input: Schemas_DeleteConfigurationBundleRequest,
    output: Schemas_DeleteConfigurationBundleResponseContent,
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
      payload: Schemas_DeleteConsentPortalRequest.mapFields(
        FxStruct_pick(["consentPortalIdentifier"]),
      ),
    },
    input: Schemas_DeleteConsentPortalRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteDatasetRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      query: Schemas_DeleteDatasetRequest.mapFields(
        FxStruct_pick(["datasetVersion"]),
      ),
    },
    input: Schemas_DeleteDatasetRequest,
    output: Schemas_DeleteDatasetResponseContent,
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
      params: Schemas_DeleteDatasetExamplesRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      payload: Schemas_DeleteDatasetExamplesRequest.mapFields(
        FxStruct_pick(["clientToken", "exampleIds"]),
      ),
    },
    input: Schemas_DeleteDatasetExamplesRequest,
    output: Schemas_DeleteDatasetExamplesResponseContent,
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
      params: Schemas_DeleteEvaluatorRequest.mapFields(
        FxStruct_pick(["evaluatorId"]),
      ),
    },
    input: Schemas_DeleteEvaluatorRequest,
    output: Schemas_DeleteEvaluatorResponseContent,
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
      params: Schemas_DeleteGatewayRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
    },
    input: Schemas_DeleteGatewayRequest,
    output: Schemas_DeleteGatewayResponseContent,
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
      params: Schemas_DeleteGatewayRateLimitRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier", "rateLimitId"]),
      ),
    },
    input: Schemas_DeleteGatewayRateLimitRequest,
    output: Schemas_DeleteGatewayRateLimitResponseContent,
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
      params: Schemas_DeleteGatewayRuleRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier", "ruleId"]),
      ),
    },
    input: Schemas_DeleteGatewayRuleRequest,
    output: Schemas_DeleteGatewayRuleResponseContent,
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
      params: Schemas_DeleteGatewayTargetRequest.mapFields(
        FxStruct_pick(["targetId", "gatewayIdentifier"]),
      ),
    },
    input: Schemas_DeleteGatewayTargetRequest,
    output: Schemas_DeleteGatewayTargetResponseContent,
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
      params: Schemas_DeleteHarnessRequest.mapFields(
        FxStruct_pick(["harnessId"]),
      ),
      query: Schemas_DeleteHarnessRequest.mapFields(
        FxStruct_pick(["deleteManagedMemory", "clientToken"]),
      ),
    },
    input: Schemas_DeleteHarnessRequest,
    output: Schemas_DeleteHarnessResponseContent,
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
      params: Schemas_DeleteHarnessEndpointRequest.mapFields(
        FxStruct_pick(["harnessId", "endpointName"]),
      ),
      query: Schemas_DeleteHarnessEndpointRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteHarnessEndpointRequest,
    output: Schemas_DeleteHarnessEndpointResponseContent,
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
      params: Schemas_DeleteMemoryInput.mapFields(FxStruct_pick(["memoryId"])),
      query: Schemas_DeleteMemoryInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteMemoryInput,
    output: Schemas_DeleteMemoryResponseContent,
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
      payload: Schemas_DeleteOauth2CredentialProviderRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_DeleteOauth2CredentialProviderRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeleteOnlineEvaluationConfigRequest.mapFields(
        FxStruct_pick(["onlineEvaluationConfigId"]),
      ),
    },
    input: Schemas_DeleteOnlineEvaluationConfigRequest,
    output: Schemas_DeleteOnlineEvaluationConfigResponseContent,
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
      params: Schemas_DeletePaymentConnectorRequest.mapFields(
        FxStruct_pick(["paymentConnectorId", "paymentManagerId"]),
      ),
      query: Schemas_DeletePaymentConnectorRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeletePaymentConnectorRequest,
    output: Schemas_DeletePaymentConnectorResponseContent,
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
      payload: Schemas_DeletePaymentCredentialProviderRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_DeletePaymentCredentialProviderRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_DeletePaymentManagerRequest.mapFields(
        FxStruct_pick(["paymentManagerId"]),
      ),
      query: Schemas_DeletePaymentManagerRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeletePaymentManagerRequest,
    output: Schemas_DeletePaymentManagerResponseContent,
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
      params: Schemas_DeletePolicyRequest.mapFields(
        FxStruct_pick(["policyId", "policyEngineId"]),
      ),
    },
    input: Schemas_DeletePolicyRequest,
    output: Schemas_DeletePolicyResponseContent,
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
      params: Schemas_DeletePolicyEngineRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
    },
    input: Schemas_DeletePolicyEngineRequest,
    output: Schemas_DeletePolicyEngineResponseContent,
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
      params: Schemas_DeleteRegistryRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
    },
    input: Schemas_DeleteRegistryRequest,
    output: Schemas_DeleteRegistryResponseContent,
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
      params: Schemas_DeleteRegistryRecordRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
    },
    input: Schemas_DeleteRegistryRecordRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: HttpApiSchema_Empty(204),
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
      payload: Schemas_DeleteWorkloadIdentityRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_DeleteWorkloadIdentityRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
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
      params: Schemas_GetAgentRuntimeRequest.mapFields(
        FxStruct_pick(["agentRuntimeId"]),
      ),
      query: Schemas_GetAgentRuntimeRequest.mapFields(
        FxStruct_pick(["agentRuntimeVersion"]),
      ).pipe(
        FxSchema_encodeKeys({
          agentRuntimeVersion: "version",
        }),
      ),
    },
    input: Schemas_GetAgentRuntimeRequest,
    output: Schemas_GetAgentRuntimeResponseContent,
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
      params: Schemas_GetAgentRuntimeEndpointRequest.mapFields(
        FxStruct_pick(["endpointName", "agentRuntimeId"]),
      ),
    },
    input: Schemas_GetAgentRuntimeEndpointRequest,
    output: Schemas_GetAgentRuntimeEndpointResponseContent,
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
      payload: Schemas_GetApiKeyCredentialProviderRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_GetApiKeyCredentialProviderRequest,
    output: Schemas_GetApiKeyCredentialProviderResponseContent,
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
      params: Schemas_GetBrowserRequest.mapFields(FxStruct_pick(["browserId"])),
    },
    input: Schemas_GetBrowserRequest,
    output: Schemas_GetBrowserResponseContent,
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
      params: Schemas_GetBrowserProfileRequest.mapFields(
        FxStruct_pick(["profileId"]),
      ),
    },
    input: Schemas_GetBrowserProfileRequest,
    output: Schemas_GetBrowserProfileResponseContent,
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
      params: Schemas_GetCapacityProviderInput.mapFields(
        FxStruct_pick(["capacityProviderId"]),
      ),
    },
    input: Schemas_GetCapacityProviderInput,
    output: Schemas_GetCapacityProviderResponseContent,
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
      params: Schemas_GetCodeInterpreterRequest.mapFields(
        FxStruct_pick(["codeInterpreterId"]),
      ),
    },
    input: Schemas_GetCodeInterpreterRequest,
    output: Schemas_GetCodeInterpreterResponseContent,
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
      params: Schemas_GetConfigurationBundleRequest.mapFields(
        FxStruct_pick(["bundleId"]),
      ),
      query: Schemas_GetConfigurationBundleRequest.mapFields(
        FxStruct_pick(["branchName"]),
      ),
    },
    input: Schemas_GetConfigurationBundleRequest,
    output: Schemas_GetConfigurationBundleResponseContent,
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
      params: Schemas_GetConfigurationBundleVersionRequest.mapFields(
        FxStruct_pick(["versionId", "bundleId"]),
      ),
    },
    input: Schemas_GetConfigurationBundleVersionRequest,
    output: Schemas_GetConfigurationBundleVersionResponseContent,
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
      payload: Schemas_GetConsentPortalRequest.mapFields(
        FxStruct_pick(["consentPortalIdentifier"]),
      ),
    },
    input: Schemas_GetConsentPortalRequest,
    output: Schemas_GetConsentPortalResponseContent,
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
      params: Schemas_GetDatasetRequest.mapFields(FxStruct_pick(["datasetId"])),
      query: Schemas_GetDatasetRequest.mapFields(
        FxStruct_pick(["datasetVersion"]),
      ),
    },
    input: Schemas_GetDatasetRequest,
    output: Schemas_GetDatasetResponseContent,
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
      params: Schemas_GetEvaluatorRequest.mapFields(
        FxStruct_pick(["evaluatorId"]),
      ),
      query: Schemas_GetEvaluatorRequest.mapFields(
        FxStruct_pick(["includedData"]),
      ),
    },
    input: Schemas_GetEvaluatorRequest,
    output: Schemas_GetEvaluatorResponseContent,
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
      params: Schemas_GetGatewayRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
    },
    input: Schemas_GetGatewayRequest,
    output: Schemas_GetGatewayResponseContent,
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
      params: Schemas_GetGatewayRateLimitRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier", "rateLimitId"]),
      ),
    },
    input: Schemas_GetGatewayRateLimitRequest,
    output: Schemas_GetGatewayRateLimitResponseContent,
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
      params: Schemas_GetGatewayRuleRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier", "ruleId"]),
      ),
    },
    input: Schemas_GetGatewayRuleRequest,
    output: Schemas_GetGatewayRuleResponseContent,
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
      params: Schemas_GetGatewayTargetRequest.mapFields(
        FxStruct_pick(["targetId", "gatewayIdentifier"]),
      ),
    },
    input: Schemas_GetGatewayTargetRequest,
    output: Schemas_GetGatewayTargetResponseContent,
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
      params: Schemas_GetHarnessRequest.mapFields(FxStruct_pick(["harnessId"])),
      query: Schemas_GetHarnessRequest.mapFields(
        FxStruct_pick(["harnessVersion"]),
      ),
    },
    input: Schemas_GetHarnessRequest,
    output: Schemas_GetHarnessResponseContent,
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
      params: Schemas_GetHarnessEndpointRequest.mapFields(
        FxStruct_pick(["harnessId", "endpointName"]),
      ),
    },
    input: Schemas_GetHarnessEndpointRequest,
    output: Schemas_GetHarnessEndpointResponseContent,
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
      params: Schemas_GetMemoryInput.mapFields(FxStruct_pick(["memoryId"])),
      query: Schemas_GetMemoryInput.mapFields(FxStruct_pick(["view"])),
    },
    input: Schemas_GetMemoryInput,
    output: Schemas_GetMemoryResponseContent,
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
      payload: Schemas_GetOauth2CredentialProviderRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_GetOauth2CredentialProviderRequest,
    output: Schemas_GetOauth2CredentialProviderResponseContent,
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
      params: Schemas_GetOnlineEvaluationConfigRequest.mapFields(
        FxStruct_pick(["onlineEvaluationConfigId"]),
      ),
    },
    input: Schemas_GetOnlineEvaluationConfigRequest,
    output: Schemas_GetOnlineEvaluationConfigResponseContent,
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
      params: Schemas_GetPaymentConnectorRequest.mapFields(
        FxStruct_pick(["paymentConnectorId", "paymentManagerId"]),
      ),
    },
    input: Schemas_GetPaymentConnectorRequest,
    output: Schemas_GetPaymentConnectorResponseContent,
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
      payload: Schemas_GetPaymentCredentialProviderRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_GetPaymentCredentialProviderRequest,
    output: Schemas_GetPaymentCredentialProviderResponseContent,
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
      params: Schemas_GetPaymentManagerRequest.mapFields(
        FxStruct_pick(["paymentManagerId"]),
      ),
    },
    input: Schemas_GetPaymentManagerRequest,
    output: Schemas_GetPaymentManagerResponseContent,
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
      params: Schemas_GetPolicyRequest.mapFields(
        FxStruct_pick(["policyId", "policyEngineId"]),
      ),
    },
    input: Schemas_GetPolicyRequest,
    output: Schemas_GetPolicyResponseContent,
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
      params: Schemas_GetPolicyEngineRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
    },
    input: Schemas_GetPolicyEngineRequest,
    output: Schemas_GetPolicyEngineResponseContent,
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
      params: Schemas_GetPolicyEngineSummaryRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
    },
    input: Schemas_GetPolicyEngineSummaryRequest,
    output: Schemas_GetPolicyEngineSummaryResponseContent,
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
      params: Schemas_GetPolicyGenerationRequest.mapFields(
        FxStruct_pick(["policyGenerationId", "policyEngineId"]),
      ),
    },
    input: Schemas_GetPolicyGenerationRequest,
    output: Schemas_GetPolicyGenerationResponseContent,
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
      params: Schemas_GetPolicyGenerationSummaryRequest.mapFields(
        FxStruct_pick(["policyGenerationId", "policyEngineId"]),
      ),
    },
    input: Schemas_GetPolicyGenerationSummaryRequest,
    output: Schemas_GetPolicyGenerationSummaryResponseContent,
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
      params: Schemas_GetPolicySummaryRequest.mapFields(
        FxStruct_pick(["policyId", "policyEngineId"]),
      ),
    },
    input: Schemas_GetPolicySummaryRequest,
    output: Schemas_GetPolicySummaryResponseContent,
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
      params: Schemas_GetRegistryRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
    },
    input: Schemas_GetRegistryRequest,
    output: Schemas_GetRegistryResponseContent,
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
      params: Schemas_GetRegistryRecordRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
    },
    input: Schemas_GetRegistryRecordRequest,
    output: Schemas_GetRegistryRecordResponseContent,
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
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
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
      payload: Schemas_GetTokenVaultRequest.mapFields(
        FxStruct_pick(["tokenVaultId"]),
      ),
    },
    input: Schemas_GetTokenVaultRequest,
    output: Schemas_GetTokenVaultResponseContent,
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
      payload: Schemas_GetWorkloadIdentityRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_GetWorkloadIdentityRequest,
    output: Schemas_GetWorkloadIdentityResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
      bedrockAgentCoreControlErrorThrottlingException,
      bedrockAgentCoreControlErrorUnauthorizedException,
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
      params: Schemas_ListAgentRuntimeEndpointsRequest.mapFields(
        FxStruct_pick(["agentRuntimeId"]),
      ),
      query: Schemas_ListAgentRuntimeEndpointsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentRuntimeEndpointsRequest,
    output: Schemas_ListAgentRuntimeEndpointsResponseContent,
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
      params: Schemas_ListAgentRuntimeVersionsRequest.mapFields(
        FxStruct_pick(["agentRuntimeId"]),
      ),
      query: Schemas_ListAgentRuntimeVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentRuntimeVersionsRequest,
    output: Schemas_ListAgentRuntimeVersionsResponseContent,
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
      params: Schemas_ListAgentRuntimeVersionsByCapacityProviderInput.mapFields(
        FxStruct_pick(["capacityProviderId"]),
      ),
      query: Schemas_ListAgentRuntimeVersionsByCapacityProviderInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentRuntimeVersionsByCapacityProviderInput,
    output: Schemas_ListAgentRuntimeVersionsByCapacityProviderResponseContent,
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
      query: Schemas_ListAgentRuntimesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAgentRuntimesRequest,
    output: Schemas_ListAgentRuntimesResponseContent,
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
      payload: Schemas_ListApiKeyCredentialProvidersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListApiKeyCredentialProvidersRequest,
    output: Schemas_ListApiKeyCredentialProvidersResponseContent,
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
      query: Schemas_ListBrowserProfilesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListBrowserProfilesRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
    },
    input: Schemas_ListBrowserProfilesRequest,
    output: Schemas_ListBrowserProfilesResponseContent,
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
      query: Schemas_ListBrowsersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "type"]),
      ),
    },
    input: Schemas_ListBrowsersRequest,
    output: Schemas_ListBrowsersResponseContent,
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
      query: Schemas_ListCapacityProvidersInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCapacityProvidersInput,
    output: Schemas_ListCapacityProvidersResponseContent,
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
      query: Schemas_ListCodeInterpretersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "type"]),
      ),
    },
    input: Schemas_ListCodeInterpretersRequest,
    output: Schemas_ListCodeInterpretersResponseContent,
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
      params: Schemas_ListConfigurationBundleVersionsRequest.mapFields(
        FxStruct_pick(["bundleId"]),
      ),
      query: Schemas_ListConfigurationBundleVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
      payload: Schemas_ListConfigurationBundleVersionsRequest.mapFields(
        FxStruct_pick(["filter"]),
      ),
    },
    input: Schemas_ListConfigurationBundleVersionsRequest,
    output: Schemas_ListConfigurationBundleVersionsResponseContent,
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
      query: Schemas_ListConfigurationBundlesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListConfigurationBundlesRequest,
    output: Schemas_ListConfigurationBundlesResponseContent,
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
      payload: Schemas_ListConsentPortalsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListConsentPortalsRequest,
    output: Schemas_ListConsentPortalsResponseContent,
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
    method: "GET",
    path: "/datasets/:datasetId/examples",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDatasetExamplesRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      query: Schemas_ListDatasetExamplesRequest.mapFields(
        FxStruct_pick(["datasetVersion", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDatasetExamplesRequest,
    output: Schemas_ListDatasetExamplesResponseContent,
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
    method: "GET",
    path: "/datasets/:datasetId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDatasetVersionsRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      query: Schemas_ListDatasetVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDatasetVersionsRequest,
    output: Schemas_ListDatasetVersionsResponseContent,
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
    method: "GET",
    path: "/datasets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDatasetsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDatasetsRequest,
    output: Schemas_ListDatasetsResponseContent,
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
      query: Schemas_ListEvaluatorsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListEvaluatorsRequest,
    output: Schemas_ListEvaluatorsResponseContent,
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
      params: Schemas_ListGatewayRateLimitsRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
      query: Schemas_ListGatewayRateLimitsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListGatewayRateLimitsRequest,
    output: Schemas_ListGatewayRateLimitsResponseContent,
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
      params: Schemas_ListGatewayRulesRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
      query: Schemas_ListGatewayRulesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListGatewayRulesRequest,
    output: Schemas_ListGatewayRulesResponseContent,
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
      params: Schemas_ListGatewayTargetsRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
      query: Schemas_ListGatewayTargetsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListGatewayTargetsRequest,
    output: Schemas_ListGatewayTargetsResponseContent,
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
      query: Schemas_ListGatewaysRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListGatewaysRequest,
    output: Schemas_ListGatewaysResponseContent,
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
      params: Schemas_ListHarnessEndpointsRequest.mapFields(
        FxStruct_pick(["harnessId"]),
      ),
      query: Schemas_ListHarnessEndpointsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListHarnessEndpointsRequest,
    output: Schemas_ListHarnessEndpointsResponseContent,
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
      params: Schemas_ListHarnessVersionsRequest.mapFields(
        FxStruct_pick(["harnessId"]),
      ),
      query: Schemas_ListHarnessVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListHarnessVersionsRequest,
    output: Schemas_ListHarnessVersionsResponseContent,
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
      query: Schemas_ListHarnessesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListHarnessesRequest,
    output: Schemas_ListHarnessesResponseContent,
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
      payload: Schemas_ListMemoriesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListMemoriesInput,
    output: Schemas_ListMemoriesResponseContent,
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
      payload: Schemas_ListOauth2CredentialProvidersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListOauth2CredentialProvidersRequest,
    output: Schemas_ListOauth2CredentialProvidersResponseContent,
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
      query: Schemas_ListOnlineEvaluationConfigsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListOnlineEvaluationConfigsRequest,
    output: Schemas_ListOnlineEvaluationConfigsResponseContent,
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
      params: Schemas_ListPaymentConnectorsRequest.mapFields(
        FxStruct_pick(["paymentManagerId"]),
      ),
      query: Schemas_ListPaymentConnectorsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListPaymentConnectorsRequest,
    output: Schemas_ListPaymentConnectorsResponseContent,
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
      payload: Schemas_ListPaymentCredentialProvidersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPaymentCredentialProvidersRequest,
    output: Schemas_ListPaymentCredentialProvidersResponseContent,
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
      query: Schemas_ListPaymentManagersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListPaymentManagersRequest,
    output: Schemas_ListPaymentManagersResponseContent,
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
      params: Schemas_ListPoliciesRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
      query: Schemas_ListPoliciesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "targetResourceScope"]),
      ),
    },
    input: Schemas_ListPoliciesRequest,
    output: Schemas_ListPoliciesResponseContent,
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
      query: Schemas_ListPolicyEngineSummariesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPolicyEngineSummariesRequest,
    output: Schemas_ListPolicyEngineSummariesResponseContent,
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
      query: Schemas_ListPolicyEnginesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPolicyEnginesRequest,
    output: Schemas_ListPolicyEnginesResponseContent,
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
      params: Schemas_ListPolicyGenerationAssetsRequest.mapFields(
        FxStruct_pick(["policyGenerationId", "policyEngineId"]),
      ),
      query: Schemas_ListPolicyGenerationAssetsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPolicyGenerationAssetsRequest,
    output: Schemas_ListPolicyGenerationAssetsResponseContent,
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
      params: Schemas_ListPolicyGenerationSummariesRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
      query: Schemas_ListPolicyGenerationSummariesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPolicyGenerationSummariesRequest,
    output: Schemas_ListPolicyGenerationSummariesResponseContent,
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
      params: Schemas_ListPolicyGenerationsRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
      query: Schemas_ListPolicyGenerationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPolicyGenerationsRequest,
    output: Schemas_ListPolicyGenerationsResponseContent,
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
      params: Schemas_ListPolicySummariesRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
      query: Schemas_ListPolicySummariesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "targetResourceScope"]),
      ),
    },
    input: Schemas_ListPolicySummariesRequest,
    output: Schemas_ListPolicySummariesResponseContent,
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
      query: Schemas_ListRegistriesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "authorizerType", "status"]),
      ),
    },
    input: Schemas_ListRegistriesRequest,
    output: Schemas_ListRegistriesResponseContent,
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
      params: Schemas_ListRegistryRecordsRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
      query: Schemas_ListRegistryRecordsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "name",
          "descriptorType",
          "status",
        ]),
      ),
    },
    input: Schemas_ListRegistryRecordsRequest,
    output: Schemas_ListRegistryRecordsResponseContent,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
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
      payload: Schemas_ListWorkloadIdentitiesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListWorkloadIdentitiesRequest,
    output: Schemas_ListWorkloadIdentitiesResponseContent,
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
      params: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["policy"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponseContent,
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
      payload: Schemas_ResetTokenVaultKeyMaterialRequest.mapFields(
        FxStruct_pick(["tokenVaultId"]),
      ),
    },
    input: Schemas_ResetTokenVaultKeyMaterialRequest,
    output: Schemas_ResetTokenVaultKeyMaterialResponseContent,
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
      params: Schemas_RotatePaymentConnectorCredentialsRequest.mapFields(
        FxStruct_pick(["paymentConnectorId", "paymentManagerId"]),
      ),
      payload: Schemas_RotatePaymentConnectorCredentialsRequest.mapFields(
        FxStruct_pick(["clientToken", "credentialsToRotate"]),
      ),
    },
    input: Schemas_RotatePaymentConnectorCredentialsRequest,
    output: Schemas_RotatePaymentConnectorCredentialsResponseContent,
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
      payload: Schemas_SetTokenVaultCMKRequest.mapFields(
        FxStruct_pick(["tokenVaultId", "kmsConfiguration"]),
      ),
    },
    input: Schemas_SetTokenVaultCMKRequest,
    output: Schemas_SetTokenVaultCMKResponseContent,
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
      params: Schemas_StartPolicyGenerationRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
      payload: Schemas_StartPolicyGenerationRequest.mapFields(
        FxStruct_pick(["resource", "clientToken", "name", "content"]),
      ),
    },
    input: Schemas_StartPolicyGenerationRequest,
    output: Schemas_StartPolicyGenerationResponseContent,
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
      params: Schemas_SubmitRegistryRecordForApprovalRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
    },
    input: Schemas_SubmitRegistryRecordForApprovalRequest,
    output: Schemas_SubmitRegistryRecordForApprovalResponseContent,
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
      params: Schemas_SynchronizeGatewayTargetsRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
      payload: Schemas_SynchronizeGatewayTargetsRequest.mapFields(
        FxStruct_pick(["targetIdList"]),
      ),
    },
    input: Schemas_SynchronizeGatewayTargetsRequest,
    output: Schemas_SynchronizeGatewayTargetsResponseContent,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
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
      params: Schemas_UpdateAgentRuntimeRequest.mapFields(
        FxStruct_pick(["agentRuntimeId"]),
      ),
      payload: Schemas_UpdateAgentRuntimeRequest.mapFields(
        FxStruct_pick([
          "networkConfiguration",
          "agentRuntimeArtifact",
          "clientToken",
          "authorizerConfiguration",
          "description",
          "requestHeaderConfiguration",
          "protocolConfiguration",
          "lifecycleConfiguration",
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
    input: Schemas_UpdateAgentRuntimeRequest,
    output: Schemas_UpdateAgentRuntimeResponseContent,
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
      params: Schemas_UpdateAgentRuntimeEndpointRequest.mapFields(
        FxStruct_pick(["endpointName", "agentRuntimeId"]),
      ),
      payload: Schemas_UpdateAgentRuntimeEndpointRequest.mapFields(
        FxStruct_pick(["clientToken", "description", "agentRuntimeVersion"]),
      ),
    },
    input: Schemas_UpdateAgentRuntimeEndpointRequest,
    output: Schemas_UpdateAgentRuntimeEndpointResponseContent,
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
      payload: Schemas_UpdateApiKeyCredentialProviderRequest.mapFields(
        FxStruct_pick([
          "apiKey",
          "apiKeySecretConfig",
          "apiKeySecretSource",
          "name",
        ]),
      ),
    },
    input: Schemas_UpdateApiKeyCredentialProviderRequest,
    output: Schemas_UpdateApiKeyCredentialProviderResponseContent,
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
      params: Schemas_UpdateCapacityProviderInput.mapFields(
        FxStruct_pick(["capacityProviderId"]),
      ),
      payload: Schemas_UpdateCapacityProviderInput.mapFields(
        FxStruct_pick(["clientToken", "description"]),
      ),
    },
    input: Schemas_UpdateCapacityProviderInput,
    output: Schemas_UpdateCapacityProviderResponseContent,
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
      params: Schemas_UpdateConfigurationBundleRequest.mapFields(
        FxStruct_pick(["bundleId"]),
      ),
      payload: Schemas_UpdateConfigurationBundleRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateConfigurationBundleRequest,
    output: Schemas_UpdateConfigurationBundleResponseContent,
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
      payload: Schemas_UpdateConsentPortalRequest.mapFields(
        FxStruct_pick([
          "idpConfig",
          "executionRoleArn",
          "consentPortalIdentifier",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateConsentPortalRequest,
    output: Schemas_UpdateConsentPortalResponseContent,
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
      params: Schemas_UpdateDatasetRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      payload: Schemas_UpdateDatasetRequest.mapFields(
        FxStruct_pick(["clientToken", "description"]),
      ),
    },
    input: Schemas_UpdateDatasetRequest,
    output: Schemas_UpdateDatasetResponseContent,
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
      params: Schemas_UpdateDatasetExamplesRequest.mapFields(
        FxStruct_pick(["datasetId"]),
      ),
      payload: Schemas_UpdateDatasetExamplesRequest.mapFields(
        FxStruct_pick(["examples", "clientToken"]),
      ),
    },
    input: Schemas_UpdateDatasetExamplesRequest,
    output: Schemas_UpdateDatasetExamplesResponseContent,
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
      params: Schemas_UpdateEvaluatorRequest.mapFields(
        FxStruct_pick(["evaluatorId"]),
      ),
      payload: Schemas_UpdateEvaluatorRequest.mapFields(
        FxStruct_pick([
          "level",
          "clientToken",
          "kmsKeyArn",
          "description",
          "evaluatorConfig",
        ]),
      ),
    },
    input: Schemas_UpdateEvaluatorRequest,
    output: Schemas_UpdateEvaluatorResponseContent,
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
      params: Schemas_UpdateGatewayRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier"]),
      ),
      payload: Schemas_UpdateGatewayRequest.mapFields(
        FxStruct_pick([
          "kmsKeyArn",
          "interceptorConfigurations",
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
    input: Schemas_UpdateGatewayRequest,
    output: Schemas_UpdateGatewayResponseContent,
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
      params: Schemas_UpdateGatewayRateLimitRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier", "rateLimitId"]),
      ),
      payload: Schemas_UpdateGatewayRateLimitRequest.mapFields(
        FxStruct_pick(["entries", "description"]),
      ),
    },
    input: Schemas_UpdateGatewayRateLimitRequest,
    output: Schemas_UpdateGatewayRateLimitResponseContent,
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
      params: Schemas_UpdateGatewayRuleRequest.mapFields(
        FxStruct_pick(["gatewayIdentifier", "ruleId"]),
      ),
      payload: Schemas_UpdateGatewayRuleRequest.mapFields(
        FxStruct_pick(["description", "priority", "conditions", "actions"]),
      ),
    },
    input: Schemas_UpdateGatewayRuleRequest,
    output: Schemas_UpdateGatewayRuleResponseContent,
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
      params: Schemas_UpdateGatewayTargetRequest.mapFields(
        FxStruct_pick(["targetId", "gatewayIdentifier"]),
      ),
      payload: Schemas_UpdateGatewayTargetRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateGatewayTargetRequest,
    output: Schemas_UpdateGatewayTargetResponseContent,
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
      params: Schemas_UpdateHarnessRequest.mapFields(
        FxStruct_pick(["harnessId"]),
      ),
      payload: Schemas_UpdateHarnessRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateHarnessRequest,
    output: Schemas_UpdateHarnessResponseContent,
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
      params: Schemas_UpdateHarnessEndpointRequest.mapFields(
        FxStruct_pick(["harnessId", "endpointName"]),
      ),
      payload: Schemas_UpdateHarnessEndpointRequest.mapFields(
        FxStruct_pick(["clientToken", "description", "targetVersion"]),
      ),
    },
    input: Schemas_UpdateHarnessEndpointRequest,
    output: Schemas_UpdateHarnessEndpointResponseContent,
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
      params: Schemas_UpdateMemoryInput.mapFields(FxStruct_pick(["memoryId"])),
      payload: Schemas_UpdateMemoryInput.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateMemoryInput,
    output: Schemas_UpdateMemoryResponseContent,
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
      payload: Schemas_UpdateOauth2CredentialProviderRequest.mapFields(
        FxStruct_pick([
          "credentialProviderVendor",
          "oauth2ProviderConfigInput",
          "name",
        ]),
      ),
    },
    input: Schemas_UpdateOauth2CredentialProviderRequest,
    output: Schemas_UpdateOauth2CredentialProviderResponseContent,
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
      params: Schemas_UpdateOnlineEvaluationConfigRequest.mapFields(
        FxStruct_pick(["onlineEvaluationConfigId"]),
      ),
      payload: Schemas_UpdateOnlineEvaluationConfigRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateOnlineEvaluationConfigRequest,
    output: Schemas_UpdateOnlineEvaluationConfigResponseContent,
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
      params: Schemas_UpdatePaymentConnectorRequest.mapFields(
        FxStruct_pick(["paymentConnectorId", "paymentManagerId"]),
      ),
      payload: Schemas_UpdatePaymentConnectorRequest.mapFields(
        FxStruct_pick([
          "credentialProviderConfigurations",
          "clientToken",
          "description",
          "type",
        ]),
      ),
    },
    input: Schemas_UpdatePaymentConnectorRequest,
    output: Schemas_UpdatePaymentConnectorResponseContent,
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
      payload: Schemas_UpdatePaymentCredentialProviderRequest.mapFields(
        FxStruct_pick([
          "credentialProviderVendor",
          "name",
          "providerConfigurationInput",
        ]),
      ),
    },
    input: Schemas_UpdatePaymentCredentialProviderRequest,
    output: Schemas_UpdatePaymentCredentialProviderResponseContent,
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
      params: Schemas_UpdatePaymentManagerRequest.mapFields(
        FxStruct_pick(["paymentManagerId"]),
      ),
      payload: Schemas_UpdatePaymentManagerRequest.mapFields(
        FxStruct_pick([
          "roleArn",
          "clientToken",
          "kmsKeyArn",
          "authorizerConfiguration",
          "description",
          "authorizerType",
        ]),
      ),
    },
    input: Schemas_UpdatePaymentManagerRequest,
    output: Schemas_UpdatePaymentManagerResponseContent,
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
      params: Schemas_UpdatePolicyRequest.mapFields(
        FxStruct_pick(["policyId", "policyEngineId"]),
      ),
      payload: Schemas_UpdatePolicyRequest.mapFields(
        FxStruct_pick([
          "description",
          "definition",
          "enforcementMode",
          "validationMode",
        ]),
      ),
    },
    input: Schemas_UpdatePolicyRequest,
    output: Schemas_UpdatePolicyResponseContent,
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
      params: Schemas_UpdatePolicyEngineRequest.mapFields(
        FxStruct_pick(["policyEngineId"]),
      ),
      payload: Schemas_UpdatePolicyEngineRequest.mapFields(
        FxStruct_pick(["description"]),
      ),
    },
    input: Schemas_UpdatePolicyEngineRequest,
    output: Schemas_UpdatePolicyEngineResponseContent,
    errors: [
      bedrockAgentCoreControlErrorAccessDeniedException,
      bedrockAgentCoreControlErrorConflictException,
      bedrockAgentCoreControlErrorInternalServerException,
      bedrockAgentCoreControlErrorResourceNotFoundException,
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
      params: Schemas_UpdateRegistryRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
      payload: Schemas_UpdateRegistryRequest.mapFields(
        FxStruct_pick([
          "name",
          "authorizerConfiguration",
          "description",
          "approvalConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateRegistryRequest,
    output: Schemas_UpdateRegistryResponseContent,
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
      params: Schemas_UpdateRegistryRecordRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
      payload: Schemas_UpdateRegistryRecordRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_UpdateRegistryRecordRequest,
    output: Schemas_UpdateRegistryRecordResponseContent,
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
      params: Schemas_UpdateRegistryRecordStatusRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
      payload: Schemas_UpdateRegistryRecordStatusRequest.mapFields(
        FxStruct_pick(["statusReason", "status"]),
      ),
    },
    input: Schemas_UpdateRegistryRecordStatusRequest,
    output: Schemas_UpdateRegistryRecordStatusResponseContent,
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
      payload: Schemas_UpdateWorkloadIdentityRequest.mapFields(
        FxStruct_pick(["name", "allowedResourceOauth2ReturnUrls"]),
      ),
    },
    input: Schemas_UpdateWorkloadIdentityRequest,
    output: Schemas_UpdateWorkloadIdentityResponseContent,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      addDatasetExamplesOperation(),
    ),
  );

/** Atomically creates or updates multiple rate limits for a gateway. The operation updates existing limits with matching keys and creates new limits for new keys. If the operation fails, the service applies no changes. Retry the request after resolving the issue. */
export const makeBatchPutGatewayRateLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      batchPutGatewayRateLimitsOperation(),
    ),
  );

/** Creates an Amazon Bedrock AgentCore Runtime. */
export const makeCreateAgentRuntime = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createAgentRuntimeOperation(),
    ),
  );

/** Creates an AgentCore Runtime endpoint. */
export const makeCreateAgentRuntimeEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createAgentRuntimeEndpointOperation(),
    ),
  );

/** Creates a new API key credential provider. */
export const makeCreateApiKeyCredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createApiKeyCredentialProviderOperation(),
    ),
  );

/** Creates a custom browser. */
export const makeCreateBrowser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createBrowserOperation()),
  );

/** Creates a browser profile in Amazon Bedrock AgentCore. A browser profile stores persistent browser data such as cookies, local storage, session storage, and browsing history that can be saved from browser sessions and reused in subsequent sessions. */
export const makeCreateBrowserProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createBrowserProfileOperation(),
    ),
  );

/** Creates a capacity provider. A capacity provider defines the Amazon EC2 infrastructure for AgentCore Runtime, including the operating system, allowed instance types, networking, and storage. It also specifies the IAM permissions that AgentCore uses to manage those instances. */
export const makeCreateCapacityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createCapacityProviderOperation(),
    ),
  );

/** Creates a custom code interpreter. */
export const makeCreateCodeInterpreter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createCodeInterpreterOperation(),
    ),
  );

/** Creates a new configuration bundle resource. A configuration bundle stores versioned component configurations for agent evaluation workflows. */
export const makeCreateConfigurationBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createConfigurationBundleOperation(),
    ),
  );

/** Creates a new consent portal. */
export const makeCreateConsentPortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createConsentPortalOperation(),
    ),
  );

/** Creates a new dataset resource asynchronously. Returns immediately with status CREATING. Poll GetDataset until status transitions to ACTIVE or CREATE_FAILED. */
export const makeCreateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createDatasetOperation()),
  );

/** Publishes the current DRAFT as a new numbered version. The DRAFT is preserved and remains editable after publishing. Returns immediately with status UPDATING. Poll GetDataset until status transitions to ACTIVE or UPDATE_FAILED. */
export const makeCreateDatasetVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createDatasetVersionOperation(),
    ),
  );

/** Creates a custom evaluator for agent quality assessment. Custom evaluators can use either LLM-as-a-Judge configurations with user-defined prompts, rating scales, and model settings, or code-based configurations with customer-managed Lambda functions to evaluate agent performance at tool call, trace, or session levels. */
export const makeCreateEvaluator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createEvaluatorOperation(),
    ),
  );

/** Creates a gateway for Amazon Bedrock Agent. A gateway serves as an integration point between your agent and external services. */
export const makeCreateGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createGatewayOperation()),
  );

/** Creates a rate limit for a gateway. Rate limits define throttling rules for each dimension that control request rates, token consumption rates, and concurrent connections through the gateway. */
export const makeCreateGatewayRateLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createGatewayRateLimitOperation(),
    ),
  );

/** Creates a rule for a gateway. Rules define conditions and actions that control how requests are routed and processed through the gateway, including principal-based access control and path-based routing. */
export const makeCreateGatewayRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createGatewayRuleOperation(),
    ),
  );

/** Creates a target for a gateway. A target defines an endpoint that the gateway can connect to. */
export const makeCreateGatewayTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createGatewayTargetOperation(),
    ),
  );

/** Operation to create a harness. */
export const makeCreateHarness = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createHarnessOperation()),
  );

/** Operation to create a harness endpoint. */
export const makeCreateHarnessEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createHarnessEndpointOperation(),
    ),
  );

/** Creates a new Amazon Bedrock AgentCore Memory resource. */
export const makeCreateMemory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createMemoryOperation()),
  );

/** Creates a new OAuth2 credential provider. */
export const makeCreateOauth2CredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createOauth2CredentialProviderOperation(),
    ),
  );

/** Creates an online evaluation configuration for continuous monitoring of agent performance. Online evaluation automatically samples live traffic from CloudWatch logs at specified rates and applies evaluators to assess agent quality in production. */
export const makeCreateOnlineEvaluationConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createOnlineEvaluationConfigOperation(),
    ),
  );

/** Creates a new payment connector for a payment manager. A payment connector integrates with a supported payment provider to enable payment processing capabilities. */
export const makeCreatePaymentConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createPaymentConnectorOperation(),
    ),
  );

/** Creates a new payment credential provider for storing authentication credentials used by payment connectors to communicate with external payment providers. */
export const makeCreatePaymentCredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createPaymentCredentialProviderOperation(),
    ),
  );

/** Creates a new payment manager in your Amazon Web Services account. A payment manager serves as the top-level resource for managing payment processing capabilities, including payment connectors that integrate with supported payment providers. */
export const makeCreatePaymentManager = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createPaymentManagerOperation(),
    ),
  );

/** Creates a policy within the AgentCore Policy system. Policies provide real-time, deterministic control over agentic interactions with AgentCore Gateway. Using Cedar or Dogwood, you can define fine-grained policies that specify which interactions with Gateway tools are permitted based on input parameters and OAuth claims, ensuring agents operate within defined boundaries and business rules. The policy is validated during creation against the Cedar schema generated from the Gateway's tools' input schemas, which defines the available tools, their parameters, and expected data types. This is an asynchronous operation. Use the GetPolicy operation to poll the status field to track completion. */
export const makeCreatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(createPolicyOperation()),
  );

/** Creates a new policy engine within the AgentCore Policy system. A policy engine is a collection of policies that evaluates and authorizes agent tool calls. When associated with Gateways (each Gateway can be associated with at most one policy engine, but multiple Gateways can be associated with the same engine), the policy engine intercepts all agent requests and determines whether to allow or deny each action based on the defined policies. This is an asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track completion. */
export const makeCreatePolicyEngine = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createPolicyEngineOperation(),
    ),
  );

/** Creates a new registry in your Amazon Web Services account. A registry serves as a centralized catalog for organizing and managing registry records, including MCP servers, A2A agents, agent skills, and custom resource types. */
export const makeCreateRegistry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createRegistryOperation(),
    ),
  );

/** Creates a new registry record within the specified registry. A registry record represents an individual AI resource's metadata in the registry. This could be an MCP server (and associated tools), A2A agent, agent skill, or a custom resource with a custom schema. */
export const makeCreateRegistryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createRegistryRecordOperation(),
    ),
  );

/** Creates a new workload identity. */
export const makeCreateWorkloadIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      createWorkloadIdentityOperation(),
    ),
  );

/** Deletes an Amazon Bedrock AgentCore Runtime, or a single version of an AgentCore Runtime when you provide the version qualifier. */
export const makeDeleteAgentRuntime = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteAgentRuntimeOperation(),
    ),
  );

/** Deletes an AgentCore Runtime endpoint. */
export const makeDeleteAgentRuntimeEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteAgentRuntimeEndpointOperation(),
    ),
  );

/** Deletes an API key credential provider. Success means AWS accepted the request. */
export const makeDeleteApiKeyCredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteApiKeyCredentialProviderOperation(),
    ),
  );

/** Deletes a custom browser. */
export const makeDeleteBrowser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteBrowserOperation()),
  );

/** Deletes a browser profile. */
export const makeDeleteBrowserProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteBrowserProfileOperation(),
    ),
  );

/** Deletes a capacity provider. Before you delete a capacity provider, disassociate all agent runtimes and runtime versions that reference it. If any references remain, the operation fails. */
export const makeDeleteCapacityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteCapacityProviderOperation(),
    ),
  );

/** Deletes a custom code interpreter. */
export const makeDeleteCodeInterpreter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteCodeInterpreterOperation(),
    ),
  );

/** Deletes a configuration bundle and all of its versions. */
export const makeDeleteConfigurationBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteConfigurationBundleOperation(),
    ),
  );

/** Deletes a consent portal. Success means AWS accepted the request. */
export const makeDeleteConsentPortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteConsentPortalOperation(),
    ),
  );

/** Deletes a dataset version or an entire dataset asynchronously. If datasetVersion is absent, deletes all versions and the dataset record itself. If provided, deletes only that specific version. */
export const makeDeleteDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteDatasetOperation()),
  );

/** Deletes specific examples by ID from DRAFT. All example IDs are validated before any deletes occur. If any ID does not exist in DRAFT, the entire batch is rejected (all-or-nothing semantics). */
export const makeDeleteDatasetExamples = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteDatasetExamplesOperation(),
    ),
  );

/** Deletes a custom evaluator. Builtin evaluators cannot be deleted. The evaluator must not be referenced by any active online evaluation configurations. */
export const makeDeleteEvaluator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteEvaluatorOperation(),
    ),
  );

/** Deletes a gateway. */
export const makeDeleteGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteGatewayOperation()),
  );

/** Deletes a gateway rate limit. */
export const makeDeleteGatewayRateLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteGatewayRateLimitOperation(),
    ),
  );

/** Deletes a gateway rule. */
export const makeDeleteGatewayRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteGatewayRuleOperation(),
    ),
  );

/** Deletes a gateway target. */
export const makeDeleteGatewayTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteGatewayTargetOperation(),
    ),
  );

/** Operation to delete a Harness. */
export const makeDeleteHarness = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteHarnessOperation()),
  );

/** Operation to delete a harness endpoint. */
export const makeDeleteHarnessEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteHarnessEndpointOperation(),
    ),
  );

/** Deletes an Amazon Bedrock AgentCore Memory resource. When you delete a memory resource, it is permanently removed. */
export const makeDeleteMemory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deleteMemoryOperation()),
  );

/** Deletes an OAuth2 credential provider. Success means AWS accepted the request. */
export const makeDeleteOauth2CredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteOauth2CredentialProviderOperation(),
    ),
  );

/** Deletes an online evaluation configuration and stops any ongoing evaluation processes associated with it. */
export const makeDeleteOnlineEvaluationConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteOnlineEvaluationConfigOperation(),
    ),
  );

/** Deletes a payment connector. */
export const makeDeletePaymentConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deletePaymentConnectorOperation(),
    ),
  );

/** Deletes a payment credential provider and its associated stored credentials. Success means AWS accepted the request. */
export const makeDeletePaymentCredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deletePaymentCredentialProviderOperation(),
    ),
  );

/** Deletes a payment manager. All payment connectors associated with the payment manager must be deleted before the payment manager can be deleted. This operation initiates the deletion process asynchronously. */
export const makeDeletePaymentManager = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deletePaymentManagerOperation(),
    ),
  );

/** Deletes an existing policy from the AgentCore Policy system. Once deleted, the policy can no longer be used for agent behavior control and all references to it become invalid. This is an asynchronous operation. Use the GetPolicy operation to poll the status field to track completion. */
export const makeDeletePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(deletePolicyOperation()),
  );

/** Deletes an existing policy engine from the AgentCore Policy system. The policy engine must not have any associated policies before deletion. Once deleted, the policy engine and all its configurations become unavailable for policy management and evaluation. This is an asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track completion. */
export const makeDeletePolicyEngine = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deletePolicyEngineOperation(),
    ),
  );

/** Deletes a registry. The registry must contain zero records before it can be deleted. This operation initiates the deletion process asynchronously. */
export const makeDeleteRegistry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteRegistryOperation(),
    ),
  );

/** Deletes a registry record. The record's status transitions to DELETING and the record is removed asynchronously. Success means AWS accepted the request. */
export const makeDeleteRegistryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteRegistryRecordOperation(),
    ),
  );

/** Deletes the resource-based policy for a specified resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Deletes a workload identity. Success means AWS accepted the request. */
export const makeDeleteWorkloadIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      deleteWorkloadIdentityOperation(),
    ),
  );

/** Gets an Amazon Bedrock AgentCore Runtime. */
export const makeGetAgentRuntime = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getAgentRuntimeOperation(),
    ),
  );

/** Gets information about an Amazon Secure AgentEndpoint. */
export const makeGetAgentRuntimeEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getAgentRuntimeEndpointOperation(),
    ),
  );

/** Retrieves information about an API key credential provider. */
export const makeGetApiKeyCredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getApiKeyCredentialProviderOperation(),
    ),
  );

/** Gets information about a custom browser. */
export const makeGetBrowser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getBrowserOperation()),
  );

/** Gets information about a browser profile. */
export const makeGetBrowserProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getBrowserProfileOperation(),
    ),
  );

/** Retrieves information about a capacity provider, including its status, permissions configuration, and compute configuration. */
export const makeGetCapacityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getCapacityProviderOperation(),
    ),
  );

/** Gets information about a custom code interpreter. */
export const makeGetCodeInterpreter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getCodeInterpreterOperation(),
    ),
  );

/** Gets the latest version of a configuration bundle. By default, returns the latest version on the mainline branch. Use GetConfigurationBundleVersion to retrieve a specific historical version. */
export const makeGetConfigurationBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getConfigurationBundleOperation(),
    ),
  );

/** Gets a specific version of a configuration bundle by its version identifier. */
export const makeGetConfigurationBundleVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getConfigurationBundleVersionOperation(),
    ),
  );

/** Retrieves information about a consent portal. */
export const makeGetConsentPortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getConsentPortalOperation(),
    ),
  );

/** Retrieves dataset metadata. Use the datasetVersion query parameter to retrieve a specific version's metadata. If absent, defaults to DRAFT. For paginated example content, use ListDatasetExamples. */
export const makeGetDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getDatasetOperation()),
  );

/** Retrieves detailed information about an evaluator, including its configuration, status, and metadata. Works with both built-in and custom evaluators. */
export const makeGetEvaluator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getEvaluatorOperation()),
  );

/** Retrieves information about a specific Gateway. */
export const makeGetGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getGatewayOperation()),
  );

/** Retrieves information about a gateway rate limit. */
export const makeGetGatewayRateLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getGatewayRateLimitOperation(),
    ),
  );

/** Retrieves detailed information about a specific gateway rule. */
export const makeGetGatewayRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getGatewayRuleOperation(),
    ),
  );

/** Retrieves information about a specific gateway target. */
export const makeGetGatewayTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getGatewayTargetOperation(),
    ),
  );

/** Operation to get a single harness. */
export const makeGetHarness = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getHarnessOperation()),
  );

/** Operation to get a single harness endpoint. */
export const makeGetHarnessEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getHarnessEndpointOperation(),
    ),
  );

/** Retrieve an existing Amazon Bedrock AgentCore Memory resource. */
export const makeGetMemory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getMemoryOperation()),
  );

/** Retrieves information about an OAuth2 credential provider. */
export const makeGetOauth2CredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getOauth2CredentialProviderOperation(),
    ),
  );

/** Retrieves detailed information about an online evaluation configuration, including its rules, data sources, evaluators, and execution status. */
export const makeGetOnlineEvaluationConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getOnlineEvaluationConfigOperation(),
    ),
  );

/** Retrieves information about a specific payment connector. */
export const makeGetPaymentConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPaymentConnectorOperation(),
    ),
  );

/** Retrieves information about a specific payment credential provider. */
export const makeGetPaymentCredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPaymentCredentialProviderOperation(),
    ),
  );

/** Retrieves information about a specific payment manager. */
export const makeGetPaymentManager = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPaymentManagerOperation(),
    ),
  );

/** Retrieves detailed information about a specific policy within the AgentCore Policy system. This operation returns the complete policy definition, metadata, and current status, allowing administrators to review and manage policy configurations. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getPolicyOperation()),
  );

/** Retrieves detailed information about a specific policy engine within the AgentCore Policy system. This operation returns the complete policy engine configuration, metadata, and current status, allowing administrators to review and manage policy engine settings. */
export const makeGetPolicyEngine = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicyEngineOperation(),
    ),
  );

/** Retrieves a metadata-only summary of a specific policy engine without decrypting customer content. This lightweight read operation returns resource identifiers, status, timestamps, and the encryption key ARN, but does not include the description or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. */
export const makeGetPolicyEngineSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicyEngineSummaryOperation(),
    ),
  );

/** Retrieves information about a policy generation request within the AgentCore Policy system. Policy generation converts natural language descriptions into Dogwood policy statements using AI-powered translation, enabling non-technical users to create policies. */
export const makeGetPolicyGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicyGenerationOperation(),
    ),
  );

/** Retrieves a metadata-only summary of a specific policy generation request without decrypting customer content. This lightweight read operation returns resource identifiers, status, timestamps, and findings, but does not include status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. */
export const makeGetPolicyGenerationSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicyGenerationSummaryOperation(),
    ),
  );

/** Retrieves a metadata-only summary of a specific policy without decrypting customer content. This lightweight read operation returns resource identifiers, status, and timestamps, but does not include the policy definition, description, or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. */
export const makeGetPolicySummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getPolicySummaryOperation(),
    ),
  );

/** Retrieves information about a specific registry. */
export const makeGetRegistry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getRegistryOperation()),
  );

/** Retrieves information about a specific registry record. */
export const makeGetRegistryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getRegistryRecordOperation(),
    ),
  );

/** Retrieves the resource-based policy for a specified resource. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getResourcePolicyOperation(),
    ),
  );

/** Retrieves information about a token vault. */
export const makeGetTokenVault = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(getTokenVaultOperation()),
  );

/** Retrieves information about a workload identity. */
export const makeGetWorkloadIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      getWorkloadIdentityOperation(),
    ),
  );

/** Lists all endpoints for a specific Amazon Secure Agent. This call returns one page. Use listAgentRuntimeEndpointsPages to read subsequent pages. */
export const makeListAgentRuntimeEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listAgentRuntimeEndpointsOperation(),
    ),
  );

/** Lists all versions of a specific Amazon Secure Agent. This call returns one page. Use listAgentRuntimeVersionsPages to read subsequent pages. */
export const makeListAgentRuntimeVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listAgentRuntimeVersionsOperation(),
    ),
  );

/** Lists the agent runtime versions that are associated with a capacity provider. Use this operation to identify the runtimes you must disassociate before you can delete the capacity provider. Results are paginated; use the nextToken parameter to retrieve additional results. This call returns one page. Use listAgentRuntimeVersionsByCapacityProviderPages to read subsequent pages. */
export const makeListAgentRuntimeVersionsByCapacityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listAgentRuntimeVersionsByCapacityProviderOperation(),
    ),
  );

/** Lists all Amazon Secure Agents in your account. This call returns one page. Use listAgentRuntimesPages to read subsequent pages. */
export const makeListAgentRuntimes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listAgentRuntimesOperation(),
    ),
  );

/** Lists all API key credential providers in your account. This call returns one page. Use listApiKeyCredentialProvidersPages to read subsequent pages. */
export const makeListApiKeyCredentialProviders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listApiKeyCredentialProvidersOperation(),
    ),
  );

/** Lists all browser profiles in your account. This call returns one page. Use listBrowserProfilesPages to read subsequent pages. */
export const makeListBrowserProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listBrowserProfilesOperation(),
    ),
  );

/** Lists all custom browsers in your account. This call returns one page. Use listBrowsersPages to read subsequent pages. */
export const makeListBrowsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listBrowsersOperation()),
  );

/** Lists the capacity providers in your account and returns summary information for each one. To retrieve the full configuration for a specific capacity provider, use GetCapacityProvider. Results are paginated; use the nextToken parameter to retrieve additional results. This call returns one page. Use listCapacityProvidersPages to read subsequent pages. */
export const makeListCapacityProviders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listCapacityProvidersOperation(),
    ),
  );

/** Lists all custom code interpreters in your account. This call returns one page. Use listCodeInterpretersPages to read subsequent pages. */
export const makeListCodeInterpreters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listCodeInterpretersOperation(),
    ),
  );

/** Lists all versions of a configuration bundle, with optional filtering by branch name or creation source. This call returns one page. Use listConfigurationBundleVersionsPages to read subsequent pages. */
export const makeListConfigurationBundleVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listConfigurationBundleVersionsOperation(),
    ),
  );

/** Lists all configuration bundles in the account. This call returns one page. Use listConfigurationBundlesPages to read subsequent pages. */
export const makeListConfigurationBundles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listConfigurationBundlesOperation(),
    ),
  );

/** Lists all of the consent portals in your account. This call returns one page. Use listConsentPortalsPages to read subsequent pages. */
export const makeListConsentPortals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listConsentPortalsOperation(),
    ),
  );

/** Returns paginated examples from the dataset. The server embeds the resolved version in the pagination token. Once pagination begins, all subsequent pages are pinned to that version regardless of concurrent mutations. This call returns one page. Use listDatasetExamplesPages to read subsequent pages. */
export const makeListDatasetExamples = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listDatasetExamplesOperation(),
    ),
  );

/** Lists all published versions of a dataset, sorted by version number descending (newest first). Does not include the DRAFT working copy. This call returns one page. Use listDatasetVersionsPages to read subsequent pages. */
export const makeListDatasetVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listDatasetVersionsOperation(),
    ),
  );

/** Lists all datasets in the caller's account, paginated. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listDatasetsOperation()),
  );

/** Lists all available evaluators, including both builtin evaluators provided by the service and custom evaluators created by the user. This call returns one page. Use listEvaluatorsPages to read subsequent pages. */
export const makeListEvaluators = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listEvaluatorsOperation(),
    ),
  );

/** Lists all rate limits for a gateway. Results are paginated. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listGatewayRateLimitsPages to read subsequent pages. */
export const makeListGatewayRateLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listGatewayRateLimitsOperation(),
    ),
  );

/** Lists all rules for a gateway. This call returns one page. Use listGatewayRulesPages to read subsequent pages. */
export const makeListGatewayRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listGatewayRulesOperation(),
    ),
  );

/** Lists all targets for a specific gateway. This call returns one page. Use listGatewayTargetsPages to read subsequent pages. */
export const makeListGatewayTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listGatewayTargetsOperation(),
    ),
  );

/** Lists all gateways in the account. This call returns one page. Use listGatewaysPages to read subsequent pages. */
export const makeListGateways = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listGatewaysOperation()),
  );

/** Operation to list the endpoints of a harness. This call returns one page. Use listHarnessEndpointsPages to read subsequent pages. */
export const makeListHarnessEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listHarnessEndpointsOperation(),
    ),
  );

/** Operation to list the versions of a Harness. This call returns one page. Use listHarnessVersionsPages to read subsequent pages. */
export const makeListHarnessVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listHarnessVersionsOperation(),
    ),
  );

/** Operation to list harnesses. This call returns one page. Use listHarnessesPages to read subsequent pages. */
export const makeListHarnesses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listHarnessesOperation()),
  );

/** Lists the available Amazon Bedrock AgentCore Memory resources in the current Amazon Web Services Region. This call returns one page. Use listMemoriesPages to read subsequent pages. */
export const makeListMemories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listMemoriesOperation()),
  );

/** Lists all OAuth2 credential providers in your account. This call returns one page. Use listOauth2CredentialProvidersPages to read subsequent pages. */
export const makeListOauth2CredentialProviders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listOauth2CredentialProvidersOperation(),
    ),
  );

/** Lists all online evaluation configurations in the account, providing summary information about each configuration's status and settings. This call returns one page. Use listOnlineEvaluationConfigsPages to read subsequent pages. */
export const makeListOnlineEvaluationConfigs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listOnlineEvaluationConfigsOperation(),
    ),
  );

/** Lists all payment connectors for a specified payment manager. This call returns one page. Use listPaymentConnectorsPages to read subsequent pages. */
export const makeListPaymentConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPaymentConnectorsOperation(),
    ),
  );

/** Lists all payment credential providers in the account. This call returns one page. Use listPaymentCredentialProvidersPages to read subsequent pages. */
export const makeListPaymentCredentialProviders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPaymentCredentialProvidersOperation(),
    ),
  );

/** Lists all payment managers in the account. This call returns one page. Use listPaymentManagersPages to read subsequent pages. */
export const makeListPaymentManagers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPaymentManagersOperation(),
    ),
  );

/** Retrieves a list of policies within the AgentCore Policy engine. This operation supports pagination and filtering to help administrators manage and discover policies across policy engines. Results can be filtered by policy engine or resource associations. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(listPoliciesOperation()),
  );

/** Retrieves a paginated list of metadata-only policy engine summaries without decrypting customer content. This lightweight read operation returns resource identifiers, status, and timestamps for each policy engine, but does not include descriptions or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. This call returns one page. Use listPolicyEngineSummariesPages to read subsequent pages. */
export const makeListPolicyEngineSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyEngineSummariesOperation(),
    ),
  );

/** Retrieves a list of policy engines within the AgentCore Policy system. This operation supports pagination to help administrators discover and manage policy engines across their account. Each policy engine serves as a container for related policies. This call returns one page. Use listPolicyEnginesPages to read subsequent pages. */
export const makeListPolicyEngines = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyEnginesOperation(),
    ),
  );

/** Retrieves a list of generated policy assets from a policy generation request within the AgentCore Policy system. This operation returns the actual Dogwood policies and related artifacts produced by the AI-powered policy generation process, allowing users to review and select from multiple generated policy options. This call returns one page. Use listPolicyGenerationAssetsPages to read subsequent pages. */
export const makeListPolicyGenerationAssets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyGenerationAssetsOperation(),
    ),
  );

/** Retrieves a paginated list of metadata-only policy generation summaries within a policy engine without decrypting customer content. This lightweight read operation returns resource identifiers, status, timestamps, and findings for each policy generation, but does not include status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. This call returns one page. Use listPolicyGenerationSummariesPages to read subsequent pages. */
export const makeListPolicyGenerationSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyGenerationSummariesOperation(),
    ),
  );

/** Retrieves a list of policy generation requests within the AgentCore Policy system. This operation supports pagination and filtering to help track and manage AI-powered policy generation operations. This call returns one page. Use listPolicyGenerationsPages to read subsequent pages. */
export const makeListPolicyGenerations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicyGenerationsOperation(),
    ),
  );

/** Retrieves a paginated list of metadata-only policy summaries within a policy engine without decrypting customer content. This lightweight read operation returns resource identifiers, status, and timestamps for each policy, but does not include policy definitions, descriptions, or status reasons. Because this operation does not require access to the customer's KMS key, it is suitable for resource discovery, inventory, and integration scenarios where only metadata is needed. This call returns one page. Use listPolicySummariesPages to read subsequent pages. */
export const makeListPolicySummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listPolicySummariesOperation(),
    ),
  );

/** Lists all registries in the account. You can optionally filter results by status using the status parameter, or by authorizer type using the authorizerType parameter. This call returns one page. Use listRegistriesPages to read subsequent pages. */
export const makeListRegistries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listRegistriesOperation(),
    ),
  );

/** Lists registry records within a registry. You can optionally filter results using the name, status, and descriptorType parameters. When multiple filters are specified, they are combined using AND logic. This call returns one page. Use listRegistryRecordsPages to read subsequent pages. */
export const makeListRegistryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listRegistryRecordsOperation(),
    ),
  );

/** Lists the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listTagsForResourceOperation(),
    ),
  );

/** Lists all workload identities in your account. This call returns one page. Use listWorkloadIdentitiesPages to read subsequent pages. */
export const makeListWorkloadIdentities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      listWorkloadIdentitiesOperation(),
    ),
  );

/** Creates or updates a resource-based policy for a resource with the specified resourceArn. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      putResourcePolicyOperation(),
    ),
  );

/** Resets the key material for a token vault whose customer managed KMS key has been deleted, and re-encrypts the token vault with an Amazon Web Services managed key so that you can use the token vault again. */
export const makeResetTokenVaultKeyMaterial = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      resetTokenVaultKeyMaterialOperation(),
    ),
  );

/** Replaces the service-managed credentials of a payment connector with newly issued credentials. */
export const makeRotatePaymentConnectorCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      rotatePaymentConnectorCredentialsOperation(),
    ),
  );

/** Sets the customer master key (CMK) for a token vault. */
export const makeSetTokenVaultCMK = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      setTokenVaultCMKOperation(),
    ),
  );

/** Initiates the AI-powered generation of Dogwood policies from natural language descriptions within the AgentCore Policy system. This feature enables both technical and non-technical users to create policies by describing their authorization requirements in plain English, which is then automatically translated into formal Dogwood policy statements. The generation process analyzes the natural language input along with the Gateway's tool context to produce validated policy options. Generated policy assets are automatically deleted after 7 days, so you should review and create policies from the generated assets within this timeframe. Once created, policies are permanent and not subject to this expiration. Generated policies should be reviewed and tested in log-only mode before deploying to production. Use this when you want to describe policy intent naturally rather than learning Dogwood syntax, though generated policies may require refinement for complex scenarios. */
export const makeStartPolicyGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      startPolicyGenerationOperation(),
    ),
  );

/** Submits a registry record for approval. This transitions the record from DRAFT status to PENDING_APPROVAL status. If the registry has auto-approval enabled, the record is automatically approved. */
export const makeSubmitRegistryRecordForApproval = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      submitRegistryRecordForApprovalOperation(),
    ),
  );

/** Synchronizes the gateway targets by fetching the latest tool definitions from the target endpoints. */
export const makeSynchronizeGatewayTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      synchronizeGatewayTargetsOperation(),
    ),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(untagResourceOperation()),
  );

/** Updates an existing Amazon Secure Agent. */
export const makeUpdateAgentRuntime = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateAgentRuntimeOperation(),
    ),
  );

/** Updates an existing Amazon Bedrock AgentCore Runtime endpoint. */
export const makeUpdateAgentRuntimeEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateAgentRuntimeEndpointOperation(),
    ),
  );

/** Updates an existing API key credential provider. */
export const makeUpdateApiKeyCredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateApiKeyCredentialProviderOperation(),
    ),
  );

/** Updates a capacity provider. Only the description can be changed. To change other configuration, such as instance types, networking, or storage, create a new capacity provider. */
export const makeUpdateCapacityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateCapacityProviderOperation(),
    ),
  );

/** Updates a configuration bundle by creating a new version with the specified changes. Each update creates a new version in the version history. */
export const makeUpdateConfigurationBundle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateConfigurationBundleOperation(),
    ),
  );

/** Updates an existing consent portal. */
export const makeUpdateConsentPortal = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateConsentPortalOperation(),
    ),
  );

/** Updates a dataset's metadata. Synchronous operation. Only provided fields are updated; omitted fields remain unchanged. To modify dataset content, use AddDatasetExamples, UpdateDatasetExamples, or DeleteDatasetExamples. */
export const makeUpdateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updateDatasetOperation()),
  );

/** Updates multiple existing examples in-place on DRAFT. All examples are validated against the dataset's schema type before any writes occur. If any example fails validation, the entire batch is rejected (all-or-nothing semantics). */
export const makeUpdateDatasetExamples = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateDatasetExamplesOperation(),
    ),
  );

/** Updates a custom evaluator's configuration, description, or evaluation level. Built-in evaluators cannot be updated. The evaluator must not be locked for modification. */
export const makeUpdateEvaluator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateEvaluatorOperation(),
    ),
  );

/** Updates an existing gateway. */
export const makeUpdateGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updateGatewayOperation()),
  );

/** Updates the entries of a gateway rate limit. The dimension keys are immutable after creation. */
export const makeUpdateGatewayRateLimit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateGatewayRateLimitOperation(),
    ),
  );

/** Updates a gateway rule's priority, conditions, actions, or description. */
export const makeUpdateGatewayRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateGatewayRuleOperation(),
    ),
  );

/** Updates an existing gateway target. */
export const makeUpdateGatewayTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateGatewayTargetOperation(),
    ),
  );

/** Operation to update a harness. */
export const makeUpdateHarness = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updateHarnessOperation()),
  );

/** Operation to update a harness endpoint. */
export const makeUpdateHarnessEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateHarnessEndpointOperation(),
    ),
  );

/** Update an Amazon Bedrock AgentCore Memory resource memory. */
export const makeUpdateMemory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updateMemoryOperation()),
  );

/** Updates an existing OAuth2 credential provider. */
export const makeUpdateOauth2CredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateOauth2CredentialProviderOperation(),
    ),
  );

/** Updates an online evaluation configuration's settings, including rules, data sources, evaluators, and execution status. Changes take effect immediately for ongoing evaluations. */
export const makeUpdateOnlineEvaluationConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateOnlineEvaluationConfigOperation(),
    ),
  );

/** Updates an existing payment connector. This operation uses PATCH semantics, so you only need to specify the fields you want to change. */
export const makeUpdatePaymentConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updatePaymentConnectorOperation(),
    ),
  );

/** Updates an existing payment credential provider with new authentication credentials. */
export const makeUpdatePaymentCredentialProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updatePaymentCredentialProviderOperation(),
    ),
  );

/** Updates an existing payment manager. This operation uses PATCH semantics, so you only need to specify the fields you want to change. */
export const makeUpdatePaymentManager = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updatePaymentManagerOperation(),
    ),
  );

/** Updates an existing policy within the AgentCore Policy system. This operation allows modification of the policy description and definition while maintaining the policy's identity. The updated policy is validated against the Cedar schema before being applied. This is an asynchronous operation. Use the GetPolicy operation to poll the status field to track completion. */
export const makeUpdatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(updatePolicyOperation()),
  );

/** Updates an existing policy engine within the AgentCore Policy system. This operation allows modification of the policy engine description while maintaining its identity. This is an asynchronous operation. Use the GetPolicyEngine operation to poll the status field to track completion. */
export const makeUpdatePolicyEngine = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updatePolicyEngineOperation(),
    ),
  );

/** Updates an existing registry. This operation uses PATCH semantics, so you only need to specify the fields you want to change. */
export const makeUpdateRegistry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateRegistryOperation(),
    ),
  );

/** Updates an existing registry record. This operation uses PATCH semantics, so you only need to specify the fields you want to change. The update is processed asynchronously and returns HTTP 202 Accepted. */
export const makeUpdateRegistryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateRegistryRecordOperation(),
    ),
  );

/** Updates the status of a registry record. Use this operation to approve, reject, or deprecate a registry record. */
export const makeUpdateRegistryRecordStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateRegistryRecordStatusOperation(),
    ),
  );

/** Updates an existing workload identity. */
export const makeUpdateWorkloadIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockAgentCoreControlService)(
      updateWorkloadIdentityOperation(),
    ),
  );

/** The makeBedrockAgentCoreControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockAgentCoreControlClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bedrockAgentCoreControlService);
    const bindOperationPages = aws.bindOperationPages(
      bedrockAgentCoreControlService,
    );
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
      /** Returns paginated examples from the dataset. The server embeds the resolved version in the pagination token. Once pagination begins, all subsequent pages are pinned to that version regardless of concurrent mutations. This call returns one page. Use listDatasetExamplesPages to read subsequent pages. */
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
