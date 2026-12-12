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
  ArchiveFindingsRequest as Schemas_ArchiveFindingsRequest,
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateCustomDetectionRuleAssociationRequest as Schemas_CreateCustomDetectionRuleAssociationRequest,
  CreateCustomDetectionRuleAssociationResponseContent as Schemas_CreateCustomDetectionRuleAssociationResponseContent,
  CreateCustomDetectionRuleOrgConfigurationRequest as Schemas_CreateCustomDetectionRuleOrgConfigurationRequest,
  CreateDetectorRequest as Schemas_CreateDetectorRequest,
  CreateDetectorResponseContent as Schemas_CreateDetectorResponseContent,
  CreateFilterRequest as Schemas_CreateFilterRequest,
  CreateFilterResponseContent as Schemas_CreateFilterResponseContent,
  CreateInvestigationRequest as Schemas_CreateInvestigationRequest,
  CreateInvestigationResponseContent as Schemas_CreateInvestigationResponseContent,
  CreateIPSetRequest as Schemas_CreateIPSetRequest,
  CreateIPSetResponseContent as Schemas_CreateIPSetResponseContent,
  CreateMalwareProtectionPlanRequest as Schemas_CreateMalwareProtectionPlanRequest,
  CreateMalwareProtectionPlanResponseContent as Schemas_CreateMalwareProtectionPlanResponseContent,
  CreateMembersRequest as Schemas_CreateMembersRequest,
  CreateMembersResponseContent as Schemas_CreateMembersResponseContent,
  CreatePublishingDestinationRequest as Schemas_CreatePublishingDestinationRequest,
  CreatePublishingDestinationResponseContent as Schemas_CreatePublishingDestinationResponseContent,
  CreateSampleFindingsRequest as Schemas_CreateSampleFindingsRequest,
  CreateThreatEntitySetRequest as Schemas_CreateThreatEntitySetRequest,
  CreateThreatEntitySetResponseContent as Schemas_CreateThreatEntitySetResponseContent,
  CreateThreatIntelSetRequest as Schemas_CreateThreatIntelSetRequest,
  CreateThreatIntelSetResponseContent as Schemas_CreateThreatIntelSetResponseContent,
  CreateTrustedEntitySetRequest as Schemas_CreateTrustedEntitySetRequest,
  CreateTrustedEntitySetResponseContent as Schemas_CreateTrustedEntitySetResponseContent,
  DeclineInvitationsRequest as Schemas_DeclineInvitationsRequest,
  DeclineInvitationsResponseContent as Schemas_DeclineInvitationsResponseContent,
  DeleteCustomDetectionRuleAssociationRequest as Schemas_DeleteCustomDetectionRuleAssociationRequest,
  DeleteCustomDetectionRuleOrgConfigurationRequest as Schemas_DeleteCustomDetectionRuleOrgConfigurationRequest,
  DeleteDetectorRequest as Schemas_DeleteDetectorRequest,
  DeleteFilterRequest as Schemas_DeleteFilterRequest,
  DeleteInvitationsRequest as Schemas_DeleteInvitationsRequest,
  DeleteInvitationsResponseContent as Schemas_DeleteInvitationsResponseContent,
  DeleteIPSetRequest as Schemas_DeleteIPSetRequest,
  DeleteMalwareProtectionPlanRequest as Schemas_DeleteMalwareProtectionPlanRequest,
  DeleteMembersRequest as Schemas_DeleteMembersRequest,
  DeleteMembersResponseContent as Schemas_DeleteMembersResponseContent,
  DeletePublishingDestinationRequest as Schemas_DeletePublishingDestinationRequest,
  DeleteThreatEntitySetRequest as Schemas_DeleteThreatEntitySetRequest,
  DeleteThreatIntelSetRequest as Schemas_DeleteThreatIntelSetRequest,
  DeleteTrustedEntitySetRequest as Schemas_DeleteTrustedEntitySetRequest,
  DescribeMalwareScansRequest as Schemas_DescribeMalwareScansRequest,
  DescribeMalwareScansResponseContent as Schemas_DescribeMalwareScansResponseContent,
  DescribeOrganizationConfigurationRequest as Schemas_DescribeOrganizationConfigurationRequest,
  DescribeOrganizationConfigurationResponseContent as Schemas_DescribeOrganizationConfigurationResponseContent,
  DescribePublishingDestinationRequest as Schemas_DescribePublishingDestinationRequest,
  DescribePublishingDestinationResponseContent as Schemas_DescribePublishingDestinationResponseContent,
  DisableOrganizationAdminAccountRequest as Schemas_DisableOrganizationAdminAccountRequest,
  DisassociateFromAdministratorAccountRequest as Schemas_DisassociateFromAdministratorAccountRequest,
  DisassociateFromMasterAccountRequest as Schemas_DisassociateFromMasterAccountRequest,
  DisassociateMembersRequest as Schemas_DisassociateMembersRequest,
  DisassociateMembersResponseContent as Schemas_DisassociateMembersResponseContent,
  EnableOrganizationAdminAccountRequest as Schemas_EnableOrganizationAdminAccountRequest,
  GetAdministratorAccountRequest as Schemas_GetAdministratorAccountRequest,
  GetAdministratorAccountResponseContent as Schemas_GetAdministratorAccountResponseContent,
  GetCoverageStatisticsRequest as Schemas_GetCoverageStatisticsRequest,
  GetCoverageStatisticsResponseContent as Schemas_GetCoverageStatisticsResponseContent,
  GetCustomDetectionRuleAssociationRequest as Schemas_GetCustomDetectionRuleAssociationRequest,
  GetCustomDetectionRuleAssociationResponseContent as Schemas_GetCustomDetectionRuleAssociationResponseContent,
  GetCustomDetectionRuleOrgConfigurationRequest as Schemas_GetCustomDetectionRuleOrgConfigurationRequest,
  GetCustomDetectionRuleOrgConfigurationResponseContent as Schemas_GetCustomDetectionRuleOrgConfigurationResponseContent,
  GetCustomDetectionRuleRequest as Schemas_GetCustomDetectionRuleRequest,
  GetCustomDetectionRuleResponseContent as Schemas_GetCustomDetectionRuleResponseContent,
  GetDetectorRequest as Schemas_GetDetectorRequest,
  GetDetectorResponseContent as Schemas_GetDetectorResponseContent,
  GetFilterRequest as Schemas_GetFilterRequest,
  GetFilterResponseContent as Schemas_GetFilterResponseContent,
  GetFindingsRequest as Schemas_GetFindingsRequest,
  GetFindingsResponseContent as Schemas_GetFindingsResponseContent,
  GetFindingsStatisticsRequest as Schemas_GetFindingsStatisticsRequest,
  GetFindingsStatisticsResponseContent as Schemas_GetFindingsStatisticsResponseContent,
  GetInvestigationRequest as Schemas_GetInvestigationRequest,
  GetInvestigationResponseContent as Schemas_GetInvestigationResponseContent,
  GetInvitationsCountRequest as Schemas_GetInvitationsCountRequest,
  GetInvitationsCountResponseContent as Schemas_GetInvitationsCountResponseContent,
  GetIPSetRequest as Schemas_GetIPSetRequest,
  GetIPSetResponseContent as Schemas_GetIPSetResponseContent,
  GetMalwareProtectionPlanRequest as Schemas_GetMalwareProtectionPlanRequest,
  GetMalwareProtectionPlanResponseContent as Schemas_GetMalwareProtectionPlanResponseContent,
  GetMalwareScanRequest as Schemas_GetMalwareScanRequest,
  GetMalwareScanResponseContent as Schemas_GetMalwareScanResponseContent,
  GetMalwareScanSettingsRequest as Schemas_GetMalwareScanSettingsRequest,
  GetMalwareScanSettingsResponseContent as Schemas_GetMalwareScanSettingsResponseContent,
  GetMasterAccountRequest as Schemas_GetMasterAccountRequest,
  GetMasterAccountResponseContent as Schemas_GetMasterAccountResponseContent,
  GetMemberDetectorsRequest as Schemas_GetMemberDetectorsRequest,
  GetMemberDetectorsResponseContent as Schemas_GetMemberDetectorsResponseContent,
  GetMembersRequest as Schemas_GetMembersRequest,
  GetMembersResponseContent as Schemas_GetMembersResponseContent,
  GetOrganizationStatisticsResponseContent as Schemas_GetOrganizationStatisticsResponseContent,
  GetRemainingFreeTrialDaysRequest as Schemas_GetRemainingFreeTrialDaysRequest,
  GetRemainingFreeTrialDaysResponseContent as Schemas_GetRemainingFreeTrialDaysResponseContent,
  GetThreatEntitySetRequest as Schemas_GetThreatEntitySetRequest,
  GetThreatEntitySetResponseContent as Schemas_GetThreatEntitySetResponseContent,
  GetThreatIntelSetRequest as Schemas_GetThreatIntelSetRequest,
  GetThreatIntelSetResponseContent as Schemas_GetThreatIntelSetResponseContent,
  GetTrustedEntitySetRequest as Schemas_GetTrustedEntitySetRequest,
  GetTrustedEntitySetResponseContent as Schemas_GetTrustedEntitySetResponseContent,
  GetUsageStatisticsRequest as Schemas_GetUsageStatisticsRequest,
  GetUsageStatisticsResponseContent as Schemas_GetUsageStatisticsResponseContent,
  InternalServerErrorException as Schemas_InternalServerErrorException,
  InviteMembersRequest as Schemas_InviteMembersRequest,
  InviteMembersResponseContent as Schemas_InviteMembersResponseContent,
  ListCoverageRequest as Schemas_ListCoverageRequest,
  ListCoverageResponseContent as Schemas_ListCoverageResponseContent,
  ListCustomDetectionRuleAssociationsRequest as Schemas_ListCustomDetectionRuleAssociationsRequest,
  ListCustomDetectionRuleAssociationsResponseContent as Schemas_ListCustomDetectionRuleAssociationsResponseContent,
  ListCustomDetectionRuleOrgConfigurationsRequest as Schemas_ListCustomDetectionRuleOrgConfigurationsRequest,
  ListCustomDetectionRuleOrgConfigurationsResponseContent as Schemas_ListCustomDetectionRuleOrgConfigurationsResponseContent,
  ListCustomDetectionRulesRequest as Schemas_ListCustomDetectionRulesRequest,
  ListCustomDetectionRulesResponseContent as Schemas_ListCustomDetectionRulesResponseContent,
  ListDetectorsRequest as Schemas_ListDetectorsRequest,
  ListDetectorsResponseContent as Schemas_ListDetectorsResponseContent,
  ListFiltersRequest as Schemas_ListFiltersRequest,
  ListFiltersResponseContent as Schemas_ListFiltersResponseContent,
  ListFindingsRequest as Schemas_ListFindingsRequest,
  ListFindingsResponseContent as Schemas_ListFindingsResponseContent,
  ListInvestigationsRequest as Schemas_ListInvestigationsRequest,
  ListInvestigationsResponseContent as Schemas_ListInvestigationsResponseContent,
  ListInvitationsRequest as Schemas_ListInvitationsRequest,
  ListInvitationsResponseContent as Schemas_ListInvitationsResponseContent,
  ListIPSetsRequest as Schemas_ListIPSetsRequest,
  ListIPSetsResponseContent as Schemas_ListIPSetsResponseContent,
  ListMalwareProtectionPlansRequest as Schemas_ListMalwareProtectionPlansRequest,
  ListMalwareProtectionPlansResponseContent as Schemas_ListMalwareProtectionPlansResponseContent,
  ListMalwareScansRequest as Schemas_ListMalwareScansRequest,
  ListMalwareScansResponseContent as Schemas_ListMalwareScansResponseContent,
  ListMembersRequest as Schemas_ListMembersRequest,
  ListMembersResponseContent as Schemas_ListMembersResponseContent,
  ListOrganizationAdminAccountsRequest as Schemas_ListOrganizationAdminAccountsRequest,
  ListOrganizationAdminAccountsResponseContent as Schemas_ListOrganizationAdminAccountsResponseContent,
  ListPublishingDestinationsRequest as Schemas_ListPublishingDestinationsRequest,
  ListPublishingDestinationsResponseContent as Schemas_ListPublishingDestinationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListThreatEntitySetsRequest as Schemas_ListThreatEntitySetsRequest,
  ListThreatEntitySetsResponseContent as Schemas_ListThreatEntitySetsResponseContent,
  ListThreatIntelSetsRequest as Schemas_ListThreatIntelSetsRequest,
  ListThreatIntelSetsResponseContent as Schemas_ListThreatIntelSetsResponseContent,
  ListTrustedEntitySetsRequest as Schemas_ListTrustedEntitySetsRequest,
  ListTrustedEntitySetsResponseContent as Schemas_ListTrustedEntitySetsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendObjectMalwareScanRequest as Schemas_SendObjectMalwareScanRequest,
  StartMalwareScanRequest as Schemas_StartMalwareScanRequest,
  StartMalwareScanResponseContent as Schemas_StartMalwareScanResponseContent,
  StartMonitoringMembersRequest as Schemas_StartMonitoringMembersRequest,
  StartMonitoringMembersResponseContent as Schemas_StartMonitoringMembersResponseContent,
  StopMonitoringMembersRequest as Schemas_StopMonitoringMembersRequest,
  StopMonitoringMembersResponseContent as Schemas_StopMonitoringMembersResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  UnarchiveFindingsRequest as Schemas_UnarchiveFindingsRequest,
  Unit as Schemas_Unit,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCustomDetectionRuleAssociationRequest as Schemas_UpdateCustomDetectionRuleAssociationRequest,
  UpdateCustomDetectionRuleOrgConfigurationRequest as Schemas_UpdateCustomDetectionRuleOrgConfigurationRequest,
  UpdateDetectorRequest as Schemas_UpdateDetectorRequest,
  UpdateFilterRequest as Schemas_UpdateFilterRequest,
  UpdateFilterResponseContent as Schemas_UpdateFilterResponseContent,
  UpdateFindingsFeedbackRequest as Schemas_UpdateFindingsFeedbackRequest,
  UpdateIPSetRequest as Schemas_UpdateIPSetRequest,
  UpdateMalwareProtectionPlanRequest as Schemas_UpdateMalwareProtectionPlanRequest,
  UpdateMalwareScanSettingsRequest as Schemas_UpdateMalwareScanSettingsRequest,
  UpdateMemberDetectorsRequest as Schemas_UpdateMemberDetectorsRequest,
  UpdateMemberDetectorsResponseContent as Schemas_UpdateMemberDetectorsResponseContent,
  UpdateOrganizationConfigurationRequest as Schemas_UpdateOrganizationConfigurationRequest,
  UpdatePublishingDestinationRequest as Schemas_UpdatePublishingDestinationRequest,
  UpdateThreatEntitySetRequest as Schemas_UpdateThreatEntitySetRequest,
  UpdateThreatIntelSetRequest as Schemas_UpdateThreatIntelSetRequest,
  UpdateTrustedEntitySetRequest as Schemas_UpdateTrustedEntitySetRequest,
} from "./schemas.js";

