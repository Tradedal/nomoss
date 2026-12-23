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
  BatchGetMemberAccountDetailsRequest,
  BatchGetMemberAccountDetailsResponseContent,
  CancelMembershipRequest,
  CancelMembershipResponseContent,
  CloseCaseRequest,
  CloseCaseResponseContent,
  ConflictException,
  CreateCaseCommentRequest,
  CreateCaseCommentResponseContent,
  CreateCaseRequest,
  CreateCaseResponseContent,
  CreateMembershipRequest,
  CreateMembershipResponseContent,
  GetCaseAttachmentDownloadUrlRequest,
  GetCaseAttachmentDownloadUrlResponseContent,
  GetCaseAttachmentUploadUrlRequest,
  GetCaseAttachmentUploadUrlResponseContent,
  GetCaseRequest,
  GetCaseResponseContent,
  GetFindingMetricsRequest,
  GetFindingMetricsResponseContent,
  GetMembershipRequest,
  GetMembershipResponseContent,
  InternalServerException,
  InvalidTokenException,
  ListCaseEditsRequest,
  ListCaseEditsResponseContent,
  ListCasesRequest,
  ListCasesResponseContent,
  ListCommentsRequest,
  ListCommentsResponseContent,
  ListInvestigationsRequest,
  ListInvestigationsResponseContent,
  ListMembershipsRequest,
  ListMembershipsResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  SecurityIncidentResponseNotActiveException,
  SendFeedbackRequest,
  ServiceQuotaExceededException,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateCaseCommentRequest,
  UpdateCaseCommentResponseContent,
  UpdateCaseRequest,
  UpdateCaseStatusRequest,
  UpdateCaseStatusResponseContent,
  UpdateMembershipRequest,
  UpdateResolverTypeRequest,
  UpdateResolverTypeResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const securityIrErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const securityIrErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const securityIrErrorInvalidTokenException = {
  name: "InvalidTokenException",
  retryable: {},
  schema: InvalidTokenException,
};

const securityIrErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const securityIrErrorSecurityIncidentResponseNotActiveException = {
  name: "SecurityIncidentResponseNotActiveException",
  retryable: null,
  schema: SecurityIncidentResponseNotActiveException,
};

const securityIrErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const securityIrErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const securityIrErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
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
      params: BatchGetMemberAccountDetailsRequest.mapFields(
        pick(["membershipId"]),
      ),
      payload: BatchGetMemberAccountDetailsRequest.mapFields(
        pick(["accountIds"]),
      ),
    },
    input: BatchGetMemberAccountDetailsRequest,
    output: BatchGetMemberAccountDetailsResponseContent,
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
      params: CancelMembershipRequest.mapFields(pick(["membershipId"])),
    },
    input: CancelMembershipRequest,
    output: CancelMembershipResponseContent,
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
      params: CloseCaseRequest.mapFields(pick(["caseId"])),
    },
    input: CloseCaseRequest,
    output: CloseCaseResponseContent,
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
      payload: CreateCaseRequest.mapFields(
        pick([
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
    input: CreateCaseRequest,
    output: CreateCaseResponseContent,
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
      params: CreateCaseCommentRequest.mapFields(pick(["caseId"])),
      payload: CreateCaseCommentRequest.mapFields(
        pick(["clientToken", "body"]),
      ),
    },
    input: CreateCaseCommentRequest,
    output: CreateCaseCommentResponseContent,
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
      payload: CreateMembershipRequest.mapFields(
        pick([
          "clientToken",
          "incidentResponseTeam",
          "coverEntireOrganization",
          "optInFeatures",
          "membershipName",
          "tags",
        ]),
      ),
    },
    input: CreateMembershipRequest,
    output: CreateMembershipResponseContent,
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
      params: GetCaseRequest.mapFields(pick(["caseId"])),
    },
    input: GetCaseRequest,
    output: GetCaseResponseContent,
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
      params: GetCaseAttachmentDownloadUrlRequest.mapFields(
        pick(["caseId", "attachmentId"]),
      ),
    },
    input: GetCaseAttachmentDownloadUrlRequest,
    output: GetCaseAttachmentDownloadUrlResponseContent,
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
      params: GetCaseAttachmentUploadUrlRequest.mapFields(pick(["caseId"])),
      payload: GetCaseAttachmentUploadUrlRequest.mapFields(
        pick(["fileName", "clientToken", "contentLength"]),
      ),
    },
    input: GetCaseAttachmentUploadUrlRequest,
    output: GetCaseAttachmentUploadUrlResponseContent,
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
      params: GetFindingMetricsRequest.mapFields(pick(["membershipId"])),
      query: GetFindingMetricsRequest.mapFields(pick(["endDate", "startDate"])),
    },
    input: GetFindingMetricsRequest,
    output: GetFindingMetricsResponseContent,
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
      params: GetMembershipRequest.mapFields(pick(["membershipId"])),
    },
    input: GetMembershipRequest,
    output: GetMembershipResponseContent,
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
      params: ListCaseEditsRequest.mapFields(pick(["caseId"])),
      payload: ListCaseEditsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListCaseEditsRequest,
    output: ListCaseEditsResponseContent,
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
      payload: ListCasesRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListCasesRequest,
    output: ListCasesResponseContent,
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
      params: ListCommentsRequest.mapFields(pick(["caseId"])),
      payload: ListCommentsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListCommentsRequest,
    output: ListCommentsResponseContent,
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
      params: ListInvestigationsRequest.mapFields(pick(["caseId"])),
      query: ListInvestigationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListInvestigationsRequest,
    output: ListInvestigationsResponseContent,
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
      payload: ListMembershipsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListMembershipsRequest,
    output: ListMembershipsResponseContent,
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
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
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
      params: SendFeedbackRequest.mapFields(pick(["resultId", "caseId"])),
      payload: SendFeedbackRequest.mapFields(pick(["usefulness", "comment"])),
    },
    input: SendFeedbackRequest,
    output: Empty(200),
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
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(204),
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
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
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
      params: UpdateCaseRequest.mapFields(pick(["caseId"])),
      payload: UpdateCaseRequest.mapFields(
        pick([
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
    input: UpdateCaseRequest,
    output: Empty(200),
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
      params: UpdateCaseCommentRequest.mapFields(pick(["caseId", "commentId"])),
      payload: UpdateCaseCommentRequest.mapFields(pick(["body"])),
    },
    input: UpdateCaseCommentRequest,
    output: UpdateCaseCommentResponseContent,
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
      params: UpdateCaseStatusRequest.mapFields(pick(["caseId"])),
      payload: UpdateCaseStatusRequest.mapFields(pick(["caseStatus"])),
    },
    input: UpdateCaseStatusRequest,
    output: UpdateCaseStatusResponseContent,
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
      params: UpdateMembershipRequest.mapFields(pick(["membershipId"])),
      payload: UpdateMembershipRequest.mapFields(
        pick([
          "undoMembershipCancellation",
          "incidentResponseTeam",
          "optInFeatures",
          "membershipAccountsConfigurationsUpdate",
          "membershipName",
        ]),
      ),
    },
    input: UpdateMembershipRequest,
    output: Empty(200),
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
      params: UpdateResolverTypeRequest.mapFields(pick(["caseId"])),
      payload: UpdateResolverTypeRequest.mapFields(pick(["resolverType"])),
    },
    input: UpdateResolverTypeRequest,
    output: UpdateResolverTypeResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(
      batchGetMemberAccountDetailsOperation(),
    ),
  );

/** Cancels an existing membership. */
export const makeCancelMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(cancelMembershipOperation()),
  );

/** Closes an existing case. */
export const makeCloseCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(closeCaseOperation()),
  );

/** Creates a new case. */
export const makeCreateCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(createCaseOperation()),
  );

/** Adds a comment to an existing case. */
export const makeCreateCaseComment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(createCaseCommentOperation()),
  );

/** Creates a new membership. */
export const makeCreateMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(createMembershipOperation()),
  );

/** Returns the attributes of a case. */
export const makeGetCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(getCaseOperation()),
  );

/** Returns a Pre-Signed URL for uploading attachments into a case. */
export const makeGetCaseAttachmentDownloadUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(
      getCaseAttachmentDownloadUrlOperation(),
    ),
  );

/** Uploads an attachment to a case. */
export const makeGetCaseAttachmentUploadUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(getCaseAttachmentUploadUrlOperation()),
  );

