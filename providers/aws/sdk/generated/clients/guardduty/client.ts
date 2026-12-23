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
  ArchiveFindingsRequest,
  BadRequestException,
  ConflictException,
  CreateCustomDetectionRuleAssociationRequest,
  CreateCustomDetectionRuleAssociationResponseContent,
  CreateCustomDetectionRuleOrgConfigurationRequest,
  CreateDetectorRequest,
  CreateDetectorResponseContent,
  CreateFilterRequest,
  CreateFilterResponseContent,
  CreateInvestigationRequest,
  CreateInvestigationResponseContent,
  CreateIPSetRequest,
  CreateIPSetResponseContent,
  CreateMalwareProtectionPlanRequest,
  CreateMalwareProtectionPlanResponseContent,
  CreateMembersRequest,
  CreateMembersResponseContent,
  CreatePublishingDestinationRequest,
  CreatePublishingDestinationResponseContent,
  CreateSampleFindingsRequest,
  CreateThreatEntitySetRequest,
  CreateThreatEntitySetResponseContent,
  CreateThreatIntelSetRequest,
  CreateThreatIntelSetResponseContent,
  CreateTrustedEntitySetRequest,
  CreateTrustedEntitySetResponseContent,
  DeclineInvitationsRequest,
  DeclineInvitationsResponseContent,
  DeleteCustomDetectionRuleAssociationRequest,
  DeleteCustomDetectionRuleOrgConfigurationRequest,
  DeleteDetectorRequest,
  DeleteFilterRequest,
  DeleteInvitationsRequest,
  DeleteInvitationsResponseContent,
  DeleteIPSetRequest,
  DeleteMalwareProtectionPlanRequest,
  DeleteMembersRequest,
  DeleteMembersResponseContent,
  DeletePublishingDestinationRequest,
  DeleteThreatEntitySetRequest,
  DeleteThreatIntelSetRequest,
  DeleteTrustedEntitySetRequest,
  DescribeMalwareScansRequest,
  DescribeMalwareScansResponseContent,
  DescribeOrganizationConfigurationRequest,
  DescribeOrganizationConfigurationResponseContent,
  DescribePublishingDestinationRequest,
  DescribePublishingDestinationResponseContent,
  DisableOrganizationAdminAccountRequest,
  DisassociateFromAdministratorAccountRequest,
  DisassociateFromMasterAccountRequest,
  DisassociateMembersRequest,
  DisassociateMembersResponseContent,
  EnableOrganizationAdminAccountRequest,
  GetAdministratorAccountRequest,
  GetAdministratorAccountResponseContent,
  GetCoverageStatisticsRequest,
  GetCoverageStatisticsResponseContent,
  GetCustomDetectionRuleAssociationRequest,
  GetCustomDetectionRuleAssociationResponseContent,
  GetCustomDetectionRuleOrgConfigurationRequest,
  GetCustomDetectionRuleOrgConfigurationResponseContent,
  GetCustomDetectionRuleRequest,
  GetCustomDetectionRuleResponseContent,
  GetDetectorRequest,
  GetDetectorResponseContent,
  GetFilterRequest,
  GetFilterResponseContent,
  GetFindingsRequest,
  GetFindingsResponseContent,
  GetFindingsStatisticsRequest,
  GetFindingsStatisticsResponseContent,
  GetInvestigationRequest,
  GetInvestigationResponseContent,
  GetInvitationsCountRequest,
  GetInvitationsCountResponseContent,
  GetIPSetRequest,
  GetIPSetResponseContent,
  GetMalwareProtectionPlanRequest,
  GetMalwareProtectionPlanResponseContent,
  GetMalwareScanRequest,
  GetMalwareScanResponseContent,
  GetMalwareScanSettingsRequest,
  GetMalwareScanSettingsResponseContent,
  GetMasterAccountRequest,
  GetMasterAccountResponseContent,
  GetMemberDetectorsRequest,
  GetMemberDetectorsResponseContent,
  GetMembersRequest,
  GetMembersResponseContent,
  GetOrganizationStatisticsResponseContent,
  GetRemainingFreeTrialDaysRequest,
  GetRemainingFreeTrialDaysResponseContent,
  GetThreatEntitySetRequest,
  GetThreatEntitySetResponseContent,
  GetThreatIntelSetRequest,
  GetThreatIntelSetResponseContent,
  GetTrustedEntitySetRequest,
  GetTrustedEntitySetResponseContent,
  GetUsageStatisticsRequest,
  GetUsageStatisticsResponseContent,
  InternalServerErrorException,
  InviteMembersRequest,
  InviteMembersResponseContent,
  ListCoverageRequest,
  ListCoverageResponseContent,
  ListCustomDetectionRuleAssociationsRequest,
  ListCustomDetectionRuleAssociationsResponseContent,
  ListCustomDetectionRuleOrgConfigurationsRequest,
  ListCustomDetectionRuleOrgConfigurationsResponseContent,
  ListCustomDetectionRulesRequest,
  ListCustomDetectionRulesResponseContent,
  ListDetectorsRequest,
  ListDetectorsResponseContent,
  ListFiltersRequest,
  ListFiltersResponseContent,
  ListFindingsRequest,
  ListFindingsResponseContent,
  ListInvestigationRecordsRequest,
  ListInvestigationRecordsResponseContent,
  ListInvestigationsRequest,
  ListInvestigationsResponseContent,
  ListInvitationsRequest,
  ListInvitationsResponseContent,
  ListIPSetsRequest,
  ListIPSetsResponseContent,
  ListMalwareProtectionPlansRequest,
  ListMalwareProtectionPlansResponseContent,
  ListMalwareScansRequest,
  ListMalwareScansResponseContent,
  ListMembersRequest,
  ListMembersResponseContent,
  ListOrganizationAdminAccountsRequest,
  ListOrganizationAdminAccountsResponseContent,
  ListPublishingDestinationsRequest,
  ListPublishingDestinationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListThreatEntitySetsRequest,
  ListThreatEntitySetsResponseContent,
  ListThreatIntelSetsRequest,
  ListThreatIntelSetsResponseContent,
  ListTrustedEntitySetsRequest,
  ListTrustedEntitySetsResponseContent,
  ResourceNotFoundException,
  SendObjectMalwareScanRequest,
  StartMalwareScanRequest,
  StartMalwareScanResponseContent,
  StartMonitoringMembersRequest,
  StartMonitoringMembersResponseContent,
  StopMonitoringMembersRequest,
  StopMonitoringMembersResponseContent,
  TagResourceRequest,
  UnarchiveFindingsRequest,
  Unit,
  UntagResourceRequest,
  UpdateCustomDetectionRuleAssociationRequest,
  UpdateCustomDetectionRuleOrgConfigurationRequest,
  UpdateDetectorRequest,
  UpdateFilterRequest,
  UpdateFilterResponseContent,
  UpdateFindingsFeedbackRequest,
  UpdateIPSetRequest,
  UpdateMalwareProtectionPlanRequest,
  UpdateMalwareScanSettingsRequest,
  UpdateMemberDetectorsRequest,
  UpdateMemberDetectorsResponseContent,
  UpdateOrganizationConfigurationRequest,
  UpdatePublishingDestinationRequest,
  UpdateThreatEntitySetRequest,
  UpdateThreatIntelSetRequest,
  UpdateTrustedEntitySetRequest,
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
  schema: BadRequestException,
};

