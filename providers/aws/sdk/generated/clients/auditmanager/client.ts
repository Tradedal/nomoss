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
  AssociateAssessmentReportEvidenceFolderRequest as Schemas_AssociateAssessmentReportEvidenceFolderRequest,
  BatchAssociateAssessmentReportEvidenceRequest as Schemas_BatchAssociateAssessmentReportEvidenceRequest,
  BatchAssociateAssessmentReportEvidenceResponseContent as Schemas_BatchAssociateAssessmentReportEvidenceResponseContent,
  BatchCreateDelegationByAssessmentRequest as Schemas_BatchCreateDelegationByAssessmentRequest,
  BatchCreateDelegationByAssessmentResponseContent as Schemas_BatchCreateDelegationByAssessmentResponseContent,
  BatchDeleteDelegationByAssessmentRequest as Schemas_BatchDeleteDelegationByAssessmentRequest,
  BatchDeleteDelegationByAssessmentResponseContent as Schemas_BatchDeleteDelegationByAssessmentResponseContent,
  BatchDisassociateAssessmentReportEvidenceRequest as Schemas_BatchDisassociateAssessmentReportEvidenceRequest,
  BatchDisassociateAssessmentReportEvidenceResponseContent as Schemas_BatchDisassociateAssessmentReportEvidenceResponseContent,
  BatchImportEvidenceToAssessmentControlRequest as Schemas_BatchImportEvidenceToAssessmentControlRequest,
  BatchImportEvidenceToAssessmentControlResponseContent as Schemas_BatchImportEvidenceToAssessmentControlResponseContent,
  CreateAssessmentFrameworkRequest as Schemas_CreateAssessmentFrameworkRequest,
  CreateAssessmentFrameworkResponseContent as Schemas_CreateAssessmentFrameworkResponseContent,
  CreateAssessmentReportRequest as Schemas_CreateAssessmentReportRequest,
  CreateAssessmentReportResponseContent as Schemas_CreateAssessmentReportResponseContent,
  CreateAssessmentRequest as Schemas_CreateAssessmentRequest,
  CreateAssessmentResponseContent as Schemas_CreateAssessmentResponseContent,
  CreateControlRequest as Schemas_CreateControlRequest,
  CreateControlResponseContent as Schemas_CreateControlResponseContent,
  DeleteAssessmentFrameworkRequest as Schemas_DeleteAssessmentFrameworkRequest,
  DeleteAssessmentFrameworkShareRequest as Schemas_DeleteAssessmentFrameworkShareRequest,
  DeleteAssessmentReportRequest as Schemas_DeleteAssessmentReportRequest,
  DeleteAssessmentRequest as Schemas_DeleteAssessmentRequest,
  DeleteControlRequest as Schemas_DeleteControlRequest,
  DeregisterAccountRequest as Schemas_DeregisterAccountRequest,
  DeregisterAccountResponseContent as Schemas_DeregisterAccountResponseContent,
  DeregisterOrganizationAdminAccountRequest as Schemas_DeregisterOrganizationAdminAccountRequest,
  DisassociateAssessmentReportEvidenceFolderRequest as Schemas_DisassociateAssessmentReportEvidenceFolderRequest,
  GetAccountStatusRequest as Schemas_GetAccountStatusRequest,
  GetAccountStatusResponseContent as Schemas_GetAccountStatusResponseContent,
  GetAssessmentFrameworkRequest as Schemas_GetAssessmentFrameworkRequest,
  GetAssessmentFrameworkResponseContent as Schemas_GetAssessmentFrameworkResponseContent,
  GetAssessmentReportUrlRequest as Schemas_GetAssessmentReportUrlRequest,
  GetAssessmentReportUrlResponseContent as Schemas_GetAssessmentReportUrlResponseContent,
  GetAssessmentRequest as Schemas_GetAssessmentRequest,
  GetAssessmentResponseContent as Schemas_GetAssessmentResponseContent,
  GetChangeLogsRequest as Schemas_GetChangeLogsRequest,
  GetChangeLogsResponseContent as Schemas_GetChangeLogsResponseContent,
  GetControlRequest as Schemas_GetControlRequest,
  GetControlResponseContent as Schemas_GetControlResponseContent,
  GetDelegationsRequest as Schemas_GetDelegationsRequest,
  GetDelegationsResponseContent as Schemas_GetDelegationsResponseContent,
  GetEvidenceByEvidenceFolderRequest as Schemas_GetEvidenceByEvidenceFolderRequest,
  GetEvidenceByEvidenceFolderResponseContent as Schemas_GetEvidenceByEvidenceFolderResponseContent,
  GetEvidenceFileUploadUrlRequest as Schemas_GetEvidenceFileUploadUrlRequest,
  GetEvidenceFileUploadUrlResponseContent as Schemas_GetEvidenceFileUploadUrlResponseContent,
  GetEvidenceFolderRequest as Schemas_GetEvidenceFolderRequest,
  GetEvidenceFolderResponseContent as Schemas_GetEvidenceFolderResponseContent,
  GetEvidenceFoldersByAssessmentControlRequest as Schemas_GetEvidenceFoldersByAssessmentControlRequest,
  GetEvidenceFoldersByAssessmentControlResponseContent as Schemas_GetEvidenceFoldersByAssessmentControlResponseContent,
  GetEvidenceFoldersByAssessmentRequest as Schemas_GetEvidenceFoldersByAssessmentRequest,
  GetEvidenceFoldersByAssessmentResponseContent as Schemas_GetEvidenceFoldersByAssessmentResponseContent,
  GetEvidenceRequest as Schemas_GetEvidenceRequest,
  GetEvidenceResponseContent as Schemas_GetEvidenceResponseContent,
  GetInsightsByAssessmentRequest as Schemas_GetInsightsByAssessmentRequest,
  GetInsightsByAssessmentResponseContent as Schemas_GetInsightsByAssessmentResponseContent,
  GetInsightsRequest as Schemas_GetInsightsRequest,
  GetInsightsResponseContent as Schemas_GetInsightsResponseContent,
  GetOrganizationAdminAccountRequest as Schemas_GetOrganizationAdminAccountRequest,
  GetOrganizationAdminAccountResponseContent as Schemas_GetOrganizationAdminAccountResponseContent,
  GetServicesInScopeRequest as Schemas_GetServicesInScopeRequest,
  GetServicesInScopeResponseContent as Schemas_GetServicesInScopeResponseContent,
  GetSettingsRequest as Schemas_GetSettingsRequest,
  GetSettingsResponseContent as Schemas_GetSettingsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAssessmentControlInsightsByControlDomainRequest as Schemas_ListAssessmentControlInsightsByControlDomainRequest,
  ListAssessmentControlInsightsByControlDomainResponseContent as Schemas_ListAssessmentControlInsightsByControlDomainResponseContent,
  ListAssessmentFrameworkShareRequestsRequest as Schemas_ListAssessmentFrameworkShareRequestsRequest,
  ListAssessmentFrameworkShareRequestsResponseContent as Schemas_ListAssessmentFrameworkShareRequestsResponseContent,
  ListAssessmentFrameworksRequest as Schemas_ListAssessmentFrameworksRequest,
  ListAssessmentFrameworksResponseContent as Schemas_ListAssessmentFrameworksResponseContent,
  ListAssessmentReportsRequest as Schemas_ListAssessmentReportsRequest,
  ListAssessmentReportsResponseContent as Schemas_ListAssessmentReportsResponseContent,
  ListAssessmentsRequest as Schemas_ListAssessmentsRequest,
  ListAssessmentsResponseContent as Schemas_ListAssessmentsResponseContent,
  ListControlDomainInsightsByAssessmentRequest as Schemas_ListControlDomainInsightsByAssessmentRequest,
  ListControlDomainInsightsByAssessmentResponseContent as Schemas_ListControlDomainInsightsByAssessmentResponseContent,
  ListControlDomainInsightsRequest as Schemas_ListControlDomainInsightsRequest,
  ListControlDomainInsightsResponseContent as Schemas_ListControlDomainInsightsResponseContent,
  ListControlInsightsByControlDomainRequest as Schemas_ListControlInsightsByControlDomainRequest,
  ListControlInsightsByControlDomainResponseContent as Schemas_ListControlInsightsByControlDomainResponseContent,
  ListControlsRequest as Schemas_ListControlsRequest,
  ListControlsResponseContent as Schemas_ListControlsResponseContent,
  ListKeywordsForDataSourceRequest as Schemas_ListKeywordsForDataSourceRequest,
  ListKeywordsForDataSourceResponseContent as Schemas_ListKeywordsForDataSourceResponseContent,
  ListNotificationsRequest as Schemas_ListNotificationsRequest,
  ListNotificationsResponseContent as Schemas_ListNotificationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RegisterAccountRequest as Schemas_RegisterAccountRequest,
  RegisterAccountResponseContent as Schemas_RegisterAccountResponseContent,
  RegisterOrganizationAdminAccountRequest as Schemas_RegisterOrganizationAdminAccountRequest,
  RegisterOrganizationAdminAccountResponseContent as Schemas_RegisterOrganizationAdminAccountResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartAssessmentFrameworkShareRequest as Schemas_StartAssessmentFrameworkShareRequest,
  StartAssessmentFrameworkShareResponseContent as Schemas_StartAssessmentFrameworkShareResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAssessmentControlRequest as Schemas_UpdateAssessmentControlRequest,
  UpdateAssessmentControlResponseContent as Schemas_UpdateAssessmentControlResponseContent,
  UpdateAssessmentControlSetStatusRequest as Schemas_UpdateAssessmentControlSetStatusRequest,
  UpdateAssessmentControlSetStatusResponseContent as Schemas_UpdateAssessmentControlSetStatusResponseContent,
  UpdateAssessmentFrameworkRequest as Schemas_UpdateAssessmentFrameworkRequest,
  UpdateAssessmentFrameworkResponseContent as Schemas_UpdateAssessmentFrameworkResponseContent,
  UpdateAssessmentFrameworkShareRequest as Schemas_UpdateAssessmentFrameworkShareRequest,
  UpdateAssessmentFrameworkShareResponseContent as Schemas_UpdateAssessmentFrameworkShareResponseContent,
  UpdateAssessmentRequest as Schemas_UpdateAssessmentRequest,
  UpdateAssessmentResponseContent as Schemas_UpdateAssessmentResponseContent,
  UpdateAssessmentStatusRequest as Schemas_UpdateAssessmentStatusRequest,
  UpdateAssessmentStatusResponseContent as Schemas_UpdateAssessmentStatusResponseContent,
  UpdateControlRequest as Schemas_UpdateControlRequest,
  UpdateControlResponseContent as Schemas_UpdateControlResponseContent,
  UpdateSettingsRequest as Schemas_UpdateSettingsRequest,
  UpdateSettingsResponseContent as Schemas_UpdateSettingsResponseContent,
  ValidateAssessmentReportIntegrityRequest as Schemas_ValidateAssessmentReportIntegrityRequest,
  ValidateAssessmentReportIntegrityResponseContent as Schemas_ValidateAssessmentReportIntegrityResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const auditManagerService: AwsServiceDefinition = {
  service: "com.amazonaws.auditmanager#BedrockAssessmentManagerLambda",
  version: "2017-07-25",
  protocol: "restJson1",
  signingName: "auditmanager",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://auditmanager.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://auditmanager.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://auditmanager.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://auditmanager.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://auditmanager.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://auditmanager.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://auditmanager-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://auditmanager-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://auditmanager-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://auditmanager-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://auditmanager-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://auditmanager-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://auditmanager.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://auditmanager.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://auditmanager.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://auditmanager.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://auditmanager.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://auditmanager.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://auditmanager-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://auditmanager-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://auditmanager-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://auditmanager-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://auditmanager-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://auditmanager-fips.{region}.api.amazonwebservices.eu",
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

const auditManagerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const auditManagerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const auditManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const auditManagerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const auditManagerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const auditManagerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const associateAssessmentReportEvidenceFolderOperation = () =>
  ({
    name: "AssociateAssessmentReportEvidenceFolder",
    method: "PUT",
    path: "/assessments/:assessmentId/associateToAssessmentReport",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateAssessmentReportEvidenceFolderRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
      payload: Schemas_AssociateAssessmentReportEvidenceFolderRequest.mapFields(
        FxStruct_pick(["evidenceFolderId"]),
      ),
    },
    input: Schemas_AssociateAssessmentReportEvidenceFolderRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const batchAssociateAssessmentReportEvidenceOperation = () =>
  ({
    name: "BatchAssociateAssessmentReportEvidence",
    method: "PUT",
    path: "/assessments/:assessmentId/batchAssociateToAssessmentReport",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchAssociateAssessmentReportEvidenceRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
      payload: Schemas_BatchAssociateAssessmentReportEvidenceRequest.mapFields(
        FxStruct_pick(["evidenceFolderId", "evidenceIds"]),
      ),
    },
    input: Schemas_BatchAssociateAssessmentReportEvidenceRequest,
    output: Schemas_BatchAssociateAssessmentReportEvidenceResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const batchCreateDelegationByAssessmentOperation = () =>
  ({
    name: "BatchCreateDelegationByAssessment",
    method: "POST",
    path: "/assessments/:assessmentId/delegations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchCreateDelegationByAssessmentRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
      payload: Schemas_BatchCreateDelegationByAssessmentRequest.mapFields(
        FxStruct_pick(["createDelegationRequests"]),
      ),
    },
    input: Schemas_BatchCreateDelegationByAssessmentRequest,
    output: Schemas_BatchCreateDelegationByAssessmentResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const batchDeleteDelegationByAssessmentOperation = () =>
  ({
    name: "BatchDeleteDelegationByAssessment",
    method: "PUT",
    path: "/assessments/:assessmentId/delegations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteDelegationByAssessmentRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
      payload: Schemas_BatchDeleteDelegationByAssessmentRequest.mapFields(
        FxStruct_pick(["delegationIds"]),
      ),
    },
    input: Schemas_BatchDeleteDelegationByAssessmentRequest,
    output: Schemas_BatchDeleteDelegationByAssessmentResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const batchDisassociateAssessmentReportEvidenceOperation = () =>
  ({
    name: "BatchDisassociateAssessmentReportEvidence",
    method: "PUT",
    path: "/assessments/:assessmentId/batchDisassociateFromAssessmentReport",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_BatchDisassociateAssessmentReportEvidenceRequest.mapFields(
          FxStruct_pick(["assessmentId"]),
        ),
      payload:
        Schemas_BatchDisassociateAssessmentReportEvidenceRequest.mapFields(
          FxStruct_pick(["evidenceFolderId", "evidenceIds"]),
        ),
    },
    input: Schemas_BatchDisassociateAssessmentReportEvidenceRequest,
    output: Schemas_BatchDisassociateAssessmentReportEvidenceResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const batchImportEvidenceToAssessmentControlOperation = () =>
  ({
    name: "BatchImportEvidenceToAssessmentControl",
    method: "POST",
    path: "/assessments/:assessmentId/controlSets/:controlSetId/controls/:controlId/evidence",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchImportEvidenceToAssessmentControlRequest.mapFields(
        FxStruct_pick(["controlSetId", "controlId", "assessmentId"]),
      ),
      payload: Schemas_BatchImportEvidenceToAssessmentControlRequest.mapFields(
        FxStruct_pick(["manualEvidence"]),
      ),
    },
    input: Schemas_BatchImportEvidenceToAssessmentControlRequest,
    output: Schemas_BatchImportEvidenceToAssessmentControlResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorThrottlingException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const createAssessmentOperation = () =>
  ({
    name: "CreateAssessment",
    method: "POST",
    path: "/assessments",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAssessmentRequest.mapFields(
        FxStruct_pick([
          "frameworkId",
          "assessmentReportsDestination",
          "scope",
          "roles",
          "name",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAssessmentRequest,
    output: Schemas_CreateAssessmentResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorServiceQuotaExceededException,
      auditManagerErrorThrottlingException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const createAssessmentFrameworkOperation = () =>
  ({
    name: "CreateAssessmentFramework",
    method: "POST",
    path: "/assessmentFrameworks",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAssessmentFrameworkRequest.mapFields(
        FxStruct_pick([
          "name",
          "description",
          "controlSets",
          "complianceType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAssessmentFrameworkRequest,
    output: Schemas_CreateAssessmentFrameworkResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorServiceQuotaExceededException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const createAssessmentReportOperation = () =>
  ({
    name: "CreateAssessmentReport",
    method: "POST",
    path: "/assessments/:assessmentId/reports",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAssessmentReportRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
      payload: Schemas_CreateAssessmentReportRequest.mapFields(
        FxStruct_pick(["queryStatement", "name", "description"]),
      ),
    },
    input: Schemas_CreateAssessmentReportRequest,
    output: Schemas_CreateAssessmentReportResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const createControlOperation = () =>
  ({
    name: "CreateControl",
    method: "POST",
    path: "/controls",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateControlRequest.mapFields(
        FxStruct_pick([
          "actionPlanInstructions",
          "name",
          "controlMappingSources",
          "description",
          "actionPlanTitle",
          "testingInformation",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateControlRequest,
    output: Schemas_CreateControlResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorServiceQuotaExceededException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const deleteAssessmentOperation = () =>
  ({
    name: "DeleteAssessment",
    method: "DELETE",
    path: "/assessments/:assessmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAssessmentRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
    },
    input: Schemas_DeleteAssessmentRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const deleteAssessmentFrameworkOperation = () =>
  ({
    name: "DeleteAssessmentFramework",
    method: "DELETE",
    path: "/assessmentFrameworks/:frameworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAssessmentFrameworkRequest.mapFields(
        FxStruct_pick(["frameworkId"]),
      ),
    },
    input: Schemas_DeleteAssessmentFrameworkRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const deleteAssessmentFrameworkShareOperation = () =>
  ({
    name: "DeleteAssessmentFrameworkShare",
    method: "DELETE",
    path: "/assessmentFrameworkShareRequests/:requestId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAssessmentFrameworkShareRequest.mapFields(
        FxStruct_pick(["requestId"]),
      ),
      query: Schemas_DeleteAssessmentFrameworkShareRequest.mapFields(
        FxStruct_pick(["requestType"]),
      ),
    },
    input: Schemas_DeleteAssessmentFrameworkShareRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const deleteAssessmentReportOperation = () =>
  ({
    name: "DeleteAssessmentReport",
    method: "DELETE",
    path: "/assessments/:assessmentId/reports/:assessmentReportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAssessmentReportRequest.mapFields(
        FxStruct_pick(["assessmentId", "assessmentReportId"]),
      ),
    },
    input: Schemas_DeleteAssessmentReportRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const deleteControlOperation = () =>
  ({
    name: "DeleteControl",
    method: "DELETE",
    path: "/controls/:controlId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteControlRequest.mapFields(
        FxStruct_pick(["controlId"]),
      ),
    },
    input: Schemas_DeleteControlRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const deregisterAccountOperation = () =>
  ({
    name: "DeregisterAccount",
    method: "POST",
    path: "/account/deregisterAccount",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_DeregisterAccountRequest,
    output: Schemas_DeregisterAccountResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const deregisterOrganizationAdminAccountOperation = () =>
  ({
    name: "DeregisterOrganizationAdminAccount",
    method: "POST",
    path: "/account/deregisterOrganizationAdminAccount",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeregisterOrganizationAdminAccountRequest.mapFields(
        FxStruct_pick(["adminAccountId"]),
      ),
    },
    input: Schemas_DeregisterOrganizationAdminAccountRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const disassociateAssessmentReportEvidenceFolderOperation = () =>
  ({
    name: "DisassociateAssessmentReportEvidenceFolder",
    method: "PUT",
    path: "/assessments/:assessmentId/disassociateFromAssessmentReport",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DisassociateAssessmentReportEvidenceFolderRequest.mapFields(
          FxStruct_pick(["assessmentId"]),
        ),
      payload:
        Schemas_DisassociateAssessmentReportEvidenceFolderRequest.mapFields(
          FxStruct_pick(["evidenceFolderId"]),
        ),
    },
    input: Schemas_DisassociateAssessmentReportEvidenceFolderRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getAccountStatusOperation = () =>
  ({
    name: "GetAccountStatus",
    method: "GET",
    path: "/account/status",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAccountStatusRequest,
    output: Schemas_GetAccountStatusResponseContent,
    errors: [auditManagerErrorInternalServerException],
  }) as const;

const getAssessmentOperation = () =>
  ({
    name: "GetAssessment",
    method: "GET",
    path: "/assessments/:assessmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssessmentRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
    },
    input: Schemas_GetAssessmentRequest,
    output: Schemas_GetAssessmentResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getAssessmentFrameworkOperation = () =>
  ({
    name: "GetAssessmentFramework",
    method: "GET",
    path: "/assessmentFrameworks/:frameworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssessmentFrameworkRequest.mapFields(
        FxStruct_pick(["frameworkId"]),
      ),
    },
    input: Schemas_GetAssessmentFrameworkRequest,
    output: Schemas_GetAssessmentFrameworkResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getAssessmentReportUrlOperation = () =>
  ({
    name: "GetAssessmentReportUrl",
    method: "GET",
    path: "/assessments/:assessmentId/reports/:assessmentReportId/url",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssessmentReportUrlRequest.mapFields(
        FxStruct_pick(["assessmentId", "assessmentReportId"]),
      ),
    },
    input: Schemas_GetAssessmentReportUrlRequest,
    output: Schemas_GetAssessmentReportUrlResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getChangeLogsOperation = () =>
  ({
    name: "GetChangeLogs",
    method: "GET",
    path: "/assessments/:assessmentId/changelogs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChangeLogsRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
      query: Schemas_GetChangeLogsRequest.mapFields(
        FxStruct_pick(["controlSetId", "nextToken", "maxResults", "controlId"]),
      ),
    },
    input: Schemas_GetChangeLogsRequest,
    output: Schemas_GetChangeLogsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getControlOperation = () =>
  ({
    name: "GetControl",
    method: "GET",
    path: "/controls/:controlId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetControlRequest.mapFields(FxStruct_pick(["controlId"])),
    },
    input: Schemas_GetControlRequest,
    output: Schemas_GetControlResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getDelegationsOperation = () =>
  ({
    name: "GetDelegations",
    method: "GET",
    path: "/delegations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetDelegationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetDelegationsRequest,
    output: Schemas_GetDelegationsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getEvidenceOperation = () =>
  ({
    name: "GetEvidence",
    method: "GET",
    path: "/assessments/:assessmentId/controlSets/:controlSetId/evidenceFolders/:evidenceFolderId/evidence/:evidenceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEvidenceRequest.mapFields(
        FxStruct_pick([
          "controlSetId",
          "evidenceId",
          "evidenceFolderId",
          "assessmentId",
        ]),
      ),
    },
    input: Schemas_GetEvidenceRequest,
    output: Schemas_GetEvidenceResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getEvidenceByEvidenceFolderOperation = () =>
  ({
    name: "GetEvidenceByEvidenceFolder",
    method: "GET",
    path: "/assessments/:assessmentId/controlSets/:controlSetId/evidenceFolders/:evidenceFolderId/evidence",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEvidenceByEvidenceFolderRequest.mapFields(
        FxStruct_pick(["controlSetId", "evidenceFolderId", "assessmentId"]),
      ),
      query: Schemas_GetEvidenceByEvidenceFolderRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetEvidenceByEvidenceFolderRequest,
    output: Schemas_GetEvidenceByEvidenceFolderResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getEvidenceFileUploadUrlOperation = () =>
  ({
    name: "GetEvidenceFileUploadUrl",
    method: "GET",
    path: "/evidenceFileUploadUrl",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetEvidenceFileUploadUrlRequest.mapFields(
        FxStruct_pick(["fileName"]),
      ),
    },
    input: Schemas_GetEvidenceFileUploadUrlRequest,
    output: Schemas_GetEvidenceFileUploadUrlResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorThrottlingException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getEvidenceFolderOperation = () =>
  ({
    name: "GetEvidenceFolder",
    method: "GET",
    path: "/assessments/:assessmentId/controlSets/:controlSetId/evidenceFolders/:evidenceFolderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEvidenceFolderRequest.mapFields(
        FxStruct_pick(["controlSetId", "evidenceFolderId", "assessmentId"]),
      ),
    },
    input: Schemas_GetEvidenceFolderRequest,
    output: Schemas_GetEvidenceFolderResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getEvidenceFoldersByAssessmentOperation = () =>
  ({
    name: "GetEvidenceFoldersByAssessment",
    method: "GET",
    path: "/assessments/:assessmentId/evidenceFolders",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEvidenceFoldersByAssessmentRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
      query: Schemas_GetEvidenceFoldersByAssessmentRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetEvidenceFoldersByAssessmentRequest,
    output: Schemas_GetEvidenceFoldersByAssessmentResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getEvidenceFoldersByAssessmentControlOperation = () =>
  ({
    name: "GetEvidenceFoldersByAssessmentControl",
    method: "GET",
    path: "/assessments/:assessmentId/evidenceFolders-by-assessment-control/:controlSetId/:controlId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEvidenceFoldersByAssessmentControlRequest.mapFields(
        FxStruct_pick(["controlSetId", "controlId", "assessmentId"]),
      ),
      query: Schemas_GetEvidenceFoldersByAssessmentControlRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetEvidenceFoldersByAssessmentControlRequest,
    output: Schemas_GetEvidenceFoldersByAssessmentControlResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getInsightsOperation = () =>
  ({
    name: "GetInsights",
    method: "GET",
    path: "/insights",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetInsightsRequest,
    output: Schemas_GetInsightsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
    ],
  }) as const;

const getInsightsByAssessmentOperation = () =>
  ({
    name: "GetInsightsByAssessment",
    method: "GET",
    path: "/insights/assessments/:assessmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetInsightsByAssessmentRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
    },
    input: Schemas_GetInsightsByAssessmentRequest,
    output: Schemas_GetInsightsByAssessmentResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getOrganizationAdminAccountOperation = () =>
  ({
    name: "GetOrganizationAdminAccount",
    method: "GET",
    path: "/account/organizationAdminAccount",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetOrganizationAdminAccountRequest,
    output: Schemas_GetOrganizationAdminAccountResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getServicesInScopeOperation = () =>
  ({
    name: "GetServicesInScope",
    method: "GET",
    path: "/services",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetServicesInScopeRequest,
    output: Schemas_GetServicesInScopeResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const getSettingsOperation = () =>
  ({
    name: "GetSettings",
    method: "GET",
    path: "/settings/:attribute",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSettingsRequest.mapFields(
        FxStruct_pick(["attribute"]),
      ),
    },
    input: Schemas_GetSettingsRequest,
    output: Schemas_GetSettingsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
    ],
  }) as const;

const listAssessmentControlInsightsByControlDomainOperation = () =>
  ({
    name: "ListAssessmentControlInsightsByControlDomain",
    method: "GET",
    path: "/insights/controls-by-assessment",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query:
        Schemas_ListAssessmentControlInsightsByControlDomainRequest.mapFields(
          FxStruct_pick([
            "controlDomainId",
            "nextToken",
            "maxResults",
            "assessmentId",
          ]),
        ),
    },
    input: Schemas_ListAssessmentControlInsightsByControlDomainRequest,
    output: Schemas_ListAssessmentControlInsightsByControlDomainResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listAssessmentFrameworkShareRequestsOperation = () =>
  ({
    name: "ListAssessmentFrameworkShareRequests",
    method: "GET",
    path: "/assessmentFrameworkShareRequests",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssessmentFrameworkShareRequestsRequest.mapFields(
        FxStruct_pick(["requestType", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssessmentFrameworkShareRequestsRequest,
    output: Schemas_ListAssessmentFrameworkShareRequestsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listAssessmentFrameworksOperation = () =>
  ({
    name: "ListAssessmentFrameworks",
    method: "GET",
    path: "/assessmentFrameworks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssessmentFrameworksRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "frameworkType"]),
      ),
    },
    input: Schemas_ListAssessmentFrameworksRequest,
    output: Schemas_ListAssessmentFrameworksResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listAssessmentReportsOperation = () =>
  ({
    name: "ListAssessmentReports",
    method: "GET",
    path: "/assessmentReports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssessmentReportsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssessmentReportsRequest,
    output: Schemas_ListAssessmentReportsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listAssessmentsOperation = () =>
  ({
    name: "ListAssessments",
    method: "GET",
    path: "/assessments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssessmentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListAssessmentsRequest,
    output: Schemas_ListAssessmentsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listControlDomainInsightsOperation = () =>
  ({
    name: "ListControlDomainInsights",
    method: "GET",
    path: "/insights/control-domains",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListControlDomainInsightsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListControlDomainInsightsRequest,
    output: Schemas_ListControlDomainInsightsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listControlDomainInsightsByAssessmentOperation = () =>
  ({
    name: "ListControlDomainInsightsByAssessment",
    method: "GET",
    path: "/insights/control-domains-by-assessment",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListControlDomainInsightsByAssessmentRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assessmentId"]),
      ),
    },
    input: Schemas_ListControlDomainInsightsByAssessmentRequest,
    output: Schemas_ListControlDomainInsightsByAssessmentResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listControlInsightsByControlDomainOperation = () =>
  ({
    name: "ListControlInsightsByControlDomain",
    method: "GET",
    path: "/insights/controls",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListControlInsightsByControlDomainRequest.mapFields(
        FxStruct_pick(["controlDomainId", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListControlInsightsByControlDomainRequest,
    output: Schemas_ListControlInsightsByControlDomainResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listControlsOperation = () =>
  ({
    name: "ListControls",
    method: "GET",
    path: "/controls",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListControlsRequest.mapFields(
        FxStruct_pick([
          "controlType",
          "controlCatalogId",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: Schemas_ListControlsRequest,
    output: Schemas_ListControlsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listKeywordsForDataSourceOperation = () =>
  ({
    name: "ListKeywordsForDataSource",
    method: "GET",
    path: "/dataSourceKeywords",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListKeywordsForDataSourceRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "source"]),
      ),
    },
    input: Schemas_ListKeywordsForDataSourceRequest,
    output: Schemas_ListKeywordsForDataSourceResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const listNotificationsOperation = () =>
  ({
    name: "ListNotifications",
    method: "GET",
    path: "/notifications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNotificationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListNotificationsRequest,
    output: Schemas_ListNotificationsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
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
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const registerAccountOperation = () =>
  ({
    name: "RegisterAccount",
    method: "POST",
    path: "/account/registerAccount",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterAccountRequest.mapFields(
        FxStruct_pick(["kmsKey", "delegatedAdminAccount"]),
      ),
    },
    input: Schemas_RegisterAccountRequest,
    output: Schemas_RegisterAccountResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorThrottlingException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const registerOrganizationAdminAccountOperation = () =>
  ({
    name: "RegisterOrganizationAdminAccount",
    method: "POST",
    path: "/account/registerOrganizationAdminAccount",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterOrganizationAdminAccountRequest.mapFields(
        FxStruct_pick(["adminAccountId"]),
      ),
    },
    input: Schemas_RegisterOrganizationAdminAccountRequest,
    output: Schemas_RegisterOrganizationAdminAccountResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorThrottlingException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const startAssessmentFrameworkShareOperation = () =>
  ({
    name: "StartAssessmentFrameworkShare",
    method: "POST",
    path: "/assessmentFrameworks/:frameworkId/shareRequests",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartAssessmentFrameworkShareRequest.mapFields(
        FxStruct_pick(["frameworkId"]),
      ),
      payload: Schemas_StartAssessmentFrameworkShareRequest.mapFields(
        FxStruct_pick(["destinationRegion", "comment", "destinationAccount"]),
      ),
    },
    input: Schemas_StartAssessmentFrameworkShareRequest,
    output: Schemas_StartAssessmentFrameworkShareResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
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
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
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
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const updateAssessmentOperation = () =>
  ({
    name: "UpdateAssessment",
    method: "PUT",
    path: "/assessments/:assessmentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssessmentRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
      payload: Schemas_UpdateAssessmentRequest.mapFields(
        FxStruct_pick([
          "assessmentReportsDestination",
          "assessmentName",
          "assessmentDescription",
          "scope",
          "roles",
        ]),
      ),
    },
    input: Schemas_UpdateAssessmentRequest,
    output: Schemas_UpdateAssessmentResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorServiceQuotaExceededException,
      auditManagerErrorThrottlingException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const updateAssessmentControlOperation = () =>
  ({
    name: "UpdateAssessmentControl",
    method: "PUT",
    path: "/assessments/:assessmentId/controlSets/:controlSetId/controls/:controlId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssessmentControlRequest.mapFields(
        FxStruct_pick(["controlSetId", "controlId", "assessmentId"]),
      ),
      payload: Schemas_UpdateAssessmentControlRequest.mapFields(
        FxStruct_pick(["controlStatus", "commentBody"]),
      ),
    },
    input: Schemas_UpdateAssessmentControlRequest,
    output: Schemas_UpdateAssessmentControlResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const updateAssessmentControlSetStatusOperation = () =>
  ({
    name: "UpdateAssessmentControlSetStatus",
    method: "PUT",
    path: "/assessments/:assessmentId/controlSets/:controlSetId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssessmentControlSetStatusRequest.mapFields(
        FxStruct_pick(["controlSetId", "assessmentId"]),
      ),
      payload: Schemas_UpdateAssessmentControlSetStatusRequest.mapFields(
        FxStruct_pick(["comment", "status"]),
      ),
    },
    input: Schemas_UpdateAssessmentControlSetStatusRequest,
    output: Schemas_UpdateAssessmentControlSetStatusResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const updateAssessmentFrameworkOperation = () =>
  ({
    name: "UpdateAssessmentFramework",
    method: "PUT",
    path: "/assessmentFrameworks/:frameworkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssessmentFrameworkRequest.mapFields(
        FxStruct_pick(["frameworkId"]),
      ),
      payload: Schemas_UpdateAssessmentFrameworkRequest.mapFields(
        FxStruct_pick(["name", "description", "controlSets", "complianceType"]),
      ),
    },
    input: Schemas_UpdateAssessmentFrameworkRequest,
    output: Schemas_UpdateAssessmentFrameworkResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorServiceQuotaExceededException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const updateAssessmentFrameworkShareOperation = () =>
  ({
    name: "UpdateAssessmentFrameworkShare",
    method: "PUT",
    path: "/assessmentFrameworkShareRequests/:requestId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssessmentFrameworkShareRequest.mapFields(
        FxStruct_pick(["requestId"]),
      ),
      payload: Schemas_UpdateAssessmentFrameworkShareRequest.mapFields(
        FxStruct_pick(["requestType", "action"]),
      ),
    },
    input: Schemas_UpdateAssessmentFrameworkShareRequest,
    output: Schemas_UpdateAssessmentFrameworkShareResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorServiceQuotaExceededException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const updateAssessmentStatusOperation = () =>
  ({
    name: "UpdateAssessmentStatus",
    method: "PUT",
    path: "/assessments/:assessmentId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssessmentStatusRequest.mapFields(
        FxStruct_pick(["assessmentId"]),
      ),
      payload: Schemas_UpdateAssessmentStatusRequest.mapFields(
        FxStruct_pick(["status"]),
      ),
    },
    input: Schemas_UpdateAssessmentStatusRequest,
    output: Schemas_UpdateAssessmentStatusResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorServiceQuotaExceededException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const updateControlOperation = () =>
  ({
    name: "UpdateControl",
    method: "PUT",
    path: "/controls/:controlId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateControlRequest.mapFields(
        FxStruct_pick(["controlId"]),
      ),
      payload: Schemas_UpdateControlRequest.mapFields(
        FxStruct_pick([
          "actionPlanInstructions",
          "name",
          "controlMappingSources",
          "description",
          "actionPlanTitle",
          "testingInformation",
        ]),
      ),
    },
    input: Schemas_UpdateControlRequest,
    output: Schemas_UpdateControlResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const updateSettingsOperation = () =>
  ({
    name: "UpdateSettings",
    method: "PUT",
    path: "/settings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateSettingsRequest.mapFields(
        FxStruct_pick([
          "snsTopic",
          "defaultAssessmentReportsDestination",
          "evidenceFinderEnabled",
          "kmsKey",
          "deregistrationPolicy",
          "defaultProcessOwners",
          "defaultExportDestination",
        ]),
      ),
    },
    input: Schemas_UpdateSettingsRequest,
    output: Schemas_UpdateSettingsResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorValidationException,
    ],
  }) as const;

const validateAssessmentReportIntegrityOperation = () =>
  ({
    name: "ValidateAssessmentReportIntegrity",
    method: "POST",
    path: "/assessmentReports/integrity",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ValidateAssessmentReportIntegrityRequest.mapFields(
        FxStruct_pick(["s3RelativePath"]),
      ),
    },
    input: Schemas_ValidateAssessmentReportIntegrityRequest,
    output: Schemas_ValidateAssessmentReportIntegrityResponseContent,
    errors: [
      auditManagerErrorAccessDeniedException,
      auditManagerErrorInternalServerException,
      auditManagerErrorResourceNotFoundException,
      auditManagerErrorValidationException,
    ],
  }) as const;

/** Associates an evidence folder to an assessment report in an Audit Manager assessment. Success means AWS accepted the request. */
export const makeAssociateAssessmentReportEvidenceFolder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      associateAssessmentReportEvidenceFolderOperation(),
    ),
  );

/** Associates a list of evidence to an assessment report in an Audit Manager assessment. */
export const makeBatchAssociateAssessmentReportEvidence = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      batchAssociateAssessmentReportEvidenceOperation(),
    ),
  );

/** Creates a batch of delegations for an assessment in Audit Manager. */
export const makeBatchCreateDelegationByAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      batchCreateDelegationByAssessmentOperation(),
    ),
  );

/** Deletes a batch of delegations for an assessment in Audit Manager. */
export const makeBatchDeleteDelegationByAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      batchDeleteDelegationByAssessmentOperation(),
    ),
  );

/** Disassociates a list of evidence from an assessment report in Audit Manager. */
export const makeBatchDisassociateAssessmentReportEvidence = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      batchDisassociateAssessmentReportEvidenceOperation(),
    ),
  );

/** Adds one or more pieces of evidence to a control in an Audit Manager assessment. */
export const makeBatchImportEvidenceToAssessmentControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      batchImportEvidenceToAssessmentControlOperation(),
    ),
  );

/** Creates an assessment in Audit Manager. */
export const makeCreateAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(createAssessmentOperation()),
  );

/** Creates a custom framework in Audit Manager. */
export const makeCreateAssessmentFramework = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      createAssessmentFrameworkOperation(),
    ),
  );

/** Creates an assessment report for the specified assessment. */
export const makeCreateAssessmentReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(createAssessmentReportOperation()),
  );

/** Creates a new custom control in Audit Manager. */
export const makeCreateControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(createControlOperation()),
  );

/** Deletes an assessment in Audit Manager. Success means AWS accepted the request. */
export const makeDeleteAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(deleteAssessmentOperation()),
  );

/** Deletes a custom framework in Audit Manager. Success means AWS accepted the request. */
export const makeDeleteAssessmentFramework = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      deleteAssessmentFrameworkOperation(),
    ),
  );

/** Deletes a share request for a custom framework in Audit Manager. Success means AWS accepted the request. */
export const makeDeleteAssessmentFrameworkShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      deleteAssessmentFrameworkShareOperation(),
    ),
  );

/** Deletes an assessment report in Audit Manager. Success means AWS accepted the request. */
export const makeDeleteAssessmentReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(deleteAssessmentReportOperation()),
  );

/** Deletes a custom control in Audit Manager. Success means AWS accepted the request. */
export const makeDeleteControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(deleteControlOperation()),
  );

/** Deregisters an account in Audit Manager. */
export const makeDeregisterAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(deregisterAccountOperation()),
  );

/** Removes the specified Amazon Web Services account as a delegated administrator for Audit Manager. Success means AWS accepted the request. */
export const makeDeregisterOrganizationAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      deregisterOrganizationAdminAccountOperation(),
    ),
  );

/** Disassociates an evidence folder from the specified assessment report in Audit Manager. Success means AWS accepted the request. */
export const makeDisassociateAssessmentReportEvidenceFolder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      disassociateAssessmentReportEvidenceFolderOperation(),
    ),
  );

/** Gets the registration status of an account in Audit Manager. */
export const makeGetAccountStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getAccountStatusOperation()),
  );

/** Gets information about a specified assessment. */
export const makeGetAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getAssessmentOperation()),
  );

/** Gets information about a specified framework. */
export const makeGetAssessmentFramework = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getAssessmentFrameworkOperation()),
  );

/** Gets the URL of an assessment report in Audit Manager. */
export const makeGetAssessmentReportUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getAssessmentReportUrlOperation()),
  );

/** Gets a list of changelogs from Audit Manager. This call returns one page. Use getChangeLogsPages to read subsequent pages. */
export const makeGetChangeLogs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getChangeLogsOperation()),
  );

/** Gets information about a specified control. */
export const makeGetControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getControlOperation()),
  );

/** Gets a list of delegations from an audit owner to a delegate. This call returns one page. Use getDelegationsPages to read subsequent pages. */
export const makeGetDelegations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getDelegationsOperation()),
  );

/** Gets information about a specified evidence item. */
export const makeGetEvidence = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getEvidenceOperation()),
  );

/** Gets all evidence from a specified evidence folder in Audit Manager. This call returns one page. Use getEvidenceByEvidenceFolderPages to read subsequent pages. */
export const makeGetEvidenceByEvidenceFolder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      getEvidenceByEvidenceFolderOperation(),
    ),
  );

/** Creates a presigned Amazon S3 URL that can be used to upload a file as manual evidence. For instructions on how to use this operation, see Upload a file from your browser in the Audit Manager User Guide. */
export const makeGetEvidenceFileUploadUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getEvidenceFileUploadUrlOperation()),
  );

/** Gets an evidence folder from a specified assessment in Audit Manager. */
export const makeGetEvidenceFolder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getEvidenceFolderOperation()),
  );

/** Gets the evidence folders from a specified assessment in Audit Manager. This call returns one page. Use getEvidenceFoldersByAssessmentPages to read subsequent pages. */
export const makeGetEvidenceFoldersByAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      getEvidenceFoldersByAssessmentOperation(),
    ),
  );

/** Gets a list of evidence folders that are associated with a specified control in an Audit Manager assessment. This call returns one page. Use getEvidenceFoldersByAssessmentControlPages to read subsequent pages. */
export const makeGetEvidenceFoldersByAssessmentControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      getEvidenceFoldersByAssessmentControlOperation(),
    ),
  );

/** Gets the latest analytics data for all your current active assessments. */
export const makeGetInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getInsightsOperation()),
  );

/** Gets the latest analytics data for a specific active assessment. */
export const makeGetInsightsByAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getInsightsByAssessmentOperation()),
  );

/** Gets the name of the delegated Amazon Web Services administrator account for a specified organization. */
export const makeGetOrganizationAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      getOrganizationAdminAccountOperation(),
    ),
  );

/** Gets a list of the Amazon Web Services services from which Audit Manager can collect evidence. */
export const makeGetServicesInScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getServicesInScopeOperation()),
  );

/** Gets the settings for a specified Amazon Web Services account. */
export const makeGetSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(getSettingsOperation()),
  );

