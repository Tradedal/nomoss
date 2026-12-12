import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateMemberRequest as Schemas_AssociateMemberRequest,
  AssociateMemberResponseContent as Schemas_AssociateMemberResponseContent,
  BadRequestException as Schemas_BadRequestException,
  BatchAssociateCodeSecurityScanConfigurationRequest as Schemas_BatchAssociateCodeSecurityScanConfigurationRequest,
  BatchAssociateCodeSecurityScanConfigurationResponseContent as Schemas_BatchAssociateCodeSecurityScanConfigurationResponseContent,
  BatchDisassociateCodeSecurityScanConfigurationRequest as Schemas_BatchDisassociateCodeSecurityScanConfigurationRequest,
  BatchDisassociateCodeSecurityScanConfigurationResponseContent as Schemas_BatchDisassociateCodeSecurityScanConfigurationResponseContent,
  BatchGetAccountStatusRequest as Schemas_BatchGetAccountStatusRequest,
  BatchGetAccountStatusResponseContent as Schemas_BatchGetAccountStatusResponseContent,
  BatchGetCodeSnippetRequest as Schemas_BatchGetCodeSnippetRequest,
  BatchGetCodeSnippetResponseContent as Schemas_BatchGetCodeSnippetResponseContent,
  BatchGetFindingDetailsRequest as Schemas_BatchGetFindingDetailsRequest,
  BatchGetFindingDetailsResponseContent as Schemas_BatchGetFindingDetailsResponseContent,
  BatchGetFreeTrialInfoRequest as Schemas_BatchGetFreeTrialInfoRequest,
  BatchGetFreeTrialInfoResponseContent as Schemas_BatchGetFreeTrialInfoResponseContent,
  BatchGetMemberEc2DeepInspectionStatusRequest as Schemas_BatchGetMemberEc2DeepInspectionStatusRequest,
  BatchGetMemberEc2DeepInspectionStatusResponseContent as Schemas_BatchGetMemberEc2DeepInspectionStatusResponseContent,
  BatchUpdateMemberEc2DeepInspectionStatusRequest as Schemas_BatchUpdateMemberEc2DeepInspectionStatusRequest,
  BatchUpdateMemberEc2DeepInspectionStatusResponseContent as Schemas_BatchUpdateMemberEc2DeepInspectionStatusResponseContent,
  CancelFindingsReportRequest as Schemas_CancelFindingsReportRequest,
  CancelFindingsReportResponseContent as Schemas_CancelFindingsReportResponseContent,
  CancelSbomExportRequest as Schemas_CancelSbomExportRequest,
  CancelSbomExportResponseContent as Schemas_CancelSbomExportResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateCisScanConfigurationRequest as Schemas_CreateCisScanConfigurationRequest,
  CreateCisScanConfigurationResponseContent as Schemas_CreateCisScanConfigurationResponseContent,
  CreateCodeSecurityIntegrationRequest as Schemas_CreateCodeSecurityIntegrationRequest,
  CreateCodeSecurityIntegrationResponseContent as Schemas_CreateCodeSecurityIntegrationResponseContent,
  CreateCodeSecurityScanConfigurationRequest as Schemas_CreateCodeSecurityScanConfigurationRequest,
  CreateCodeSecurityScanConfigurationResponseContent as Schemas_CreateCodeSecurityScanConfigurationResponseContent,
  CreateConnectorRequest as Schemas_CreateConnectorRequest,
  CreateConnectorResponseContent as Schemas_CreateConnectorResponseContent,
  CreateFilterRequest as Schemas_CreateFilterRequest,
  CreateFilterResponseContent as Schemas_CreateFilterResponseContent,
  CreateFindingsReportRequest as Schemas_CreateFindingsReportRequest,
  CreateFindingsReportResponseContent as Schemas_CreateFindingsReportResponseContent,
  CreateSbomExportRequest as Schemas_CreateSbomExportRequest,
  CreateSbomExportResponseContent as Schemas_CreateSbomExportResponseContent,
  DeleteCisScanConfigurationRequest as Schemas_DeleteCisScanConfigurationRequest,
  DeleteCisScanConfigurationResponseContent as Schemas_DeleteCisScanConfigurationResponseContent,
  DeleteCodeSecurityIntegrationRequest as Schemas_DeleteCodeSecurityIntegrationRequest,
  DeleteCodeSecurityIntegrationResponseContent as Schemas_DeleteCodeSecurityIntegrationResponseContent,
  DeleteCodeSecurityScanConfigurationRequest as Schemas_DeleteCodeSecurityScanConfigurationRequest,
  DeleteCodeSecurityScanConfigurationResponseContent as Schemas_DeleteCodeSecurityScanConfigurationResponseContent,
  DeleteConnectorRequest as Schemas_DeleteConnectorRequest,
  DeleteFilterRequest as Schemas_DeleteFilterRequest,
  DeleteFilterResponseContent as Schemas_DeleteFilterResponseContent,
  DescribeOrganizationConfigurationRequest as Schemas_DescribeOrganizationConfigurationRequest,
  DescribeOrganizationConfigurationResponseContent as Schemas_DescribeOrganizationConfigurationResponseContent,
  DisableDelegatedAdminAccountRequest as Schemas_DisableDelegatedAdminAccountRequest,
  DisableDelegatedAdminAccountResponseContent as Schemas_DisableDelegatedAdminAccountResponseContent,
  DisableRequest as Schemas_DisableRequest,
  DisableResponseContent as Schemas_DisableResponseContent,
  DisassociateMemberRequest as Schemas_DisassociateMemberRequest,
  DisassociateMemberResponseContent as Schemas_DisassociateMemberResponseContent,
  EnableDelegatedAdminAccountRequest as Schemas_EnableDelegatedAdminAccountRequest,
  EnableDelegatedAdminAccountResponseContent as Schemas_EnableDelegatedAdminAccountResponseContent,
  EnableRequest as Schemas_EnableRequest,
  EnableResponseContent as Schemas_EnableResponseContent,
  GetCisScanReportRequest as Schemas_GetCisScanReportRequest,
  GetCisScanReportResponseContent as Schemas_GetCisScanReportResponseContent,
  GetCisScanResultDetailsRequest as Schemas_GetCisScanResultDetailsRequest,
  GetCisScanResultDetailsResponseContent as Schemas_GetCisScanResultDetailsResponseContent,
  GetClustersForImageRequest as Schemas_GetClustersForImageRequest,
  GetClustersForImageResponseContent as Schemas_GetClustersForImageResponseContent,
  GetCodeSecurityIntegrationRequest as Schemas_GetCodeSecurityIntegrationRequest,
  GetCodeSecurityIntegrationResponseContent as Schemas_GetCodeSecurityIntegrationResponseContent,
  GetCodeSecurityScanConfigurationRequest as Schemas_GetCodeSecurityScanConfigurationRequest,
  GetCodeSecurityScanConfigurationResponseContent as Schemas_GetCodeSecurityScanConfigurationResponseContent,
  GetCodeSecurityScanRequest as Schemas_GetCodeSecurityScanRequest,
  GetCodeSecurityScanResponseContent as Schemas_GetCodeSecurityScanResponseContent,
  GetConfigurationRequest as Schemas_GetConfigurationRequest,
  GetConfigurationResponseContent as Schemas_GetConfigurationResponseContent,
  GetDelegatedAdminAccountRequest as Schemas_GetDelegatedAdminAccountRequest,
  GetDelegatedAdminAccountResponseContent as Schemas_GetDelegatedAdminAccountResponseContent,
  GetEc2DeepInspectionConfigurationRequest as Schemas_GetEc2DeepInspectionConfigurationRequest,
  GetEc2DeepInspectionConfigurationResponseContent as Schemas_GetEc2DeepInspectionConfigurationResponseContent,
  GetEncryptionKeyRequest as Schemas_GetEncryptionKeyRequest,
  GetEncryptionKeyResponseContent as Schemas_GetEncryptionKeyResponseContent,
  GetFindingsReportStatusRequest as Schemas_GetFindingsReportStatusRequest,
  GetFindingsReportStatusResponseContent as Schemas_GetFindingsReportStatusResponseContent,
  GetMemberRequest as Schemas_GetMemberRequest,
  GetMemberResponseContent as Schemas_GetMemberResponseContent,
  GetOnDemandScanStatusRequest as Schemas_GetOnDemandScanStatusRequest,
  GetOnDemandScanStatusResponseContent as Schemas_GetOnDemandScanStatusResponseContent,
  GetSbomExportRequest as Schemas_GetSbomExportRequest,
  GetSbomExportResponseContent as Schemas_GetSbomExportResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAccountPermissionsRequest as Schemas_ListAccountPermissionsRequest,
  ListAccountPermissionsResponseContent as Schemas_ListAccountPermissionsResponseContent,
  ListCisScanConfigurationsRequest as Schemas_ListCisScanConfigurationsRequest,
  ListCisScanConfigurationsResponseContent as Schemas_ListCisScanConfigurationsResponseContent,
  ListCisScanResultsAggregatedByChecksRequest as Schemas_ListCisScanResultsAggregatedByChecksRequest,
  ListCisScanResultsAggregatedByChecksResponseContent as Schemas_ListCisScanResultsAggregatedByChecksResponseContent,
  ListCisScanResultsAggregatedByTargetResourceRequest as Schemas_ListCisScanResultsAggregatedByTargetResourceRequest,
  ListCisScanResultsAggregatedByTargetResourceResponseContent as Schemas_ListCisScanResultsAggregatedByTargetResourceResponseContent,
  ListCisScansRequest as Schemas_ListCisScansRequest,
  ListCisScansResponseContent as Schemas_ListCisScansResponseContent,
  ListCodeSecurityIntegrationsRequest as Schemas_ListCodeSecurityIntegrationsRequest,
  ListCodeSecurityIntegrationsResponseContent as Schemas_ListCodeSecurityIntegrationsResponseContent,
  ListCodeSecurityScanConfigurationAssociationsRequest as Schemas_ListCodeSecurityScanConfigurationAssociationsRequest,
  ListCodeSecurityScanConfigurationAssociationsResponseContent as Schemas_ListCodeSecurityScanConfigurationAssociationsResponseContent,
  ListCodeSecurityScanConfigurationsRequest as Schemas_ListCodeSecurityScanConfigurationsRequest,
  ListCodeSecurityScanConfigurationsResponseContent as Schemas_ListCodeSecurityScanConfigurationsResponseContent,
  ListConnectorScanConfigurationsRequest as Schemas_ListConnectorScanConfigurationsRequest,
  ListConnectorScanConfigurationsResponseContent as Schemas_ListConnectorScanConfigurationsResponseContent,
  ListConnectorsRequest as Schemas_ListConnectorsRequest,
  ListConnectorsResponseContent as Schemas_ListConnectorsResponseContent,
  ListCoverageRequest as Schemas_ListCoverageRequest,
  ListCoverageResponseContent as Schemas_ListCoverageResponseContent,
  ListCoverageStatisticsRequest as Schemas_ListCoverageStatisticsRequest,
  ListCoverageStatisticsResponseContent as Schemas_ListCoverageStatisticsResponseContent,
  ListDelegatedAdminAccountsRequest as Schemas_ListDelegatedAdminAccountsRequest,
  ListDelegatedAdminAccountsResponseContent as Schemas_ListDelegatedAdminAccountsResponseContent,
  ListFiltersRequest as Schemas_ListFiltersRequest,
  ListFiltersResponseContent as Schemas_ListFiltersResponseContent,
  ListFindingAggregationsRequest as Schemas_ListFindingAggregationsRequest,
  ListFindingAggregationsResponseContent as Schemas_ListFindingAggregationsResponseContent,
  ListFindingsRequest as Schemas_ListFindingsRequest,
  ListFindingsResponseContent as Schemas_ListFindingsResponseContent,
  ListMembersRequest as Schemas_ListMembersRequest,
  ListMembersResponseContent as Schemas_ListMembersResponseContent,
  ListOnDemandScansRequest as Schemas_ListOnDemandScansRequest,
  ListOnDemandScansResponseContent as Schemas_ListOnDemandScansResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListUsageTotalsRequest as Schemas_ListUsageTotalsRequest,
  ListUsageTotalsResponseContent as Schemas_ListUsageTotalsResponseContent,
  ResetEncryptionKeyRequest as Schemas_ResetEncryptionKeyRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchVulnerabilitiesRequest as Schemas_SearchVulnerabilitiesRequest,
  SearchVulnerabilitiesResponseContent as Schemas_SearchVulnerabilitiesResponseContent,
  SendCisSessionHealthRequest as Schemas_SendCisSessionHealthRequest,
  SendCisSessionTelemetryRequest as Schemas_SendCisSessionTelemetryRequest,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartCisSessionRequest as Schemas_StartCisSessionRequest,
  StartCodeSecurityScanRequest as Schemas_StartCodeSecurityScanRequest,
  StartCodeSecurityScanResponseContent as Schemas_StartCodeSecurityScanResponseContent,
  StartOnDemandScanRequest as Schemas_StartOnDemandScanRequest,
  StartOnDemandScanResponseContent as Schemas_StartOnDemandScanResponseContent,
  StopCisSessionRequest as Schemas_StopCisSessionRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCisScanConfigurationRequest as Schemas_UpdateCisScanConfigurationRequest,
  UpdateCisScanConfigurationResponseContent as Schemas_UpdateCisScanConfigurationResponseContent,
  UpdateCodeSecurityIntegrationRequest as Schemas_UpdateCodeSecurityIntegrationRequest,
  UpdateCodeSecurityIntegrationResponseContent as Schemas_UpdateCodeSecurityIntegrationResponseContent,
  UpdateCodeSecurityScanConfigurationRequest as Schemas_UpdateCodeSecurityScanConfigurationRequest,
  UpdateCodeSecurityScanConfigurationResponseContent as Schemas_UpdateCodeSecurityScanConfigurationResponseContent,
  UpdateConfigurationRequest as Schemas_UpdateConfigurationRequest,
  UpdateConnectorRequest as Schemas_UpdateConnectorRequest,
  UpdateConnectorResponseContent as Schemas_UpdateConnectorResponseContent,
  UpdateConnectorScanConfigurationRequest as Schemas_UpdateConnectorScanConfigurationRequest,
  UpdateEc2DeepInspectionConfigurationRequest as Schemas_UpdateEc2DeepInspectionConfigurationRequest,
  UpdateEc2DeepInspectionConfigurationResponseContent as Schemas_UpdateEc2DeepInspectionConfigurationResponseContent,
  UpdateEncryptionKeyRequest as Schemas_UpdateEncryptionKeyRequest,
  UpdateFilterRequest as Schemas_UpdateFilterRequest,
  UpdateFilterResponseContent as Schemas_UpdateFilterResponseContent,
  UpdateOrganizationConfigurationRequest as Schemas_UpdateOrganizationConfigurationRequest,
  UpdateOrganizationConfigurationResponseContent as Schemas_UpdateOrganizationConfigurationResponseContent,
  UpdateOrgEc2DeepInspectionConfigurationRequest as Schemas_UpdateOrgEc2DeepInspectionConfigurationRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const inspector2Service: AwsServiceDefinition = {
  service: "com.amazonaws.inspector2#Inspector2",
  version: "2020-06-08",
  protocol: "restJson1",
  signingName: "inspector2",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://inspector2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://inspector2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://inspector2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://inspector2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://inspector2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://inspector2-fips.{region}.api.amazonwebservices.eu",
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

const inspector2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const inspector2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const inspector2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const inspector2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const inspector2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const inspector2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const inspector2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const inspector2ErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const associateMemberOperation = () =>
  ({
    name: "AssociateMember",
    method: "POST",
    path: "/members/associate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AssociateMemberRequest.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_AssociateMemberRequest,
    output: Schemas_AssociateMemberResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorServiceQuotaExceededException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const batchAssociateCodeSecurityScanConfigurationOperation = () =>
  ({
    name: "BatchAssociateCodeSecurityScanConfiguration",
    method: "POST",
    path: "/codesecurity/scan-configuration/batch/associate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_BatchAssociateCodeSecurityScanConfigurationRequest.mapFields(
          FxStruct_pick(["associateConfigurationRequests"]),
        ),
    },
    input: Schemas_BatchAssociateCodeSecurityScanConfigurationRequest,
    output: Schemas_BatchAssociateCodeSecurityScanConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const batchDisassociateCodeSecurityScanConfigurationOperation = () =>
  ({
    name: "BatchDisassociateCodeSecurityScanConfiguration",
    method: "POST",
    path: "/codesecurity/scan-configuration/batch/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_BatchDisassociateCodeSecurityScanConfigurationRequest.mapFields(
          FxStruct_pick(["disassociateConfigurationRequests"]),
        ),
    },
    input: Schemas_BatchDisassociateCodeSecurityScanConfigurationRequest,
    output:
      Schemas_BatchDisassociateCodeSecurityScanConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const batchGetAccountStatusOperation = () =>
  ({
    name: "BatchGetAccountStatus",
    method: "POST",
    path: "/status/batch/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetAccountStatusRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_BatchGetAccountStatusRequest,
    output: Schemas_BatchGetAccountStatusResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const batchGetCodeSnippetOperation = () =>
  ({
    name: "BatchGetCodeSnippet",
    method: "POST",
    path: "/codesnippet/batchget",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetCodeSnippetRequest.mapFields(
        FxStruct_pick(["findingArns"]),
      ),
    },
    input: Schemas_BatchGetCodeSnippetRequest,
    output: Schemas_BatchGetCodeSnippetResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const batchGetFindingDetailsOperation = () =>
  ({
    name: "BatchGetFindingDetails",
    method: "POST",
    path: "/findings/details/batch/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetFindingDetailsRequest.mapFields(
        FxStruct_pick(["findingArns"]),
      ),
    },
    input: Schemas_BatchGetFindingDetailsRequest,
    output: Schemas_BatchGetFindingDetailsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const batchGetFreeTrialInfoOperation = () =>
  ({
    name: "BatchGetFreeTrialInfo",
    method: "POST",
    path: "/freetrialinfo/batchget",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetFreeTrialInfoRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_BatchGetFreeTrialInfoRequest,
    output: Schemas_BatchGetFreeTrialInfoResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const batchGetMemberEc2DeepInspectionStatusOperation = () =>
  ({
    name: "BatchGetMemberEc2DeepInspectionStatus",
    method: "POST",
    path: "/ec2deepinspectionstatus/member/batch/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetMemberEc2DeepInspectionStatusRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_BatchGetMemberEc2DeepInspectionStatusRequest,
    output: Schemas_BatchGetMemberEc2DeepInspectionStatusResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const batchUpdateMemberEc2DeepInspectionStatusOperation = () =>
  ({
    name: "BatchUpdateMemberEc2DeepInspectionStatus",
    method: "POST",
    path: "/ec2deepinspectionstatus/member/batch/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_BatchUpdateMemberEc2DeepInspectionStatusRequest.mapFields(
          FxStruct_pick(["accountIds"]),
        ),
    },
    input: Schemas_BatchUpdateMemberEc2DeepInspectionStatusRequest,
    output: Schemas_BatchUpdateMemberEc2DeepInspectionStatusResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const cancelFindingsReportOperation = () =>
  ({
    name: "CancelFindingsReport",
    method: "POST",
    path: "/reporting/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CancelFindingsReportRequest.mapFields(
        FxStruct_pick(["reportId"]),
      ),
    },
    input: Schemas_CancelFindingsReportRequest,
    output: Schemas_CancelFindingsReportResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const cancelSbomExportOperation = () =>
  ({
    name: "CancelSbomExport",
    method: "POST",
    path: "/sbomexport/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CancelSbomExportRequest.mapFields(
        FxStruct_pick(["reportId"]),
      ),
    },
    input: Schemas_CancelSbomExportRequest,
    output: Schemas_CancelSbomExportResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const createCisScanConfigurationOperation = () =>
  ({
    name: "CreateCisScanConfiguration",
    method: "POST",
    path: "/cis/scan-configuration/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCisScanConfigurationRequest.mapFields(
        FxStruct_pick([
          "securityLevel",
          "scanName",
          "schedule",
          "targets",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCisScanConfigurationRequest,
    output: Schemas_CreateCisScanConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const createCodeSecurityIntegrationOperation = () =>
  ({
    name: "CreateCodeSecurityIntegration",
    method: "POST",
    path: "/codesecurity/integration/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCodeSecurityIntegrationRequest.mapFields(
        FxStruct_pick(["name", "details", "type", "tags"]),
      ),
    },
    input: Schemas_CreateCodeSecurityIntegrationRequest,
    output: Schemas_CreateCodeSecurityIntegrationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorServiceQuotaExceededException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const createCodeSecurityScanConfigurationOperation = () =>
  ({
    name: "CreateCodeSecurityScanConfiguration",
    method: "POST",
    path: "/codesecurity/scan-configuration/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateCodeSecurityScanConfigurationRequest.mapFields(
        FxStruct_pick([
          "scopeSettings",
          "level",
          "configuration",
          "name",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCodeSecurityScanConfigurationRequest,
    output: Schemas_CreateCodeSecurityScanConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorServiceQuotaExceededException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const createConnectorOperation = () =>
  ({
    name: "CreateConnector",
    method: "POST",
    path: "/connector/create",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConnectorRequest.mapFields(
        FxStruct_pick([
          "provider",
          "clientToken",
          "name",
          "description",
          "providerDetail",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateConnectorRequest,
    output: Schemas_CreateConnectorResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorServiceQuotaExceededException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const createFilterOperation = () =>
  ({
    name: "CreateFilter",
    method: "POST",
    path: "/filters/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateFilterRequest.mapFields(
        FxStruct_pick([
          "filterCriteria",
          "reason",
          "name",
          "action",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateFilterRequest,
    output: Schemas_CreateFilterResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorBadRequestException,
      inspector2ErrorInternalServerException,
      inspector2ErrorServiceQuotaExceededException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const createFindingsReportOperation = () =>
  ({
    name: "CreateFindingsReport",
    method: "POST",
    path: "/reporting/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateFindingsReportRequest.mapFields(
        FxStruct_pick(["filterCriteria", "s3Destination", "reportFormat"]),
      ),
    },
    input: Schemas_CreateFindingsReportRequest,
    output: Schemas_CreateFindingsReportResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const createSbomExportOperation = () =>
  ({
    name: "CreateSbomExport",
    method: "POST",
    path: "/sbomexport/create",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSbomExportRequest.mapFields(
        FxStruct_pick([
          "s3Destination",
          "resourceFilterCriteria",
          "reportFormat",
        ]),
      ),
    },
    input: Schemas_CreateSbomExportRequest,
    output: Schemas_CreateSbomExportResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const deleteCisScanConfigurationOperation = () =>
  ({
    name: "DeleteCisScanConfiguration",
    method: "POST",
    path: "/cis/scan-configuration/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteCisScanConfigurationRequest.mapFields(
        FxStruct_pick(["scanConfigurationArn"]),
      ),
    },
    input: Schemas_DeleteCisScanConfigurationRequest,
    output: Schemas_DeleteCisScanConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const deleteCodeSecurityIntegrationOperation = () =>
  ({
    name: "DeleteCodeSecurityIntegration",
    method: "POST",
    path: "/codesecurity/integration/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteCodeSecurityIntegrationRequest.mapFields(
        FxStruct_pick(["integrationArn"]),
      ),
    },
    input: Schemas_DeleteCodeSecurityIntegrationRequest,
    output: Schemas_DeleteCodeSecurityIntegrationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const deleteCodeSecurityScanConfigurationOperation = () =>
  ({
    name: "DeleteCodeSecurityScanConfiguration",
    method: "POST",
    path: "/codesecurity/scan-configuration/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteCodeSecurityScanConfigurationRequest.mapFields(
        FxStruct_pick(["scanConfigurationArn"]),
      ),
    },
    input: Schemas_DeleteCodeSecurityScanConfigurationRequest,
    output: Schemas_DeleteCodeSecurityScanConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const deleteConnectorOperation = () =>
  ({
    name: "DeleteConnector",
    method: "POST",
    path: "/connector/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteConnectorRequest.mapFields(
        FxStruct_pick(["connectorArn"]),
      ),
    },
    input: Schemas_DeleteConnectorRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const deleteFilterOperation = () =>
  ({
    name: "DeleteFilter",
    method: "POST",
    path: "/filters/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteFilterRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_DeleteFilterRequest,
    output: Schemas_DeleteFilterResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const describeOrganizationConfigurationOperation = () =>
  ({
    name: "DescribeOrganizationConfiguration",
    method: "POST",
    path: "/organizationconfiguration/describe",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DescribeOrganizationConfigurationRequest,
    output: Schemas_DescribeOrganizationConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const disableOperation = () =>
  ({
    name: "Disable",
    method: "POST",
    path: "/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisableRequest.mapFields(
        FxStruct_pick(["resourceTypes", "accountIds"]),
      ),
    },
    input: Schemas_DisableRequest,
    output: Schemas_DisableResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const disableDelegatedAdminAccountOperation = () =>
  ({
    name: "DisableDelegatedAdminAccount",
    method: "POST",
    path: "/delegatedadminaccounts/disable",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisableDelegatedAdminAccountRequest.mapFields(
        FxStruct_pick(["delegatedAdminAccountId"]),
      ),
    },
    input: Schemas_DisableDelegatedAdminAccountRequest,
    output: Schemas_DisableDelegatedAdminAccountResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const disassociateMemberOperation = () =>
  ({
    name: "DisassociateMember",
    method: "POST",
    path: "/members/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisassociateMemberRequest.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_DisassociateMemberRequest,
    output: Schemas_DisassociateMemberResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const enableOperation = () =>
  ({
    name: "Enable",
    method: "POST",
    path: "/enable",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableRequest.mapFields(
        FxStruct_pick(["resourceTypes", "accountIds", "clientToken"]),
      ),
    },
    input: Schemas_EnableRequest,
    output: Schemas_EnableResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const enableDelegatedAdminAccountOperation = () =>
  ({
    name: "EnableDelegatedAdminAccount",
    method: "POST",
    path: "/delegatedadminaccounts/enable",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_EnableDelegatedAdminAccountRequest.mapFields(
        FxStruct_pick(["delegatedAdminAccountId", "clientToken"]),
      ),
    },
    input: Schemas_EnableDelegatedAdminAccountRequest,
    output: Schemas_EnableDelegatedAdminAccountResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getCisScanReportOperation = () =>
  ({
    name: "GetCisScanReport",
    method: "POST",
    path: "/cis/scan/report/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCisScanReportRequest.mapFields(
        FxStruct_pick(["scanArn", "reportFormat", "targetAccounts"]),
      ),
    },
    input: Schemas_GetCisScanReportRequest,
    output: Schemas_GetCisScanReportResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getCisScanResultDetailsOperation = () =>
  ({
    name: "GetCisScanResultDetails",
    method: "POST",
    path: "/cis/scan-result/details/get",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCisScanResultDetailsRequest.mapFields(
        FxStruct_pick([
          "targetResourceId",
          "accountId",
          "filterCriteria",
          "scanArn",
          "nextToken",
          "maxResults",
          "sortOrder",
          "sortBy",
        ]),
      ),
    },
    input: Schemas_GetCisScanResultDetailsRequest,
    output: Schemas_GetCisScanResultDetailsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getClustersForImageOperation = () =>
  ({
    name: "GetClustersForImage",
    method: "POST",
    path: "/cluster/get",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetClustersForImageRequest.mapFields(
        FxStruct_pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_GetClustersForImageRequest,
    output: Schemas_GetClustersForImageResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getCodeSecurityIntegrationOperation = () =>
  ({
    name: "GetCodeSecurityIntegration",
    method: "POST",
    path: "/codesecurity/integration/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCodeSecurityIntegrationRequest.mapFields(
        FxStruct_pick(["integrationArn", "tags"]),
      ),
    },
    input: Schemas_GetCodeSecurityIntegrationRequest,
    output: Schemas_GetCodeSecurityIntegrationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getCodeSecurityScanOperation = () =>
  ({
    name: "GetCodeSecurityScan",
    method: "POST",
    path: "/codesecurity/scan/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCodeSecurityScanRequest.mapFields(
        FxStruct_pick(["resource", "scanId"]),
      ),
    },
    input: Schemas_GetCodeSecurityScanRequest,
    output: Schemas_GetCodeSecurityScanResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getCodeSecurityScanConfigurationOperation = () =>
  ({
    name: "GetCodeSecurityScanConfiguration",
    method: "POST",
    path: "/codesecurity/scan-configuration/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCodeSecurityScanConfigurationRequest.mapFields(
        FxStruct_pick(["scanConfigurationArn"]),
      ),
    },
    input: Schemas_GetCodeSecurityScanConfigurationRequest,
    output: Schemas_GetCodeSecurityScanConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getConfigurationOperation = () =>
  ({
    name: "GetConfiguration",
    method: "POST",
    path: "/configuration/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetConfigurationRequest.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_GetConfigurationRequest,
    output: Schemas_GetConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getDelegatedAdminAccountOperation = () =>
  ({
    name: "GetDelegatedAdminAccount",
    method: "POST",
    path: "/delegatedadminaccounts/get",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetDelegatedAdminAccountRequest,
    output: Schemas_GetDelegatedAdminAccountResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getEc2DeepInspectionConfigurationOperation = () =>
  ({
    name: "GetEc2DeepInspectionConfiguration",
    method: "POST",
    path: "/ec2deepinspectionconfiguration/get",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetEc2DeepInspectionConfigurationRequest,
    output: Schemas_GetEc2DeepInspectionConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
    ],
  }) as const;

const getEncryptionKeyOperation = () =>
  ({
    name: "GetEncryptionKey",
    method: "GET",
    path: "/encryptionkey/get",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetEncryptionKeyRequest.mapFields(
        FxStruct_pick(["scanType", "resourceType"]),
      ),
    },
    input: Schemas_GetEncryptionKeyRequest,
    output: Schemas_GetEncryptionKeyResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getFindingsReportStatusOperation = () =>
  ({
    name: "GetFindingsReportStatus",
    method: "POST",
    path: "/reporting/status/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFindingsReportStatusRequest.mapFields(
        FxStruct_pick(["reportId"]),
      ),
    },
    input: Schemas_GetFindingsReportStatusRequest,
    output: Schemas_GetFindingsReportStatusResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getMemberOperation = () =>
  ({
    name: "GetMember",
    method: "POST",
    path: "/members/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetMemberRequest.mapFields(FxStruct_pick(["accountId"])),
    },
    input: Schemas_GetMemberRequest,
    output: Schemas_GetMemberResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getOnDemandScanStatusOperation = () =>
  ({
    name: "GetOnDemandScanStatus",
    method: "POST",
    path: "/ondemand/scan/status",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetOnDemandScanStatusRequest.mapFields(
        FxStruct_pick(["resourceId", "scanId", "resourceType"]),
      ),
    },
    input: Schemas_GetOnDemandScanStatusRequest,
    output: Schemas_GetOnDemandScanStatusResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const getSbomExportOperation = () =>
  ({
    name: "GetSbomExport",
    method: "POST",
    path: "/sbomexport/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetSbomExportRequest.mapFields(
        FxStruct_pick(["reportId"]),
      ),
    },
    input: Schemas_GetSbomExportRequest,
    output: Schemas_GetSbomExportResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listAccountPermissionsOperation = () =>
  ({
    name: "ListAccountPermissions",
    method: "POST",
    path: "/accountpermissions/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAccountPermissionsRequest.mapFields(
        FxStruct_pick(["service", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAccountPermissionsRequest,
    output: Schemas_ListAccountPermissionsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listCisScanConfigurationsOperation = () =>
  ({
    name: "ListCisScanConfigurations",
    method: "POST",
    path: "/cis/scan-configuration/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCisScanConfigurationsRequest.mapFields(
        FxStruct_pick([
          "filterCriteria",
          "nextToken",
          "maxResults",
          "sortOrder",
          "sortBy",
        ]),
      ),
    },
    input: Schemas_ListCisScanConfigurationsRequest,
    output: Schemas_ListCisScanConfigurationsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listCisScanResultsAggregatedByChecksOperation = () =>
  ({
    name: "ListCisScanResultsAggregatedByChecks",
    method: "POST",
    path: "/cis/scan-result/check/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCisScanResultsAggregatedByChecksRequest.mapFields(
        FxStruct_pick([
          "filterCriteria",
          "scanArn",
          "nextToken",
          "maxResults",
          "sortOrder",
          "sortBy",
        ]),
      ),
    },
    input: Schemas_ListCisScanResultsAggregatedByChecksRequest,
    output: Schemas_ListCisScanResultsAggregatedByChecksResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listCisScanResultsAggregatedByTargetResourceOperation = () =>
  ({
    name: "ListCisScanResultsAggregatedByTargetResource",
    method: "POST",
    path: "/cis/scan-result/resource/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_ListCisScanResultsAggregatedByTargetResourceRequest.mapFields(
          FxStruct_pick([
            "filterCriteria",
            "scanArn",
            "nextToken",
            "maxResults",
            "sortOrder",
            "sortBy",
          ]),
        ),
    },
    input: Schemas_ListCisScanResultsAggregatedByTargetResourceRequest,
    output: Schemas_ListCisScanResultsAggregatedByTargetResourceResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listCisScansOperation = () =>
  ({
    name: "ListCisScans",
    method: "POST",
    path: "/cis/scan/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCisScansRequest.mapFields(
        FxStruct_pick([
          "filterCriteria",
          "nextToken",
          "maxResults",
          "sortOrder",
          "sortBy",
          "detailLevel",
        ]),
      ),
    },
    input: Schemas_ListCisScansRequest,
    output: Schemas_ListCisScansResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listCodeSecurityIntegrationsOperation = () =>
  ({
    name: "ListCodeSecurityIntegrations",
    method: "POST",
    path: "/codesecurity/integration/list",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCodeSecurityIntegrationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCodeSecurityIntegrationsRequest,
    output: Schemas_ListCodeSecurityIntegrationsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listCodeSecurityScanConfigurationAssociationsOperation = () =>
  ({
    name: "ListCodeSecurityScanConfigurationAssociations",
    method: "POST",
    path: "/codesecurity/scan-configuration/associations/list",
    rest: {
      status: 200,
    },
    requestFields: {
      query:
        Schemas_ListCodeSecurityScanConfigurationAssociationsRequest.mapFields(
          FxStruct_pick(["nextToken", "maxResults"]),
        ),
      payload:
        Schemas_ListCodeSecurityScanConfigurationAssociationsRequest.mapFields(
          FxStruct_pick(["scanConfigurationArn"]),
        ),
    },
    input: Schemas_ListCodeSecurityScanConfigurationAssociationsRequest,
    output:
      Schemas_ListCodeSecurityScanConfigurationAssociationsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listCodeSecurityScanConfigurationsOperation = () =>
  ({
    name: "ListCodeSecurityScanConfigurations",
    method: "POST",
    path: "/codesecurity/scan-configuration/list",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListCodeSecurityScanConfigurationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCodeSecurityScanConfigurationsRequest,
    output: Schemas_ListCodeSecurityScanConfigurationsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listConnectorScanConfigurationsOperation = () =>
  ({
    name: "ListConnectorScanConfigurations",
    method: "POST",
    path: "/connectorscanconfigurations/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListConnectorScanConfigurationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "awsConfigConnectorArns"]),
      ),
    },
    input: Schemas_ListConnectorScanConfigurationsRequest,
    output: Schemas_ListConnectorScanConfigurationsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "POST",
    path: "/connector/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListConnectorsRequest.mapFields(
        FxStruct_pick(["filterCriteria", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListConnectorsRequest,
    output: Schemas_ListConnectorsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listCoverageOperation = () =>
  ({
    name: "ListCoverage",
    method: "POST",
    path: "/coverage/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCoverageRequest.mapFields(
        FxStruct_pick(["filterCriteria", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCoverageRequest,
    output: Schemas_ListCoverageResponseContent,
    errors: [
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listCoverageStatisticsOperation = () =>
  ({
    name: "ListCoverageStatistics",
    method: "POST",
    path: "/coverage/statistics/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCoverageStatisticsRequest.mapFields(
        FxStruct_pick(["filterCriteria", "nextToken", "groupBy"]),
      ),
    },
    input: Schemas_ListCoverageStatisticsRequest,
    output: Schemas_ListCoverageStatisticsResponseContent,
    errors: [
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listDelegatedAdminAccountsOperation = () =>
  ({
    name: "ListDelegatedAdminAccounts",
    method: "POST",
    path: "/delegatedadminaccounts/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDelegatedAdminAccountsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDelegatedAdminAccountsRequest,
    output: Schemas_ListDelegatedAdminAccountsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listFiltersOperation = () =>
  ({
    name: "ListFilters",
    method: "POST",
    path: "/filters/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFiltersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "action", "arns"]),
      ),
    },
    input: Schemas_ListFiltersRequest,
    output: Schemas_ListFiltersResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listFindingAggregationsOperation = () =>
  ({
    name: "ListFindingAggregations",
    method: "POST",
    path: "/findings/aggregation/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFindingAggregationsRequest.mapFields(
        FxStruct_pick([
          "aggregationType",
          "nextToken",
          "maxResults",
          "accountIds",
          "aggregationRequest",
        ]),
      ),
    },
    input: Schemas_ListFindingAggregationsRequest,
    output: Schemas_ListFindingAggregationsResponseContent,
    errors: [
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listFindingsOperation = () =>
  ({
    name: "ListFindings",
    method: "POST",
    path: "/findings/list",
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
          "filterCriteria",
          "maxResults",
          "nextToken",
          "sortCriteria",
        ]),
      ),
    },
    input: Schemas_ListFindingsRequest,
    output: Schemas_ListFindingsResponseContent,
    errors: [
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listMembersOperation = () =>
  ({
    name: "ListMembers",
    method: "POST",
    path: "/members/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListMembersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "onlyAssociated"]),
      ),
    },
    input: Schemas_ListMembersRequest,
    output: Schemas_ListMembersResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listOnDemandScansOperation = () =>
  ({
    name: "ListOnDemandScans",
    method: "POST",
    path: "/ondemand/scans",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListOnDemandScansRequest.mapFields(
        FxStruct_pick([
          "resourceId",
          "maxResults",
          "nextToken",
          "resourceType",
        ]),
      ),
    },
    input: Schemas_ListOnDemandScansRequest,
    output: Schemas_ListOnDemandScansResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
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
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const listUsageTotalsOperation = () =>
  ({
    name: "ListUsageTotals",
    method: "POST",
    path: "/usage/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListUsageTotalsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "accountIds"]),
      ),
    },
    input: Schemas_ListUsageTotalsRequest,
    output: Schemas_ListUsageTotalsResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const resetEncryptionKeyOperation = () =>
  ({
    name: "ResetEncryptionKey",
    method: "PUT",
    path: "/encryptionkey/reset",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ResetEncryptionKeyRequest.mapFields(
        FxStruct_pick(["scanType", "resourceType"]),
      ),
    },
    input: Schemas_ResetEncryptionKeyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const searchVulnerabilitiesOperation = () =>
  ({
    name: "SearchVulnerabilities",
    method: "POST",
    path: "/vulnerabilities/search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SearchVulnerabilitiesRequest.mapFields(
        FxStruct_pick(["filterCriteria", "nextToken"]),
      ),
    },
    input: Schemas_SearchVulnerabilitiesRequest,
    output: Schemas_SearchVulnerabilitiesResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const sendCisSessionHealthOperation = () =>
  ({
    name: "SendCisSessionHealth",
    method: "PUT",
    path: "/cissession/health/send",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SendCisSessionHealthRequest.mapFields(
        FxStruct_pick(["scanJobId", "sessionToken"]),
      ),
    },
    input: Schemas_SendCisSessionHealthRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const sendCisSessionTelemetryOperation = () =>
  ({
    name: "SendCisSessionTelemetry",
    method: "PUT",
    path: "/cissession/telemetry/send",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SendCisSessionTelemetryRequest.mapFields(
        FxStruct_pick(["scanJobId", "sessionToken", "messages"]),
      ),
    },
    input: Schemas_SendCisSessionTelemetryRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const startCisSessionOperation = () =>
  ({
    name: "StartCisSession",
    method: "PUT",
    path: "/cissession/start",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartCisSessionRequest.mapFields(
        FxStruct_pick(["scanJobId", "message"]),
      ),
    },
    input: Schemas_StartCisSessionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const startCodeSecurityScanOperation = () =>
  ({
    name: "StartCodeSecurityScan",
    method: "POST",
    path: "/codesecurity/scan/start",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartCodeSecurityScanRequest.mapFields(
        FxStruct_pick(["resource", "clientToken"]),
      ),
    },
    input: Schemas_StartCodeSecurityScanRequest,
    output: Schemas_StartCodeSecurityScanResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const startOnDemandScanOperation = () =>
  ({
    name: "StartOnDemandScan",
    method: "POST",
    path: "/ondemand/scan",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartOnDemandScanRequest.mapFields(
        FxStruct_pick(["resourceId", "clientToken", "resourceType"]),
      ),
    },
    input: Schemas_StartOnDemandScanRequest,
    output: Schemas_StartOnDemandScanResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const stopCisSessionOperation = () =>
  ({
    name: "StopCisSession",
    method: "PUT",
    path: "/cissession/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopCisSessionRequest.mapFields(
        FxStruct_pick(["scanJobId", "sessionToken", "message"]),
      ),
    },
    input: Schemas_StopCisSessionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorBadRequestException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateCisScanConfigurationOperation = () =>
  ({
    name: "UpdateCisScanConfiguration",
    method: "POST",
    path: "/cis/scan-configuration/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateCisScanConfigurationRequest.mapFields(
        FxStruct_pick([
          "securityLevel",
          "scanName",
          "schedule",
          "scanConfigurationArn",
          "targets",
        ]),
      ),
    },
    input: Schemas_UpdateCisScanConfigurationRequest,
    output: Schemas_UpdateCisScanConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateCodeSecurityIntegrationOperation = () =>
  ({
    name: "UpdateCodeSecurityIntegration",
    method: "POST",
    path: "/codesecurity/integration/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateCodeSecurityIntegrationRequest.mapFields(
        FxStruct_pick(["details", "integrationArn"]),
      ),
    },
    input: Schemas_UpdateCodeSecurityIntegrationRequest,
    output: Schemas_UpdateCodeSecurityIntegrationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateCodeSecurityScanConfigurationOperation = () =>
  ({
    name: "UpdateCodeSecurityScanConfiguration",
    method: "POST",
    path: "/codesecurity/scan-configuration/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateCodeSecurityScanConfigurationRequest.mapFields(
        FxStruct_pick(["configuration", "scanConfigurationArn"]),
      ),
    },
    input: Schemas_UpdateCodeSecurityScanConfigurationRequest,
    output: Schemas_UpdateCodeSecurityScanConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateConfigurationOperation = () =>
  ({
    name: "UpdateConfiguration",
    method: "POST",
    path: "/configuration/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateConfigurationRequest.mapFields(
        FxStruct_pick([
          "accountId",
          "amiConfiguration",
          "ec2Configuration",
          "updateConfigurationInheritance",
          "ecrConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateConnectorOperation = () =>
  ({
    name: "UpdateConnector",
    method: "POST",
    path: "/connector/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateConnectorRequest.mapFields(
        FxStruct_pick(["connectorArn", "description", "providerDetail"]),
      ),
    },
    input: Schemas_UpdateConnectorRequest,
    output: Schemas_UpdateConnectorResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateConnectorScanConfigurationOperation = () =>
  ({
    name: "UpdateConnectorScanConfiguration",
    method: "POST",
    path: "/connectorscanconfiguration/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateConnectorScanConfigurationRequest.mapFields(
        FxStruct_pick(["scanConfiguration", "awsConfigConnectorArn"]),
      ),
    },
    input: Schemas_UpdateConnectorScanConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorConflictException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateEc2DeepInspectionConfigurationOperation = () =>
  ({
    name: "UpdateEc2DeepInspectionConfiguration",
    method: "POST",
    path: "/ec2deepinspectionconfiguration/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateEc2DeepInspectionConfigurationRequest.mapFields(
        FxStruct_pick(["activateDeepInspection", "packagePaths"]),
      ),
    },
    input: Schemas_UpdateEc2DeepInspectionConfigurationRequest,
    output: Schemas_UpdateEc2DeepInspectionConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateEncryptionKeyOperation = () =>
  ({
    name: "UpdateEncryptionKey",
    method: "PUT",
    path: "/encryptionkey/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateEncryptionKeyRequest.mapFields(
        FxStruct_pick(["kmsKeyId", "scanType", "resourceType"]),
      ),
    },
    input: Schemas_UpdateEncryptionKeyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateFilterOperation = () =>
  ({
    name: "UpdateFilter",
    method: "POST",
    path: "/filters/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateFilterRequest.mapFields(
        FxStruct_pick([
          "filterCriteria",
          "reason",
          "filterArn",
          "name",
          "action",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateFilterRequest,
    output: Schemas_UpdateFilterResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorResourceNotFoundException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateOrgEc2DeepInspectionConfigurationOperation = () =>
  ({
    name: "UpdateOrgEc2DeepInspectionConfiguration",
    method: "POST",
    path: "/ec2deepinspectionconfiguration/org/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateOrgEc2DeepInspectionConfigurationRequest.mapFields(
        FxStruct_pick(["orgPackagePaths"]),
      ),
    },
    input: Schemas_UpdateOrgEc2DeepInspectionConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

const updateOrganizationConfigurationOperation = () =>
  ({
    name: "UpdateOrganizationConfiguration",
    method: "POST",
    path: "/organizationconfiguration/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateOrganizationConfigurationRequest.mapFields(
        FxStruct_pick(["autoEnable"]),
      ),
    },
    input: Schemas_UpdateOrganizationConfigurationRequest,
    output: Schemas_UpdateOrganizationConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

/** Associates an Amazon Web Services account with an Amazon Inspector delegated administrator. An HTTP 200 response indicates the association was successfully started, but doesn’t indicate whether it was completed. You can check if the association completed by using ListMembers for multiple accounts or GetMembers for a single account. */
export const makeAssociateMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(associateMemberOperation()),
  );

/** Associates multiple code repositories with an Amazon Inspector code security scan configuration. */
export const makeBatchAssociateCodeSecurityScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      batchAssociateCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Disassociates multiple code repositories from an Amazon Inspector code security scan configuration. */
export const makeBatchDisassociateCodeSecurityScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      batchDisassociateCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Retrieves the Amazon Inspector status of multiple Amazon Web Services accounts within your environment. */
export const makeBatchGetAccountStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(batchGetAccountStatusOperation()),
  );

/** Retrieves code snippets from findings that Amazon Inspector detected code vulnerabilities in. */
export const makeBatchGetCodeSnippet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(batchGetCodeSnippetOperation()),
  );

/** Gets vulnerability details for findings. */
export const makeBatchGetFindingDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(batchGetFindingDetailsOperation()),
  );

/** Gets free trial status for multiple Amazon Web Services accounts. */
export const makeBatchGetFreeTrialInfo = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(batchGetFreeTrialInfoOperation()),
  );

/** Retrieves Amazon Inspector deep inspection activation status of multiple member accounts within your organization. You must be the delegated administrator of an organization in Amazon Inspector to use this API. */
export const makeBatchGetMemberEc2DeepInspectionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      batchGetMemberEc2DeepInspectionStatusOperation(),
    ),
  );

/** Activates or deactivates Amazon Inspector deep inspection for the provided member accounts in your organization. You must be the delegated administrator of an organization in Amazon Inspector to use this API. */
export const makeBatchUpdateMemberEc2DeepInspectionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      batchUpdateMemberEc2DeepInspectionStatusOperation(),
    ),
  );

/** Cancels the given findings report. */
export const makeCancelFindingsReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(cancelFindingsReportOperation()),
  );

/** Cancels a software bill of materials (SBOM) report. */
export const makeCancelSbomExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(cancelSbomExportOperation()),
  );

/** Creates a CIS scan configuration. */
export const makeCreateCisScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createCisScanConfigurationOperation()),
  );

/** Creates a code security integration with a source code repository provider. */
export const makeCreateCodeSecurityIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      createCodeSecurityIntegrationOperation(),
    ),
  );

/** Creates a scan configuration for code security scanning. */
export const makeCreateCodeSecurityScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      createCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Creates a connector that links an external cloud provider to Amazon Inspector for vulnerability scanning. */
export const makeCreateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createConnectorOperation()),
  );

/** Creates a filter resource using specified filter criteria. When the filter action is set to SUPPRESS this action creates a suppression rule. */
export const makeCreateFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createFilterOperation()),
  );

/** Creates a finding report. By default only ACTIVE findings are returned in the report. To see SUPRESSED or CLOSED findings you must specify a value for the findingStatus filter criteria. */
export const makeCreateFindingsReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createFindingsReportOperation()),
  );

/** Creates a software bill of materials (SBOM) report. */
export const makeCreateSbomExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createSbomExportOperation()),
  );

/** Deletes a CIS scan configuration. */
export const makeDeleteCisScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(deleteCisScanConfigurationOperation()),
  );

/** Deletes a code security integration. */
export const makeDeleteCodeSecurityIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      deleteCodeSecurityIntegrationOperation(),
    ),
  );

/** Deletes a code security scan configuration. */
export const makeDeleteCodeSecurityScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      deleteCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Deletes a connector from your account. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(deleteConnectorOperation()),
  );

/** Deletes a filter resource. */
export const makeDeleteFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(deleteFilterOperation()),
  );

/** Describe Amazon Inspector configuration settings for an Amazon Web Services organization. */
export const makeDescribeOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      describeOrganizationConfigurationOperation(),
    ),
  );

/** Disables Amazon Inspector scans for one or more Amazon Web Services accounts. Disabling all scan types in an account disables the Amazon Inspector service. */
export const makeDisable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(disableOperation()),
  );

/** Disables the Amazon Inspector delegated administrator for your organization. */
export const makeDisableDelegatedAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      disableDelegatedAdminAccountOperation(),
    ),
  );

/** Disassociates a member account from an Amazon Inspector delegated administrator. */
export const makeDisassociateMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(disassociateMemberOperation()),
  );

/** Enables Amazon Inspector scans for one or more Amazon Web Services accounts. */
export const makeEnable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(enableOperation()),
  );

/** Enables the Amazon Inspector delegated administrator for your Organizations organization. */
export const makeEnableDelegatedAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      enableDelegatedAdminAccountOperation(),
    ),
  );

/** Retrieves a CIS scan report. */
export const makeGetCisScanReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getCisScanReportOperation()),
  );

/** Retrieves CIS scan result details. This call returns one page. Use getCisScanResultDetailsPages to read subsequent pages. */
export const makeGetCisScanResultDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getCisScanResultDetailsOperation()),
  );

/** Returns a list of clusters and metadata associated with an image. This call returns one page. Use getClustersForImagePages to read subsequent pages. */
export const makeGetClustersForImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getClustersForImageOperation()),
  );

/** Retrieves information about a code security integration. */
export const makeGetCodeSecurityIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getCodeSecurityIntegrationOperation()),
  );

/** Retrieves information about a specific code security scan. */
export const makeGetCodeSecurityScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getCodeSecurityScanOperation()),
  );

/** Retrieves information about a code security scan configuration. */
export const makeGetCodeSecurityScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      getCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Retrieves setting configurations for Amazon Inspector scans. If you specify an accountId, this operation returns the scan configuration for that member account. You must be the delegated administrator for the specified member account. If you do not specify an accountId, this operation returns your own scan configuration. */
export const makeGetConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getConfigurationOperation()),
  );

/** Retrieves information about the Amazon Inspector delegated administrator for your organization. */
export const makeGetDelegatedAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getDelegatedAdminAccountOperation()),
  );

/** Retrieves the activation status of Amazon Inspector deep inspection and custom paths associated with your account. */
export const makeGetEc2DeepInspectionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      getEc2DeepInspectionConfigurationOperation(),
    ),
  );

/** Gets an encryption key. */
export const makeGetEncryptionKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getEncryptionKeyOperation()),
  );

/** Gets the status of a findings report. */
export const makeGetFindingsReportStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getFindingsReportStatusOperation()),
  );

/** Gets member information for your organization. */
export const makeGetMember = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getMemberOperation()),
  );

/** Retrieves the status of a specific on-demand scan for a resource. */
export const makeGetOnDemandScanStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getOnDemandScanStatusOperation()),
  );

/** Gets details of a software bill of materials (SBOM) report. */
export const makeGetSbomExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getSbomExportOperation()),
  );

/** Lists the permissions an account has to configure Amazon Inspector. If the account is a member account or standalone account with resources managed by an Organizations policy, the operation returns fewer permissions. This call returns one page. Use listAccountPermissionsPages to read subsequent pages. */
export const makeListAccountPermissions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listAccountPermissionsOperation()),
  );

/** Lists CIS scan configurations. This call returns one page. Use listCisScanConfigurationsPages to read subsequent pages. */
export const makeListCisScanConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listCisScanConfigurationsOperation()),
  );

/** Lists scan results aggregated by checks. This call returns one page. Use listCisScanResultsAggregatedByChecksPages to read subsequent pages. */
export const makeListCisScanResultsAggregatedByChecks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCisScanResultsAggregatedByChecksOperation(),
    ),
  );

/** Lists scan results aggregated by a target resource. This call returns one page. Use listCisScanResultsAggregatedByTargetResourcePages to read subsequent pages. */
export const makeListCisScanResultsAggregatedByTargetResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCisScanResultsAggregatedByTargetResourceOperation(),
    ),
  );

/** Returns a CIS scan list. This call returns one page. Use listCisScansPages to read subsequent pages. */
export const makeListCisScans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listCisScansOperation()),
  );

/** Lists all code security integrations in your account. */
export const makeListCodeSecurityIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCodeSecurityIntegrationsOperation(),
    ),
  );

/** Lists the associations between code repositories and Amazon Inspector code security scan configurations. */
export const makeListCodeSecurityScanConfigurationAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCodeSecurityScanConfigurationAssociationsOperation(),
    ),
  );

/** Lists all code security scan configurations in your account. */
export const makeListCodeSecurityScanConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCodeSecurityScanConfigurationsOperation(),
    ),
  );

/** Lists scan configurations for Amazon Web Services Config connectors. Results are paginated. Use the nextToken parameter to retrieve the next page of results. This call returns one page. Use listConnectorScanConfigurationsPages to read subsequent pages. */
export const makeListConnectorScanConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listConnectorScanConfigurationsOperation(),
    ),
  );

/** Lists connectors in your account. Results are paginated. Use the nextToken parameter to retrieve the next page of results. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listConnectorsOperation()),
  );

/** Lists coverage details for your environment. This call returns one page. Use listCoveragePages to read subsequent pages. */
export const makeListCoverage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listCoverageOperation()),
  );