const guardDutyErrorInternalServerErrorException = {
  name: "InternalServerErrorException",
  retryable: null,
  schema: InternalServerErrorException,
};

const guardDutyErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const guardDutyErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const guardDutyErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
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
      params: AcceptAdministratorInvitationRequest.mapFields(
        pick(["DetectorId"]),
      ),
      payload: AcceptAdministratorInvitationRequest.mapFields(
        pick(["administratorId", "invitationId"]),
      ),
    },
    input: AcceptAdministratorInvitationRequest,
    output: Empty(200),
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
      params: AcceptInvitationRequest.mapFields(pick(["DetectorId"])),
      payload: AcceptInvitationRequest.mapFields(
        pick(["masterId", "invitationId"]),
      ),
    },
    input: AcceptInvitationRequest,
    output: Empty(200),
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
      params: ArchiveFindingsRequest.mapFields(pick(["DetectorId"])),
      payload: ArchiveFindingsRequest.mapFields(pick(["findingIds"])),
    },
    input: ArchiveFindingsRequest,
    output: Empty(200),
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
      payload: CreateCustomDetectionRuleAssociationRequest.mapFields(
        pick(["ruleId", "mode", "clientToken", "tags"]),
      ),
    },
    input: CreateCustomDetectionRuleAssociationRequest,
    output: CreateCustomDetectionRuleAssociationResponseContent,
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
      payload: CreateCustomDetectionRuleOrgConfigurationRequest.mapFields(
        pick([
          "excludeAccountIds",
          "ruleId",
          "mode",
          "includeAccountIds",
          "clientToken",
        ]),
      ),
    },
    input: CreateCustomDetectionRuleOrgConfigurationRequest,
    output: Empty(200),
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
      payload: CreateDetectorRequest.mapFields(
        pick([
          "findingPublishingFrequency",
          "dataSources",
          "enable",
          "features",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: CreateDetectorRequest,
    output: CreateDetectorResponseContent,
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
      params: CreateFilterRequest.mapFields(pick(["DetectorId"])),
      payload: CreateFilterRequest.mapFields(
        pick([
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
    input: CreateFilterRequest,
    output: CreateFilterResponseContent,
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
      params: CreateIPSetRequest.mapFields(pick(["DetectorId"])),
      payload: CreateIPSetRequest.mapFields(
        pick([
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
    input: CreateIPSetRequest,
    output: CreateIPSetResponseContent,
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
      params: CreateInvestigationRequest.mapFields(pick(["DetectorId"])),
      payload: CreateInvestigationRequest.mapFields(
        pick(["triggerPrompt", "clientToken"]),
      ),
    },
    input: CreateInvestigationRequest,
    output: CreateInvestigationResponseContent,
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
      payload: CreateMalwareProtectionPlanRequest.mapFields(
        pick(["role", "protectedResource", "actions", "clientToken", "tags"]),
      ),
    },
    input: CreateMalwareProtectionPlanRequest,
    output: CreateMalwareProtectionPlanResponseContent,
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
      params: CreateMembersRequest.mapFields(pick(["DetectorId"])),
      payload: CreateMembersRequest.mapFields(pick(["accountDetails"])),
    },
    input: CreateMembersRequest,
    output: CreateMembersResponseContent,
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
      params: CreatePublishingDestinationRequest.mapFields(
        pick(["DetectorId"]),
      ),
      payload: CreatePublishingDestinationRequest.mapFields(
        pick([
          "destinationProperties",
          "destinationType",
          "clientToken",
          "tags",
        ]),
      ),
    },
    input: CreatePublishingDestinationRequest,
    output: CreatePublishingDestinationResponseContent,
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
      params: CreateSampleFindingsRequest.mapFields(pick(["DetectorId"])),
      payload: CreateSampleFindingsRequest.mapFields(pick(["findingTypes"])),
    },
    input: CreateSampleFindingsRequest,
    output: Empty(200),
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
      params: CreateThreatEntitySetRequest.mapFields(pick(["DetectorId"])),
      payload: CreateThreatEntitySetRequest.mapFields(
        pick([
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
    input: CreateThreatEntitySetRequest,
    output: CreateThreatEntitySetResponseContent,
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
      params: CreateThreatIntelSetRequest.mapFields(pick(["DetectorId"])),
      payload: CreateThreatIntelSetRequest.mapFields(
        pick([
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
    input: CreateThreatIntelSetRequest,
    output: CreateThreatIntelSetResponseContent,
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
      params: CreateTrustedEntitySetRequest.mapFields(pick(["DetectorId"])),
      payload: CreateTrustedEntitySetRequest.mapFields(
        pick([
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
    input: CreateTrustedEntitySetRequest,
    output: CreateTrustedEntitySetResponseContent,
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
      payload: DeclineInvitationsRequest.mapFields(pick(["accountIds"])),
    },
    input: DeclineInvitationsRequest,
    output: DeclineInvitationsResponseContent,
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
      params: DeleteCustomDetectionRuleAssociationRequest.mapFields(
        pick(["RuleId", "AssociationId"]),
      ),
    },
    input: DeleteCustomDetectionRuleAssociationRequest,
    output: Empty(200),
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
      params: DeleteCustomDetectionRuleOrgConfigurationRequest.mapFields(
        pick(["RuleId"]),
      ),
      query: DeleteCustomDetectionRuleOrgConfigurationRequest.mapFields(
        pick(["Mode"]),
      ).pipe(
        encodeKeys({
          Mode: "mode",
        }),
      ),
    },
    input: DeleteCustomDetectionRuleOrgConfigurationRequest,
    output: Empty(200),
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
      params: DeleteDetectorRequest.mapFields(pick(["DetectorId"])),
    },
    input: DeleteDetectorRequest,
    output: Empty(200),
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
      params: DeleteFilterRequest.mapFields(pick(["DetectorId", "FilterName"])),
    },
    input: DeleteFilterRequest,
    output: Empty(200),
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
      params: DeleteIPSetRequest.mapFields(pick(["IpSetId", "DetectorId"])),
    },
    input: DeleteIPSetRequest,
    output: Empty(200),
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
      payload: DeleteInvitationsRequest.mapFields(pick(["accountIds"])),
    },
    input: DeleteInvitationsRequest,
    output: DeleteInvitationsResponseContent,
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
      params: DeleteMalwareProtectionPlanRequest.mapFields(
        pick(["MalwareProtectionPlanId"]),
      ),
    },
    input: DeleteMalwareProtectionPlanRequest,
    output: Empty(200),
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
      params: DeleteMembersRequest.mapFields(pick(["DetectorId"])),
      payload: DeleteMembersRequest.mapFields(pick(["accountIds"])),
    },
    input: DeleteMembersRequest,
    output: DeleteMembersResponseContent,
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
      params: DeletePublishingDestinationRequest.mapFields(
        pick(["DetectorId", "DestinationId"]),
      ),
    },
    input: DeletePublishingDestinationRequest,
    output: Empty(200),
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
      params: DeleteThreatEntitySetRequest.mapFields(
        pick(["DetectorId", "ThreatEntitySetId"]),
      ),
    },
    input: DeleteThreatEntitySetRequest,
    output: Empty(200),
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
      params: DeleteThreatIntelSetRequest.mapFields(
        pick(["DetectorId", "ThreatIntelSetId"]),
      ),
    },
    input: DeleteThreatIntelSetRequest,
    output: Empty(200),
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
      params: DeleteTrustedEntitySetRequest.mapFields(
        pick(["TrustedEntitySetId", "DetectorId"]),
      ),
    },
    input: DeleteTrustedEntitySetRequest,
    output: Empty(200),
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
      params: DescribeMalwareScansRequest.mapFields(pick(["DetectorId"])),
      payload: DescribeMalwareScansRequest.mapFields(
        pick(["sortCriteria", "nextToken", "maxResults", "filterCriteria"]),
      ),
    },
    input: DescribeMalwareScansRequest,
    output: DescribeMalwareScansResponseContent,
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
      params: DescribeOrganizationConfigurationRequest.mapFields(
        pick(["DetectorId"]),
      ),
      query: DescribeOrganizationConfigurationRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: DescribeOrganizationConfigurationRequest,
    output: DescribeOrganizationConfigurationResponseContent,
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
      params: DescribePublishingDestinationRequest.mapFields(
        pick(["DetectorId", "DestinationId"]),
      ),
    },
    input: DescribePublishingDestinationRequest,
    output: DescribePublishingDestinationResponseContent,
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
      payload: DisableOrganizationAdminAccountRequest.mapFields(
        pick(["adminAccountId"]),
      ),
    },
    input: DisableOrganizationAdminAccountRequest,
    output: Empty(200),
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
      params: DisassociateFromAdministratorAccountRequest.mapFields(
        pick(["DetectorId"]),
      ),
    },
    input: DisassociateFromAdministratorAccountRequest,
    output: Empty(200),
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
      params: DisassociateFromMasterAccountRequest.mapFields(
        pick(["DetectorId"]),
      ),
    },
    input: DisassociateFromMasterAccountRequest,
    output: Empty(200),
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
      params: DisassociateMembersRequest.mapFields(pick(["DetectorId"])),
      payload: DisassociateMembersRequest.mapFields(pick(["accountIds"])),
    },
    input: DisassociateMembersRequest,
    output: DisassociateMembersResponseContent,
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
      payload: EnableOrganizationAdminAccountRequest.mapFields(
        pick(["adminAccountId"]),
      ),
    },
    input: EnableOrganizationAdminAccountRequest,
    output: Empty(200),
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
      params: GetAdministratorAccountRequest.mapFields(pick(["DetectorId"])),
    },
    input: GetAdministratorAccountRequest,
    output: GetAdministratorAccountResponseContent,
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
      params: GetCoverageStatisticsRequest.mapFields(pick(["DetectorId"])),
      payload: GetCoverageStatisticsRequest.mapFields(
        pick(["statisticsType", "filterCriteria"]),
      ),
    },
    input: GetCoverageStatisticsRequest,
    output: GetCoverageStatisticsResponseContent,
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
      params: GetCustomDetectionRuleRequest.mapFields(pick(["RuleId"])),
    },
    input: GetCustomDetectionRuleRequest,
    output: GetCustomDetectionRuleResponseContent,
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
      params: GetCustomDetectionRuleAssociationRequest.mapFields(
        pick(["RuleId", "AssociationId"]),
      ),
    },
    input: GetCustomDetectionRuleAssociationRequest,
    output: GetCustomDetectionRuleAssociationResponseContent,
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
      params: GetCustomDetectionRuleOrgConfigurationRequest.mapFields(
        pick(["RuleId"]),
      ),
      query: GetCustomDetectionRuleOrgConfigurationRequest.mapFields(
        pick(["Mode"]),
      ).pipe(
        encodeKeys({
          Mode: "mode",
        }),
      ),
    },
    input: GetCustomDetectionRuleOrgConfigurationRequest,
    output: GetCustomDetectionRuleOrgConfigurationResponseContent,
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
      params: GetDetectorRequest.mapFields(pick(["DetectorId"])),
    },
    input: GetDetectorRequest,
    output: GetDetectorResponseContent,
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
      params: GetFilterRequest.mapFields(pick(["DetectorId", "FilterName"])),
    },
    input: GetFilterRequest,
    output: GetFilterResponseContent,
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
      params: GetFindingsRequest.mapFields(pick(["DetectorId"])),
      payload: GetFindingsRequest.mapFields(
        pick(["sortCriteria", "findingIds"]),
      ),
    },
    input: GetFindingsRequest,
    output: GetFindingsResponseContent,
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
      params: GetFindingsStatisticsRequest.mapFields(pick(["DetectorId"])),
      payload: GetFindingsStatisticsRequest.mapFields(
        pick([
          "orderBy",
          "groupBy",
          "maxResults",
          "findingCriteria",
          "findingStatisticTypes",
        ]),
      ),
    },
    input: GetFindingsStatisticsRequest,
    output: GetFindingsStatisticsResponseContent,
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
      params: GetIPSetRequest.mapFields(pick(["IpSetId", "DetectorId"])),
    },
    input: GetIPSetRequest,
    output: GetIPSetResponseContent,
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
      params: GetInvestigationRequest.mapFields(
        pick(["DetectorId", "InvestigationId"]),
      ),
      query: GetInvestigationRequest.mapFields(pick(["SummaryFormat"])).pipe(
        encodeKeys({
          SummaryFormat: "summaryFormat",
        }),
      ),
    },
    input: GetInvestigationRequest,
    output: GetInvestigationResponseContent,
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
    input: GetInvitationsCountRequest,
    output: GetInvitationsCountResponseContent,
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
      params: GetMalwareProtectionPlanRequest.mapFields(
        pick(["MalwareProtectionPlanId"]),
      ),
    },
    input: GetMalwareProtectionPlanRequest,
    output: GetMalwareProtectionPlanResponseContent,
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
      params: GetMalwareScanRequest.mapFields(pick(["ScanId"])),
    },
    input: GetMalwareScanRequest,
    output: GetMalwareScanResponseContent,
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
      params: GetMalwareScanSettingsRequest.mapFields(pick(["DetectorId"])),
    },
    input: GetMalwareScanSettingsRequest,
    output: GetMalwareScanSettingsResponseContent,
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
      params: GetMasterAccountRequest.mapFields(pick(["DetectorId"])),
    },
    input: GetMasterAccountRequest,
    output: GetMasterAccountResponseContent,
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
      params: GetMemberDetectorsRequest.mapFields(pick(["DetectorId"])),
      payload: GetMemberDetectorsRequest.mapFields(pick(["accountIds"])),
    },
    input: GetMemberDetectorsRequest,
    output: GetMemberDetectorsResponseContent,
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
      params: GetMembersRequest.mapFields(pick(["DetectorId"])),
      payload: GetMembersRequest.mapFields(pick(["accountIds"])),
    },
    input: GetMembersRequest,
    output: GetMembersResponseContent,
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
    input: Unit,
    output: GetOrganizationStatisticsResponseContent,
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
      params: GetRemainingFreeTrialDaysRequest.mapFields(pick(["DetectorId"])),
      payload: GetRemainingFreeTrialDaysRequest.mapFields(pick(["accountIds"])),
    },
    input: GetRemainingFreeTrialDaysRequest,
    output: GetRemainingFreeTrialDaysResponseContent,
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
      params: GetThreatEntitySetRequest.mapFields(
        pick(["DetectorId", "ThreatEntitySetId"]),
      ),
    },
    input: GetThreatEntitySetRequest,
    output: GetThreatEntitySetResponseContent,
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
      params: GetThreatIntelSetRequest.mapFields(
        pick(["DetectorId", "ThreatIntelSetId"]),
      ),
    },
    input: GetThreatIntelSetRequest,
    output: GetThreatIntelSetResponseContent,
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
      params: GetTrustedEntitySetRequest.mapFields(
        pick(["TrustedEntitySetId", "DetectorId"]),
      ),
    },
    input: GetTrustedEntitySetRequest,
    output: GetTrustedEntitySetResponseContent,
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
      params: GetUsageStatisticsRequest.mapFields(pick(["DetectorId"])),
      payload: GetUsageStatisticsRequest.mapFields(
        pick([
          "usageStatisticsType",
          "nextToken",
          "usageCriteria",
          "maxResults",
          "unit",
        ]),
      ),
    },
    input: GetUsageStatisticsRequest,
    output: GetUsageStatisticsResponseContent,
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
      params: InviteMembersRequest.mapFields(pick(["DetectorId"])),
      payload: InviteMembersRequest.mapFields(
        pick(["accountIds", "message", "disableEmailNotification"]),
      ),
    },
    input: InviteMembersRequest,
    output: InviteMembersResponseContent,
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
      params: ListCoverageRequest.mapFields(pick(["DetectorId"])),
      payload: ListCoverageRequest.mapFields(
        pick(["sortCriteria", "nextToken", "maxResults", "filterCriteria"]),
      ),
    },
    input: ListCoverageRequest,
    output: ListCoverageResponseContent,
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
      query: ListCustomDetectionRuleAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "RuleId", "Mode"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          RuleId: "ruleId",
          Mode: "mode",
        }),
      ),
    },
    input: ListCustomDetectionRuleAssociationsRequest,
    output: ListCustomDetectionRuleAssociationsResponseContent,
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
      query: ListCustomDetectionRuleOrgConfigurationsRequest.mapFields(
        pick(["Status", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListCustomDetectionRuleOrgConfigurationsRequest,
    output: ListCustomDetectionRuleOrgConfigurationsResponseContent,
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
      payload: ListCustomDetectionRulesRequest.mapFields(
        pick(["filters", "nextToken", "maxResults"]),
      ),
    },
    input: ListCustomDetectionRulesRequest,
    output: ListCustomDetectionRulesResponseContent,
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
      query: ListDetectorsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDetectorsRequest,
    output: ListDetectorsResponseContent,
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
      params: ListFiltersRequest.mapFields(pick(["DetectorId"])),
      query: ListFiltersRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListFiltersRequest,
    output: ListFiltersResponseContent,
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
      params: ListFindingsRequest.mapFields(pick(["DetectorId"])),
      payload: ListFindingsRequest.mapFields(
        pick(["sortCriteria", "nextToken", "maxResults", "findingCriteria"]),
      ),
    },
    input: ListFindingsRequest,
    output: ListFindingsResponseContent,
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
      params: ListIPSetsRequest.mapFields(pick(["DetectorId"])),
      query: ListIPSetsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListIPSetsRequest,
    output: ListIPSetsResponseContent,
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

const listInvestigationRecordsOperation = () =>
  ({
    name: "ListInvestigationRecords",
    method: "POST",
    path: "/detector/:DetectorId/investigation/records",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListInvestigationRecordsRequest.mapFields(pick(["DetectorId"])),
      payload: ListInvestigationRecordsRequest.mapFields(
        pick(["nextToken", "maxResults", "investigationId", "recordTypes"]),
      ),
    },
    input: ListInvestigationRecordsRequest,
    output: ListInvestigationRecordsResponseContent,
    errors: [
      guardDutyErrorAccessDeniedException,
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
      guardDutyErrorResourceNotFoundException,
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
      params: ListInvestigationsRequest.mapFields(pick(["DetectorId"])),
      payload: ListInvestigationsRequest.mapFields(
        pick(["sortCriteria", "nextToken", "maxResults", "filterCriteria"]),
      ),
    },
    input: ListInvestigationsRequest,
    output: ListInvestigationsResponseContent,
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
      query: ListInvitationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListInvitationsRequest,
    output: ListInvitationsResponseContent,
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
      query: ListMalwareProtectionPlansRequest.mapFields(
        pick(["NextToken"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: ListMalwareProtectionPlansRequest,
    output: ListMalwareProtectionPlansResponseContent,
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
      query: ListMalwareScansRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListMalwareScansRequest.mapFields(
        pick(["sortCriteria", "filterCriteria"]),
      ),
    },
    input: ListMalwareScansRequest,
    output: ListMalwareScansResponseContent,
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
      params: ListMembersRequest.mapFields(pick(["DetectorId"])),
      query: ListMembersRequest.mapFields(
        pick(["NextToken", "MaxResults", "OnlyAssociated"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          OnlyAssociated: "onlyAssociated",
        }),
      ),
    },
    input: ListMembersRequest,
    output: ListMembersResponseContent,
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
      query: ListOrganizationAdminAccountsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListOrganizationAdminAccountsRequest,
    output: ListOrganizationAdminAccountsResponseContent,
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
      params: ListPublishingDestinationsRequest.mapFields(pick(["DetectorId"])),
      query: ListPublishingDestinationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListPublishingDestinationsRequest,
    output: ListPublishingDestinationsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListThreatEntitySetsRequest.mapFields(pick(["DetectorId"])),
      query: ListThreatEntitySetsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListThreatEntitySetsRequest,
    output: ListThreatEntitySetsResponseContent,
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
      params: ListThreatIntelSetsRequest.mapFields(pick(["DetectorId"])),
      query: ListThreatIntelSetsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListThreatIntelSetsRequest,
    output: ListThreatIntelSetsResponseContent,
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
      params: ListTrustedEntitySetsRequest.mapFields(pick(["DetectorId"])),
      query: ListTrustedEntitySetsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListTrustedEntitySetsRequest,
    output: ListTrustedEntitySetsResponseContent,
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
      payload: SendObjectMalwareScanRequest.mapFields(pick(["s3Object"])),
    },
    input: SendObjectMalwareScanRequest,
    output: Empty(200),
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
      payload: StartMalwareScanRequest.mapFields(
        pick(["resourceArn", "scanConfiguration", "clientToken"]),
      ),
    },
    input: StartMalwareScanRequest,
    output: StartMalwareScanResponseContent,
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
      params: StartMonitoringMembersRequest.mapFields(pick(["DetectorId"])),
      payload: StartMonitoringMembersRequest.mapFields(pick(["accountIds"])),
    },
    input: StartMonitoringMembersRequest,
    output: StartMonitoringMembersResponseContent,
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
      params: StopMonitoringMembersRequest.mapFields(pick(["DetectorId"])),
      payload: StopMonitoringMembersRequest.mapFields(pick(["accountIds"])),
    },
    input: StopMonitoringMembersRequest,
    output: StopMonitoringMembersResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: UnarchiveFindingsRequest.mapFields(pick(["DetectorId"])),
      payload: UnarchiveFindingsRequest.mapFields(pick(["findingIds"])),
    },
    input: UnarchiveFindingsRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      params: UpdateCustomDetectionRuleAssociationRequest.mapFields(
        pick(["RuleId", "AssociationId"]),
      ),
      payload: UpdateCustomDetectionRuleAssociationRequest.mapFields(
        pick(["mode"]),
      ),
    },
    input: UpdateCustomDetectionRuleAssociationRequest,
    output: Empty(200),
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
      params: UpdateCustomDetectionRuleOrgConfigurationRequest.mapFields(
        pick(["RuleId"]),
      ),
      payload: UpdateCustomDetectionRuleOrgConfigurationRequest.mapFields(
        pick(["excludeAccountIds", "mode", "includeAccountIds"]),
      ),
    },
    input: UpdateCustomDetectionRuleOrgConfigurationRequest,
    output: Empty(200),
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
      params: UpdateDetectorRequest.mapFields(pick(["DetectorId"])),
      payload: UpdateDetectorRequest.mapFields(
        pick([
          "findingPublishingFrequency",
          "dataSources",
          "enable",
          "features",
        ]),
      ),
    },
    input: UpdateDetectorRequest,
    output: Empty(200),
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
      params: UpdateFilterRequest.mapFields(pick(["DetectorId", "FilterName"])),
      payload: UpdateFilterRequest.mapFields(
        pick(["action", "description", "findingCriteria", "rank"]),
      ),
    },
    input: UpdateFilterRequest,
    output: UpdateFilterResponseContent,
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
      params: UpdateFindingsFeedbackRequest.mapFields(pick(["DetectorId"])),
      payload: UpdateFindingsFeedbackRequest.mapFields(
        pick(["feedback", "comments", "findingIds"]),
      ),
    },
    input: UpdateFindingsFeedbackRequest,
    output: Empty(200),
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
      params: UpdateIPSetRequest.mapFields(pick(["IpSetId", "DetectorId"])),
      payload: UpdateIPSetRequest.mapFields(
        pick(["activate", "expectedBucketOwner", "name", "location"]),
      ),
    },
    input: UpdateIPSetRequest,
    output: Empty(200),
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
      params: UpdateMalwareProtectionPlanRequest.mapFields(
        pick(["MalwareProtectionPlanId"]),
      ),
      payload: UpdateMalwareProtectionPlanRequest.mapFields(
        pick(["role", "protectedResource", "actions"]),
      ),
    },
    input: UpdateMalwareProtectionPlanRequest,
    output: Empty(200),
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
      params: UpdateMalwareScanSettingsRequest.mapFields(pick(["DetectorId"])),
      payload: UpdateMalwareScanSettingsRequest.mapFields(
        pick(["scanResourceCriteria", "ebsSnapshotPreservation"]),
      ),
    },
    input: UpdateMalwareScanSettingsRequest,
    output: Empty(200),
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
      params: UpdateMemberDetectorsRequest.mapFields(pick(["DetectorId"])),
      payload: UpdateMemberDetectorsRequest.mapFields(
        pick(["dataSources", "accountIds", "features"]),
      ),
    },
    input: UpdateMemberDetectorsRequest,
    output: UpdateMemberDetectorsResponseContent,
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
      params: UpdateOrganizationConfigurationRequest.mapFields(
        pick(["DetectorId"]),
      ),
      payload: UpdateOrganizationConfigurationRequest.mapFields(
        pick([
          "autoEnable",
          "dataSources",
          "autoEnableOrganizationMembers",
          "features",
        ]),
      ),
    },
    input: UpdateOrganizationConfigurationRequest,
    output: Empty(200),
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
      params: UpdatePublishingDestinationRequest.mapFields(
        pick(["DetectorId", "DestinationId"]),
      ),
      payload: UpdatePublishingDestinationRequest.mapFields(
        pick(["destinationProperties"]),
      ),
    },
    input: UpdatePublishingDestinationRequest,
    output: Empty(200),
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
      params: UpdateThreatEntitySetRequest.mapFields(
        pick(["DetectorId", "ThreatEntitySetId"]),
      ),
      payload: UpdateThreatEntitySetRequest.mapFields(
        pick(["activate", "expectedBucketOwner", "name", "location"]),
      ),
    },
    input: UpdateThreatEntitySetRequest,
    output: Empty(200),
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
      params: UpdateThreatIntelSetRequest.mapFields(
        pick(["DetectorId", "ThreatIntelSetId"]),
      ),
      payload: UpdateThreatIntelSetRequest.mapFields(
        pick(["activate", "expectedBucketOwner", "name", "location"]),
      ),
    },
    input: UpdateThreatIntelSetRequest,
    output: Empty(200),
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
      params: UpdateTrustedEntitySetRequest.mapFields(
        pick(["TrustedEntitySetId", "DetectorId"]),
      ),
      payload: UpdateTrustedEntitySetRequest.mapFields(
        pick(["activate", "expectedBucketOwner", "name", "location"]),
      ),
    },
    input: UpdateTrustedEntitySetRequest,
    output: Empty(200),
    errors: [
      guardDutyErrorBadRequestException,
      guardDutyErrorInternalServerErrorException,
    ],
  }) as const;

