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
  AcceptAdministratorInvitationRequest,
  AcceptInvitationRequest,
  AccessDeniedException,
  BatchDeleteAutomationRulesRequest,
  BatchDeleteAutomationRulesResponseContent,
  BatchDisableStandardsRequest,
  BatchDisableStandardsResponseContent,
  BatchEnableStandardsRequest,
  BatchEnableStandardsResponseContent,
  BatchGetAutomationRulesRequest,
  BatchGetAutomationRulesResponseContent,
  BatchGetConfigurationPolicyAssociationsRequest,
  BatchGetConfigurationPolicyAssociationsResponseContent,
  BatchGetSecurityControlsRequest,
  BatchGetSecurityControlsResponseContent,
  BatchGetStandardsControlAssociationsRequest,
  BatchGetStandardsControlAssociationsResponseContent,
  BatchImportFindingsRequest,
  BatchImportFindingsResponseContent,
  BatchUpdateAutomationRulesRequest,
  BatchUpdateAutomationRulesResponseContent,
  BatchUpdateFindingsRequest,
  BatchUpdateFindingsResponseContent,
  BatchUpdateFindingsV2Request,
  BatchUpdateFindingsV2ResponseContent,
  BatchUpdateStandardsControlAssociationsRequest,
  BatchUpdateStandardsControlAssociationsResponseContent,
  CancelExportJobV2Request,
  CancelExportJobV2ResponseContent,
  ConflictException,
  CreateActionTargetRequest,
  CreateActionTargetResponseContent,
  CreateAggregatorV2Request,
  CreateAggregatorV2ResponseContent,
  CreateAutomationRuleRequest,
  CreateAutomationRuleResponseContent,
  CreateAutomationRuleV2Request,
  CreateAutomationRuleV2ResponseContent,
  CreateConfigurationPolicyRequest,
  CreateConfigurationPolicyResponseContent,
  CreateConnectorRequest,
  CreateConnectorResponseContent,
  CreateConnectorV2Request,
  CreateConnectorV2ResponseContent,
  CreateFindingAggregatorRequest,
  CreateFindingAggregatorResponseContent,
  CreateInsightRequest,
  CreateInsightResponseContent,
  CreateMembersRequest,
  CreateMembersResponseContent,
  CreateProviderDeploymentRequest,
  CreateProviderDeploymentResponseContent,
  CreateProviderTenantRequest,
  CreateProviderTenantResponseContent,
  CreateTicketV2Request,
  CreateTicketV2ResponseContent,
  DeclineInvitationsRequest,
  DeclineInvitationsResponseContent,
  DeleteActionTargetRequest,
  DeleteActionTargetResponseContent,
  DeleteAggregatorV2Request,
  DeleteAutomationRuleV2Request,
  DeleteConfigurationPolicyRequest,
  DeleteConnectorRequest,
  DeleteConnectorResponseContent,
  DeleteConnectorV2Request,
  DeleteConnectorV2ResponseContent,
  DeleteFindingAggregatorRequest,
  DeleteInsightRequest,
  DeleteInsightResponseContent,
  DeleteInvitationsRequest,
  DeleteInvitationsResponseContent,
  DeleteMembersRequest,
  DeleteMembersResponseContent,
  DeleteProviderDeploymentRequest,
  DeleteProviderDeploymentResponseContent,
  DeleteProviderTenantRequest,
  DeleteProviderTenantResponseContent,
  DescribeActionTargetsRequest,
  DescribeActionTargetsResponseContent,
  DescribeHubRequest,
  DescribeHubResponseContent,
  DescribeOrganizationConfigurationRequest,
  DescribeOrganizationConfigurationResponseContent,
  DescribeProductsRequest,
  DescribeProductsResponseContent,
  DescribeProductsV2Request,
  DescribeProductsV2ResponseContent,
  DescribeSecurityHubV2Request,
  DescribeSecurityHubV2ResponseContent,
  DescribeStandardsControlsRequest,
  DescribeStandardsControlsResponseContent,
  DescribeStandardsRequest,
  DescribeStandardsResponseContent,
  DisableImportFindingsForProductRequest,
  DisableOrganizationAdminAccountRequest,
  DisableSecurityHubFeatureV2Request,
  DisableSecurityHubRequest,
  DisableSecurityHubV2Request,
  DisassociateFromAdministratorAccountRequest,
  DisassociateFromMasterAccountRequest,
  DisassociateMembersRequest,
  EnableImportFindingsForProductRequest,
  EnableImportFindingsForProductResponseContent,
  EnableOrganizationAdminAccountRequest,
  EnableOrganizationAdminAccountResponseContent,
  EnableSecurityHubFeatureV2Request,
  EnableSecurityHubRequest,
  EnableSecurityHubV2Request,
  EnableSecurityHubV2ResponseContent,
  GenerateRecommendedPolicyV2Request,
  GetAdministratorAccountRequest,
  GetAdministratorAccountResponseContent,
  GetAggregatorV2Request,
  GetAggregatorV2ResponseContent,
  GetAutomationRuleV2Request,
  GetAutomationRuleV2ResponseContent,
  GetConfigurationPolicyAssociationRequest,
  GetConfigurationPolicyAssociationResponseContent,
  GetConfigurationPolicyRequest,
  GetConfigurationPolicyResponseContent,
  GetConnectorRequest,
  GetConnectorResponseContent,
  GetConnectorV2Request,
  GetConnectorV2ResponseContent,
  GetEnabledStandardsRequest,
  GetEnabledStandardsResponseContent,
  GetExportJobV2Request,
  GetExportJobV2ResponseContent,
  GetFindingAggregatorRequest,
  GetFindingAggregatorResponseContent,
  GetFindingHistoryRequest,
  GetFindingHistoryResponseContent,
  GetFindingStatisticsV2Request,
  GetFindingStatisticsV2ResponseContent,
  GetFindingsRequest,
  GetFindingsResponseContent,
  GetFindingsTrendsV2Request,
  GetFindingsTrendsV2ResponseContent,
  GetFindingsV2Request,
  GetFindingsV2ResponseContent,
  GetInsightResultsRequest,
  GetInsightResultsResponseContent,
  GetInsightsRequest,
  GetInsightsResponseContent,
  GetInvitationsCountRequest,
  GetInvitationsCountResponseContent,
  GetMasterAccountRequest,
  GetMasterAccountResponseContent,
  GetMembersRequest,
  GetMembersResponseContent,
  GetProviderDeploymentRequest,
  GetProviderDeploymentResponseContent,
  GetProviderTenantRequest,
  GetProviderTenantResponseContent,
  GetRecommendedPolicyV2Request,
  GetRecommendedPolicyV2ResponseContent,
  GetRemediationsV2Request,
  GetRemediationsV2ResponseContent,
  GetResourcesStatisticsV2Request,
  GetResourcesStatisticsV2ResponseContent,
  GetResourcesTrendsV2Request,
  GetResourcesTrendsV2ResponseContent,
  GetResourcesV2Request,
  GetResourcesV2ResponseContent,
  GetSecurityControlDefinitionRequest,
  GetSecurityControlDefinitionResponseContent,
  GetSoftwareResourcesV2Request,
  GetSoftwareResourcesV2ResponseContent,
  GetSoftwareStatisticsV2Request,
  GetSoftwareStatisticsV2ResponseContent,
  GetSoftwareV2Request,
  GetSoftwareV2ResponseContent,
  InternalException,
  InternalServerException,
  InvalidAccessException,
  InvalidInputException,
  InviteMembersRequest,
  InviteMembersResponseContent,
  LimitExceededException,
  ListAggregatorsV2Request,
  ListAggregatorsV2ResponseContent,
  ListAutomationRulesRequest,
  ListAutomationRulesResponseContent,
  ListAutomationRulesV2Request,
  ListAutomationRulesV2ResponseContent,
  ListConfigurationPoliciesRequest,
  ListConfigurationPoliciesResponseContent,
  ListConfigurationPolicyAssociationsRequest,
  ListConfigurationPolicyAssociationsResponseContent,
  ListConnectorsRequest,
  ListConnectorsResponseContent,
  ListConnectorsV2Request,
  ListConnectorsV2ResponseContent,
  ListEnabledProductsForImportRequest,
  ListEnabledProductsForImportResponseContent,
  ListExportJobsV2Request,
  ListExportJobsV2ResponseContent,
  ListExposuresByRemediationV2Request,
  ListExposuresByRemediationV2ResponseContent,
  ListFindingAggregatorsRequest,
  ListFindingAggregatorsResponseContent,
  ListFreeTrialStatusesV2Request,
  ListFreeTrialStatusesV2ResponseContent,
  ListInvitationsRequest,
  ListInvitationsResponseContent,
  ListMembersRequest,
  ListMembersResponseContent,
  ListOrganizationAdminAccountsRequest,
  ListOrganizationAdminAccountsResponseContent,
  ListProviderDeploymentsRequest,
  ListProviderDeploymentsResponseContent,
  ListProviderTenantsRequest,
  ListProviderTenantsResponseContent,
  ListSecurityControlDefinitionsRequest,
  ListSecurityControlDefinitionsResponseContent,
  ListStandardsControlAssociationsRequest,
  ListStandardsControlAssociationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  OrganizationalUnitNotFoundException,
  OrganizationNotFoundException,
  PutProviderParametersRequest,
  PutProviderParametersResponseContent,
  RegisterConnectorV2Request,
  RegisterConnectorV2ResponseContent,
  ResourceConflictException,
  ResourceInUseException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartConfigurationPolicyAssociationRequest,
  StartConfigurationPolicyAssociationResponseContent,
  StartConfigurationPolicyDisassociationRequest,
  StartExportJobV2Request,
  StartExportJobV2ResponseContent,
  StartProviderDeploymentRequest,
  StartProviderDeploymentResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateActionTargetRequest,
  UpdateAggregatorV2Request,
  UpdateAggregatorV2ResponseContent,
  UpdateAutomationRuleV2Request,
  UpdateConfigurationPolicyRequest,
  UpdateConfigurationPolicyResponseContent,
  UpdateConnectorRequest,
  UpdateConnectorResponseContent,
  UpdateConnectorV2Request,
  UpdateConnectorV2ResponseContent,
  UpdateFindingAggregatorRequest,
  UpdateFindingAggregatorResponseContent,
  UpdateFindingsRequest,
  UpdateInsightRequest,
  UpdateOrganizationConfigurationRequest,
  UpdateProviderDeploymentRequest,
  UpdateProviderDeploymentResponseContent,
  UpdateProviderTenantRequest,
  UpdateProviderTenantResponseContent,
  UpdateSecurityControlRequest,
  UpdateSecurityHubConfigurationRequest,
  UpdateSecurityHubV2Request,
  UpdateSecurityHubV2ResponseContent,
  UpdateStandardsControlRequest,
  ValidationException,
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
  schema: InternalException,
};

