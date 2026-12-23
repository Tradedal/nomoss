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
  AssociateMemberRequest,
  AssociateMemberResponseContent,
  BadRequestException,
  BatchAssociateCodeSecurityScanConfigurationRequest,
  BatchAssociateCodeSecurityScanConfigurationResponseContent,
  BatchDisassociateCodeSecurityScanConfigurationRequest,
  BatchDisassociateCodeSecurityScanConfigurationResponseContent,
  BatchGetAccountStatusRequest,
  BatchGetAccountStatusResponseContent,
  BatchGetCodeSnippetRequest,
  BatchGetCodeSnippetResponseContent,
  BatchGetFindingDetailsRequest,
  BatchGetFindingDetailsResponseContent,
  BatchGetFreeTrialInfoRequest,
  BatchGetFreeTrialInfoResponseContent,
  BatchGetMemberEc2DeepInspectionStatusRequest,
  BatchGetMemberEc2DeepInspectionStatusResponseContent,
  BatchUpdateMemberEc2DeepInspectionStatusRequest,
  BatchUpdateMemberEc2DeepInspectionStatusResponseContent,
  CancelFindingsReportRequest,
  CancelFindingsReportResponseContent,
  CancelSbomExportRequest,
  CancelSbomExportResponseContent,
  ConflictException,
  CreateCisScanConfigurationRequest,
  CreateCisScanConfigurationResponseContent,
  CreateCodeSecurityIntegrationRequest,
  CreateCodeSecurityIntegrationResponseContent,
  CreateCodeSecurityScanConfigurationRequest,
  CreateCodeSecurityScanConfigurationResponseContent,
  CreateConnectorRequest,
  CreateConnectorResponseContent,
  CreateFilterRequest,
  CreateFilterResponseContent,
  CreateFindingsReportRequest,
  CreateFindingsReportResponseContent,
  CreateSbomExportRequest,
  CreateSbomExportResponseContent,
  DeleteCisScanConfigurationRequest,
  DeleteCisScanConfigurationResponseContent,
  DeleteCodeSecurityIntegrationRequest,
  DeleteCodeSecurityIntegrationResponseContent,
  DeleteCodeSecurityScanConfigurationRequest,
  DeleteCodeSecurityScanConfigurationResponseContent,
  DeleteConnectorRequest,
  DeleteFilterRequest,
  DeleteFilterResponseContent,
  DescribeOrganizationConfigurationRequest,
  DescribeOrganizationConfigurationResponseContent,
  DisableDelegatedAdminAccountRequest,
  DisableDelegatedAdminAccountResponseContent,
  DisableRequest,
  DisableResponseContent,
  DisassociateMemberRequest,
  DisassociateMemberResponseContent,
  EnableDelegatedAdminAccountRequest,
  EnableDelegatedAdminAccountResponseContent,
  EnableRequest,
  EnableResponseContent,
  GetCisScanReportRequest,
  GetCisScanReportResponseContent,
  GetCisScanResultDetailsRequest,
  GetCisScanResultDetailsResponseContent,
  GetClustersForImageRequest,
  GetClustersForImageResponseContent,
  GetCodeSecurityIntegrationRequest,
  GetCodeSecurityIntegrationResponseContent,
  GetCodeSecurityScanConfigurationRequest,
  GetCodeSecurityScanConfigurationResponseContent,
  GetCodeSecurityScanRequest,
  GetCodeSecurityScanResponseContent,
  GetConfigurationRequest,
  GetConfigurationResponseContent,
  GetDelegatedAdminAccountRequest,
  GetDelegatedAdminAccountResponseContent,
  GetEc2DeepInspectionConfigurationRequest,
  GetEc2DeepInspectionConfigurationResponseContent,
  GetEncryptionKeyRequest,
  GetEncryptionKeyResponseContent,
  GetFindingsReportStatusRequest,
  GetFindingsReportStatusResponseContent,
  GetMemberRequest,
  GetMemberResponseContent,
  GetOnDemandScanStatusRequest,
  GetOnDemandScanStatusResponseContent,
  GetSbomExportRequest,
  GetSbomExportResponseContent,
  InternalServerException,
  ListAccountPermissionsRequest,
  ListAccountPermissionsResponseContent,
  ListCisScanConfigurationsRequest,
  ListCisScanConfigurationsResponseContent,
  ListCisScanResultsAggregatedByChecksRequest,
  ListCisScanResultsAggregatedByChecksResponseContent,
  ListCisScanResultsAggregatedByTargetResourceRequest,
  ListCisScanResultsAggregatedByTargetResourceResponseContent,
  ListCisScansRequest,
  ListCisScansResponseContent,
  ListCodeSecurityIntegrationsRequest,
  ListCodeSecurityIntegrationsResponseContent,
  ListCodeSecurityScanConfigurationAssociationsRequest,
  ListCodeSecurityScanConfigurationAssociationsResponseContent,
  ListCodeSecurityScanConfigurationsRequest,
  ListCodeSecurityScanConfigurationsResponseContent,
  ListConnectorScanConfigurationsRequest,
  ListConnectorScanConfigurationsResponseContent,
  ListConnectorsRequest,
  ListConnectorsResponseContent,
  ListCoverageRequest,
  ListCoverageResponseContent,
  ListCoverageStatisticsRequest,
  ListCoverageStatisticsResponseContent,
  ListDelegatedAdminAccountsRequest,
  ListDelegatedAdminAccountsResponseContent,
  ListFiltersRequest,
  ListFiltersResponseContent,
  ListFindingAggregationsRequest,
  ListFindingAggregationsResponseContent,
  ListFindingsRequest,
  ListFindingsResponseContent,
  ListMembersRequest,
  ListMembersResponseContent,
  ListOnDemandScansRequest,
  ListOnDemandScansResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListUsageTotalsRequest,
  ListUsageTotalsResponseContent,
  ResetEncryptionKeyRequest,
  ResourceNotFoundException,
  SearchVulnerabilitiesRequest,
  SearchVulnerabilitiesResponseContent,
  SendCisSessionHealthRequest,
  SendCisSessionTelemetryRequest,
  ServiceQuotaExceededException,
  StartCisSessionRequest,
  StartCodeSecurityScanRequest,
  StartCodeSecurityScanResponseContent,
  StartOnDemandScanRequest,
  StartOnDemandScanResponseContent,
  StopCisSessionRequest,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateCisScanConfigurationRequest,
  UpdateCisScanConfigurationResponseContent,
  UpdateCodeSecurityIntegrationRequest,
  UpdateCodeSecurityIntegrationResponseContent,
  UpdateCodeSecurityScanConfigurationRequest,
  UpdateCodeSecurityScanConfigurationResponseContent,
  UpdateConfigurationRequest,
  UpdateConnectorRequest,
  UpdateConnectorResponseContent,
  UpdateConnectorScanConfigurationRequest,
  UpdateEc2DeepInspectionConfigurationRequest,
  UpdateEc2DeepInspectionConfigurationResponseContent,
  UpdateEncryptionKeyRequest,
  UpdateFilterRequest,
  UpdateFilterResponseContent,
  UpdateOrganizationConfigurationRequest,
  UpdateOrganizationConfigurationResponseContent,
  UpdateOrgEc2DeepInspectionConfigurationRequest,
  ValidationException,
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
  schema: AccessDeniedException,
};