/** Lists the latest analytics data for controls within a specific control domain and a specific active assessment. This call returns one page. Use listAssessmentControlInsightsByControlDomainPages to read subsequent pages. */
export const makeListAssessmentControlInsightsByControlDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      listAssessmentControlInsightsByControlDomainOperation(),
    ),
  );

/** Returns a list of sent or received share requests for custom frameworks in Audit Manager. This call returns one page. Use listAssessmentFrameworkShareRequestsPages to read subsequent pages. */
export const makeListAssessmentFrameworkShareRequests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      listAssessmentFrameworkShareRequestsOperation(),
    ),
  );

/** Returns a list of the frameworks that are available in the Audit Manager framework library. This call returns one page. Use listAssessmentFrameworksPages to read subsequent pages. */
export const makeListAssessmentFrameworks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(listAssessmentFrameworksOperation()),
  );

/** Returns a list of assessment reports created in Audit Manager. This call returns one page. Use listAssessmentReportsPages to read subsequent pages. */
export const makeListAssessmentReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(listAssessmentReportsOperation()),
  );

/** Returns a list of current and past assessments from Audit Manager. This call returns one page. Use listAssessmentsPages to read subsequent pages. */
export const makeListAssessments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(listAssessmentsOperation()),
  );

/** Lists the latest analytics data for control domains across all of your active assessments. This call returns one page. Use listControlDomainInsightsPages to read subsequent pages. */
export const makeListControlDomainInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      listControlDomainInsightsOperation(),
    ),
  );