const securityHubErrorInvalidAccessException = {
  name: "InvalidAccessException",
  retryable: null,
  schema: InvalidAccessException,
};

const securityHubErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: InvalidInputException,
};

const securityHubErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const securityHubErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const securityHubErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const securityHubErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const securityHubErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const securityHubErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const securityHubErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const securityHubErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: ResourceConflictException,
};

const securityHubErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const securityHubErrorOrganizationalUnitNotFoundException = {
  name: "OrganizationalUnitNotFoundException",
  retryable: null,
  schema: OrganizationalUnitNotFoundException,
};

const securityHubErrorOrganizationNotFoundException = {
  name: "OrganizationNotFoundException",
  retryable: null,
  schema: OrganizationNotFoundException,
};

const securityHubErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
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
      payload: AcceptAdministratorInvitationRequest.mapFields(
        pick(["AdministratorId", "InvitationId"]),
      ),
    },
    input: AcceptAdministratorInvitationRequest,
    output: Empty(200),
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
      payload: AcceptInvitationRequest.mapFields(
        pick(["MasterId", "InvitationId"]),
      ),
    },
    input: AcceptInvitationRequest,
    output: Empty(200),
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
      payload: BatchDeleteAutomationRulesRequest.mapFields(
        pick(["AutomationRulesArns"]),
      ),
    },
    input: BatchDeleteAutomationRulesRequest,
    output: BatchDeleteAutomationRulesResponseContent,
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
      payload: BatchDisableStandardsRequest.mapFields(
        pick(["StandardsSubscriptionArns"]),
      ),
    },
    input: BatchDisableStandardsRequest,
    output: BatchDisableStandardsResponseContent,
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
      payload: BatchEnableStandardsRequest.mapFields(
        pick(["StandardsSubscriptionRequests"]),
      ),
    },
    input: BatchEnableStandardsRequest,
    output: BatchEnableStandardsResponseContent,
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
      payload: BatchGetAutomationRulesRequest.mapFields(
        pick(["AutomationRulesArns"]),
      ),
    },
    input: BatchGetAutomationRulesRequest,
    output: BatchGetAutomationRulesResponseContent,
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
      payload: BatchGetConfigurationPolicyAssociationsRequest.mapFields(
        pick(["ConfigurationPolicyAssociationIdentifiers"]),
      ),
    },
    input: BatchGetConfigurationPolicyAssociationsRequest,
    output: BatchGetConfigurationPolicyAssociationsResponseContent,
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
      payload: BatchGetSecurityControlsRequest.mapFields(
        pick(["SecurityControlIds"]),
      ),
    },
    input: BatchGetSecurityControlsRequest,
    output: BatchGetSecurityControlsResponseContent,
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
      payload: BatchGetStandardsControlAssociationsRequest.mapFields(
        pick(["StandardsControlAssociationIds"]),
      ),
    },
    input: BatchGetStandardsControlAssociationsRequest,
    output: BatchGetStandardsControlAssociationsResponseContent,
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
      payload: BatchImportFindingsRequest.mapFields(pick(["Findings"])),
    },
    input: BatchImportFindingsRequest,
    output: BatchImportFindingsResponseContent,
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
      payload: BatchUpdateAutomationRulesRequest.mapFields(
        pick(["UpdateAutomationRulesRequestItems"]),
      ),
    },
    input: BatchUpdateAutomationRulesRequest,
    output: BatchUpdateAutomationRulesResponseContent,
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
      payload: BatchUpdateFindingsRequest.mapFields(
        pick([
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
    input: BatchUpdateFindingsRequest,
    output: BatchUpdateFindingsResponseContent,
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
      payload: BatchUpdateFindingsV2Request.mapFields(
        pick([
          "Comment",
          "MetadataUids",
          "FindingIdentifiers",
          "StatusId",
          "SeverityId",
        ]),
      ),
    },
    input: BatchUpdateFindingsV2Request,
    output: BatchUpdateFindingsV2ResponseContent,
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
      payload: BatchUpdateStandardsControlAssociationsRequest.mapFields(
        pick(["StandardsControlAssociationUpdates"]),
      ),
    },
    input: BatchUpdateStandardsControlAssociationsRequest,
    output: BatchUpdateStandardsControlAssociationsResponseContent,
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
      params: CancelExportJobV2Request.mapFields(pick(["ExportJobId"])),
    },
    input: CancelExportJobV2Request,
    output: CancelExportJobV2ResponseContent,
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
      payload: CreateActionTargetRequest.mapFields(
        pick(["Description", "Id", "Name"]),
      ),
    },
    input: CreateActionTargetRequest,
    output: CreateActionTargetResponseContent,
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
      payload: CreateAggregatorV2Request.mapFields(
        pick(["RegionLinkingMode", "LinkedRegions", "ClientToken", "Tags"]),
      ),
    },
    input: CreateAggregatorV2Request,
    output: CreateAggregatorV2ResponseContent,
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
      payload: CreateAutomationRuleRequest.mapFields(
        pick([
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
    input: CreateAutomationRuleRequest,
    output: CreateAutomationRuleResponseContent,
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
      payload: CreateAutomationRuleV2Request.mapFields(
        pick([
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
    input: CreateAutomationRuleV2Request,
    output: CreateAutomationRuleV2ResponseContent,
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
      payload: CreateConfigurationPolicyRequest.mapFields(
        pick(["Description", "ConfigurationPolicy", "Tags", "Name"]),
      ),
    },
    input: CreateConfigurationPolicyRequest,
    output: CreateConfigurationPolicyResponseContent,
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
      payload: CreateConnectorRequest.mapFields(
        pick(["Description", "ClientToken", "Tags", "Name", "Provider"]),
      ),
    },
    input: CreateConnectorRequest,
    output: CreateConnectorResponseContent,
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
      payload: CreateConnectorV2Request.mapFields(
        pick([
          "Description",
          "KmsKeyArn",
          "ClientToken",
          "Tags",
          "Name",
          "Provider",
        ]),
      ),
    },
    input: CreateConnectorV2Request,
    output: CreateConnectorV2ResponseContent,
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
      payload: CreateFindingAggregatorRequest.mapFields(
        pick(["RegionLinkingMode", "Regions"]),
      ),
    },
    input: CreateFindingAggregatorRequest,
    output: CreateFindingAggregatorResponseContent,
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
      payload: CreateInsightRequest.mapFields(
        pick(["Filters", "GroupByAttribute", "Name"]),
      ),
    },
    input: CreateInsightRequest,
    output: CreateInsightResponseContent,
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
      payload: CreateMembersRequest.mapFields(pick(["AccountDetails"])),
    },
    input: CreateMembersRequest,
    output: CreateMembersResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceConflictException,
    ],
  }) as const;