export const guardDutyService: AwsServiceDefinition = {
  service: "com.amazonaws.guardduty#GuardDutyAPIService",
  version: "2017-11-28",
  protocol: "restJson1",
  signingName: "guardduty",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://guardduty.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://guardduty.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://guardduty.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://guardduty.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://guardduty.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://guardduty.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://guardduty-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://guardduty.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://guardduty-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://guardduty-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://guardduty-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://guardduty-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://guardduty-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://guardduty.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://guardduty.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://guardduty.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://guardduty.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://guardduty.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://guardduty.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://guardduty-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://guardduty-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://guardduty-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://guardduty-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://guardduty-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://guardduty-fips.{region}.api.amazonwebservices.eu",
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

const guardDutyErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const guardDutyErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: Schemas_InternalServerErrorException,
};

const guardDutyErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const guardDutyErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const guardDutyErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const acceptAdministratorInvitationOperation = () =>
  ({
    name: "AcceptAdministratorInvitation",
    method: "POST",
    path: "/detector/:DetectorId/administrator",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptAdministratorInvitationRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_AcceptAdministratorInvitationRequest.mapFields(
        FxStruct_pick(["administratorId", "invitationId"]),
      ),
    },
    input: Schemas_AcceptAdministratorInvitationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const acceptInvitationOperation = () =>
  ({
    name: "AcceptInvitation",
    method: "POST",
    path: "/detector/:DetectorId/master",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptInvitationRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_AcceptInvitationRequest.mapFields(
        FxStruct_pick(["masterId", "invitationId"]),
      ),
    },
    input: Schemas_AcceptInvitationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const archiveFindingsOperation = () =>
  ({
    name: "ArchiveFindings",
    method: "POST",
    path: "/detector/:DetectorId/findings/archive",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ArchiveFindingsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_ArchiveFindingsRequest.mapFields(
        FxStruct_pick(["findingIds"]),
      ),
    },
    input: Schemas_ArchiveFindingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createCustomDetectionRuleAssociationOperation = () =>
  ({
    name: "CreateCustomDetectionRuleAssociation",
    method: "POST",
    path: "/custom-detection-rule/association",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCustomDetectionRuleAssociationRequest.mapFields(
        FxStruct_pick(["ruleId", "mode", "clientToken", "tags"]),
      ),
    },
    input: Schemas_CreateCustomDetectionRuleAssociationRequest,
    output: Schemas_CreateCustomDetectionRuleAssociationResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorConflictException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const createCustomDetectionRuleOrgConfigurationOperation = () =>
  ({
    name: "CreateCustomDetectionRuleOrgConfiguration",
    method: "POST",
    path: "/custom-detection-rule/org-configuration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_CreateCustomDetectionRuleOrgConfigurationRequest.mapFields(
          FxStruct_pick([
            "excludeAccountIds",
            "ruleId",
            "mode",
            "includeAccountIds",
            "clientToken",
          ]),
        ),
    },
    input: Schemas_CreateCustomDetectionRuleOrgConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorConflictException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const createDetectorOperation = () =>
  ({
    name: "CreateDetector",
    method: "POST",
    path: "/detector",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDetectorRequest.mapFields(
        FxStruct_pick([
          "findingPublishingFrequency",
          "dataSources",
          "enable",
          "features",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDetectorRequest,
    output: Schemas_CreateDetectorResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createFilterOperation = () =>
  ({
    name: "CreateFilter",
    method: "POST",
    path: "/detector/:DetectorId/filter",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateFilterRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_CreateFilterRequest.mapFields(
        FxStruct_pick([
          "action",
          "description",
          "findingCriteria",
          "rank",
          "clientToken",
          "tags",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateFilterRequest,
    output: Schemas_CreateFilterResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createIPSetOperation = () =>
  ({
    name: "CreateIPSet",
    method: "POST",
    path: "/detector/:DetectorId/ipset",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateIPSetRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_CreateIPSetRequest.mapFields(
        FxStruct_pick([
          "format",
          "activate",
          "clientToken",
          "tags",
          "expectedBucketOwner",
          "name",
          "location",
        ]),
      ),
    },
    input: Schemas_CreateIPSetRequest,
    output: Schemas_CreateIPSetResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createInvestigationOperation = () =>
  ({
    name: "CreateInvestigation",
    method: "POST",
    path: "/detector/:DetectorId/investigation",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateInvestigationRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_CreateInvestigationRequest.mapFields(
        FxStruct_pick(["triggerPrompt", "clientToken"]),
      ),
    },
    input: Schemas_CreateInvestigationRequest,
    output: Schemas_CreateInvestigationResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createMalwareProtectionPlanOperation = () =>
  ({
    name: "CreateMalwareProtectionPlan",
    method: "POST",
    path: "/malware-protection-plan",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMalwareProtectionPlanRequest.mapFields(
        FxStruct_pick([
          "role",
          "protectedResource",
          "actions",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMalwareProtectionPlanRequest,
    output: Schemas_CreateMalwareProtectionPlanResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorConflictException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createMembersOperation = () =>
  ({
    name: "CreateMembers",
    method: "POST",
    path: "/detector/:DetectorId/member",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateMembersRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_CreateMembersRequest.mapFields(
        FxStruct_pick(["accountDetails"]),
      ),
    },
    input: Schemas_CreateMembersRequest,
    output: Schemas_CreateMembersResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createPublishingDestinationOperation = () =>
  ({
    name: "CreatePublishingDestination",
    method: "POST",
    path: "/detector/:DetectorId/publishingDestination",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreatePublishingDestinationRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_CreatePublishingDestinationRequest.mapFields(
        FxStruct_pick([
          "destinationProperties",
          "destinationType",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePublishingDestinationRequest,
    output: Schemas_CreatePublishingDestinationResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createSampleFindingsOperation = () =>
  ({
    name: "CreateSampleFindings",
    method: "POST",
    path: "/detector/:DetectorId/findings/create",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSampleFindingsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_CreateSampleFindingsRequest.mapFields(
        FxStruct_pick(["findingTypes"]),
      ),
    },
    input: Schemas_CreateSampleFindingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createThreatEntitySetOperation = () =>
  ({
    name: "CreateThreatEntitySet",
    method: "POST",
    path: "/detector/:DetectorId/threatentityset",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateThreatEntitySetRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_CreateThreatEntitySetRequest.mapFields(
        FxStruct_pick([
          "format",
          "activate",
          "clientToken",
          "expectedBucketOwner",
          "tags",
          "name",
          "location",
        ]),
      ),
    },
    input: Schemas_CreateThreatEntitySetRequest,
    output: Schemas_CreateThreatEntitySetResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createThreatIntelSetOperation = () =>
  ({
    name: "CreateThreatIntelSet",
    method: "POST",
    path: "/detector/:DetectorId/threatintelset",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateThreatIntelSetRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_CreateThreatIntelSetRequest.mapFields(
        FxStruct_pick([
          "format",
          "activate",
          "clientToken",
          "tags",
          "expectedBucketOwner",
          "name",
          "location",
        ]),
      ),
    },
    input: Schemas_CreateThreatIntelSetRequest,
    output: Schemas_CreateThreatIntelSetResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const createTrustedEntitySetOperation = () =>
  ({
    name: "CreateTrustedEntitySet",
    method: "POST",
    path: "/detector/:DetectorId/trustedentityset",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateTrustedEntitySetRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_CreateTrustedEntitySetRequest.mapFields(
        FxStruct_pick([
          "format",
          "activate",
          "clientToken",
          "expectedBucketOwner",
          "tags",
          "name",
          "location",
        ]),
      ),
    },
    input: Schemas_CreateTrustedEntitySetRequest,
    output: Schemas_CreateTrustedEntitySetResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const declineInvitationsOperation = () =>
  ({
    name: "DeclineInvitations",
    method: "POST",
    path: "/invitation/decline",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeclineInvitationsRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_DeclineInvitationsRequest,
    output: Schemas_DeclineInvitationsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const deleteCustomDetectionRuleAssociationOperation = () =>
  ({
    name: "DeleteCustomDetectionRuleAssociation",
    method: "DELETE",
    path: "/custom-detection-rule/rule/:RuleId/association/:AssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCustomDetectionRuleAssociationRequest.mapFields(
        FxStruct_pick(["RuleId", "AssociationId"]),
      ),
    },
    input: Schemas_DeleteCustomDetectionRuleAssociationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const deleteCustomDetectionRuleOrgConfigurationOperation = () =>
  ({
    name: "DeleteCustomDetectionRuleOrgConfiguration",
    method: "DELETE",
    path: "/custom-detection-rule/org-configuration/:RuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DeleteCustomDetectionRuleOrgConfigurationRequest.mapFields(
          FxStruct_pick(["RuleId"]),
        ),
      query: Schemas_DeleteCustomDetectionRuleOrgConfigurationRequest.mapFields(
        FxStruct_pick(["Mode"]),
      ).pipe(
        FxSchema_encodeKeys({
          Mode: "mode",
        }),
      ),
    },
    input: Schemas_DeleteCustomDetectionRuleOrgConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorConflictException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const deleteDetectorOperation = () =>
  ({
    name: "DeleteDetector",
    method: "DELETE",
    path: "/detector/:DetectorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDetectorRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
    },
    input: Schemas_DeleteDetectorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const deleteFilterOperation = () =>
  ({
    name: "DeleteFilter",
    method: "DELETE",
    path: "/detector/:DetectorId/filter/:FilterName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFilterRequest.mapFields(
        FxStruct_pick(["DetectorId", "FilterName"]),
      ),
    },
    input: Schemas_DeleteFilterRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const deleteIPSetOperation = () =>
  ({
    name: "DeleteIPSet",
    method: "DELETE",
    path: "/detector/:DetectorId/ipset/:IpSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteIPSetRequest.mapFields(
        FxStruct_pick(["IpSetId", "DetectorId"]),
      ),
    },
    input: Schemas_DeleteIPSetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const deleteInvitationsOperation = () =>
  ({
    name: "DeleteInvitations",
    method: "POST",
    path: "/invitation/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteInvitationsRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_DeleteInvitationsRequest,
    output: Schemas_DeleteInvitationsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const deleteMalwareProtectionPlanOperation = () =>
  ({
    name: "DeleteMalwareProtectionPlan",
    method: "DELETE",
    path: "/malware-protection-plan/:MalwareProtectionPlanId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMalwareProtectionPlanRequest.mapFields(
        FxStruct_pick(["MalwareProtectionPlanId"]),
      ),
    },
    input: Schemas_DeleteMalwareProtectionPlanRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const deleteMembersOperation = () =>
  ({
    name: "DeleteMembers",
    method: "POST",
    path: "/detector/:DetectorId/member/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMembersRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_DeleteMembersRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_DeleteMembersRequest,
    output: Schemas_DeleteMembersResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const deletePublishingDestinationOperation = () =>
  ({
    name: "DeletePublishingDestination",
    method: "DELETE",
    path: "/detector/:DetectorId/publishingDestination/:DestinationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePublishingDestinationRequest.mapFields(
        FxStruct_pick(["DetectorId", "DestinationId"]),
      ),
    },
    input: Schemas_DeletePublishingDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const deleteThreatEntitySetOperation = () =>
  ({
    name: "DeleteThreatEntitySet",
    method: "DELETE",
    path: "/detector/:DetectorId/threatentityset/:ThreatEntitySetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteThreatEntitySetRequest.mapFields(
        FxStruct_pick(["DetectorId", "ThreatEntitySetId"]),
      ),
    },
    input: Schemas_DeleteThreatEntitySetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const deleteThreatIntelSetOperation = () =>
  ({
    name: "DeleteThreatIntelSet",
    method: "DELETE",
    path: "/detector/:DetectorId/threatintelset/:ThreatIntelSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteThreatIntelSetRequest.mapFields(
        FxStruct_pick(["DetectorId", "ThreatIntelSetId"]),
      ),
    },
    input: Schemas_DeleteThreatIntelSetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const deleteTrustedEntitySetOperation = () =>
  ({
    name: "DeleteTrustedEntitySet",
    method: "DELETE",
    path: "/detector/:DetectorId/trustedentityset/:TrustedEntitySetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTrustedEntitySetRequest.mapFields(
        FxStruct_pick(["TrustedEntitySetId", "DetectorId"]),
      ),
    },
    input: Schemas_DeleteTrustedEntitySetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const describeMalwareScansOperation = () =>
  ({
    name: "DescribeMalwareScans",
    method: "POST",
    path: "/detector/:DetectorId/malware-scans",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeMalwareScansRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_DescribeMalwareScansRequest.mapFields(
        FxStruct_pick([
          "sortCriteria",
          "nextToken",
          "maxResults",
          "filterCriteria",
        ]),
      ),
    },
    input: Schemas_DescribeMalwareScansRequest,
    output: Schemas_DescribeMalwareScansResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const describeOrganizationConfigurationOperation = () =>
  ({
    name: "DescribeOrganizationConfiguration",
    method: "GET",
    path: "/detector/:DetectorId/admin",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeOrganizationConfigurationRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      query: Schemas_DescribeOrganizationConfigurationRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_DescribeOrganizationConfigurationRequest,
    output: Schemas_DescribeOrganizationConfigurationResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const describePublishingDestinationOperation = () =>
  ({
    name: "DescribePublishingDestination",
    method: "GET",
    path: "/detector/:DetectorId/publishingDestination/:DestinationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribePublishingDestinationRequest.mapFields(
        FxStruct_pick(["DetectorId", "DestinationId"]),
      ),
    },
    input: Schemas_DescribePublishingDestinationRequest,
    output: Schemas_DescribePublishingDestinationResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const disableOrganizationAdminAccountOperation = () =>
  ({
    name: "DisableOrganizationAdminAccount",
    method: "POST",
    path: "/admin/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisableOrganizationAdminAccountRequest.mapFields(
        FxStruct_pick(["adminAccountId"]),
      ),
    },
    input: Schemas_DisableOrganizationAdminAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const disassociateFromAdministratorAccountOperation = () =>
  ({
    name: "DisassociateFromAdministratorAccount",
    method: "POST",
    path: "/detector/:DetectorId/administrator/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateFromAdministratorAccountRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
    },
    input: Schemas_DisassociateFromAdministratorAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const disassociateFromMasterAccountOperation = () =>
  ({
    name: "DisassociateFromMasterAccount",
    method: "POST",
    path: "/detector/:DetectorId/master/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateFromMasterAccountRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
    },
    input: Schemas_DisassociateFromMasterAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const disassociateMembersOperation = () =>
  ({
    name: "DisassociateMembers",
    method: "POST",
    path: "/detector/:DetectorId/member/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateMembersRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_DisassociateMembersRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_DisassociateMembersRequest,
    output: Schemas_DisassociateMembersResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const enableOrganizationAdminAccountOperation = () =>
  ({
    name: "EnableOrganizationAdminAccount",
    method: "POST",
    path: "/admin/enable",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableOrganizationAdminAccountRequest.mapFields(
        FxStruct_pick(["adminAccountId"]),
      ),
    },
    input: Schemas_EnableOrganizationAdminAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getAdministratorAccountOperation = () =>
  ({
    name: "GetAdministratorAccount",
    method: "GET",
    path: "/detector/:DetectorId/administrator",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAdministratorAccountRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
    },
    input: Schemas_GetAdministratorAccountRequest,
    output: Schemas_GetAdministratorAccountResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getCoverageStatisticsOperation = () =>
  ({
    name: "GetCoverageStatistics",
    method: "POST",
    path: "/detector/:DetectorId/coverage/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCoverageStatisticsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_GetCoverageStatisticsRequest.mapFields(
        FxStruct_pick(["statisticsType", "filterCriteria"]),
      ),
    },
    input: Schemas_GetCoverageStatisticsRequest,
    output: Schemas_GetCoverageStatisticsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getCustomDetectionRuleOperation = () =>
  ({
    name: "GetCustomDetectionRule",
    method: "GET",
    path: "/custom-detection-rule/rule/:RuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCustomDetectionRuleRequest.mapFields(
        FxStruct_pick(["RuleId"]),
      ),
    },
    input: Schemas_GetCustomDetectionRuleRequest,
    output: Schemas_GetCustomDetectionRuleResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const getCustomDetectionRuleAssociationOperation = () =>
  ({
    name: "GetCustomDetectionRuleAssociation",
    method: "GET",
    path: "/custom-detection-rule/rule/:RuleId/association/:AssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCustomDetectionRuleAssociationRequest.mapFields(
        FxStruct_pick(["RuleId", "AssociationId"]),
      ),
    },
    input: Schemas_GetCustomDetectionRuleAssociationRequest,
    output: Schemas_GetCustomDetectionRuleAssociationResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const getCustomDetectionRuleOrgConfigurationOperation = () =>
  ({
    name: "GetCustomDetectionRuleOrgConfiguration",
    method: "GET",
    path: "/custom-detection-rule/org-configuration/:RuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCustomDetectionRuleOrgConfigurationRequest.mapFields(
        FxStruct_pick(["RuleId"]),
      ),
      query: Schemas_GetCustomDetectionRuleOrgConfigurationRequest.mapFields(
        FxStruct_pick(["Mode"]),
      ).pipe(
        FxSchema_encodeKeys({
          Mode: "mode",
        }),
      ),
    },
    input: Schemas_GetCustomDetectionRuleOrgConfigurationRequest,
    output: Schemas_GetCustomDetectionRuleOrgConfigurationResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const getDetectorOperation = () =>
  ({
    name: "GetDetector",
    method: "GET",
    path: "/detector/:DetectorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDetectorRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
    },
    input: Schemas_GetDetectorRequest,
    output: Schemas_GetDetectorResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getFilterOperation = () =>
  ({
    name: "GetFilter",
    method: "GET",
    path: "/detector/:DetectorId/filter/:FilterName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFilterRequest.mapFields(
        FxStruct_pick(["DetectorId", "FilterName"]),
      ),
    },
    input: Schemas_GetFilterRequest,
    output: Schemas_GetFilterResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getFindingsOperation = () =>
  ({
    name: "GetFindings",
    method: "POST",
    path: "/detector/:DetectorId/findings/get",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFindingsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_GetFindingsRequest.mapFields(
        FxStruct_pick(["sortCriteria", "findingIds"]),
      ),
    },
    input: Schemas_GetFindingsRequest,
    output: Schemas_GetFindingsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getFindingsStatisticsOperation = () =>
  ({
    name: "GetFindingsStatistics",
    method: "POST",
    path: "/detector/:DetectorId/findings/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFindingsStatisticsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_GetFindingsStatisticsRequest.mapFields(
        FxStruct_pick([
          "orderBy",
          "groupBy",
          "maxResults",
          "findingCriteria",
          "findingStatisticTypes",
        ]),
      ),
    },
    input: Schemas_GetFindingsStatisticsRequest,
    output: Schemas_GetFindingsStatisticsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getIPSetOperation = () =>
  ({
    name: "GetIPSet",
    method: "GET",
    path: "/detector/:DetectorId/ipset/:IpSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIPSetRequest.mapFields(
        FxStruct_pick(["IpSetId", "DetectorId"]),
      ),
    },
    input: Schemas_GetIPSetRequest,
    output: Schemas_GetIPSetResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getInvestigationOperation = () =>
  ({
    name: "GetInvestigation",
    method: "GET",
    path: "/detector/:DetectorId/investigation/:InvestigationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInvestigationRequest.mapFields(
        FxStruct_pick(["DetectorId", "InvestigationId"]),
      ),
    },
    input: Schemas_GetInvestigationRequest,
    output: Schemas_GetInvestigationResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const getInvitationsCountOperation = () =>
  ({
    name: "GetInvitationsCount",
    method: "GET",
    path: "/invitation/count",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetInvitationsCountRequest,
    output: Schemas_GetInvitationsCountResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getMalwareProtectionPlanOperation = () =>
  ({
    name: "GetMalwareProtectionPlan",
    method: "GET",
    path: "/malware-protection-plan/:MalwareProtectionPlanId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMalwareProtectionPlanRequest.mapFields(
        FxStruct_pick(["MalwareProtectionPlanId"]),
      ),
    },
    input: Schemas_GetMalwareProtectionPlanRequest,
    output: Schemas_GetMalwareProtectionPlanResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const getMalwareScanOperation = () =>
  ({
    name: "GetMalwareScan",
    method: "GET",
    path: "/malware-scan/:ScanId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMalwareScanRequest.mapFields(
        FxStruct_pick(["ScanId"]),
      ),
    },
    input: Schemas_GetMalwareScanRequest,
    output: Schemas_GetMalwareScanResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const getMalwareScanSettingsOperation = () =>
  ({
    name: "GetMalwareScanSettings",
    method: "GET",
    path: "/detector/:DetectorId/malware-scan-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMalwareScanSettingsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
    },
    input: Schemas_GetMalwareScanSettingsRequest,
    output: Schemas_GetMalwareScanSettingsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getMasterAccountOperation = () =>
  ({
    name: "GetMasterAccount",
    method: "GET",
    path: "/detector/:DetectorId/master",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMasterAccountRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
    },
    input: Schemas_GetMasterAccountRequest,
    output: Schemas_GetMasterAccountResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getMemberDetectorsOperation = () =>
  ({
    name: "GetMemberDetectors",
    method: "POST",
    path: "/detector/:DetectorId/member/detector/get",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMemberDetectorsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_GetMemberDetectorsRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_GetMemberDetectorsRequest,
    output: Schemas_GetMemberDetectorsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getMembersOperation = () =>
  ({
    name: "GetMembers",
    method: "POST",
    path: "/detector/:DetectorId/member/get",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMembersRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_GetMembersRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_GetMembersRequest,
    output: Schemas_GetMembersResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getOrganizationStatisticsOperation = () =>
  ({
    name: "GetOrganizationStatistics",
    method: "GET",
    path: "/organization/statistics",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetOrganizationStatisticsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getRemainingFreeTrialDaysOperation = () =>
  ({
    name: "GetRemainingFreeTrialDays",
    method: "POST",
    path: "/detector/:DetectorId/freeTrial/daysRemaining",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRemainingFreeTrialDaysRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_GetRemainingFreeTrialDaysRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_GetRemainingFreeTrialDaysRequest,
    output: Schemas_GetRemainingFreeTrialDaysResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getThreatEntitySetOperation = () =>
  ({
    name: "GetThreatEntitySet",
    method: "GET",
    path: "/detector/:DetectorId/threatentityset/:ThreatEntitySetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetThreatEntitySetRequest.mapFields(
        FxStruct_pick(["DetectorId", "ThreatEntitySetId"]),
      ),
    },
    input: Schemas_GetThreatEntitySetRequest,
    output: Schemas_GetThreatEntitySetResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getThreatIntelSetOperation = () =>
  ({
    name: "GetThreatIntelSet",
    method: "GET",
    path: "/detector/:DetectorId/threatintelset/:ThreatIntelSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetThreatIntelSetRequest.mapFields(
        FxStruct_pick(["DetectorId", "ThreatIntelSetId"]),
      ),
    },
    input: Schemas_GetThreatIntelSetRequest,
    output: Schemas_GetThreatIntelSetResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getTrustedEntitySetOperation = () =>
  ({
    name: "GetTrustedEntitySet",
    method: "GET",
    path: "/detector/:DetectorId/trustedentityset/:TrustedEntitySetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTrustedEntitySetRequest.mapFields(
        FxStruct_pick(["TrustedEntitySetId", "DetectorId"]),
      ),
    },
    input: Schemas_GetTrustedEntitySetRequest,
    output: Schemas_GetTrustedEntitySetResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const getUsageStatisticsOperation = () =>
  ({
    name: "GetUsageStatistics",
    method: "POST",
    path: "/detector/:DetectorId/usage/statistics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUsageStatisticsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_GetUsageStatisticsRequest.mapFields(
        FxStruct_pick([
          "usageStatisticsType",
          "nextToken",
          "usageCriteria",
          "maxResults",
          "unit",
        ]),
      ),
    },
    input: Schemas_GetUsageStatisticsRequest,
    output: Schemas_GetUsageStatisticsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const inviteMembersOperation = () =>
  ({
    name: "InviteMembers",
    method: "POST",
    path: "/detector/:DetectorId/member/invite",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_InviteMembersRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_InviteMembersRequest.mapFields(
        FxStruct_pick(["accountIds", "message", "disableEmailNotification"]),
      ),
    },
    input: Schemas_InviteMembersRequest,
    output: Schemas_InviteMembersResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listCoverageOperation = () =>
  ({
    name: "ListCoverage",
    method: "POST",
    path: "/detector/:DetectorId/coverage",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCoverageRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_ListCoverageRequest.mapFields(
        FxStruct_pick([
          "sortCriteria",
          "nextToken",
          "maxResults",
          "filterCriteria",
        ]),
      ),
    },
    input: Schemas_ListCoverageRequest,
    output: Schemas_ListCoverageResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listCustomDetectionRuleAssociationsOperation = () =>
  ({
    name: "ListCustomDetectionRuleAssociations",
    method: "GET",
    path: "/custom-detection-rule/association",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCustomDetectionRuleAssociationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "RuleId", "Mode"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          RuleId: "ruleId",
          Mode: "mode",
        }),
      ),
    },
    input: Schemas_ListCustomDetectionRuleAssociationsRequest,
    output: Schemas_ListCustomDetectionRuleAssociationsResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listCustomDetectionRuleOrgConfigurationsOperation = () =>
  ({
    name: "ListCustomDetectionRuleOrgConfigurations",
    method: "GET",
    path: "/custom-detection-rule/org-configuration",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCustomDetectionRuleOrgConfigurationsRequest.mapFields(
        FxStruct_pick(["Status", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListCustomDetectionRuleOrgConfigurationsRequest,
    output: Schemas_ListCustomDetectionRuleOrgConfigurationsResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listCustomDetectionRulesOperation = () =>
  ({
    name: "ListCustomDetectionRules",
    method: "POST",
    path: "/custom-detection-rule/rule",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCustomDetectionRulesRequest.mapFields(
        FxStruct_pick(["filters", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCustomDetectionRulesRequest,
    output: Schemas_ListCustomDetectionRulesResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listDetectorsOperation = () =>
  ({
    name: "ListDetectors",
    method: "GET",
    path: "/detector",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDetectorsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDetectorsRequest,
    output: Schemas_ListDetectorsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listFiltersOperation = () =>
  ({
    name: "ListFilters",
    method: "GET",
    path: "/detector/:DetectorId/filter",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFiltersRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      query: Schemas_ListFiltersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListFiltersRequest,
    output: Schemas_ListFiltersResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listFindingsOperation = () =>
  ({
    name: "ListFindings",
    method: "POST",
    path: "/detector/:DetectorId/findings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFindingsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_ListFindingsRequest.mapFields(
        FxStruct_pick([
          "sortCriteria",
          "nextToken",
          "maxResults",
          "findingCriteria",
        ]),
      ),
    },
    input: Schemas_ListFindingsRequest,
    output: Schemas_ListFindingsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listIPSetsOperation = () =>
  ({
    name: "ListIPSets",
    method: "GET",
    path: "/detector/:DetectorId/ipset",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIPSetsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      query: Schemas_ListIPSetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListIPSetsRequest,
    output: Schemas_ListIPSetsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listInvestigationsOperation = () =>
  ({
    name: "ListInvestigations",
    method: "POST",
    path: "/detector/:DetectorId/investigation/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListInvestigationsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_ListInvestigationsRequest.mapFields(
        FxStruct_pick(["sortCriteria", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListInvestigationsRequest,
    output: Schemas_ListInvestigationsResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listInvitationsOperation = () =>
  ({
    name: "ListInvitations",
    method: "GET",
    path: "/invitation",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInvitationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListInvitationsRequest,
    output: Schemas_ListInvitationsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listMalwareProtectionPlansOperation = () =>
  ({
    name: "ListMalwareProtectionPlans",
    method: "GET",
    path: "/malware-protection-plan",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMalwareProtectionPlansRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: Schemas_ListMalwareProtectionPlansRequest,
    output: Schemas_ListMalwareProtectionPlansResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listMalwareScansOperation = () =>
  ({
    name: "ListMalwareScans",
    method: "POST",
    path: "/malware-scan",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMalwareScansRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: Schemas_ListMalwareScansRequest.mapFields(
        FxStruct_pick(["sortCriteria", "filterCriteria"]),
      ),
    },
    input: Schemas_ListMalwareScansRequest,
    output: Schemas_ListMalwareScansResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listMembersOperation = () =>
  ({
    name: "ListMembers",
    method: "GET",
    path: "/detector/:DetectorId/member",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMembersRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      query: Schemas_ListMembersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "OnlyAssociated"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          OnlyAssociated: "onlyAssociated",
        }),
      ),
    },
    input: Schemas_ListMembersRequest,
    output: Schemas_ListMembersResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listOrganizationAdminAccountsOperation = () =>
  ({
    name: "ListOrganizationAdminAccounts",
    method: "GET",
    path: "/admin",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOrganizationAdminAccountsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListOrganizationAdminAccountsRequest,
    output: Schemas_ListOrganizationAdminAccountsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listPublishingDestinationsOperation = () =>
  ({
    name: "ListPublishingDestinations",
    method: "GET",
    path: "/detector/:DetectorId/publishingDestination",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPublishingDestinationsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      query: Schemas_ListPublishingDestinationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListPublishingDestinationsRequest,
    output: Schemas_ListPublishingDestinationsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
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
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listThreatEntitySetsOperation = () =>
  ({
    name: "ListThreatEntitySets",
    method: "GET",
    path: "/detector/:DetectorId/threatentityset",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListThreatEntitySetsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      query: Schemas_ListThreatEntitySetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListThreatEntitySetsRequest,
    output: Schemas_ListThreatEntitySetsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listThreatIntelSetsOperation = () =>
  ({
    name: "ListThreatIntelSets",
    method: "GET",
    path: "/detector/:DetectorId/threatintelset",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListThreatIntelSetsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      query: Schemas_ListThreatIntelSetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListThreatIntelSetsRequest,
    output: Schemas_ListThreatIntelSetsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listTrustedEntitySetsOperation = () =>
  ({
    name: "ListTrustedEntitySets",
    method: "GET",
    path: "/detector/:DetectorId/trustedentityset",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTrustedEntitySetsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      query: Schemas_ListTrustedEntitySetsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListTrustedEntitySetsRequest,
    output: Schemas_ListTrustedEntitySetsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const sendObjectMalwareScanOperation = () =>
  ({
    name: "SendObjectMalwareScan",
    method: "POST",
    path: "/object-malware-scan/send",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SendObjectMalwareScanRequest.mapFields(
        FxStruct_pick(["s3Object"]),
      ),
    },
    input: Schemas_SendObjectMalwareScanRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const startMalwareScanOperation = () =>
  ({
    name: "StartMalwareScan",
    method: "POST",
    path: "/malware-scan/start",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartMalwareScanRequest.mapFields(
        FxStruct_pick(["resourceArn", "scanConfiguration", "clientToken"]),
      ),
    },
    input: Schemas_StartMalwareScanRequest,
    output: Schemas_StartMalwareScanResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorConflictException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const startMonitoringMembersOperation = () =>
  ({
    name: "StartMonitoringMembers",
    method: "POST",
    path: "/detector/:DetectorId/member/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartMonitoringMembersRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_StartMonitoringMembersRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_StartMonitoringMembersRequest,
    output: Schemas_StartMonitoringMembersResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const stopMonitoringMembersOperation = () =>
  ({
    name: "StopMonitoringMembers",
    method: "POST",
    path: "/detector/:DetectorId/member/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopMonitoringMembersRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_StopMonitoringMembersRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_StopMonitoringMembersRequest,
    output: Schemas_StopMonitoringMembersResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const unarchiveFindingsOperation = () =>
  ({
    name: "UnarchiveFindings",
    method: "POST",
    path: "/detector/:DetectorId/findings/unarchive",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UnarchiveFindingsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_UnarchiveFindingsRequest.mapFields(
        FxStruct_pick(["findingIds"]),
      ),
    },
    input: Schemas_UnarchiveFindingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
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
    output: HttpApiSchema_Empty(204),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateCustomDetectionRuleAssociationOperation = () =>
  ({
    name: "UpdateCustomDetectionRuleAssociation",
    method: "PUT",
    path: "/custom-detection-rule/rule/:RuleId/association/:AssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCustomDetectionRuleAssociationRequest.mapFields(
        FxStruct_pick(["RuleId", "AssociationId"]),
      ),
      payload: Schemas_UpdateCustomDetectionRuleAssociationRequest.mapFields(
        FxStruct_pick(["mode"]),
      ),
    },
    input: Schemas_UpdateCustomDetectionRuleAssociationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorConflictException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const updateCustomDetectionRuleOrgConfigurationOperation = () =>
  ({
    name: "UpdateCustomDetectionRuleOrgConfiguration",
    method: "PUT",
    path: "/custom-detection-rule/org-configuration/:RuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_UpdateCustomDetectionRuleOrgConfigurationRequest.mapFields(
          FxStruct_pick(["RuleId"]),
        ),
      payload:
        Schemas_UpdateCustomDetectionRuleOrgConfigurationRequest.mapFields(
          FxStruct_pick(["excludeAccountIds", "mode", "includeAccountIds"]),
        ),
    },
    input: Schemas_UpdateCustomDetectionRuleOrgConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorConflictException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const updateDetectorOperation = () =>
  ({
    name: "UpdateDetector",
    method: "POST",
    path: "/detector/:DetectorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDetectorRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_UpdateDetectorRequest.mapFields(
        FxStruct_pick([
          "findingPublishingFrequency",
          "dataSources",
          "enable",
          "features",
        ]),
      ),
    },
    input: Schemas_UpdateDetectorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateFilterOperation = () =>
  ({
    name: "UpdateFilter",
    method: "POST",
    path: "/detector/:DetectorId/filter/:FilterName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFilterRequest.mapFields(
        FxStruct_pick(["DetectorId", "FilterName"]),
      ),
      payload: Schemas_UpdateFilterRequest.mapFields(
        FxStruct_pick(["action", "description", "findingCriteria", "rank"]),
      ),
    },
    input: Schemas_UpdateFilterRequest,
    output: Schemas_UpdateFilterResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateFindingsFeedbackOperation = () =>
  ({
    name: "UpdateFindingsFeedback",
    method: "POST",
    path: "/detector/:DetectorId/findings/feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFindingsFeedbackRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_UpdateFindingsFeedbackRequest.mapFields(
        FxStruct_pick(["feedback", "comments", "findingIds"]),
      ),
    },
    input: Schemas_UpdateFindingsFeedbackRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateIPSetOperation = () =>
  ({
    name: "UpdateIPSet",
    method: "POST",
    path: "/detector/:DetectorId/ipset/:IpSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateIPSetRequest.mapFields(
        FxStruct_pick(["IpSetId", "DetectorId"]),
      ),
      payload: Schemas_UpdateIPSetRequest.mapFields(
        FxStruct_pick(["activate", "expectedBucketOwner", "name", "location"]),
      ),
    },
    input: Schemas_UpdateIPSetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateMalwareProtectionPlanOperation = () =>
  ({
    name: "UpdateMalwareProtectionPlan",
    method: "PATCH",
    path: "/malware-protection-plan/:MalwareProtectionPlanId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMalwareProtectionPlanRequest.mapFields(
        FxStruct_pick(["MalwareProtectionPlanId"]),
      ),
      payload: Schemas_UpdateMalwareProtectionPlanRequest.mapFields(
        FxStruct_pick(["role", "protectedResource", "actions"]),
      ),
    },
    input: Schemas_UpdateMalwareProtectionPlanRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
    ],
  }) as const;

const updateMalwareScanSettingsOperation = () =>
  ({
    name: "UpdateMalwareScanSettings",
    method: "POST",
    path: "/detector/:DetectorId/malware-scan-settings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMalwareScanSettingsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_UpdateMalwareScanSettingsRequest.mapFields(
        FxStruct_pick(["scanResourceCriteria", "ebsSnapshotPreservation"]),
      ),
    },
    input: Schemas_UpdateMalwareScanSettingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateMemberDetectorsOperation = () =>
  ({
    name: "UpdateMemberDetectors",
    method: "POST",
    path: "/detector/:DetectorId/member/detector/update",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMemberDetectorsRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_UpdateMemberDetectorsRequest.mapFields(
        FxStruct_pick(["dataSources", "accountIds", "features"]),
      ),
    },
    input: Schemas_UpdateMemberDetectorsRequest,
    output: Schemas_UpdateMemberDetectorsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateOrganizationConfigurationOperation = () =>
  ({
    name: "UpdateOrganizationConfiguration",
    method: "POST",
    path: "/detector/:DetectorId/admin",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateOrganizationConfigurationRequest.mapFields(
        FxStruct_pick(["DetectorId"]),
      ),
      payload: Schemas_UpdateOrganizationConfigurationRequest.mapFields(
        FxStruct_pick([
          "autoEnable",
          "dataSources",
          "autoEnableOrganizationMembers",
          "features",
        ]),
      ),
    },
    input: Schemas_UpdateOrganizationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updatePublishingDestinationOperation = () =>
  ({
    name: "UpdatePublishingDestination",
    method: "POST",
    path: "/detector/:DetectorId/publishingDestination/:DestinationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePublishingDestinationRequest.mapFields(
        FxStruct_pick(["DetectorId", "DestinationId"]),
      ),
      payload: Schemas_UpdatePublishingDestinationRequest.mapFields(
        FxStruct_pick(["destinationProperties"]),
      ),
    },
    input: Schemas_UpdatePublishingDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateThreatEntitySetOperation = () =>
  ({
    name: "UpdateThreatEntitySet",
    method: "POST",
    path: "/detector/:DetectorId/threatentityset/:ThreatEntitySetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateThreatEntitySetRequest.mapFields(
        FxStruct_pick(["DetectorId", "ThreatEntitySetId"]),
      ),
      payload: Schemas_UpdateThreatEntitySetRequest.mapFields(
        FxStruct_pick(["activate", "expectedBucketOwner", "name", "location"]),
      ),
    },
    input: Schemas_UpdateThreatEntitySetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateThreatIntelSetOperation = () =>
  ({
    name: "UpdateThreatIntelSet",
    method: "POST",
    path: "/detector/:DetectorId/threatintelset/:ThreatIntelSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateThreatIntelSetRequest.mapFields(
        FxStruct_pick(["DetectorId", "ThreatIntelSetId"]),
      ),
      payload: Schemas_UpdateThreatIntelSetRequest.mapFields(
        FxStruct_pick(["activate", "expectedBucketOwner", "name", "location"]),
      ),
    },
    input: Schemas_UpdateThreatIntelSetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const updateTrustedEntitySetOperation = () =>
  ({
    name: "UpdateTrustedEntitySet",
    method: "POST",
    path: "/detector/:DetectorId/trustedentityset/:TrustedEntitySetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTrustedEntitySetRequest.mapFields(
        FxStruct_pick(["TrustedEntitySetId", "DetectorId"]),
      ),
      payload: Schemas_UpdateTrustedEntitySetRequest.mapFields(
        FxStruct_pick(["activate", "expectedBucketOwner", "name", "location"]),
      ),
    },
    input: Schemas_UpdateTrustedEntitySetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

/** Accepts the invitation to be a member account and get monitored by a GuardDuty administrator account that sent the invitation. Success means AWS accepted the request. */
export const makeAcceptAdministratorInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      acceptAdministratorInvitationOperation(),
    ),
  );

/** Accepts the invitation to be monitored by a GuardDuty administrator account. Success means AWS accepted the request. */
export const makeAcceptInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(acceptInvitationOperation()),
  );

/** Archives GuardDuty findings that are specified by the list of finding IDs. Success means AWS accepted the request. */
export const makeArchiveFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(archiveFindingsOperation()),
  );

/** Enables a custom detection rule for your account by creating an association. You specify the rule and the mode in which it operates. */
export const makeCreateCustomDetectionRuleAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      createCustomDetectionRuleAssociationOperation(),
    ),
  );

/** Creates an organization-level configuration that enables a custom detection rule across your organization. This operation is available only to the delegated administrator account. Success means AWS accepted the request. */
export const makeCreateCustomDetectionRuleOrgConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      createCustomDetectionRuleOrgConfigurationOperation(),
    ),
  );

/** Creates a single GuardDuty detector. A detector is a resource that represents the GuardDuty service. To start using GuardDuty, you must create a detector in each Region where you enable the service. You can have only one detector per account per Region. All data sources are enabled in a new detector by default. */
export const makeCreateDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createDetectorOperation()),
  );

/** Creates a filter using the specified finding criteria. The maximum number of saved filters per Amazon Web Services account per Region is 100. For more information, see Quotas for GuardDuty. */
export const makeCreateFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createFilterOperation()),
  );

/** Creates a new IPSet, which is called a trusted IP list in the console user interface. An IPSet is a list of IP addresses that are trusted for secure communication with Amazon Web Services infrastructure and applications. GuardDuty doesn't generate findings for IP addresses that are included in IPSets. Only users from the administrator account can use this operation. */
export const makeCreateIPSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createIPSetOperation()),
  );

/** This API is currently available as a preview. During the preview, you can initiate up to 10 investigations per account per day, with a total limit of 100 investigations per account. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). */
export const makeCreateInvestigation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createInvestigationOperation()),
  );

/** Creates a new Malware Protection plan for the protected resource. */
export const makeCreateMalwareProtectionPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createMalwareProtectionPlanOperation()),
  );

/** Creates member accounts of the current Amazon Web Services account by specifying a list of Amazon Web Services account IDs. This step is a prerequisite for managing the associated member accounts either by invitation or through an organization. */
export const makeCreateMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createMembersOperation()),
  );

/** Creates a publishing destination where you can export your GuardDuty findings. Before you start exporting the findings, the destination resource must exist. */
export const makeCreatePublishingDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createPublishingDestinationOperation()),
  );

/** Generates sample findings of types specified by the list of finding types. If 'NULL' is specified for findingTypes, the API generates sample findings of all supported finding types. Success means AWS accepted the request. */
export const makeCreateSampleFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createSampleFindingsOperation()),
  );

/** Creates a new threat entity set. In a threat entity set, you can provide known malicious threat entities for your Amazon Web Services environment. GuardDuty generates findings based on the entries in the threat entity sets. Only users of the administrator account can manage entity sets, which automatically apply to member accounts. */
export const makeCreateThreatEntitySet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createThreatEntitySetOperation()),
  );

/** Creates a new ThreatIntelSet. ThreatIntelSets consist of known malicious IP addresses. GuardDuty generates findings based on ThreatIntelSets. Only users of the administrator account can use this operation. */
export const makeCreateThreatIntelSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createThreatIntelSetOperation()),
  );

/** Creates a new trusted entity set. In the trusted entity set, you can provide IP addresses and domains that you believe are secure for communication in your Amazon Web Services environment. GuardDuty will not generate findings for the entries that are specified in a trusted entity set. At any given time, you can have only one trusted entity set. */
export const makeCreateTrustedEntitySet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createTrustedEntitySetOperation()),
  );

/** Declines invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs. */
export const makeDeclineInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(declineInvitationsOperation()),
  );

/** Disables a custom detection rule by deleting its association. This operation is idempotent. Success means AWS accepted the request. */
export const makeDeleteCustomDetectionRuleAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      deleteCustomDetectionRuleAssociationOperation(),
    ),
  );

/** Deletes the organization-level configuration for a custom detection rule. This operation is available only to the delegated administrator account. Success means AWS accepted the request. */
export const makeDeleteCustomDetectionRuleOrgConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      deleteCustomDetectionRuleOrgConfigurationOperation(),
    ),
  );

/** Deletes an Amazon GuardDuty detector that is specified by the detector ID. Success means AWS accepted the request. */
export const makeDeleteDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteDetectorOperation()),
  );

/** Deletes the filter specified by the filter name. Success means AWS accepted the request. */
export const makeDeleteFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteFilterOperation()),
  );

/** Deletes the IPSet specified by the ipSetId. IPSets are called trusted IP lists in the console user interface. Success means AWS accepted the request. */
export const makeDeleteIPSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteIPSetOperation()),
  );

/** Deletes invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs. */
export const makeDeleteInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteInvitationsOperation()),
  );

/** Deletes the Malware Protection plan ID associated with the Malware Protection plan resource. Use this API only when you no longer want to protect the resource associated with this Malware Protection plan ID. Success means AWS accepted the request. */
export const makeDeleteMalwareProtectionPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteMalwareProtectionPlanOperation()),
  );

/** Deletes GuardDuty member accounts (to the current GuardDuty administrator account) specified by the account IDs. */
export const makeDeleteMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteMembersOperation()),
  );

/** Deletes the publishing definition with the specified destinationId. Success means AWS accepted the request. */
export const makeDeletePublishingDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deletePublishingDestinationOperation()),
  );

/** Deletes the threat entity set that is associated with the specified threatEntitySetId. Success means AWS accepted the request. */
export const makeDeleteThreatEntitySet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteThreatEntitySetOperation()),
  );

/** Deletes the ThreatIntelSet specified by the ThreatIntelSet ID. Success means AWS accepted the request. */
export const makeDeleteThreatIntelSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteThreatIntelSetOperation()),
  );

/** Deletes the trusted entity set that is associated with the specified trustedEntitySetId. Success means AWS accepted the request. */
export const makeDeleteTrustedEntitySet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteTrustedEntitySetOperation()),
  );

/** Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all the member accounts. This call returns one page. Use describeMalwareScansPages to read subsequent pages. */
export const makeDescribeMalwareScans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(describeMalwareScansOperation()),
  );

/** Returns information about the account selected as the delegated administrator for GuardDuty. This call returns one page. Use describeOrganizationConfigurationPages to read subsequent pages. */
export const makeDescribeOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      describeOrganizationConfigurationOperation(),
    ),
  );

/** Returns information about the publishing destination specified by the provided destinationId. */
export const makeDescribePublishingDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      describePublishingDestinationOperation(),
    ),
  );

/** Removes the existing GuardDuty delegated administrator of the organization. Only the organization's management account can run this API operation. Success means AWS accepted the request. */
export const makeDisableOrganizationAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      disableOrganizationAdminAccountOperation(),
    ),
  );

/** Disassociates the current GuardDuty member account from its administrator account. Success means AWS accepted the request. */
export const makeDisassociateFromAdministratorAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      disassociateFromAdministratorAccountOperation(),
    ),
  );

/** Disassociates the current GuardDuty member account from its administrator account. Success means AWS accepted the request. */
export const makeDisassociateFromMasterAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      disassociateFromMasterAccountOperation(),
    ),
  );

/** Disassociates GuardDuty member accounts (from the current administrator account) specified by the account IDs. */
export const makeDisassociateMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(disassociateMembersOperation()),
  );

/** Designates an Amazon Web Services account within the organization as your GuardDuty delegated administrator. Only the organization's management account can run this API operation. Success means AWS accepted the request. */
export const makeEnableOrganizationAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      enableOrganizationAdminAccountOperation(),
    ),
  );

/** Provides the details of the GuardDuty administrator account associated with the current GuardDuty member account. */
export const makeGetAdministratorAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getAdministratorAccountOperation()),
  );

/** Retrieves aggregated statistics for your account. If you are a GuardDuty administrator, you can retrieve the statistics for all the resources associated with the active member accounts in your organization who have enabled Runtime Monitoring and have the GuardDuty security agent running on their resources. */
export const makeGetCoverageStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getCoverageStatisticsOperation()),
  );

/** Returns details for a custom detection rule in GuardDuty, including its detection logic. */
export const makeGetCustomDetectionRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getCustomDetectionRuleOperation()),
  );

/** Returns details for a custom detection rule association. */
export const makeGetCustomDetectionRuleAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      getCustomDetectionRuleAssociationOperation(),
    ),
  );

/** Returns the organization-level configuration for a custom detection rule. */
export const makeGetCustomDetectionRuleOrgConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      getCustomDetectionRuleOrgConfigurationOperation(),
    ),
  );

/** Retrieves a GuardDuty detector specified by the detectorId. */
export const makeGetDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getDetectorOperation()),
  );

/** Returns the details of the filter specified by the filter name. */
export const makeGetFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getFilterOperation()),
  );

/** Describes Amazon GuardDuty findings specified by finding IDs. */
export const makeGetFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getFindingsOperation()),
  );

/** Lists GuardDuty findings statistics for the specified detector ID. */
export const makeGetFindingsStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getFindingsStatisticsOperation()),
  );

/** Retrieves the IPSet specified by the ipSetId. */
export const makeGetIPSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getIPSetOperation()),
  );

/** This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). */
export const makeGetInvestigation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getInvestigationOperation()),
  );

/** Returns the count of all GuardDuty membership invitations that were sent to the current member account except the currently accepted invitation. */
export const makeGetInvitationsCount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getInvitationsCountOperation()),
  );

/** Retrieves the Malware Protection plan details associated with a Malware Protection plan ID. */
export const makeGetMalwareProtectionPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMalwareProtectionPlanOperation()),
  );

/** Retrieves the detailed information for a specific malware scan. Each member account can view the malware scan details for their own account. An administrator can view malware scan details for all accounts in the organization. */
export const makeGetMalwareScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMalwareScanOperation()),
  );

/** Returns the details of the malware scan settings. */
export const makeGetMalwareScanSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMalwareScanSettingsOperation()),
  );

/** Provides the details for the GuardDuty administrator account associated with the current GuardDuty member account. */
export const makeGetMasterAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMasterAccountOperation()),
  );