const inspector2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const inspector2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const inspector2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const inspector2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const inspector2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const inspector2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const inspector2ErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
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
      payload: AssociateMemberRequest.mapFields(pick(["accountId"])),
    },
    input: AssociateMemberRequest,
    output: AssociateMemberResponseContent,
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
      payload: BatchAssociateCodeSecurityScanConfigurationRequest.mapFields(
        pick(["associateConfigurationRequests"]),
      ),
    },
    input: BatchAssociateCodeSecurityScanConfigurationRequest,
    output: BatchAssociateCodeSecurityScanConfigurationResponseContent,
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
      payload: BatchDisassociateCodeSecurityScanConfigurationRequest.mapFields(
        pick(["disassociateConfigurationRequests"]),
      ),
    },
    input: BatchDisassociateCodeSecurityScanConfigurationRequest,
    output: BatchDisassociateCodeSecurityScanConfigurationResponseContent,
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
      payload: BatchGetAccountStatusRequest.mapFields(pick(["accountIds"])),
    },
    input: BatchGetAccountStatusRequest,
    output: BatchGetAccountStatusResponseContent,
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
      payload: BatchGetCodeSnippetRequest.mapFields(pick(["findingArns"])),
    },
    input: BatchGetCodeSnippetRequest,
    output: BatchGetCodeSnippetResponseContent,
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
      payload: BatchGetFindingDetailsRequest.mapFields(pick(["findingArns"])),
    },
    input: BatchGetFindingDetailsRequest,
    output: BatchGetFindingDetailsResponseContent,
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
      payload: BatchGetFreeTrialInfoRequest.mapFields(pick(["accountIds"])),
    },
    input: BatchGetFreeTrialInfoRequest,
    output: BatchGetFreeTrialInfoResponseContent,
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
      payload: BatchGetMemberEc2DeepInspectionStatusRequest.mapFields(
        pick(["accountIds"]),
      ),
    },
    input: BatchGetMemberEc2DeepInspectionStatusRequest,
    output: BatchGetMemberEc2DeepInspectionStatusResponseContent,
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
      payload: BatchUpdateMemberEc2DeepInspectionStatusRequest.mapFields(
        pick(["accountIds"]),
      ),
    },
    input: BatchUpdateMemberEc2DeepInspectionStatusRequest,
    output: BatchUpdateMemberEc2DeepInspectionStatusResponseContent,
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
      payload: CancelFindingsReportRequest.mapFields(pick(["reportId"])),
    },
    input: CancelFindingsReportRequest,
    output: CancelFindingsReportResponseContent,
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
      payload: CancelSbomExportRequest.mapFields(pick(["reportId"])),
    },
    input: CancelSbomExportRequest,
    output: CancelSbomExportResponseContent,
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
      payload: CreateCisScanConfigurationRequest.mapFields(
        pick(["securityLevel", "scanName", "schedule", "targets", "tags"]),
      ),
    },
    input: CreateCisScanConfigurationRequest,
    output: CreateCisScanConfigurationResponseContent,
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
      payload: CreateCodeSecurityIntegrationRequest.mapFields(
        pick(["name", "details", "type", "tags"]),
      ),
    },
    input: CreateCodeSecurityIntegrationRequest,
    output: CreateCodeSecurityIntegrationResponseContent,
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
      payload: CreateCodeSecurityScanConfigurationRequest.mapFields(
        pick(["scopeSettings", "level", "configuration", "name", "tags"]),
      ),
    },
    input: CreateCodeSecurityScanConfigurationRequest,
    output: CreateCodeSecurityScanConfigurationResponseContent,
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
      payload: CreateConnectorRequest.mapFields(
        pick([
          "provider",
          "clientToken",
          "name",
          "description",
          "providerDetail",
          "tags",
        ]),
      ),
    },
    input: CreateConnectorRequest,
    output: CreateConnectorResponseContent,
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
      payload: CreateFilterRequest.mapFields(
        pick([
          "filterCriteria",
          "reason",
          "name",
          "action",
          "description",
          "tags",
        ]),
      ),
    },
    input: CreateFilterRequest,
    output: CreateFilterResponseContent,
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
      payload: CreateFindingsReportRequest.mapFields(
        pick(["filterCriteria", "s3Destination", "reportFormat"]),
      ),
    },
    input: CreateFindingsReportRequest,
    output: CreateFindingsReportResponseContent,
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
      payload: CreateSbomExportRequest.mapFields(
        pick(["s3Destination", "resourceFilterCriteria", "reportFormat"]),
      ),
    },
    input: CreateSbomExportRequest,
    output: CreateSbomExportResponseContent,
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
      payload: DeleteCisScanConfigurationRequest.mapFields(
        pick(["scanConfigurationArn"]),
      ),
    },
    input: DeleteCisScanConfigurationRequest,
    output: DeleteCisScanConfigurationResponseContent,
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
      payload: DeleteCodeSecurityIntegrationRequest.mapFields(
        pick(["integrationArn"]),
      ),
    },
    input: DeleteCodeSecurityIntegrationRequest,
    output: DeleteCodeSecurityIntegrationResponseContent,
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
      payload: DeleteCodeSecurityScanConfigurationRequest.mapFields(
        pick(["scanConfigurationArn"]),
      ),
    },
    input: DeleteCodeSecurityScanConfigurationRequest,
    output: DeleteCodeSecurityScanConfigurationResponseContent,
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
      payload: DeleteConnectorRequest.mapFields(pick(["connectorArn"])),
    },
    input: DeleteConnectorRequest,
    output: Empty(200),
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
      payload: DeleteFilterRequest.mapFields(pick(["arn"])),
    },
    input: DeleteFilterRequest,
    output: DeleteFilterResponseContent,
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
    input: DescribeOrganizationConfigurationRequest,
    output: DescribeOrganizationConfigurationResponseContent,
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
      payload: DisableRequest.mapFields(pick(["resourceTypes", "accountIds"])),
    },
    input: DisableRequest,
    output: DisableResponseContent,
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
      payload: DisableDelegatedAdminAccountRequest.mapFields(
        pick(["delegatedAdminAccountId"]),
      ),
    },
    input: DisableDelegatedAdminAccountRequest,
    output: DisableDelegatedAdminAccountResponseContent,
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
      payload: DisassociateMemberRequest.mapFields(pick(["accountId"])),
    },
    input: DisassociateMemberRequest,
    output: DisassociateMemberResponseContent,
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
      payload: EnableRequest.mapFields(
        pick(["resourceTypes", "accountIds", "clientToken"]),
      ),
    },
    input: EnableRequest,
    output: EnableResponseContent,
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
      payload: EnableDelegatedAdminAccountRequest.mapFields(
        pick(["delegatedAdminAccountId", "clientToken"]),
      ),
    },
    input: EnableDelegatedAdminAccountRequest,
    output: EnableDelegatedAdminAccountResponseContent,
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
      payload: GetCisScanReportRequest.mapFields(
        pick(["scanArn", "reportFormat", "targetAccounts"]),
      ),
    },
    input: GetCisScanReportRequest,
    output: GetCisScanReportResponseContent,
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
      payload: GetCisScanResultDetailsRequest.mapFields(
        pick([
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
    input: GetCisScanResultDetailsRequest,
    output: GetCisScanResultDetailsResponseContent,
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
      payload: GetClustersForImageRequest.mapFields(
        pick(["filter", "maxResults", "nextToken"]),
      ),
    },
    input: GetClustersForImageRequest,
    output: GetClustersForImageResponseContent,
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
      payload: GetCodeSecurityIntegrationRequest.mapFields(
        pick(["integrationArn", "tags"]),
      ),
    },
    input: GetCodeSecurityIntegrationRequest,
    output: GetCodeSecurityIntegrationResponseContent,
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
      payload: GetCodeSecurityScanRequest.mapFields(
        pick(["resource", "scanId"]),
      ),
    },
    input: GetCodeSecurityScanRequest,
    output: GetCodeSecurityScanResponseContent,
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
      payload: GetCodeSecurityScanConfigurationRequest.mapFields(
        pick(["scanConfigurationArn"]),
      ),
    },
    input: GetCodeSecurityScanConfigurationRequest,
    output: GetCodeSecurityScanConfigurationResponseContent,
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
      payload: GetConfigurationRequest.mapFields(pick(["accountId"])),
    },
    input: GetConfigurationRequest,
    output: GetConfigurationResponseContent,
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
    input: GetDelegatedAdminAccountRequest,
    output: GetDelegatedAdminAccountResponseContent,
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
    input: GetEc2DeepInspectionConfigurationRequest,
    output: GetEc2DeepInspectionConfigurationResponseContent,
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
      query: GetEncryptionKeyRequest.mapFields(
        pick(["scanType", "resourceType"]),
      ),
    },
    input: GetEncryptionKeyRequest,
    output: GetEncryptionKeyResponseContent,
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
      payload: GetFindingsReportStatusRequest.mapFields(pick(["reportId"])),
    },
    input: GetFindingsReportStatusRequest,
    output: GetFindingsReportStatusResponseContent,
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
      payload: GetMemberRequest.mapFields(pick(["accountId"])),
    },
    input: GetMemberRequest,
    output: GetMemberResponseContent,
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
      payload: GetOnDemandScanStatusRequest.mapFields(
        pick(["resourceId", "scanId", "resourceType"]),
      ),
    },
    input: GetOnDemandScanStatusRequest,
    output: GetOnDemandScanStatusResponseContent,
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
      payload: GetSbomExportRequest.mapFields(pick(["reportId"])),
    },
    input: GetSbomExportRequest,
    output: GetSbomExportResponseContent,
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
      payload: ListAccountPermissionsRequest.mapFields(
        pick(["service", "maxResults", "nextToken"]),
      ),
    },
    input: ListAccountPermissionsRequest,
    output: ListAccountPermissionsResponseContent,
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
      payload: ListCisScanConfigurationsRequest.mapFields(
        pick([
          "filterCriteria",
          "nextToken",
          "maxResults",
          "sortOrder",
          "sortBy",
        ]),
      ),
    },
    input: ListCisScanConfigurationsRequest,
    output: ListCisScanConfigurationsResponseContent,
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
      payload: ListCisScanResultsAggregatedByChecksRequest.mapFields(
        pick([
          "filterCriteria",
          "scanArn",
          "nextToken",
          "maxResults",
          "sortOrder",
          "sortBy",
        ]),
      ),
    },
    input: ListCisScanResultsAggregatedByChecksRequest,
    output: ListCisScanResultsAggregatedByChecksResponseContent,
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
      payload: ListCisScanResultsAggregatedByTargetResourceRequest.mapFields(
        pick([
          "filterCriteria",
          "scanArn",
          "nextToken",
          "maxResults",
          "sortOrder",
          "sortBy",
        ]),
      ),
    },
    input: ListCisScanResultsAggregatedByTargetResourceRequest,
    output: ListCisScanResultsAggregatedByTargetResourceResponseContent,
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
      payload: ListCisScansRequest.mapFields(
        pick([
          "filterCriteria",
          "nextToken",
          "maxResults",
          "sortOrder",
          "sortBy",
          "detailLevel",
        ]),
      ),
    },
    input: ListCisScansRequest,
    output: ListCisScansResponseContent,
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
      query: ListCodeSecurityIntegrationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListCodeSecurityIntegrationsRequest,
    output: ListCodeSecurityIntegrationsResponseContent,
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
      query: ListCodeSecurityScanConfigurationAssociationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
      payload: ListCodeSecurityScanConfigurationAssociationsRequest.mapFields(
        pick(["scanConfigurationArn"]),
      ),
    },
    input: ListCodeSecurityScanConfigurationAssociationsRequest,
    output: ListCodeSecurityScanConfigurationAssociationsResponseContent,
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
      query: ListCodeSecurityScanConfigurationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListCodeSecurityScanConfigurationsRequest,
    output: ListCodeSecurityScanConfigurationsResponseContent,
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
      payload: ListConnectorScanConfigurationsRequest.mapFields(
        pick(["maxResults", "nextToken", "awsConfigConnectorArns"]),
      ),
    },
    input: ListConnectorScanConfigurationsRequest,
    output: ListConnectorScanConfigurationsResponseContent,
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
      payload: ListConnectorsRequest.mapFields(
        pick(["filterCriteria", "maxResults", "nextToken"]),
      ),
    },
    input: ListConnectorsRequest,
    output: ListConnectorsResponseContent,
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
      payload: ListCoverageRequest.mapFields(
        pick(["filterCriteria", "maxResults", "nextToken"]),
      ),
    },
    input: ListCoverageRequest,
    output: ListCoverageResponseContent,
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
      payload: ListCoverageStatisticsRequest.mapFields(
        pick(["filterCriteria", "nextToken", "groupBy"]),
      ),
    },
    input: ListCoverageStatisticsRequest,
    output: ListCoverageStatisticsResponseContent,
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
      payload: ListDelegatedAdminAccountsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDelegatedAdminAccountsRequest,
    output: ListDelegatedAdminAccountsResponseContent,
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
      payload: ListFiltersRequest.mapFields(
        pick(["nextToken", "maxResults", "action", "arns"]),
      ),
    },
    input: ListFiltersRequest,
    output: ListFiltersResponseContent,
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
      payload: ListFindingAggregationsRequest.mapFields(
        pick([
          "aggregationType",
          "nextToken",
          "maxResults",
          "accountIds",
          "aggregationRequest",
        ]),
      ),
    },
    input: ListFindingAggregationsRequest,
    output: ListFindingAggregationsResponseContent,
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
      payload: ListFindingsRequest.mapFields(
        pick(["filterCriteria", "maxResults", "nextToken", "sortCriteria"]),
      ),
    },
    input: ListFindingsRequest,
    output: ListFindingsResponseContent,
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
      payload: ListMembersRequest.mapFields(
        pick(["maxResults", "nextToken", "onlyAssociated"]),
      ),
    },
    input: ListMembersRequest,
    output: ListMembersResponseContent,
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
      payload: ListOnDemandScansRequest.mapFields(
        pick(["resourceId", "maxResults", "nextToken", "resourceType"]),
      ),
    },
    input: ListOnDemandScansRequest,
    output: ListOnDemandScansResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      payload: ListUsageTotalsRequest.mapFields(
        pick(["maxResults", "nextToken", "accountIds"]),
      ),
    },
    input: ListUsageTotalsRequest,
    output: ListUsageTotalsResponseContent,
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
      payload: ResetEncryptionKeyRequest.mapFields(
        pick(["scanType", "resourceType"]),
      ),
    },
    input: ResetEncryptionKeyRequest,
    output: Empty(200),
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
      payload: SearchVulnerabilitiesRequest.mapFields(
        pick(["filterCriteria", "nextToken"]),
      ),
    },
    input: SearchVulnerabilitiesRequest,
    output: SearchVulnerabilitiesResponseContent,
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
      payload: SendCisSessionHealthRequest.mapFields(
        pick(["scanJobId", "sessionToken"]),
      ),
    },
    input: SendCisSessionHealthRequest,
    output: Empty(200),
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
      payload: SendCisSessionTelemetryRequest.mapFields(
        pick(["scanJobId", "sessionToken", "messages"]),
      ),
    },
    input: SendCisSessionTelemetryRequest,
    output: Empty(200),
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
      payload: StartCisSessionRequest.mapFields(pick(["scanJobId", "message"])),
    },
    input: StartCisSessionRequest,
    output: Empty(200),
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
      payload: StartCodeSecurityScanRequest.mapFields(
        pick(["resource", "clientToken"]),
      ),
    },
    input: StartCodeSecurityScanRequest,
    output: StartCodeSecurityScanResponseContent,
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
      payload: StartOnDemandScanRequest.mapFields(
        pick(["resourceId", "clientToken", "resourceType"]),
      ),
    },
    input: StartOnDemandScanRequest,
    output: StartOnDemandScanResponseContent,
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
      payload: StopCisSessionRequest.mapFields(
        pick(["scanJobId", "sessionToken", "message"]),
      ),
    },
    input: StopCisSessionRequest,
    output: Empty(200),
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      payload: UpdateCisScanConfigurationRequest.mapFields(
        pick([
          "securityLevel",
          "scanName",
          "schedule",
          "scanConfigurationArn",
          "targets",
        ]),
      ),
    },
    input: UpdateCisScanConfigurationRequest,
    output: UpdateCisScanConfigurationResponseContent,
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
      payload: UpdateCodeSecurityIntegrationRequest.mapFields(
        pick(["details", "integrationArn"]),
      ),
    },
    input: UpdateCodeSecurityIntegrationRequest,
    output: UpdateCodeSecurityIntegrationResponseContent,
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
      payload: UpdateCodeSecurityScanConfigurationRequest.mapFields(
        pick(["configuration", "scanConfigurationArn"]),
      ),
    },
    input: UpdateCodeSecurityScanConfigurationRequest,
    output: UpdateCodeSecurityScanConfigurationResponseContent,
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
      payload: UpdateConfigurationRequest.mapFields(
        pick([
          "accountId",
          "amiConfiguration",
          "ec2Configuration",
          "updateConfigurationInheritance",
          "ecrConfiguration",
        ]),
      ),
    },
    input: UpdateConfigurationRequest,
    output: Empty(200),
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
      payload: UpdateConnectorRequest.mapFields(
        pick(["connectorArn", "description", "providerDetail"]),
      ),
    },
    input: UpdateConnectorRequest,
    output: UpdateConnectorResponseContent,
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
      payload: UpdateConnectorScanConfigurationRequest.mapFields(
        pick(["scanConfiguration", "awsConfigConnectorArn"]),
      ),
    },
    input: UpdateConnectorScanConfigurationRequest,
    output: Empty(200),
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
      payload: UpdateEc2DeepInspectionConfigurationRequest.mapFields(
        pick(["activateDeepInspection", "packagePaths"]),
      ),
    },
    input: UpdateEc2DeepInspectionConfigurationRequest,
    output: UpdateEc2DeepInspectionConfigurationResponseContent,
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
      payload: UpdateEncryptionKeyRequest.mapFields(
        pick(["kmsKeyId", "scanType", "resourceType"]),
      ),
    },
    input: UpdateEncryptionKeyRequest,
    output: Empty(200),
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
      payload: UpdateFilterRequest.mapFields(
        pick([
          "filterCriteria",
          "reason",
          "filterArn",
          "name",
          "action",
          "description",
        ]),
      ),
    },
    input: UpdateFilterRequest,
    output: UpdateFilterResponseContent,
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
      payload: UpdateOrgEc2DeepInspectionConfigurationRequest.mapFields(
        pick(["orgPackagePaths"]),
      ),
    },
    input: UpdateOrgEc2DeepInspectionConfigurationRequest,
    output: Empty(200),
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
      payload: UpdateOrganizationConfigurationRequest.mapFields(
        pick(["autoEnable"]),
      ),
    },
    input: UpdateOrganizationConfigurationRequest,
    output: UpdateOrganizationConfigurationResponseContent,
    errors: [
      inspector2ErrorAccessDeniedException,
      inspector2ErrorInternalServerException,
      inspector2ErrorThrottlingException,
      inspector2ErrorValidationException,
    ],
  }) as const;

