import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AcceptInvitationRequest as Schemas_AcceptInvitationRequest,
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchGetCustomDataIdentifiersRequest as Schemas_BatchGetCustomDataIdentifiersRequest,
  BatchGetCustomDataIdentifiersResponseContent as Schemas_BatchGetCustomDataIdentifiersResponseContent,
  BatchUpdateAutomatedDiscoveryAccountsRequest as Schemas_BatchUpdateAutomatedDiscoveryAccountsRequest,
  BatchUpdateAutomatedDiscoveryAccountsResponseContent as Schemas_BatchUpdateAutomatedDiscoveryAccountsResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAllowListRequest as Schemas_CreateAllowListRequest,
  CreateAllowListResponseContent as Schemas_CreateAllowListResponseContent,
  CreateClassificationJobRequest as Schemas_CreateClassificationJobRequest,
  CreateClassificationJobResponseContent as Schemas_CreateClassificationJobResponseContent,
  CreateCustomDataIdentifierRequest as Schemas_CreateCustomDataIdentifierRequest,
  CreateCustomDataIdentifierResponseContent as Schemas_CreateCustomDataIdentifierResponseContent,
  CreateFindingsFilterRequest as Schemas_CreateFindingsFilterRequest,
  CreateFindingsFilterResponseContent as Schemas_CreateFindingsFilterResponseContent,
  CreateInvitationsRequest as Schemas_CreateInvitationsRequest,
  CreateInvitationsResponseContent as Schemas_CreateInvitationsResponseContent,
  CreateMemberRequest as Schemas_CreateMemberRequest,
  CreateMemberResponseContent as Schemas_CreateMemberResponseContent,
  CreateSampleFindingsRequest as Schemas_CreateSampleFindingsRequest,
  DeclineInvitationsRequest as Schemas_DeclineInvitationsRequest,
  DeclineInvitationsResponseContent as Schemas_DeclineInvitationsResponseContent,
  DeleteAllowListRequest as Schemas_DeleteAllowListRequest,
  DeleteCustomDataIdentifierRequest as Schemas_DeleteCustomDataIdentifierRequest,
  DeleteFindingsFilterRequest as Schemas_DeleteFindingsFilterRequest,
  DeleteInvitationsRequest as Schemas_DeleteInvitationsRequest,
  DeleteInvitationsResponseContent as Schemas_DeleteInvitationsResponseContent,
  DeleteMemberRequest as Schemas_DeleteMemberRequest,
  DescribeBucketsRequest as Schemas_DescribeBucketsRequest,
  DescribeBucketsResponseContent as Schemas_DescribeBucketsResponseContent,
  DescribeClassificationJobRequest as Schemas_DescribeClassificationJobRequest,
  DescribeClassificationJobResponseContent as Schemas_DescribeClassificationJobResponseContent,
  DescribeOrganizationConfigurationRequest as Schemas_DescribeOrganizationConfigurationRequest,
  DescribeOrganizationConfigurationResponseContent as Schemas_DescribeOrganizationConfigurationResponseContent,
  DisableMacieRequest as Schemas_DisableMacieRequest,
  DisableOrganizationAdminAccountRequest as Schemas_DisableOrganizationAdminAccountRequest,
  DisassociateFromAdministratorAccountRequest as Schemas_DisassociateFromAdministratorAccountRequest,
  DisassociateFromMasterAccountRequest as Schemas_DisassociateFromMasterAccountRequest,
  DisassociateMemberRequest as Schemas_DisassociateMemberRequest,
  EnableMacieRequest as Schemas_EnableMacieRequest,
  EnableOrganizationAdminAccountRequest as Schemas_EnableOrganizationAdminAccountRequest,
  GetAdministratorAccountRequest as Schemas_GetAdministratorAccountRequest,
  GetAdministratorAccountResponseContent as Schemas_GetAdministratorAccountResponseContent,
  GetAllowListRequest as Schemas_GetAllowListRequest,
  GetAllowListResponseContent as Schemas_GetAllowListResponseContent,
  GetAutomatedDiscoveryConfigurationRequest as Schemas_GetAutomatedDiscoveryConfigurationRequest,
  GetAutomatedDiscoveryConfigurationResponseContent as Schemas_GetAutomatedDiscoveryConfigurationResponseContent,
  GetBucketStatisticsRequest as Schemas_GetBucketStatisticsRequest,
  GetBucketStatisticsResponseContent as Schemas_GetBucketStatisticsResponseContent,
  GetClassificationExportConfigurationRequest as Schemas_GetClassificationExportConfigurationRequest,
  GetClassificationExportConfigurationResponseContent as Schemas_GetClassificationExportConfigurationResponseContent,
  GetClassificationScopeRequest as Schemas_GetClassificationScopeRequest,
  GetClassificationScopeResponseContent as Schemas_GetClassificationScopeResponseContent,
  GetCustomDataIdentifierRequest as Schemas_GetCustomDataIdentifierRequest,
  GetCustomDataIdentifierResponseContent as Schemas_GetCustomDataIdentifierResponseContent,
  GetFindingStatisticsRequest as Schemas_GetFindingStatisticsRequest,
  GetFindingStatisticsResponseContent as Schemas_GetFindingStatisticsResponseContent,
  GetFindingsFilterRequest as Schemas_GetFindingsFilterRequest,
  GetFindingsFilterResponseContent as Schemas_GetFindingsFilterResponseContent,
  GetFindingsPublicationConfigurationRequest as Schemas_GetFindingsPublicationConfigurationRequest,
  GetFindingsPublicationConfigurationResponseContent as Schemas_GetFindingsPublicationConfigurationResponseContent,
  GetFindingsRequest as Schemas_GetFindingsRequest,
  GetFindingsResponseContent as Schemas_GetFindingsResponseContent,
  GetInvitationsCountRequest as Schemas_GetInvitationsCountRequest,
  GetInvitationsCountResponseContent as Schemas_GetInvitationsCountResponseContent,
  GetMacieSessionRequest as Schemas_GetMacieSessionRequest,
  GetMacieSessionResponseContent as Schemas_GetMacieSessionResponseContent,
  GetMasterAccountRequest as Schemas_GetMasterAccountRequest,
  GetMasterAccountResponseContent as Schemas_GetMasterAccountResponseContent,
  GetMemberRequest as Schemas_GetMemberRequest,
  GetMemberResponseContent as Schemas_GetMemberResponseContent,
  GetResourceProfileRequest as Schemas_GetResourceProfileRequest,
  GetResourceProfileResponseContent as Schemas_GetResourceProfileResponseContent,
  GetRevealConfigurationRequest as Schemas_GetRevealConfigurationRequest,
  GetRevealConfigurationResponseContent as Schemas_GetRevealConfigurationResponseContent,
  GetSensitiveDataOccurrencesAvailabilityRequest as Schemas_GetSensitiveDataOccurrencesAvailabilityRequest,
  GetSensitiveDataOccurrencesAvailabilityResponseContent as Schemas_GetSensitiveDataOccurrencesAvailabilityResponseContent,
  GetSensitiveDataOccurrencesRequest as Schemas_GetSensitiveDataOccurrencesRequest,
  GetSensitiveDataOccurrencesResponseContent as Schemas_GetSensitiveDataOccurrencesResponseContent,
  GetSensitivityInspectionTemplateRequest as Schemas_GetSensitivityInspectionTemplateRequest,
  GetSensitivityInspectionTemplateResponseContent as Schemas_GetSensitivityInspectionTemplateResponseContent,
  GetUsageStatisticsRequest as Schemas_GetUsageStatisticsRequest,
  GetUsageStatisticsResponseContent as Schemas_GetUsageStatisticsResponseContent,
  GetUsageTotalsRequest as Schemas_GetUsageTotalsRequest,
  GetUsageTotalsResponseContent as Schemas_GetUsageTotalsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAllowListsRequest as Schemas_ListAllowListsRequest,
  ListAllowListsResponseContent as Schemas_ListAllowListsResponseContent,
  ListAutomatedDiscoveryAccountsRequest as Schemas_ListAutomatedDiscoveryAccountsRequest,
  ListAutomatedDiscoveryAccountsResponseContent as Schemas_ListAutomatedDiscoveryAccountsResponseContent,
  ListClassificationJobsRequest as Schemas_ListClassificationJobsRequest,
  ListClassificationJobsResponseContent as Schemas_ListClassificationJobsResponseContent,
  ListClassificationScopesRequest as Schemas_ListClassificationScopesRequest,
  ListClassificationScopesResponseContent as Schemas_ListClassificationScopesResponseContent,
  ListCustomDataIdentifiersRequest as Schemas_ListCustomDataIdentifiersRequest,
  ListCustomDataIdentifiersResponseContent as Schemas_ListCustomDataIdentifiersResponseContent,
  ListFindingsFiltersRequest as Schemas_ListFindingsFiltersRequest,
  ListFindingsFiltersResponseContent as Schemas_ListFindingsFiltersResponseContent,
  ListFindingsRequest as Schemas_ListFindingsRequest,
  ListFindingsResponseContent as Schemas_ListFindingsResponseContent,
  ListInvitationsRequest as Schemas_ListInvitationsRequest,
  ListInvitationsResponseContent as Schemas_ListInvitationsResponseContent,
  ListManagedDataIdentifiersRequest as Schemas_ListManagedDataIdentifiersRequest,
  ListManagedDataIdentifiersResponseContent as Schemas_ListManagedDataIdentifiersResponseContent,
  ListMembersRequest as Schemas_ListMembersRequest,
  ListMembersResponseContent as Schemas_ListMembersResponseContent,
  ListOrganizationAdminAccountsRequest as Schemas_ListOrganizationAdminAccountsRequest,
  ListOrganizationAdminAccountsResponseContent as Schemas_ListOrganizationAdminAccountsResponseContent,
  ListResourceProfileArtifactsRequest as Schemas_ListResourceProfileArtifactsRequest,
  ListResourceProfileArtifactsResponseContent as Schemas_ListResourceProfileArtifactsResponseContent,
  ListResourceProfileDetectionsRequest as Schemas_ListResourceProfileDetectionsRequest,
  ListResourceProfileDetectionsResponseContent as Schemas_ListResourceProfileDetectionsResponseContent,
  ListSensitivityInspectionTemplatesRequest as Schemas_ListSensitivityInspectionTemplatesRequest,
  ListSensitivityInspectionTemplatesResponseContent as Schemas_ListSensitivityInspectionTemplatesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutClassificationExportConfigurationRequest as Schemas_PutClassificationExportConfigurationRequest,
  PutClassificationExportConfigurationResponseContent as Schemas_PutClassificationExportConfigurationResponseContent,
  PutFindingsPublicationConfigurationRequest as Schemas_PutFindingsPublicationConfigurationRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchResourcesRequest as Schemas_SearchResourcesRequest,
  SearchResourcesResponseContent as Schemas_SearchResourcesResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TestCustomDataIdentifierRequest as Schemas_TestCustomDataIdentifierRequest,
  TestCustomDataIdentifierResponseContent as Schemas_TestCustomDataIdentifierResponseContent,
  ThrottlingException as Schemas_ThrottlingException,
  UnprocessableEntityException as Schemas_UnprocessableEntityException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAllowListRequest as Schemas_UpdateAllowListRequest,
  UpdateAllowListResponseContent as Schemas_UpdateAllowListResponseContent,
  UpdateAutomatedDiscoveryConfigurationRequest as Schemas_UpdateAutomatedDiscoveryConfigurationRequest,
  UpdateClassificationJobRequest as Schemas_UpdateClassificationJobRequest,
  UpdateClassificationScopeRequest as Schemas_UpdateClassificationScopeRequest,
  UpdateFindingsFilterRequest as Schemas_UpdateFindingsFilterRequest,
  UpdateFindingsFilterResponseContent as Schemas_UpdateFindingsFilterResponseContent,
  UpdateMacieSessionRequest as Schemas_UpdateMacieSessionRequest,
  UpdateMemberSessionRequest as Schemas_UpdateMemberSessionRequest,
  UpdateOrganizationConfigurationRequest as Schemas_UpdateOrganizationConfigurationRequest,
  UpdateResourceProfileDetectionsRequest as Schemas_UpdateResourceProfileDetectionsRequest,
  UpdateResourceProfileRequest as Schemas_UpdateResourceProfileRequest,
  UpdateRevealConfigurationRequest as Schemas_UpdateRevealConfigurationRequest,
  UpdateRevealConfigurationResponseContent as Schemas_UpdateRevealConfigurationResponseContent,
  UpdateSensitivityInspectionTemplateRequest as Schemas_UpdateSensitivityInspectionTemplateRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const macie2Service: AwsServiceDefinition = {
  service: "com.amazonaws.macie2#Macie2",
  version: "2020-01-01",
  protocol: "restJson1",
  signingName: "macie2",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://macie2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://macie2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://macie2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://macie2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://macie2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://macie2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://macie2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://macie2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://macie2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://macie2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://macie2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://macie2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://macie2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://macie2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://macie2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://macie2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://macie2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://macie2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://macie2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://macie2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://macie2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://macie2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://macie2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://macie2-fips.{region}.api.amazonwebservices.eu",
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

const macie2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const macie2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const macie2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const macie2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const macie2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const macie2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const macie2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const macie2ErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: Schemas_UnprocessableEntityException,
};