/** Describes which data sources are enabled for the member account's detector. */
export const makeGetMemberDetectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMemberDetectorsOperation()),
  );

/** Retrieves GuardDuty member accounts (of the current GuardDuty administrator account) specified by the account IDs. */
export const makeGetMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMembersOperation()),
  );

/** Retrieves how many active member accounts have each feature enabled within GuardDuty. Only a delegated GuardDuty administrator of an organization can run this API. */
export const makeGetOrganizationStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getOrganizationStatisticsOperation()),
  );

/** Provides the number of days left for each data source used in the free trial period. */
export const makeGetRemainingFreeTrialDays = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getRemainingFreeTrialDaysOperation()),
  );

/** Retrieves the threat entity set associated with the specified threatEntitySetId. */
export const makeGetThreatEntitySet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getThreatEntitySetOperation()),
  );

/** Retrieves the ThreatIntelSet that is specified by the ThreatIntelSet ID. */
export const makeGetThreatIntelSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getThreatIntelSetOperation()),
  );

/** Retrieves the trusted entity set associated with the specified trustedEntitySetId. */
export const makeGetTrustedEntitySet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getTrustedEntitySetOperation()),
  );

/** Lists Amazon GuardDuty usage statistics over the last 30 days for the specified detector ID. For newly enabled detectors or data sources, the cost returned will include only the usage so far under 30 days. This may differ from the cost metrics in the console, which project usage over 30 days to provide a monthly cost estimate. For more information, see Understanding How Usage Costs are Calculated. This call returns one page. Use getUsageStatisticsPages to read subsequent pages. */
export const makeGetUsageStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getUsageStatisticsOperation()),
  );

