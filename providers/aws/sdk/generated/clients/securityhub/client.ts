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
  AcceptAdministratorInvitationRequest as Schemas_AcceptAdministratorInvitationRequest,
  AcceptInvitationRequest as Schemas_AcceptInvitationRequest,
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchDeleteAutomationRulesRequest as Schemas_BatchDeleteAutomationRulesRequest,
  BatchDeleteAutomationRulesResponseContent as Schemas_BatchDeleteAutomationRulesResponseContent,
  BatchDisableStandardsRequest as Schemas_BatchDisableStandardsRequest,
  BatchDisableStandardsResponseContent as Schemas_BatchDisableStandardsResponseContent,
  BatchEnableStandardsRequest as Schemas_BatchEnableStandardsRequest,
  BatchEnableStandardsResponseContent as Schemas_BatchEnableStandardsResponseContent,
  BatchGetAutomationRulesRequest as Schemas_BatchGetAutomationRulesRequest,
  BatchGetAutomationRulesResponseContent as Schemas_BatchGetAutomationRulesResponseContent,
  BatchGetConfigurationPolicyAssociationsRequest as Schemas_BatchGetConfigurationPolicyAssociationsRequest,
  BatchGetConfigurationPolicyAssociationsResponseContent as Schemas_BatchGetConfigurationPolicyAssociationsResponseContent,
  BatchGetSecurityControlsRequest as Schemas_BatchGetSecurityControlsRequest,
  BatchGetSecurityControlsResponseContent as Schemas_BatchGetSecurityControlsResponseContent,
  BatchGetStandardsControlAssociationsRequest as Schemas_BatchGetStandardsControlAssociationsRequest,
  BatchGetStandardsControlAssociationsResponseContent as Schemas_BatchGetStandardsControlAssociationsResponseContent,
  BatchImportFindingsRequest as Schemas_BatchImportFindingsRequest,
  BatchImportFindingsResponseContent as Schemas_BatchImportFindingsResponseContent,
  BatchUpdateAutomationRulesRequest as Schemas_BatchUpdateAutomationRulesRequest,
  BatchUpdateAutomationRulesResponseContent as Schemas_BatchUpdateAutomationRulesResponseContent,
  BatchUpdateFindingsRequest as Schemas_BatchUpdateFindingsRequest,
  BatchUpdateFindingsResponseContent as Schemas_BatchUpdateFindingsResponseContent,
  BatchUpdateFindingsV2Request as Schemas_BatchUpdateFindingsV2Request,
  BatchUpdateFindingsV2ResponseContent as Schemas_BatchUpdateFindingsV2ResponseContent,
  BatchUpdateStandardsControlAssociationsRequest as Schemas_BatchUpdateStandardsControlAssociationsRequest,
  BatchUpdateStandardsControlAssociationsResponseContent as Schemas_BatchUpdateStandardsControlAssociationsResponseContent,
  CancelExportJobV2Request as Schemas_CancelExportJobV2Request,
  CancelExportJobV2ResponseContent as Schemas_CancelExportJobV2ResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateActionTargetRequest as Schemas_CreateActionTargetRequest,
  CreateActionTargetResponseContent as Schemas_CreateActionTargetResponseContent,
  CreateAggregatorV2Request as Schemas_CreateAggregatorV2Request,
  CreateAggregatorV2ResponseContent as Schemas_CreateAggregatorV2ResponseContent,
  CreateAutomationRuleRequest as Schemas_CreateAutomationRuleRequest,
  CreateAutomationRuleResponseContent as Schemas_CreateAutomationRuleResponseContent,
  CreateAutomationRuleV2Request as Schemas_CreateAutomationRuleV2Request,
  CreateAutomationRuleV2ResponseContent as Schemas_CreateAutomationRuleV2ResponseContent,
  CreateConfigurationPolicyRequest as Schemas_CreateConfigurationPolicyRequest,
  CreateConfigurationPolicyResponseContent as Schemas_CreateConfigurationPolicyResponseContent,
  CreateConnectorRequest as Schemas_CreateConnectorRequest,
  CreateConnectorResponseContent as Schemas_CreateConnectorResponseContent,
  CreateConnectorV2Request as Schemas_CreateConnectorV2Request,
  CreateConnectorV2ResponseContent as Schemas_CreateConnectorV2ResponseContent,
  CreateFindingAggregatorRequest as Schemas_CreateFindingAggregatorRequest,
  CreateFindingAggregatorResponseContent as Schemas_CreateFindingAggregatorResponseContent,
  CreateInsightRequest as Schemas_CreateInsightRequest,
  CreateInsightResponseContent as Schemas_CreateInsightResponseContent,
  CreateMembersRequest as Schemas_CreateMembersRequest,
  CreateMembersResponseContent as Schemas_CreateMembersResponseContent,
  CreateTicketV2Request as Schemas_CreateTicketV2Request,
  CreateTicketV2ResponseContent as Schemas_CreateTicketV2ResponseContent,
  DeclineInvitationsRequest as Schemas_DeclineInvitationsRequest,
  DeclineInvitationsResponseContent as Schemas_DeclineInvitationsResponseContent,
  DeleteActionTargetRequest as Schemas_DeleteActionTargetRequest,
  DeleteActionTargetResponseContent as Schemas_DeleteActionTargetResponseContent,
  DeleteAggregatorV2Request as Schemas_DeleteAggregatorV2Request,
  DeleteAutomationRuleV2Request as Schemas_DeleteAutomationRuleV2Request,
  DeleteConfigurationPolicyRequest as Schemas_DeleteConfigurationPolicyRequest,
  DeleteConnectorRequest as Schemas_DeleteConnectorRequest,
  DeleteConnectorResponseContent as Schemas_DeleteConnectorResponseContent,
  DeleteConnectorV2Request as Schemas_DeleteConnectorV2Request,
  DeleteConnectorV2ResponseContent as Schemas_DeleteConnectorV2ResponseContent,
  DeleteFindingAggregatorRequest as Schemas_DeleteFindingAggregatorRequest,
  DeleteInsightRequest as Schemas_DeleteInsightRequest,
  DeleteInsightResponseContent as Schemas_DeleteInsightResponseContent,
  DeleteInvitationsRequest as Schemas_DeleteInvitationsRequest,
  DeleteInvitationsResponseContent as Schemas_DeleteInvitationsResponseContent,
  DeleteMembersRequest as Schemas_DeleteMembersRequest,
  DeleteMembersResponseContent as Schemas_DeleteMembersResponseContent,
  DescribeActionTargetsRequest as Schemas_DescribeActionTargetsRequest,
  DescribeActionTargetsResponseContent as Schemas_DescribeActionTargetsResponseContent,
  DescribeHubRequest as Schemas_DescribeHubRequest,
  DescribeHubResponseContent as Schemas_DescribeHubResponseContent,
  DescribeOrganizationConfigurationRequest as Schemas_DescribeOrganizationConfigurationRequest,
  DescribeOrganizationConfigurationResponseContent as Schemas_DescribeOrganizationConfigurationResponseContent,
  DescribeProductsRequest as Schemas_DescribeProductsRequest,
  DescribeProductsResponseContent as Schemas_DescribeProductsResponseContent,
  DescribeProductsV2Request as Schemas_DescribeProductsV2Request,
  DescribeProductsV2ResponseContent as Schemas_DescribeProductsV2ResponseContent,
  DescribeSecurityHubV2Request as Schemas_DescribeSecurityHubV2Request,
  DescribeSecurityHubV2ResponseContent as Schemas_DescribeSecurityHubV2ResponseContent,
  DescribeStandardsControlsRequest as Schemas_DescribeStandardsControlsRequest,
  DescribeStandardsControlsResponseContent as Schemas_DescribeStandardsControlsResponseContent,
  DescribeStandardsRequest as Schemas_DescribeStandardsRequest,
  DescribeStandardsResponseContent as Schemas_DescribeStandardsResponseContent,
  DisableImportFindingsForProductRequest as Schemas_DisableImportFindingsForProductRequest,
  DisableOrganizationAdminAccountRequest as Schemas_DisableOrganizationAdminAccountRequest,
  DisableSecurityHubFeatureV2Request as Schemas_DisableSecurityHubFeatureV2Request,
  DisableSecurityHubRequest as Schemas_DisableSecurityHubRequest,
  DisableSecurityHubV2Request as Schemas_DisableSecurityHubV2Request,
  DisassociateFromAdministratorAccountRequest as Schemas_DisassociateFromAdministratorAccountRequest,
  DisassociateFromMasterAccountRequest as Schemas_DisassociateFromMasterAccountRequest,
  DisassociateMembersRequest as Schemas_DisassociateMembersRequest,
  EnableImportFindingsForProductRequest as Schemas_EnableImportFindingsForProductRequest,
  EnableImportFindingsForProductResponseContent as Schemas_EnableImportFindingsForProductResponseContent,
  EnableOrganizationAdminAccountRequest as Schemas_EnableOrganizationAdminAccountRequest,
  EnableOrganizationAdminAccountResponseContent as Schemas_EnableOrganizationAdminAccountResponseContent,
  EnableSecurityHubFeatureV2Request as Schemas_EnableSecurityHubFeatureV2Request,
  EnableSecurityHubRequest as Schemas_EnableSecurityHubRequest,
  EnableSecurityHubV2Request as Schemas_EnableSecurityHubV2Request,
  EnableSecurityHubV2ResponseContent as Schemas_EnableSecurityHubV2ResponseContent,
  GenerateRecommendedPolicyV2Request as Schemas_GenerateRecommendedPolicyV2Request,
  GetAdministratorAccountRequest as Schemas_GetAdministratorAccountRequest,
  GetAdministratorAccountResponseContent as Schemas_GetAdministratorAccountResponseContent,
  GetAggregatorV2Request as Schemas_GetAggregatorV2Request,
  GetAggregatorV2ResponseContent as Schemas_GetAggregatorV2ResponseContent,
  GetAutomationRuleV2Request as Schemas_GetAutomationRuleV2Request,
  GetAutomationRuleV2ResponseContent as Schemas_GetAutomationRuleV2ResponseContent,
  GetConfigurationPolicyAssociationRequest as Schemas_GetConfigurationPolicyAssociationRequest,
  GetConfigurationPolicyAssociationResponseContent as Schemas_GetConfigurationPolicyAssociationResponseContent,
  GetConfigurationPolicyRequest as Schemas_GetConfigurationPolicyRequest,
  GetConfigurationPolicyResponseContent as Schemas_GetConfigurationPolicyResponseContent,
  GetConnectorRequest as Schemas_GetConnectorRequest,
  GetConnectorResponseContent as Schemas_GetConnectorResponseContent,
  GetConnectorV2Request as Schemas_GetConnectorV2Request,
  GetConnectorV2ResponseContent as Schemas_GetConnectorV2ResponseContent,
  GetEnabledStandardsRequest as Schemas_GetEnabledStandardsRequest,
  GetEnabledStandardsResponseContent as Schemas_GetEnabledStandardsResponseContent,
  GetExportJobV2Request as Schemas_GetExportJobV2Request,
  GetExportJobV2ResponseContent as Schemas_GetExportJobV2ResponseContent,
  GetFindingAggregatorRequest as Schemas_GetFindingAggregatorRequest,
  GetFindingAggregatorResponseContent as Schemas_GetFindingAggregatorResponseContent,
  GetFindingHistoryRequest as Schemas_GetFindingHistoryRequest,
  GetFindingHistoryResponseContent as Schemas_GetFindingHistoryResponseContent,
  GetFindingStatisticsV2Request as Schemas_GetFindingStatisticsV2Request,
  GetFindingStatisticsV2ResponseContent as Schemas_GetFindingStatisticsV2ResponseContent,
  GetFindingsRequest as Schemas_GetFindingsRequest,
  GetFindingsResponseContent as Schemas_GetFindingsResponseContent,
  GetFindingsTrendsV2Request as Schemas_GetFindingsTrendsV2Request,
  GetFindingsTrendsV2ResponseContent as Schemas_GetFindingsTrendsV2ResponseContent,
  GetFindingsV2Request as Schemas_GetFindingsV2Request,
  GetFindingsV2ResponseContent as Schemas_GetFindingsV2ResponseContent,
  GetInsightResultsRequest as Schemas_GetInsightResultsRequest,
  GetInsightResultsResponseContent as Schemas_GetInsightResultsResponseContent,
  GetInsightsRequest as Schemas_GetInsightsRequest,
  GetInsightsResponseContent as Schemas_GetInsightsResponseContent,
  GetInvitationsCountRequest as Schemas_GetInvitationsCountRequest,
  GetInvitationsCountResponseContent as Schemas_GetInvitationsCountResponseContent,
  GetMasterAccountRequest as Schemas_GetMasterAccountRequest,
  GetMasterAccountResponseContent as Schemas_GetMasterAccountResponseContent,
  GetMembersRequest as Schemas_GetMembersRequest,
  GetMembersResponseContent as Schemas_GetMembersResponseContent,
  GetRecommendedPolicyV2Request as Schemas_GetRecommendedPolicyV2Request,
  GetRecommendedPolicyV2ResponseContent as Schemas_GetRecommendedPolicyV2ResponseContent,
  GetRemediationsV2Request as Schemas_GetRemediationsV2Request,
  GetRemediationsV2ResponseContent as Schemas_GetRemediationsV2ResponseContent,
  GetResourcesStatisticsV2Request as Schemas_GetResourcesStatisticsV2Request,
  GetResourcesStatisticsV2ResponseContent as Schemas_GetResourcesStatisticsV2ResponseContent,
  GetResourcesTrendsV2Request as Schemas_GetResourcesTrendsV2Request,
  GetResourcesTrendsV2ResponseContent as Schemas_GetResourcesTrendsV2ResponseContent,
  GetResourcesV2Request as Schemas_GetResourcesV2Request,
  GetResourcesV2ResponseContent as Schemas_GetResourcesV2ResponseContent,
  GetSecurityControlDefinitionRequest as Schemas_GetSecurityControlDefinitionRequest,
  GetSecurityControlDefinitionResponseContent as Schemas_GetSecurityControlDefinitionResponseContent,
  InternalException as Schemas_InternalException,
  InternalServerException as Schemas_InternalServerException,
  InvalidAccessException as Schemas_InvalidAccessException,
  InvalidInputException as Schemas_InvalidInputException,
  InviteMembersRequest as Schemas_InviteMembersRequest,
  InviteMembersResponseContent as Schemas_InviteMembersResponseContent,
  LimitExceededException as Schemas_LimitExceededException,
  ListAggregatorsV2Request as Schemas_ListAggregatorsV2Request,
  ListAggregatorsV2ResponseContent as Schemas_ListAggregatorsV2ResponseContent,
  ListAutomationRulesRequest as Schemas_ListAutomationRulesRequest,
  ListAutomationRulesResponseContent as Schemas_ListAutomationRulesResponseContent,
  ListAutomationRulesV2Request as Schemas_ListAutomationRulesV2Request,
  ListAutomationRulesV2ResponseContent as Schemas_ListAutomationRulesV2ResponseContent,
  ListConfigurationPoliciesRequest as Schemas_ListConfigurationPoliciesRequest,
  ListConfigurationPoliciesResponseContent as Schemas_ListConfigurationPoliciesResponseContent,
  ListConfigurationPolicyAssociationsRequest as Schemas_ListConfigurationPolicyAssociationsRequest,
  ListConfigurationPolicyAssociationsResponseContent as Schemas_ListConfigurationPolicyAssociationsResponseContent,
  ListConnectorsRequest as Schemas_ListConnectorsRequest,
  ListConnectorsResponseContent as Schemas_ListConnectorsResponseContent,
  ListConnectorsV2Request as Schemas_ListConnectorsV2Request,
  ListConnectorsV2ResponseContent as Schemas_ListConnectorsV2ResponseContent,
  ListEnabledProductsForImportRequest as Schemas_ListEnabledProductsForImportRequest,
  ListEnabledProductsForImportResponseContent as Schemas_ListEnabledProductsForImportResponseContent,
  ListExportJobsV2Request as Schemas_ListExportJobsV2Request,
  ListExportJobsV2ResponseContent as Schemas_ListExportJobsV2ResponseContent,
  ListExposuresByRemediationV2Request as Schemas_ListExposuresByRemediationV2Request,
  ListExposuresByRemediationV2ResponseContent as Schemas_ListExposuresByRemediationV2ResponseContent,
  ListFindingAggregatorsRequest as Schemas_ListFindingAggregatorsRequest,
  ListFindingAggregatorsResponseContent as Schemas_ListFindingAggregatorsResponseContent,
  ListFreeTrialStatusesV2Request as Schemas_ListFreeTrialStatusesV2Request,
  ListFreeTrialStatusesV2ResponseContent as Schemas_ListFreeTrialStatusesV2ResponseContent,
  ListInvitationsRequest as Schemas_ListInvitationsRequest,
  ListInvitationsResponseContent as Schemas_ListInvitationsResponseContent,
  ListMembersRequest as Schemas_ListMembersRequest,
  ListMembersResponseContent as Schemas_ListMembersResponseContent,
  ListOrganizationAdminAccountsRequest as Schemas_ListOrganizationAdminAccountsRequest,
  ListOrganizationAdminAccountsResponseContent as Schemas_ListOrganizationAdminAccountsResponseContent,
  ListSecurityControlDefinitionsRequest as Schemas_ListSecurityControlDefinitionsRequest,
  ListSecurityControlDefinitionsResponseContent as Schemas_ListSecurityControlDefinitionsResponseContent,
  ListStandardsControlAssociationsRequest as Schemas_ListStandardsControlAssociationsRequest,
  ListStandardsControlAssociationsResponseContent as Schemas_ListStandardsControlAssociationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  OrganizationalUnitNotFoundException as Schemas_OrganizationalUnitNotFoundException,
  OrganizationNotFoundException as Schemas_OrganizationNotFoundException,
  RegisterConnectorV2Request as Schemas_RegisterConnectorV2Request,
  RegisterConnectorV2ResponseContent as Schemas_RegisterConnectorV2ResponseContent,
  ResourceConflictException as Schemas_ResourceConflictException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartConfigurationPolicyAssociationRequest as Schemas_StartConfigurationPolicyAssociationRequest,
  StartConfigurationPolicyAssociationResponseContent as Schemas_StartConfigurationPolicyAssociationResponseContent,
  StartConfigurationPolicyDisassociationRequest as Schemas_StartConfigurationPolicyDisassociationRequest,
  StartExportJobV2Request as Schemas_StartExportJobV2Request,
  StartExportJobV2ResponseContent as Schemas_StartExportJobV2ResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateActionTargetRequest as Schemas_UpdateActionTargetRequest,
  UpdateAggregatorV2Request as Schemas_UpdateAggregatorV2Request,
  UpdateAggregatorV2ResponseContent as Schemas_UpdateAggregatorV2ResponseContent,
  UpdateAutomationRuleV2Request as Schemas_UpdateAutomationRuleV2Request,
  UpdateConfigurationPolicyRequest as Schemas_UpdateConfigurationPolicyRequest,
  UpdateConfigurationPolicyResponseContent as Schemas_UpdateConfigurationPolicyResponseContent,
  UpdateConnectorRequest as Schemas_UpdateConnectorRequest,
  UpdateConnectorResponseContent as Schemas_UpdateConnectorResponseContent,
  UpdateConnectorV2Request as Schemas_UpdateConnectorV2Request,
  UpdateConnectorV2ResponseContent as Schemas_UpdateConnectorV2ResponseContent,
  UpdateFindingAggregatorRequest as Schemas_UpdateFindingAggregatorRequest,
  UpdateFindingAggregatorResponseContent as Schemas_UpdateFindingAggregatorResponseContent,
  UpdateFindingsRequest as Schemas_UpdateFindingsRequest,
  UpdateInsightRequest as Schemas_UpdateInsightRequest,
  UpdateOrganizationConfigurationRequest as Schemas_UpdateOrganizationConfigurationRequest,
  UpdateSecurityControlRequest as Schemas_UpdateSecurityControlRequest,
  UpdateSecurityHubConfigurationRequest as Schemas_UpdateSecurityHubConfigurationRequest,
  UpdateStandardsControlRequest as Schemas_UpdateStandardsControlRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const securityHubService: AwsServiceDefinition = {
  service: "com.amazonaws.securityhub#SecurityHubAPIService",
  version: "2018-10-26",
  protocol: "restJson1",
  signingName: "securityhub",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securityhub.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://securityhub.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securityhub.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securityhub.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securityhub.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securityhub.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securityhub-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://securityhub-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securityhub-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securityhub-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securityhub-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securityhub-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securityhub.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://securityhub.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securityhub.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securityhub.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securityhub.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securityhub.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://securityhub-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://securityhub-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://securityhub-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://securityhub-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://securityhub-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://securityhub-fips.{region}.api.amazonwebservices.eu",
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

const securityHubErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: Schemas_InternalException,
};