/** Accepts the invitation to be a member account and get monitored by a GuardDuty administrator account that sent the invitation. Success means AWS accepted the request. */
export const makeAcceptAdministratorInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      acceptAdministratorInvitationOperation(),
    ),
  );

/** Accepts the invitation to be monitored by a GuardDuty administrator account. Success means AWS accepted the request. */
export const makeAcceptInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(acceptInvitationOperation()),
  );

/** Archives GuardDuty findings that are specified by the list of finding IDs. Success means AWS accepted the request. */
export const makeArchiveFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(archiveFindingsOperation()),
  );

/** Enables a custom detection rule for your account by creating an association. You specify the rule and the mode in which it operates. */
export const makeCreateCustomDetectionRuleAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      createCustomDetectionRuleAssociationOperation(),
    ),
  );

/** Creates an organization-level configuration that enables a custom detection rule across your organization. This operation is available only to the delegated administrator account. Success means AWS accepted the request. */
export const makeCreateCustomDetectionRuleOrgConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      createCustomDetectionRuleOrgConfigurationOperation(),
    ),
  );

/** Creates a single GuardDuty detector. A detector is a resource that represents the GuardDuty service. To start using GuardDuty, you must create a detector in each Region where you enable the service. You can have only one detector per account per Region. All data sources are enabled in a new detector by default. */
export const makeCreateDetector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createDetectorOperation()),
  );