const acceptInvitationOperation = () =>
  ({
    name: "AcceptInvitation",
    method: "POST",
    path: "/invitations/accept",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AcceptInvitationRequest.mapFields(
        FxStruct_pick([
          "masterAccount",
          "invitationId",
          "administratorAccountId",
        ]),
      ),
    },
    input: Schemas_AcceptInvitationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const batchGetCustomDataIdentifiersOperation = () =>
  ({
    name: "BatchGetCustomDataIdentifiers",
    method: "POST",
    path: "/custom-data-identifiers/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetCustomDataIdentifiersRequest.mapFields(
        FxStruct_pick(["ids"]),
      ),
    },
    input: Schemas_BatchGetCustomDataIdentifiersRequest,
    output: Schemas_BatchGetCustomDataIdentifiersResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const batchUpdateAutomatedDiscoveryAccountsOperation = () =>
  ({
    name: "BatchUpdateAutomatedDiscoveryAccounts",
    method: "PATCH",
    path: "/automated-discovery/accounts",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchUpdateAutomatedDiscoveryAccountsRequest.mapFields(
        FxStruct_pick(["accounts"]),
      ),
    },
    input: Schemas_BatchUpdateAutomatedDiscoveryAccountsRequest,
    output: Schemas_BatchUpdateAutomatedDiscoveryAccountsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const createAllowListOperation = () =>
  ({
    name: "CreateAllowList",
    method: "POST",
    path: "/allow-lists",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAllowListRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "criteria",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAllowListRequest,
    output: Schemas_CreateAllowListResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const createClassificationJobOperation = () =>
  ({
    name: "CreateClassificationJob",
    method: "POST",
    path: "/jobs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateClassificationJobRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "managedDataIdentifierIds",
          "samplingPercentage",
          "description",
          "initialRun",
          "managedDataIdentifierSelector",
          "tags",
          "customDataIdentifierIds",
          "scheduleFrequency",
          "name",
          "jobType",
          "s3JobDefinition",
          "allowListIds",
        ]),
      ),
    },
    input: Schemas_CreateClassificationJobRequest,
    output: Schemas_CreateClassificationJobResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const createCustomDataIdentifierOperation = () =>
  ({
    name: "CreateCustomDataIdentifier",
    method: "POST",
    path: "/custom-data-identifiers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCustomDataIdentifierRequest.mapFields(
        FxStruct_pick([
          "regex",
          "keywords",
          "clientToken",
          "ignoreWords",
          "name",
          "description",
          "maximumMatchDistance",
          "severityLevels",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCustomDataIdentifierRequest,
    output: Schemas_CreateCustomDataIdentifierResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const createFindingsFilterOperation = () =>
  ({
    name: "CreateFindingsFilter",
    method: "POST",
    path: "/findingsfilters",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateFindingsFilterRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "findingCriteria",
          "name",
          "action",
          "description",
          "position",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateFindingsFilterRequest,
    output: Schemas_CreateFindingsFilterResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const createInvitationsOperation = () =>
  ({
    name: "CreateInvitations",
    method: "POST",
    path: "/invitations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateInvitationsRequest.mapFields(
        FxStruct_pick(["disableEmailNotification", "accountIds", "message"]),
      ),
    },
    input: Schemas_CreateInvitationsRequest,
    output: Schemas_CreateInvitationsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const createMemberOperation = () =>
  ({
    name: "CreateMember",
    method: "POST",
    path: "/members",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMemberRequest.mapFields(
        FxStruct_pick(["account", "tags"]),
      ),
    },
    input: Schemas_CreateMemberRequest,
    output: Schemas_CreateMemberResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const createSampleFindingsOperation = () =>
  ({
    name: "CreateSampleFindings",
    method: "POST",
    path: "/findings/sample",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSampleFindingsRequest.mapFields(
        FxStruct_pick(["findingTypes"]),
      ),
    },
    input: Schemas_CreateSampleFindingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_DeclineInvitationsRequest,
    output: Schemas_DeclineInvitationsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const deleteAllowListOperation = () =>
  ({
    name: "DeleteAllowList",
    method: "DELETE",
    path: "/allow-lists/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAllowListRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_DeleteAllowListRequest.mapFields(
        FxStruct_pick(["ignoreJobChecks"]),
      ),
    },
    input: Schemas_DeleteAllowListRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const deleteCustomDataIdentifierOperation = () =>
  ({
    name: "DeleteCustomDataIdentifier",
    method: "DELETE",
    path: "/custom-data-identifiers/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCustomDataIdentifierRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DeleteCustomDataIdentifierRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const deleteFindingsFilterOperation = () =>
  ({
    name: "DeleteFindingsFilter",
    method: "DELETE",
    path: "/findingsfilters/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteFindingsFilterRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DeleteFindingsFilterRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_DeleteInvitationsRequest,
    output: Schemas_DeleteInvitationsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const deleteMemberOperation = () =>
  ({
    name: "DeleteMember",
    method: "DELETE",
    path: "/members/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMemberRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_DeleteMemberRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const describeBucketsOperation = () =>
  ({
    name: "DescribeBuckets",
    method: "POST",
    path: "/datasources/s3",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeBucketsRequest.mapFields(
        FxStruct_pick(["criteria", "maxResults", "nextToken", "sortCriteria"]),
      ),
    },
    input: Schemas_DescribeBucketsRequest,
    output: Schemas_DescribeBucketsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const describeClassificationJobOperation = () =>
  ({
    name: "DescribeClassificationJob",
    method: "GET",
    path: "/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeClassificationJobRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
    },
    input: Schemas_DescribeClassificationJobRequest,
    output: Schemas_DescribeClassificationJobResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const describeOrganizationConfigurationOperation = () =>
  ({
    name: "DescribeOrganizationConfiguration",
    method: "GET",
    path: "/admin/configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeOrganizationConfigurationRequest,
    output: Schemas_DescribeOrganizationConfigurationResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const disableMacieOperation = () =>
  ({
    name: "DisableMacie",
    method: "DELETE",
    path: "/macie",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DisableMacieRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const disableOrganizationAdminAccountOperation = () =>
  ({
    name: "DisableOrganizationAdminAccount",
    method: "DELETE",
    path: "/admin",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DisableOrganizationAdminAccountRequest.mapFields(
        FxStruct_pick(["adminAccountId"]),
      ),
    },
    input: Schemas_DisableOrganizationAdminAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const disassociateMemberOperation = () =>
  ({
    name: "DisassociateMember",
    method: "POST",
    path: "/members/disassociate/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateMemberRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DisassociateMemberRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const enableMacieOperation = () =>
  ({
    name: "EnableMacie",
    method: "POST",
    path: "/macie",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableMacieRequest.mapFields(
        FxStruct_pick(["clientToken", "findingPublishingFrequency", "status"]),
      ),
    },
    input: Schemas_EnableMacieRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const enableOrganizationAdminAccountOperation = () =>
  ({
    name: "EnableOrganizationAdminAccount",
    method: "POST",
    path: "/admin",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableOrganizationAdminAccountRequest.mapFields(
        FxStruct_pick(["clientToken", "adminAccountId"]),
      ),
    },
    input: Schemas_EnableOrganizationAdminAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getAllowListOperation = () =>
  ({
    name: "GetAllowList",
    method: "GET",
    path: "/allow-lists/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAllowListRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetAllowListRequest,
    output: Schemas_GetAllowListResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getAutomatedDiscoveryConfigurationOperation = () =>
  ({
    name: "GetAutomatedDiscoveryConfiguration",
    method: "GET",
    path: "/automated-discovery/configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAutomatedDiscoveryConfigurationRequest,
    output: Schemas_GetAutomatedDiscoveryConfigurationResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getBucketStatisticsOperation = () =>
  ({
    name: "GetBucketStatistics",
    method: "POST",
    path: "/datasources/s3/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetBucketStatisticsRequest.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_GetBucketStatisticsRequest,
    output: Schemas_GetBucketStatisticsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getClassificationExportConfigurationOperation = () =>
  ({
    name: "GetClassificationExportConfiguration",
    method: "GET",
    path: "/classification-export-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetClassificationExportConfigurationRequest,
    output: Schemas_GetClassificationExportConfigurationResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getClassificationScopeOperation = () =>
  ({
    name: "GetClassificationScope",
    method: "GET",
    path: "/classification-scopes/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetClassificationScopeRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_GetClassificationScopeRequest,
    output: Schemas_GetClassificationScopeResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getCustomDataIdentifierOperation = () =>
  ({
    name: "GetCustomDataIdentifier",
    method: "GET",
    path: "/custom-data-identifiers/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCustomDataIdentifierRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_GetCustomDataIdentifierRequest,
    output: Schemas_GetCustomDataIdentifierResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getFindingStatisticsOperation = () =>
  ({
    name: "GetFindingStatistics",
    method: "POST",
    path: "/findings/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFindingStatisticsRequest.mapFields(
        FxStruct_pick(["size", "findingCriteria", "groupBy", "sortCriteria"]),
      ),
    },
    input: Schemas_GetFindingStatisticsRequest,
    output: Schemas_GetFindingStatisticsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getFindingsOperation = () =>
  ({
    name: "GetFindings",
    method: "POST",
    path: "/findings/describe",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFindingsRequest.mapFields(
        FxStruct_pick(["findingIds", "sortCriteria"]),
      ),
    },
    input: Schemas_GetFindingsRequest,
    output: Schemas_GetFindingsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getFindingsFilterOperation = () =>
  ({
    name: "GetFindingsFilter",
    method: "GET",
    path: "/findingsfilters/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFindingsFilterRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetFindingsFilterRequest,
    output: Schemas_GetFindingsFilterResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getFindingsPublicationConfigurationOperation = () =>
  ({
    name: "GetFindingsPublicationConfiguration",
    method: "GET",
    path: "/findings-publication-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetFindingsPublicationConfigurationRequest,
    output: Schemas_GetFindingsPublicationConfigurationResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getMacieSessionOperation = () =>
  ({
    name: "GetMacieSession",
    method: "GET",
    path: "/macie",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetMacieSessionRequest,
    output: Schemas_GetMacieSessionResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getMemberOperation = () =>
  ({
    name: "GetMember",
    method: "GET",
    path: "/members/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMemberRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetMemberRequest,
    output: Schemas_GetMemberResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getResourceProfileOperation = () =>
  ({
    name: "GetResourceProfile",
    method: "GET",
    path: "/resource-profiles",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetResourceProfileRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_GetResourceProfileRequest,
    output: Schemas_GetResourceProfileResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getRevealConfigurationOperation = () =>
  ({
    name: "GetRevealConfiguration",
    method: "GET",
    path: "/reveal-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetRevealConfigurationRequest,
    output: Schemas_GetRevealConfigurationResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getSensitiveDataOccurrencesOperation = () =>
  ({
    name: "GetSensitiveDataOccurrences",
    method: "GET",
    path: "/findings/:findingId/reveal",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSensitiveDataOccurrencesRequest.mapFields(
        FxStruct_pick(["findingId"]),
      ),
    },
    input: Schemas_GetSensitiveDataOccurrencesRequest,
    output: Schemas_GetSensitiveDataOccurrencesResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorUnprocessableEntityException,
    ],
  }) as const;

const getSensitiveDataOccurrencesAvailabilityOperation = () =>
  ({
    name: "GetSensitiveDataOccurrencesAvailability",
    method: "GET",
    path: "/findings/:findingId/reveal/availability",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSensitiveDataOccurrencesAvailabilityRequest.mapFields(
        FxStruct_pick(["findingId"]),
      ),
    },
    input: Schemas_GetSensitiveDataOccurrencesAvailabilityRequest,
    output: Schemas_GetSensitiveDataOccurrencesAvailabilityResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
    ],
  }) as const;

const getSensitivityInspectionTemplateOperation = () =>
  ({
    name: "GetSensitivityInspectionTemplate",
    method: "GET",
    path: "/templates/sensitivity-inspections/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSensitivityInspectionTemplateRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_GetSensitivityInspectionTemplateRequest,
    output: Schemas_GetSensitivityInspectionTemplateResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getUsageStatisticsOperation = () =>
  ({
    name: "GetUsageStatistics",
    method: "POST",
    path: "/usage/statistics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetUsageStatisticsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "sortBy",
          "filterBy",
          "timeRange",
        ]),
      ),
    },
    input: Schemas_GetUsageStatisticsRequest,
    output: Schemas_GetUsageStatisticsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const getUsageTotalsOperation = () =>
  ({
    name: "GetUsageTotals",
    method: "GET",
    path: "/usage",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetUsageTotalsRequest.mapFields(
        FxStruct_pick(["timeRange"]),
      ),
    },
    input: Schemas_GetUsageTotalsRequest,
    output: Schemas_GetUsageTotalsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listAllowListsOperation = () =>
  ({
    name: "ListAllowLists",
    method: "GET",
    path: "/allow-lists",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAllowListsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAllowListsRequest,
    output: Schemas_ListAllowListsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listAutomatedDiscoveryAccountsOperation = () =>
  ({
    name: "ListAutomatedDiscoveryAccounts",
    method: "GET",
    path: "/automated-discovery/accounts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAutomatedDiscoveryAccountsRequest.mapFields(
        FxStruct_pick(["accountIds", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAutomatedDiscoveryAccountsRequest,
    output: Schemas_ListAutomatedDiscoveryAccountsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listClassificationJobsOperation = () =>
  ({
    name: "ListClassificationJobs",
    method: "POST",
    path: "/jobs/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListClassificationJobsRequest.mapFields(
        FxStruct_pick([
          "filterCriteria",
          "maxResults",
          "nextToken",
          "sortCriteria",
        ]),
      ),
    },
    input: Schemas_ListClassificationJobsRequest,
    output: Schemas_ListClassificationJobsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listClassificationScopesOperation = () =>
  ({
    name: "ListClassificationScopes",
    method: "GET",
    path: "/classification-scopes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListClassificationScopesRequest.mapFields(
        FxStruct_pick(["nextToken", "name"]),
      ),
    },
    input: Schemas_ListClassificationScopesRequest,
    output: Schemas_ListClassificationScopesResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listCustomDataIdentifiersOperation = () =>
  ({
    name: "ListCustomDataIdentifiers",
    method: "POST",
    path: "/custom-data-identifiers/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCustomDataIdentifiersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCustomDataIdentifiersRequest,
    output: Schemas_ListCustomDataIdentifiersResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listFindingsOperation = () =>
  ({
    name: "ListFindings",
    method: "POST",
    path: "/findings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFindingsRequest.mapFields(
        FxStruct_pick([
          "findingCriteria",
          "maxResults",
          "nextToken",
          "sortCriteria",
        ]),
      ),
    },
    input: Schemas_ListFindingsRequest,
    output: Schemas_ListFindingsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listFindingsFiltersOperation = () =>
  ({
    name: "ListFindingsFilters",
    method: "GET",
    path: "/findingsfilters",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFindingsFiltersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListFindingsFiltersRequest,
    output: Schemas_ListFindingsFiltersResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listInvitationsOperation = () =>
  ({
    name: "ListInvitations",
    method: "GET",
    path: "/invitations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInvitationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListInvitationsRequest,
    output: Schemas_ListInvitationsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listManagedDataIdentifiersOperation = () =>
  ({
    name: "ListManagedDataIdentifiers",
    method: "POST",
    path: "/managed-data-identifiers/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListManagedDataIdentifiersRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ListManagedDataIdentifiersRequest,
    output: Schemas_ListManagedDataIdentifiersResponseContent,
    errors: [],
  }) as const;

const listMembersOperation = () =>
  ({
    name: "ListMembers",
    method: "GET",
    path: "/members",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMembersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "onlyAssociated"]),
      ),
    },
    input: Schemas_ListMembersRequest,
    output: Schemas_ListMembersResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listOrganizationAdminAccountsOperation = () =>
  ({
    name: "ListOrganizationAdminAccounts",
    method: "GET",
    path: "/admin",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListOrganizationAdminAccountsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListOrganizationAdminAccountsRequest,
    output: Schemas_ListOrganizationAdminAccountsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listResourceProfileArtifactsOperation = () =>
  ({
    name: "ListResourceProfileArtifacts",
    method: "GET",
    path: "/resource-profiles/artifacts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceProfileArtifactsRequest.mapFields(
        FxStruct_pick(["nextToken", "resourceArn"]),
      ),
    },
    input: Schemas_ListResourceProfileArtifactsRequest,
    output: Schemas_ListResourceProfileArtifactsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listResourceProfileDetectionsOperation = () =>
  ({
    name: "ListResourceProfileDetections",
    method: "GET",
    path: "/resource-profiles/detections",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceProfileDetectionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "resourceArn"]),
      ),
    },
    input: Schemas_ListResourceProfileDetectionsRequest,
    output: Schemas_ListResourceProfileDetectionsResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const listSensitivityInspectionTemplatesOperation = () =>
  ({
    name: "ListSensitivityInspectionTemplates",
    method: "GET",
    path: "/templates/sensitivity-inspections",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSensitivityInspectionTemplatesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSensitivityInspectionTemplatesRequest,
    output: Schemas_ListSensitivityInspectionTemplatesResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
    errors: [],
  }) as const;

const putClassificationExportConfigurationOperation = () =>
  ({
    name: "PutClassificationExportConfiguration",
    method: "PUT",
    path: "/classification-export-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutClassificationExportConfigurationRequest.mapFields(
        FxStruct_pick(["configuration"]),
      ),
    },
    input: Schemas_PutClassificationExportConfigurationRequest,
    output: Schemas_PutClassificationExportConfigurationResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const putFindingsPublicationConfigurationOperation = () =>
  ({
    name: "PutFindingsPublicationConfiguration",
    method: "PUT",
    path: "/findings-publication-configuration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutFindingsPublicationConfigurationRequest.mapFields(
        FxStruct_pick(["securityHubConfiguration", "clientToken"]),
      ),
    },
    input: Schemas_PutFindingsPublicationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const searchResourcesOperation = () =>
  ({
    name: "SearchResources",
    method: "POST",
    path: "/datasources/search-resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchResourcesRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "bucketCriteria",
          "sortCriteria",
        ]),
      ),
    },
    input: Schemas_SearchResourcesRequest,
    output: Schemas_SearchResourcesResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
    errors: [],
  }) as const;

const testCustomDataIdentifierOperation = () =>
  ({
    name: "TestCustomDataIdentifier",
    method: "POST",
    path: "/custom-data-identifiers/test",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TestCustomDataIdentifierRequest.mapFields(
        FxStruct_pick([
          "regex",
          "keywords",
          "ignoreWords",
          "maximumMatchDistance",
          "sampleText",
        ]),
      ),
    },
    input: Schemas_TestCustomDataIdentifierRequest,
    output: Schemas_TestCustomDataIdentifierResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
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
    errors: [],
  }) as const;

const updateAllowListOperation = () =>
  ({
    name: "UpdateAllowList",
    method: "PUT",
    path: "/allow-lists/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAllowListRequest.mapFields(FxStruct_pick(["id"])),
      payload: Schemas_UpdateAllowListRequest.mapFields(
        FxStruct_pick(["criteria", "name", "description"]),
      ),
    },
    input: Schemas_UpdateAllowListRequest,
    output: Schemas_UpdateAllowListResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateAutomatedDiscoveryConfigurationOperation = () =>
  ({
    name: "UpdateAutomatedDiscoveryConfiguration",
    method: "PUT",
    path: "/automated-discovery/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAutomatedDiscoveryConfigurationRequest.mapFields(
        FxStruct_pick(["autoEnableOrganizationMembers", "status"]),
      ),
    },
    input: Schemas_UpdateAutomatedDiscoveryConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateClassificationJobOperation = () =>
  ({
    name: "UpdateClassificationJob",
    method: "PATCH",
    path: "/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateClassificationJobRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
      payload: Schemas_UpdateClassificationJobRequest.mapFields(
        FxStruct_pick(["jobStatus"]),
      ),
    },
    input: Schemas_UpdateClassificationJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateClassificationScopeOperation = () =>
  ({
    name: "UpdateClassificationScope",
    method: "PATCH",
    path: "/classification-scopes/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateClassificationScopeRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateClassificationScopeRequest.mapFields(
        FxStruct_pick(["s3"]),
      ),
    },
    input: Schemas_UpdateClassificationScopeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateFindingsFilterOperation = () =>
  ({
    name: "UpdateFindingsFilter",
    method: "PATCH",
    path: "/findingsfilters/:id",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateFindingsFilterRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateFindingsFilterRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "findingCriteria",
          "name",
          "action",
          "description",
          "position",
        ]),
      ),
    },
    input: Schemas_UpdateFindingsFilterRequest,
    output: Schemas_UpdateFindingsFilterResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateMacieSessionOperation = () =>
  ({
    name: "UpdateMacieSession",
    method: "PATCH",
    path: "/macie",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateMacieSessionRequest.mapFields(
        FxStruct_pick(["findingPublishingFrequency", "status"]),
      ),
    },
    input: Schemas_UpdateMacieSessionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateMemberSessionOperation = () =>
  ({
    name: "UpdateMemberSession",
    method: "PATCH",
    path: "/macie/members/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMemberSessionRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateMemberSessionRequest.mapFields(
        FxStruct_pick(["status"]),
      ),
    },
    input: Schemas_UpdateMemberSessionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateOrganizationConfigurationOperation = () =>
  ({
    name: "UpdateOrganizationConfiguration",
    method: "PATCH",
    path: "/admin/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateOrganizationConfigurationRequest.mapFields(
        FxStruct_pick(["autoEnable"]),
      ),
    },
    input: Schemas_UpdateOrganizationConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorConflictException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateResourceProfileOperation = () =>
  ({
    name: "UpdateResourceProfile",
    method: "PATCH",
    path: "/resource-profiles",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UpdateResourceProfileRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_UpdateResourceProfileRequest.mapFields(
        FxStruct_pick(["sensitivityScoreOverride"]),
      ),
    },
    input: Schemas_UpdateResourceProfileRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateResourceProfileDetectionsOperation = () =>
  ({
    name: "UpdateResourceProfileDetections",
    method: "PATCH",
    path: "/resource-profiles/detections",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UpdateResourceProfileDetectionsRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_UpdateResourceProfileDetectionsRequest.mapFields(
        FxStruct_pick(["suppressDataIdentifiers"]),
      ),
    },
    input: Schemas_UpdateResourceProfileDetectionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorServiceQuotaExceededException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateRevealConfigurationOperation = () =>
  ({
    name: "UpdateRevealConfiguration",
    method: "PUT",
    path: "/reveal-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateRevealConfigurationRequest.mapFields(
        FxStruct_pick(["configuration", "retrievalConfiguration"]),
      ),
    },
    input: Schemas_UpdateRevealConfigurationRequest,
    output: Schemas_UpdateRevealConfigurationResponseContent,
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

const updateSensitivityInspectionTemplateOperation = () =>
  ({
    name: "UpdateSensitivityInspectionTemplate",
    method: "PUT",
    path: "/templates/sensitivity-inspections/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSensitivityInspectionTemplateRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateSensitivityInspectionTemplateRequest.mapFields(
        FxStruct_pick(["excludes", "description", "includes"]),
      ),
    },
    input: Schemas_UpdateSensitivityInspectionTemplateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      macie2ErrorAccessDeniedException,
      macie2ErrorInternalServerException,
      macie2ErrorResourceNotFoundException,
      macie2ErrorThrottlingException,
      macie2ErrorValidationException,
    ],
  }) as const;

/** Accepts an Amazon Macie membership invitation that was received from a specific account. Success means AWS accepted the request. */
export const makeAcceptInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(acceptInvitationOperation()),
  );

/** Retrieves information about one or more custom data identifiers. */
export const makeBatchGetCustomDataIdentifiers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(batchGetCustomDataIdentifiersOperation()),
  );

/** Changes the status of automated sensitive data discovery for one or more accounts. */
export const makeBatchUpdateAutomatedDiscoveryAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      batchUpdateAutomatedDiscoveryAccountsOperation(),
    ),
  );

/** Creates and defines the settings for an allow list. */
export const makeCreateAllowList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(createAllowListOperation()),
  );

/** Creates and defines the settings for a classification job. */
export const makeCreateClassificationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(createClassificationJobOperation()),
  );

/** Creates and defines the criteria and other settings for a custom data identifier. */
export const makeCreateCustomDataIdentifier = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(createCustomDataIdentifierOperation()),
  );

/** Creates and defines the criteria and other settings for a findings filter. */
export const makeCreateFindingsFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(createFindingsFilterOperation()),
  );

/** Sends an Amazon Macie membership invitation to one or more accounts. */
export const makeCreateInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(createInvitationsOperation()),
  );

/** Associates an account with an Amazon Macie administrator account. */
export const makeCreateMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(createMemberOperation()),
  );

/** Creates sample findings. Success means AWS accepted the request. */
export const makeCreateSampleFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(createSampleFindingsOperation()),
  );

/** Declines Amazon Macie membership invitations that were received from specific accounts. */
export const makeDeclineInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(declineInvitationsOperation()),
  );

/** Deletes an allow list. Success means AWS accepted the request. */
export const makeDeleteAllowList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(deleteAllowListOperation()),
  );

/** Soft deletes a custom data identifier. Success means AWS accepted the request. */
export const makeDeleteCustomDataIdentifier = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(deleteCustomDataIdentifierOperation()),
  );

/** Deletes a findings filter. Success means AWS accepted the request. */
export const makeDeleteFindingsFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(deleteFindingsFilterOperation()),
  );

/** Deletes Amazon Macie membership invitations that were received from specific accounts. */
export const makeDeleteInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(deleteInvitationsOperation()),
  );

/** Deletes the association between an Amazon Macie administrator account and an account. Success means AWS accepted the request. */
export const makeDeleteMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(deleteMemberOperation()),
  );

/** Retrieves (queries) statistical data and other information about one or more S3 buckets that Amazon Macie monitors and analyzes for an account. This call returns one page. Use describeBucketsPages to read subsequent pages. */
export const makeDescribeBuckets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(describeBucketsOperation()),
  );

/** Retrieves the status and settings for a classification job. */
export const makeDescribeClassificationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(describeClassificationJobOperation()),
  );

/** Retrieves the Amazon Macie configuration settings for an organization in Organizations. */
export const makeDescribeOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      describeOrganizationConfigurationOperation(),
    ),
  );

/** Disables Amazon Macie and deletes all settings and resources for a Macie account. Success means AWS accepted the request. */
export const makeDisableMacie = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(disableMacieOperation()),
  );

/** Disables an account as the delegated Amazon Macie administrator account for an organization in Organizations. Success means AWS accepted the request. */
export const makeDisableOrganizationAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      disableOrganizationAdminAccountOperation(),
    ),
  );

/** Disassociates a member account from its Amazon Macie administrator account. Success means AWS accepted the request. */
export const makeDisassociateFromAdministratorAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      disassociateFromAdministratorAccountOperation(),
    ),
  );

/** (Deprecated) Disassociates a member account from its Amazon Macie administrator account. This operation has been replaced by the DisassociateFromAdministratorAccount operation. Success means AWS accepted the request. */
export const makeDisassociateFromMasterAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(disassociateFromMasterAccountOperation()),
  );

/** Disassociates an Amazon Macie administrator account from a member account. Success means AWS accepted the request. */
export const makeDisassociateMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(disassociateMemberOperation()),
  );

/** Enables Amazon Macie and specifies the configuration settings for a Macie account. Success means AWS accepted the request. */
export const makeEnableMacie = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(enableMacieOperation()),
  );

/** Designates an account as the delegated Amazon Macie administrator account for an organization in Organizations. Success means AWS accepted the request. */
export const makeEnableOrganizationAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(enableOrganizationAdminAccountOperation()),
  );

/** Retrieves information about the Amazon Macie administrator account for an account. */
export const makeGetAdministratorAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getAdministratorAccountOperation()),
  );

/** Retrieves the settings and status of an allow list. */
export const makeGetAllowList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getAllowListOperation()),
  );

/** Retrieves the configuration settings and status of automated sensitive data discovery for an organization or standalone account. */
export const makeGetAutomatedDiscoveryConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      getAutomatedDiscoveryConfigurationOperation(),
    ),
  );

/** Retrieves (queries) aggregated statistical data about all the S3 buckets that Amazon Macie monitors and analyzes for an account. */
export const makeGetBucketStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getBucketStatisticsOperation()),
  );

/** Retrieves the configuration settings for storing data classification results. */
export const makeGetClassificationExportConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      getClassificationExportConfigurationOperation(),
    ),
  );

/** Retrieves the classification scope settings for an account. */
export const makeGetClassificationScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getClassificationScopeOperation()),
  );

/** Retrieves the criteria and other settings for a custom data identifier. */
export const makeGetCustomDataIdentifier = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getCustomDataIdentifierOperation()),
  );

/** Retrieves (queries) aggregated statistical data about findings. */
export const makeGetFindingStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getFindingStatisticsOperation()),
  );

/** Retrieves the details of one or more findings. */
export const makeGetFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getFindingsOperation()),
  );

/** Retrieves the criteria and other settings for a findings filter. */
export const makeGetFindingsFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getFindingsFilterOperation()),
  );

/** Retrieves the configuration settings for publishing findings to Security Hub. */
export const makeGetFindingsPublicationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      getFindingsPublicationConfigurationOperation(),
    ),
  );

/** Retrieves the count of Amazon Macie membership invitations that were received by an account. */
export const makeGetInvitationsCount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getInvitationsCountOperation()),
  );