const securityHubErrorInvalidAccessException = {
  name: "InvalidAccessException",
  retryable: null,
  schema: Schemas_InvalidAccessException,
};

const securityHubErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas_InvalidInputException,
};

const securityHubErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const securityHubErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const securityHubErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const securityHubErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const securityHubErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const securityHubErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const securityHubErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const securityHubErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: Schemas_ResourceConflictException,
};

const securityHubErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const securityHubErrorOrganizationalUnitNotFoundException = {
  name: "OrganizationalUnitNotFoundException",
  retryable: null,
  schema: Schemas_OrganizationalUnitNotFoundException,
};

const securityHubErrorOrganizationNotFoundException = {
  name: "OrganizationNotFoundException",
  retryable: null,
  schema: Schemas_OrganizationNotFoundException,
};

const securityHubErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const acceptAdministratorInvitationOperation = () =>
  ({
    name: "AcceptAdministratorInvitation",
    method: "POST",
    path: "/administrator",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AcceptAdministratorInvitationRequest.mapFields(
        FxStruct_pick(["AdministratorId", "InvitationId"]),
      ),
    },
    input: Schemas_AcceptAdministratorInvitationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const acceptInvitationOperation = () =>
  ({
    name: "AcceptInvitation",
    method: "POST",
    path: "/master",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AcceptInvitationRequest.mapFields(
        FxStruct_pick(["MasterId", "InvitationId"]),
      ),
    },
    input: Schemas_AcceptInvitationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const batchDeleteAutomationRulesOperation = () =>
  ({
    name: "BatchDeleteAutomationRules",
    method: "POST",
    path: "/automationrules/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchDeleteAutomationRulesRequest.mapFields(
        FxStruct_pick(["AutomationRulesArns"]),
      ),
    },
    input: Schemas_BatchDeleteAutomationRulesRequest,
    output: Schemas_BatchDeleteAutomationRulesResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const batchDisableStandardsOperation = () =>
  ({
    name: "BatchDisableStandards",
    method: "POST",
    path: "/standards/deregister",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchDisableStandardsRequest.mapFields(
        FxStruct_pick(["StandardsSubscriptionArns"]),
      ),
    },
    input: Schemas_BatchDisableStandardsRequest,
    output: Schemas_BatchDisableStandardsResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const batchEnableStandardsOperation = () =>
  ({
    name: "BatchEnableStandards",
    method: "POST",
    path: "/standards/register",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchEnableStandardsRequest.mapFields(
        FxStruct_pick(["StandardsSubscriptionRequests"]),
      ),
    },
    input: Schemas_BatchEnableStandardsRequest,
    output: Schemas_BatchEnableStandardsResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const batchGetAutomationRulesOperation = () =>
  ({
    name: "BatchGetAutomationRules",
    method: "POST",
    path: "/automationrules/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetAutomationRulesRequest.mapFields(
        FxStruct_pick(["AutomationRulesArns"]),
      ),
    },
    input: Schemas_BatchGetAutomationRulesRequest,
    output: Schemas_BatchGetAutomationRulesResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const batchGetConfigurationPolicyAssociationsOperation = () =>
  ({
    name: "BatchGetConfigurationPolicyAssociations",
    method: "POST",
    path: "/configurationPolicyAssociation/batchget",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetConfigurationPolicyAssociationsRequest.mapFields(
        FxStruct_pick(["ConfigurationPolicyAssociationIdentifiers"]),
      ),
    },
    input: Schemas_BatchGetConfigurationPolicyAssociationsRequest,
    output: Schemas_BatchGetConfigurationPolicyAssociationsResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const batchGetSecurityControlsOperation = () =>
  ({
    name: "BatchGetSecurityControls",
    method: "POST",
    path: "/securityControls/batchGet",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetSecurityControlsRequest.mapFields(
        FxStruct_pick(["SecurityControlIds"]),
      ),
    },
    input: Schemas_BatchGetSecurityControlsRequest,
    output: Schemas_BatchGetSecurityControlsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const batchGetStandardsControlAssociationsOperation = () =>
  ({
    name: "BatchGetStandardsControlAssociations",
    method: "POST",
    path: "/associations/batchGet",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetStandardsControlAssociationsRequest.mapFields(
        FxStruct_pick(["StandardsControlAssociationIds"]),
      ),
    },
    input: Schemas_BatchGetStandardsControlAssociationsRequest,
    output: Schemas_BatchGetStandardsControlAssociationsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const batchImportFindingsOperation = () =>
  ({
    name: "BatchImportFindings",
    method: "POST",
    path: "/findings/import",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchImportFindingsRequest.mapFields(
        FxStruct_pick(["Findings"]),
      ),
    },
    input: Schemas_BatchImportFindingsRequest,
    output: Schemas_BatchImportFindingsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const batchUpdateAutomationRulesOperation = () =>
  ({
    name: "BatchUpdateAutomationRules",
    method: "PATCH",
    path: "/automationrules/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchUpdateAutomationRulesRequest.mapFields(
        FxStruct_pick(["UpdateAutomationRulesRequestItems"]),
      ),
    },
    input: Schemas_BatchUpdateAutomationRulesRequest,
    output: Schemas_BatchUpdateAutomationRulesResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const batchUpdateFindingsOperation = () =>
  ({
    name: "BatchUpdateFindings",
    method: "PATCH",
    path: "/findings/batchupdate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchUpdateFindingsRequest.mapFields(
        FxStruct_pick([
          "Types",
          "Confidence",
          "FindingIdentifiers",
          "Note",
          "VerificationState",
          "RelatedFindings",
          "Workflow",
          "Severity",
          "UserDefinedFields",
          "Criticality",
        ]),
      ),
    },
    input: Schemas_BatchUpdateFindingsRequest,
    output: Schemas_BatchUpdateFindingsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const batchUpdateFindingsV2Operation = () =>
  ({
    name: "BatchUpdateFindingsV2",
    method: "PATCH",
    path: "/findingsv2/batchupdatev2",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchUpdateFindingsV2Request.mapFields(
        FxStruct_pick([
          "Comment",
          "MetadataUids",
          "FindingIdentifiers",
          "StatusId",
          "SeverityId",
        ]),
      ),
    },
    input: Schemas_BatchUpdateFindingsV2Request,
    output: Schemas_BatchUpdateFindingsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const batchUpdateStandardsControlAssociationsOperation = () =>
  ({
    name: "BatchUpdateStandardsControlAssociations",
    method: "PATCH",
    path: "/associations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchUpdateStandardsControlAssociationsRequest.mapFields(
        FxStruct_pick(["StandardsControlAssociationUpdates"]),
      ),
    },
    input: Schemas_BatchUpdateStandardsControlAssociationsRequest,
    output: Schemas_BatchUpdateStandardsControlAssociationsResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const cancelExportJobV2Operation = () =>
  ({
    name: "CancelExportJobV2",
    method: "POST",
    path: "/exportjobsv2/:ExportJobId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelExportJobV2Request.mapFields(
        FxStruct_pick(["ExportJobId"]),
      ),
    },
    input: Schemas_CancelExportJobV2Request,
    output: Schemas_CancelExportJobV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const createActionTargetOperation = () =>
  ({
    name: "CreateActionTarget",
    method: "POST",
    path: "/actionTargets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateActionTargetRequest.mapFields(
        FxStruct_pick(["Description", "Id", "Name"]),
      ),
    },
    input: Schemas_CreateActionTargetRequest,
    output: Schemas_CreateActionTargetResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
    ],
  }) as const;

const createAggregatorV2Operation = () =>
  ({
    name: "CreateAggregatorV2",
    method: "POST",
    path: "/aggregatorv2/create",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAggregatorV2Request.mapFields(
        FxStruct_pick([
          "RegionLinkingMode",
          "LinkedRegions",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateAggregatorV2Request,
    output: Schemas_CreateAggregatorV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorServiceQuotaExceededException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const createAutomationRuleOperation = () =>
  ({
    name: "CreateAutomationRule",
    method: "POST",
    path: "/automationrules/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAutomationRuleRequest.mapFields(
        FxStruct_pick([
          "Description",
          "Actions",
          "IsTerminal",
          "RuleStatus",
          "Criteria",
          "RuleOrder",
          "Tags",
          "RuleName",
        ]),
      ),
    },
    input: Schemas_CreateAutomationRuleRequest,
    output: Schemas_CreateAutomationRuleResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const createAutomationRuleV2Operation = () =>
  ({
    name: "CreateAutomationRuleV2",
    method: "POST",
    path: "/automationrulesv2/create",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAutomationRuleV2Request.mapFields(
        FxStruct_pick([
          "Description",
          "Actions",
          "RuleStatus",
          "Criteria",
          "RuleOrder",
          "ClientToken",
          "RuleName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateAutomationRuleV2Request,
    output: Schemas_CreateAutomationRuleV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorServiceQuotaExceededException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const createConfigurationPolicyOperation = () =>
  ({
    name: "CreateConfigurationPolicy",
    method: "POST",
    path: "/configurationPolicy/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConfigurationPolicyRequest.mapFields(
        FxStruct_pick(["Description", "ConfigurationPolicy", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateConfigurationPolicyRequest,
    output: Schemas_CreateConfigurationPolicyResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
    ],
  }) as const;

const createConnectorOperation = () =>
  ({
    name: "CreateConnector",
    method: "POST",
    path: "/connectors",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConnectorRequest.mapFields(
        FxStruct_pick([
          "Description",
          "ClientToken",
          "Tags",
          "Name",
          "Provider",
        ]),
      ),
    },
    input: Schemas_CreateConnectorRequest,
    output: Schemas_CreateConnectorResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorInvalidAccessException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorServiceQuotaExceededException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const createConnectorV2Operation = () =>
  ({
    name: "CreateConnectorV2",
    method: "POST",
    path: "/connectorsv2",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConnectorV2Request.mapFields(
        FxStruct_pick([
          "Description",
          "KmsKeyArn",
          "ClientToken",
          "Tags",
          "Name",
          "Provider",
        ]),
      ),
    },
    input: Schemas_CreateConnectorV2Request,
    output: Schemas_CreateConnectorV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorServiceQuotaExceededException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const createFindingAggregatorOperation = () =>
  ({
    name: "CreateFindingAggregator",
    method: "POST",
    path: "/findingAggregator/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateFindingAggregatorRequest.mapFields(
        FxStruct_pick(["RegionLinkingMode", "Regions"]),
      ),
    },
    input: Schemas_CreateFindingAggregatorRequest,
    output: Schemas_CreateFindingAggregatorResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const createInsightOperation = () =>
  ({
    name: "CreateInsight",
    method: "POST",
    path: "/insights",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateInsightRequest.mapFields(
        FxStruct_pick(["Filters", "GroupByAttribute", "Name"]),
      ),
    },
    input: Schemas_CreateInsightRequest,
    output: Schemas_CreateInsightResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
    ],
  }) as const;

const createMembersOperation = () =>
  ({
    name: "CreateMembers",
    method: "POST",
    path: "/members",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMembersRequest.mapFields(
        FxStruct_pick(["AccountDetails"]),
      ),
    },
    input: Schemas_CreateMembersRequest,
    output: Schemas_CreateMembersResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
    ],
  }) as const;

const createTicketV2Operation = () =>
  ({
    name: "CreateTicketV2",
    method: "POST",
    path: "/ticketsv2",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTicketV2Request.mapFields(
        FxStruct_pick([
          "FindingMetadataUid",
          "Mode",
          "ClientToken",
          "ConnectorId",
        ]),
      ),
    },
    input: Schemas_CreateTicketV2Request,
    output: Schemas_CreateTicketV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const declineInvitationsOperation = () =>
  ({
    name: "DeclineInvitations",
    method: "POST",
    path: "/invitations/decline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeclineInvitationsRequest.mapFields(
        FxStruct_pick(["AccountIds"]),
      ),
    },
    input: Schemas_DeclineInvitationsRequest,
    output: Schemas_DeclineInvitationsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const deleteActionTargetOperation = () =>
  ({
    name: "DeleteActionTarget",
    method: "DELETE",
    path: "/actionTargets/{ActionTargetArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteActionTargetRequest.mapFields(
        FxStruct_pick(["ActionTargetArn"]),
      ),
    },
    input: Schemas_DeleteActionTargetRequest,
    output: Schemas_DeleteActionTargetResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const deleteAggregatorV2Operation = () =>
  ({
    name: "DeleteAggregatorV2",
    method: "DELETE",
    path: "/aggregatorv2/delete/{AggregatorV2Arn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAggregatorV2Request.mapFields(
        FxStruct_pick(["AggregatorV2Arn"]),
      ),
    },
    input: Schemas_DeleteAggregatorV2Request,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const deleteAutomationRuleV2Operation = () =>
  ({
    name: "DeleteAutomationRuleV2",
    method: "DELETE",
    path: "/automationrulesv2/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAutomationRuleV2Request.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteAutomationRuleV2Request,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const deleteConfigurationPolicyOperation = () =>
  ({
    name: "DeleteConfigurationPolicy",
    method: "DELETE",
    path: "/configurationPolicy/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfigurationPolicyRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteConfigurationPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const deleteConnectorOperation = () =>
  ({
    name: "DeleteConnector",
    method: "DELETE",
    path: "/connectors/{ConnectorId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectorRequest.mapFields(
        FxStruct_pick(["ConnectorId"]),
      ),
    },
    input: Schemas_DeleteConnectorRequest,
    output: Schemas_DeleteConnectorResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorInvalidAccessException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const deleteConnectorV2Operation = () =>
  ({
    name: "DeleteConnectorV2",
    method: "DELETE",
    path: "/connectorsv2/{ConnectorId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConnectorV2Request.mapFields(
        FxStruct_pick(["ConnectorId"]),
      ),
    },
    input: Schemas_DeleteConnectorV2Request,
    output: Schemas_DeleteConnectorV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const deleteFindingAggregatorOperation = () =>
  ({
    name: "DeleteFindingAggregator",
    method: "DELETE",
    path: "/findingAggregator/delete/{FindingAggregatorArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFindingAggregatorRequest.mapFields(
        FxStruct_pick(["FindingAggregatorArn"]),
      ),
    },
    input: Schemas_DeleteFindingAggregatorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const deleteInsightOperation = () =>
  ({
    name: "DeleteInsight",
    method: "DELETE",
    path: "/insights/{InsightArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteInsightRequest.mapFields(
        FxStruct_pick(["InsightArn"]),
      ),
    },
    input: Schemas_DeleteInsightRequest,
    output: Schemas_DeleteInsightResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const deleteInvitationsOperation = () =>
  ({
    name: "DeleteInvitations",
    method: "POST",
    path: "/invitations/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteInvitationsRequest.mapFields(
        FxStruct_pick(["AccountIds"]),
      ),
    },
    input: Schemas_DeleteInvitationsRequest,
    output: Schemas_DeleteInvitationsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const deleteMembersOperation = () =>
  ({
    name: "DeleteMembers",
    method: "POST",
    path: "/members/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteMembersRequest.mapFields(
        FxStruct_pick(["AccountIds"]),
      ),
    },
    input: Schemas_DeleteMembersRequest,
    output: Schemas_DeleteMembersResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const describeActionTargetsOperation = () =>
  ({
    name: "DescribeActionTargets",
    method: "POST",
    path: "/actionTargets/get",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeActionTargetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "ActionTargetArns"]),
      ),
    },
    input: Schemas_DescribeActionTargetsRequest,
    output: Schemas_DescribeActionTargetsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const describeHubOperation = () =>
  ({
    name: "DescribeHub",
    method: "GET",
    path: "/accounts",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeHubRequest.mapFields(FxStruct_pick(["HubArn"])),
    },
    input: Schemas_DescribeHubRequest,
    output: Schemas_DescribeHubResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const describeOrganizationConfigurationOperation = () =>
  ({
    name: "DescribeOrganizationConfiguration",
    method: "GET",
    path: "/organization/configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeOrganizationConfigurationRequest,
    output: Schemas_DescribeOrganizationConfigurationResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const describeProductsOperation = () =>
  ({
    name: "DescribeProducts",
    method: "GET",
    path: "/products",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeProductsRequest.mapFields(
        FxStruct_pick(["ProductArn", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeProductsRequest,
    output: Schemas_DescribeProductsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const describeProductsV2Operation = () =>
  ({
    name: "DescribeProductsV2",
    method: "GET",
    path: "/productsV2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeProductsV2Request.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeProductsV2Request,
    output: Schemas_DescribeProductsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const describeSecurityHubV2Operation = () =>
  ({
    name: "DescribeSecurityHubV2",
    method: "GET",
    path: "/hubv2",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeSecurityHubV2Request,
    output: Schemas_DescribeSecurityHubV2ResponseContent,
    errors: [
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const describeStandardsOperation = () =>
  ({
    name: "DescribeStandards",
    method: "GET",
    path: "/standards",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeStandardsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Providers"]),
      ),
    },
    input: Schemas_DescribeStandardsRequest,
    output: Schemas_DescribeStandardsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
    ],
  }) as const;

const describeStandardsControlsOperation = () =>
  ({
    name: "DescribeStandardsControls",
    method: "GET",
    path: "/standards/controls/{StandardsSubscriptionArn+}",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeStandardsControlsRequest.mapFields(
        FxStruct_pick(["StandardsSubscriptionArn"]),
      ),
      query: Schemas_DescribeStandardsControlsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribeStandardsControlsRequest,
    output: Schemas_DescribeStandardsControlsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const disableImportFindingsForProductOperation = () =>
  ({
    name: "DisableImportFindingsForProduct",
    method: "DELETE",
    path: "/productSubscriptions/{ProductSubscriptionArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisableImportFindingsForProductRequest.mapFields(
        FxStruct_pick(["ProductSubscriptionArn"]),
      ),
    },
    input: Schemas_DisableImportFindingsForProductRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const disableOrganizationAdminAccountOperation = () =>
  ({
    name: "DisableOrganizationAdminAccount",
    method: "POST",
    path: "/organization/admin/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisableOrganizationAdminAccountRequest.mapFields(
        FxStruct_pick(["AdminAccountId", "Feature"]),
      ),
    },
    input: Schemas_DisableOrganizationAdminAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const disableSecurityHubOperation = () =>
  ({
    name: "DisableSecurityHub",
    method: "DELETE",
    path: "/accounts",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DisableSecurityHubRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const disableSecurityHubFeatureV2Operation = () =>
  ({
    name: "DisableSecurityHubFeatureV2",
    method: "DELETE",
    path: "/hubv2/feature/:FeatureName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisableSecurityHubFeatureV2Request.mapFields(
        FxStruct_pick(["FeatureName"]),
      ),
    },
    input: Schemas_DisableSecurityHubFeatureV2Request,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const disableSecurityHubV2Operation = () =>
  ({
    name: "DisableSecurityHubV2",
    method: "DELETE",
    path: "/hubv2",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DisableSecurityHubV2Request,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const disassociateFromAdministratorAccountOperation = () =>
  ({
    name: "DisassociateFromAdministratorAccount",
    method: "POST",
    path: "/administrator/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DisassociateFromAdministratorAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateFromMasterAccountOperation = () =>
  ({
    name: "DisassociateFromMasterAccount",
    method: "POST",
    path: "/master/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DisassociateFromMasterAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateMembersOperation = () =>
  ({
    name: "DisassociateMembers",
    method: "POST",
    path: "/members/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisassociateMembersRequest.mapFields(
        FxStruct_pick(["AccountIds"]),
      ),
    },
    input: Schemas_DisassociateMembersRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const enableImportFindingsForProductOperation = () =>
  ({
    name: "EnableImportFindingsForProduct",
    method: "POST",
    path: "/productSubscriptions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableImportFindingsForProductRequest.mapFields(
        FxStruct_pick(["ProductArn"]),
      ),
    },
    input: Schemas_EnableImportFindingsForProductRequest,
    output: Schemas_EnableImportFindingsForProductResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
    ],
  }) as const;

const enableOrganizationAdminAccountOperation = () =>
  ({
    name: "EnableOrganizationAdminAccount",
    method: "POST",
    path: "/organization/admin/enable",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableOrganizationAdminAccountRequest.mapFields(
        FxStruct_pick(["AdminAccountId", "Feature"]),
      ),
    },
    input: Schemas_EnableOrganizationAdminAccountRequest,
    output: Schemas_EnableOrganizationAdminAccountResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const enableSecurityHubOperation = () =>
  ({
    name: "EnableSecurityHub",
    method: "POST",
    path: "/accounts",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableSecurityHubRequest.mapFields(
        FxStruct_pick([
          "ControlFindingGenerator",
          "EnableDefaultStandards",
          "Tags",
        ]),
      ),
    },
    input: Schemas_EnableSecurityHubRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
    ],
  }) as const;

const enableSecurityHubFeatureV2Operation = () =>
  ({
    name: "EnableSecurityHubFeatureV2",
    method: "POST",
    path: "/hubv2/feature/:FeatureName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_EnableSecurityHubFeatureV2Request.mapFields(
        FxStruct_pick(["FeatureName"]),
      ),
    },
    input: Schemas_EnableSecurityHubFeatureV2Request,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const enableSecurityHubV2Operation = () =>
  ({
    name: "EnableSecurityHubV2",
    method: "POST",
    path: "/hubv2",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableSecurityHubV2Request.mapFields(
        FxStruct_pick(["Tags"]),
      ),
    },
    input: Schemas_EnableSecurityHubV2Request,
    output: Schemas_EnableSecurityHubV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const generateRecommendedPolicyV2Operation = () =>
  ({
    name: "GenerateRecommendedPolicyV2",
    method: "POST",
    path: "/recommendedPolicyV2/:MetadataUid",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GenerateRecommendedPolicyV2Request.mapFields(
        FxStruct_pick(["MetadataUid"]),
      ),
    },
    input: Schemas_GenerateRecommendedPolicyV2Request,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getAdministratorAccountOperation = () =>
  ({
    name: "GetAdministratorAccount",
    method: "GET",
    path: "/administrator",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAdministratorAccountRequest,
    output: Schemas_GetAdministratorAccountResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getAggregatorV2Operation = () =>
  ({
    name: "GetAggregatorV2",
    method: "GET",
    path: "/aggregatorv2/get/{AggregatorV2Arn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAggregatorV2Request.mapFields(
        FxStruct_pick(["AggregatorV2Arn"]),
      ),
    },
    input: Schemas_GetAggregatorV2Request,
    output: Schemas_GetAggregatorV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getAutomationRuleV2Operation = () =>
  ({
    name: "GetAutomationRuleV2",
    method: "GET",
    path: "/automationrulesv2/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAutomationRuleV2Request.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetAutomationRuleV2Request,
    output: Schemas_GetAutomationRuleV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getConfigurationPolicyOperation = () =>
  ({
    name: "GetConfigurationPolicy",
    method: "GET",
    path: "/configurationPolicy/get/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigurationPolicyRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetConfigurationPolicyRequest,
    output: Schemas_GetConfigurationPolicyResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getConfigurationPolicyAssociationOperation = () =>
  ({
    name: "GetConfigurationPolicyAssociation",
    method: "POST",
    path: "/configurationPolicyAssociation/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetConfigurationPolicyAssociationRequest.mapFields(
        FxStruct_pick(["Target"]),
      ),
    },
    input: Schemas_GetConfigurationPolicyAssociationRequest,
    output: Schemas_GetConfigurationPolicyAssociationResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getConnectorOperation = () =>
  ({
    name: "GetConnector",
    method: "GET",
    path: "/connectors/{ConnectorId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectorRequest.mapFields(
        FxStruct_pick(["ConnectorId"]),
      ),
    },
    input: Schemas_GetConnectorRequest,
    output: Schemas_GetConnectorResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorInvalidAccessException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getConnectorV2Operation = () =>
  ({
    name: "GetConnectorV2",
    method: "GET",
    path: "/connectorsv2/{ConnectorId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectorV2Request.mapFields(
        FxStruct_pick(["ConnectorId"]),
      ),
    },
    input: Schemas_GetConnectorV2Request,
    output: Schemas_GetConnectorV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getEnabledStandardsOperation = () =>
  ({
    name: "GetEnabledStandards",
    method: "POST",
    path: "/standards/get",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetEnabledStandardsRequest.mapFields(
        FxStruct_pick([
          "StandardsSubscriptionArns",
          "NextToken",
          "MaxResults",
          "Providers",
        ]),
      ),
    },
    input: Schemas_GetEnabledStandardsRequest,
    output: Schemas_GetEnabledStandardsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const getExportJobV2Operation = () =>
  ({
    name: "GetExportJobV2",
    method: "GET",
    path: "/exportjobsv2/:ExportJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExportJobV2Request.mapFields(
        FxStruct_pick(["ExportJobId"]),
      ),
    },
    input: Schemas_GetExportJobV2Request,
    output: Schemas_GetExportJobV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getFindingAggregatorOperation = () =>
  ({
    name: "GetFindingAggregator",
    method: "GET",
    path: "/findingAggregator/get/{FindingAggregatorArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFindingAggregatorRequest.mapFields(
        FxStruct_pick(["FindingAggregatorArn"]),
      ),
    },
    input: Schemas_GetFindingAggregatorRequest,
    output: Schemas_GetFindingAggregatorResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getFindingHistoryOperation = () =>
  ({
    name: "GetFindingHistory",
    method: "POST",
    path: "/findingHistory/get",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFindingHistoryRequest.mapFields(
        FxStruct_pick([
          "FindingIdentifier",
          "EndTime",
          "NextToken",
          "MaxResults",
          "StartTime",
        ]),
      ),
    },
    input: Schemas_GetFindingHistoryRequest,
    output: Schemas_GetFindingHistoryResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const getFindingStatisticsV2Operation = () =>
  ({
    name: "GetFindingStatisticsV2",
    method: "POST",
    path: "/findingsv2/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFindingStatisticsV2Request.mapFields(
        FxStruct_pick([
          "MaxStatisticResults",
          "Scopes",
          "SortOrder",
          "GroupByRules",
        ]),
      ),
    },
    input: Schemas_GetFindingStatisticsV2Request,
    output: Schemas_GetFindingStatisticsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorOrganizationalUnitNotFoundException,
      securityHubErrorOrganizationNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getFindingsOperation = () =>
  ({
    name: "GetFindings",
    method: "POST",
    path: "/findings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFindingsRequest.mapFields(
        FxStruct_pick(["SortCriteria", "Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_GetFindingsRequest,
    output: Schemas_GetFindingsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const getFindingsTrendsV2Operation = () =>
  ({
    name: "GetFindingsTrendsV2",
    method: "POST",
    path: "/findingsTrendsv2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFindingsTrendsV2Request.mapFields(
        FxStruct_pick([
          "Filters",
          "EndTime",
          "NextToken",
          "MaxResults",
          "StartTime",
        ]),
      ),
    },
    input: Schemas_GetFindingsTrendsV2Request,
    output: Schemas_GetFindingsTrendsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getFindingsV2Operation = () =>
  ({
    name: "GetFindingsV2",
    method: "POST",
    path: "/findingsv2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFindingsV2Request.mapFields(
        FxStruct_pick([
          "SortCriteria",
          "Filters",
          "NextToken",
          "Scopes",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_GetFindingsV2Request,
    output: Schemas_GetFindingsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorOrganizationalUnitNotFoundException,
      securityHubErrorOrganizationNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getInsightResultsOperation = () =>
  ({
    name: "GetInsightResults",
    method: "GET",
    path: "/insights/results/{InsightArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInsightResultsRequest.mapFields(
        FxStruct_pick(["InsightArn"]),
      ),
    },
    input: Schemas_GetInsightResultsRequest,
    output: Schemas_GetInsightResultsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getInsightsOperation = () =>
  ({
    name: "GetInsights",
    method: "POST",
    path: "/insights/get",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetInsightsRequest.mapFields(
        FxStruct_pick(["InsightArns", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_GetInsightsRequest,
    output: Schemas_GetInsightsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getInvitationsCountOperation = () =>
  ({
    name: "GetInvitationsCount",
    method: "GET",
    path: "/invitations/count",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetInvitationsCountRequest,
    output: Schemas_GetInvitationsCountResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const getMasterAccountOperation = () =>
  ({
    name: "GetMasterAccount",
    method: "GET",
    path: "/master",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetMasterAccountRequest,
    output: Schemas_GetMasterAccountResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getMembersOperation = () =>
  ({
    name: "GetMembers",
    method: "POST",
    path: "/members/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetMembersRequest.mapFields(
        FxStruct_pick(["AccountIds"]),
      ),
    },
    input: Schemas_GetMembersRequest,
    output: Schemas_GetMembersResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getRecommendedPolicyV2Operation = () =>
  ({
    name: "GetRecommendedPolicyV2",
    method: "GET",
    path: "/recommendedPolicyV2/:MetadataUid",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommendedPolicyV2Request.mapFields(
        FxStruct_pick(["MetadataUid"]),
      ),
      query: Schemas_GetRecommendedPolicyV2Request.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_GetRecommendedPolicyV2Request,
    output: Schemas_GetRecommendedPolicyV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getRemediationsV2Operation = () =>
  ({
    name: "GetRemediationsV2",
    method: "POST",
    path: "/GetRemediationsV2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetRemediationsV2Request.mapFields(
        FxStruct_pick([
          "Filters",
          "ShowGuidance",
          "NextToken",
          "MaxResults",
          "TargetUid",
          "MetadataUid",
          "GuidanceFormat",
        ]),
      ),
    },
    input: Schemas_GetRemediationsV2Request,
    output: Schemas_GetRemediationsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getResourcesStatisticsV2Operation = () =>
  ({
    name: "GetResourcesStatisticsV2",
    method: "POST",
    path: "/resourcesv2/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetResourcesStatisticsV2Request.mapFields(
        FxStruct_pick([
          "MaxStatisticResults",
          "Scopes",
          "SortOrder",
          "GroupByRules",
        ]),
      ),
    },
    input: Schemas_GetResourcesStatisticsV2Request,
    output: Schemas_GetResourcesStatisticsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorOrganizationalUnitNotFoundException,
      securityHubErrorOrganizationNotFoundException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getResourcesTrendsV2Operation = () =>
  ({
    name: "GetResourcesTrendsV2",
    method: "POST",
    path: "/resourcesTrendsv2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetResourcesTrendsV2Request.mapFields(
        FxStruct_pick([
          "Filters",
          "EndTime",
          "NextToken",
          "MaxResults",
          "StartTime",
        ]),
      ),
    },
    input: Schemas_GetResourcesTrendsV2Request,
    output: Schemas_GetResourcesTrendsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getResourcesV2Operation = () =>
  ({
    name: "GetResourcesV2",
    method: "POST",
    path: "/resourcesv2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetResourcesV2Request.mapFields(
        FxStruct_pick([
          "SortCriteria",
          "Filters",
          "NextToken",
          "Scopes",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_GetResourcesV2Request,
    output: Schemas_GetResourcesV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorOrganizationalUnitNotFoundException,
      securityHubErrorOrganizationNotFoundException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getSecurityControlDefinitionOperation = () =>
  ({
    name: "GetSecurityControlDefinition",
    method: "GET",
    path: "/securityControl/definition",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetSecurityControlDefinitionRequest.mapFields(
        FxStruct_pick(["SecurityControlId"]),
      ),
    },
    input: Schemas_GetSecurityControlDefinitionRequest,
    output: Schemas_GetSecurityControlDefinitionResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const inviteMembersOperation = () =>
  ({
    name: "InviteMembers",
    method: "POST",
    path: "/members/invite",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_InviteMembersRequest.mapFields(
        FxStruct_pick(["AccountIds"]),
      ),
    },
    input: Schemas_InviteMembersRequest,
    output: Schemas_InviteMembersResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const listAggregatorsV2Operation = () =>
  ({
    name: "ListAggregatorsV2",
    method: "GET",
    path: "/aggregatorv2/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAggregatorsV2Request.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListAggregatorsV2Request,
    output: Schemas_ListAggregatorsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const listAutomationRulesOperation = () =>
  ({
    name: "ListAutomationRules",
    method: "GET",
    path: "/automationrules/list",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAutomationRulesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListAutomationRulesRequest,
    output: Schemas_ListAutomationRulesResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listAutomationRulesV2Operation = () =>
  ({
    name: "ListAutomationRulesV2",
    method: "GET",
    path: "/automationrulesv2/list",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAutomationRulesV2Request.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListAutomationRulesV2Request,
    output: Schemas_ListAutomationRulesV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const listConfigurationPoliciesOperation = () =>
  ({
    name: "ListConfigurationPolicies",
    method: "GET",
    path: "/configurationPolicy/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConfigurationPoliciesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListConfigurationPoliciesRequest,
    output: Schemas_ListConfigurationPoliciesResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listConfigurationPolicyAssociationsOperation = () =>
  ({
    name: "ListConfigurationPolicyAssociations",
    method: "POST",
    path: "/configurationPolicyAssociation/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListConfigurationPolicyAssociationsRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListConfigurationPolicyAssociationsRequest,
    output: Schemas_ListConfigurationPolicyAssociationsResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "GET",
    path: "/connectors",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConnectorsRequest.mapFields(
        FxStruct_pick([
          "ProviderName",
          "EnablementStatus",
          "NextToken",
          "MaxResults",
          "ConnectorStatus",
        ]),
      ),
    },
    input: Schemas_ListConnectorsRequest,
    output: Schemas_ListConnectorsResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorInvalidAccessException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const listConnectorsV2Operation = () =>
  ({
    name: "ListConnectorsV2",
    method: "GET",
    path: "/connectorsv2",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConnectorsV2Request.mapFields(
        FxStruct_pick([
          "ProviderName",
          "EnablementStatus",
          "NextToken",
          "MaxResults",
          "ConnectorStatus",
        ]),
      ),
    },
    input: Schemas_ListConnectorsV2Request,
    output: Schemas_ListConnectorsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const listEnabledProductsForImportOperation = () =>
  ({
    name: "ListEnabledProductsForImport",
    method: "GET",
    path: "/productSubscriptions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEnabledProductsForImportRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListEnabledProductsForImportRequest,
    output: Schemas_ListEnabledProductsForImportResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listExportJobsV2Operation = () =>
  ({
    name: "ListExportJobsV2",
    method: "GET",
    path: "/exportjobsv2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListExportJobsV2Request.mapFields(
        FxStruct_pick(["Status", "NextToken", "MaxResults", "DataType"]),
      ),
    },
    input: Schemas_ListExportJobsV2Request,
    output: Schemas_ListExportJobsV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const listExposuresByRemediationV2Operation = () =>
  ({
    name: "ListExposuresByRemediationV2",
    method: "POST",
    path: "/ListExposuresByRemediationV2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListExposuresByRemediationV2Request.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "TargetUid"]),
      ),
    },
    input: Schemas_ListExposuresByRemediationV2Request,
    output: Schemas_ListExposuresByRemediationV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const listFindingAggregatorsOperation = () =>
  ({
    name: "ListFindingAggregators",
    method: "GET",
    path: "/findingAggregator/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFindingAggregatorsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListFindingAggregatorsRequest,
    output: Schemas_ListFindingAggregatorsResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listFreeTrialStatusesV2Operation = () =>
  ({
    name: "ListFreeTrialStatusesV2",
    method: "POST",
    path: "/freetrial/statusv2/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFreeTrialStatusesV2Request.mapFields(
        FxStruct_pick(["AccountIds", "Statuses", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListFreeTrialStatusesV2Request,
    output: Schemas_ListFreeTrialStatusesV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const listInvitationsOperation = () =>
  ({
    name: "ListInvitations",
    method: "GET",
    path: "/invitations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInvitationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListInvitationsRequest,
    output: Schemas_ListInvitationsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listMembersOperation = () =>
  ({
    name: "ListMembers",
    method: "GET",
    path: "/members",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMembersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "OnlyAssociated"]),
      ),
    },
    input: Schemas_ListMembersRequest,
    output: Schemas_ListMembersResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listOrganizationAdminAccountsOperation = () =>
  ({
    name: "ListOrganizationAdminAccounts",
    method: "GET",
    path: "/organization/admin",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOrganizationAdminAccountsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "Feature"]),
      ),
    },
    input: Schemas_ListOrganizationAdminAccountsRequest,
    output: Schemas_ListOrganizationAdminAccountsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listSecurityControlDefinitionsOperation = () =>
  ({
    name: "ListSecurityControlDefinitions",
    method: "GET",
    path: "/securityControls/definitions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSecurityControlDefinitionsRequest.mapFields(
        FxStruct_pick(["StandardsArn", "NextToken", "MaxResults", "Providers"]),
      ),
    },
    input: Schemas_ListSecurityControlDefinitionsRequest,
    output: Schemas_ListSecurityControlDefinitionsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listStandardsControlAssociationsOperation = () =>
  ({
    name: "ListStandardsControlAssociations",
    method: "GET",
    path: "/associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListStandardsControlAssociationsRequest.mapFields(
        FxStruct_pick(["SecurityControlId", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListStandardsControlAssociationsRequest,
    output: Schemas_ListStandardsControlAssociationsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const registerConnectorV2Operation = () =>
  ({
    name: "RegisterConnectorV2",
    method: "POST",
    path: "/connectorsv2/register",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterConnectorV2Request.mapFields(
        FxStruct_pick(["AuthCode", "AuthState"]),
      ),
    },
    input: Schemas_RegisterConnectorV2Request,
    output: Schemas_RegisterConnectorV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const startConfigurationPolicyAssociationOperation = () =>
  ({
    name: "StartConfigurationPolicyAssociation",
    method: "POST",
    path: "/configurationPolicyAssociation/associate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartConfigurationPolicyAssociationRequest.mapFields(
        FxStruct_pick(["Target", "ConfigurationPolicyIdentifier"]),
      ),
    },
    input: Schemas_StartConfigurationPolicyAssociationRequest,
    output: Schemas_StartConfigurationPolicyAssociationResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const startConfigurationPolicyDisassociationOperation = () =>
  ({
    name: "StartConfigurationPolicyDisassociation",
    method: "POST",
    path: "/configurationPolicyAssociation/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartConfigurationPolicyDisassociationRequest.mapFields(
        FxStruct_pick(["Target", "ConfigurationPolicyIdentifier"]),
      ),
    },
    input: Schemas_StartConfigurationPolicyDisassociationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const startExportJobV2Operation = () =>
  ({
    name: "StartExportJobV2",
    method: "POST",
    path: "/exportjobsv2",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartExportJobV2Request.mapFields(
        FxStruct_pick([
          "Destination",
          "OutputConfiguration",
          "Scopes",
          "ClientToken",
          "Name",
        ]),
      ),
    },
    input: Schemas_StartExportJobV2Request,
    output: Schemas_StartExportJobV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorOrganizationalUnitNotFoundException,
      securityHubErrorOrganizationNotFoundException,
      securityHubErrorServiceQuotaExceededException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateActionTargetOperation = () =>
  ({
    name: "UpdateActionTarget",
    method: "PATCH",
    path: "/actionTargets/{ActionTargetArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateActionTargetRequest.mapFields(
        FxStruct_pick(["ActionTargetArn"]),
      ),
      payload: Schemas_UpdateActionTargetRequest.mapFields(
        FxStruct_pick(["Description", "Name"]),
      ),
    },
    input: Schemas_UpdateActionTargetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateAggregatorV2Operation = () =>
  ({
    name: "UpdateAggregatorV2",
    method: "PATCH",
    path: "/aggregatorv2/update/{AggregatorV2Arn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAggregatorV2Request.mapFields(
        FxStruct_pick(["AggregatorV2Arn"]),
      ),
      payload: Schemas_UpdateAggregatorV2Request.mapFields(
        FxStruct_pick(["RegionLinkingMode", "LinkedRegions"]),
      ),
    },
    input: Schemas_UpdateAggregatorV2Request,
    output: Schemas_UpdateAggregatorV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const updateAutomationRuleV2Operation = () =>
  ({
    name: "UpdateAutomationRuleV2",
    method: "PATCH",
    path: "/automationrulesv2/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAutomationRuleV2Request.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateAutomationRuleV2Request.mapFields(
        FxStruct_pick([
          "Description",
          "Actions",
          "RuleStatus",
          "Criteria",
          "RuleOrder",
          "RuleName",
        ]),
      ),
    },
    input: Schemas_UpdateAutomationRuleV2Request,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const updateConfigurationPolicyOperation = () =>
  ({
    name: "UpdateConfigurationPolicy",
    method: "PATCH",
    path: "/configurationPolicy/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConfigurationPolicyRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateConfigurationPolicyRequest.mapFields(
        FxStruct_pick([
          "Description",
          "ConfigurationPolicy",
          "UpdatedReason",
          "Name",
        ]),
      ),
    },
    input: Schemas_UpdateConfigurationPolicyRequest,
    output: Schemas_UpdateConfigurationPolicyResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateConnectorOperation = () =>
  ({
    name: "UpdateConnector",
    method: "PATCH",
    path: "/connectors/{ConnectorId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConnectorRequest.mapFields(
        FxStruct_pick(["ConnectorId"]),
      ),
      payload: Schemas_UpdateConnectorRequest.mapFields(
        FxStruct_pick(["Description", "Provider"]),
      ),
    },
    input: Schemas_UpdateConnectorRequest,
    output: Schemas_UpdateConnectorResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorInvalidAccessException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const updateConnectorV2Operation = () =>
  ({
    name: "UpdateConnectorV2",
    method: "PATCH",
    path: "/connectorsv2/{ConnectorId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConnectorV2Request.mapFields(
        FxStruct_pick(["ConnectorId"]),
      ),
      payload: Schemas_UpdateConnectorV2Request.mapFields(
        FxStruct_pick(["Description", "Provider"]),
      ),
    },
    input: Schemas_UpdateConnectorV2Request,
    output: Schemas_UpdateConnectorV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const updateFindingAggregatorOperation = () =>
  ({
    name: "UpdateFindingAggregator",
    method: "PATCH",
    path: "/findingAggregator/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateFindingAggregatorRequest.mapFields(
        FxStruct_pick(["RegionLinkingMode", "FindingAggregatorArn", "Regions"]),
      ),
    },
    input: Schemas_UpdateFindingAggregatorRequest,
    output: Schemas_UpdateFindingAggregatorResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateFindingsOperation = () =>
  ({
    name: "UpdateFindings",
    method: "PATCH",
    path: "/findings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateFindingsRequest.mapFields(
        FxStruct_pick(["Filters", "Note", "RecordState"]),
      ),
    },
    input: Schemas_UpdateFindingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateInsightOperation = () =>
  ({
    name: "UpdateInsight",
    method: "PATCH",
    path: "/insights/{InsightArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateInsightRequest.mapFields(
        FxStruct_pick(["InsightArn"]),
      ),
      payload: Schemas_UpdateInsightRequest.mapFields(
        FxStruct_pick(["Filters", "GroupByAttribute", "Name"]),
      ),
    },
    input: Schemas_UpdateInsightRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateOrganizationConfigurationOperation = () =>
  ({
    name: "UpdateOrganizationConfiguration",
    method: "POST",
    path: "/organization/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateOrganizationConfigurationRequest.mapFields(
        FxStruct_pick([
          "AutoEnable",
          "AutoEnableStandards",
          "OrganizationConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateOrganizationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateSecurityControlOperation = () =>
  ({
    name: "UpdateSecurityControl",
    method: "PATCH",
    path: "/securityControl/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateSecurityControlRequest.mapFields(
        FxStruct_pick(["SecurityControlId", "LastUpdateReason", "Parameters"]),
      ),
    },
    input: Schemas_UpdateSecurityControlRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceInUseException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateSecurityHubConfigurationOperation = () =>
  ({
    name: "UpdateSecurityHubConfiguration",
    method: "PATCH",
    path: "/accounts",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateSecurityHubConfigurationRequest.mapFields(
        FxStruct_pick(["ControlFindingGenerator", "AutoEnableControls"]),
      ),
    },
    input: Schemas_UpdateSecurityHubConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateStandardsControlOperation = () =>
  ({
    name: "UpdateStandardsControl",
    method: "PATCH",
    path: "/standards/control/{StandardsControlArn+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateStandardsControlRequest.mapFields(
        FxStruct_pick(["StandardsControlArn"]),
      ),
      payload: Schemas_UpdateStandardsControlRequest.mapFields(
        FxStruct_pick(["ControlStatus", "DisabledReason"]),
      ),
    },
    input: Schemas_UpdateStandardsControlRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. Success means AWS accepted the request. */
export const makeAcceptAdministratorInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      acceptAdministratorInvitationOperation(),
    ),
  );

/** This method is deprecated. Instead, use AcceptAdministratorInvitation. Success means AWS accepted the request. */
export const makeAcceptInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(acceptInvitationOperation()),
  );

/** Deletes one or more automation rules. */
export const makeBatchDeleteAutomationRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchDeleteAutomationRulesOperation(),
    ),
  );

/** Disables the standards specified by the provided StandardsSubscriptionArns. */
export const makeBatchDisableStandards = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchDisableStandardsOperation()),
  );

/** Enables the standards specified by the provided StandardsArn. To obtain the ARN for a standard, use the DescribeStandards operation. */
export const makeBatchEnableStandards = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchEnableStandardsOperation()),
  );

/** Retrieves a list of details for automation rules based on rule Amazon Resource Names (ARNs). */
export const makeBatchGetAutomationRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchGetAutomationRulesOperation()),
  );

/** Returns associations between an Security Hub CSPM configuration and a batch of target accounts, organizational units, or the root. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. A configuration can refer to a configuration policy or to a self-managed configuration. */
export const makeBatchGetConfigurationPolicyAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchGetConfigurationPolicyAssociationsOperation(),
    ),
  );

/** Provides details about a batch of security controls for the current Amazon Web Services account and Amazon Web Services Region. */
export const makeBatchGetSecurityControls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchGetSecurityControlsOperation()),
  );

/** For a batch of security controls and standards, identifies whether each control is currently enabled or disabled in a standard. */
export const makeBatchGetStandardsControlAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchGetStandardsControlAssociationsOperation(),
    ),
  );

/** Imports security findings generated by a finding provider into Security Hub CSPM. This action is requested by the finding provider to import its findings into Security Hub CSPM. */
export const makeBatchImportFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchImportFindingsOperation()),
  );

/** Updates one or more automation rules based on rule Amazon Resource Names (ARNs) and input parameters. */
export const makeBatchUpdateAutomationRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchUpdateAutomationRulesOperation(),
    ),
  );

/** Used by Security Hub CSPM customers to update information about their investigation into one or more findings. Requested by administrator accounts or member accounts. Administrator accounts can update findings for their account and their member accounts. A member account can update findings only for their own account. Administrator and member accounts can use this operation to update the following fields and objects for one or more findings: */
export const makeBatchUpdateFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchUpdateFindingsOperation()),
  );

/** Updates information about a customer's investigation into a finding. Delegated administrator accounts can update findings for their account and their member accounts. Member accounts can update findings for their own account. */
export const makeBatchUpdateFindingsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchUpdateFindingsV2Operation()),
  );

/** For a batch of security controls and standards, this operation updates the enablement status of a control in a standard. */
export const makeBatchUpdateStandardsControlAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchUpdateStandardsControlAssociationsOperation(),
    ),
  );

/** Cancels a findings export job that is in progress. Security Hub transitions a running job to the CANCELLED state and returns the ExportJobId and its new Status. Canceling a job that is already in the CANCELLED state succeeds and returns the same result, so you can safely retry a cancel request. */
export const makeCancelExportJobV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(cancelExportJobV2Operation()),
  );

/** Creates a custom action target in Security Hub CSPM. */
export const makeCreateActionTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createActionTargetOperation()),
  );

/** Enables aggregation across Amazon Web Services Regions. */
export const makeCreateAggregatorV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createAggregatorV2Operation()),
  );

/** Creates an automation rule based on input parameters. */
export const makeCreateAutomationRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createAutomationRuleOperation()),
  );

/** Creates a V2 automation rule. */
export const makeCreateAutomationRuleV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createAutomationRuleV2Operation()),
  );

/** Creates a configuration policy with the defined configuration. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeCreateConfigurationPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createConfigurationPolicyOperation()),
  );

/** Creates a connector to a third-party cloud provider in Security Hub CSPM. A connector establishes a connection between Security Hub CSPM and a third-party cloud provider, enabling Security Hub CSPM to ingest security findings and resource data from the connected environment. */
export const makeCreateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createConnectorOperation()),
  );

/** Grants permission to create a connectorV2 based on input parameters. */
export const makeCreateConnectorV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createConnectorV2Operation()),
  );

/** The aggregation Region is now called the home Region. */
export const makeCreateFindingAggregator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createFindingAggregatorOperation()),
  );

/** Creates a custom insight in Security Hub CSPM. An insight is a consolidation of findings that relate to a security issue that requires attention or remediation. */
export const makeCreateInsight = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createInsightOperation()),
  );

/** Creates a member association in Security Hub CSPM between the specified accounts and the account used to make the request, which is the administrator account. If you are integrated with Organizations, then the administrator account is designated by the organization management account. */
export const makeCreateMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createMembersOperation()),
  );

/** Grants permission to create a ticket in the chosen ITSM based on finding information for the provided finding metadata UID. */
export const makeCreateTicketV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createTicketV2Operation()),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
export const makeDeclineInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(declineInvitationsOperation()),
  );

/** Deletes a custom action target from Security Hub CSPM. */
export const makeDeleteActionTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteActionTargetOperation()),
  );

/** Deletes the Aggregator V2. Success means AWS accepted the request. */
export const makeDeleteAggregatorV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteAggregatorV2Operation()),
  );

/** Deletes a V2 automation rule. Success means AWS accepted the request. */
export const makeDeleteAutomationRuleV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteAutomationRuleV2Operation()),
  );

/** Deletes a configuration policy. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. For the deletion to succeed, you must first disassociate a configuration policy from target accounts, organizational units, or the root by invoking the StartConfigurationPolicyDisassociation operation. Success means AWS accepted the request. */
export const makeDeleteConfigurationPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteConfigurationPolicyOperation()),
  );

/** Deletes a CSPM connector. When you delete a connector, Security Hub CSPM stops ingesting findings and resource data from the connected cloud provider environment. */
export const makeDeleteConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteConnectorOperation()),
  );

/** Grants permission to delete a connectorV2. */
export const makeDeleteConnectorV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteConnectorV2Operation()),
  );

/** The aggregation Region is now called the home Region. Success means AWS accepted the request. */
export const makeDeleteFindingAggregator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteFindingAggregatorOperation()),
  );

/** Deletes the insight specified by the InsightArn. */
export const makeDeleteInsight = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteInsightOperation()),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
export const makeDeleteInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteInvitationsOperation()),
  );

/** Deletes the specified member accounts from Security Hub CSPM. */
export const makeDeleteMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteMembersOperation()),
  );

/** Returns a list of the custom action targets in Security Hub CSPM in your account. This call returns one page. Use describeActionTargetsPages to read subsequent pages. */
export const makeDescribeActionTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeActionTargetsOperation()),
  );

/** Returns details about the Hub resource in your account, including the HubArn and the time when you enabled Security Hub CSPM. */
export const makeDescribeHub = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeHubOperation()),
  );

/** Returns information about the way your organization is configured in Security Hub CSPM. Only the Security Hub CSPM administrator account can invoke this operation. */
export const makeDescribeOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      describeOrganizationConfigurationOperation(),
    ),
  );

/** Returns information about product integrations in Security Hub CSPM. This call returns one page. Use describeProductsPages to read subsequent pages. */
export const makeDescribeProducts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeProductsOperation()),
  );

/** Gets information about the product integration. This call returns one page. Use describeProductsV2Pages to read subsequent pages. */
export const makeDescribeProductsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeProductsV2Operation()),
  );

/** Returns details about the service resource in your account. */
export const makeDescribeSecurityHubV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeSecurityHubV2Operation()),
  );

/** Returns a list of the available standards in Security Hub CSPM. This call returns one page. Use describeStandardsPages to read subsequent pages. */
export const makeDescribeStandards = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeStandardsOperation()),
  );

/** Returns a list of security standards controls. This call returns one page. Use describeStandardsControlsPages to read subsequent pages. */
export const makeDescribeStandardsControls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeStandardsControlsOperation()),
  );

/** Disables the integration of the specified product with Security Hub CSPM. After the integration is disabled, findings from that product are no longer sent to Security Hub CSPM. Success means AWS accepted the request. */
export const makeDisableImportFindingsForProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disableImportFindingsForProductOperation(),
    ),
  );

/** Disables a Security Hub CSPM administrator account. Can only be called by the organization management account. Success means AWS accepted the request. */
export const makeDisableOrganizationAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disableOrganizationAdminAccountOperation(),
    ),
  );

/** Disables Security Hub CSPM in your account only in the current Amazon Web Services Region. To disable Security Hub CSPM in all Regions, you must submit one request per Region where you have enabled Security Hub CSPM. Success means AWS accepted the request. */
export const makeDisableSecurityHub = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(disableSecurityHubOperation()),
  );

/** Disables an opt-in feature for the calling account in the current Amazon Web Services Region. The operation is idempotent. If the feature is already disabled, no changes are made. You cannot disable a feature that is managed by an organization policy. Success means AWS accepted the request. */
export const makeDisableSecurityHubFeatureV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disableSecurityHubFeatureV2Operation(),
    ),
  );

/** Disable the service for the current Amazon Web Services Region or specified Amazon Web Services Region. Disabling the service also disables all opt-in features that are currently enabled in that Region. Success means AWS accepted the request. */
export const makeDisableSecurityHubV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(disableSecurityHubV2Operation()),
  );

/** Disassociates the current Security Hub CSPM member account from the associated administrator account. Success means AWS accepted the request. */
export const makeDisassociateFromAdministratorAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disassociateFromAdministratorAccountOperation(),
    ),
  );

/** This method is deprecated. Instead, use DisassociateFromAdministratorAccount. Success means AWS accepted the request. */
export const makeDisassociateFromMasterAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disassociateFromMasterAccountOperation(),
    ),
  );

/** Disassociates the specified member accounts from the associated administrator account. Success means AWS accepted the request. */
export const makeDisassociateMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(disassociateMembersOperation()),
  );