/** Creates a filter using the specified finding criteria. The maximum number of saved filters per Amazon Web Services account per Region is 100. For more information, see Quotas for GuardDuty. */
export const makeCreateFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createFilterOperation()),
  );

/** Creates a new IPSet, which is called a trusted IP list in the console user interface. An IPSet is a list of IP addresses that are trusted for secure communication with Amazon Web Services infrastructure and applications. GuardDuty doesn't generate findings for IP addresses that are included in IPSets. Only users from the administrator account can use this operation. */
export const makeCreateIPSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createIPSetOperation()),
  );

/** This API is currently available as a preview. During the preview, you can initiate up to 10 investigations per account per day, with a total limit of 100 investigations per account. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). */
export const makeCreateInvestigation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createInvestigationOperation()),
  );

/** Creates a new Malware Protection plan for the protected resource. */
export const makeCreateMalwareProtectionPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createMalwareProtectionPlanOperation()),
  );

/** Creates member accounts of the current Amazon Web Services account by specifying a list of Amazon Web Services account IDs. This step is a prerequisite for managing the associated member accounts either by invitation or through an organization. */
export const makeCreateMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createMembersOperation()),
  );

/** Creates a publishing destination where you can export your GuardDuty findings. Before you start exporting the findings, the destination resource must exist. */
export const makeCreatePublishingDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createPublishingDestinationOperation()),
  );