/** Retrieves the status and configuration settings for an Amazon Macie account. */
export const makeGetMacieSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getMacieSessionOperation()),
  );

/** (Deprecated) Retrieves information about the Amazon Macie administrator account for an account. This operation has been replaced by the GetAdministratorAccount operation. */
export const makeGetMasterAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getMasterAccountOperation()),
  );

/** Retrieves information about an account that's associated with an Amazon Macie administrator account. */
export const makeGetMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getMemberOperation()),
  );

/** Retrieves (queries) sensitive data discovery statistics and the sensitivity score for an S3 bucket. */
export const makeGetResourceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getResourceProfileOperation()),
  );

/** Retrieves the status and configuration settings for retrieving occurrences of sensitive data reported by findings. */
export const makeGetRevealConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getRevealConfigurationOperation()),
  );

/** Retrieves occurrences of sensitive data reported by a finding. */
export const makeGetSensitiveDataOccurrences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getSensitiveDataOccurrencesOperation()),
  );

/** Checks whether occurrences of sensitive data can be retrieved for a finding. */
export const makeGetSensitiveDataOccurrencesAvailability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      getSensitiveDataOccurrencesAvailabilityOperation(),
    ),
  );

/** Retrieves the settings for the sensitivity inspection template for an account. */
export const makeGetSensitivityInspectionTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      getSensitivityInspectionTemplateOperation(),
    ),
  );