/** Enables the integration of a partner product with Security Hub CSPM. Integrated products send findings to Security Hub CSPM. */
export const makeEnableImportFindingsForProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      enableImportFindingsForProductOperation(),
    ),
  );

/** Designates the Security Hub CSPM administrator account for an organization. Can only be called by the organization management account. */
export const makeEnableOrganizationAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      enableOrganizationAdminAccountOperation(),
    ),
  );

/** Enables Security Hub CSPM for your account in the current Region or the Region you specify in the request. Success means AWS accepted the request. */
export const makeEnableSecurityHub = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(enableSecurityHubOperation()),
  );

/** Enables an opt-in feature for the calling account in the current Amazon Web Services Region. The service must be enabled before you can enable a feature. The operation is idempotent. If the feature is already enabled, no changes are made. You cannot enable a feature that is managed by an organization policy. Success means AWS accepted the request. */
export const makeEnableSecurityHubFeatureV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      enableSecurityHubFeatureV2Operation(),
    ),
  );

/** Enables the service in account for the current Amazon Web Services Region or specified Amazon Web Services Region. */
export const makeEnableSecurityHubV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(enableSecurityHubV2Operation()),
  );

/** Begins the recommended policy generation to remediate a Security Hub finding. GenerateRecommendedPolicyV2 only supports findings for unused permissions. Success means AWS accepted the request. */
export const makeGenerateRecommendedPolicyV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      generateRecommendedPolicyV2Operation(),
    ),
  );