/** Associates an Amazon Web Services account with an Amazon Inspector delegated administrator. An HTTP 200 response indicates the association was successfully started, but doesn’t indicate whether it was completed. You can check if the association completed by using ListMembers for multiple accounts or GetMembers for a single account. */
export const makeAssociateMember = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(associateMemberOperation()),
  );

/** Associates multiple code repositories with an Amazon Inspector code security scan configuration. */
export const makeBatchAssociateCodeSecurityScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      batchAssociateCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Disassociates multiple code repositories from an Amazon Inspector code security scan configuration. */
export const makeBatchDisassociateCodeSecurityScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      batchDisassociateCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Retrieves the Amazon Inspector status of multiple Amazon Web Services accounts within your environment. */
export const makeBatchGetAccountStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(batchGetAccountStatusOperation()),
  );

/** Retrieves code snippets from findings that Amazon Inspector detected code vulnerabilities in. */
export const makeBatchGetCodeSnippet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(batchGetCodeSnippetOperation()),
  );

/** Gets vulnerability details for findings. */
export const makeBatchGetFindingDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(batchGetFindingDetailsOperation()),
  );

/** Gets free trial status for multiple Amazon Web Services accounts. */
export const makeBatchGetFreeTrialInfo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(batchGetFreeTrialInfoOperation()),
  );