const createProviderDeploymentOperation = () =>
  ({
    name: "CreateProviderDeployment",
    method: "POST",
    path: "/providerdeployments",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateProviderDeploymentRequest.mapFields(
        pick([
          "TargetRegions",
          "TenantId",
          "CapabilityId",
          "InvokerRoleArn",
          "DeploymentTargets",
          "DeploymentParameters",
          "CrossAccountRoleArns",
          "ClientToken",
          "AutoDeploymentMode",
          "Tags",
        ]),
      ),
    },
    input: CreateProviderDeploymentRequest,
    output: CreateProviderDeploymentResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const createProviderTenantOperation = () =>
  ({
    name: "CreateProviderTenant",
    method: "POST",
    path: "/providertenants",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateProviderTenantRequest.mapFields(
        pick([
          "EncryptionKeyType",
          "KmsEncryptionKeyId",
          "ProductId",
          "TenantData",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: CreateProviderTenantRequest,
    output: CreateProviderTenantResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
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
      payload: CreateTicketV2Request.mapFields(
        pick(["FindingMetadataUid", "Mode", "ClientToken", "ConnectorId"]),
      ),
    },
    input: CreateTicketV2Request,
    output: CreateTicketV2ResponseContent,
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
      payload: DeclineInvitationsRequest.mapFields(pick(["AccountIds"])),
    },
    input: DeclineInvitationsRequest,
    output: DeclineInvitationsResponseContent,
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
      params: DeleteActionTargetRequest.mapFields(pick(["ActionTargetArn"])),
    },
    input: DeleteActionTargetRequest,
    output: DeleteActionTargetResponseContent,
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
      params: DeleteAggregatorV2Request.mapFields(pick(["AggregatorV2Arn"])),
    },
    input: DeleteAggregatorV2Request,
    output: Empty(200),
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
      params: DeleteAutomationRuleV2Request.mapFields(pick(["Identifier"])),
    },
    input: DeleteAutomationRuleV2Request,
    output: Empty(200),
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
      params: DeleteConfigurationPolicyRequest.mapFields(pick(["Identifier"])),
    },
    input: DeleteConfigurationPolicyRequest,
    output: Empty(200),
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
      params: DeleteConnectorRequest.mapFields(pick(["ConnectorId"])),
    },
    input: DeleteConnectorRequest,
    output: DeleteConnectorResponseContent,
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
      params: DeleteConnectorV2Request.mapFields(pick(["ConnectorId"])),
    },
    input: DeleteConnectorV2Request,
    output: DeleteConnectorV2ResponseContent,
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
      params: DeleteFindingAggregatorRequest.mapFields(
        pick(["FindingAggregatorArn"]),
      ),
    },
    input: DeleteFindingAggregatorRequest,
    output: Empty(200),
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
      params: DeleteInsightRequest.mapFields(pick(["InsightArn"])),
    },
    input: DeleteInsightRequest,
    output: DeleteInsightResponseContent,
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
      payload: DeleteInvitationsRequest.mapFields(pick(["AccountIds"])),
    },
    input: DeleteInvitationsRequest,
    output: DeleteInvitationsResponseContent,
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
      payload: DeleteMembersRequest.mapFields(pick(["AccountIds"])),
    },
    input: DeleteMembersRequest,
    output: DeleteMembersResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const deleteProviderDeploymentOperation = () =>
  ({
    name: "DeleteProviderDeployment",
    method: "DELETE",
    path: "/providerdeployments/:DeploymentId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteProviderDeploymentRequest.mapFields(pick(["DeploymentId"])),
      query: DeleteProviderDeploymentRequest.mapFields(pick(["ClientToken"])),
    },
    input: DeleteProviderDeploymentRequest,
    output: DeleteProviderDeploymentResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const deleteProviderTenantOperation = () =>
  ({
    name: "DeleteProviderTenant",
    method: "DELETE",
    path: "/providertenants/:TenantId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteProviderTenantRequest.mapFields(pick(["TenantId"])),
      query: DeleteProviderTenantRequest.mapFields(pick(["ClientToken"])),
    },
    input: DeleteProviderTenantRequest,
    output: DeleteProviderTenantResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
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
      payload: DescribeActionTargetsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ActionTargetArns"]),
      ),
    },
    input: DescribeActionTargetsRequest,
    output: DescribeActionTargetsResponseContent,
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
      query: DescribeHubRequest.mapFields(pick(["HubArn"])),
    },
    input: DescribeHubRequest,
    output: DescribeHubResponseContent,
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
    input: DescribeOrganizationConfigurationRequest,
    output: DescribeOrganizationConfigurationResponseContent,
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
      query: DescribeProductsRequest.mapFields(
        pick(["ProductArn", "NextToken", "MaxResults"]),
      ),
    },
    input: DescribeProductsRequest,
    output: DescribeProductsResponseContent,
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
      query: DescribeProductsV2Request.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: DescribeProductsV2Request,
    output: DescribeProductsV2ResponseContent,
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
    input: DescribeSecurityHubV2Request,
    output: DescribeSecurityHubV2ResponseContent,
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
      query: DescribeStandardsRequest.mapFields(
        pick(["NextToken", "MaxResults", "Providers"]),
      ),
    },
    input: DescribeStandardsRequest,
    output: DescribeStandardsResponseContent,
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
      params: DescribeStandardsControlsRequest.mapFields(
        pick(["StandardsSubscriptionArn"]),
      ),
      query: DescribeStandardsControlsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: DescribeStandardsControlsRequest,
    output: DescribeStandardsControlsResponseContent,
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
      params: DisableImportFindingsForProductRequest.mapFields(
        pick(["ProductSubscriptionArn"]),
      ),
    },
    input: DisableImportFindingsForProductRequest,
    output: Empty(200),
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
      payload: DisableOrganizationAdminAccountRequest.mapFields(
        pick(["AdminAccountId", "Feature"]),
      ),
    },
    input: DisableOrganizationAdminAccountRequest,
    output: Empty(200),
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
    input: DisableSecurityHubRequest,
    output: Empty(200),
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
      params: DisableSecurityHubFeatureV2Request.mapFields(
        pick(["FeatureName"]),
      ),
    },
    input: DisableSecurityHubFeatureV2Request,
    output: Empty(200),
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
    input: DisableSecurityHubV2Request,
    output: Empty(200),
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
    input: DisassociateFromAdministratorAccountRequest,
    output: Empty(200),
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
    input: DisassociateFromMasterAccountRequest,
    output: Empty(200),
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
      payload: DisassociateMembersRequest.mapFields(pick(["AccountIds"])),
    },
    input: DisassociateMembersRequest,
    output: Empty(200),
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
      payload: EnableImportFindingsForProductRequest.mapFields(
        pick(["ProductArn"]),
      ),
    },
    input: EnableImportFindingsForProductRequest,
    output: EnableImportFindingsForProductResponseContent,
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
      payload: EnableOrganizationAdminAccountRequest.mapFields(
        pick(["AdminAccountId", "Feature"]),
      ),
    },
    input: EnableOrganizationAdminAccountRequest,
    output: EnableOrganizationAdminAccountResponseContent,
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
      payload: EnableSecurityHubRequest.mapFields(
        pick(["ControlFindingGenerator", "EnableDefaultStandards", "Tags"]),
      ),
    },
    input: EnableSecurityHubRequest,
    output: Empty(200),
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
      params: EnableSecurityHubFeatureV2Request.mapFields(
        pick(["FeatureName"]),
      ),
    },
    input: EnableSecurityHubFeatureV2Request,
    output: Empty(200),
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
      payload: EnableSecurityHubV2Request.mapFields(
        pick(["SecurityHubPlan", "Tags"]),
      ),
    },
    input: EnableSecurityHubV2Request,
    output: EnableSecurityHubV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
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
      params: GenerateRecommendedPolicyV2Request.mapFields(
        pick(["MetadataUid"]),
      ),
    },
    input: GenerateRecommendedPolicyV2Request,
    output: Empty(200),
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
    input: GetAdministratorAccountRequest,
    output: GetAdministratorAccountResponseContent,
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
      params: GetAggregatorV2Request.mapFields(pick(["AggregatorV2Arn"])),
    },
    input: GetAggregatorV2Request,
    output: GetAggregatorV2ResponseContent,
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
      params: GetAutomationRuleV2Request.mapFields(pick(["Identifier"])),
    },
    input: GetAutomationRuleV2Request,
    output: GetAutomationRuleV2ResponseContent,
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
      params: GetConfigurationPolicyRequest.mapFields(pick(["Identifier"])),
    },
    input: GetConfigurationPolicyRequest,
    output: GetConfigurationPolicyResponseContent,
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
      payload: GetConfigurationPolicyAssociationRequest.mapFields(
        pick(["Target"]),
      ),
    },
    input: GetConfigurationPolicyAssociationRequest,
    output: GetConfigurationPolicyAssociationResponseContent,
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
      params: GetConnectorRequest.mapFields(pick(["ConnectorId"])),
    },
    input: GetConnectorRequest,
    output: GetConnectorResponseContent,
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
      params: GetConnectorV2Request.mapFields(pick(["ConnectorId"])),
    },
    input: GetConnectorV2Request,
    output: GetConnectorV2ResponseContent,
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
      payload: GetEnabledStandardsRequest.mapFields(
        pick([
          "StandardsSubscriptionArns",
          "NextToken",
          "MaxResults",
          "Providers",
        ]),
      ),
    },
    input: GetEnabledStandardsRequest,
    output: GetEnabledStandardsResponseContent,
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
      params: GetExportJobV2Request.mapFields(pick(["ExportJobId"])),
    },
    input: GetExportJobV2Request,
    output: GetExportJobV2ResponseContent,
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
      params: GetFindingAggregatorRequest.mapFields(
        pick(["FindingAggregatorArn"]),
      ),
    },
    input: GetFindingAggregatorRequest,
    output: GetFindingAggregatorResponseContent,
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
      payload: GetFindingHistoryRequest.mapFields(
        pick([
          "FindingIdentifier",
          "EndTime",
          "NextToken",
          "MaxResults",
          "StartTime",
        ]),
      ),
    },
    input: GetFindingHistoryRequest,
    output: GetFindingHistoryResponseContent,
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
      payload: GetFindingStatisticsV2Request.mapFields(
        pick(["MaxStatisticResults", "Scopes", "SortOrder", "GroupByRules"]),
      ),
    },
    input: GetFindingStatisticsV2Request,
    output: GetFindingStatisticsV2ResponseContent,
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
      payload: GetFindingsRequest.mapFields(
        pick(["SortCriteria", "Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: GetFindingsRequest,
    output: GetFindingsResponseContent,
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
      payload: GetFindingsTrendsV2Request.mapFields(
        pick(["Filters", "EndTime", "NextToken", "MaxResults", "StartTime"]),
      ),
    },
    input: GetFindingsTrendsV2Request,
    output: GetFindingsTrendsV2ResponseContent,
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
      payload: GetFindingsV2Request.mapFields(
        pick(["SortCriteria", "Filters", "NextToken", "Scopes", "MaxResults"]),
      ),
    },
    input: GetFindingsV2Request,
    output: GetFindingsV2ResponseContent,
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
      params: GetInsightResultsRequest.mapFields(pick(["InsightArn"])),
    },
    input: GetInsightResultsRequest,
    output: GetInsightResultsResponseContent,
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
      payload: GetInsightsRequest.mapFields(
        pick(["InsightArns", "NextToken", "MaxResults"]),
      ),
    },
    input: GetInsightsRequest,
    output: GetInsightsResponseContent,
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
    input: GetInvitationsCountRequest,
    output: GetInvitationsCountResponseContent,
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
    input: GetMasterAccountRequest,
    output: GetMasterAccountResponseContent,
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
      payload: GetMembersRequest.mapFields(pick(["AccountIds"])),
    },
    input: GetMembersRequest,
    output: GetMembersResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getProviderDeploymentOperation = () =>
  ({
    name: "GetProviderDeployment",
    method: "GET",
    path: "/providerdeployments/:DeploymentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProviderDeploymentRequest.mapFields(pick(["DeploymentId"])),
    },
    input: GetProviderDeploymentRequest,
    output: GetProviderDeploymentResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const getProviderTenantOperation = () =>
  ({
    name: "GetProviderTenant",
    method: "GET",
    path: "/providertenants/:TenantId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetProviderTenantRequest.mapFields(pick(["TenantId"])),
    },
    input: GetProviderTenantRequest,
    output: GetProviderTenantResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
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
      params: GetRecommendedPolicyV2Request.mapFields(pick(["MetadataUid"])),
      query: GetRecommendedPolicyV2Request.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: GetRecommendedPolicyV2Request,
    output: GetRecommendedPolicyV2ResponseContent,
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
      payload: GetRemediationsV2Request.mapFields(
        pick([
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
    input: GetRemediationsV2Request,
    output: GetRemediationsV2ResponseContent,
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
      payload: GetResourcesStatisticsV2Request.mapFields(
        pick(["MaxStatisticResults", "Scopes", "SortOrder", "GroupByRules"]),
      ),
    },
    input: GetResourcesStatisticsV2Request,
    output: GetResourcesStatisticsV2ResponseContent,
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
      payload: GetResourcesTrendsV2Request.mapFields(
        pick(["Filters", "EndTime", "NextToken", "MaxResults", "StartTime"]),
      ),
    },
    input: GetResourcesTrendsV2Request,
    output: GetResourcesTrendsV2ResponseContent,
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
      payload: GetResourcesV2Request.mapFields(
        pick(["SortCriteria", "Filters", "NextToken", "Scopes", "MaxResults"]),
      ),
    },
    input: GetResourcesV2Request,
    output: GetResourcesV2ResponseContent,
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
      query: GetSecurityControlDefinitionRequest.mapFields(
        pick(["SecurityControlId"]),
      ),
    },
    input: GetSecurityControlDefinitionRequest,
    output: GetSecurityControlDefinitionResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const getSoftwareResourcesV2Operation = () =>
  ({
    name: "GetSoftwareResourcesV2",
    method: "POST",
    path: "/softwarev2/resources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetSoftwareResourcesV2Request.mapFields(
        pick([
          "SortCriteria",
          "Filters",
          "NextToken",
          "PackageName",
          "Scopes",
          "PackageType",
          "MaxResults",
          "PackageVersion",
        ]),
      ),
    },
    input: GetSoftwareResourcesV2Request,
    output: GetSoftwareResourcesV2ResponseContent,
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

const getSoftwareStatisticsV2Operation = () =>
  ({
    name: "GetSoftwareStatisticsV2",
    method: "POST",
    path: "/softwarev2/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetSoftwareStatisticsV2Request.mapFields(
        pick(["MaxStatisticResults", "Scopes", "SortOrder", "GroupByRules"]),
      ),
    },
    input: GetSoftwareStatisticsV2Request,
    output: GetSoftwareStatisticsV2ResponseContent,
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

const getSoftwareV2Operation = () =>
  ({
    name: "GetSoftwareV2",
    method: "POST",
    path: "/softwarev2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetSoftwareV2Request.mapFields(
        pick(["SortCriteria", "Filters", "NextToken", "Scopes", "MaxResults"]),
      ),
    },
    input: GetSoftwareV2Request,
    output: GetSoftwareV2ResponseContent,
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

const inviteMembersOperation = () =>
  ({
    name: "InviteMembers",
    method: "POST",
    path: "/members/invite",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: InviteMembersRequest.mapFields(pick(["AccountIds"])),
    },
    input: InviteMembersRequest,
    output: InviteMembersResponseContent,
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
      query: ListAggregatorsV2Request.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListAggregatorsV2Request,
    output: ListAggregatorsV2ResponseContent,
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
      query: ListAutomationRulesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListAutomationRulesRequest,
    output: ListAutomationRulesResponseContent,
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
      query: ListAutomationRulesV2Request.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListAutomationRulesV2Request,
    output: ListAutomationRulesV2ResponseContent,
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
      query: ListConfigurationPoliciesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListConfigurationPoliciesRequest,
    output: ListConfigurationPoliciesResponseContent,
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
      payload: ListConfigurationPolicyAssociationsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: ListConfigurationPolicyAssociationsRequest,
    output: ListConfigurationPolicyAssociationsResponseContent,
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
      query: ListConnectorsRequest.mapFields(
        pick([
          "ProviderName",
          "EnablementStatus",
          "NextToken",
          "MaxResults",
          "ConnectorStatus",
        ]),
      ),
    },
    input: ListConnectorsRequest,
    output: ListConnectorsResponseContent,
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
      query: ListConnectorsV2Request.mapFields(
        pick([
          "ProviderName",
          "EnablementStatus",
          "NextToken",
          "MaxResults",
          "ConnectorStatus",
        ]),
      ),
    },
    input: ListConnectorsV2Request,
    output: ListConnectorsV2ResponseContent,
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
      query: ListEnabledProductsForImportRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListEnabledProductsForImportRequest,
    output: ListEnabledProductsForImportResponseContent,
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
      query: ListExportJobsV2Request.mapFields(
        pick(["Status", "NextToken", "MaxResults", "DataType"]),
      ),
    },
    input: ListExportJobsV2Request,
    output: ListExportJobsV2ResponseContent,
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
      payload: ListExposuresByRemediationV2Request.mapFields(
        pick(["NextToken", "MaxResults", "TargetUid"]),
      ),
    },
    input: ListExposuresByRemediationV2Request,
    output: ListExposuresByRemediationV2ResponseContent,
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
      query: ListFindingAggregatorsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListFindingAggregatorsRequest,
    output: ListFindingAggregatorsResponseContent,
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
      payload: ListFreeTrialStatusesV2Request.mapFields(
        pick(["AccountIds", "Statuses", "NextToken", "MaxResults"]),
      ),
    },
    input: ListFreeTrialStatusesV2Request,
    output: ListFreeTrialStatusesV2ResponseContent,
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
      query: ListInvitationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListInvitationsRequest,
    output: ListInvitationsResponseContent,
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
      query: ListMembersRequest.mapFields(
        pick(["NextToken", "MaxResults", "OnlyAssociated"]),
      ),
    },
    input: ListMembersRequest,
    output: ListMembersResponseContent,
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
      query: ListOrganizationAdminAccountsRequest.mapFields(
        pick(["NextToken", "MaxResults", "Feature"]),
      ),
    },
    input: ListOrganizationAdminAccountsRequest,
    output: ListOrganizationAdminAccountsResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
    ],
  }) as const;