/** Generates sample findings of types specified by the list of finding types. If 'NULL' is specified for findingTypes, the API generates sample findings of all supported finding types. Success means AWS accepted the request. */
export const makeCreateSampleFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createSampleFindingsOperation()),
  );

/** Creates a new threat entity set. In a threat entity set, you can provide known malicious threat entities for your Amazon Web Services environment. GuardDuty generates findings based on the entries in the threat entity sets. Only users of the administrator account can manage entity sets, which automatically apply to member accounts. */
export const makeCreateThreatEntitySet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createThreatEntitySetOperation()),
  );

/** Creates a new ThreatIntelSet. ThreatIntelSets consist of known malicious IP addresses. GuardDuty generates findings based on ThreatIntelSets. Only users of the administrator account can use this operation. */
export const makeCreateThreatIntelSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createThreatIntelSetOperation()),
  );

/** Creates a new trusted entity set. In the trusted entity set, you can provide IP addresses and domains that you believe are secure for communication in your Amazon Web Services environment. GuardDuty will not generate findings for the entries that are specified in a trusted entity set. At any given time, you can have only one trusted entity set. */
export const makeCreateTrustedEntitySet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(createTrustedEntitySetOperation()),
  );

/** Declines invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs. */
export const makeDeclineInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(declineInvitationsOperation()),
  );