/** Invites Amazon Web Services accounts to become members of an organization administered by the Amazon Web Services account that invokes this API. If you are using Amazon Web Services Organizations to manage your GuardDuty environment, this step is not needed. For more information, see Managing accounts with organizations. */
export const makeInviteMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(inviteMembersOperation()),
  );

/** Lists coverage details for your GuardDuty account. If you're a GuardDuty administrator, you can retrieve all resources associated with the active member accounts in your organization. This call returns one page. Use listCoveragePages to read subsequent pages. */
export const makeListCoverage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listCoverageOperation()),
  );

/** Returns all custom detection rule associations for your account. You can filter by rule ID and mode. This call returns one page. Use listCustomDetectionRuleAssociationsPages to read subsequent pages. */
export const makeListCustomDetectionRuleAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      listCustomDetectionRuleAssociationsOperation(),
    ),
  );

/** Returns all organization-level configurations for custom detection rules. You can filter the results by status. This call returns one page. Use listCustomDetectionRuleOrgConfigurationsPages to read subsequent pages. */
export const makeListCustomDetectionRuleOrgConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      listCustomDetectionRuleOrgConfigurationsOperation(),
    ),
  );

/** Returns all available custom detection rules in GuardDuty. You can filter the results by data source, severity, tactic, technique, and service. This call returns one page. Use listCustomDetectionRulesPages to read subsequent pages. */
export const makeListCustomDetectionRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listCustomDetectionRulesOperation()),
  );