/** Lists analytics data for control domains within a specified active assessment. This call returns one page. Use listControlDomainInsightsByAssessmentPages to read subsequent pages. */
export const makeListControlDomainInsightsByAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      listControlDomainInsightsByAssessmentOperation(),
    ),
  );

/** Lists the latest analytics data for controls within a specific control domain across all active assessments. This call returns one page. Use listControlInsightsByControlDomainPages to read subsequent pages. */
export const makeListControlInsightsByControlDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      listControlInsightsByControlDomainOperation(),
    ),
  );

/** Returns a list of controls from Audit Manager. This call returns one page. Use listControlsPages to read subsequent pages. */
export const makeListControls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(listControlsOperation()),
  );

/** Returns a list of keywords that are pre-mapped to the specified control data source. This call returns one page. Use listKeywordsForDataSourcePages to read subsequent pages. */
export const makeListKeywordsForDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      listKeywordsForDataSourceOperation(),
    ),
  );

/** Returns a list of all Audit Manager notifications. This call returns one page. Use listNotificationsPages to read subsequent pages. */
export const makeListNotifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(listNotificationsOperation()),
  );

/** Returns a list of tags for the specified resource in Audit Manager. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(listTagsForResourceOperation()),
  );

/** Enables Audit Manager for the specified Amazon Web Services account. */
export const makeRegisterAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(registerAccountOperation()),
  );