/** Retrieves (queries) quotas and aggregated usage data for one or more accounts. This call returns one page. Use getUsageStatisticsPages to read subsequent pages. */
export const makeGetUsageStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getUsageStatisticsOperation()),
  );

/** Retrieves (queries) aggregated usage data for an account. */
export const makeGetUsageTotals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(getUsageTotalsOperation()),
  );

/** Retrieves a subset of information about all the allow lists for an account. This call returns one page. Use listAllowListsPages to read subsequent pages. */
export const makeListAllowLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listAllowListsOperation()),
  );

/** Retrieves the status of automated sensitive data discovery for one or more accounts. This call returns one page. Use listAutomatedDiscoveryAccountsPages to read subsequent pages. */
export const makeListAutomatedDiscoveryAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listAutomatedDiscoveryAccountsOperation()),
  );

/** Retrieves a subset of information about one or more classification jobs. This call returns one page. Use listClassificationJobsPages to read subsequent pages. */
export const makeListClassificationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listClassificationJobsOperation()),
  );

/** Retrieves a subset of information about the classification scope for an account. This call returns one page. Use listClassificationScopesPages to read subsequent pages. */
export const makeListClassificationScopes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listClassificationScopesOperation()),
  );

/** Retrieves a subset of information about the custom data identifiers for an account. This call returns one page. Use listCustomDataIdentifiersPages to read subsequent pages. */
export const makeListCustomDataIdentifiers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listCustomDataIdentifiersOperation()),
  );