const listProviderDeploymentsOperation = () =>
  ({
    name: "ListProviderDeployments",
    method: "GET",
    path: "/providerdeployments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListProviderDeploymentsRequest.mapFields(
        pick(["TenantId", "NextToken", "MaxResults"]),
      ),
    },
    input: ListProviderDeploymentsRequest,
    output: ListProviderDeploymentsResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const listProviderTenantsOperation = () =>
  ({
    name: "ListProviderTenants",
    method: "GET",
    path: "/providertenants",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListProviderTenantsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ProductId"]),
      ),
    },
    input: ListProviderTenantsRequest,
    output: ListProviderTenantsResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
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
      query: ListSecurityControlDefinitionsRequest.mapFields(
        pick(["StandardsArn", "NextToken", "MaxResults", "Providers"]),
      ),
    },
    input: ListSecurityControlDefinitionsRequest,
    output: ListSecurityControlDefinitionsResponseContent,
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
      query: ListStandardsControlAssociationsRequest.mapFields(
        pick(["SecurityControlId", "NextToken", "MaxResults"]),
      ),
    },
    input: ListStandardsControlAssociationsRequest,
    output: ListStandardsControlAssociationsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      securityHubErrorInternalException,
      securityHubErrorInvalidInputException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const putProviderParametersOperation = () =>
  ({
    name: "PutProviderParameters",
    method: "POST",
    path: "/providerparameters/:MessageId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutProviderParametersRequest.mapFields(pick(["MessageId"])),
      payload: PutProviderParametersRequest.mapFields(
        pick([
          "ProviderParameters",
          "ProvisioningStatus",
          "CustomerAccountId",
          "FailedReason",
          "ClientToken",
        ]),
      ),
    },
    input: PutProviderParametersRequest,
    output: PutProviderParametersResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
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
      payload: RegisterConnectorV2Request.mapFields(
        pick(["AuthCode", "AuthState"]),
      ),
    },
    input: RegisterConnectorV2Request,
    output: RegisterConnectorV2ResponseContent,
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
      payload: StartConfigurationPolicyAssociationRequest.mapFields(
        pick(["Target", "ConfigurationPolicyIdentifier"]),
      ),
    },
    input: StartConfigurationPolicyAssociationRequest,
    output: StartConfigurationPolicyAssociationResponseContent,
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
      payload: StartConfigurationPolicyDisassociationRequest.mapFields(
        pick(["Target", "ConfigurationPolicyIdentifier"]),
      ),
    },
    input: StartConfigurationPolicyDisassociationRequest,
    output: Empty(200),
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
      payload: StartExportJobV2Request.mapFields(
        pick([
          "Destination",
          "OutputConfiguration",
          "Scopes",
          "ClientToken",
          "Name",
        ]),
      ),
    },
    input: StartExportJobV2Request,
    output: StartExportJobV2ResponseContent,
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

const startProviderDeploymentOperation = () =>
  ({
    name: "StartProviderDeployment",
    method: "POST",
    path: "/providerdeployments/:DeploymentId/start",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: StartProviderDeploymentRequest.mapFields(pick(["DeploymentId"])),
      payload: StartProviderDeploymentRequest.mapFields(pick(["ClientToken"])),
    },
    input: StartProviderDeploymentRequest,
    output: StartProviderDeploymentResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateActionTargetRequest.mapFields(pick(["ActionTargetArn"])),
      payload: UpdateActionTargetRequest.mapFields(
        pick(["Description", "Name"]),
      ),
    },
    input: UpdateActionTargetRequest,
    output: Empty(200),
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
      params: UpdateAggregatorV2Request.mapFields(pick(["AggregatorV2Arn"])),
      payload: UpdateAggregatorV2Request.mapFields(
        pick(["RegionLinkingMode", "LinkedRegions"]),
      ),
    },
    input: UpdateAggregatorV2Request,
    output: UpdateAggregatorV2ResponseContent,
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
      params: UpdateAutomationRuleV2Request.mapFields(pick(["Identifier"])),
      payload: UpdateAutomationRuleV2Request.mapFields(
        pick([
          "Description",
          "Actions",
          "RuleStatus",
          "Criteria",
          "RuleOrder",
          "RuleName",
        ]),
      ),
    },
    input: UpdateAutomationRuleV2Request,
    output: Empty(200),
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
      params: UpdateConfigurationPolicyRequest.mapFields(pick(["Identifier"])),
      payload: UpdateConfigurationPolicyRequest.mapFields(
        pick(["Description", "ConfigurationPolicy", "UpdatedReason", "Name"]),
      ),
    },
    input: UpdateConfigurationPolicyRequest,
    output: UpdateConfigurationPolicyResponseContent,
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
      params: UpdateConnectorRequest.mapFields(pick(["ConnectorId"])),
      payload: UpdateConnectorRequest.mapFields(
        pick(["Description", "Provider"]),
      ),
    },
    input: UpdateConnectorRequest,
    output: UpdateConnectorResponseContent,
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
      params: UpdateConnectorV2Request.mapFields(pick(["ConnectorId"])),
      payload: UpdateConnectorV2Request.mapFields(
        pick(["Description", "Provider"]),
      ),
    },
    input: UpdateConnectorV2Request,
    output: UpdateConnectorV2ResponseContent,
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
      payload: UpdateFindingAggregatorRequest.mapFields(
        pick(["RegionLinkingMode", "FindingAggregatorArn", "Regions"]),
      ),
    },
    input: UpdateFindingAggregatorRequest,
    output: UpdateFindingAggregatorResponseContent,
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
      payload: UpdateFindingsRequest.mapFields(
        pick(["Filters", "Note", "RecordState"]),
      ),
    },
    input: UpdateFindingsRequest,
    output: Empty(200),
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
      params: UpdateInsightRequest.mapFields(pick(["InsightArn"])),
      payload: UpdateInsightRequest.mapFields(
        pick(["Filters", "GroupByAttribute", "Name"]),
      ),
    },
    input: UpdateInsightRequest,
    output: Empty(200),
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
      payload: UpdateOrganizationConfigurationRequest.mapFields(
        pick([
          "AutoEnable",
          "AutoEnableStandards",
          "OrganizationConfiguration",
        ]),
      ),
    },
    input: UpdateOrganizationConfigurationRequest,
    output: Empty(200),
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