/** Retrieves Amazon Inspector deep inspection activation status of multiple member accounts within your organization. You must be the delegated administrator of an organization in Amazon Inspector to use this API. */
export const makeBatchGetMemberEc2DeepInspectionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      batchGetMemberEc2DeepInspectionStatusOperation(),
    ),
  );

/** Activates or deactivates Amazon Inspector deep inspection for the provided member accounts in your organization. You must be the delegated administrator of an organization in Amazon Inspector to use this API. */
export const makeBatchUpdateMemberEc2DeepInspectionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      batchUpdateMemberEc2DeepInspectionStatusOperation(),
    ),
  );

/** Cancels the given findings report. */
export const makeCancelFindingsReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(cancelFindingsReportOperation()),
  );

/** Cancels a software bill of materials (SBOM) report. */
export const makeCancelSbomExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(cancelSbomExportOperation()),
  );

/** Creates a CIS scan configuration. */
export const makeCreateCisScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createCisScanConfigurationOperation()),
  );

/** Creates a code security integration with a source code repository provider. */
export const makeCreateCodeSecurityIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      createCodeSecurityIntegrationOperation(),
    ),
  );

/** Creates a scan configuration for code security scanning. */
export const makeCreateCodeSecurityScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      createCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Creates a connector that links an external cloud provider to Amazon Inspector for vulnerability scanning. */
export const makeCreateConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createConnectorOperation()),
  );