/** Disables a custom detection rule by deleting its association. This operation is idempotent. Success means AWS accepted the request. */
export const makeDeleteCustomDetectionRuleAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      deleteCustomDetectionRuleAssociationOperation(),
    ),
  );

/** Deletes the organization-level configuration for a custom detection rule. This operation is available only to the delegated administrator account. Success means AWS accepted the request. */
export const makeDeleteCustomDetectionRuleOrgConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      deleteCustomDetectionRuleOrgConfigurationOperation(),
    ),
  );

/** Deletes an Amazon GuardDuty detector that is specified by the detector ID. Success means AWS accepted the request. */
export const makeDeleteDetector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteDetectorOperation()),
  );

/** Deletes the filter specified by the filter name. Success means AWS accepted the request. */
export const makeDeleteFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteFilterOperation()),
  );

/** Deletes the IPSet specified by the ipSetId. IPSets are called trusted IP lists in the console user interface. Success means AWS accepted the request. */
export const makeDeleteIPSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteIPSetOperation()),
  );

/** Deletes invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs. */
export const makeDeleteInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteInvitationsOperation()),
  );

/** Deletes the Malware Protection plan ID associated with the Malware Protection plan resource. Use this API only when you no longer want to protect the resource associated with this Malware Protection plan ID. Success means AWS accepted the request. */
export const makeDeleteMalwareProtectionPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteMalwareProtectionPlanOperation()),
  );

/** Deletes GuardDuty member accounts (to the current GuardDuty administrator account) specified by the account IDs. */
export const makeDeleteMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteMembersOperation()),
  );

/** Deletes the publishing definition with the specified destinationId. Success means AWS accepted the request. */
export const makeDeletePublishingDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deletePublishingDestinationOperation()),
  );

/** Deletes the threat entity set that is associated with the specified threatEntitySetId. Success means AWS accepted the request. */
export const makeDeleteThreatEntitySet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteThreatEntitySetOperation()),
  );

/** Deletes the ThreatIntelSet specified by the ThreatIntelSet ID. Success means AWS accepted the request. */
export const makeDeleteThreatIntelSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteThreatIntelSetOperation()),
  );

/** Deletes the trusted entity set that is associated with the specified trustedEntitySetId. Success means AWS accepted the request. */
export const makeDeleteTrustedEntitySet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(deleteTrustedEntitySetOperation()),
  );

/** Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all the member accounts. This call returns one page. Use describeMalwareScansPages to read subsequent pages. */
export const makeDescribeMalwareScans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(describeMalwareScansOperation()),
  );

/** Returns information about the account selected as the delegated administrator for GuardDuty. This call returns one page. Use describeOrganizationConfigurationPages to read subsequent pages. */
export const makeDescribeOrganizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      describeOrganizationConfigurationOperation(),
    ),
  );

/** Returns information about the publishing destination specified by the provided destinationId. */
export const makeDescribePublishingDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      describePublishingDestinationOperation(),
    ),
  );

/** Removes the existing GuardDuty delegated administrator of the organization. Only the organization's management account can run this API operation. Success means AWS accepted the request. */
export const makeDisableOrganizationAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      disableOrganizationAdminAccountOperation(),
    ),
  );

/** Disassociates the current GuardDuty member account from its administrator account. Success means AWS accepted the request. */
export const makeDisassociateFromAdministratorAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      disassociateFromAdministratorAccountOperation(),
    ),
  );

/** Disassociates the current GuardDuty member account from its administrator account. Success means AWS accepted the request. */
export const makeDisassociateFromMasterAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      disassociateFromMasterAccountOperation(),
    ),
  );

/** Disassociates GuardDuty member accounts (from the current administrator account) specified by the account IDs. */
export const makeDisassociateMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(disassociateMembersOperation()),
  );