/** Lists detectorIds of all the existing Amazon GuardDuty detector resources. This call returns one page. Use listDetectorsPages to read subsequent pages. */
export const makeListDetectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listDetectorsOperation()),
  );

/** Returns a paginated list of the current filters. This call returns one page. Use listFiltersPages to read subsequent pages. */
export const makeListFilters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listFiltersOperation()),
  );

/** Lists GuardDuty findings for the specified detector ID. This call returns one page. Use listFindingsPages to read subsequent pages. */
export const makeListFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listFindingsOperation()),
  );

/** Lists the IPSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the IPSets returned are the IPSets from the associated administrator account. This call returns one page. Use listIPSetsPages to read subsequent pages. */
export const makeListIPSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listIPSetsOperation()),
  );

/** This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). This call returns one page. Use listInvestigationsPages to read subsequent pages. */
export const makeListInvestigations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listInvestigationsOperation()),
  );

/** Lists all GuardDuty membership invitations that were sent to the current Amazon Web Services account. This call returns one page. Use listInvitationsPages to read subsequent pages. */
export const makeListInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listInvitationsOperation()),
  );

/** Lists the Malware Protection plan IDs associated with the protected resources in your Amazon Web Services account. */
export const makeListMalwareProtectionPlans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listMalwareProtectionPlansOperation()),
  );

/** Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all of its members' accounts. This call returns one page. Use listMalwareScansPages to read subsequent pages. */
export const makeListMalwareScans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listMalwareScansOperation()),
  );

/** Lists details about all member accounts for the current GuardDuty administrator account. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listMembersOperation()),
  );

/** Lists the accounts designated as GuardDuty delegated administrators. Only the organization's management account can run this API operation. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
export const makeListOrganizationAdminAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      listOrganizationAdminAccountsOperation(),
    ),
  );

/** Returns a list of publishing destinations associated with the specified detectorId. This call returns one page. Use listPublishingDestinationsPages to read subsequent pages. */
export const makeListPublishingDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listPublishingDestinationsOperation()),
  );

/** Lists tags for a resource. Tagging is currently supported for detectors, finding filters, IP sets, threat intel sets, and publishing destination, with a limit of 50 tags per resource. When invoked, this operation returns all assigned tags for a given resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listTagsForResourceOperation()),
  );

/** Lists the threat entity sets associated with the specified GuardDuty detector ID. If you use this operation from a member account, the threat entity sets that are returned as a response, belong to the administrator account. This call returns one page. Use listThreatEntitySetsPages to read subsequent pages. */
export const makeListThreatEntitySets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listThreatEntitySetsOperation()),
  );

/** Lists the ThreatIntelSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the ThreatIntelSets associated with the administrator account are returned. This call returns one page. Use listThreatIntelSetsPages to read subsequent pages. */
export const makeListThreatIntelSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listThreatIntelSetsOperation()),
  );

/** Lists the trusted entity sets associated with the specified GuardDuty detector ID. If you use this operation from a member account, the trusted entity sets that are returned as a response, belong to the administrator account. This call returns one page. Use listTrustedEntitySetsPages to read subsequent pages. */
export const makeListTrustedEntitySets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listTrustedEntitySetsOperation()),
  );

/** Initiates a malware scan for a specific S3 object. This API allows you to perform on-demand malware scanning of individual objects in S3 buckets that have Malware Protection for S3 enabled. Success means AWS accepted the request. */
export const makeSendObjectMalwareScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(sendObjectMalwareScanOperation()),
  );

/** Initiates the malware scan. Invoking this API will automatically create the Service-linked role in the corresponding account if the resourceArn belongs to an EC2 instance. */
export const makeStartMalwareScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(startMalwareScanOperation()),
  );

/** Turns on GuardDuty monitoring of the specified member accounts. Use this operation to restart monitoring of accounts that you stopped monitoring with the StopMonitoringMembers operation. */
export const makeStartMonitoringMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(startMonitoringMembersOperation()),
  );

/** Stops GuardDuty monitoring for the specified member accounts. Use the StartMonitoringMembers operation to restart monitoring for those accounts. */
export const makeStopMonitoringMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(stopMonitoringMembersOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(tagResourceOperation()),
  );

/** Unarchives GuardDuty findings specified by the findingIds. Success means AWS accepted the request. */
export const makeUnarchiveFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(unarchiveFindingsOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(untagResourceOperation()),
  );

/** Updates the mode of an existing custom detection rule association. Success means AWS accepted the request. */
export const makeUpdateCustomDetectionRuleAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      updateCustomDetectionRuleAssociationOperation(),
    ),
  );

/** Updates the organization-level configuration for a custom detection rule, including the mode and include/exclude account lists. Success means AWS accepted the request. */
export const makeUpdateCustomDetectionRuleOrgConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      updateCustomDetectionRuleOrgConfigurationOperation(),
    ),
  );

/** Updates the GuardDuty detector specified by the detector ID. Success means AWS accepted the request. */
export const makeUpdateDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateDetectorOperation()),
  );

/** Updates the filter specified by the filter name. */
export const makeUpdateFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateFilterOperation()),
  );

/** Marks the specified GuardDuty findings as useful or not useful. Success means AWS accepted the request. */
export const makeUpdateFindingsFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateFindingsFeedbackOperation()),
  );

/** Updates the IPSet specified by the IPSet ID. Success means AWS accepted the request. */
export const makeUpdateIPSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateIPSetOperation()),
  );

/** Updates an existing Malware Protection plan resource. Success means AWS accepted the request. */
export const makeUpdateMalwareProtectionPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateMalwareProtectionPlanOperation()),
  );

/** Updates the malware scan settings. Success means AWS accepted the request. */
export const makeUpdateMalwareScanSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateMalwareScanSettingsOperation()),
  );

/** Contains information on member accounts to be updated. */
export const makeUpdateMemberDetectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateMemberDetectorsOperation()),
  );

/** Configures the delegated administrator account with the provided values. You must provide a value for either autoEnableOrganizationMembers or autoEnable, but not both. Success means AWS accepted the request. */
export const makeUpdateOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      updateOrganizationConfigurationOperation(),
    ),
  );

/** Updates information about the publishing destination specified by the destinationId. Success means AWS accepted the request. */
export const makeUpdatePublishingDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updatePublishingDestinationOperation()),
  );

/** Updates the threat entity set associated with the specified threatEntitySetId. Success means AWS accepted the request. */
export const makeUpdateThreatEntitySet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateThreatEntitySetOperation()),
  );

