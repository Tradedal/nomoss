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
  BatchGetMemberAccountDetailsRequest as Schemas_BatchGetMemberAccountDetailsRequest,
  BatchGetMemberAccountDetailsResponseContent as Schemas_BatchGetMemberAccountDetailsResponseContent,
  CancelMembershipRequest as Schemas_CancelMembershipRequest,
  CancelMembershipResponseContent as Schemas_CancelMembershipResponseContent,
  CloseCaseRequest as Schemas_CloseCaseRequest,
  CloseCaseResponseContent as Schemas_CloseCaseResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateCaseCommentRequest as Schemas_CreateCaseCommentRequest,
  CreateCaseCommentResponseContent as Schemas_CreateCaseCommentResponseContent,
  CreateCaseRequest as Schemas_CreateCaseRequest,
  CreateCaseResponseContent as Schemas_CreateCaseResponseContent,
  CreateMembershipRequest as Schemas_CreateMembershipRequest,
  CreateMembershipResponseContent as Schemas_CreateMembershipResponseContent,
  GetCaseAttachmentDownloadUrlRequest as Schemas_GetCaseAttachmentDownloadUrlRequest,
  GetCaseAttachmentDownloadUrlResponseContent as Schemas_GetCaseAttachmentDownloadUrlResponseContent,
  GetCaseAttachmentUploadUrlRequest as Schemas_GetCaseAttachmentUploadUrlRequest,
  GetCaseAttachmentUploadUrlResponseContent as Schemas_GetCaseAttachmentUploadUrlResponseContent,
  GetCaseRequest as Schemas_GetCaseRequest,
  GetCaseResponseContent as Schemas_GetCaseResponseContent,
  GetFindingMetricsRequest as Schemas_GetFindingMetricsRequest,
  GetFindingMetricsResponseContent as Schemas_GetFindingMetricsResponseContent,
  GetMembershipRequest as Schemas_GetMembershipRequest,
  GetMembershipResponseContent as Schemas_GetMembershipResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidTokenException as Schemas_InvalidTokenException,
  ListCaseEditsRequest as Schemas_ListCaseEditsRequest,
  ListCaseEditsResponseContent as Schemas_ListCaseEditsResponseContent,
  ListCasesRequest as Schemas_ListCasesRequest,
  ListCasesResponseContent as Schemas_ListCasesResponseContent,
  ListCommentsRequest as Schemas_ListCommentsRequest,
  ListCommentsResponseContent as Schemas_ListCommentsResponseContent,
  ListInvestigationsRequest as Schemas_ListInvestigationsRequest,
  ListInvestigationsResponseContent as Schemas_ListInvestigationsResponseContent,
  ListMembershipsRequest as Schemas_ListMembershipsRequest,
  ListMembershipsResponseContent as Schemas_ListMembershipsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SecurityIncidentResponseNotActiveException as Schemas_SecurityIncidentResponseNotActiveException,
  SendFeedbackRequest as Schemas_SendFeedbackRequest,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateCaseCommentRequest as Schemas_UpdateCaseCommentRequest,
  UpdateCaseCommentResponseContent as Schemas_UpdateCaseCommentResponseContent,
  UpdateCaseRequest as Schemas_UpdateCaseRequest,
  UpdateCaseStatusRequest as Schemas_UpdateCaseStatusRequest,
  UpdateCaseStatusResponseContent as Schemas_UpdateCaseStatusResponseContent,
  UpdateMembershipRequest as Schemas_UpdateMembershipRequest,
  UpdateResolverTypeRequest as Schemas_UpdateResolverTypeRequest,
  UpdateResolverTypeResponseContent as Schemas_UpdateResolverTypeResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const securityIrService: AwsServiceDefinition = {
  service: "com.amazonaws.securityir#SecurityIncidentResponse",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "security-ir",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://security-ir.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://security-ir.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://security-ir.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://security-ir.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://security-ir.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://security-ir.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://security-ir-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://security-ir-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://security-ir-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://security-ir-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://security-ir-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://security-ir-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const securityIrErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const securityIrErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const securityIrErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const securityIrErrorInvalidTokenException = {
  name: "InvalidTokenException",
  retryable: {},
  schema: Schemas_InvalidTokenException,
};

const securityIrErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const securityIrErrorSecurityIncidentResponseNotActiveException = {
  name: "SecurityIncidentResponseNotActiveException",
  retryable: null,
  schema: Schemas_SecurityIncidentResponseNotActiveException,
};

const securityIrErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const securityIrErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const securityIrErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const batchGetMemberAccountDetailsOperation = () =>
  ({
    name: "BatchGetMemberAccountDetails",
    method: "POST",
    path: "/v1/membership/:membershipId/batch-member-details",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchGetMemberAccountDetailsRequest.mapFields(
        FxStruct_pick(["membershipId"]),
      ),
      payload: Schemas_BatchGetMemberAccountDetailsRequest.mapFields(
        FxStruct_pick(["accountIds"]),
      ),
    },
    input: Schemas_BatchGetMemberAccountDetailsRequest,
    output: Schemas_BatchGetMemberAccountDetailsResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const cancelMembershipOperation = () =>
  ({
    name: "CancelMembership",
    method: "PUT",
    path: "/v1/membership/:membershipId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelMembershipRequest.mapFields(
        FxStruct_pick(["membershipId"]),
      ),
    },
    input: Schemas_CancelMembershipRequest,
    output: Schemas_CancelMembershipResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const closeCaseOperation = () =>
  ({
    name: "CloseCase",
    method: "POST",
    path: "/v1/cases/:caseId/close-case",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CloseCaseRequest.mapFields(FxStruct_pick(["caseId"])),
    },
    input: Schemas_CloseCaseRequest,
    output: Schemas_CloseCaseResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const createCaseOperation = () =>
  ({
    name: "CreateCase",
    method: "POST",
    path: "/v1/create-case",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateCaseRequest.mapFields(
        FxStruct_pick([
          "impactedAccounts",
          "impactedServices",
          "clientToken",
          "resolverType",
          "impactedAwsRegions",
          "description",
          "engagementType",
          "watchers",
          "title",
          "reportedIncidentStartDate",
          "threatActorIpAddresses",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateCaseRequest,
    output: Schemas_CreateCaseResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const createCaseCommentOperation = () =>
  ({
    name: "CreateCaseComment",
    method: "POST",
    path: "/v1/cases/:caseId/create-comment",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateCaseCommentRequest.mapFields(
        FxStruct_pick(["caseId"]),
      ),
      payload: Schemas_CreateCaseCommentRequest.mapFields(
        FxStruct_pick(["clientToken", "body"]),
      ),
    },
    input: Schemas_CreateCaseCommentRequest,
    output: Schemas_CreateCaseCommentResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const createMembershipOperation = () =>
  ({
    name: "CreateMembership",
    method: "POST",
    path: "/v1/membership",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateMembershipRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "incidentResponseTeam",
          "coverEntireOrganization",
          "optInFeatures",
          "membershipName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMembershipRequest,
    output: Schemas_CreateMembershipResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const getCaseOperation = () =>
  ({
    name: "GetCase",
    method: "GET",
    path: "/v1/cases/:caseId/get-case",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCaseRequest.mapFields(FxStruct_pick(["caseId"])),
    },
    input: Schemas_GetCaseRequest,
    output: Schemas_GetCaseResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const getCaseAttachmentDownloadUrlOperation = () =>
  ({
    name: "GetCaseAttachmentDownloadUrl",
    method: "GET",
    path: "/v1/cases/:caseId/get-presigned-url/:attachmentId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_GetCaseAttachmentDownloadUrlRequest.mapFields(
        FxStruct_pick(["caseId", "attachmentId"]),
      ),
    },
    input: Schemas_GetCaseAttachmentDownloadUrlRequest,
    output: Schemas_GetCaseAttachmentDownloadUrlResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const getCaseAttachmentUploadUrlOperation = () =>
  ({
    name: "GetCaseAttachmentUploadUrl",
    method: "POST",
    path: "/v1/cases/:caseId/get-presigned-url",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_GetCaseAttachmentUploadUrlRequest.mapFields(
        FxStruct_pick(["caseId"]),
      ),
      payload: Schemas_GetCaseAttachmentUploadUrlRequest.mapFields(
        FxStruct_pick(["fileName", "clientToken", "contentLength"]),
      ),
    },
    input: Schemas_GetCaseAttachmentUploadUrlRequest,
    output: Schemas_GetCaseAttachmentUploadUrlResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const getFindingMetricsOperation = () =>
  ({
    name: "GetFindingMetrics",
    method: "GET",
    path: "/v1/membership/:membershipId/finding-metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFindingMetricsRequest.mapFields(
        FxStruct_pick(["membershipId"]),
      ),
      query: Schemas_GetFindingMetricsRequest.mapFields(
        FxStruct_pick(["endDate", "startDate"]),
      ),
    },
    input: Schemas_GetFindingMetricsRequest,
    output: Schemas_GetFindingMetricsResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const getMembershipOperation = () =>
  ({
    name: "GetMembership",
    method: "GET",
    path: "/v1/membership/:membershipId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMembershipRequest.mapFields(
        FxStruct_pick(["membershipId"]),
      ),
    },
    input: Schemas_GetMembershipRequest,
    output: Schemas_GetMembershipResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const listCaseEditsOperation = () =>
  ({
    name: "ListCaseEdits",
    method: "POST",
    path: "/v1/cases/:caseId/list-case-edits",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCaseEditsRequest.mapFields(FxStruct_pick(["caseId"])),
      payload: Schemas_ListCaseEditsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCaseEditsRequest,
    output: Schemas_ListCaseEditsResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const listCasesOperation = () =>
  ({
    name: "ListCases",
    method: "POST",
    path: "/v1/list-cases",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCasesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCasesRequest,
    output: Schemas_ListCasesResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const listCommentsOperation = () =>
  ({
    name: "ListComments",
    method: "POST",
    path: "/v1/cases/:caseId/list-comments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCommentsRequest.mapFields(FxStruct_pick(["caseId"])),
      payload: Schemas_ListCommentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListCommentsRequest,
    output: Schemas_ListCommentsResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const listInvestigationsOperation = () =>
  ({
    name: "ListInvestigations",
    method: "GET",
    path: "/v1/cases/:caseId/list-investigations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListInvestigationsRequest.mapFields(
        FxStruct_pick(["caseId"]),
      ),
      query: Schemas_ListInvestigationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListInvestigationsRequest,
    output: Schemas_ListInvestigationsResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const listMembershipsOperation = () =>
  ({
    name: "ListMemberships",
    method: "POST",
    path: "/v1/memberships",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListMembershipsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMembershipsRequest,
    output: Schemas_ListMembershipsResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorValidationException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
    ],
  }) as const;

const sendFeedbackOperation = () =>
  ({
    name: "SendFeedback",
    method: "POST",
    path: "/v1/cases/:caseId/feedback/:resultId/send-feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SendFeedbackRequest.mapFields(
        FxStruct_pick(["resultId", "caseId"]),
      ),
      payload: Schemas_SendFeedbackRequest.mapFields(
        FxStruct_pick(["usefulness", "comment"]),
      ),
    },
    input: Schemas_SendFeedbackRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorValidationException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorValidationException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
    ],
  }) as const;

const updateCaseOperation = () =>
  ({
    name: "UpdateCase",
    method: "POST",
    path: "/v1/cases/:caseId/update-case",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCaseRequest.mapFields(FxStruct_pick(["caseId"])),
      payload: Schemas_UpdateCaseRequest.mapFields(
        FxStruct_pick([
          "impactedServicesToAdd",
          "threatActorIpAddressesToAdd",
          "impactedAccountsToAdd",
          "threatActorIpAddressesToDelete",
          "description",
          "engagementType",
          "watchersToDelete",
          "title",
          "impactedAwsRegionsToAdd",
          "impactedAccountsToDelete",
          "actualIncidentStartDate",
          "watchersToAdd",
          "impactedAwsRegionsToDelete",
          "reportedIncidentStartDate",
          "impactedServicesToDelete",
          "caseMetadata",
        ]),
      ),
    },
    input: Schemas_UpdateCaseRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const updateCaseCommentOperation = () =>
  ({
    name: "UpdateCaseComment",
    method: "PUT",
    path: "/v1/cases/:caseId/update-case-comment/:commentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCaseCommentRequest.mapFields(
        FxStruct_pick(["caseId", "commentId"]),
      ),
      payload: Schemas_UpdateCaseCommentRequest.mapFields(
        FxStruct_pick(["body"]),
      ),
    },
    input: Schemas_UpdateCaseCommentRequest,
    output: Schemas_UpdateCaseCommentResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const updateCaseStatusOperation = () =>
  ({
    name: "UpdateCaseStatus",
    method: "POST",
    path: "/v1/cases/:caseId/update-case-status",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_UpdateCaseStatusRequest.mapFields(
        FxStruct_pick(["caseId"]),
      ),
      payload: Schemas_UpdateCaseStatusRequest.mapFields(
        FxStruct_pick(["caseStatus"]),
      ),
    },
    input: Schemas_UpdateCaseStatusRequest,
    output: Schemas_UpdateCaseStatusResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const updateMembershipOperation = () =>
  ({
    name: "UpdateMembership",
    method: "PUT",
    path: "/v1/membership/:membershipId/update-membership",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMembershipRequest.mapFields(
        FxStruct_pick(["membershipId"]),
      ),
      payload: Schemas_UpdateMembershipRequest.mapFields(
        FxStruct_pick([
          "undoMembershipCancellation",
          "incidentResponseTeam",
          "optInFeatures",
          "membershipAccountsConfigurationsUpdate",
          "membershipName",
        ]),
      ),
    },
    input: Schemas_UpdateMembershipRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

const updateResolverTypeOperation = () =>
  ({
    name: "UpdateResolverType",
    method: "POST",
    path: "/v1/cases/:caseId/update-resolver-type",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateResolverTypeRequest.mapFields(
        FxStruct_pick(["caseId"]),
      ),
      payload: Schemas_UpdateResolverTypeRequest.mapFields(
        FxStruct_pick(["resolverType"]),
      ),
    },
    input: Schemas_UpdateResolverTypeRequest,
    output: Schemas_UpdateResolverTypeResponseContent,
    errors: [
      securityIrErrorAccessDeniedException,
      securityIrErrorConflictException,
      securityIrErrorInternalServerException,
      securityIrErrorInvalidTokenException,
      securityIrErrorResourceNotFoundException,
      securityIrErrorSecurityIncidentResponseNotActiveException,
      securityIrErrorServiceQuotaExceededException,
      securityIrErrorThrottlingException,
      securityIrErrorValidationException,
    ],
  }) as const;

/** Provides information on whether the supplied account IDs are associated with a membership. */
export const makeBatchGetMemberAccountDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(
      batchGetMemberAccountDetailsOperation(),
    ),
  );

/** Cancels an existing membership. */
export const makeCancelMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(cancelMembershipOperation()),
  );

/** Closes an existing case. */
export const makeCloseCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(closeCaseOperation()),
  );

/** Creates a new case. */
export const makeCreateCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(createCaseOperation()),
  );

/** Adds a comment to an existing case. */
export const makeCreateCaseComment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(createCaseCommentOperation()),
  );

/** Creates a new membership. */
export const makeCreateMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(createMembershipOperation()),
  );

/** Returns the attributes of a case. */
export const makeGetCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(getCaseOperation()),
  );

/** Returns a Pre-Signed URL for uploading attachments into a case. */
export const makeGetCaseAttachmentDownloadUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(
      getCaseAttachmentDownloadUrlOperation(),
    ),
  );

/** Uploads an attachment to a case. */
export const makeGetCaseAttachmentUploadUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(getCaseAttachmentUploadUrlOperation()),
  );

/** Returns finding-lifecycle metrics for a membership over a date range. */
export const makeGetFindingMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(getFindingMetricsOperation()),
  );

/** Returns the attributes of a membership. */
export const makeGetMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(getMembershipOperation()),
  );

/** Views the case history for edits made to a designated case. This call returns one page. Use listCaseEditsPages to read subsequent pages. */
export const makeListCaseEdits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listCaseEditsOperation()),
  );

/** Lists all cases the requester has access to. This call returns one page. Use listCasesPages to read subsequent pages. */
export const makeListCases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listCasesOperation()),
  );

/** Returns comments for a designated case. This call returns one page. Use listCommentsPages to read subsequent pages. */
export const makeListComments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listCommentsOperation()),
  );