/** Designates an Amazon Web Services account within the organization as your GuardDuty delegated administrator. Only the organization's management account can run this API operation. Success means AWS accepted the request. */
export const makeEnableOrganizationAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      enableOrganizationAdminAccountOperation(),
    ),
  );

/** Provides the details of the GuardDuty administrator account associated with the current GuardDuty member account. */
export const makeGetAdministratorAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getAdministratorAccountOperation()),
  );

/** Retrieves aggregated statistics for your account. If you are a GuardDuty administrator, you can retrieve the statistics for all the resources associated with the active member accounts in your organization who have enabled Runtime Monitoring and have the GuardDuty security agent running on their resources. */
export const makeGetCoverageStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getCoverageStatisticsOperation()),
  );

/** Returns details for a custom detection rule in GuardDuty, including its detection logic. */
export const makeGetCustomDetectionRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getCustomDetectionRuleOperation()),
  );

/** Returns details for a custom detection rule association. */
export const makeGetCustomDetectionRuleAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      getCustomDetectionRuleAssociationOperation(),
    ),
  );

/** Returns the organization-level configuration for a custom detection rule. */
export const makeGetCustomDetectionRuleOrgConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      getCustomDetectionRuleOrgConfigurationOperation(),
    ),
  );

/** Retrieves a GuardDuty detector specified by the detectorId. */
export const makeGetDetector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getDetectorOperation()),
  );

/** Returns the details of the filter specified by the filter name. */
export const makeGetFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getFilterOperation()),
  );

/** Describes Amazon GuardDuty findings specified by finding IDs. */
export const makeGetFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getFindingsOperation()),
  );

/** Lists GuardDuty findings statistics for the specified detector ID. */
export const makeGetFindingsStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getFindingsStatisticsOperation()),
  );

/** Retrieves the IPSet specified by the ipSetId. */
export const makeGetIPSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getIPSetOperation()),
  );

/** This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). */
export const makeGetInvestigation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getInvestigationOperation()),
  );

/** Returns the count of all GuardDuty membership invitations that were sent to the current member account except the currently accepted invitation. */
export const makeGetInvitationsCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getInvitationsCountOperation()),
  );

/** Retrieves the Malware Protection plan details associated with a Malware Protection plan ID. */
export const makeGetMalwareProtectionPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMalwareProtectionPlanOperation()),
  );

/** Retrieves the detailed information for a specific malware scan. Each member account can view the malware scan details for their own account. An administrator can view malware scan details for all accounts in the organization. */
export const makeGetMalwareScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMalwareScanOperation()),
  );

/** Returns the details of the malware scan settings. */
export const makeGetMalwareScanSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMalwareScanSettingsOperation()),
  );

/** Provides the details for the GuardDuty administrator account associated with the current GuardDuty member account. */
export const makeGetMasterAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMasterAccountOperation()),
  );

/** Describes which data sources are enabled for the member account's detector. */
export const makeGetMemberDetectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMemberDetectorsOperation()),
  );

/** Retrieves GuardDuty member accounts (of the current GuardDuty administrator account) specified by the account IDs. */
export const makeGetMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getMembersOperation()),
  );

/** Retrieves how many active member accounts have each feature enabled within GuardDuty. Only a delegated GuardDuty administrator of an organization can run this API. */
export const makeGetOrganizationStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getOrganizationStatisticsOperation()),
  );

/** Provides the number of days left for each data source used in the free trial period. */
export const makeGetRemainingFreeTrialDays = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getRemainingFreeTrialDaysOperation()),
  );

/** Retrieves the threat entity set associated with the specified threatEntitySetId. */
export const makeGetThreatEntitySet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getThreatEntitySetOperation()),
  );

/** Retrieves the ThreatIntelSet that is specified by the ThreatIntelSet ID. */
export const makeGetThreatIntelSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getThreatIntelSetOperation()),
  );

/** Retrieves the trusted entity set associated with the specified trustedEntitySetId. */
export const makeGetTrustedEntitySet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getTrustedEntitySetOperation()),
  );

/** Lists Amazon GuardDuty usage statistics over the last 30 days for the specified detector ID. For newly enabled detectors or data sources, the cost returned will include only the usage so far under 30 days. This may differ from the cost metrics in the console, which project usage over 30 days to provide a monthly cost estimate. For more information, see Understanding How Usage Costs are Calculated. This call returns one page. Use getUsageStatisticsPages to read subsequent pages. */
export const makeGetUsageStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(getUsageStatisticsOperation()),
  );

/** Invites Amazon Web Services accounts to become members of an organization administered by the Amazon Web Services account that invokes this API. If you are using Amazon Web Services Organizations to manage your GuardDuty environment, this step is not needed. For more information, see Managing accounts with organizations. */
export const makeInviteMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(inviteMembersOperation()),
  );

/** Lists coverage details for your GuardDuty account. If you're a GuardDuty administrator, you can retrieve all resources associated with the active member accounts in your organization. This call returns one page. Use listCoveragePages to read subsequent pages. */
export const makeListCoverage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listCoverageOperation()),
  );

/** Returns all custom detection rule associations for your account. You can filter by rule ID and mode. This call returns one page. Use listCustomDetectionRuleAssociationsPages to read subsequent pages. */
export const makeListCustomDetectionRuleAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      listCustomDetectionRuleAssociationsOperation(),
    ),
  );

/** Returns all organization-level configurations for custom detection rules. You can filter the results by status. This call returns one page. Use listCustomDetectionRuleOrgConfigurationsPages to read subsequent pages. */
export const makeListCustomDetectionRuleOrgConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      listCustomDetectionRuleOrgConfigurationsOperation(),
    ),
  );

/** Returns all available custom detection rules in GuardDuty. You can filter the results by data source, severity, tactic, technique, and service. This call returns one page. Use listCustomDetectionRulesPages to read subsequent pages. */
export const makeListCustomDetectionRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listCustomDetectionRulesOperation()),
  );

/** Lists detectorIds of all the existing Amazon GuardDuty detector resources. This call returns one page. Use listDetectorsPages to read subsequent pages. */
export const makeListDetectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listDetectorsOperation()),
  );

/** Returns a paginated list of the current filters. This call returns one page. Use listFiltersPages to read subsequent pages. */
export const makeListFilters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listFiltersOperation()),
  );

/** Lists GuardDuty findings for the specified detector ID. This call returns one page. Use listFindingsPages to read subsequent pages. */
export const makeListFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listFindingsOperation()),
  );

/** Lists the IPSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the IPSets returned are the IPSets from the associated administrator account. This call returns one page. Use listIPSetsPages to read subsequent pages. */
export const makeListIPSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listIPSetsOperation()),
  );

/** This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). This call returns one page. Use listInvestigationRecordsPages to read subsequent pages. */
export const makeListInvestigationRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listInvestigationRecordsOperation()),
  );

/** This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). This call returns one page. Use listInvestigationsPages to read subsequent pages. */
export const makeListInvestigations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listInvestigationsOperation()),
  );