/** Retrieves a subset of information about one or more findings. This call returns one page. Use listFindingsPages to read subsequent pages. */
export const makeListFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listFindingsOperation()),
  );

/** Retrieves a subset of information about all the findings filters for an account. This call returns one page. Use listFindingsFiltersPages to read subsequent pages. */
export const makeListFindingsFilters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listFindingsFiltersOperation()),
  );

/** Retrieves information about Amazon Macie membership invitations that were received by an account. This call returns one page. Use listInvitationsPages to read subsequent pages. */
export const makeListInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listInvitationsOperation()),
  );

/** Retrieves information about all the managed data identifiers that Amazon Macie currently provides. This call returns one page. Use listManagedDataIdentifiersPages to read subsequent pages. */
export const makeListManagedDataIdentifiers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listManagedDataIdentifiersOperation()),
  );

/** Retrieves information about the accounts that are associated with an Amazon Macie administrator account. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listMembersOperation()),
  );

/** Retrieves information about the delegated Amazon Macie administrator account for an organization in Organizations. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
export const makeListOrganizationAdminAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listOrganizationAdminAccountsOperation()),
  );

/** Retrieves information about objects that Amazon Macie selected from an S3 bucket for automated sensitive data discovery. This call returns one page. Use listResourceProfileArtifactsPages to read subsequent pages. */
export const makeListResourceProfileArtifacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listResourceProfileArtifactsOperation()),
  );