/** Updates the ThreatIntelSet specified by the ThreatIntelSet ID. Success means AWS accepted the request. */
export const makeUpdateThreatIntelSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateThreatIntelSetOperation()),
  );

/** Updates the trusted entity set associated with the specified trustedEntitySetId. Success means AWS accepted the request. */
export const makeUpdateTrustedEntitySet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateTrustedEntitySetOperation()),
  );

/** The makeGuardDutyClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGuardDutyClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(guardDutyService);
    const bindOperationPages = aws.bindOperationPages(guardDutyService);
    const describeMalwareScansOperationDefinition =
      describeMalwareScansOperation();
    const describeOrganizationConfigurationOperationDefinition =
      describeOrganizationConfigurationOperation();
    const getUsageStatisticsOperationDefinition = getUsageStatisticsOperation();
    const listCoverageOperationDefinition = listCoverageOperation();
    const listCustomDetectionRuleAssociationsOperationDefinition =
      listCustomDetectionRuleAssociationsOperation();
    const listCustomDetectionRuleOrgConfigurationsOperationDefinition =
      listCustomDetectionRuleOrgConfigurationsOperation();
    const listCustomDetectionRulesOperationDefinition =
      listCustomDetectionRulesOperation();
    const listDetectorsOperationDefinition = listDetectorsOperation();
    const listFiltersOperationDefinition = listFiltersOperation();
    const listFindingsOperationDefinition = listFindingsOperation();
    const listIPSetsOperationDefinition = listIPSetsOperation();
    const listInvestigationsOperationDefinition = listInvestigationsOperation();
    const listInvitationsOperationDefinition = listInvitationsOperation();
    const listMalwareScansOperationDefinition = listMalwareScansOperation();
    const listMembersOperationDefinition = listMembersOperation();
    const listOrganizationAdminAccountsOperationDefinition =
      listOrganizationAdminAccountsOperation();
    const listPublishingDestinationsOperationDefinition =
      listPublishingDestinationsOperation();
    const listThreatEntitySetsOperationDefinition =
      listThreatEntitySetsOperation();
    const listThreatIntelSetsOperationDefinition =
      listThreatIntelSetsOperation();
    const listTrustedEntitySetsOperationDefinition =
      listTrustedEntitySetsOperation();
    return {
      /** Accepts the invitation to be a member account and get monitored by a GuardDuty administrator account that sent the invitation. Success means AWS accepted the request. */
      acceptAdministratorInvitation: bindOperation(
        acceptAdministratorInvitationOperation(),
      ),
      /** Accepts the invitation to be monitored by a GuardDuty administrator account. Success means AWS accepted the request. */
      acceptInvitation: bindOperation(acceptInvitationOperation()),
      /** Archives GuardDuty findings that are specified by the list of finding IDs. Success means AWS accepted the request. */
      archiveFindings: bindOperation(archiveFindingsOperation()),
      /** Enables a custom detection rule for your account by creating an association. You specify the rule and the mode in which it operates. */
      createCustomDetectionRuleAssociation: bindOperation(
        createCustomDetectionRuleAssociationOperation(),
      ),
      /** Creates an organization-level configuration that enables a custom detection rule across your organization. This operation is available only to the delegated administrator account. Success means AWS accepted the request. */
      createCustomDetectionRuleOrgConfiguration: bindOperation(
        createCustomDetectionRuleOrgConfigurationOperation(),
      ),
      /** Creates a single GuardDuty detector. A detector is a resource that represents the GuardDuty service. To start using GuardDuty, you must create a detector in each Region where you enable the service. You can have only one detector per account per Region. All data sources are enabled in a new detector by default. */
      createDetector: bindOperation(createDetectorOperation()),
      /** Creates a filter using the specified finding criteria. The maximum number of saved filters per Amazon Web Services account per Region is 100. For more information, see Quotas for GuardDuty. */
      createFilter: bindOperation(createFilterOperation()),
      /** Creates a new IPSet, which is called a trusted IP list in the console user interface. An IPSet is a list of IP addresses that are trusted for secure communication with Amazon Web Services infrastructure and applications. GuardDuty doesn't generate findings for IP addresses that are included in IPSets. Only users from the administrator account can use this operation. */
      createIPSet: bindOperation(createIPSetOperation()),
      /** This API is currently available as a preview. During the preview, you can initiate up to 10 investigations per account per day, with a total limit of 100 investigations per account. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). */
      createInvestigation: bindOperation(createInvestigationOperation()),
      /** Creates a new Malware Protection plan for the protected resource. */
      createMalwareProtectionPlan: bindOperation(
        createMalwareProtectionPlanOperation(),
      ),
      /** Creates member accounts of the current Amazon Web Services account by specifying a list of Amazon Web Services account IDs. This step is a prerequisite for managing the associated member accounts either by invitation or through an organization. */
      createMembers: bindOperation(createMembersOperation()),
      /** Creates a publishing destination where you can export your GuardDuty findings. Before you start exporting the findings, the destination resource must exist. */
      createPublishingDestination: bindOperation(
        createPublishingDestinationOperation(),
      ),
      /** Generates sample findings of types specified by the list of finding types. If 'NULL' is specified for findingTypes, the API generates sample findings of all supported finding types. Success means AWS accepted the request. */
      createSampleFindings: bindOperation(createSampleFindingsOperation()),
      /** Creates a new threat entity set. In a threat entity set, you can provide known malicious threat entities for your Amazon Web Services environment. GuardDuty generates findings based on the entries in the threat entity sets. Only users of the administrator account can manage entity sets, which automatically apply to member accounts. */
      createThreatEntitySet: bindOperation(createThreatEntitySetOperation()),
      /** Creates a new ThreatIntelSet. ThreatIntelSets consist of known malicious IP addresses. GuardDuty generates findings based on ThreatIntelSets. Only users of the administrator account can use this operation. */
      createThreatIntelSet: bindOperation(createThreatIntelSetOperation()),
      /** Creates a new trusted entity set. In the trusted entity set, you can provide IP addresses and domains that you believe are secure for communication in your Amazon Web Services environment. GuardDuty will not generate findings for the entries that are specified in a trusted entity set. At any given time, you can have only one trusted entity set. */
      createTrustedEntitySet: bindOperation(createTrustedEntitySetOperation()),
      /** Declines invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs. */
      declineInvitations: bindOperation(declineInvitationsOperation()),
      /** Disables a custom detection rule by deleting its association. This operation is idempotent. Success means AWS accepted the request. */
      deleteCustomDetectionRuleAssociation: bindOperation(
        deleteCustomDetectionRuleAssociationOperation(),
      ),
      /** Deletes the organization-level configuration for a custom detection rule. This operation is available only to the delegated administrator account. Success means AWS accepted the request. */
      deleteCustomDetectionRuleOrgConfiguration: bindOperation(
        deleteCustomDetectionRuleOrgConfigurationOperation(),
      ),
      /** Deletes an Amazon GuardDuty detector that is specified by the detector ID. Success means AWS accepted the request. */
      deleteDetector: bindOperation(deleteDetectorOperation()),
      /** Deletes the filter specified by the filter name. Success means AWS accepted the request. */
      deleteFilter: bindOperation(deleteFilterOperation()),
      /** Deletes the IPSet specified by the ipSetId. IPSets are called trusted IP lists in the console user interface. Success means AWS accepted the request. */
      deleteIPSet: bindOperation(deleteIPSetOperation()),
      /** Deletes invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs. */
      deleteInvitations: bindOperation(deleteInvitationsOperation()),
      /** Deletes the Malware Protection plan ID associated with the Malware Protection plan resource. Use this API only when you no longer want to protect the resource associated with this Malware Protection plan ID. Success means AWS accepted the request. */
      deleteMalwareProtectionPlan: bindOperation(
        deleteMalwareProtectionPlanOperation(),
      ),
      /** Deletes GuardDuty member accounts (to the current GuardDuty administrator account) specified by the account IDs. */
      deleteMembers: bindOperation(deleteMembersOperation()),
      /** Deletes the publishing definition with the specified destinationId. Success means AWS accepted the request. */
      deletePublishingDestination: bindOperation(
        deletePublishingDestinationOperation(),
      ),
      /** Deletes the threat entity set that is associated with the specified threatEntitySetId. Success means AWS accepted the request. */
      deleteThreatEntitySet: bindOperation(deleteThreatEntitySetOperation()),
      /** Deletes the ThreatIntelSet specified by the ThreatIntelSet ID. Success means AWS accepted the request. */
      deleteThreatIntelSet: bindOperation(deleteThreatIntelSetOperation()),
      /** Deletes the trusted entity set that is associated with the specified trustedEntitySetId. Success means AWS accepted the request. */
      deleteTrustedEntitySet: bindOperation(deleteTrustedEntitySetOperation()),
      /** Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all the member accounts. This call returns one page. Use describeMalwareScansPages to read subsequent pages. */
      describeMalwareScans: bindOperation(
        describeMalwareScansOperationDefinition,
      ),
      /** Returns information about the account selected as the delegated administrator for GuardDuty. This call returns one page. Use describeOrganizationConfigurationPages to read subsequent pages. */
      describeOrganizationConfiguration: bindOperation(
        describeOrganizationConfigurationOperationDefinition,
      ),
      /** Returns information about the publishing destination specified by the provided destinationId. */
      describePublishingDestination: bindOperation(
        describePublishingDestinationOperation(),
      ),
      /** Removes the existing GuardDuty delegated administrator of the organization. Only the organization's management account can run this API operation. Success means AWS accepted the request. */
      disableOrganizationAdminAccount: bindOperation(
        disableOrganizationAdminAccountOperation(),
      ),
      /** Disassociates the current GuardDuty member account from its administrator account. Success means AWS accepted the request. */
      disassociateFromAdministratorAccount: bindOperation(
        disassociateFromAdministratorAccountOperation(),
      ),
      /** Disassociates the current GuardDuty member account from its administrator account. Success means AWS accepted the request. */
      disassociateFromMasterAccount: bindOperation(
        disassociateFromMasterAccountOperation(),
      ),
      /** Disassociates GuardDuty member accounts (from the current administrator account) specified by the account IDs. */
      disassociateMembers: bindOperation(disassociateMembersOperation()),
      /** Designates an Amazon Web Services account within the organization as your GuardDuty delegated administrator. Only the organization's management account can run this API operation. Success means AWS accepted the request. */
      enableOrganizationAdminAccount: bindOperation(
        enableOrganizationAdminAccountOperation(),
      ),
      /** Provides the details of the GuardDuty administrator account associated with the current GuardDuty member account. */
      getAdministratorAccount: bindOperation(
        getAdministratorAccountOperation(),
      ),
      /** Retrieves aggregated statistics for your account. If you are a GuardDuty administrator, you can retrieve the statistics for all the resources associated with the active member accounts in your organization who have enabled Runtime Monitoring and have the GuardDuty security agent running on their resources. */
      getCoverageStatistics: bindOperation(getCoverageStatisticsOperation()),
      /** Returns details for a custom detection rule in GuardDuty, including its detection logic. */
      getCustomDetectionRule: bindOperation(getCustomDetectionRuleOperation()),
      /** Returns details for a custom detection rule association. */
      getCustomDetectionRuleAssociation: bindOperation(
        getCustomDetectionRuleAssociationOperation(),
      ),
      /** Returns the organization-level configuration for a custom detection rule. */
      getCustomDetectionRuleOrgConfiguration: bindOperation(
        getCustomDetectionRuleOrgConfigurationOperation(),
      ),
      /** Retrieves a GuardDuty detector specified by the detectorId. */
      getDetector: bindOperation(getDetectorOperation()),
      /** Returns the details of the filter specified by the filter name. */
      getFilter: bindOperation(getFilterOperation()),
      /** Describes Amazon GuardDuty findings specified by finding IDs. */
      getFindings: bindOperation(getFindingsOperation()),
      /** Lists GuardDuty findings statistics for the specified detector ID. */
      getFindingsStatistics: bindOperation(getFindingsStatisticsOperation()),
      /** Retrieves the IPSet specified by the ipSetId. */
      getIPSet: bindOperation(getIPSetOperation()),
      /** This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). */
      getInvestigation: bindOperation(getInvestigationOperation()),
      /** Returns the count of all GuardDuty membership invitations that were sent to the current member account except the currently accepted invitation. */
      getInvitationsCount: bindOperation(getInvitationsCountOperation()),
      /** Retrieves the Malware Protection plan details associated with a Malware Protection plan ID. */
      getMalwareProtectionPlan: bindOperation(
        getMalwareProtectionPlanOperation(),
      ),
      /** Retrieves the detailed information for a specific malware scan. Each member account can view the malware scan details for their own account. An administrator can view malware scan details for all accounts in the organization. */
      getMalwareScan: bindOperation(getMalwareScanOperation()),
      /** Returns the details of the malware scan settings. */
      getMalwareScanSettings: bindOperation(getMalwareScanSettingsOperation()),
      /** Provides the details for the GuardDuty administrator account associated with the current GuardDuty member account. */
      getMasterAccount: bindOperation(getMasterAccountOperation()),
      /** Describes which data sources are enabled for the member account's detector. */
      getMemberDetectors: bindOperation(getMemberDetectorsOperation()),
      /** Retrieves GuardDuty member accounts (of the current GuardDuty administrator account) specified by the account IDs. */
      getMembers: bindOperation(getMembersOperation()),
      /** Retrieves how many active member accounts have each feature enabled within GuardDuty. Only a delegated GuardDuty administrator of an organization can run this API. */
      getOrganizationStatistics: bindOperation(
        getOrganizationStatisticsOperation(),
      ),
      /** Provides the number of days left for each data source used in the free trial period. */
      getRemainingFreeTrialDays: bindOperation(
        getRemainingFreeTrialDaysOperation(),
      ),
      /** Retrieves the threat entity set associated with the specified threatEntitySetId. */
      getThreatEntitySet: bindOperation(getThreatEntitySetOperation()),
      /** Retrieves the ThreatIntelSet that is specified by the ThreatIntelSet ID. */
      getThreatIntelSet: bindOperation(getThreatIntelSetOperation()),
      /** Retrieves the trusted entity set associated with the specified trustedEntitySetId. */
      getTrustedEntitySet: bindOperation(getTrustedEntitySetOperation()),
      /** Lists Amazon GuardDuty usage statistics over the last 30 days for the specified detector ID. For newly enabled detectors or data sources, the cost returned will include only the usage so far under 30 days. This may differ from the cost metrics in the console, which project usage over 30 days to provide a monthly cost estimate. For more information, see Understanding How Usage Costs are Calculated. This call returns one page. Use getUsageStatisticsPages to read subsequent pages. */
      getUsageStatistics: bindOperation(getUsageStatisticsOperationDefinition),
      /** Invites Amazon Web Services accounts to become members of an organization administered by the Amazon Web Services account that invokes this API. If you are using Amazon Web Services Organizations to manage your GuardDuty environment, this step is not needed. For more information, see Managing accounts with organizations. */
      inviteMembers: bindOperation(inviteMembersOperation()),
      /** Lists coverage details for your GuardDuty account. If you're a GuardDuty administrator, you can retrieve all resources associated with the active member accounts in your organization. This call returns one page. Use listCoveragePages to read subsequent pages. */
      listCoverage: bindOperation(listCoverageOperationDefinition),
      /** Returns all custom detection rule associations for your account. You can filter by rule ID and mode. This call returns one page. Use listCustomDetectionRuleAssociationsPages to read subsequent pages. */
      listCustomDetectionRuleAssociations: bindOperation(
        listCustomDetectionRuleAssociationsOperationDefinition,
      ),
      /** Returns all organization-level configurations for custom detection rules. You can filter the results by status. This call returns one page. Use listCustomDetectionRuleOrgConfigurationsPages to read subsequent pages. */
      listCustomDetectionRuleOrgConfigurations: bindOperation(
        listCustomDetectionRuleOrgConfigurationsOperationDefinition,
      ),
      /** Returns all available custom detection rules in GuardDuty. You can filter the results by data source, severity, tactic, technique, and service. This call returns one page. Use listCustomDetectionRulesPages to read subsequent pages. */
      listCustomDetectionRules: bindOperation(
        listCustomDetectionRulesOperationDefinition,
      ),
      /** Lists detectorIds of all the existing Amazon GuardDuty detector resources. This call returns one page. Use listDetectorsPages to read subsequent pages. */
      listDetectors: bindOperation(listDetectorsOperationDefinition),
      /** Returns a paginated list of the current filters. This call returns one page. Use listFiltersPages to read subsequent pages. */
      listFilters: bindOperation(listFiltersOperationDefinition),
      /** Lists GuardDuty findings for the specified detector ID. This call returns one page. Use listFindingsPages to read subsequent pages. */
      listFindings: bindOperation(listFindingsOperationDefinition),
      /** Lists the IPSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the IPSets returned are the IPSets from the associated administrator account. This call returns one page. Use listIPSetsPages to read subsequent pages. */
      listIPSets: bindOperation(listIPSetsOperationDefinition),
      /** This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). This call returns one page. Use listInvestigationsPages to read subsequent pages. */
      listInvestigations: bindOperation(listInvestigationsOperationDefinition),
      /** Lists all GuardDuty membership invitations that were sent to the current Amazon Web Services account. This call returns one page. Use listInvitationsPages to read subsequent pages. */
      listInvitations: bindOperation(listInvitationsOperationDefinition),
      /** Lists the Malware Protection plan IDs associated with the protected resources in your Amazon Web Services account. */
      listMalwareProtectionPlans: bindOperation(
        listMalwareProtectionPlansOperation(),
      ),
      /** Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all of its members' accounts. This call returns one page. Use listMalwareScansPages to read subsequent pages. */
      listMalwareScans: bindOperation(listMalwareScansOperationDefinition),
      /** Lists details about all member accounts for the current GuardDuty administrator account. This call returns one page. Use listMembersPages to read subsequent pages. */
      listMembers: bindOperation(listMembersOperationDefinition),
      /** Lists the accounts designated as GuardDuty delegated administrators. Only the organization's management account can run this API operation. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
      listOrganizationAdminAccounts: bindOperation(
        listOrganizationAdminAccountsOperationDefinition,
      ),
      /** Returns a list of publishing destinations associated with the specified detectorId. This call returns one page. Use listPublishingDestinationsPages to read subsequent pages. */
      listPublishingDestinations: bindOperation(
        listPublishingDestinationsOperationDefinition,
      ),
      /** Lists tags for a resource. Tagging is currently supported for detectors, finding filters, IP sets, threat intel sets, and publishing destination, with a limit of 50 tags per resource. When invoked, this operation returns all assigned tags for a given resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the threat entity sets associated with the specified GuardDuty detector ID. If you use this operation from a member account, the threat entity sets that are returned as a response, belong to the administrator account. This call returns one page. Use listThreatEntitySetsPages to read subsequent pages. */
      listThreatEntitySets: bindOperation(
        listThreatEntitySetsOperationDefinition,
      ),
      /** Lists the ThreatIntelSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the ThreatIntelSets associated with the administrator account are returned. This call returns one page. Use listThreatIntelSetsPages to read subsequent pages. */
      listThreatIntelSets: bindOperation(
        listThreatIntelSetsOperationDefinition,
      ),
      /** Lists the trusted entity sets associated with the specified GuardDuty detector ID. If you use this operation from a member account, the trusted entity sets that are returned as a response, belong to the administrator account. This call returns one page. Use listTrustedEntitySetsPages to read subsequent pages. */
      listTrustedEntitySets: bindOperation(
        listTrustedEntitySetsOperationDefinition,
      ),
      /** Initiates a malware scan for a specific S3 object. This API allows you to perform on-demand malware scanning of individual objects in S3 buckets that have Malware Protection for S3 enabled. Success means AWS accepted the request. */
      sendObjectMalwareScan: bindOperation(sendObjectMalwareScanOperation()),
      /** Initiates the malware scan. Invoking this API will automatically create the Service-linked role in the corresponding account if the resourceArn belongs to an EC2 instance. */
      startMalwareScan: bindOperation(startMalwareScanOperation()),
      /** Turns on GuardDuty monitoring of the specified member accounts. Use this operation to restart monitoring of accounts that you stopped monitoring with the StopMonitoringMembers operation. */
      startMonitoringMembers: bindOperation(startMonitoringMembersOperation()),
      /** Stops GuardDuty monitoring for the specified member accounts. Use the StartMonitoringMembers operation to restart monitoring for those accounts. */
      stopMonitoringMembers: bindOperation(stopMonitoringMembersOperation()),
      /** Adds tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Unarchives GuardDuty findings specified by the findingIds. Success means AWS accepted the request. */
      unarchiveFindings: bindOperation(unarchiveFindingsOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the mode of an existing custom detection rule association. Success means AWS accepted the request. */
      updateCustomDetectionRuleAssociation: bindOperation(
        updateCustomDetectionRuleAssociationOperation(),
      ),
      /** Updates the organization-level configuration for a custom detection rule, including the mode and include/exclude account lists. Success means AWS accepted the request. */
      updateCustomDetectionRuleOrgConfiguration: bindOperation(
        updateCustomDetectionRuleOrgConfigurationOperation(),
      ),
      /** Updates the GuardDuty detector specified by the detector ID. Success means AWS accepted the request. */
      updateDetector: bindOperation(updateDetectorOperation()),
      /** Updates the filter specified by the filter name. */
      updateFilter: bindOperation(updateFilterOperation()),
      /** Marks the specified GuardDuty findings as useful or not useful. Success means AWS accepted the request. */
      updateFindingsFeedback: bindOperation(updateFindingsFeedbackOperation()),
      /** Updates the IPSet specified by the IPSet ID. Success means AWS accepted the request. */
      updateIPSet: bindOperation(updateIPSetOperation()),
      /** Updates an existing Malware Protection plan resource. Success means AWS accepted the request. */
      updateMalwareProtectionPlan: bindOperation(
        updateMalwareProtectionPlanOperation(),
      ),
      /** Updates the malware scan settings. Success means AWS accepted the request. */
      updateMalwareScanSettings: bindOperation(
        updateMalwareScanSettingsOperation(),
      ),
      /** Contains information on member accounts to be updated. */
      updateMemberDetectors: bindOperation(updateMemberDetectorsOperation()),
      /** Configures the delegated administrator account with the provided values. You must provide a value for either autoEnableOrganizationMembers or autoEnable, but not both. Success means AWS accepted the request. */
      updateOrganizationConfiguration: bindOperation(
        updateOrganizationConfigurationOperation(),
      ),
      /** Updates information about the publishing destination specified by the destinationId. Success means AWS accepted the request. */
      updatePublishingDestination: bindOperation(
        updatePublishingDestinationOperation(),
      ),
      /** Updates the threat entity set associated with the specified threatEntitySetId. Success means AWS accepted the request. */
      updateThreatEntitySet: bindOperation(updateThreatEntitySetOperation()),
      /** Updates the ThreatIntelSet specified by the ThreatIntelSet ID. Success means AWS accepted the request. */
      updateThreatIntelSet: bindOperation(updateThreatIntelSetOperation()),
      /** Updates the trusted entity set associated with the specified trustedEntitySetId. Success means AWS accepted the request. */
      updateTrustedEntitySet: bindOperation(updateTrustedEntitySetOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeMalwareScansPages: bindOperationPages(
        describeMalwareScansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeOrganizationConfigurationPages: bindOperationPages(
        describeOrganizationConfigurationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getUsageStatisticsPages: bindOperationPages(
        getUsageStatisticsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoveragePages: bindOperationPages(listCoverageOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomDetectionRuleAssociationsPages: bindOperationPages(
        listCustomDetectionRuleAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomDetectionRuleOrgConfigurationsPages: bindOperationPages(
        listCustomDetectionRuleOrgConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomDetectionRulesPages: bindOperationPages(
        listCustomDetectionRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDetectorsPages: bindOperationPages(listDetectorsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFiltersPages: bindOperationPages(listFiltersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingsPages: bindOperationPages(listFindingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIPSetsPages: bindOperationPages(listIPSetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvestigationsPages: bindOperationPages(
        listInvestigationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvitationsPages: bindOperationPages(
        listInvitationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMalwareScansPages: bindOperationPages(
        listMalwareScansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMembersPages: bindOperationPages(listMembersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationAdminAccountsPages: bindOperationPages(
        listOrganizationAdminAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPublishingDestinationsPages: bindOperationPages(
        listPublishingDestinationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listThreatEntitySetsPages: bindOperationPages(
        listThreatEntitySetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listThreatIntelSetsPages: bindOperationPages(
        listThreatIntelSetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrustedEntitySetsPages: bindOperationPages(
        listTrustedEntitySetsOperationDefinition,
      ),
    };
  },
);