/** Lists Amazon Inspector coverage statistics for your environment. This call returns one page. Use listCoverageStatisticsPages to read subsequent pages. */
export const makeListCoverageStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listCoverageStatisticsOperation()),
  );

/** Lists information about the Amazon Inspector delegated administrator of your organization. This call returns one page. Use listDelegatedAdminAccountsPages to read subsequent pages. */
export const makeListDelegatedAdminAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listDelegatedAdminAccountsOperation()),
  );

/** Lists the filters associated with your account. This call returns one page. Use listFiltersPages to read subsequent pages. */
export const makeListFilters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listFiltersOperation()),
  );

/** Lists aggregated finding data for your environment based on specific criteria. This call returns one page. Use listFindingAggregationsPages to read subsequent pages. */
export const makeListFindingAggregations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listFindingAggregationsOperation()),
  );

/** Lists findings for your environment. This call returns one page. Use listFindingsPages to read subsequent pages. */
export const makeListFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listFindingsOperation()),
  );

/** List members associated with the Amazon Inspector delegated administrator for your organization. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listMembersOperation()),
  );

/** Lists the on-demand scans for a resource. This call returns one page. Use listOnDemandScansPages to read subsequent pages. */
export const makeListOnDemandScans = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listOnDemandScansOperation()),
  );