/** Creates a filter resource using specified filter criteria. When the filter action is set to SUPPRESS this action creates a suppression rule. */
export const makeCreateFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createFilterOperation()),
  );

/** Creates a finding report. By default only ACTIVE findings are returned in the report. To see SUPRESSED or CLOSED findings you must specify a value for the findingStatus filter criteria. */
export const makeCreateFindingsReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createFindingsReportOperation()),
  );

/** Creates a software bill of materials (SBOM) report. */
export const makeCreateSbomExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(createSbomExportOperation()),
  );

/** Deletes a CIS scan configuration. */
export const makeDeleteCisScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(deleteCisScanConfigurationOperation()),
  );

/** Deletes a code security integration. */
export const makeDeleteCodeSecurityIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      deleteCodeSecurityIntegrationOperation(),
    ),
  );

/** Deletes a code security scan configuration. */
export const makeDeleteCodeSecurityScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      deleteCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Deletes a connector from your account. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(deleteConnectorOperation()),
  );

/** Deletes a filter resource. */
export const makeDeleteFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(deleteFilterOperation()),
  );

/** Describe Amazon Inspector configuration settings for an Amazon Web Services organization. */
export const makeDescribeOrganizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      describeOrganizationConfigurationOperation(),
    ),
  );