/** Lists all GuardDuty membership invitations that were sent to the current Amazon Web Services account. This call returns one page. Use listInvitationsPages to read subsequent pages. */
export const makeListInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listInvitationsOperation()),
  );

/** Lists the Malware Protection plan IDs associated with the protected resources in your Amazon Web Services account. */
export const makeListMalwareProtectionPlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listMalwareProtectionPlansOperation()),
  );

/** Returns a list of malware scans. Each member account can view the malware scans for their own accounts. An administrator can view the malware scans for all of its members' accounts. This call returns one page. Use listMalwareScansPages to read subsequent pages. */
export const makeListMalwareScans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listMalwareScansOperation()),
  );

/** Lists details about all member accounts for the current GuardDuty administrator account. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listMembersOperation()),
  );

/** Lists the accounts designated as GuardDuty delegated administrators. Only the organization's management account can run this API operation. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
export const makeListOrganizationAdminAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      listOrganizationAdminAccountsOperation(),
    ),
  );

/** Returns a list of publishing destinations associated with the specified detectorId. This call returns one page. Use listPublishingDestinationsPages to read subsequent pages. */
export const makeListPublishingDestinations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listPublishingDestinationsOperation()),
  );

/** Lists tags for a resource. Tagging is currently supported for detectors, finding filters, IP sets, threat intel sets, and publishing destination, with a limit of 50 tags per resource. When invoked, this operation returns all assigned tags for a given resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listTagsForResourceOperation()),
  );

/** Lists the threat entity sets associated with the specified GuardDuty detector ID. If you use this operation from a member account, the threat entity sets that are returned as a response, belong to the administrator account. This call returns one page. Use listThreatEntitySetsPages to read subsequent pages. */
export const makeListThreatEntitySets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listThreatEntitySetsOperation()),
  );

/** Lists the ThreatIntelSets of the GuardDuty service specified by the detector ID. If you use this operation from a member account, the ThreatIntelSets associated with the administrator account are returned. This call returns one page. Use listThreatIntelSetsPages to read subsequent pages. */
export const makeListThreatIntelSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listThreatIntelSetsOperation()),
  );

/** Lists the trusted entity sets associated with the specified GuardDuty detector ID. If you use this operation from a member account, the trusted entity sets that are returned as a response, belong to the administrator account. This call returns one page. Use listTrustedEntitySetsPages to read subsequent pages. */
export const makeListTrustedEntitySets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(listTrustedEntitySetsOperation()),
  );

/** Initiates a malware scan for a specific S3 object. This API allows you to perform on-demand malware scanning of individual objects in S3 buckets that have Malware Protection for S3 enabled. Success means AWS accepted the request. */
export const makeSendObjectMalwareScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(sendObjectMalwareScanOperation()),
  );

/** Initiates the malware scan. Invoking this API will automatically create the Service-linked role in the corresponding account if the resourceArn belongs to an EC2 instance. */
export const makeStartMalwareScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(startMalwareScanOperation()),
  );

/** Turns on GuardDuty monitoring of the specified member accounts. Use this operation to restart monitoring of accounts that you stopped monitoring with the StopMonitoringMembers operation. */
export const makeStartMonitoringMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(startMonitoringMembersOperation()),
  );

/** Stops GuardDuty monitoring for the specified member accounts. Use the StartMonitoringMembers operation to restart monitoring for those accounts. */
export const makeStopMonitoringMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(stopMonitoringMembersOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(tagResourceOperation()),
  );

/** Unarchives GuardDuty findings specified by the findingIds. Success means AWS accepted the request. */
export const makeUnarchiveFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(unarchiveFindingsOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(untagResourceOperation()),
  );

/** Updates the mode of an existing custom detection rule association. Success means AWS accepted the request. */
export const makeUpdateCustomDetectionRuleAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      updateCustomDetectionRuleAssociationOperation(),
    ),
  );

/** Updates the organization-level configuration for a custom detection rule, including the mode and include/exclude account lists. Success means AWS accepted the request. */
export const makeUpdateCustomDetectionRuleOrgConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      updateCustomDetectionRuleOrgConfigurationOperation(),
    ),
  );

/** Updates the GuardDuty detector specified by the detector ID. Success means AWS accepted the request. */
export const makeUpdateDetector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateDetectorOperation()),
  );

/** Updates the filter specified by the filter name. */
export const makeUpdateFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateFilterOperation()),
  );

/** Marks the specified GuardDuty findings as useful or not useful. Success means AWS accepted the request. */
export const makeUpdateFindingsFeedback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateFindingsFeedbackOperation()),
  );

/** Updates the IPSet specified by the IPSet ID. Success means AWS accepted the request. */
export const makeUpdateIPSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateIPSetOperation()),
  );

/** Updates an existing Malware Protection plan resource. Success means AWS accepted the request. */
export const makeUpdateMalwareProtectionPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateMalwareProtectionPlanOperation()),
  );

/** Updates the malware scan settings. Success means AWS accepted the request. */
export const makeUpdateMalwareScanSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateMalwareScanSettingsOperation()),
  );

/** Contains information on member accounts to be updated. */
export const makeUpdateMemberDetectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateMemberDetectorsOperation()),
  );

/** Configures the delegated administrator account with the provided values. You must provide a value for either autoEnableOrganizationMembers or autoEnable, but not both. Success means AWS accepted the request. */
export const makeUpdateOrganizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(
      updateOrganizationConfigurationOperation(),
    ),
  );

/** Updates information about the publishing destination specified by the destinationId. Success means AWS accepted the request. */
export const makeUpdatePublishingDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updatePublishingDestinationOperation()),
  );

/** Updates the threat entity set associated with the specified threatEntitySetId. Success means AWS accepted the request. */
export const makeUpdateThreatEntitySet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateThreatEntitySetOperation()),
  );

/** Updates the ThreatIntelSet specified by the ThreatIntelSet ID. Success means AWS accepted the request. */
export const makeUpdateThreatIntelSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateThreatIntelSetOperation()),
  );

/** Updates the trusted entity set associated with the specified trustedEntitySetId. Success means AWS accepted the request. */
export const makeUpdateTrustedEntitySet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(guardDutyService)(updateTrustedEntitySetOperation()),
  );

/** The makeGuardDutyClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGuardDutyClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listInvestigationRecordsOperationDefinition =
    listInvestigationRecordsOperation();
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
  const listThreatIntelSetsOperationDefinition = listThreatIntelSetsOperation();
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
    getAdministratorAccount: bindOperation(getAdministratorAccountOperation()),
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
    /** This API is currently available as a preview. This feature is available in the following Amazon Web Services Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Paris), Europe (Stockholm), and Asia Pacific (Tokyo). This call returns one page. Use listInvestigationRecordsPages to read subsequent pages. */
    listInvestigationRecords: bindOperation(
      listInvestigationRecordsOperationDefinition,
    ),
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
    listThreatIntelSets: bindOperation(listThreatIntelSetsOperationDefinition),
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
    listInvestigationRecordsPages: bindOperationPages(
      listInvestigationRecordsOperationDefinition,
    ),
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
});