const updateProviderDeploymentOperation = () =>
  ({
    name: "UpdateProviderDeployment",
    method: "PATCH",
    path: "/providerdeployments/:DeploymentId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProviderDeploymentRequest.mapFields(pick(["DeploymentId"])),
      payload: UpdateProviderDeploymentRequest.mapFields(
        pick([
          "TargetRegions",
          "InvokerRoleArn",
          "DeploymentTargets",
          "DeploymentParameters",
          "CrossAccountRoleArns",
          "ClientToken",
          "AutoDeploymentMode",
        ]),
      ),
    },
    input: UpdateProviderDeploymentRequest,
    output: UpdateProviderDeploymentResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
    ],
  }) as const;

const updateProviderTenantOperation = () =>
  ({
    name: "UpdateProviderTenant",
    method: "PATCH",
    path: "/providertenants/:TenantId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateProviderTenantRequest.mapFields(pick(["TenantId"])),
      payload: UpdateProviderTenantRequest.mapFields(
        pick(["EncryptionKeyType", "KmsEncryptionKeyId", "ClientToken"]),
      ),
    },
    input: UpdateProviderTenantRequest,
    output: UpdateProviderTenantResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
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
      payload: UpdateSecurityControlRequest.mapFields(
        pick(["SecurityControlId", "LastUpdateReason", "Parameters"]),
      ),
    },
    input: UpdateSecurityControlRequest,
    output: Empty(200),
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
      payload: UpdateSecurityHubConfigurationRequest.mapFields(
        pick(["ControlFindingGenerator", "AutoEnableControls"]),
      ),
    },
    input: UpdateSecurityHubConfigurationRequest,
    output: Empty(200),
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorInternalException,
      securityHubErrorInvalidAccessException,
      securityHubErrorInvalidInputException,
      securityHubErrorLimitExceededException,
      securityHubErrorResourceNotFoundException,
    ],
  }) as const;

const updateSecurityHubV2Operation = () =>
  ({
    name: "UpdateSecurityHubV2",
    method: "PATCH",
    path: "/hubv2",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateSecurityHubV2Request.mapFields(pick(["SecurityHubPlan"])),
    },
    input: UpdateSecurityHubV2Request,
    output: UpdateSecurityHubV2ResponseContent,
    errors: [
      securityHubErrorAccessDeniedException,
      securityHubErrorConflictException,
      securityHubErrorInternalServerException,
      securityHubErrorResourceNotFoundException,
      securityHubErrorThrottlingException,
      securityHubErrorValidationException,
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
      params: UpdateStandardsControlRequest.mapFields(
        pick(["StandardsControlArn"]),
      ),
      payload: UpdateStandardsControlRequest.mapFields(
        pick(["ControlStatus", "DisabledReason"]),
      ),
    },
    input: UpdateStandardsControlRequest,
    output: Empty(200),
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      acceptAdministratorInvitationOperation(),
    ),
  );

/** This method is deprecated. Instead, use AcceptAdministratorInvitation. Success means AWS accepted the request. */
export const makeAcceptInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(acceptInvitationOperation()),
  );

/** Deletes one or more automation rules. */
export const makeBatchDeleteAutomationRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchDeleteAutomationRulesOperation(),
    ),
  );

/** Disables the standards specified by the provided StandardsSubscriptionArns. */
export const makeBatchDisableStandards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchDisableStandardsOperation()),
  );

/** Enables the standards specified by the provided StandardsArn. To obtain the ARN for a standard, use the DescribeStandards operation. */
export const makeBatchEnableStandards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchEnableStandardsOperation()),
  );

/** Retrieves a list of details for automation rules based on rule Amazon Resource Names (ARNs). */
export const makeBatchGetAutomationRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchGetAutomationRulesOperation()),
  );

/** Returns associations between an Security Hub CSPM configuration and a batch of target accounts, organizational units, or the root. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. A configuration can refer to a configuration policy or to a self-managed configuration. */
export const makeBatchGetConfigurationPolicyAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchGetConfigurationPolicyAssociationsOperation(),
    ),
  );

/** Provides details about a batch of security controls for the current Amazon Web Services account and Amazon Web Services Region. */
export const makeBatchGetSecurityControls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchGetSecurityControlsOperation()),
  );

/** For a batch of security controls and standards, identifies whether each control is currently enabled or disabled in a standard. */
export const makeBatchGetStandardsControlAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchGetStandardsControlAssociationsOperation(),
    ),
  );

/** Imports security findings generated by a finding provider into Security Hub CSPM. This action is requested by the finding provider to import its findings into Security Hub CSPM. */
export const makeBatchImportFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchImportFindingsOperation()),
  );

/** Updates one or more automation rules based on rule Amazon Resource Names (ARNs) and input parameters. */
export const makeBatchUpdateAutomationRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchUpdateAutomationRulesOperation(),
    ),
  );

/** Used by Security Hub CSPM customers to update information about their investigation into one or more findings. Requested by administrator accounts or member accounts. Administrator accounts can update findings for their account and their member accounts. A member account can update findings only for their own account. Administrator and member accounts can use this operation to update the following fields and objects for one or more findings: */
export const makeBatchUpdateFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchUpdateFindingsOperation()),
  );

/** Updates information about a customer's investigation into a finding. Delegated administrator accounts can update findings for their account and their member accounts. Member accounts can update findings for their own account. */
export const makeBatchUpdateFindingsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(batchUpdateFindingsV2Operation()),
  );

/** For a batch of security controls and standards, this operation updates the enablement status of a control in a standard. */
export const makeBatchUpdateStandardsControlAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      batchUpdateStandardsControlAssociationsOperation(),
    ),
  );

/** Cancels a findings export job that is in progress. Security Hub transitions a running job to the CANCELLED state and returns the ExportJobId and its new Status. Canceling a job that is already in the CANCELLED state succeeds and returns the same result, so you can safely retry a cancel request. */
export const makeCancelExportJobV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(cancelExportJobV2Operation()),
  );

/** Creates a custom action target in Security Hub CSPM. */
export const makeCreateActionTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createActionTargetOperation()),
  );

/** Enables aggregation across Amazon Web Services Regions. */
export const makeCreateAggregatorV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createAggregatorV2Operation()),
  );

/** Creates an automation rule based on input parameters. */
export const makeCreateAutomationRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createAutomationRuleOperation()),
  );

/** Creates a V2 automation rule. */
export const makeCreateAutomationRuleV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createAutomationRuleV2Operation()),
  );

/** Creates a configuration policy with the defined configuration. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeCreateConfigurationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createConfigurationPolicyOperation()),
  );

/** Creates a connector to a third-party cloud provider in Security Hub CSPM. A connector establishes a connection between Security Hub CSPM and a third-party cloud provider, enabling Security Hub CSPM to ingest security findings and resource data from the connected environment. */
export const makeCreateConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createConnectorOperation()),
  );

/** Grants permission to create a connectorV2 based on input parameters. */
export const makeCreateConnectorV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createConnectorV2Operation()),
  );

/** The aggregation Region is now called the home Region. */
export const makeCreateFindingAggregator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createFindingAggregatorOperation()),
  );

/** Creates a custom insight in Security Hub CSPM. An insight is a consolidation of findings that relate to a security issue that requires attention or remediation. */
export const makeCreateInsight = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createInsightOperation()),
  );

/** Creates a member association in Security Hub CSPM between the specified accounts and the account used to make the request, which is the administrator account. If you are integrated with Organizations, then the administrator account is designated by the organization management account. */
export const makeCreateMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createMembersOperation()),
  );

/** Creates a provider deployment. A provider deployment is a configuration that you can deploy to the accounts in your organization. It deploys one capability of an Extended plan product. */
export const makeCreateProviderDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createProviderDeploymentOperation()),
  );

/** Creates a provider tenant for an Extended plan product. A provider tenant registers your organization with the provider of the product. Security Hub sends the tenant data to the provider, and the provider provisions your tenant. */
export const makeCreateProviderTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createProviderTenantOperation()),
  );

/** Grants permission to create a ticket in the chosen ITSM based on finding information for the provided finding metadata UID. */
export const makeCreateTicketV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(createTicketV2Operation()),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
export const makeDeclineInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(declineInvitationsOperation()),
  );

/** Deletes a custom action target from Security Hub CSPM. */
export const makeDeleteActionTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteActionTargetOperation()),
  );

/** Deletes the Aggregator V2. Success means AWS accepted the request. */
export const makeDeleteAggregatorV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteAggregatorV2Operation()),
  );

/** Deletes a V2 automation rule. Success means AWS accepted the request. */
export const makeDeleteAutomationRuleV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteAutomationRuleV2Operation()),
  );

/** Deletes a configuration policy. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. For the deletion to succeed, you must first disassociate a configuration policy from target accounts, organizational units, or the root by invoking the StartConfigurationPolicyDisassociation operation. Success means AWS accepted the request. */
export const makeDeleteConfigurationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteConfigurationPolicyOperation()),
  );