/** Retrieves information about the types and amount of sensitive data that Amazon Macie found in an S3 bucket. This call returns one page. Use listResourceProfileDetectionsPages to read subsequent pages. */
export const makeListResourceProfileDetections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listResourceProfileDetectionsOperation()),
  );

/** Retrieves a subset of information about the sensitivity inspection template for an account. This call returns one page. Use listSensitivityInspectionTemplatesPages to read subsequent pages. */
export const makeListSensitivityInspectionTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      listSensitivityInspectionTemplatesOperation(),
    ),
  );

/** Retrieves the tags (keys and values) that are associated with an Amazon Macie resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(listTagsForResourceOperation()),
  );

/** Adds or updates the configuration settings for storing data classification results. */
export const makePutClassificationExportConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      putClassificationExportConfigurationOperation(),
    ),
  );

/** Updates the configuration settings for publishing findings to Security Hub. Success means AWS accepted the request. */
export const makePutFindingsPublicationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      putFindingsPublicationConfigurationOperation(),
    ),
  );

/** Retrieves (queries) statistical data and other information about Amazon Web Services resources that Amazon Macie monitors and analyzes for an account. This call returns one page. Use searchResourcesPages to read subsequent pages. */
export const makeSearchResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(searchResourcesOperation()),
  );

/** Adds or updates one or more tags (keys and values) that are associated with an Amazon Macie resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(tagResourceOperation()),
  );

/** Tests criteria for a custom data identifier. */
export const makeTestCustomDataIdentifier = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(testCustomDataIdentifierOperation()),
  );

/** Removes one or more tags (keys and values) from an Amazon Macie resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(untagResourceOperation()),
  );

/** Updates the settings for an allow list. */
export const makeUpdateAllowList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(updateAllowListOperation()),
  );

/** Changes the configuration settings and status of automated sensitive data discovery for an organization or standalone account. Success means AWS accepted the request. */
export const makeUpdateAutomatedDiscoveryConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      updateAutomatedDiscoveryConfigurationOperation(),
    ),
  );

/** Changes the status of a classification job. Success means AWS accepted the request. */
export const makeUpdateClassificationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(updateClassificationJobOperation()),
  );

/** Updates the classification scope settings for an account. Success means AWS accepted the request. */
export const makeUpdateClassificationScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(updateClassificationScopeOperation()),
  );

/** Updates the criteria and other settings for a findings filter. */
export const makeUpdateFindingsFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(updateFindingsFilterOperation()),
  );

/** Suspends or re-enables Amazon Macie, or updates the configuration settings for a Macie account. Success means AWS accepted the request. */
export const makeUpdateMacieSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(updateMacieSessionOperation()),
  );

/** Enables an Amazon Macie administrator to suspend or re-enable Macie for a member account. Success means AWS accepted the request. */
export const makeUpdateMemberSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(updateMemberSessionOperation()),
  );

/** Updates the Amazon Macie configuration settings for an organization in Organizations. Success means AWS accepted the request. */
export const makeUpdateOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      updateOrganizationConfigurationOperation(),
    ),
  );

/** Updates the sensitivity score for an S3 bucket. Success means AWS accepted the request. */
export const makeUpdateResourceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(updateResourceProfileOperation()),
  );

/** Updates the sensitivity scoring settings for an S3 bucket. Success means AWS accepted the request. */
export const makeUpdateResourceProfileDetections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      updateResourceProfileDetectionsOperation(),
    ),
  );

/** Updates the status and configuration settings for retrieving occurrences of sensitive data reported by findings. */
export const makeUpdateRevealConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(updateRevealConfigurationOperation()),
  );

/** Updates the settings for the sensitivity inspection template for an account. Success means AWS accepted the request. */
export const makeUpdateSensitivityInspectionTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(macie2Service)(
      updateSensitivityInspectionTemplateOperation(),
    ),
  );