/** Enables an Amazon Web Services account within the organization as the delegated administrator for Audit Manager. */
export const makeRegisterOrganizationAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      registerOrganizationAdminAccountOperation(),
    ),
  );

/** Creates a share request for a custom framework in Audit Manager. */
export const makeStartAssessmentFrameworkShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      startAssessmentFrameworkShareOperation(),
    ),
  );

/** Tags the specified resource in Audit Manager. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(tagResourceOperation()),
  );

/** Removes a tag from a resource in Audit Manager. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(untagResourceOperation()),
  );

/** Edits an Audit Manager assessment. */
export const makeUpdateAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(updateAssessmentOperation()),
  );

/** Updates a control within an assessment in Audit Manager. */
export const makeUpdateAssessmentControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(updateAssessmentControlOperation()),
  );

/** Updates the status of a control set in an Audit Manager assessment. */
export const makeUpdateAssessmentControlSetStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      updateAssessmentControlSetStatusOperation(),
    ),
  );

/** Updates a custom framework in Audit Manager. */
export const makeUpdateAssessmentFramework = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      updateAssessmentFrameworkOperation(),
    ),
  );

/** Updates a share request for a custom framework in Audit Manager. */
export const makeUpdateAssessmentFrameworkShare = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      updateAssessmentFrameworkShareOperation(),
    ),
  );