/** Lists all tags attached to a given resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listTagsForResourceOperation()),
  );

/** Lists the Amazon Inspector usage totals over the last 30 days. This call returns one page. Use listUsageTotalsPages to read subsequent pages. */
export const makeListUsageTotals = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listUsageTotalsOperation()),
  );

/** Resets an encryption key. After the key is reset your resources will be encrypted by an Amazon Web Services owned key. Success means AWS accepted the request. */
export const makeResetEncryptionKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(resetEncryptionKeyOperation()),
  );

/** Lists Amazon Inspector coverage details for a specific vulnerability. This call returns one page. Use searchVulnerabilitiesPages to read subsequent pages. */
export const makeSearchVulnerabilities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(searchVulnerabilitiesOperation()),
  );

/** Sends a CIS session health. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
export const makeSendCisSessionHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(sendCisSessionHealthOperation()),
  );

/** Sends a CIS session telemetry. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
export const makeSendCisSessionTelemetry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(sendCisSessionTelemetryOperation()),
  );

/** Starts a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
export const makeStartCisSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(startCisSessionOperation()),
  );

/** Initiates a code security scan on a specified repository. */
export const makeStartCodeSecurityScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(startCodeSecurityScanOperation()),
  );

/** Starts an on-demand scan of the specified resource, such as an Amazon Machine Image (AMI). */
export const makeStartOnDemandScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(startOnDemandScanOperation()),
  );