/** Investigation performed by an agent for a security incident... This call returns one page. Use listInvestigationsPages to read subsequent pages. */
export const makeListInvestigations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listInvestigationsOperation()),
  );

/** Returns the memberships that the calling principal can access. This call returns one page. Use listMembershipsPages to read subsequent pages. */
export const makeListMemberships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listMembershipsOperation()),
  );

/** Returns currently configured tags on a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listTagsForResourceOperation()),
  );

/** Send feedback based on response investigation action Success means AWS accepted the request. */
export const makeSendFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(sendFeedbackOperation()),
  );

/** Adds a tag(s) to a designated resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(tagResourceOperation()),
  );

/** Removes a tag(s) from a designate resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(untagResourceOperation()),
  );

/** Updates an existing case. Success means AWS accepted the request. */
export const makeUpdateCase = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateCaseOperation()),
  );

/** Updates an existing case comment. */
export const makeUpdateCaseComment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateCaseCommentOperation()),
  );

/** Updates the state transitions for a designated cases. */
export const makeUpdateCaseStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateCaseStatusOperation()),
  );

/** Updates membership configuration. Success means AWS accepted the request. */
export const makeUpdateMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateMembershipOperation()),
  );

/** Updates the resolver type for a case. */
export const makeUpdateResolverType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateResolverTypeOperation()),
  );