/** Provides the details for the Security Hub CSPM administrator account for the current member account. */
export const makeGetAdministratorAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getAdministratorAccountOperation()),
  );

/** Returns the configuration of the specified Aggregator V2. */
export const makeGetAggregatorV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getAggregatorV2Operation()),
  );

/** Returns an automation rule for the V2 service. */
export const makeGetAutomationRuleV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getAutomationRuleV2Operation()),
  );

/** Provides information about a configuration policy. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeGetConfigurationPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getConfigurationPolicyOperation()),
  );

/** Returns the association between a configuration and a target account, organizational unit, or the root. The configuration can be a configuration policy or self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeGetConfigurationPolicyAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      getConfigurationPolicyAssociationOperation(),
    ),
  );

/** Retrieves details for a CSPM connector based on the connector ID. */
export const makeGetConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getConnectorOperation()),
  );

/** Grants permission to retrieve details for a connectorV2 based on connector id. */
export const makeGetConnectorV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getConnectorV2Operation()),
  );

/** Returns a list of the standards that are currently enabled. This call returns one page. Use getEnabledStandardsPages to read subsequent pages. */
export const makeGetEnabledStandards = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getEnabledStandardsOperation()),
  );

/** Returns the details of a single findings export job, including its current Status, the Destination it writes to, the OutputConfiguration it was started with, and its StartedAt and EndedAt timestamps. Use this operation to poll an export job that you started with StartExportJobV2 until it reaches a terminal state (SUCCEEDED, FAILED, or CANCELLED). */
export const makeGetExportJobV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getExportJobV2Operation()),
  );