/** Stops a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to stop a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
export const makeStopCisSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(stopCisSessionOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(untagResourceOperation()),
  );

/** Updates a CIS scan configuration. */
export const makeUpdateCisScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateCisScanConfigurationOperation()),
  );

/** Updates an existing code security integration. */
export const makeUpdateCodeSecurityIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateCodeSecurityIntegrationOperation(),
    ),
  );

/** Updates an existing code security scan configuration. */
export const makeUpdateCodeSecurityScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Updates the scan configuration for your Amazon Inspector account. If you don't specify an accountId, this operation updates the delegated administrator's configuration and propagates it to member accounts that have not been individually configured. If you specify an accountId, this operation updates that member account's configuration. Only the delegated administrator can specify an accountId; member accounts cannot call this operation. Success means AWS accepted the request. */
export const makeUpdateConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateConfigurationOperation()),
  );

/** Updates the description or provider-specific configuration details of an existing connector. */
export const makeUpdateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateConnectorOperation()),
  );

/** Updates scan configuration settings for resources associated with an Amazon Web Services Config connector. Success means AWS accepted the request. */
export const makeUpdateConnectorScanConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateConnectorScanConfigurationOperation(),
    ),
  );

/** Activates, deactivates Amazon Inspector deep inspection, or updates custom paths for your account. */
export const makeUpdateEc2DeepInspectionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateEc2DeepInspectionConfigurationOperation(),
    ),
  );