/** Deletes a CSPM connector. When you delete a connector, Security Hub CSPM stops ingesting findings and resource data from the connected cloud provider environment. */
export const makeDeleteConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteConnectorOperation()),
  );

/** Grants permission to delete a connectorV2. */
export const makeDeleteConnectorV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteConnectorV2Operation()),
  );

/** The aggregation Region is now called the home Region. Success means AWS accepted the request. */
export const makeDeleteFindingAggregator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteFindingAggregatorOperation()),
  );

/** Deletes the insight specified by the InsightArn. */
export const makeDeleteInsight = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteInsightOperation()),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
export const makeDeleteInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteInvitationsOperation()),
  );

/** Deletes the specified member accounts from Security Hub CSPM. */
export const makeDeleteMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteMembersOperation()),
  );

/** Deletes a provider deployment and the resources that it deployed to the accounts in your organization. The deletion runs asynchronously. To check the progress, call GetProviderDeployment. */
export const makeDeleteProviderDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteProviderDeploymentOperation()),
  );

/** Deletes a provider tenant. Security Hub tells the provider to remove your sign-up. Delete all provider deployments of the tenant before you delete the tenant. */
export const makeDeleteProviderTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(deleteProviderTenantOperation()),
  );

/** Returns a list of the custom action targets in Security Hub CSPM in your account. This call returns one page. Use describeActionTargetsPages to read subsequent pages. */
export const makeDescribeActionTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeActionTargetsOperation()),
  );

/** Returns details about the Hub resource in your account, including the HubArn and the time when you enabled Security Hub CSPM. */
export const makeDescribeHub = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeHubOperation()),
  );

/** Returns information about the way your organization is configured in Security Hub CSPM. Only the Security Hub CSPM administrator account can invoke this operation. */
export const makeDescribeOrganizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      describeOrganizationConfigurationOperation(),
    ),
  );

/** Returns information about product integrations in Security Hub CSPM. This call returns one page. Use describeProductsPages to read subsequent pages. */
export const makeDescribeProducts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeProductsOperation()),
  );

/** Gets information about the product integration. This call returns one page. Use describeProductsV2Pages to read subsequent pages. */
export const makeDescribeProductsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeProductsV2Operation()),
  );

/** Returns details about the service resource in your account. */
export const makeDescribeSecurityHubV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeSecurityHubV2Operation()),
  );

/** Returns a list of the available standards in Security Hub CSPM. This call returns one page. Use describeStandardsPages to read subsequent pages. */
export const makeDescribeStandards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeStandardsOperation()),
  );

/** Returns a list of security standards controls. This call returns one page. Use describeStandardsControlsPages to read subsequent pages. */
export const makeDescribeStandardsControls = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(describeStandardsControlsOperation()),
  );

/** Disables the integration of the specified product with Security Hub CSPM. After the integration is disabled, findings from that product are no longer sent to Security Hub CSPM. Success means AWS accepted the request. */
export const makeDisableImportFindingsForProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disableImportFindingsForProductOperation(),
    ),
  );

/** Disables a Security Hub CSPM administrator account. Can only be called by the organization management account. Success means AWS accepted the request. */
export const makeDisableOrganizationAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disableOrganizationAdminAccountOperation(),
    ),
  );

/** Disables Security Hub CSPM in your account only in the current Amazon Web Services Region. To disable Security Hub CSPM in all Regions, you must submit one request per Region where you have enabled Security Hub CSPM. Success means AWS accepted the request. */
export const makeDisableSecurityHub = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(disableSecurityHubOperation()),
  );

/** Disables an opt-in feature for the calling account in the current Amazon Web Services Region. The operation is idempotent. If the feature is already disabled, no changes are made. You cannot disable a feature that is managed by an organization policy. Success means AWS accepted the request. */
export const makeDisableSecurityHubFeatureV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disableSecurityHubFeatureV2Operation(),
    ),
  );

/** Disable the service for the current Amazon Web Services Region or specified Amazon Web Services Region. Disabling the service also disables all opt-in features that are currently enabled in that Region. Success means AWS accepted the request. */
export const makeDisableSecurityHubV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(disableSecurityHubV2Operation()),
  );

/** Disassociates the current Security Hub CSPM member account from the associated administrator account. Success means AWS accepted the request. */
export const makeDisassociateFromAdministratorAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disassociateFromAdministratorAccountOperation(),
    ),
  );

/** This method is deprecated. Instead, use DisassociateFromAdministratorAccount. Success means AWS accepted the request. */
export const makeDisassociateFromMasterAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      disassociateFromMasterAccountOperation(),
    ),
  );

/** Disassociates the specified member accounts from the associated administrator account. Success means AWS accepted the request. */
export const makeDisassociateMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(disassociateMembersOperation()),
  );

/** Enables the integration of a partner product with Security Hub CSPM. Integrated products send findings to Security Hub CSPM. */
export const makeEnableImportFindingsForProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      enableImportFindingsForProductOperation(),
    ),
  );

/** Designates the Security Hub CSPM administrator account for an organization. Can only be called by the organization management account. */
export const makeEnableOrganizationAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      enableOrganizationAdminAccountOperation(),
    ),
  );

/** Enables Security Hub CSPM for your account in the current Region or the Region you specify in the request. Success means AWS accepted the request. */
export const makeEnableSecurityHub = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(enableSecurityHubOperation()),
  );

/** Enables an opt-in feature for the calling account in the current Amazon Web Services Region. The service must be enabled before you can enable a feature. The operation is idempotent. If the feature is already enabled, no changes are made. You cannot enable a feature that is managed by an organization policy. Success means AWS accepted the request. */
export const makeEnableSecurityHubFeatureV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      enableSecurityHubFeatureV2Operation(),
    ),
  );

/** Enables the service in account for the current Amazon Web Services Region or specified Amazon Web Services Region. */
export const makeEnableSecurityHubV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(enableSecurityHubV2Operation()),
  );

/** Begins the recommended policy generation to remediate a Security Hub finding. GenerateRecommendedPolicyV2 only supports findings for unused permissions. Success means AWS accepted the request. */
export const makeGenerateRecommendedPolicyV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      generateRecommendedPolicyV2Operation(),
    ),
  );

/** Provides the details for the Security Hub CSPM administrator account for the current member account. */
export const makeGetAdministratorAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getAdministratorAccountOperation()),
  );

/** Returns the configuration of the specified Aggregator V2. */
export const makeGetAggregatorV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getAggregatorV2Operation()),
  );

/** Returns an automation rule for the V2 service. */
export const makeGetAutomationRuleV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getAutomationRuleV2Operation()),
  );

/** Provides information about a configuration policy. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeGetConfigurationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getConfigurationPolicyOperation()),
  );

/** Returns the association between a configuration and a target account, organizational unit, or the root. The configuration can be a configuration policy or self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeGetConfigurationPolicyAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      getConfigurationPolicyAssociationOperation(),
    ),
  );

/** Retrieves details for a CSPM connector based on the connector ID. */
export const makeGetConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getConnectorOperation()),
  );

/** Grants permission to retrieve details for a connectorV2 based on connector id. */
export const makeGetConnectorV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getConnectorV2Operation()),
  );

/** Returns a list of the standards that are currently enabled. This call returns one page. Use getEnabledStandardsPages to read subsequent pages. */
export const makeGetEnabledStandards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getEnabledStandardsOperation()),
  );

/** Returns the details of a single findings export job, including its current Status, the Destination it writes to, the OutputConfiguration it was started with, and its StartedAt and EndedAt timestamps. Use this operation to poll an export job that you started with StartExportJobV2 until it reaches a terminal state (SUCCEEDED, FAILED, or CANCELLED). */
export const makeGetExportJobV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getExportJobV2Operation()),
  );

/** The aggregation Region is now called the home Region. */
export const makeGetFindingAggregator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingAggregatorOperation()),
  );

/** Returns the history of a Security Hub CSPM finding. The history includes changes made to any fields in the Amazon Web Services Security Finding Format (ASFF) except top-level timestamp fields, such as the CreatedAt and UpdatedAt fields. This call returns one page. Use getFindingHistoryPages to read subsequent pages. */
export const makeGetFindingHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingHistoryOperation()),
  );

/** Returns aggregated statistical data about findings. */
export const makeGetFindingStatisticsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingStatisticsV2Operation()),
  );

/** Returns a list of findings that match the specified criteria. This call returns one page. Use getFindingsPages to read subsequent pages. */
export const makeGetFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingsOperation()),
  );

/** Returns findings trend data based on the specified criteria. This operation helps you analyze patterns and changes in findings over time. This call returns one page. Use getFindingsTrendsV2Pages to read subsequent pages. */
export const makeGetFindingsTrendsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingsTrendsV2Operation()),
  );

/** Returns a list of findings that match the specified criteria. This call returns one page. Use getFindingsV2Pages to read subsequent pages. */
export const makeGetFindingsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getFindingsV2Operation()),
  );

/** Lists the results of the Security Hub CSPM insight specified by the insight ARN. */
export const makeGetInsightResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getInsightResultsOperation()),
  );

/** Lists and describes insights for the specified insight ARNs. This call returns one page. Use getInsightsPages to read subsequent pages. */
export const makeGetInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getInsightsOperation()),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
export const makeGetInvitationsCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getInvitationsCountOperation()),
  );

/** This method is deprecated. Instead, use GetAdministratorAccount. */
export const makeGetMasterAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getMasterAccountOperation()),
  );

/** Returns the details for the Security Hub CSPM member accounts for the specified account IDs. */
export const makeGetMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getMembersOperation()),
  );

/** Returns the details of a provider deployment, including its status. Only the Security Hub delegated administrator account that owns the deployment can call this operation. For the meaning of each status, see Deployment statuses in the Security Hub User Guide. */
export const makeGetProviderDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getProviderDeploymentOperation()),
  );

/** Returns the details of a provider tenant, including the tenant data. */
export const makeGetProviderTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getProviderTenantOperation()),
  );