/** The aggregation Region is now called the home Region. */
export const makeGetFindingAggregator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingAggregatorOperation()),
  );

/** Returns the history of a Security Hub CSPM finding. The history includes changes made to any fields in the Amazon Web Services Security Finding Format (ASFF) except top-level timestamp fields, such as the CreatedAt and UpdatedAt fields. This call returns one page. Use getFindingHistoryPages to read subsequent pages. */
export const makeGetFindingHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingHistoryOperation()),
  );

/** Returns aggregated statistical data about findings. */
export const makeGetFindingStatisticsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingStatisticsV2Operation()),
  );

/** Returns a list of findings that match the specified criteria. This call returns one page. Use getFindingsPages to read subsequent pages. */
export const makeGetFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingsOperation()),
  );

/** Returns findings trend data based on the specified criteria. This operation helps you analyze patterns and changes in findings over time. This call returns one page. Use getFindingsTrendsV2Pages to read subsequent pages. */
export const makeGetFindingsTrendsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingsTrendsV2Operation()),
  );

/** Returns a list of findings that match the specified criteria. This call returns one page. Use getFindingsV2Pages to read subsequent pages. */
export const makeGetFindingsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingsV2Operation()),
  );

/** Lists the results of the Security Hub CSPM insight specified by the insight ARN. */
export const makeGetInsightResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getInsightResultsOperation()),
  );