/** The makeSecurityIRClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSecurityIRClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(securityIrService);
    const bindOperationPages = aws.bindOperationPages(securityIrService);
    const listCaseEditsOperationDefinition = listCaseEditsOperation();
    const listCasesOperationDefinition = listCasesOperation();
    const listCommentsOperationDefinition = listCommentsOperation();
    const listInvestigationsOperationDefinition = listInvestigationsOperation();
    const listMembershipsOperationDefinition = listMembershipsOperation();
    return {
      /** Provides information on whether the supplied account IDs are associated with a membership. */
      batchGetMemberAccountDetails: bindOperation(
        batchGetMemberAccountDetailsOperation(),
      ),
      /** Cancels an existing membership. */
      cancelMembership: bindOperation(cancelMembershipOperation()),
      /** Closes an existing case. */
      closeCase: bindOperation(closeCaseOperation()),
      /** Creates a new case. */
      createCase: bindOperation(createCaseOperation()),
      /** Adds a comment to an existing case. */
      createCaseComment: bindOperation(createCaseCommentOperation()),
      /** Creates a new membership. */
      createMembership: bindOperation(createMembershipOperation()),
      /** Returns the attributes of a case. */
      getCase: bindOperation(getCaseOperation()),
      /** Returns a Pre-Signed URL for uploading attachments into a case. */
      getCaseAttachmentDownloadUrl: bindOperation(
        getCaseAttachmentDownloadUrlOperation(),
      ),
      /** Uploads an attachment to a case. */
      getCaseAttachmentUploadUrl: bindOperation(
        getCaseAttachmentUploadUrlOperation(),
      ),
      /** Returns finding-lifecycle metrics for a membership over a date range. */
      getFindingMetrics: bindOperation(getFindingMetricsOperation()),
      /** Returns the attributes of a membership. */
      getMembership: bindOperation(getMembershipOperation()),
      /** Views the case history for edits made to a designated case. This call returns one page. Use listCaseEditsPages to read subsequent pages. */
      listCaseEdits: bindOperation(listCaseEditsOperationDefinition),
      /** Lists all cases the requester has access to. This call returns one page. Use listCasesPages to read subsequent pages. */
      listCases: bindOperation(listCasesOperationDefinition),
      /** Returns comments for a designated case. This call returns one page. Use listCommentsPages to read subsequent pages. */
      listComments: bindOperation(listCommentsOperationDefinition),
      /** Investigation performed by an agent for a security incident... This call returns one page. Use listInvestigationsPages to read subsequent pages. */
      listInvestigations: bindOperation(listInvestigationsOperationDefinition),
      /** Returns the memberships that the calling principal can access. This call returns one page. Use listMembershipsPages to read subsequent pages. */
      listMemberships: bindOperation(listMembershipsOperationDefinition),
      /** Returns currently configured tags on a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Send feedback based on response investigation action Success means AWS accepted the request. */
      sendFeedback: bindOperation(sendFeedbackOperation()),
      /** Adds a tag(s) to a designated resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag(s) from a designate resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing case. Success means AWS accepted the request. */
      updateCase: bindOperation(updateCaseOperation()),
      /** Updates an existing case comment. */
      updateCaseComment: bindOperation(updateCaseCommentOperation()),
      /** Updates the state transitions for a designated cases. */
      updateCaseStatus: bindOperation(updateCaseStatusOperation()),
      /** Updates membership configuration. Success means AWS accepted the request. */
      updateMembership: bindOperation(updateMembershipOperation()),
      /** Updates the resolver type for a case. */
      updateResolverType: bindOperation(updateResolverTypeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCaseEditsPages: bindOperationPages(listCaseEditsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCasesPages: bindOperationPages(listCasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCommentsPages: bindOperationPages(listCommentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInvestigationsPages: bindOperationPages(
        listInvestigationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMembershipsPages: bindOperationPages(
        listMembershipsOperationDefinition,
      ),
    };
  },
);