/** Retrieves the recommended policy to remediate a Security Hub finding. GetRecommendedPolicyV2 only supports findings for unused permissions. This call returns one page. Use getRecommendedPolicyV2Pages to read subsequent pages. */
export const makeGetRecommendedPolicyV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getRecommendedPolicyV2Operation()),
  );

/** Retrieves remediation targets for the account, or for all member accounts if the caller is the delegated administrator. Results are sorted by priority, highest first, and are paginated. Use TargetUid or MetadataUid to scope the request to a single target or finding. This call returns one page. Use getRemediationsV2Pages to read subsequent pages. */
export const makeGetRemediationsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getRemediationsV2Operation()),
  );

/** Retrieves statistical information about Amazon Web Services resources and their associated security findings. */
export const makeGetResourcesStatisticsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getResourcesStatisticsV2Operation()),
  );

/** Returns resource trend data based on the specified criteria. This operation helps you analyze patterns and changes in resource compliance over time. This call returns one page. Use getResourcesTrendsV2Pages to read subsequent pages. */
export const makeGetResourcesTrendsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getResourcesTrendsV2Operation()),
  );

/** Returns a list of resources. This call returns one page. Use getResourcesV2Pages to read subsequent pages. */
export const makeGetResourcesV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getResourcesV2Operation()),
  );

/** Retrieves the definition of a security control. The definition includes the control title, description, Region availability, parameter definitions, and other details. */
export const makeGetSecurityControlDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      getSecurityControlDefinitionOperation(),
    ),
  );

/** Returns a list of resources that contain a specific software package. You identify the package with PackageName and PackageType. To narrow the results to one version of the package, include PackageVersion. This call returns one page. Use getSoftwareResourcesV2Pages to read subsequent pages. */
export const makeGetSoftwareResourcesV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getSoftwareResourcesV2Operation()),
  );

/** Retrieves aggregated counts of software packages installed on your resources, grouped by a field that you specify. For example, you can return the most common package types or the accounts with the most installed packages. */
export const makeGetSoftwareStatisticsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getSoftwareStatisticsV2Operation()),
  );

/** Returns a list of software packages installed on your resources. Each result identifies a package by name, version, and type, and includes the number of resources that contain that package. This call returns one page. Use getSoftwareV2Pages to read subsequent pages. */
export const makeGetSoftwareV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(getSoftwareV2Operation()),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
export const makeInviteMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(inviteMembersOperation()),
  );

/** Retrieves a list of V2 aggregators. This call returns one page. Use listAggregatorsV2Pages to read subsequent pages. */
export const makeListAggregatorsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listAggregatorsV2Operation()),
  );

/** A list of automation rules and their metadata for the calling account. */
export const makeListAutomationRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listAutomationRulesOperation()),
  );

/** Returns a list of automation rules and metadata for the calling account. */
export const makeListAutomationRulesV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listAutomationRulesV2Operation()),
  );

/** Lists the configuration policies that the Security Hub CSPM delegated administrator has created for your organization. Only the delegated administrator can invoke this operation from the home Region. This call returns one page. Use listConfigurationPoliciesPages to read subsequent pages. */
export const makeListConfigurationPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listConfigurationPoliciesOperation()),
  );

/** Provides information about the associations for your configuration policies and self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. This call returns one page. Use listConfigurationPolicyAssociationsPages to read subsequent pages. */
export const makeListConfigurationPolicyAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listConfigurationPolicyAssociationsOperation(),
    ),
  );

/** Lists the CSPM connectors and their metadata for the calling account. */
export const makeListConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listConnectorsOperation()),
  );

/** Grants permission to retrieve a list of connectorsV2 and their metadata for the calling account. */
export const makeListConnectorsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listConnectorsV2Operation()),
  );

/** Lists all findings-generating solutions (products) that you are subscribed to receive findings from in Security Hub CSPM. This call returns one page. Use listEnabledProductsForImportPages to read subsequent pages. */
export const makeListEnabledProductsForImport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listEnabledProductsForImportOperation(),
    ),
  );

/** Returns the findings export jobs in your account as a paginated list of ExportSummary objects. You can filter the results by job Status or DataType. This call returns one page. Use listExportJobsV2Pages to read subsequent pages. */
export const makeListExportJobsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listExportJobsV2Operation()),
  );

/** Retrieves the exposure findings tied to a specific remediation target. Results are sorted by previous severity, highest first, and are paginated. This call returns one page. Use listExposuresByRemediationV2Pages to read subsequent pages. */
export const makeListExposuresByRemediationV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listExposuresByRemediationV2Operation(),
    ),
  );

/** If cross-Region aggregation is enabled, then ListFindingAggregators returns the Amazon Resource Name (ARN) of the finding aggregator. You can run this operation from any Amazon Web Services Region. This call returns one page. Use listFindingAggregatorsPages to read subsequent pages. */
export const makeListFindingAggregators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listFindingAggregatorsOperation()),
  );

/** Lists the free trial status of Security Hub features. A delegated Security Hub administrator can list the status for accounts in its organization. Any other account can list the status only for itself. Free trial status remains available after a feature is disabled. This call returns one page. Use listFreeTrialStatusesV2Pages to read subsequent pages. */
export const makeListFreeTrialStatusesV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listFreeTrialStatusesV2Operation()),
  );

/** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. This call returns one page. Use listInvitationsPages to read subsequent pages. */
export const makeListInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listInvitationsOperation()),
  );

/** Lists details about all member accounts for the current Security Hub CSPM administrator account. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listMembersOperation()),
  );

/** Lists the Security Hub CSPM administrator accounts. Can only be called by the organization management account. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
export const makeListOrganizationAdminAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listOrganizationAdminAccountsOperation(),
    ),
  );

/** Returns a list of the provider deployments in your account. The results don't include deleted deployments. Only the Security Hub delegated administrator account can call this operation. This call returns one page. Use listProviderDeploymentsPages to read subsequent pages. */
export const makeListProviderDeployments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listProviderDeploymentsOperation()),
  );

/** Returns a list of the provider tenants in your account. The results don't include deleted tenants. Only the Security Hub delegated administrator account can call this operation. This call returns one page. Use listProviderTenantsPages to read subsequent pages. */
export const makeListProviderTenants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listProviderTenantsOperation()),
  );

/** Lists all of the security controls that apply to a specified standard. This call returns one page. Use listSecurityControlDefinitionsPages to read subsequent pages. */
export const makeListSecurityControlDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listSecurityControlDefinitionsOperation(),
    ),
  );

/** Specifies whether a control is currently enabled or disabled in each enabled standard in the calling account. This call returns one page. Use listStandardsControlAssociationsPages to read subsequent pages. */
export const makeListStandardsControlAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      listStandardsControlAssociationsOperation(),
    ),
  );

/** Returns a list of tags associated with a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(listTagsForResourceOperation()),
  );

/** Reports the status of a provisioning request to Security Hub, and sends the provider parameters. Security Hub sends a provisioning request to the provider for a provider tenant or a provider deployment. Call this operation to respond to it. */
export const makePutProviderParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(putProviderParametersOperation()),
  );

/** Grants permission to complete the authorization based on input parameters. */
export const makeRegisterConnectorV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(registerConnectorV2Operation()),
  );

/** Associates a target account, organizational unit, or the root with a specified configuration. The target can be associated with a configuration policy or self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeStartConfigurationPolicyAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      startConfigurationPolicyAssociationOperation(),
    ),
  );

/** Disassociates a target account, organizational unit, or the root from a specified configuration. When you disassociate a configuration from its target, the target inherits the configuration of the closest parent. If there’s no configuration to inherit, the target retains its settings but becomes a self-managed account. A target can be disassociated from a configuration policy or self-managed behavior. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. Success means AWS accepted the request. */
export const makeStartConfigurationPolicyDisassociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      startConfigurationPolicyDisassociationOperation(),
    ),
  );

/** Starts an ad hoc export job that writes Security Hub findings to an Amazon Simple Storage Service (Amazon S3) bucket that you own. Because the export runs asynchronously, this operation returns only the ExportJobId of the new job; it doesn't wait for the export to finish. Use GetExportJobV2 to poll the job, and ListExportJobsV2 to view the export jobs in your account. */
export const makeStartExportJobV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(startExportJobV2Operation()),
  );

/** Starts a provider deployment. Security Hub assumes the deployment invoker role, and then creates or updates an CloudFormation stack from the template of the provider. The deployment runs asynchronously. Use GetProviderDeployment to monitor the status. */
export const makeStartProviderDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(startProviderDeploymentOperation()),
  );

/** Adds one or more tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(tagResourceOperation()),
  );

/** Removes one or more tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(untagResourceOperation()),
  );

/** Updates the name and description of a custom action target in Security Hub CSPM. Success means AWS accepted the request. */
export const makeUpdateActionTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateActionTargetOperation()),
  );

/** Udpates the configuration for the Aggregator V2. */
export const makeUpdateAggregatorV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateAggregatorV2Operation()),
  );

/** Updates a V2 automation rule. Success means AWS accepted the request. */
export const makeUpdateAutomationRuleV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateAutomationRuleV2Operation()),
  );

/** Updates a configuration policy. Only the Security Hub CSPM delegated administrator can invoke this operation from the home Region. */
export const makeUpdateConfigurationPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateConfigurationPolicyOperation()),
  );

/** Updates a CSPM connector's configuration, such as the scope or regions for the connected cloud provider. */
export const makeUpdateConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateConnectorOperation()),
  );

/** Grants permission to update a connectorV2 based on its id and input parameters. */
export const makeUpdateConnectorV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateConnectorV2Operation()),
  );

/** The aggregation Region is now called the home Region. */
export const makeUpdateFindingAggregator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateFindingAggregatorOperation()),
  );

/** UpdateFindings is a deprecated operation. Instead of UpdateFindings, use the BatchUpdateFindings operation. Success means AWS accepted the request. */
export const makeUpdateFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateFindingsOperation()),
  );

/** Updates the Security Hub CSPM insight identified by the specified insight ARN. Success means AWS accepted the request. */
export const makeUpdateInsight = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateInsightOperation()),
  );

/** Updates the configuration of your organization in Security Hub CSPM. Only the Security Hub CSPM administrator account can invoke this operation. Success means AWS accepted the request. */
export const makeUpdateOrganizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      updateOrganizationConfigurationOperation(),
    ),
  );