/** Lists and describes insights for the specified insight ARNs. This call returns one page. Use getInsightsPages to read subsequent pages. */
export const makeGetInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getInsightsOperation()),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
export const makeGetInvitationsCount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getInvitationsCountOperation()),
  );

/** This method is deprecated. Instead, use GetAdministratorAccount. */
export const makeGetMasterAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getMasterAccountOperation()),
  );

/** Returns the details for the Security Hub CSPM member accounts for the specified account IDs. */
export const makeGetMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getMembersOperation()),
  );

/** Retrieves the recommended policy to remediate a Security Hub finding. GetRecommendedPolicyV2 only supports findings for unused permissions. This call returns one page. Use getRecommendedPolicyV2Pages to read subsequent pages. */
export const makeGetRecommendedPolicyV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getRecommendedPolicyV2Operation()),
  );

/** Retrieves remediation targets for the account, or for all member accounts if the caller is the delegated administrator. Results are sorted by priority, highest first, and are paginated. Use TargetUid or MetadataUid to scope the request to a single target or finding. This call returns one page. Use getRemediationsV2Pages to read subsequent pages. */
export const makeGetRemediationsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getRemediationsV2Operation()),
  );

/** Retrieves statistical information about Amazon Web Services resources and their associated security findings. */
export const makeGetResourcesStatisticsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getResourcesStatisticsV2Operation()),
  );

/** Returns resource trend data based on the specified criteria. This operation helps you analyze patterns and changes in resource compliance over time. This call returns one page. Use getResourcesTrendsV2Pages to read subsequent pages. */
export const makeGetResourcesTrendsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getResourcesTrendsV2Operation()),
  );

/** Returns a list of resources. This call returns one page. Use getResourcesV2Pages to read subsequent pages. */
export const makeGetResourcesV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getResourcesV2Operation()),
  );

/** Retrieves the definition of a security control. The definition includes the control title, description, Region availability, parameter definitions, and other details. */
export const makeGetSecurityControlDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      getSecurityControlDefinitionOperation(),
    ),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
export const makeInviteMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(inviteMembersOperation()),
  );

/** Retrieves a list of V2 aggregators. This call returns one page. Use listAggregatorsV2Pages to read subsequent pages. */
export const makeListAggregatorsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listAggregatorsV2Operation()),
  );

/** A list of automation rules and their metadata for the calling account. */
export const makeListAutomationRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listAutomationRulesOperation()),
  );

/** Returns a list of automation rules and metadata for the calling account. */
export const makeListAutomationRulesV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listAutomationRulesV2Operation()),
  );

/** Lists the configuration policies that the Security Hub CSPM delegated administrator has created for your organization. Only the delegated administrator can invoke this operation from the home Region. This call returns one page. Use listConfigurationPoliciesPages to read subsequent pages. */
export const makeListConfigurationPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listConfigurationPoliciesOperation()),
  );

/** Provides information about the associations for your configuration policies and self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. This call returns one page. Use listConfigurationPolicyAssociationsPages to read subsequent pages. */
export const makeListConfigurationPolicyAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listConfigurationPolicyAssociationsOperation(),
    ),
  );

/** Lists the CSPM connectors and their metadata for the calling account. */
export const makeListConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listConnectorsOperation()),
  );

/** Grants permission to retrieve a list of connectorsV2 and their metadata for the calling account. */
export const makeListConnectorsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listConnectorsV2Operation()),
  );

/** Lists all findings-generating solutions (products) that you are subscribed to receive findings from in Security Hub CSPM. This call returns one page. Use listEnabledProductsForImportPages to read subsequent pages. */
export const makeListEnabledProductsForImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listEnabledProductsForImportOperation(),
    ),
  );

/** Returns the findings export jobs in your account as a paginated list of ExportSummary objects. You can filter the results by job Status or DataType. This call returns one page. Use listExportJobsV2Pages to read subsequent pages. */
export const makeListExportJobsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listExportJobsV2Operation()),
  );

/** Retrieves the exposure findings tied to a specific remediation target. Results are sorted by previous severity, highest first, and are paginated. This call returns one page. Use listExposuresByRemediationV2Pages to read subsequent pages. */
export const makeListExposuresByRemediationV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listExposuresByRemediationV2Operation(),
    ),
  );

/** If cross-Region aggregation is enabled, then ListFindingAggregators returns the Amazon Resource Name (ARN) of the finding aggregator. You can run this operation from any Amazon Web Services Region. This call returns one page. Use listFindingAggregatorsPages to read subsequent pages. */
export const makeListFindingAggregators = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listFindingAggregatorsOperation()),
  );

/** Lists the free trial status of Security Hub features. A delegated Security Hub administrator can list the status for accounts in its organization. Any other account can list the status only for itself. Free trial status remains available after a feature is disabled. This call returns one page. Use listFreeTrialStatusesV2Pages to read subsequent pages. */
export const makeListFreeTrialStatusesV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listFreeTrialStatusesV2Operation()),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. This call returns one page. Use listInvitationsPages to read subsequent pages. */
export const makeListInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listInvitationsOperation()),
  );

/** Lists details about all member accounts for the current Security Hub CSPM administrator account. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listMembersOperation()),
  );

/** Lists the Security Hub CSPM administrator accounts. Can only be called by the organization management account. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
export const makeListOrganizationAdminAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listOrganizationAdminAccountsOperation(),
    ),
  );

/** Lists all of the security controls that apply to a specified standard. This call returns one page. Use listSecurityControlDefinitionsPages to read subsequent pages. */
export const makeListSecurityControlDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listSecurityControlDefinitionsOperation(),
    ),
  );

/** Specifies whether a control is currently enabled or disabled in each enabled standard in the calling account. This call returns one page. Use listStandardsControlAssociationsPages to read subsequent pages. */
export const makeListStandardsControlAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listStandardsControlAssociationsOperation(),
    ),
  );

/** Returns a list of tags associated with a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listTagsForResourceOperation()),
  );

/** Grants permission to complete the authorization based on input parameters. */
export const makeRegisterConnectorV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(registerConnectorV2Operation()),
  );

/** Associates a target account, organizational unit, or the root with a specified configuration. The target can be associated with a configuration policy or self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeStartConfigurationPolicyAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      startConfigurationPolicyAssociationOperation(),
    ),
  );

/** Disassociates a target account, organizational unit, or the root from a specified configuration. When you disassociate a configuration from its target, the target inherits the configuration of the closest parent. If there’s no configuration to inherit, the target retains its settings but becomes a self-managed account. A target can be disassociated from a configuration policy or self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. Success means AWS accepted the request. */
export const makeStartConfigurationPolicyDisassociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      startConfigurationPolicyDisassociationOperation(),
    ),
  );

/** Starts an ad hoc export job that writes Security Hub findings to an Amazon Simple Storage Service (Amazon S3) bucket that you own. Because the export runs asynchronously, this operation returns only the ExportJobId of the new job; it doesn't wait for the export to finish. Use GetExportJobV2 to poll the job, and ListExportJobsV2 to view the export jobs in your account. */
export const makeStartExportJobV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(startExportJobV2Operation()),
  );

/** Adds one or more tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(tagResourceOperation()),
  );

/** Removes one or more tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(untagResourceOperation()),
  );

/** Updates the name and description of a custom action target in Security Hub CSPM. Success means AWS accepted the request. */
export const makeUpdateActionTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateActionTargetOperation()),
  );

/** Udpates the configuration for the Aggregator V2. */
export const makeUpdateAggregatorV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateAggregatorV2Operation()),
  );

/** Updates a V2 automation rule. Success means AWS accepted the request. */
export const makeUpdateAutomationRuleV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateAutomationRuleV2Operation()),
  );

/** Updates a configuration policy. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeUpdateConfigurationPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateConfigurationPolicyOperation()),
  );

/** Updates a CSPM connector's configuration, such as the scope or regions for the connected cloud provider. */
export const makeUpdateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateConnectorOperation()),
  );

/** Grants permission to update a connectorV2 based on its id and input parameters. */
export const makeUpdateConnectorV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateConnectorV2Operation()),
  );

/** The aggregation Region is now called the home Region. */
export const makeUpdateFindingAggregator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateFindingAggregatorOperation()),
  );

/** UpdateFindings is a deprecated operation. Instead of UpdateFindings, use the BatchUpdateFindings operation. Success means AWS accepted the request. */
export const makeUpdateFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateFindingsOperation()),
  );

/** Updates the Security Hub CSPM insight identified by the specified insight ARN. Success means AWS accepted the request. */
export const makeUpdateInsight = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateInsightOperation()),
  );

/** Updates the configuration of your organization in Security Hub CSPM. Only the Security Hub CSPM administrator account can invoke this operation. Success means AWS accepted the request. */
export const makeUpdateOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      updateOrganizationConfigurationOperation(),
    ),
  );

/** Updates the properties of a security control. Success means AWS accepted the request. */
export const makeUpdateSecurityControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateSecurityControlOperation()),
  );