/** Disables Amazon Inspector scans for one or more Amazon Web Services accounts. Disabling all scan types in an account disables the Amazon Inspector service. */
export const makeDisable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(disableOperation()),
  );

/** Disables the Amazon Inspector delegated administrator for your organization. */
export const makeDisableDelegatedAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      disableDelegatedAdminAccountOperation(),
    ),
  );

/** Disassociates a member account from an Amazon Inspector delegated administrator. */
export const makeDisassociateMember = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(disassociateMemberOperation()),
  );

/** Enables Amazon Inspector scans for one or more Amazon Web Services accounts. */
export const makeEnable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(enableOperation()),
  );

/** Enables the Amazon Inspector delegated administrator for your Organizations organization. */
export const makeEnableDelegatedAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      enableDelegatedAdminAccountOperation(),
    ),
  );

/** Retrieves a CIS scan report. */
export const makeGetCisScanReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getCisScanReportOperation()),
  );

/** Retrieves CIS scan result details. This call returns one page. Use getCisScanResultDetailsPages to read subsequent pages. */
export const makeGetCisScanResultDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getCisScanResultDetailsOperation()),
  );

/** Returns a list of clusters and metadata associated with an image. This call returns one page. Use getClustersForImagePages to read subsequent pages. */
export const makeGetClustersForImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getClustersForImageOperation()),
  );