/** Updates a provider deployment. Specify only the parameters that you want to change. The update doesn't change the resources in your accounts. The changes apply the next time the deployment starts, when you call StartProviderDeployment or when Security Hub starts it automatically. */
export const makeUpdateProviderDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateProviderDeploymentOperation()),
  );

/** Updates a provider tenant. Use this operation to change the key that Security Hub uses to encrypt your tenant data, or to try again after the tenant status is PROVIDER_PROVISIONING_FAILED. You can't change the tenant data. */
export const makeUpdateProviderTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateProviderTenantOperation()),
  );

/** Updates the properties of a security control. Success means AWS accepted the request. */
export const makeUpdateSecurityControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateSecurityControlOperation()),
  );

/** Updates configuration options for Security Hub CSPM. Success means AWS accepted the request. */
export const makeUpdateSecurityHubConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(
      updateSecurityHubConfigurationOperation(),
    ),
  );

/** Changes the Security Hub plan for your account in the current Amazon Web Services Region. To change the plan, you must first enable Security Hub by calling EnableSecurityHubV2. */
export const makeUpdateSecurityHubV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateSecurityHubV2Operation()),
  );

/** Used to control whether an individual security standard control is enabled or disabled. Success means AWS accepted the request. */
export const makeUpdateStandardsControl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityHubService)(updateStandardsControlOperation()),
  );

/** The makeSecurityHubClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSecurityHubClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(securityHubService);
  const bindOperationPages = aws.bindOperationPages(securityHubService);
  const describeActionTargetsOperationDefinition =
    describeActionTargetsOperation();
  const describeProductsOperationDefinition = describeProductsOperation();
  const describeProductsV2OperationDefinition = describeProductsV2Operation();
  const describeStandardsOperationDefinition = describeStandardsOperation();
  const describeStandardsControlsOperationDefinition =
    describeStandardsControlsOperation();
  const getEnabledStandardsOperationDefinition = getEnabledStandardsOperation();
  const getFindingHistoryOperationDefinition = getFindingHistoryOperation();
  const getFindingsOperationDefinition = getFindingsOperation();
  const getFindingsTrendsV2OperationDefinition = getFindingsTrendsV2Operation();
  const getFindingsV2OperationDefinition = getFindingsV2Operation();
  const getInsightsOperationDefinition = getInsightsOperation();
  const getRecommendedPolicyV2OperationDefinition =
    getRecommendedPolicyV2Operation();
  const getRemediationsV2OperationDefinition = getRemediationsV2Operation();
  const getResourcesTrendsV2OperationDefinition =
    getResourcesTrendsV2Operation();
  const getResourcesV2OperationDefinition = getResourcesV2Operation();
  const getSoftwareResourcesV2OperationDefinition =
    getSoftwareResourcesV2Operation();
  const getSoftwareV2OperationDefinition = getSoftwareV2Operation();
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
  const listProviderDeploymentsOperationDefinition =
    listProviderDeploymentsOperation();
  const listProviderTenantsOperationDefinition = listProviderTenantsOperation();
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
    batchGetAutomationRules: bindOperation(batchGetAutomationRulesOperation()),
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
    createFindingAggregator: bindOperation(createFindingAggregatorOperation()),
    /** Creates a custom insight in Security Hub CSPM. An insight is a consolidation of findings that relate to a security issue that requires attention or remediation. */
    createInsight: bindOperation(createInsightOperation()),
    /** Creates a member association in Security Hub CSPM between the specified accounts and the account used to make the request, which is the administrator account. If you are integrated with Organizations, then the administrator account is designated by the organization management account. */
    createMembers: bindOperation(createMembersOperation()),
    /** Creates a provider deployment. A provider deployment is a configuration that you can deploy to the accounts in your organization. It deploys one capability of an Extended plan product. */
    createProviderDeployment: bindOperation(
      createProviderDeploymentOperation(),
    ),
    /** Creates a provider tenant for an Extended plan product. A provider tenant registers your organization with the provider of the product. Security Hub sends the tenant data to the provider, and the provider provisions your tenant. */
    createProviderTenant: bindOperation(createProviderTenantOperation()),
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
    deleteFindingAggregator: bindOperation(deleteFindingAggregatorOperation()),
    /** Deletes the insight specified by the InsightArn. */
    deleteInsight: bindOperation(deleteInsightOperation()),
    /** We recommend using Organizations instead of Security Hub CSPM invitations to manage your member accounts. For information, see Managing Security Hub CSPM administrator and member accounts with Organizations in the Security Hub CSPM User Guide. */
    deleteInvitations: bindOperation(deleteInvitationsOperation()),
    /** Deletes the specified member accounts from Security Hub CSPM. */
    deleteMembers: bindOperation(deleteMembersOperation()),
    /** Deletes a provider deployment and the resources that it deployed to the accounts in your organization. The deletion runs asynchronously. To check the progress, call GetProviderDeployment. */
    deleteProviderDeployment: bindOperation(
      deleteProviderDeploymentOperation(),
    ),
    /** Deletes a provider tenant. Security Hub tells the provider to remove your sign-up. Delete all provider deployments of the tenant before you delete the tenant. */
    deleteProviderTenant: bindOperation(deleteProviderTenantOperation()),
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
    getAdministratorAccount: bindOperation(getAdministratorAccountOperation()),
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
    getEnabledStandards: bindOperation(getEnabledStandardsOperationDefinition),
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
    getFindingsTrendsV2: bindOperation(getFindingsTrendsV2OperationDefinition),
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
    /** Returns the details of a provider deployment, including its status. Only the Security Hub delegated administrator account that owns the deployment can call this operation. For the meaning of each status, see Deployment statuses in the Security Hub User Guide. */
    getProviderDeployment: bindOperation(getProviderDeploymentOperation()),
    /** Returns the details of a provider tenant, including the tenant data. */
    getProviderTenant: bindOperation(getProviderTenantOperation()),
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
    /** Returns a list of resources that contain a specific software package. You identify the package with PackageName and PackageType. To narrow the results to one version of the package, include PackageVersion. This call returns one page. Use getSoftwareResourcesV2Pages to read subsequent pages. */
    getSoftwareResourcesV2: bindOperation(
      getSoftwareResourcesV2OperationDefinition,
    ),
    /** Retrieves aggregated counts of software packages installed on your resources, grouped by a field that you specify. For example, you can return the most common package types or the accounts with the most installed packages. */
    getSoftwareStatisticsV2: bindOperation(getSoftwareStatisticsV2Operation()),
    /** Returns a list of software packages installed on your resources. Each result identifies a package by name, version, and type, and includes the number of resources that contain that package. This call returns one page. Use getSoftwareV2Pages to read subsequent pages. */
    getSoftwareV2: bindOperation(getSoftwareV2OperationDefinition),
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
    /** Returns a list of the provider deployments in your account. The results don't include deleted deployments. Only the Security Hub delegated administrator account can call this operation. This call returns one page. Use listProviderDeploymentsPages to read subsequent pages. */
    listProviderDeployments: bindOperation(
      listProviderDeploymentsOperationDefinition,
    ),
    /** Returns a list of the provider tenants in your account. The results don't include deleted tenants. Only the Security Hub delegated administrator account can call this operation. This call returns one page. Use listProviderTenantsPages to read subsequent pages. */
    listProviderTenants: bindOperation(listProviderTenantsOperationDefinition),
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
    /** Reports the status of a provisioning request to Security Hub, and sends the provider parameters. Security Hub sends a provisioning request to the provider for a provider tenant or a provider deployment. Call this operation to respond to it. */
    putProviderParameters: bindOperation(putProviderParametersOperation()),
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
    /** Starts a provider deployment. Security Hub assumes the deployment invoker role, and then creates or updates an CloudFormation stack from the template of the provider. The deployment runs asynchronously. Use GetProviderDeployment to monitor the status. */
    startProviderDeployment: bindOperation(startProviderDeploymentOperation()),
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
    updateFindingAggregator: bindOperation(updateFindingAggregatorOperation()),
    /** UpdateFindings is a deprecated operation. Instead of UpdateFindings, use the BatchUpdateFindings operation. Success means AWS accepted the request. */
    updateFindings: bindOperation(updateFindingsOperation()),
    /** Updates the Security Hub CSPM insight identified by the specified insight ARN. Success means AWS accepted the request. */
    updateInsight: bindOperation(updateInsightOperation()),
    /** Updates the configuration of your organization in Security Hub CSPM. Only the Security Hub CSPM administrator account can invoke this operation. Success means AWS accepted the request. */
    updateOrganizationConfiguration: bindOperation(
      updateOrganizationConfigurationOperation(),
    ),
    /** Updates a provider deployment. Specify only the parameters that you want to change. The update doesn't change the resources in your accounts. The changes apply the next time the deployment starts, when you call StartProviderDeployment or when Security Hub starts it automatically. */
    updateProviderDeployment: bindOperation(
      updateProviderDeploymentOperation(),
    ),
    /** Updates a provider tenant. Use this operation to change the key that Security Hub uses to encrypt your tenant data, or to try again after the tenant status is PROVIDER_PROVISIONING_FAILED. You can't change the tenant data. */
    updateProviderTenant: bindOperation(updateProviderTenantOperation()),
    /** Updates the properties of a security control. Success means AWS accepted the request. */
    updateSecurityControl: bindOperation(updateSecurityControlOperation()),
    /** Updates configuration options for Security Hub CSPM. Success means AWS accepted the request. */
    updateSecurityHubConfiguration: bindOperation(
      updateSecurityHubConfigurationOperation(),
    ),
    /** Changes the Security Hub plan for your account in the current Amazon Web Services Region. To change the plan, you must first enable Security Hub by calling EnableSecurityHubV2. */
    updateSecurityHubV2: bindOperation(updateSecurityHubV2Operation()),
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
    getResourcesV2Pages: bindOperationPages(getResourcesV2OperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSoftwareResourcesV2Pages: bindOperationPages(
      getSoftwareResourcesV2OperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSoftwareV2Pages: bindOperationPages(getSoftwareV2OperationDefinition),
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
    listProviderDeploymentsPages: bindOperationPages(
      listProviderDeploymentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listProviderTenantsPages: bindOperationPages(
      listProviderTenantsOperationDefinition,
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
});