/** Updates the status of an assessment in Audit Manager. */
export const makeUpdateAssessmentStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(updateAssessmentStatusOperation()),
  );

/** Updates a custom control in Audit Manager. */
export const makeUpdateControl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(updateControlOperation()),
  );

/** Updates Audit Manager settings for the current account. */
export const makeUpdateSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(updateSettingsOperation()),
  );

/** Validates the integrity of an assessment report in Audit Manager. */
export const makeValidateAssessmentReportIntegrity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(auditManagerService)(
      validateAssessmentReportIntegrityOperation(),
    ),
  );

/** The makeAuditManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAuditManagerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(auditManagerService);
    const bindOperationPages = aws.bindOperationPages(auditManagerService);
    const getChangeLogsOperationDefinition = getChangeLogsOperation();
    const getDelegationsOperationDefinition = getDelegationsOperation();
    const getEvidenceByEvidenceFolderOperationDefinition =
      getEvidenceByEvidenceFolderOperation();
    const getEvidenceFoldersByAssessmentOperationDefinition =
      getEvidenceFoldersByAssessmentOperation();
    const getEvidenceFoldersByAssessmentControlOperationDefinition =
      getEvidenceFoldersByAssessmentControlOperation();
    const listAssessmentControlInsightsByControlDomainOperationDefinition =
      listAssessmentControlInsightsByControlDomainOperation();
    const listAssessmentFrameworkShareRequestsOperationDefinition =
      listAssessmentFrameworkShareRequestsOperation();
    const listAssessmentFrameworksOperationDefinition =
      listAssessmentFrameworksOperation();
    const listAssessmentReportsOperationDefinition =
      listAssessmentReportsOperation();
    const listAssessmentsOperationDefinition = listAssessmentsOperation();
    const listControlDomainInsightsOperationDefinition =
      listControlDomainInsightsOperation();
    const listControlDomainInsightsByAssessmentOperationDefinition =
      listControlDomainInsightsByAssessmentOperation();
    const listControlInsightsByControlDomainOperationDefinition =
      listControlInsightsByControlDomainOperation();
    const listControlsOperationDefinition = listControlsOperation();
    const listKeywordsForDataSourceOperationDefinition =
      listKeywordsForDataSourceOperation();
    const listNotificationsOperationDefinition = listNotificationsOperation();
    return {
      /** Associates an evidence folder to an assessment report in an Audit Manager assessment. Success means AWS accepted the request. */
      associateAssessmentReportEvidenceFolder: bindOperation(
        associateAssessmentReportEvidenceFolderOperation(),
      ),
      /** Associates a list of evidence to an assessment report in an Audit Manager assessment. */
      batchAssociateAssessmentReportEvidence: bindOperation(
        batchAssociateAssessmentReportEvidenceOperation(),
      ),
      /** Creates a batch of delegations for an assessment in Audit Manager. */
      batchCreateDelegationByAssessment: bindOperation(
        batchCreateDelegationByAssessmentOperation(),
      ),
      /** Deletes a batch of delegations for an assessment in Audit Manager. */
      batchDeleteDelegationByAssessment: bindOperation(
        batchDeleteDelegationByAssessmentOperation(),
      ),
      /** Disassociates a list of evidence from an assessment report in Audit Manager. */
      batchDisassociateAssessmentReportEvidence: bindOperation(
        batchDisassociateAssessmentReportEvidenceOperation(),
      ),
      /** Adds one or more pieces of evidence to a control in an Audit Manager assessment. */
      batchImportEvidenceToAssessmentControl: bindOperation(
        batchImportEvidenceToAssessmentControlOperation(),
      ),
      /** Creates an assessment in Audit Manager. */
      createAssessment: bindOperation(createAssessmentOperation()),
      /** Creates a custom framework in Audit Manager. */
      createAssessmentFramework: bindOperation(
        createAssessmentFrameworkOperation(),
      ),
      /** Creates an assessment report for the specified assessment. */
      createAssessmentReport: bindOperation(createAssessmentReportOperation()),
      /** Creates a new custom control in Audit Manager. */
      createControl: bindOperation(createControlOperation()),
      /** Deletes an assessment in Audit Manager. Success means AWS accepted the request. */
      deleteAssessment: bindOperation(deleteAssessmentOperation()),
      /** Deletes a custom framework in Audit Manager. Success means AWS accepted the request. */
      deleteAssessmentFramework: bindOperation(
        deleteAssessmentFrameworkOperation(),
      ),
      /** Deletes a share request for a custom framework in Audit Manager. Success means AWS accepted the request. */
      deleteAssessmentFrameworkShare: bindOperation(
        deleteAssessmentFrameworkShareOperation(),
      ),
      /** Deletes an assessment report in Audit Manager. Success means AWS accepted the request. */
      deleteAssessmentReport: bindOperation(deleteAssessmentReportOperation()),
      /** Deletes a custom control in Audit Manager. Success means AWS accepted the request. */
      deleteControl: bindOperation(deleteControlOperation()),
      /** Deregisters an account in Audit Manager. */
      deregisterAccount: bindOperation(deregisterAccountOperation()),
      /** Removes the specified Amazon Web Services account as a delegated administrator for Audit Manager. Success means AWS accepted the request. */
      deregisterOrganizationAdminAccount: bindOperation(
        deregisterOrganizationAdminAccountOperation(),
      ),
      /** Disassociates an evidence folder from the specified assessment report in Audit Manager. Success means AWS accepted the request. */
      disassociateAssessmentReportEvidenceFolder: bindOperation(
        disassociateAssessmentReportEvidenceFolderOperation(),
      ),
      /** Gets the registration status of an account in Audit Manager. */
      getAccountStatus: bindOperation(getAccountStatusOperation()),
      /** Gets information about a specified assessment. */
      getAssessment: bindOperation(getAssessmentOperation()),
      /** Gets information about a specified framework. */
      getAssessmentFramework: bindOperation(getAssessmentFrameworkOperation()),
      /** Gets the URL of an assessment report in Audit Manager. */
      getAssessmentReportUrl: bindOperation(getAssessmentReportUrlOperation()),
      /** Gets a list of changelogs from Audit Manager. This call returns one page. Use getChangeLogsPages to read subsequent pages. */
      getChangeLogs: bindOperation(getChangeLogsOperationDefinition),
      /** Gets information about a specified control. */
      getControl: bindOperation(getControlOperation()),
      /** Gets a list of delegations from an audit owner to a delegate. This call returns one page. Use getDelegationsPages to read subsequent pages. */
      getDelegations: bindOperation(getDelegationsOperationDefinition),
      /** Gets information about a specified evidence item. */
      getEvidence: bindOperation(getEvidenceOperation()),
      /** Gets all evidence from a specified evidence folder in Audit Manager. This call returns one page. Use getEvidenceByEvidenceFolderPages to read subsequent pages. */
      getEvidenceByEvidenceFolder: bindOperation(
        getEvidenceByEvidenceFolderOperationDefinition,
      ),
      /** Creates a presigned Amazon S3 URL that can be used to upload a file as manual evidence. For instructions on how to use this operation, see Upload a file from your browser in the Audit Manager User Guide. */
      getEvidenceFileUploadUrl: bindOperation(
        getEvidenceFileUploadUrlOperation(),
      ),
      /** Gets an evidence folder from a specified assessment in Audit Manager. */
      getEvidenceFolder: bindOperation(getEvidenceFolderOperation()),
      /** Gets the evidence folders from a specified assessment in Audit Manager. This call returns one page. Use getEvidenceFoldersByAssessmentPages to read subsequent pages. */
      getEvidenceFoldersByAssessment: bindOperation(
        getEvidenceFoldersByAssessmentOperationDefinition,
      ),
      /** Gets a list of evidence folders that are associated with a specified control in an Audit Manager assessment. This call returns one page. Use getEvidenceFoldersByAssessmentControlPages to read subsequent pages. */
      getEvidenceFoldersByAssessmentControl: bindOperation(
        getEvidenceFoldersByAssessmentControlOperationDefinition,
      ),
      /** Gets the latest analytics data for all your current active assessments. */
      getInsights: bindOperation(getInsightsOperation()),
      /** Gets the latest analytics data for a specific active assessment. */
      getInsightsByAssessment: bindOperation(
        getInsightsByAssessmentOperation(),
      ),
      /** Gets the name of the delegated Amazon Web Services administrator account for a specified organization. */
      getOrganizationAdminAccount: bindOperation(
        getOrganizationAdminAccountOperation(),
      ),
      /** Gets a list of the Amazon Web Services services from which Audit Manager can collect evidence. */
      getServicesInScope: bindOperation(getServicesInScopeOperation()),
      /** Gets the settings for a specified Amazon Web Services account. */
      getSettings: bindOperation(getSettingsOperation()),
      /** Lists the latest analytics data for controls within a specific control domain and a specific active assessment. This call returns one page. Use listAssessmentControlInsightsByControlDomainPages to read subsequent pages. */
      listAssessmentControlInsightsByControlDomain: bindOperation(
        listAssessmentControlInsightsByControlDomainOperationDefinition,
      ),
      /** Returns a list of sent or received share requests for custom frameworks in Audit Manager. This call returns one page. Use listAssessmentFrameworkShareRequestsPages to read subsequent pages. */
      listAssessmentFrameworkShareRequests: bindOperation(
        listAssessmentFrameworkShareRequestsOperationDefinition,
      ),
      /** Returns a list of the frameworks that are available in the Audit Manager framework library. This call returns one page. Use listAssessmentFrameworksPages to read subsequent pages. */
      listAssessmentFrameworks: bindOperation(
        listAssessmentFrameworksOperationDefinition,
      ),
      /** Returns a list of assessment reports created in Audit Manager. This call returns one page. Use listAssessmentReportsPages to read subsequent pages. */
      listAssessmentReports: bindOperation(
        listAssessmentReportsOperationDefinition,
      ),
      /** Returns a list of current and past assessments from Audit Manager. This call returns one page. Use listAssessmentsPages to read subsequent pages. */
      listAssessments: bindOperation(listAssessmentsOperationDefinition),
      /** Lists the latest analytics data for control domains across all of your active assessments. This call returns one page. Use listControlDomainInsightsPages to read subsequent pages. */
      listControlDomainInsights: bindOperation(
        listControlDomainInsightsOperationDefinition,
      ),
      /** Lists analytics data for control domains within a specified active assessment. This call returns one page. Use listControlDomainInsightsByAssessmentPages to read subsequent pages. */
      listControlDomainInsightsByAssessment: bindOperation(
        listControlDomainInsightsByAssessmentOperationDefinition,
      ),
      /** Lists the latest analytics data for controls within a specific control domain across all active assessments. This call returns one page. Use listControlInsightsByControlDomainPages to read subsequent pages. */
      listControlInsightsByControlDomain: bindOperation(
        listControlInsightsByControlDomainOperationDefinition,
      ),
      /** Returns a list of controls from Audit Manager. This call returns one page. Use listControlsPages to read subsequent pages. */
      listControls: bindOperation(listControlsOperationDefinition),
      /** Returns a list of keywords that are pre-mapped to the specified control data source. This call returns one page. Use listKeywordsForDataSourcePages to read subsequent pages. */
      listKeywordsForDataSource: bindOperation(
        listKeywordsForDataSourceOperationDefinition,
      ),
      /** Returns a list of all Audit Manager notifications. This call returns one page. Use listNotificationsPages to read subsequent pages. */
      listNotifications: bindOperation(listNotificationsOperationDefinition),
      /** Returns a list of tags for the specified resource in Audit Manager. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Enables Audit Manager for the specified Amazon Web Services account. */
      registerAccount: bindOperation(registerAccountOperation()),
      /** Enables an Amazon Web Services account within the organization as the delegated administrator for Audit Manager. */
      registerOrganizationAdminAccount: bindOperation(
        registerOrganizationAdminAccountOperation(),
      ),
      /** Creates a share request for a custom framework in Audit Manager. */
      startAssessmentFrameworkShare: bindOperation(
        startAssessmentFrameworkShareOperation(),
      ),
      /** Tags the specified resource in Audit Manager. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from a resource in Audit Manager. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Edits an Audit Manager assessment. */
      updateAssessment: bindOperation(updateAssessmentOperation()),
      /** Updates a control within an assessment in Audit Manager. */
      updateAssessmentControl: bindOperation(
        updateAssessmentControlOperation(),
      ),
      /** Updates the status of a control set in an Audit Manager assessment. */
      updateAssessmentControlSetStatus: bindOperation(
        updateAssessmentControlSetStatusOperation(),
      ),
      /** Updates a custom framework in Audit Manager. */
      updateAssessmentFramework: bindOperation(
        updateAssessmentFrameworkOperation(),
      ),
      /** Updates a share request for a custom framework in Audit Manager. */
      updateAssessmentFrameworkShare: bindOperation(
        updateAssessmentFrameworkShareOperation(),
      ),
      /** Updates the status of an assessment in Audit Manager. */
      updateAssessmentStatus: bindOperation(updateAssessmentStatusOperation()),
      /** Updates a custom control in Audit Manager. */
      updateControl: bindOperation(updateControlOperation()),
      /** Updates Audit Manager settings for the current account. */
      updateSettings: bindOperation(updateSettingsOperation()),
      /** Validates the integrity of an assessment report in Audit Manager. */
      validateAssessmentReportIntegrity: bindOperation(
        validateAssessmentReportIntegrityOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getChangeLogsPages: bindOperationPages(getChangeLogsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDelegationsPages: bindOperationPages(
        getDelegationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEvidenceByEvidenceFolderPages: bindOperationPages(
        getEvidenceByEvidenceFolderOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEvidenceFoldersByAssessmentPages: bindOperationPages(
        getEvidenceFoldersByAssessmentOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEvidenceFoldersByAssessmentControlPages: bindOperationPages(
        getEvidenceFoldersByAssessmentControlOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentControlInsightsByControlDomainPages: bindOperationPages(
        listAssessmentControlInsightsByControlDomainOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentFrameworkShareRequestsPages: bindOperationPages(
        listAssessmentFrameworkShareRequestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentFrameworksPages: bindOperationPages(
        listAssessmentFrameworksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentReportsPages: bindOperationPages(
        listAssessmentReportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssessmentsPages: bindOperationPages(
        listAssessmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listControlDomainInsightsPages: bindOperationPages(
        listControlDomainInsightsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listControlDomainInsightsByAssessmentPages: bindOperationPages(
        listControlDomainInsightsByAssessmentOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listControlInsightsByControlDomainPages: bindOperationPages(
        listControlInsightsByControlDomainOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listControlsPages: bindOperationPages(listControlsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKeywordsForDataSourcePages: bindOperationPages(
        listKeywordsForDataSourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotificationsPages: bindOperationPages(
        listNotificationsOperationDefinition,
      ),
    };
  },
);