/** The makeMacie2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMacie2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(macie2Service);
    const bindOperationPages = aws.bindOperationPages(macie2Service);
    const describeBucketsOperationDefinition = describeBucketsOperation();
    const getUsageStatisticsOperationDefinition = getUsageStatisticsOperation();
    const listAllowListsOperationDefinition = listAllowListsOperation();
    const listAutomatedDiscoveryAccountsOperationDefinition =
      listAutomatedDiscoveryAccountsOperation();
    const listClassificationJobsOperationDefinition =
      listClassificationJobsOperation();
    const listClassificationScopesOperationDefinition =
      listClassificationScopesOperation();
    const listCustomDataIdentifiersOperationDefinition =
      listCustomDataIdentifiersOperation();
    const listFindingsOperationDefinition = listFindingsOperation();
    const listFindingsFiltersOperationDefinition =
      listFindingsFiltersOperation();
    const listInvitationsOperationDefinition = listInvitationsOperation();
    const listManagedDataIdentifiersOperationDefinition =
      listManagedDataIdentifiersOperation();
    const listMembersOperationDefinition = listMembersOperation();
    const listOrganizationAdminAccountsOperationDefinition =
      listOrganizationAdminAccountsOperation();
    const listResourceProfileArtifactsOperationDefinition =
      listResourceProfileArtifactsOperation();
    const listResourceProfileDetectionsOperationDefinition =
      listResourceProfileDetectionsOperation();
    const listSensitivityInspectionTemplatesOperationDefinition =
      listSensitivityInspectionTemplatesOperation();
    const searchResourcesOperationDefinition = searchResourcesOperation();
    return {
      /** Accepts an Amazon Macie membership invitation that was received from a specific account. Success means AWS accepted the request. */
      acceptInvitation: bindOperation(acceptInvitationOperation()),
      /** Retrieves information about one or more custom data identifiers. */
      batchGetCustomDataIdentifiers: bindOperation(
        batchGetCustomDataIdentifiersOperation(),
      ),
      /** Changes the status of automated sensitive data discovery for one or more accounts. */
      batchUpdateAutomatedDiscoveryAccounts: bindOperation(
        batchUpdateAutomatedDiscoveryAccountsOperation(),
      ),
      /** Creates and defines the settings for an allow list. */
      createAllowList: bindOperation(createAllowListOperation()),
      /** Creates and defines the settings for a classification job. */
      createClassificationJob: bindOperation(
        createClassificationJobOperation(),
      ),
      /** Creates and defines the criteria and other settings for a custom data identifier. */
      createCustomDataIdentifier: bindOperation(
        createCustomDataIdentifierOperation(),
      ),
      /** Creates and defines the criteria and other settings for a findings filter. */
      createFindingsFilter: bindOperation(createFindingsFilterOperation()),
      /** Sends an Amazon Macie membership invitation to one or more accounts. */
      createInvitations: bindOperation(createInvitationsOperation()),
      /** Associates an account with an Amazon Macie administrator account. */
      createMember: bindOperation(createMemberOperation()),
      /** Creates sample findings. Success means AWS accepted the request. */
      createSampleFindings: bindOperation(createSampleFindingsOperation()),
      /** Declines Amazon Macie membership invitations that were received from specific accounts. */
      declineInvitations: bindOperation(declineInvitationsOperation()),
      /** Deletes an allow list. Success means AWS accepted the request. */
      deleteAllowList: bindOperation(deleteAllowListOperation()),
      /** Soft deletes a custom data identifier. Success means AWS accepted the request. */
      deleteCustomDataIdentifier: bindOperation(
        deleteCustomDataIdentifierOperation(),
      ),
      /** Deletes a findings filter. Success means AWS accepted the request. */
      deleteFindingsFilter: bindOperation(deleteFindingsFilterOperation()),
      /** Deletes Amazon Macie membership invitations that were received from specific accounts. */
      deleteInvitations: bindOperation(deleteInvitationsOperation()),
      /** Deletes the association between an Amazon Macie administrator account and an account. Success means AWS accepted the request. */
      deleteMember: bindOperation(deleteMemberOperation()),
      /** Retrieves (queries) statistical data and other information about one or more S3 buckets that Amazon Macie monitors and analyzes for an account. This call returns one page. Use describeBucketsPages to read subsequent pages. */
      describeBuckets: bindOperation(describeBucketsOperationDefinition),
      /** Retrieves the status and settings for a classification job. */
      describeClassificationJob: bindOperation(
        describeClassificationJobOperation(),
      ),
      /** Retrieves the Amazon Macie configuration settings for an organization in Organizations. */
      describeOrganizationConfiguration: bindOperation(
        describeOrganizationConfigurationOperation(),
      ),
      /** Disables Amazon Macie and deletes all settings and resources for a Macie account. Success means AWS accepted the request. */
      disableMacie: bindOperation(disableMacieOperation()),
      /** Disables an account as the delegated Amazon Macie administrator account for an organization in Organizations. Success means AWS accepted the request. */
      disableOrganizationAdminAccount: bindOperation(
        disableOrganizationAdminAccountOperation(),
      ),
      /** Disassociates a member account from its Amazon Macie administrator account. Success means AWS accepted the request. */
      disassociateFromAdministratorAccount: bindOperation(
        disassociateFromAdministratorAccountOperation(),
      ),
      /** (Deprecated) Disassociates a member account from its Amazon Macie administrator account. This operation has been replaced by the DisassociateFromAdministratorAccount operation. Success means AWS accepted the request. */
      disassociateFromMasterAccount: bindOperation(
        disassociateFromMasterAccountOperation(),
      ),
      /** Disassociates an Amazon Macie administrator account from a member account. Success means AWS accepted the request. */
      disassociateMember: bindOperation(disassociateMemberOperation()),
      /** Enables Amazon Macie and specifies the configuration settings for a Macie account. Success means AWS accepted the request. */
      enableMacie: bindOperation(enableMacieOperation()),
      /** Designates an account as the delegated Amazon Macie administrator account for an organization in Organizations. Success means AWS accepted the request. */
      enableOrganizationAdminAccount: bindOperation(
        enableOrganizationAdminAccountOperation(),
      ),
      /** Retrieves information about the Amazon Macie administrator account for an account. */
      getAdministratorAccount: bindOperation(
        getAdministratorAccountOperation(),
      ),
      /** Retrieves the settings and status of an allow list. */
      getAllowList: bindOperation(getAllowListOperation()),
      /** Retrieves the configuration settings and status of automated sensitive data discovery for an organization or standalone account. */
      getAutomatedDiscoveryConfiguration: bindOperation(
        getAutomatedDiscoveryConfigurationOperation(),
      ),
      /** Retrieves (queries) aggregated statistical data about all the S3 buckets that Amazon Macie monitors and analyzes for an account. */
      getBucketStatistics: bindOperation(getBucketStatisticsOperation()),
      /** Retrieves the configuration settings for storing data classification results. */
      getClassificationExportConfiguration: bindOperation(
        getClassificationExportConfigurationOperation(),
      ),
      /** Retrieves the classification scope settings for an account. */
      getClassificationScope: bindOperation(getClassificationScopeOperation()),
      /** Retrieves the criteria and other settings for a custom data identifier. */
      getCustomDataIdentifier: bindOperation(
        getCustomDataIdentifierOperation(),
      ),
      /** Retrieves (queries) aggregated statistical data about findings. */
      getFindingStatistics: bindOperation(getFindingStatisticsOperation()),
      /** Retrieves the details of one or more findings. */
      getFindings: bindOperation(getFindingsOperation()),
      /** Retrieves the criteria and other settings for a findings filter. */
      getFindingsFilter: bindOperation(getFindingsFilterOperation()),
      /** Retrieves the configuration settings for publishing findings to Security Hub. */
      getFindingsPublicationConfiguration: bindOperation(
        getFindingsPublicationConfigurationOperation(),
      ),
      /** Retrieves the count of Amazon Macie membership invitations that were received by an account. */
      getInvitationsCount: bindOperation(getInvitationsCountOperation()),
      /** Retrieves the status and configuration settings for an Amazon Macie account. */
      getMacieSession: bindOperation(getMacieSessionOperation()),
      /** (Deprecated) Retrieves information about the Amazon Macie administrator account for an account. This operation has been replaced by the GetAdministratorAccount operation. */
      getMasterAccount: bindOperation(getMasterAccountOperation()),
      /** Retrieves information about an account that's associated with an Amazon Macie administrator account. */
      getMember: bindOperation(getMemberOperation()),
      /** Retrieves (queries) sensitive data discovery statistics and the sensitivity score for an S3 bucket. */
      getResourceProfile: bindOperation(getResourceProfileOperation()),
      /** Retrieves the status and configuration settings for retrieving occurrences of sensitive data reported by findings. */
      getRevealConfiguration: bindOperation(getRevealConfigurationOperation()),
      /** Retrieves occurrences of sensitive data reported by a finding. */
      getSensitiveDataOccurrences: bindOperation(
        getSensitiveDataOccurrencesOperation(),
      ),
      /** Checks whether occurrences of sensitive data can be retrieved for a finding. */
      getSensitiveDataOccurrencesAvailability: bindOperation(
        getSensitiveDataOccurrencesAvailabilityOperation(),
      ),
      /** Retrieves the settings for the sensitivity inspection template for an account. */
      getSensitivityInspectionTemplate: bindOperation(
        getSensitivityInspectionTemplateOperation(),
      ),
      /** Retrieves (queries) quotas and aggregated usage data for one or more accounts. This call returns one page. Use getUsageStatisticsPages to read subsequent pages. */
      getUsageStatistics: bindOperation(getUsageStatisticsOperationDefinition),
      /** Retrieves (queries) aggregated usage data for an account. */
      getUsageTotals: bindOperation(getUsageTotalsOperation()),
      /** Retrieves a subset of information about all the allow lists for an account. This call returns one page. Use listAllowListsPages to read subsequent pages. */
      listAllowLists: bindOperation(listAllowListsOperationDefinition),
      /** Retrieves the status of automated sensitive data discovery for one or more accounts. This call returns one page. Use listAutomatedDiscoveryAccountsPages to read subsequent pages. */
      listAutomatedDiscoveryAccounts: bindOperation(
        listAutomatedDiscoveryAccountsOperationDefinition,
      ),
      /** Retrieves a subset of information about one or more classification jobs. This call returns one page. Use listClassificationJobsPages to read subsequent pages. */
      listClassificationJobs: bindOperation(
        listClassificationJobsOperationDefinition,
      ),
      /** Retrieves a subset of information about the classification scope for an account. This call returns one page. Use listClassificationScopesPages to read subsequent pages. */
      listClassificationScopes: bindOperation(
        listClassificationScopesOperationDefinition,
      ),
      /** Retrieves a subset of information about the custom data identifiers for an account. This call returns one page. Use listCustomDataIdentifiersPages to read subsequent pages. */
      listCustomDataIdentifiers: bindOperation(
        listCustomDataIdentifiersOperationDefinition,
      ),
      /** Retrieves a subset of information about one or more findings. This call returns one page. Use listFindingsPages to read subsequent pages. */
      listFindings: bindOperation(listFindingsOperationDefinition),
      /** Retrieves a subset of information about all the findings filters for an account. This call returns one page. Use listFindingsFiltersPages to read subsequent pages. */
      listFindingsFilters: bindOperation(
        listFindingsFiltersOperationDefinition,
      ),
      /** Retrieves information about Amazon Macie membership invitations that were received by an account. This call returns one page. Use listInvitationsPages to read subsequent pages. */
      listInvitations: bindOperation(listInvitationsOperationDefinition),
      /** Retrieves information about all the managed data identifiers that Amazon Macie currently provides. This call returns one page. Use listManagedDataIdentifiersPages to read subsequent pages. */
      listManagedDataIdentifiers: bindOperation(
        listManagedDataIdentifiersOperationDefinition,
      ),
      /** Retrieves information about the accounts that are associated with an Amazon Macie administrator account. This call returns one page. Use listMembersPages to read subsequent pages. */
      listMembers: bindOperation(listMembersOperationDefinition),
      /** Retrieves information about the delegated Amazon Macie administrator account for an organization in Organizations. This call returns one page. Use listOrganizationAdminAccountsPages to read subsequent pages. */
      listOrganizationAdminAccounts: bindOperation(
        listOrganizationAdminAccountsOperationDefinition,
      ),
      /** Retrieves information about objects that Amazon Macie selected from an S3 bucket for automated sensitive data discovery. This call returns one page. Use listResourceProfileArtifactsPages to read subsequent pages. */
      listResourceProfileArtifacts: bindOperation(
        listResourceProfileArtifactsOperationDefinition,
      ),
      /** Retrieves information about the types and amount of sensitive data that Amazon Macie found in an S3 bucket. This call returns one page. Use listResourceProfileDetectionsPages to read subsequent pages. */
      listResourceProfileDetections: bindOperation(
        listResourceProfileDetectionsOperationDefinition,
      ),
      /** Retrieves a subset of information about the sensitivity inspection template for an account. This call returns one page. Use listSensitivityInspectionTemplatesPages to read subsequent pages. */
      listSensitivityInspectionTemplates: bindOperation(
        listSensitivityInspectionTemplatesOperationDefinition,
      ),
      /** Retrieves the tags (keys and values) that are associated with an Amazon Macie resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds or updates the configuration settings for storing data classification results. */
      putClassificationExportConfiguration: bindOperation(
        putClassificationExportConfigurationOperation(),
      ),
      /** Updates the configuration settings for publishing findings to Security Hub. Success means AWS accepted the request. */
      putFindingsPublicationConfiguration: bindOperation(
        putFindingsPublicationConfigurationOperation(),
      ),
      /** Retrieves (queries) statistical data and other information about Amazon Web Services resources that Amazon Macie monitors and analyzes for an account. This call returns one page. Use searchResourcesPages to read subsequent pages. */
      searchResources: bindOperation(searchResourcesOperationDefinition),
      /** Adds or updates one or more tags (keys and values) that are associated with an Amazon Macie resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Tests criteria for a custom data identifier. */
      testCustomDataIdentifier: bindOperation(
        testCustomDataIdentifierOperation(),
      ),
      /** Removes one or more tags (keys and values) from an Amazon Macie resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the settings for an allow list. */
      updateAllowList: bindOperation(updateAllowListOperation()),
      /** Changes the configuration settings and status of automated sensitive data discovery for an organization or standalone account. Success means AWS accepted the request. */
      updateAutomatedDiscoveryConfiguration: bindOperation(
        updateAutomatedDiscoveryConfigurationOperation(),
      ),
      /** Changes the status of a classification job. Success means AWS accepted the request. */
      updateClassificationJob: bindOperation(
        updateClassificationJobOperation(),
      ),
      /** Updates the classification scope settings for an account. Success means AWS accepted the request. */
      updateClassificationScope: bindOperation(
        updateClassificationScopeOperation(),
      ),
      /** Updates the criteria and other settings for a findings filter. */
      updateFindingsFilter: bindOperation(updateFindingsFilterOperation()),
      /** Suspends or re-enables Amazon Macie, or updates the configuration settings for a Macie account. Success means AWS accepted the request. */
      updateMacieSession: bindOperation(updateMacieSessionOperation()),
      /** Enables an Amazon Macie administrator to suspend or re-enable Macie for a member account. Success means AWS accepted the request. */
      updateMemberSession: bindOperation(updateMemberSessionOperation()),
      /** Updates the Amazon Macie configuration settings for an organization in Organizations. Success means AWS accepted the request. */
      updateOrganizationConfiguration: bindOperation(
        updateOrganizationConfigurationOperation(),
      ),
      /** Updates the sensitivity score for an S3 bucket. Success means AWS accepted the request. */
      updateResourceProfile: bindOperation(updateResourceProfileOperation()),
      /** Updates the sensitivity scoring settings for an S3 bucket. Success means AWS accepted the request. */
      updateResourceProfileDetections: bindOperation(
        updateResourceProfileDetectionsOperation(),
      ),
      /** Updates the status and configuration settings for retrieving occurrences of sensitive data reported by findings. */
      updateRevealConfiguration: bindOperation(
        updateRevealConfigurationOperation(),
      ),
      /** Updates the settings for the sensitivity inspection template for an account. Success means AWS accepted the request. */
      updateSensitivityInspectionTemplate: bindOperation(
        updateSensitivityInspectionTemplateOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeBucketsPages: bindOperationPages(
        describeBucketsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getUsageStatisticsPages: bindOperationPages(
        getUsageStatisticsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAllowListsPages: bindOperationPages(
        listAllowListsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomatedDiscoveryAccountsPages: bindOperationPages(
        listAutomatedDiscoveryAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClassificationJobsPages: bindOperationPages(
        listClassificationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClassificationScopesPages: bindOperationPages(
        listClassificationScopesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomDataIdentifiersPages: bindOperationPages(
        listCustomDataIdentifiersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingsPages: bindOperationPages(listFindingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingsFiltersPages: bindOperationPages(
        listFindingsFiltersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvitationsPages: bindOperationPages(
        listInvitationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listManagedDataIdentifiersPages: bindOperationPages(
        listManagedDataIdentifiersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMembersPages: bindOperationPages(listMembersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationAdminAccountsPages: bindOperationPages(
        listOrganizationAdminAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceProfileArtifactsPages: bindOperationPages(
        listResourceProfileArtifactsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceProfileDetectionsPages: bindOperationPages(
        listResourceProfileDetectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSensitivityInspectionTemplatesPages: bindOperationPages(
        listSensitivityInspectionTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchResourcesPages: bindOperationPages(
        searchResourcesOperationDefinition,
      ),
    };
  },
);