/** Retrieves information about a code security integration. */
export const makeGetCodeSecurityIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getCodeSecurityIntegrationOperation()),
  );

/** Retrieves information about a specific code security scan. */
export const makeGetCodeSecurityScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getCodeSecurityScanOperation()),
  );

/** Retrieves information about a code security scan configuration. */
export const makeGetCodeSecurityScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      getCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Retrieves setting configurations for Amazon Inspector scans. If you specify an accountId, this operation returns the scan configuration for that member account. You must be the delegated administrator for the specified member account. If you do not specify an accountId, this operation returns your own scan configuration. */
export const makeGetConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getConfigurationOperation()),
  );

/** Retrieves information about the Amazon Inspector delegated administrator for your organization. */
export const makeGetDelegatedAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getDelegatedAdminAccountOperation()),
  );

/** Retrieves the activation status of Amazon Inspector deep inspection and custom paths associated with your account. */
export const makeGetEc2DeepInspectionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      getEc2DeepInspectionConfigurationOperation(),
    ),
  );

/** Gets an encryption key. */
export const makeGetEncryptionKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getEncryptionKeyOperation()),
  );

/** Gets the status of a findings report. */
export const makeGetFindingsReportStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getFindingsReportStatusOperation()),
  );

/** Gets member information for your organization. */
export const makeGetMember = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getMemberOperation()),
  );

/** Retrieves the status of a specific on-demand scan for a resource. */
export const makeGetOnDemandScanStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getOnDemandScanStatusOperation()),
  );

/** Gets details of a software bill of materials (SBOM) report. */
export const makeGetSbomExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(getSbomExportOperation()),
  );

/** Lists the permissions an account has to configure Amazon Inspector. If the account is a member account or standalone account with resources managed by an Organizations policy, the operation returns fewer permissions. This call returns one page. Use listAccountPermissionsPages to read subsequent pages. */
export const makeListAccountPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listAccountPermissionsOperation()),
  );

/** Lists CIS scan configurations. This call returns one page. Use listCisScanConfigurationsPages to read subsequent pages. */
export const makeListCisScanConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listCisScanConfigurationsOperation()),
  );

/** Lists scan results aggregated by checks. This call returns one page. Use listCisScanResultsAggregatedByChecksPages to read subsequent pages. */
export const makeListCisScanResultsAggregatedByChecks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCisScanResultsAggregatedByChecksOperation(),
    ),
  );

/** Lists scan results aggregated by a target resource. This call returns one page. Use listCisScanResultsAggregatedByTargetResourcePages to read subsequent pages. */
export const makeListCisScanResultsAggregatedByTargetResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCisScanResultsAggregatedByTargetResourceOperation(),
    ),
  );

/** Returns a CIS scan list. This call returns one page. Use listCisScansPages to read subsequent pages. */
export const makeListCisScans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listCisScansOperation()),
  );

/** Lists all code security integrations in your account. */
export const makeListCodeSecurityIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCodeSecurityIntegrationsOperation(),
    ),
  );

/** Lists the associations between code repositories and Amazon Inspector code security scan configurations. */
export const makeListCodeSecurityScanConfigurationAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCodeSecurityScanConfigurationAssociationsOperation(),
    ),
  );

/** Lists all code security scan configurations in your account. */
export const makeListCodeSecurityScanConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listCodeSecurityScanConfigurationsOperation(),
    ),
  );

/** Lists scan configurations for Amazon Web Services Config connectors. Results are paginated. Use the nextToken parameter to retrieve the next page of results. This call returns one page. Use listConnectorScanConfigurationsPages to read subsequent pages. */
export const makeListConnectorScanConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      listConnectorScanConfigurationsOperation(),
    ),
  );

/** Lists connectors in your account. Results are paginated. Use the nextToken parameter to retrieve the next page of results. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listConnectorsOperation()),
  );

/** Lists coverage details for your environment. This call returns one page. Use listCoveragePages to read subsequent pages. */
export const makeListCoverage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listCoverageOperation()),
  );

/** Lists Amazon Inspector coverage statistics for your environment. This call returns one page. Use listCoverageStatisticsPages to read subsequent pages. */
export const makeListCoverageStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listCoverageStatisticsOperation()),
  );

/** Lists information about the Amazon Inspector delegated administrator of your organization. This call returns one page. Use listDelegatedAdminAccountsPages to read subsequent pages. */
export const makeListDelegatedAdminAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listDelegatedAdminAccountsOperation()),
  );

/** Lists the filters associated with your account. This call returns one page. Use listFiltersPages to read subsequent pages. */
export const makeListFilters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listFiltersOperation()),
  );