/** Updates an encryption key. A ResourceNotFoundException means that an Amazon Web Services owned key is being used for encryption. Success means AWS accepted the request. */
export const makeUpdateEncryptionKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateEncryptionKeyOperation()),
  );

/** Specifies the action that is to be applied to the findings that match the filter. */
export const makeUpdateFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateFilterOperation()),
  );

/** Updates the Amazon Inspector deep inspection custom paths for your organization. You must be an Amazon Inspector delegated administrator to use this API. Success means AWS accepted the request. */
export const makeUpdateOrgEc2DeepInspectionConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateOrgEc2DeepInspectionConfigurationOperation(),
    ),
  );

/** Updates the configurations for your Amazon Inspector organization. */
export const makeUpdateOrganizationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateOrganizationConfigurationOperation(),
    ),
  );

/** The makeInspector2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeInspector2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(inspector2Service);
    const bindOperationPages = aws.bindOperationPages(inspector2Service);
    const getCisScanResultDetailsOperationDefinition =
      getCisScanResultDetailsOperation();
    const getClustersForImageOperationDefinition =
      getClustersForImageOperation();
    const listAccountPermissionsOperationDefinition =
      listAccountPermissionsOperation();
    const listCisScanConfigurationsOperationDefinition =
      listCisScanConfigurationsOperation();
    const listCisScanResultsAggregatedByChecksOperationDefinition =
      listCisScanResultsAggregatedByChecksOperation();
    const listCisScanResultsAggregatedByTargetResourceOperationDefinition =
      listCisScanResultsAggregatedByTargetResourceOperation();
    const listCisScansOperationDefinition = listCisScansOperation();
    const listConnectorScanConfigurationsOperationDefinition =
      listConnectorScanConfigurationsOperation();
    const listConnectorsOperationDefinition = listConnectorsOperation();
    const listCoverageOperationDefinition = listCoverageOperation();
    const listCoverageStatisticsOperationDefinition =
      listCoverageStatisticsOperation();
    const listDelegatedAdminAccountsOperationDefinition =
      listDelegatedAdminAccountsOperation();
    const listFiltersOperationDefinition = listFiltersOperation();
    const listFindingAggregationsOperationDefinition =
      listFindingAggregationsOperation();
    const listFindingsOperationDefinition = listFindingsOperation();
    const listMembersOperationDefinition = listMembersOperation();
    const listOnDemandScansOperationDefinition = listOnDemandScansOperation();
    const listUsageTotalsOperationDefinition = listUsageTotalsOperation();
    const searchVulnerabilitiesOperationDefinition =
      searchVulnerabilitiesOperation();
    return {
      /** Associates an Amazon Web Services account with an Amazon Inspector delegated administrator. An HTTP 200 response indicates the association was successfully started, but doesn’t indicate whether it was completed. You can check if the association completed by using ListMembers for multiple accounts or GetMembers for a single account. */
      associateMember: bindOperation(associateMemberOperation()),
      /** Associates multiple code repositories with an Amazon Inspector code security scan configuration. */
      batchAssociateCodeSecurityScanConfiguration: bindOperation(
        batchAssociateCodeSecurityScanConfigurationOperation(),
      ),
      /** Disassociates multiple code repositories from an Amazon Inspector code security scan configuration. */
      batchDisassociateCodeSecurityScanConfiguration: bindOperation(
        batchDisassociateCodeSecurityScanConfigurationOperation(),
      ),
      /** Retrieves the Amazon Inspector status of multiple Amazon Web Services accounts within your environment. */
      batchGetAccountStatus: bindOperation(batchGetAccountStatusOperation()),
      /** Retrieves code snippets from findings that Amazon Inspector detected code vulnerabilities in. */
      batchGetCodeSnippet: bindOperation(batchGetCodeSnippetOperation()),
      /** Gets vulnerability details for findings. */
      batchGetFindingDetails: bindOperation(batchGetFindingDetailsOperation()),
      /** Gets free trial status for multiple Amazon Web Services accounts. */
      batchGetFreeTrialInfo: bindOperation(batchGetFreeTrialInfoOperation()),
      /** Retrieves Amazon Inspector deep inspection activation status of multiple member accounts within your organization. You must be the delegated administrator of an organization in Amazon Inspector to use this API. */
      batchGetMemberEc2DeepInspectionStatus: bindOperation(
        batchGetMemberEc2DeepInspectionStatusOperation(),
      ),
      /** Activates or deactivates Amazon Inspector deep inspection for the provided member accounts in your organization. You must be the delegated administrator of an organization in Amazon Inspector to use this API. */
      batchUpdateMemberEc2DeepInspectionStatus: bindOperation(
        batchUpdateMemberEc2DeepInspectionStatusOperation(),
      ),
      /** Cancels the given findings report. */
      cancelFindingsReport: bindOperation(cancelFindingsReportOperation()),
      /** Cancels a software bill of materials (SBOM) report. */
      cancelSbomExport: bindOperation(cancelSbomExportOperation()),
      /** Creates a CIS scan configuration. */
      createCisScanConfiguration: bindOperation(
        createCisScanConfigurationOperation(),
      ),
      /** Creates a code security integration with a source code repository provider. */
      createCodeSecurityIntegration: bindOperation(
        createCodeSecurityIntegrationOperation(),
      ),
      /** Creates a scan configuration for code security scanning. */
      createCodeSecurityScanConfiguration: bindOperation(
        createCodeSecurityScanConfigurationOperation(),
      ),
      /** Creates a connector that links an external cloud provider to Amazon Inspector for vulnerability scanning. */
      createConnector: bindOperation(createConnectorOperation()),
      /** Creates a filter resource using specified filter criteria. When the filter action is set to SUPPRESS this action creates a suppression rule. */
      createFilter: bindOperation(createFilterOperation()),
      /** Creates a finding report. By default only ACTIVE findings are returned in the report. To see SUPRESSED or CLOSED findings you must specify a value for the findingStatus filter criteria. */
      createFindingsReport: bindOperation(createFindingsReportOperation()),
      /** Creates a software bill of materials (SBOM) report. */
      createSbomExport: bindOperation(createSbomExportOperation()),
      /** Deletes a CIS scan configuration. */
      deleteCisScanConfiguration: bindOperation(
        deleteCisScanConfigurationOperation(),
      ),
      /** Deletes a code security integration. */
      deleteCodeSecurityIntegration: bindOperation(
        deleteCodeSecurityIntegrationOperation(),
      ),
      /** Deletes a code security scan configuration. */
      deleteCodeSecurityScanConfiguration: bindOperation(
        deleteCodeSecurityScanConfigurationOperation(),
      ),
      /** Deletes a connector from your account. Success means AWS accepted the request. */
      deleteConnector: bindOperation(deleteConnectorOperation()),
      /** Deletes a filter resource. */
      deleteFilter: bindOperation(deleteFilterOperation()),
      /** Describe Amazon Inspector configuration settings for an Amazon Web Services organization. */
      describeOrganizationConfiguration: bindOperation(
        describeOrganizationConfigurationOperation(),
      ),
      /** Disables Amazon Inspector scans for one or more Amazon Web Services accounts. Disabling all scan types in an account disables the Amazon Inspector service. */
      disable: bindOperation(disableOperation()),
      /** Disables the Amazon Inspector delegated administrator for your organization. */
      disableDelegatedAdminAccount: bindOperation(
        disableDelegatedAdminAccountOperation(),
      ),
      /** Disassociates a member account from an Amazon Inspector delegated administrator. */
      disassociateMember: bindOperation(disassociateMemberOperation()),
      /** Enables Amazon Inspector scans for one or more Amazon Web Services accounts. */
      enable: bindOperation(enableOperation()),
      /** Enables the Amazon Inspector delegated administrator for your Organizations organization. */
      enableDelegatedAdminAccount: bindOperation(
        enableDelegatedAdminAccountOperation(),
      ),
      /** Retrieves a CIS scan report. */
      getCisScanReport: bindOperation(getCisScanReportOperation()),
      /** Retrieves CIS scan result details. This call returns one page. Use getCisScanResultDetailsPages to read subsequent pages. */
      getCisScanResultDetails: bindOperation(
        getCisScanResultDetailsOperationDefinition,
      ),
      /** Returns a list of clusters and metadata associated with an image. This call returns one page. Use getClustersForImagePages to read subsequent pages. */
      getClustersForImage: bindOperation(
        getClustersForImageOperationDefinition,
      ),
      /** Retrieves information about a code security integration. */
      getCodeSecurityIntegration: bindOperation(
        getCodeSecurityIntegrationOperation(),
      ),
      /** Retrieves information about a specific code security scan. */
      getCodeSecurityScan: bindOperation(getCodeSecurityScanOperation()),
      /** Retrieves information about a code security scan configuration. */
      getCodeSecurityScanConfiguration: bindOperation(
        getCodeSecurityScanConfigurationOperation(),
      ),
      /** Retrieves setting configurations for Amazon Inspector scans. If you specify an accountId, this operation returns the scan configuration for that member account. You must be the delegated administrator for the specified member account. If you do not specify an accountId, this operation returns your own scan configuration. */
      getConfiguration: bindOperation(getConfigurationOperation()),
      /** Retrieves information about the Amazon Inspector delegated administrator for your organization. */
      getDelegatedAdminAccount: bindOperation(
        getDelegatedAdminAccountOperation(),
      ),
      /** Retrieves the activation status of Amazon Inspector deep inspection and custom paths associated with your account. */
      getEc2DeepInspectionConfiguration: bindOperation(
        getEc2DeepInspectionConfigurationOperation(),
      ),
      /** Gets an encryption key. */
      getEncryptionKey: bindOperation(getEncryptionKeyOperation()),
      /** Gets the status of a findings report. */
      getFindingsReportStatus: bindOperation(
        getFindingsReportStatusOperation(),
      ),
      /** Gets member information for your organization. */
      getMember: bindOperation(getMemberOperation()),
      /** Retrieves the status of a specific on-demand scan for a resource. */
      getOnDemandScanStatus: bindOperation(getOnDemandScanStatusOperation()),
      /** Gets details of a software bill of materials (SBOM) report. */
      getSbomExport: bindOperation(getSbomExportOperation()),
      /** Lists the permissions an account has to configure Amazon Inspector. If the account is a member account or standalone account with resources managed by an Organizations policy, the operation returns fewer permissions. This call returns one page. Use listAccountPermissionsPages to read subsequent pages. */
      listAccountPermissions: bindOperation(
        listAccountPermissionsOperationDefinition,
      ),
      /** Lists CIS scan configurations. This call returns one page. Use listCisScanConfigurationsPages to read subsequent pages. */
      listCisScanConfigurations: bindOperation(
        listCisScanConfigurationsOperationDefinition,
      ),
      /** Lists scan results aggregated by checks. This call returns one page. Use listCisScanResultsAggregatedByChecksPages to read subsequent pages. */
      listCisScanResultsAggregatedByChecks: bindOperation(
        listCisScanResultsAggregatedByChecksOperationDefinition,
      ),
      /** Lists scan results aggregated by a target resource. This call returns one page. Use listCisScanResultsAggregatedByTargetResourcePages to read subsequent pages. */
      listCisScanResultsAggregatedByTargetResource: bindOperation(
        listCisScanResultsAggregatedByTargetResourceOperationDefinition,
      ),
      /** Returns a CIS scan list. This call returns one page. Use listCisScansPages to read subsequent pages. */
      listCisScans: bindOperation(listCisScansOperationDefinition),
      /** Lists all code security integrations in your account. */
      listCodeSecurityIntegrations: bindOperation(
        listCodeSecurityIntegrationsOperation(),
      ),
      /** Lists the associations between code repositories and Amazon Inspector code security scan configurations. */
      listCodeSecurityScanConfigurationAssociations: bindOperation(
        listCodeSecurityScanConfigurationAssociationsOperation(),
      ),
      /** Lists all code security scan configurations in your account. */
      listCodeSecurityScanConfigurations: bindOperation(
        listCodeSecurityScanConfigurationsOperation(),
      ),
      /** Lists scan configurations for Amazon Web Services Config connectors. Results are paginated. Use the nextToken parameter to retrieve the next page of results. This call returns one page. Use listConnectorScanConfigurationsPages to read subsequent pages. */
      listConnectorScanConfigurations: bindOperation(
        listConnectorScanConfigurationsOperationDefinition,
      ),
      /** Lists connectors in your account. Results are paginated. Use the nextToken parameter to retrieve the next page of results. This call returns one page. Use listConnectorsPages to read subsequent pages. */
      listConnectors: bindOperation(listConnectorsOperationDefinition),
      /** Lists coverage details for your environment. This call returns one page. Use listCoveragePages to read subsequent pages. */
      listCoverage: bindOperation(listCoverageOperationDefinition),
      /** Lists Amazon Inspector coverage statistics for your environment. This call returns one page. Use listCoverageStatisticsPages to read subsequent pages. */
      listCoverageStatistics: bindOperation(
        listCoverageStatisticsOperationDefinition,
      ),
      /** Lists information about the Amazon Inspector delegated administrator of your organization. This call returns one page. Use listDelegatedAdminAccountsPages to read subsequent pages. */
      listDelegatedAdminAccounts: bindOperation(
        listDelegatedAdminAccountsOperationDefinition,
      ),
      /** Lists the filters associated with your account. This call returns one page. Use listFiltersPages to read subsequent pages. */
      listFilters: bindOperation(listFiltersOperationDefinition),
      /** Lists aggregated finding data for your environment based on specific criteria. This call returns one page. Use listFindingAggregationsPages to read subsequent pages. */
      listFindingAggregations: bindOperation(
        listFindingAggregationsOperationDefinition,
      ),
      /** Lists findings for your environment. This call returns one page. Use listFindingsPages to read subsequent pages. */
      listFindings: bindOperation(listFindingsOperationDefinition),
      /** List members associated with the Amazon Inspector delegated administrator for your organization. This call returns one page. Use listMembersPages to read subsequent pages. */
      listMembers: bindOperation(listMembersOperationDefinition),
      /** Lists the on-demand scans for a resource. This call returns one page. Use listOnDemandScansPages to read subsequent pages. */
      listOnDemandScans: bindOperation(listOnDemandScansOperationDefinition),
      /** Lists all tags attached to a given resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the Amazon Inspector usage totals over the last 30 days. This call returns one page. Use listUsageTotalsPages to read subsequent pages. */
      listUsageTotals: bindOperation(listUsageTotalsOperationDefinition),
      /** Resets an encryption key. After the key is reset your resources will be encrypted by an Amazon Web Services owned key. Success means AWS accepted the request. */
      resetEncryptionKey: bindOperation(resetEncryptionKeyOperation()),
      /** Lists Amazon Inspector coverage details for a specific vulnerability. This call returns one page. Use searchVulnerabilitiesPages to read subsequent pages. */
      searchVulnerabilities: bindOperation(
        searchVulnerabilitiesOperationDefinition,
      ),
      /** Sends a CIS session health. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
      sendCisSessionHealth: bindOperation(sendCisSessionHealthOperation()),
      /** Sends a CIS session telemetry. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
      sendCisSessionTelemetry: bindOperation(
        sendCisSessionTelemetryOperation(),
      ),
      /** Starts a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
      startCisSession: bindOperation(startCisSessionOperation()),
      /** Initiates a code security scan on a specified repository. */
      startCodeSecurityScan: bindOperation(startCodeSecurityScanOperation()),
      /** Starts an on-demand scan of the specified resource, such as an Amazon Machine Image (AMI). */
      startOnDemandScan: bindOperation(startOnDemandScanOperation()),
      /** Stops a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to stop a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
      stopCisSession: bindOperation(stopCisSessionOperation()),
      /** Adds tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a CIS scan configuration. */
      updateCisScanConfiguration: bindOperation(
        updateCisScanConfigurationOperation(),
      ),
      /** Updates an existing code security integration. */
      updateCodeSecurityIntegration: bindOperation(
        updateCodeSecurityIntegrationOperation(),
      ),
      /** Updates an existing code security scan configuration. */
      updateCodeSecurityScanConfiguration: bindOperation(
        updateCodeSecurityScanConfigurationOperation(),
      ),
      /** Updates the scan configuration for your Amazon Inspector account. If you don't specify an accountId, this operation updates the delegated administrator's configuration and propagates it to member accounts that have not been individually configured. If you specify an accountId, this operation updates that member account's configuration. Only the delegated administrator can specify an accountId; member accounts cannot call this operation. Success means AWS accepted the request. */
      updateConfiguration: bindOperation(updateConfigurationOperation()),
      /** Updates the description or provider-specific configuration details of an existing connector. */
      updateConnector: bindOperation(updateConnectorOperation()),
      /** Updates scan configuration settings for resources associated with an Amazon Web Services Config connector. Success means AWS accepted the request. */
      updateConnectorScanConfiguration: bindOperation(
        updateConnectorScanConfigurationOperation(),
      ),
      /** Activates, deactivates Amazon Inspector deep inspection, or updates custom paths for your account. */
      updateEc2DeepInspectionConfiguration: bindOperation(
        updateEc2DeepInspectionConfigurationOperation(),
      ),
      /** Updates an encryption key. A ResourceNotFoundException means that an Amazon Web Services owned key is being used for encryption. Success means AWS accepted the request. */
      updateEncryptionKey: bindOperation(updateEncryptionKeyOperation()),
      /** Specifies the action that is to be applied to the findings that match the filter. */
      updateFilter: bindOperation(updateFilterOperation()),
      /** Updates the Amazon Inspector deep inspection custom paths for your organization. You must be an Amazon Inspector delegated administrator to use this API. Success means AWS accepted the request. */
      updateOrgEc2DeepInspectionConfiguration: bindOperation(
        updateOrgEc2DeepInspectionConfigurationOperation(),
      ),
      /** Updates the configurations for your Amazon Inspector organization. */
      updateOrganizationConfiguration: bindOperation(
        updateOrganizationConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCisScanResultDetailsPages: bindOperationPages(
        getCisScanResultDetailsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getClustersForImagePages: bindOperationPages(
        getClustersForImageOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountPermissionsPages: bindOperationPages(
        listAccountPermissionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCisScanConfigurationsPages: bindOperationPages(
        listCisScanConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCisScanResultsAggregatedByChecksPages: bindOperationPages(
        listCisScanResultsAggregatedByChecksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCisScanResultsAggregatedByTargetResourcePages: bindOperationPages(
        listCisScanResultsAggregatedByTargetResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCisScansPages: bindOperationPages(listCisScansOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectorScanConfigurationsPages: bindOperationPages(
        listConnectorScanConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectorsPages: bindOperationPages(
        listConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoveragePages: bindOperationPages(listCoverageOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCoverageStatisticsPages: bindOperationPages(
        listCoverageStatisticsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDelegatedAdminAccountsPages: bindOperationPages(
        listDelegatedAdminAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFiltersPages: bindOperationPages(listFiltersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingAggregationsPages: bindOperationPages(
        listFindingAggregationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingsPages: bindOperationPages(listFindingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMembersPages: bindOperationPages(listMembersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOnDemandScansPages: bindOperationPages(
        listOnDemandScansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsageTotalsPages: bindOperationPages(
        listUsageTotalsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchVulnerabilitiesPages: bindOperationPages(
        searchVulnerabilitiesOperationDefinition,
      ),
    };
  },
);