/** Returns finding-lifecycle metrics for a membership over a specified date range. This read-only operation provides aggregate counts that describe how security findings progressed through the finding lifecycle, from ingestion through triage, investigation, and escalation, including false-positive, true-positive, and in-progress counts. The metrics are scoped to a single membership and to a day-aligned UTC date range. */
export const makeGetFindingMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(getFindingMetricsOperation()),
  );

/** Returns the attributes of a membership. */
export const makeGetMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(getMembershipOperation()),
  );

/** Views the case history for edits made to a designated case. This call returns one page. Use listCaseEditsPages to read subsequent pages. */
export const makeListCaseEdits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listCaseEditsOperation()),
  );

/** Lists all cases the requester has access to. This call returns one page. Use listCasesPages to read subsequent pages. */
export const makeListCases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listCasesOperation()),
  );

/** Returns comments for a designated case. This call returns one page. Use listCommentsPages to read subsequent pages. */
export const makeListComments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listCommentsOperation()),
  );

/** Lists all investigations associated with cases that the requester has access to. Investigations are performed by agents to analyze and respond to security incidents. This call returns one page. Use listInvestigationsPages to read subsequent pages. */
export const makeListInvestigations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listInvestigationsOperation()),
  );

/** Returns the memberships that the calling principal can access. This call returns one page. Use listMembershipsPages to read subsequent pages. */
export const makeListMemberships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listMembershipsOperation()),
  );

/** Returns currently configured tags on a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(listTagsForResourceOperation()),
  );

/** Submits feedback about an investigation action or result. This operation allows users to provide usefulness ratings and comments to help improve the quality of investigation recommendations and actions. Success means AWS accepted the request. */
export const makeSendFeedback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(sendFeedbackOperation()),
  );

/** Adds a tag(s) to a designated resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(tagResourceOperation()),
  );

/** Removes a tag(s) from a designate resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(untagResourceOperation()),
  );

/** Updates an existing case. Success means AWS accepted the request. */
export const makeUpdateCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateCaseOperation()),
  );

/** Updates an existing case comment. */
export const makeUpdateCaseComment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateCaseCommentOperation()),
  );

/** Updates the state transitions for a designated cases. */
export const makeUpdateCaseStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateCaseStatusOperation()),
  );

/** Updates membership configuration. Success means AWS accepted the request. */
export const makeUpdateMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateMembershipOperation()),
  );

/** Updates the resolver type for a case. */
export const makeUpdateResolverType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(securityIrService)(updateResolverTypeOperation()),
  );

/** The makeSecurityIRClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSecurityIRClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    /** Returns finding-lifecycle metrics for a membership over a specified date range. This read-only operation provides aggregate counts that describe how security findings progressed through the finding lifecycle, from ingestion through triage, investigation, and escalation, including false-positive, true-positive, and in-progress counts. The metrics are scoped to a single membership and to a day-aligned UTC date range. */
    getFindingMetrics: bindOperation(getFindingMetricsOperation()),
    /** Returns the attributes of a membership. */
    getMembership: bindOperation(getMembershipOperation()),
    /** Views the case history for edits made to a designated case. This call returns one page. Use listCaseEditsPages to read subsequent pages. */
    listCaseEdits: bindOperation(listCaseEditsOperationDefinition),
    /** Lists all cases the requester has access to. This call returns one page. Use listCasesPages to read subsequent pages. */
    listCases: bindOperation(listCasesOperationDefinition),
    /** Returns comments for a designated case. This call returns one page. Use listCommentsPages to read subsequent pages. */
    listComments: bindOperation(listCommentsOperationDefinition),
    /** Lists all investigations associated with cases that the requester has access to. Investigations are performed by agents to analyze and respond to security incidents. This call returns one page. Use listInvestigationsPages to read subsequent pages. */
    listInvestigations: bindOperation(listInvestigationsOperationDefinition),
    /** Returns the memberships that the calling principal can access. This call returns one page. Use listMembershipsPages to read subsequent pages. */
    listMemberships: bindOperation(listMembershipsOperationDefinition),
    /** Returns currently configured tags on a resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Submits feedback about an investigation action or result. This operation allows users to provide usefulness ratings and comments to help improve the quality of investigation recommendations and actions. Success means AWS accepted the request. */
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
});