/** Lists aggregated finding data for your environment based on specific criteria. This call returns one page. Use listFindingAggregationsPages to read subsequent pages. */
export const makeListFindingAggregations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listFindingAggregationsOperation()),
  );

/** Lists findings for your environment. This call returns one page. Use listFindingsPages to read subsequent pages. */
export const makeListFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listFindingsOperation()),
  );

/** List members associated with the Amazon Inspector delegated administrator for your organization. This call returns one page. Use listMembersPages to read subsequent pages. */
export const makeListMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listMembersOperation()),
  );

/** Lists the on-demand scans for a resource. This call returns one page. Use listOnDemandScansPages to read subsequent pages. */
export const makeListOnDemandScans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listOnDemandScansOperation()),
  );

/** Lists all tags attached to a given resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listTagsForResourceOperation()),
  );

/** Lists the Amazon Inspector usage totals over the last 30 days. This call returns one page. Use listUsageTotalsPages to read subsequent pages. */
export const makeListUsageTotals = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(listUsageTotalsOperation()),
  );

/** Resets an encryption key. After the key is reset your resources will be encrypted by an Amazon Web Services owned key. Success means AWS accepted the request. */
export const makeResetEncryptionKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(resetEncryptionKeyOperation()),
  );

/** Lists Amazon Inspector coverage details for a specific vulnerability. This call returns one page. Use searchVulnerabilitiesPages to read subsequent pages. */
export const makeSearchVulnerabilities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(searchVulnerabilitiesOperation()),
  );

/** Sends a CIS session health. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
export const makeSendCisSessionHealth = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(sendCisSessionHealthOperation()),
  );

/** Sends a CIS session telemetry. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
export const makeSendCisSessionTelemetry = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(sendCisSessionTelemetryOperation()),
  );

/** Starts a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
export const makeStartCisSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(startCisSessionOperation()),
  );

/** Initiates a code security scan on a specified repository. */
export const makeStartCodeSecurityScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(startCodeSecurityScanOperation()),
  );

/** Starts an on-demand scan of the specified resource, such as an Amazon Machine Image (AMI). */
export const makeStartOnDemandScan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(startOnDemandScanOperation()),
  );

/** Stops a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to stop a CIS scan session for the scan ID supplied by the service. Success means AWS accepted the request. */
export const makeStopCisSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(stopCisSessionOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(untagResourceOperation()),
  );

/** Updates a CIS scan configuration. */
export const makeUpdateCisScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateCisScanConfigurationOperation()),
  );

/** Updates an existing code security integration. */
export const makeUpdateCodeSecurityIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateCodeSecurityIntegrationOperation(),
    ),
  );

/** Updates an existing code security scan configuration. */
export const makeUpdateCodeSecurityScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateCodeSecurityScanConfigurationOperation(),
    ),
  );

/** Updates the scan configuration for your Amazon Inspector account. If you don't specify an accountId, this operation updates the delegated administrator's configuration and propagates it to member accounts that have not been individually configured. If you specify an accountId, this operation updates that member account's configuration. Only the delegated administrator can specify an accountId; member accounts cannot call this operation. Success means AWS accepted the request. */
export const makeUpdateConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateConfigurationOperation()),
  );

/** Updates the description or provider-specific configuration details of an existing connector. */
export const makeUpdateConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateConnectorOperation()),
  );

/** Updates scan configuration settings for resources associated with an Amazon Web Services Config connector. Success means AWS accepted the request. */
export const makeUpdateConnectorScanConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateConnectorScanConfigurationOperation(),
    ),
  );

/** Activates, deactivates Amazon Inspector deep inspection, or updates custom paths for your account. */
export const makeUpdateEc2DeepInspectionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateEc2DeepInspectionConfigurationOperation(),
    ),
  );

/** Updates an encryption key. A ResourceNotFoundException means that an Amazon Web Services owned key is being used for encryption. Success means AWS accepted the request. */
export const makeUpdateEncryptionKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateEncryptionKeyOperation()),
  );

/** Specifies the action that is to be applied to the findings that match the filter. */
export const makeUpdateFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(updateFilterOperation()),
  );

/** Updates the Amazon Inspector deep inspection custom paths for your organization. You must be an Amazon Inspector delegated administrator to use this API. Success means AWS accepted the request. */
export const makeUpdateOrgEc2DeepInspectionConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateOrgEc2DeepInspectionConfigurationOperation(),
    ),
  );

/** Updates the configurations for your Amazon Inspector organization. */
export const makeUpdateOrganizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(inspector2Service)(
      updateOrganizationConfigurationOperation(),
    ),
  );

/** The makeInspector2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeInspector2Client = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(inspector2Service);
  const bindOperationPages = aws.bindOperationPages(inspector2Service);
  const getCisScanResultDetailsOperationDefinition =
    getCisScanResultDetailsOperation();
  const getClustersForImageOperationDefinition = getClustersForImageOperation();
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
    getClustersForImage: bindOperation(getClustersForImageOperationDefinition),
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
    getFindingsReportStatus: bindOperation(getFindingsReportStatusOperation()),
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
    sendCisSessionTelemetry: bindOperation(sendCisSessionTelemetryOperation()),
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
    listConnectorsPages: bindOperationPages(listConnectorsOperationDefinition),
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
});