/** Updates configuration options for Security Hub CSPM. Success means AWS accepted the request. */
export const makeUpdateSecurityHubConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      updateSecurityHubConfigurationOperation(),
    ),
  );

/** Used to control whether an individual security standard control is enabled or disabled. Success means AWS accepted the request. */
export const makeUpdateStandardsControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateStandardsControlOperation()),
  );

/** The makeSecurityHubClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSecurityHubClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(securityHubService);
    const bindOperationPages = aws.bindOperationPages(securityHubService);
    const describeActionTargetsOperationDefinition =
      describeActionTargetsOperation();
    const describeProductsOperationDefinition = describeProductsOperation();
    const describeProductsV2OperationDefinition = describeProductsV2Operation();
    const describeStandardsOperationDefinition = describeStandardsOperation();
    const describeStandardsControlsOperationDefinition =
      describeStandardsControlsOperation();
    const getEnabledStandardsOperationDefinition =
      getEnabledStandardsOperation();
    const getFindingHistoryOperationDefinition = getFindingHistoryOperation();
    const getFindingsOperationDefinition = getFindingsOperation();
    const getFindingsTrendsV2OperationDefinition =
      getFindingsTrendsV2Operation();
    const getFindingsV2OperationDefinition = getFindingsV2Operation();
    const getInsightsOperationDefinition = getInsightsOperation();
    const getRecommendedPolicyV2OperationDefinition =
      getRecommendedPolicyV2Operation();
    const getRemediationsV2OperationDefinition = getRemediationsV2Operation();
    const getResourcesTrendsV2OperationDefinition =
      getResourcesTrendsV2Operation();
    const getResourcesV2OperationDefinition = getResourcesV2Operation();
    const listAggregatorsV2OperationDefinition = listAggregatorsV2Operation();
    const listConfigurationPoliciesOperationDefinition =
      listConfigurationPoliciesOperation();
    const listConfigurationPolicyAssociationsOperationDefinition =
      listConfigurationPolicyAssociationsOperation();
    const listEnabledProductsForImportOperationDefinition =
      listEnabledProductsForImportOperation();
    const listExportJobsV2OperationDefinition = listExportJobsV2Operation();
    const listExposuresByRemediationV2OperationDefinition =
      listExposuresByRemediationV2Operation();
    const listFindingAggregatorsOperationDefinition =
      listFindingAggregatorsOperation();
    const listFreeTrialStatusesV2OperationDefinition =
      listFreeTrialStatusesV2Operation();
    const listInvitationsOperationDefinition = listInvitationsOperation();
    const listMembersOperationDefinition = listMembersOperation();
    const listOrganizationAdminAccountsOperationDefinition =
      listOrganizationAdminAccountsOperation();
    const listSecurityControlDefinitionsOperationDefinition =
      listSecurityControlDefinitionsOperation();
    const listStandardsControlAssociationsOperationDefinition =
      listStandardsControlAssociationsOperation();
    return {
      /** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. Success means AWS accepted the request. */
      acceptAdministratorInvitation: bindOperation(
        acceptAdministratorInvitationOperation(),
      ),
      /** This method is deprecated. Instead, use AcceptAdministratorInvitation. Success means AWS accepted the request. */
      acceptInvitation: bindOperation(acceptInvitationOperation()),
      /** Deletes one or more automation rules. */
      batchDeleteAutomationRules: bindOperation(
        batchDeleteAutomationRulesOperation(),
      ),
      /** Disables the standards specified by the provided StandardsSubscriptionArns. */
      batchDisableStandards: bindOperation(batchDisableStandardsOperation()),
      /** Enables the standards specified by the provided StandardsArn. To obtain the ARN for a standard, use the DescribeStandards operation. */
      batchEnableStandards: bindOperation(batchEnableStandardsOperation()),
      /** Retrieves a list of details for automation rules based on rule Amazon Resource Names (ARNs). */
      batchGetAutomationRules: bindOperation(
        batchGetAutomationRulesOperation(),
      ),
      /** Returns associations between an Security Hub CSPM configuration and a batch of target accounts, organizational units, or the root. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. A configuration can refer to a configuration policy or to a self-managed configuration. */
      batchGetConfigurationPolicyAssociations: bindOperation(
        batchGetConfigurationPolicyAssociationsOperation(),
      ),
      /** Provides details about a batch of security controls for the current Amazon Web Services account and Amazon Web Services Region. */
      batchGetSecurityControls: bindOperation(
        batchGetSecurityControlsOperation(),
      ),
      /** For a batch of security controls and standards, identifies whether each control is currently enabled or disabled in a standard. */
      batchGetStandardsControlAssociations: bindOperation(
        batchGetStandardsControlAssociationsOperation(),
      ),
      /** Imports security findings generated by a finding provider into Security Hub CSPM. This action is requested by the finding provider to import its findings into Security Hub CSPM. */
      batchImportFindings: bindOperation(batchImportFindingsOperation()),
      /** Updates one or more automation rules based on rule Amazon Resource Names (ARNs) and input parameters. */
      batchUpdateAutomationRules: bindOperation(
        batchUpdateAutomationRulesOperation(),
      ),
      /** Used by Security Hub CSPM customers to update information about their investigation into one or more findings. Requested by administrator accounts or member accounts. Administrator accounts can update findings for their account and their member accounts. A member account can update findings only for their own account. Administrator and member accounts can use this operation to update the following fields and objects for one or more findings: */
      batchUpdateFindings: bindOperation(batchUpdateFindingsOperation()),
      /** Updates information about a customer's investigation into a finding. Delegated administrator accounts can update findings for their account and their member accounts. Member accounts can update findings for their own account. */
      batchUpdateFindingsV2: bindOperation(batchUpdateFindingsV2Operation()),
      /** For a batch of security controls and standards, this operation updates the enablement status of a control in a standard. */
      batchUpdateStandardsControlAssociations: bindOperation(
        batchUpdateStandardsControlAssociationsOperation(),
      ),
      /** Cancels a findings export job that is in progress. Security Hub transitions a running job to the CANCELLED state and returns the ExportJobId and its new Status. Canceling a job that is already in the CANCELLED state succeeds and returns the same result, so you can safely retry a cancel request. */
      cancelExportJobV2: bindOperation(cancelExportJobV2Operation()),
      /** Creates a custom action target in Security Hub CSPM. */
      createActionTarget: bindOperation(createActionTargetOperation()),
      /** Enables aggregation across Amazon Web Services Regions. */
      createAggregatorV2: bindOperation(createAggregatorV2Operation()),
      /** Creates an automation rule based on input parameters. */
      createAutomationRule: bindOperation(createAutomationRuleOperation()),
      /** Creates a V2 automation rule. */
      createAutomationRuleV2: bindOperation(createAutomationRuleV2Operation()),
      /** Creates a configuration policy with the defined configuration. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
      createConfigurationPolicy: bindOperation(
        createConfigurationPolicyOperation(),
      ),
      /** Creates a connector to a third-party cloud provider in Security Hub CSPM. A connector establishes a connection between Security Hub CSPM and a third-party cloud provider, enabling Security Hub CSPM to ingest security findings and resource data from the connected environment. */
      createConnector: bindOperation(createConnectorOperation()),
      /** Grants permission to create a connectorV2 based on input parameters. */
      createConnectorV2: bindOperation(createConnectorV2Operation()),
      /** The aggregation Region is now called the home Region. */
      createFindingAggregator: bindOperation(
        createFindingAggregatorOperation(),
      ),
      /** Creates a custom insight in Security Hub CSPM. An insight is a consolidation of findings that relate to a security issue that requires attention or remediation. */
      createInsight: bindOperation(createInsightOperation()),
      /** Creates a member association in Security Hub CSPM between the specified accounts and the account used to make the request, which is the administrator account. If you are integrated with Organizations, then the administrator account is designated by the organization management account. */
      createMembers: bindOperation(createMembersOperation()),
      /** Grants permission to create a ticket in the chosen ITSM based on finding information for the provided finding metadata UID. */
      createTicketV2: bindOperation(createTicketV2Operation()),
      /** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
      declineInvitations: bindOperation(declineInvitationsOperation()),
      /** Deletes a custom action target from Security Hub CSPM. */
      deleteActionTarget: bindOperation(deleteActionTargetOperation()),
      /** Deletes the Aggregator V2. Success means AWS accepted the request. */
      deleteAggregatorV2: bindOperation(deleteAggregatorV2Operation()),
      /** Deletes a V2 automation rule. Success means AWS accepted the request. */
      deleteAutomationRuleV2: bindOperation(deleteAutomationRuleV2Operation()),
      /** Deletes a configuration policy. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. For the deletion to succeed, you must first disassociate a configuration policy from target accounts, organizational units, or the root by invoking the StartConfigurationPolicyDisassociation operation. Success means AWS accepted the request. */
      deleteConfigurationPolicy: bindOperation(
        deleteConfigurationPolicyOperation(),
      ),
      /** Deletes a CSPM connector. When you delete a connector, Security Hub CSPM stops ingesting findings and resource data from the connected cloud provider environment. */
      deleteConnector: bindOperation(deleteConnectorOperation()),
      /** Grants permission to delete a connectorV2. */
      deleteConnectorV2: bindOperation(deleteConnectorV2Operation()),
      /** The aggregation Region is now called the home Region. Success means AWS accepted the request. */
      deleteFindingAggregator: bindOperation(
        deleteFindingAggregatorOperation(),
      ),
      /** Deletes the insight specified by the InsightArn. */
      deleteInsight: bindOperation(deleteInsightOperation()),
      /** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
      deleteInvitations: bindOperation(deleteInvitationsOperation()),
      /** Deletes the specified member accounts from Security Hub CSPM. */
      deleteMembers: bindOperation(deleteMembersOperation()),
      /** Returns a list of the custom action targets in Security Hub CSPM in your account. This call returns one page. Use describeActionTargetsPages to read subsequent pages. */
      describeActionTargets: bindOperation(
        describeActionTargetsOperationDefinition,
      ),
      /** Returns details about the Hub resource in your account, including the HubArn and the time when you enabled Security Hub CSPM. */
      describeHub: bindOperation(describeHubOperation()),
      /** Returns information about the way your organization is configured in Security Hub CSPM. Only the Security Hub CSPM administrator account can invoke this operation. */
      describeOrganizationConfiguration: bindOperation(
        describeOrganizationConfigurationOperation(),
      ),
      /** Returns information about product integrations in Security Hub CSPM. This call returns one page. Use describeProductsPages to read subsequent pages. */
      describeProducts: bindOperation(describeProductsOperationDefinition),
      /** Gets information about the product integration. This call returns one page. Use describeProductsV2Pages to read subsequent pages. */
      describeProductsV2: bindOperation(describeProductsV2OperationDefinition),
      /** Returns details about the service resource in your account. */
      describeSecurityHubV2: bindOperation(describeSecurityHubV2Operation()),
      /** Returns a list of the available standards in Security Hub CSPM. This call returns one page. Use describeStandardsPages to read subsequent pages. */
      describeStandards: bindOperation(describeStandardsOperationDefinition),
      /** Returns a list of security standards controls. This call returns one page. Use describeStandardsControlsPages to read subsequent pages. */
      describeStandardsControls: bindOperation(
        describeStandardsControlsOperationDefinition,
      ),
      /** Disables the integration of the specified product with Security Hub CSPM. After the integration is disabled, findings from that product are no longer sent to Security Hub CSPM. Success means AWS accepted the request. */
      disableImportFindingsForProduct: bindOperation(
        disableImportFindingsForProductOperation(),
      ),
      /** Disables a Security Hub CSPM administrator account. Can only be called by the organization management account. Success means AWS accepted the request. */
      disableOrganizationAdminAccount: bindOperation(
        disableOrganizationAdminAccountOperation(),
      ),
      /** Disables Security Hub CSPM in your account only in the current Amazon Web Services Region. To disable Security Hub CSPM in all Regions, you must submit one request per Region where you have enabled Security Hub CSPM. Success means AWS accepted the request. */
      disableSecurityHub: bindOperation(disableSecurityHubOperation()),
      /** Disables an opt-in feature for the calling account in the current Amazon Web Services Region. The operation is idempotent. If the feature is already disabled, no changes are made. You cannot disable a feature that is managed by an organization policy. Success means AWS accepted the request. */
      disableSecurityHubFeatureV2: bindOperation(
        disableSecurityHubFeatureV2Operation(),
      ),
      /** Disable the service for the current Amazon Web Services Region or specified Amazon Web Services Region. Disabling the service also disables all opt-in features that are currently enabled in that Region. Success means AWS accepted the request. */
      disableSecurityHubV2: bindOperation(disableSecurityHubV2Operation()),
      /** Disassociates the current Security Hub CSPM member account from the associated administrator account. Success means AWS accepted the request. */
      disassociateFromAdministratorAccount: bindOperation(
        disassociateFromAdministratorAccountOperation(),
      ),
      /** This method is deprecated. Instead, use DisassociateFromAdministratorAccount. Success means AWS accepted the request. */
      disassociateFromMasterAccount: bindOperation(
        disassociateFromMasterAccountOperation(),
      ),
      /** Disassociates the specified member accounts from the associated administrator account. Success means AWS accepted the request. */
      disassociateMembers: bindOperation(disassociateMembersOperation()),
      /** Enables the integration of a partner product with Security Hub CSPM. Integrated products send findings to Security Hub CSPM. */
      enableImportFindingsForProduct: bindOperation(
        enableImportFindingsForProductOperation(),
      ),
      /** Designates the Security Hub CSPM administrator account for an organization. Can only be called by the organization management account. */
      enableOrganizationAdminAccount: bindOperation(
        enableOrganizationAdminAccountOperation(),
      ),
      /** Enables Security Hub CSPM for your account in the current Region or the Region you specify in the request. Success means AWS accepted the request. */
      enableSecurityHub: bindOperation(enableSecurityHubOperation()),
      /** Enables an opt-in feature for the calling account in the current Amazon Web Services Region. The service must be enabled before you can enable a feature. The operation is idempotent. If the feature is already enabled, no changes are made. You cannot enable a feature that is managed by an organization policy. Success means AWS accepted the request. */
      enableSecurityHubFeatureV2: bindOperation(
        enableSecurityHubFeatureV2Operation(),
      ),
      /** Enables the service in account for the current Amazon Web Services Region or specified Amazon Web Services Region. */
      enableSecurityHubV2: bindOperation(enableSecurityHubV2Operation()),
      /** Begins the recommended policy generation to remediate a Security Hub finding. GenerateRecommendedPolicyV2 only supports findings for unused permissions. Success means AWS accepted the request. */
      generateRecommendedPolicyV2: bindOperation(
        generateRecommendedPolicyV2Operation(),
      ),
      /** Provides the details for the Security Hub CSPM administrator account for the current member account. */
      getAdministratorAccount: bindOperation(
        getAdministratorAccountOperation(),
      ),
      /** Returns the configuration of the specified Aggregator V2. */
      getAggregatorV2: bindOperation(getAggregatorV2Operation()),
      /** Returns an automation rule for the V2 service. */
      getAutomationRuleV2: bindOperation(getAutomationRuleV2Operation()),
      /** Provides information about a configuration policy. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
      getConfigurationPolicy: bindOperation(getConfigurationPolicyOperation()),
      /** Returns the association between a configuration and a target account, organizational unit, or the root. The configuration can be a configuration policy or self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
      getConfigurationPolicyAssociation: bindOperation(
        getConfigurationPolicyAssociationOperation(),
      ),
      /** Retrieves details for a CSPM connector based on the connector ID. */
      getConnector: bindOperation(getConnectorOperation()),
      /** Grants permission to retrieve details for a connectorV2 based on connector id. */
      getConnectorV2: bindOperation(getConnectorV2Operation()),
      /** Returns a list of the standards that are currently enabled. This call returns one page. Use getEnabledStandardsPages to read subsequent pages. */
      getEnabledStandards: bindOperation(
        getEnabledStandardsOperationDefinition,
      ),
      /** Returns the details of a single findings export job, including its current Status, the Destination it writes to, the OutputConfiguration it was started with, and its StartedAt and EndedAt timestamps. Use this operation to poll an export job that you started with StartExportJobV2 until it reaches a terminal state (SUCCEEDED, FAILED, or CANCELLED). */
      getExportJobV2: bindOperation(getExportJobV2Operation()),
      /** The aggregation Region is now called the home Region. */
      getFindingAggregator: bindOperation(getFindingAggregatorOperation()),
      /** Returns the history of a Security Hub CSPM finding. The history includes changes made to any fields in the Amazon Web Services Security Finding Format (ASFF) except top-level timestamp fields, such as the CreatedAt and UpdatedAt fields. This call returns one page. Use getFindingHistoryPages to read subsequent pages. */
      getFindingHistory: bindOperation(getFindingHistoryOperationDefinition),
      /** Returns aggregated statistical data about findings. */
      getFindingStatisticsV2: bindOperation(getFindingStatisticsV2Operation()),
      /** Returns a list of findings that match the specified criteria. This call returns one page. Use getFindingsPages to read subsequent pages. */
      getFindings: bindOperation(getFindingsOperationDefinition),
      /** Returns findings trend data based on the specified criteria. This operation helps you analyze patterns and changes in findings over time. This call returns one page. Use getFindingsTrendsV2Pages to read subsequent pages. */
      getFindingsTrendsV2: bindOperation(
        getFindingsTrendsV2OperationDefinition,
      ),
      /** Returns a list of findings that match the specified criteria. This call returns one page. Use getFindingsV2Pages to read subsequent pages. */
      getFindingsV2: bindOperation(getFindingsV2OperationDefinition),
      /** Lists the results of the Security Hub CSPM insight specified by the insight ARN. */
      getInsightResults: bindOperation(getInsightResultsOperation()),
      /** Lists and describes insights for the specified insight ARNs. This call returns one page. Use getInsightsPages to read subsequent pages. */
      getInsights: bindOperation(getInsightsOperationDefinition),
      /** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
      getInvitationsCount: bindOperation(getInvitationsCountOperation()),
      /** This method is deprecated. Instead, use GetAdministratorAccount. */
      getMasterAccount: bindOperation(getMasterAccountOperation()),
      /** Returns the details for the Security Hub CSPM member accounts for the specified account IDs. */
      getMembers: bindOperation(getMembersOperation()),
      /** Retrieves the recommended policy to remediate a Security Hub finding. GetRecommendedPolicyV2 only supports findings for unused permissions. This call returns one page. Use getRecommendedPolicyV2Pages to read subsequent pages. */
      getRecommendedPolicyV2: bindOperation(
        getRecommendedPolicyV2OperationDefinition,
      ),
      /** Retrieves remediation targets for the account, or for all member accounts if the caller is the delegated administrator. Results are sorted by priority, highest first, and are paginated. Use TargetUid or MetadataUid to scope the request to a single target or finding. This call returns one page. Use getRemediationsV2Pages to read subsequent pages. */
      getRemediationsV2: bindOperation(getRemediationsV2OperationDefinition),
      /** Retrieves statistical information about Amazon Web Services resources and their associated security findings. */
      getResourcesStatisticsV2: bindOperation(
        getResourcesStatisticsV2Operation(),
      ),
      /** Returns resource trend data based on the specified criteria. This operation helps you analyze patterns and changes in resource compliance over time. This call returns one page. Use getResourcesTrendsV2Pages to read subsequent pages. */
      getResourcesTrendsV2: bindOperation(
        getResourcesTrendsV2OperationDefinition,
      ),
      /** Returns a list of resources. This call returns one page. Use getResourcesV2Pages to read subsequent pages. */
      getResourcesV2: bindOperation(getResourcesV2OperationDefinition),
      /** Retrieves the definition of a security control. The definition includes the control title, description, Region availability, parameter definitions, and other details. */
      getSecurityControlDefinition: bindOperation(
        getSecurityControlDefinitionOperation(),
      ),
      /** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
      inviteMembers: bindOperation(inviteMembersOperation()),
      /** Retrieves a list of V2 aggregators. This call returns one page. Use listAggregatorsV2Pages to read subsequent pages. */
      listAggregatorsV2: bindOperation(listAggregatorsV2OperationDefinition),
      /** A list of automation rules and their metadata for the calling account. */
      listAutomationRules: bindOperation(listAutomationRulesOperation()),
      /** Returns a list of automation rules and metadata for the calling account. */
      listAutomationRulesV2: bindOperation(listAutomationRulesV2Operation()),
      /** Lists the configuration policies that the Security Hub CSPM delegated administrator has created for your organization. Only the delegated administrator can invoke this operation from the home Region. This call returns one page. Use listConfigurationPoliciesPages to read subsequent pages. */
      listConfigurationPolicies: bindOperation(
        listConfigurationPoliciesOperationDefinition,
      ),
      /** Provides information about the associations for your configuration policies and self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. This call returns one page. Use listConfigurationPolicyAssociationsPages to read subsequent pages. */
      listConfigurationPolicyAssociations: bindOperation(
        listConfigurationPolicyAssociationsOperationDefinition,
      ),
      /** Lists the CSPM connectors and their metadata for the calling account. */
      listConnectors: bindOperation(listConnectorsOperation()),
      /** Grants permission to retrieve a list of connectorsV2 and their metadata for the calling account. */
      listConnectorsV2: bindOperation(listConnectorsV2Operation()),
      /** Lists all findings-generating solutions (products) that you are subscribed to receive findings from in Security Hub CSPM. This call returns one page. Use listEnabledProductsForImportPages to read subsequent pages. */
      listEnabledProductsForImport: bindOperation(
        listEnabledProductsForImportOperationDefinition,
      ),
      /** Returns the findings export jobs in your account as a paginated list of ExportSummary objects. You can filter the results by job Status or DataType. This call returns one page. Use listExportJobsV2Pages to read subsequent pages. */
      listExportJobsV2: bindOperation(listExportJobsV2OperationDefinition),
      /** Retrieves the exposure findings tied to a specific remediation target. Results are sorted by previous severity, highest first, and are paginated. This call returns one page. Use listExposuresByRemediationV2Pages to read subsequent pages. */
      listExposuresByRemediationV2: bindOperation(
        listExposuresByRemediationV2OperationDefinition,
      ),
      /** If cross-Region aggregation is enabled, then ListFindingAggregators returns the Amazon Resource Name (ARN) of the finding aggregator. You can run this operation from any Amazon Web Services Region. This call returns one page. Use listFindingAggregatorsPages to read subsequent pages. */
      listFindingAggregators: bindOperation(
        listFindingAggregatorsOperationDefinition,
      ),
      /** Lists the free trial status of Security Hub features. A delegated Security Hub administrator can list the status for accounts in its organization. Any other account can list the status only for itself. Free trial status remains available after a feature is disabled. This call returns one page. Use listFreeTrialStatusesV2Pages to read subsequent pages. */
      listFreeTrialStatusesV2: bindOperation(
        listFreeTrialStatusesV2OperationDefinition,
      ),
      /** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. This call returns one page. Use listInvitationsPages to read subsequent pages. */
      listInvitations: bindOperation(listInvitationsOperationDefinition),
      /** Lists details about all member accounts for the current Security Hub CSPM administrator account. This call returns one page. Use listMembersPages to read subsequent pages. */
      listMembers: bindOperation(listMembersOperationDefinition),
      /** Lists the Security Hub CSPM administrator accounts. Can only be called by the organization management account. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
      listOrganizationAdminAccounts: bindOperation(
        listOrganizationAdminAccountsOperationDefinition,
      ),
      /** Lists all of the security controls that apply to a specified standard. This call returns one page. Use listSecurityControlDefinitionsPages to read subsequent pages. */
      listSecurityControlDefinitions: bindOperation(
        listSecurityControlDefinitionsOperationDefinition,
      ),
      /** Specifies whether a control is currently enabled or disabled in each enabled standard in the calling account. This call returns one page. Use listStandardsControlAssociationsPages to read subsequent pages. */
      listStandardsControlAssociations: bindOperation(
        listStandardsControlAssociationsOperationDefinition,
      ),
      /** Returns a list of tags associated with a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Grants permission to complete the authorization based on input parameters. */
      registerConnectorV2: bindOperation(registerConnectorV2Operation()),
      /** Associates a target account, organizational unit, or the root with a specified configuration. The target can be associated with a configuration policy or self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
      startConfigurationPolicyAssociation: bindOperation(
        startConfigurationPolicyAssociationOperation(),
      ),
      /** Disassociates a target account, organizational unit, or the root from a specified configuration. When you disassociate a configuration from its target, the target inherits the configuration of the closest parent. If there’s no configuration to inherit, the target retains its settings but becomes a self-managed account. A target can be disassociated from a configuration policy or self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. Success means AWS accepted the request. */
      startConfigurationPolicyDisassociation: bindOperation(
        startConfigurationPolicyDisassociationOperation(),
      ),
      /** Starts an ad hoc export job that writes Security Hub findings to an Amazon Simple Storage Service (Amazon S3) bucket that you own. Because the export runs asynchronously, this operation returns only the ExportJobId of the new job; it doesn't wait for the export to finish. Use GetExportJobV2 to poll the job, and ListExportJobsV2 to view the export jobs in your account. */
      startExportJobV2: bindOperation(startExportJobV2Operation()),
      /** Adds one or more tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the name and description of a custom action target in Security Hub CSPM. Success means AWS accepted the request. */
      updateActionTarget: bindOperation(updateActionTargetOperation()),
      /** Udpates the configuration for the Aggregator V2. */
      updateAggregatorV2: bindOperation(updateAggregatorV2Operation()),
      /** Updates a V2 automation rule. Success means AWS accepted the request. */
      updateAutomationRuleV2: bindOperation(updateAutomationRuleV2Operation()),
      /** Updates a configuration policy. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
      updateConfigurationPolicy: bindOperation(
        updateConfigurationPolicyOperation(),
      ),
      /** Updates a CSPM connector's configuration, such as the scope or regions for the connected cloud provider. */
      updateConnector: bindOperation(updateConnectorOperation()),
      /** Grants permission to update a connectorV2 based on its id and input parameters. */
      updateConnectorV2: bindOperation(updateConnectorV2Operation()),
      /** The aggregation Region is now called the home Region. */
      updateFindingAggregator: bindOperation(
        updateFindingAggregatorOperation(),
      ),
      /** UpdateFindings is a deprecated operation. Instead of UpdateFindings, use the BatchUpdateFindings operation. Success means AWS accepted the request. */
      updateFindings: bindOperation(updateFindingsOperation()),
      /** Updates the Security Hub CSPM insight identified by the specified insight ARN. Success means AWS accepted the request. */
      updateInsight: bindOperation(updateInsightOperation()),
      /** Updates the configuration of your organization in Security Hub CSPM. Only the Security Hub CSPM administrator account can invoke this operation. Success means AWS accepted the request. */
      updateOrganizationConfiguration: bindOperation(
        updateOrganizationConfigurationOperation(),
      ),
      /** Updates the properties of a security control. Success means AWS accepted the request. */
      updateSecurityControl: bindOperation(updateSecurityControlOperation()),
      /** Updates configuration options for Security Hub CSPM. Success means AWS accepted the request. */
      updateSecurityHubConfiguration: bindOperation(
        updateSecurityHubConfigurationOperation(),
      ),
      /** Used to control whether an individual security standard control is enabled or disabled. Success means AWS accepted the request. */
      updateStandardsControl: bindOperation(updateStandardsControlOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeActionTargetsPages: bindOperationPages(
        describeActionTargetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeProductsPages: bindOperationPages(
        describeProductsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeProductsV2Pages: bindOperationPages(
        describeProductsV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeStandardsPages: bindOperationPages(
        describeStandardsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeStandardsControlsPages: bindOperationPages(
        describeStandardsControlsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEnabledStandardsPages: bindOperationPages(
        getEnabledStandardsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFindingHistoryPages: bindOperationPages(
        getFindingHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFindingsPages: bindOperationPages(getFindingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFindingsTrendsV2Pages: bindOperationPages(
        getFindingsTrendsV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFindingsV2Pages: bindOperationPages(getFindingsV2OperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getInsightsPages: bindOperationPages(getInsightsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getRecommendedPolicyV2Pages: bindOperationPages(
        getRecommendedPolicyV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getRemediationsV2Pages: bindOperationPages(
        getRemediationsV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getResourcesTrendsV2Pages: bindOperationPages(
        getResourcesTrendsV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getResourcesV2Pages: bindOperationPages(
        getResourcesV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAggregatorsV2Pages: bindOperationPages(
        listAggregatorsV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationPoliciesPages: bindOperationPages(
        listConfigurationPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationPolicyAssociationsPages: bindOperationPages(
        listConfigurationPolicyAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnabledProductsForImportPages: bindOperationPages(
        listEnabledProductsForImportOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExportJobsV2Pages: bindOperationPages(
        listExportJobsV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExposuresByRemediationV2Pages: bindOperationPages(
        listExposuresByRemediationV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingAggregatorsPages: bindOperationPages(
        listFindingAggregatorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFreeTrialStatusesV2Pages: bindOperationPages(
        listFreeTrialStatusesV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvitationsPages: bindOperationPages(
        listInvitationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMembersPages: bindOperationPages(listMembersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationAdminAccountsPages: bindOperationPages(
        listOrganizationAdminAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSecurityControlDefinitionsPages: bindOperationPages(
        listSecurityControlDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStandardsControlAssociationsPages: bindOperationPages(
        listStandardsControlAssociationsOperationDefinition,
      ),
    };
  },
);
