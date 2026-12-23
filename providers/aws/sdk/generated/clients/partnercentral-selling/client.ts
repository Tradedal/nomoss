import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptEngagementInvitationRequest,
  AccessDeniedException,
  AssignOpportunityRequest,
  AssociateOpportunityRequest,
  ConflictException,
  CreateCustomerAccountRequest,
  CreateCustomerAccountResponse,
  CreateEngagementContextRequest,
  CreateEngagementContextResponse,
  CreateEngagementInvitationRequest,
  CreateEngagementInvitationResponse,
  CreateEngagementRequest,
  CreateEngagementResponse,
  CreateOpportunityRequest,
  CreateOpportunityResponse,
  CreateResourceSnapshotJobRequest,
  CreateResourceSnapshotJobResponse,
  CreateResourceSnapshotRequest,
  CreateResourceSnapshotResponse,
  DeleteCustomerAccountRequest,
  DeleteResourceSnapshotJobRequest,
  DisassociateOpportunityRequest,
  GetAwsOpportunitySummaryRequest,
  GetAwsOpportunitySummaryResponse,
  GetCustomerAccountBulkJobReportUrlRequest,
  GetCustomerAccountBulkJobReportUrlResponse,
  GetCustomerAccountBulkJobRequest,
  GetCustomerAccountBulkJobResponse,
  GetCustomerAccountRequest,
  GetCustomerAccountResponse,
  GetCustomerAccountStatisticsRequest,
  GetCustomerAccountStatisticsResponse,
  GetEngagementInvitationRequest,
  GetEngagementInvitationResponse,
  GetEngagementRequest,
  GetEngagementResponse,
  GetOpportunityBulkJobReportUrlRequest,
  GetOpportunityBulkJobReportUrlResponse,
  GetOpportunityRequest,
  GetOpportunityResponse,
  GetProspectingFromEngagementTaskRequest,
  GetProspectingFromEngagementTaskResponse,
  GetResourceSnapshotJobRequest,
  GetResourceSnapshotJobResponse,
  GetResourceSnapshotRequest,
  GetResourceSnapshotResponse,
  GetSellingSystemSettingsRequest,
  GetSellingSystemSettingsResponse,
  InternalServerException,
  ListCustomerAccountBulkJobResultsRequest,
  ListCustomerAccountBulkJobResultsResponse,
  ListCustomerAccountBulkJobsRequest,
  ListCustomerAccountBulkJobsResponse,
  ListEngagementByAcceptingInvitationTasksRequest,
  ListEngagementByAcceptingInvitationTasksResponse,
  ListEngagementFromOpportunityTasksRequest,
  ListEngagementFromOpportunityTasksResponse,
  ListEngagementGroupsRequest,
  ListEngagementGroupsResponse,
  ListEngagementInvitationsRequest,
  ListEngagementInvitationsResponse,
  ListEngagementMembersRequest,
  ListEngagementMembersResponse,
  ListEngagementResourceAssociationsRequest,
  ListEngagementResourceAssociationsResponse,
  ListEngagementsRequest,
  ListEngagementsResponse,
  ListOpportunitiesRequest,
  ListOpportunitiesResponse,
  ListOpportunityBulkJobResultsRequest,
  ListOpportunityBulkJobResultsResponse,
  ListOpportunityBulkJobsRequest,
  ListOpportunityBulkJobsResponse,
  ListOpportunityFromEngagementTasksRequest,
  ListOpportunityFromEngagementTasksResponse,
  ListProspectingFromEngagementTasksRequest,
  ListProspectingFromEngagementTasksResponse,
  ListResourceSnapshotJobsRequest,
  ListResourceSnapshotJobsResponse,
  ListResourceSnapshotsRequest,
  ListResourceSnapshotsResponse,
  ListSolutionsRequest,
  ListSolutionsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PutSellingSystemSettingsRequest,
  PutSellingSystemSettingsResponse,
  RejectEngagementInvitationRequest,
  ResourceNotFoundException,
  SearchCustomerAccountsRequest,
  SearchCustomerAccountsResponse,
  SearchEngagementsRequest,
  SearchEngagementsResponse,
  SearchOpportunitiesRequest,
  SearchOpportunitiesResponse,
  ServiceQuotaExceededException,
  StartCustomerAccountBulkJobRequest,
  StartCustomerAccountBulkJobResponse,
  StartEngagementByAcceptingInvitationTaskRequest,
  StartEngagementByAcceptingInvitationTaskResponse,
  StartEngagementFromOpportunityTaskRequest,
  StartEngagementFromOpportunityTaskResponse,
  StartOpportunityBulkJobRequest,
  StartOpportunityBulkJobResponse,
  StartOpportunityFromEngagementTaskRequest,
  StartOpportunityFromEngagementTaskResponse,
  StartProspectingFromEngagementTaskRequest,
  StartProspectingFromEngagementTaskResponse,
  StartResourceSnapshotJobRequest,
  StopResourceSnapshotJobRequest,
  SubmitOpportunityRequest,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateCustomerAccountRequest,
  UpdateCustomerAccountResponse,
  UpdateEngagementContextRequest,
  UpdateEngagementContextResponse,
  UpdateOpportunityRequest,
  UpdateOpportunityResponse,
  ValidationException,
} from "./schemas.js";

export const partnerCentralSellingService: AwsServiceDefinition = {
  service: "com.amazonaws.partnercentralselling#AWSPartnerCentralSelling",
  version: "2022-07-26",
  protocol: "awsJson1_0",
  signingName: "partnercentral-selling",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-selling.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-selling.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-selling.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-selling.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-selling.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-selling.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-selling-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-selling-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-selling-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-selling-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-selling-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-selling-fips.{region}.api.amazonwebservices.eu",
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

const partnerCentralSellingErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const partnerCentralSellingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const partnerCentralSellingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const partnerCentralSellingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const partnerCentralSellingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const partnerCentralSellingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const partnerCentralSellingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const acceptEngagementInvitationOperation = () =>
  ({
    name: "AcceptEngagementInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.AcceptEngagementInvitation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: AcceptEngagementInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptEngagementInvitationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const assignOpportunityOperation = () =>
  ({
    name: "AssignOpportunity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.AssignOpportunity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: AssignOpportunityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssignOpportunityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const associateOpportunityOperation = () =>
  ({
    name: "AssociateOpportunity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.AssociateOpportunity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: AssociateOpportunityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateOpportunityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const createCustomerAccountOperation = () =>
  ({
    name: "CreateCustomerAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.CreateCustomerAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateCustomerAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateCustomerAccountRequest,
    output: CreateCustomerAccountResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const createEngagementOperation = () =>
  ({
    name: "CreateEngagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.CreateEngagement",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateEngagementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateEngagementRequest,
    output: CreateEngagementResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const createEngagementContextOperation = () =>
  ({
    name: "CreateEngagementContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.CreateEngagementContext",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateEngagementContextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateEngagementContextRequest,
    output: CreateEngagementContextResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const createEngagementInvitationOperation = () =>
  ({
    name: "CreateEngagementInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.CreateEngagementInvitation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateEngagementInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateEngagementInvitationRequest,
    output: CreateEngagementInvitationResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const createOpportunityOperation = () =>
  ({
    name: "CreateOpportunity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.CreateOpportunity",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateOpportunityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateOpportunityRequest,
    output: CreateOpportunityResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const createResourceSnapshotOperation = () =>
  ({
    name: "CreateResourceSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.CreateResourceSnapshot",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateResourceSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateResourceSnapshotRequest,
    output: CreateResourceSnapshotResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const createResourceSnapshotJobOperation = () =>
  ({
    name: "CreateResourceSnapshotJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.CreateResourceSnapshotJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateResourceSnapshotJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateResourceSnapshotJobRequest,
    output: CreateResourceSnapshotJobResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const deleteCustomerAccountOperation = () =>
  ({
    name: "DeleteCustomerAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.DeleteCustomerAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteCustomerAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteCustomerAccountRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const deleteResourceSnapshotJobOperation = () =>
  ({
    name: "DeleteResourceSnapshotJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.DeleteResourceSnapshotJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteResourceSnapshotJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteResourceSnapshotJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const disassociateOpportunityOperation = () =>
  ({
    name: "DisassociateOpportunity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.DisassociateOpportunity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DisassociateOpportunityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateOpportunityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getAwsOpportunitySummaryOperation = () =>
  ({
    name: "GetAwsOpportunitySummary",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetAwsOpportunitySummary",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAwsOpportunitySummaryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAwsOpportunitySummaryRequest,
    output: GetAwsOpportunitySummaryResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getCustomerAccountOperation = () =>
  ({
    name: "GetCustomerAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetCustomerAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetCustomerAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCustomerAccountRequest,
    output: GetCustomerAccountResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getCustomerAccountBulkJobOperation = () =>
  ({
    name: "GetCustomerAccountBulkJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetCustomerAccountBulkJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetCustomerAccountBulkJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCustomerAccountBulkJobRequest,
    output: GetCustomerAccountBulkJobResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getCustomerAccountBulkJobReportUrlOperation = () =>
  ({
    name: "GetCustomerAccountBulkJobReportUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.GetCustomerAccountBulkJobReportUrl",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetCustomerAccountBulkJobReportUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCustomerAccountBulkJobReportUrlRequest,
    output: GetCustomerAccountBulkJobReportUrlResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getCustomerAccountStatisticsOperation = () =>
  ({
    name: "GetCustomerAccountStatistics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetCustomerAccountStatistics",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetCustomerAccountStatisticsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetCustomerAccountStatisticsRequest,
    output: GetCustomerAccountStatisticsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getEngagementOperation = () =>
  ({
    name: "GetEngagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetEngagement",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEngagementRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEngagementRequest,
    output: GetEngagementResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getEngagementInvitationOperation = () =>
  ({
    name: "GetEngagementInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetEngagementInvitation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEngagementInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEngagementInvitationRequest,
    output: GetEngagementInvitationResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getOpportunityOperation = () =>
  ({
    name: "GetOpportunity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetOpportunity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetOpportunityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetOpportunityRequest,
    output: GetOpportunityResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getOpportunityBulkJobReportUrlOperation = () =>
  ({
    name: "GetOpportunityBulkJobReportUrl",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetOpportunityBulkJobReportUrl",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetOpportunityBulkJobReportUrlRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetOpportunityBulkJobReportUrlRequest,
    output: GetOpportunityBulkJobReportUrlResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getProspectingFromEngagementTaskOperation = () =>
  ({
    name: "GetProspectingFromEngagementTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.GetProspectingFromEngagementTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetProspectingFromEngagementTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetProspectingFromEngagementTaskRequest,
    output: GetProspectingFromEngagementTaskResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getResourceSnapshotOperation = () =>
  ({
    name: "GetResourceSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetResourceSnapshot",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetResourceSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetResourceSnapshotRequest,
    output: GetResourceSnapshotResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getResourceSnapshotJobOperation = () =>
  ({
    name: "GetResourceSnapshotJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetResourceSnapshotJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetResourceSnapshotJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetResourceSnapshotJobRequest,
    output: GetResourceSnapshotJobResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const getSellingSystemSettingsOperation = () =>
  ({
    name: "GetSellingSystemSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.GetSellingSystemSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetSellingSystemSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetSellingSystemSettingsRequest,
    output: GetSellingSystemSettingsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listCustomerAccountBulkJobResultsOperation = () =>
  ({
    name: "ListCustomerAccountBulkJobResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.ListCustomerAccountBulkJobResults",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCustomerAccountBulkJobResultsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListCustomerAccountBulkJobResultsRequest,
    output: ListCustomerAccountBulkJobResultsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listCustomerAccountBulkJobsOperation = () =>
  ({
    name: "ListCustomerAccountBulkJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListCustomerAccountBulkJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCustomerAccountBulkJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListCustomerAccountBulkJobsRequest,
    output: ListCustomerAccountBulkJobsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listEngagementByAcceptingInvitationTasksOperation = () =>
  ({
    name: "ListEngagementByAcceptingInvitationTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.ListEngagementByAcceptingInvitationTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEngagementByAcceptingInvitationTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEngagementByAcceptingInvitationTasksRequest,
    output: ListEngagementByAcceptingInvitationTasksResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listEngagementFromOpportunityTasksOperation = () =>
  ({
    name: "ListEngagementFromOpportunityTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.ListEngagementFromOpportunityTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEngagementFromOpportunityTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEngagementFromOpportunityTasksRequest,
    output: ListEngagementFromOpportunityTasksResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listEngagementGroupsOperation = () =>
  ({
    name: "ListEngagementGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListEngagementGroups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEngagementGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEngagementGroupsRequest,
    output: ListEngagementGroupsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listEngagementInvitationsOperation = () =>
  ({
    name: "ListEngagementInvitations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListEngagementInvitations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEngagementInvitationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEngagementInvitationsRequest,
    output: ListEngagementInvitationsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listEngagementMembersOperation = () =>
  ({
    name: "ListEngagementMembers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListEngagementMembers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEngagementMembersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEngagementMembersRequest,
    output: ListEngagementMembersResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listEngagementResourceAssociationsOperation = () =>
  ({
    name: "ListEngagementResourceAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.ListEngagementResourceAssociations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEngagementResourceAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEngagementResourceAssociationsRequest,
    output: ListEngagementResourceAssociationsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listEngagementsOperation = () =>
  ({
    name: "ListEngagements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListEngagements",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListEngagementsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListEngagementsRequest,
    output: ListEngagementsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listOpportunitiesOperation = () =>
  ({
    name: "ListOpportunities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListOpportunities",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListOpportunitiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListOpportunitiesRequest,
    output: ListOpportunitiesResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listOpportunityBulkJobResultsOperation = () =>
  ({
    name: "ListOpportunityBulkJobResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListOpportunityBulkJobResults",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListOpportunityBulkJobResultsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListOpportunityBulkJobResultsRequest,
    output: ListOpportunityBulkJobResultsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listOpportunityBulkJobsOperation = () =>
  ({
    name: "ListOpportunityBulkJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListOpportunityBulkJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListOpportunityBulkJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListOpportunityBulkJobsRequest,
    output: ListOpportunityBulkJobsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listOpportunityFromEngagementTasksOperation = () =>
  ({
    name: "ListOpportunityFromEngagementTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.ListOpportunityFromEngagementTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListOpportunityFromEngagementTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListOpportunityFromEngagementTasksRequest,
    output: ListOpportunityFromEngagementTasksResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listProspectingFromEngagementTasksOperation = () =>
  ({
    name: "ListProspectingFromEngagementTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.ListProspectingFromEngagementTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListProspectingFromEngagementTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListProspectingFromEngagementTasksRequest,
    output: ListProspectingFromEngagementTasksResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listResourceSnapshotJobsOperation = () =>
  ({
    name: "ListResourceSnapshotJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListResourceSnapshotJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResourceSnapshotJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListResourceSnapshotJobsRequest,
    output: ListResourceSnapshotJobsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listResourceSnapshotsOperation = () =>
  ({
    name: "ListResourceSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListResourceSnapshots",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListResourceSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListResourceSnapshotsRequest,
    output: ListResourceSnapshotsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listSolutionsOperation = () =>
  ({
    name: "ListSolutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListSolutions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListSolutionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListSolutionsRequest,
    output: ListSolutionsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const putSellingSystemSettingsOperation = () =>
  ({
    name: "PutSellingSystemSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.PutSellingSystemSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutSellingSystemSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutSellingSystemSettingsRequest,
    output: PutSellingSystemSettingsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const rejectEngagementInvitationOperation = () =>
  ({
    name: "RejectEngagementInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.RejectEngagementInvitation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: RejectEngagementInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RejectEngagementInvitationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const searchCustomerAccountsOperation = () =>
  ({
    name: "SearchCustomerAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.SearchCustomerAccounts",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: SearchCustomerAccountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SearchCustomerAccountsRequest,
    output: SearchCustomerAccountsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const searchEngagementsOperation = () =>
  ({
    name: "SearchEngagements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.SearchEngagements",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: SearchEngagementsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SearchEngagementsRequest,
    output: SearchEngagementsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const searchOpportunitiesOperation = () =>
  ({
    name: "SearchOpportunities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.SearchOpportunities",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: SearchOpportunitiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SearchOpportunitiesRequest,
    output: SearchOpportunitiesResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const startCustomerAccountBulkJobOperation = () =>
  ({
    name: "StartCustomerAccountBulkJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.StartCustomerAccountBulkJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartCustomerAccountBulkJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartCustomerAccountBulkJobRequest,
    output: StartCustomerAccountBulkJobResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const startEngagementByAcceptingInvitationTaskOperation = () =>
  ({
    name: "StartEngagementByAcceptingInvitationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.StartEngagementByAcceptingInvitationTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartEngagementByAcceptingInvitationTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartEngagementByAcceptingInvitationTaskRequest,
    output: StartEngagementByAcceptingInvitationTaskResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const startEngagementFromOpportunityTaskOperation = () =>
  ({
    name: "StartEngagementFromOpportunityTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.StartEngagementFromOpportunityTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartEngagementFromOpportunityTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartEngagementFromOpportunityTaskRequest,
    output: StartEngagementFromOpportunityTaskResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const startOpportunityBulkJobOperation = () =>
  ({
    name: "StartOpportunityBulkJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.StartOpportunityBulkJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartOpportunityBulkJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartOpportunityBulkJobRequest,
    output: StartOpportunityBulkJobResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const startOpportunityFromEngagementTaskOperation = () =>
  ({
    name: "StartOpportunityFromEngagementTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.StartOpportunityFromEngagementTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartOpportunityFromEngagementTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartOpportunityFromEngagementTaskRequest,
    output: StartOpportunityFromEngagementTaskResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const startProspectingFromEngagementTaskOperation = () =>
  ({
    name: "StartProspectingFromEngagementTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSPartnerCentralSelling.StartProspectingFromEngagementTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartProspectingFromEngagementTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartProspectingFromEngagementTaskRequest,
    output: StartProspectingFromEngagementTaskResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const startResourceSnapshotJobOperation = () =>
  ({
    name: "StartResourceSnapshotJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.StartResourceSnapshotJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: StartResourceSnapshotJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartResourceSnapshotJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const stopResourceSnapshotJobOperation = () =>
  ({
    name: "StopResourceSnapshotJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.StopResourceSnapshotJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: StopResourceSnapshotJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StopResourceSnapshotJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const submitOpportunityOperation = () =>
  ({
    name: "SubmitOpportunity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.SubmitOpportunity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: SubmitOpportunityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SubmitOpportunityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const updateCustomerAccountOperation = () =>
  ({
    name: "UpdateCustomerAccount",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.UpdateCustomerAccount",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateCustomerAccountRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateCustomerAccountRequest,
    output: UpdateCustomerAccountResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const updateEngagementContextOperation = () =>
  ({
    name: "UpdateEngagementContext",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.UpdateEngagementContext",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateEngagementContextRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateEngagementContextRequest,
    output: UpdateEngagementContextResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorServiceQuotaExceededException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

const updateOpportunityOperation = () =>
  ({
    name: "UpdateOpportunity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSPartnerCentralSelling.UpdateOpportunity",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateOpportunityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateOpportunityRequest,
    output: UpdateOpportunityResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
      partnerCentralSellingErrorConflictException,
      partnerCentralSellingErrorThrottlingException,
      partnerCentralSellingErrorInternalServerException,
    ],
  }) as const;

/** Use the AcceptEngagementInvitation action to accept an engagement invitation shared by AWS. Accepting the invitation indicates your willingness to participate in the engagement, granting you access to all engagement-related data. Success means AWS accepted the request. */
export const makeAcceptEngagementInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      acceptEngagementInvitationOperation(),
    ),
  );

/** Enables you to reassign an existing Opportunity to another user within your Partner Central account. The specified user receives the opportunity, and it appears on their Partner Central dashboard, allowing them to take necessary actions or proceed with the opportunity. Success means AWS accepted the request. */
export const makeAssignOpportunity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      assignOpportunityOperation(),
    ),
  );

/** Enables you to create a formal association between an Opportunity and various related entities, enriching the context and details of the opportunity for better collaboration and decision making. You can associate an opportunity with the following entity types: Success means AWS accepted the request. */
export const makeAssociateOpportunity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      associateOpportunityOperation(),
    ),
  );

/** Use CreateCustomerAccount to map a customer account from your records to an AWS customer. Provide details about the customer, such as the company name and website. AWS then matches the account to a customer and adds enrichment information about it. */
export const makeCreateCustomerAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createCustomerAccountOperation(),
    ),
  );

/** The CreateEngagement action allows you to create an Engagement, which serves as a collaborative space between different parties such as AWS Partners and AWS Sellers. This action automatically adds the caller's AWS account as an active member of the newly created Engagement. */
export const makeCreateEngagement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createEngagementOperation(),
    ),
  );

/** Creates a new context within an existing engagement. This action allows you to add contextual information such as customer projects or documents to an engagement, providing additional details that help facilitate collaboration between engagement members. */
export const makeCreateEngagementContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createEngagementContextOperation(),
    ),
  );

/** This action creates an invitation from a sender to a single receiver to join an engagement. */
export const makeCreateEngagementInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createEngagementInvitationOperation(),
    ),
  );

/** Creates an Opportunity record in Partner Central. Use this operation to create a potential business opportunity for submission to Amazon Web Services. Creating an opportunity sets Lifecycle.ReviewStatus to Pending Submission. */
export const makeCreateOpportunity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createOpportunityOperation(),
    ),
  );

/** This action allows you to create an immutable snapshot of a specific resource, such as an opportunity, within the context of an engagement. The snapshot captures a subset of the resource's data based on the schema defined by the provided template. */
export const makeCreateResourceSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createResourceSnapshotOperation(),
    ),
  );

/** Use this action to create a job to generate a snapshot of the specified resource within an engagement. It initiates an asynchronous process to create a resource snapshot. The job creates a new snapshot only if the resource state has changed, adhering to the same access control and immutability rules as direct snapshot creation. */
export const makeCreateResourceSnapshotJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createResourceSnapshotJobOperation(),
    ),
  );

/** Use DeleteCustomerAccount to delete a customer account. This operation is idempotent. Deleting a customer account that was already deleted succeeds. Success means AWS accepted the request. */
export const makeDeleteCustomerAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      deleteCustomerAccountOperation(),
    ),
  );

/** Use this action to deletes a previously created resource snapshot job. The job must be in a stopped state before it can be deleted. Success means AWS accepted the request. */
export const makeDeleteResourceSnapshotJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      deleteResourceSnapshotJobOperation(),
    ),
  );

/** Allows you to remove an existing association between an Opportunity and related entities, such as a Partner Solution, Amazon Web Services product, or an Amazon Web Services Marketplace offer. This operation is the counterpart to AssociateOpportunity, and it provides flexibility to manage associations as business needs change. Success means AWS accepted the request. */
export const makeDisassociateOpportunity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      disassociateOpportunityOperation(),
    ),
  );

/** Retrieves a summary of an AWS Opportunity. This summary includes high-level details about the opportunity sourced from AWS, such as lifecycle information, customer details, and involvement type. It is useful for tracking updates on the AWS opportunity corresponding to an opportunity in the partner's account. */
export const makeGetAwsOpportunitySummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getAwsOpportunitySummaryOperation(),
    ),
  );

/** Use GetCustomerAccount to retrieve the details of a customer account, including the customer information that you provided, the enrichment status, and the enrichment information that AWS provides when the status is ENRICHED. */
export const makeGetCustomerAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getCustomerAccountOperation(),
    ),
  );

/** Use GetCustomerAccountBulkJob to retrieve the status and record counts of a bulk job. */
export const makeGetCustomerAccountBulkJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getCustomerAccountBulkJobOperation(),
    ),
  );

/** Use GetCustomerAccountBulkJobReportUrl to get a temporary URL for downloading the report of a bulk job, such as the list of records that failed. A report is available only after the job is COMPLETED or FAILED. For a job that is still running, the request fails with a ConflictException. */
export const makeGetCustomerAccountBulkJobReportUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getCustomerAccountBulkJobReportUrlOperation(),
    ),
  );

/** Use GetCustomerAccountStatistics to count your customer accounts and group them by fields such as industry, geography, or enrichment status. You can use the same filters as SearchCustomerAccounts. */
export const makeGetCustomerAccountStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getCustomerAccountStatisticsOperation(),
    ),
  );

/** Use this action to retrieve the engagement record for a given EngagementIdentifier. */
export const makeGetEngagement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(getEngagementOperation()),
  );

/** Retrieves the details of an engagement invitation shared by AWS with a partner. The information includes aspects such as customer, project details, and lifecycle information. To connect an engagement invitation with an opportunity, match the invitation’s Payload.Project.Title with opportunity Project.Title. */
export const makeGetEngagementInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getEngagementInvitationOperation(),
    ),
  );

/** Fetches the Opportunity record from Partner Central by a given Identifier. */
export const makeGetOpportunity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(getOpportunityOperation()),
  );

/** Gets the status of the failed-records report for a finished opportunity bulk job and, when the report is ready, a temporary URL to download it. */
export const makeGetOpportunityBulkJobReportUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getOpportunityBulkJobReportUrlOperation(),
    ),
  );

/** Retrieves the details and current status of a prospecting task previously started with StartProspectingFromEngagementTask to enable polling for completion and access to per-engagement processing results. */
export const makeGetProspectingFromEngagementTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getProspectingFromEngagementTaskOperation(),
    ),
  );

/** Use this action to retrieve a specific snapshot record. */
export const makeGetResourceSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getResourceSnapshotOperation(),
    ),
  );

/** Use this action to retrieves information about a specific resource snapshot job. */
export const makeGetResourceSnapshotJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getResourceSnapshotJobOperation(),
    ),
  );

/** Retrieves the currently set system settings, which include the IAM Role used for resource snapshot jobs. */
export const makeGetSellingSystemSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getSellingSystemSettingsOperation(),
    ),
  );

/** Use ListCustomerAccountBulkJobResults to list the outcome of each record in a bulk job. You can filter the results to records that succeeded or failed. A job that failed before it processed any records returns an empty list. This call returns one page. Use listCustomerAccountBulkJobResultsPages to read subsequent pages. */
export const makeListCustomerAccountBulkJobResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listCustomerAccountBulkJobResultsOperation(),
    ),
  );

/** Use ListCustomerAccountBulkJobs to list the bulk jobs in the specified catalog. You can filter the results by job identifier or status. This call returns one page. Use listCustomerAccountBulkJobsPages to read subsequent pages. */
export const makeListCustomerAccountBulkJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listCustomerAccountBulkJobsOperation(),
    ),
  );

/** Lists all in-progress, completed, or failed StartEngagementByAcceptingInvitationTask tasks that were initiated by the caller's account. This call returns one page. Use listEngagementByAcceptingInvitationTasksPages to read subsequent pages. */
export const makeListEngagementByAcceptingInvitationTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementByAcceptingInvitationTasksOperation(),
    ),
  );

/** Lists all in-progress, completed, or failed EngagementFromOpportunity tasks that were initiated by the caller's account. This call returns one page. Use listEngagementFromOpportunityTasksPages to read subsequent pages. */
export const makeListEngagementFromOpportunityTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementFromOpportunityTasksOperation(),
    ),
  );

/** Lists the active, fully curated AWS Partner Central engagement groups that are available to you in the specified catalog. An engagement group is a curated set of engagements that share common characteristics, such as customer geography, industry, or solution category. To retrieve the engagements in a group, pass the group Id to SearchEngagements as GroupId, and use NextToken to retrieve additional pages of groups. This call returns one page. Use listEngagementGroupsPages to read subsequent pages. */
export const makeListEngagementGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementGroupsOperation(),
    ),
  );

/** Retrieves a list of engagement invitations sent to the partner. This allows partners to view all pending or past engagement invitations, helping them track opportunities shared by AWS. This call returns one page. Use listEngagementInvitationsPages to read subsequent pages. */
export const makeListEngagementInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementInvitationsOperation(),
    ),
  );

/** Retrieves the details of member partners in an Engagement. This operation can only be invoked by members of the Engagement. The ListEngagementMembers operation allows you to fetch information about the members of a specific Engagement. This action is restricted to members of the Engagement being queried. This call returns one page. Use listEngagementMembersPages to read subsequent pages. */
export const makeListEngagementMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementMembersOperation(),
    ),
  );

/** Lists the associations between resources and engagements where the caller is a member and has at least one snapshot in the engagement. This call returns one page. Use listEngagementResourceAssociationsPages to read subsequent pages. */
export const makeListEngagementResourceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementResourceAssociationsOperation(),
    ),
  );

/** This action allows users to retrieve a list of Engagement records from Partner Central. This action can be used to manage and track various engagements across different stages of the partner selling process. This call returns one page. Use listEngagementsPages to read subsequent pages. */
export const makeListEngagements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(listEngagementsOperation()),
  );

/** This request accepts a list of filters that retrieve opportunity subsets as well as sort options. This feature is available to partners from Partner Central using the ListOpportunities API action. This call returns one page. Use listOpportunitiesPages to read subsequent pages. */
export const makeListOpportunities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listOpportunitiesOperation(),
    ),
  );

/** Lists the outcome of each record in an opportunity bulk job. You can filter the results by record status. This call returns one page. Use listOpportunityBulkJobResultsPages to read subsequent pages. */
export const makeListOpportunityBulkJobResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listOpportunityBulkJobResultsOperation(),
    ),
  );

/** Lists the opportunity bulk jobs in the specified catalog, newest first. You can filter the results by job identifier or status. This call returns one page. Use listOpportunityBulkJobsPages to read subsequent pages. */
export const makeListOpportunityBulkJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listOpportunityBulkJobsOperation(),
    ),
  );

/** Lists all in-progress, completed, or failed opportunity creation tasks from engagements that were initiated by the caller's account. This call returns one page. Use listOpportunityFromEngagementTasksPages to read subsequent pages. */
export const makeListOpportunityFromEngagementTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listOpportunityFromEngagementTasksOperation(),
    ),
  );

/** Lists all prospecting tasks initiated by the caller's account. Supports optional filters by task identifier, task name, or start time range. Results can be sorted using configurable options. The response is paginated. Use the NextToken value from each response to retrieve subsequent pages. This call returns one page. Use listProspectingFromEngagementTasksPages to read subsequent pages. */
export const makeListProspectingFromEngagementTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listProspectingFromEngagementTasksOperation(),
    ),
  );

/** Lists resource snapshot jobs owned by the customer. This operation supports various filtering scenarios, including listing all jobs owned by the caller, jobs for a specific engagement, jobs with a specific status, or any combination of these filters. This call returns one page. Use listResourceSnapshotJobsPages to read subsequent pages. */
export const makeListResourceSnapshotJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listResourceSnapshotJobsOperation(),
    ),
  );

/** Retrieves a list of resource view snapshots based on specified criteria. This operation supports various use cases, including: This call returns one page. Use listResourceSnapshotsPages to read subsequent pages. */
export const makeListResourceSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listResourceSnapshotsOperation(),
    ),
  );

/** Retrieves a list of Partner Solutions that the partner registered on Partner Central. This API is used to generate a list of solutions that an end user selects from for association with an opportunity. This call returns one page. Use listSolutionsPages to read subsequent pages. */
export const makeListSolutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(listSolutionsOperation()),
  );

/** Returns a list of tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listTagsForResourceOperation(),
    ),
  );

/** Updates the currently set system settings, which include the IAM Role used for resource snapshot jobs. */
export const makePutSellingSystemSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      putSellingSystemSettingsOperation(),
    ),
  );

/** This action rejects an EngagementInvitation that AWS shared. Rejecting an invitation indicates that the partner doesn't want to pursue the opportunity, and all related data will become inaccessible thereafter. Success means AWS accepted the request. */
export const makeRejectEngagementInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      rejectEngagementInvitationOperation(),
    ),
  );

/** Use SearchCustomerAccounts to find customer accounts in the specified catalog. You can filter the results by fields such as enrichment status, industry, geography, and creation date, and sort them by company name, date, or score. This call returns one page. Use searchCustomerAccountsPages to read subsequent pages. */
export const makeSearchCustomerAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      searchCustomerAccountsOperation(),
    ),
  );

/** Searches the engagements in AWS Partner Central that match your criteria, such as customer industry or geography. You can combine a free-text Keyword, a structured Filter tree, an engagement group (GroupId), and Sort options, and each search criterion that you specify narrows the results. Results are paginated, so use NextToken to retrieve additional results. This call returns one page. Use searchEngagementsPages to read subsequent pages. */
export const makeSearchEngagements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      searchEngagementsOperation(),
    ),
  );

/** The SearchOpportunities operation in the AWS Partner Central Selling API searches and filters the opportunities available to you in AWS Partner Central. This call returns one page. Use searchOpportunitiesPages to read subsequent pages. */
export const makeSearchOpportunities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      searchOpportunitiesOperation(),
    ),
  );

/** Use StartCustomerAccountBulkJob to create many customer accounts from a single file. The job starts processing as soon as it is created. */
export const makeStartCustomerAccountBulkJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startCustomerAccountBulkJobOperation(),
    ),
  );

/** This action starts the engagement by accepting an EngagementInvitation. The task is asynchronous and involves the following steps: accepting the invitation, creating an opportunity in the partner’s account from the AWS opportunity, and copying details for tracking. When completed, an Opportunity Created event is generated, indicating that the opportunity has been successfully created in the partner's account. */
export const makeStartEngagementByAcceptingInvitationTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startEngagementByAcceptingInvitationTaskOperation(),
    ),
  );

/** Similar to StartEngagementByAcceptingInvitationTask, this action is asynchronous and performs multiple steps before completion. This action orchestrates a comprehensive workflow that combines multiple API operations into a single task to create and initiate an engagement from an existing opportunity. It automatically executes a sequence of operations including GetOpportunity, CreateEngagement (if it doesn't exist), CreateResourceSnapshot, CreateResourceSnapshotJob, CreateEngagementInvitation (if not already invited/accepted), and SubmitOpportunity. */
export const makeStartEngagementFromOpportunityTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startEngagementFromOpportunityTaskOperation(),
    ),
  );

/** The StartOpportunityBulkJob operation creates or updates many opportunities in AWS Partner Central (Partner Central) from a single CSV file. The column headers in the file determine whether the job creates or updates opportunities. */
export const makeStartOpportunityBulkJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startOpportunityBulkJobOperation(),
    ),
  );

/** This action creates an opportunity from an existing engagement context. The task is asynchronous and orchestrates the process of converting engagement contextual information into a structured opportunity record within the partner's account. */
export const makeStartOpportunityFromEngagementTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startOpportunityFromEngagementTaskOperation(),
    ),
  );

/** Starts a task to convert one or more engagement contexts into new prospecting leads. The task runs asynchronously. To poll for status, use GetProspectingFromEngagementTask, or use ListProspectingFromEngagementTasks to monitor multiple tasks. */
export const makeStartProspectingFromEngagementTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startProspectingFromEngagementTaskOperation(),
    ),
  );

/** Starts a resource snapshot job that has been previously created. Success means AWS accepted the request. */
export const makeStartResourceSnapshotJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startResourceSnapshotJobOperation(),
    ),
  );

/** Stops a resource snapshot job. The job must be started prior to being stopped. Success means AWS accepted the request. */
export const makeStopResourceSnapshotJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      stopResourceSnapshotJobOperation(),
    ),
  );

/** Use this action to submit an Opportunity that was previously created by partner for AWS review. After you perform this action, the Opportunity becomes non-editable until it is reviewed by AWS and has LifeCycle.ReviewStatus as either Approved or Action Required. Success means AWS accepted the request. */
export const makeSubmitOpportunity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      submitOpportunityOperation(),
    ),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(tagResourceOperation()),
  );

/** Removes a tag or tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(untagResourceOperation()),
  );

/** Use UpdateCustomerAccount to replace the customer information on an existing customer account. AWS matches the account again with the updated information. */
export const makeUpdateCustomerAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      updateCustomerAccountOperation(),
    ),
  );

/** Updates the context information for an existing engagement with new or modified data. */
export const makeUpdateEngagementContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      updateEngagementContextOperation(),
    ),
  );

/** Updates the Opportunity record identified by a given Identifier. This operation allows you to modify the details of an existing opportunity to reflect the latest information and progress. Use this action to keep the opportunity record up-to-date and accurate. */
export const makeUpdateOpportunity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      updateOpportunityOperation(),
    ),
  );

/** The makePartnerCentralSellingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralSellingClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(partnerCentralSellingService);
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralSellingService,
    );
    const listCustomerAccountBulkJobResultsOperationDefinition =
      listCustomerAccountBulkJobResultsOperation();
    const listCustomerAccountBulkJobsOperationDefinition =
      listCustomerAccountBulkJobsOperation();
    const listEngagementByAcceptingInvitationTasksOperationDefinition =
      listEngagementByAcceptingInvitationTasksOperation();
    const listEngagementFromOpportunityTasksOperationDefinition =
      listEngagementFromOpportunityTasksOperation();
    const listEngagementGroupsOperationDefinition =
      listEngagementGroupsOperation();
    const listEngagementInvitationsOperationDefinition =
      listEngagementInvitationsOperation();
    const listEngagementMembersOperationDefinition =
      listEngagementMembersOperation();
    const listEngagementResourceAssociationsOperationDefinition =
      listEngagementResourceAssociationsOperation();
    const listEngagementsOperationDefinition = listEngagementsOperation();
    const listOpportunitiesOperationDefinition = listOpportunitiesOperation();
    const listOpportunityBulkJobResultsOperationDefinition =
      listOpportunityBulkJobResultsOperation();
    const listOpportunityBulkJobsOperationDefinition =
      listOpportunityBulkJobsOperation();
    const listOpportunityFromEngagementTasksOperationDefinition =
      listOpportunityFromEngagementTasksOperation();
    const listProspectingFromEngagementTasksOperationDefinition =
      listProspectingFromEngagementTasksOperation();
    const listResourceSnapshotJobsOperationDefinition =
      listResourceSnapshotJobsOperation();
    const listResourceSnapshotsOperationDefinition =
      listResourceSnapshotsOperation();
    const listSolutionsOperationDefinition = listSolutionsOperation();
    const searchCustomerAccountsOperationDefinition =
      searchCustomerAccountsOperation();
    const searchEngagementsOperationDefinition = searchEngagementsOperation();
    const searchOpportunitiesOperationDefinition =
      searchOpportunitiesOperation();
    return {
      /** Use the AcceptEngagementInvitation action to accept an engagement invitation shared by AWS. Accepting the invitation indicates your willingness to participate in the engagement, granting you access to all engagement-related data. Success means AWS accepted the request. */
      acceptEngagementInvitation: bindOperation(
        acceptEngagementInvitationOperation(),
      ),
      /** Enables you to reassign an existing Opportunity to another user within your Partner Central account. The specified user receives the opportunity, and it appears on their Partner Central dashboard, allowing them to take necessary actions or proceed with the opportunity. Success means AWS accepted the request. */
      assignOpportunity: bindOperation(assignOpportunityOperation()),
      /** Enables you to create a formal association between an Opportunity and various related entities, enriching the context and details of the opportunity for better collaboration and decision making. You can associate an opportunity with the following entity types: Success means AWS accepted the request. */
      associateOpportunity: bindOperation(associateOpportunityOperation()),
      /** Use CreateCustomerAccount to map a customer account from your records to an AWS customer. Provide details about the customer, such as the company name and website. AWS then matches the account to a customer and adds enrichment information about it. */
      createCustomerAccount: bindOperation(createCustomerAccountOperation()),
      /** The CreateEngagement action allows you to create an Engagement, which serves as a collaborative space between different parties such as AWS Partners and AWS Sellers. This action automatically adds the caller's AWS account as an active member of the newly created Engagement. */
      createEngagement: bindOperation(createEngagementOperation()),
      /** Creates a new context within an existing engagement. This action allows you to add contextual information such as customer projects or documents to an engagement, providing additional details that help facilitate collaboration between engagement members. */
      createEngagementContext: bindOperation(
        createEngagementContextOperation(),
      ),
      /** This action creates an invitation from a sender to a single receiver to join an engagement. */
      createEngagementInvitation: bindOperation(
        createEngagementInvitationOperation(),
      ),
      /** Creates an Opportunity record in Partner Central. Use this operation to create a potential business opportunity for submission to Amazon Web Services. Creating an opportunity sets Lifecycle.ReviewStatus to Pending Submission. */
      createOpportunity: bindOperation(createOpportunityOperation()),
      /** This action allows you to create an immutable snapshot of a specific resource, such as an opportunity, within the context of an engagement. The snapshot captures a subset of the resource's data based on the schema defined by the provided template. */
      createResourceSnapshot: bindOperation(createResourceSnapshotOperation()),
      /** Use this action to create a job to generate a snapshot of the specified resource within an engagement. It initiates an asynchronous process to create a resource snapshot. The job creates a new snapshot only if the resource state has changed, adhering to the same access control and immutability rules as direct snapshot creation. */
      createResourceSnapshotJob: bindOperation(
        createResourceSnapshotJobOperation(),
      ),
      /** Use DeleteCustomerAccount to delete a customer account. This operation is idempotent. Deleting a customer account that was already deleted succeeds. Success means AWS accepted the request. */
      deleteCustomerAccount: bindOperation(deleteCustomerAccountOperation()),
      /** Use this action to deletes a previously created resource snapshot job. The job must be in a stopped state before it can be deleted. Success means AWS accepted the request. */
      deleteResourceSnapshotJob: bindOperation(
        deleteResourceSnapshotJobOperation(),
      ),
      /** Allows you to remove an existing association between an Opportunity and related entities, such as a Partner Solution, Amazon Web Services product, or an Amazon Web Services Marketplace offer. This operation is the counterpart to AssociateOpportunity, and it provides flexibility to manage associations as business needs change. Success means AWS accepted the request. */
      disassociateOpportunity: bindOperation(
        disassociateOpportunityOperation(),
      ),
      /** Retrieves a summary of an AWS Opportunity. This summary includes high-level details about the opportunity sourced from AWS, such as lifecycle information, customer details, and involvement type. It is useful for tracking updates on the AWS opportunity corresponding to an opportunity in the partner's account. */
      getAwsOpportunitySummary: bindOperation(
        getAwsOpportunitySummaryOperation(),
      ),
      /** Use GetCustomerAccount to retrieve the details of a customer account, including the customer information that you provided, the enrichment status, and the enrichment information that AWS provides when the status is ENRICHED. */
      getCustomerAccount: bindOperation(getCustomerAccountOperation()),
      /** Use GetCustomerAccountBulkJob to retrieve the status and record counts of a bulk job. */
      getCustomerAccountBulkJob: bindOperation(
        getCustomerAccountBulkJobOperation(),
      ),
      /** Use GetCustomerAccountBulkJobReportUrl to get a temporary URL for downloading the report of a bulk job, such as the list of records that failed. A report is available only after the job is COMPLETED or FAILED. For a job that is still running, the request fails with a ConflictException. */
      getCustomerAccountBulkJobReportUrl: bindOperation(
        getCustomerAccountBulkJobReportUrlOperation(),
      ),
      /** Use GetCustomerAccountStatistics to count your customer accounts and group them by fields such as industry, geography, or enrichment status. You can use the same filters as SearchCustomerAccounts. */
      getCustomerAccountStatistics: bindOperation(
        getCustomerAccountStatisticsOperation(),
      ),
      /** Use this action to retrieve the engagement record for a given EngagementIdentifier. */
      getEngagement: bindOperation(getEngagementOperation()),
      /** Retrieves the details of an engagement invitation shared by AWS with a partner. The information includes aspects such as customer, project details, and lifecycle information. To connect an engagement invitation with an opportunity, match the invitation’s Payload.Project.Title with opportunity Project.Title. */
      getEngagementInvitation: bindOperation(
        getEngagementInvitationOperation(),
      ),
      /** Fetches the Opportunity record from Partner Central by a given Identifier. */
      getOpportunity: bindOperation(getOpportunityOperation()),
      /** Gets the status of the failed-records report for a finished opportunity bulk job and, when the report is ready, a temporary URL to download it. */
      getOpportunityBulkJobReportUrl: bindOperation(
        getOpportunityBulkJobReportUrlOperation(),
      ),
      /** Retrieves the details and current status of a prospecting task previously started with StartProspectingFromEngagementTask to enable polling for completion and access to per-engagement processing results. */
      getProspectingFromEngagementTask: bindOperation(
        getProspectingFromEngagementTaskOperation(),
      ),
      /** Use this action to retrieve a specific snapshot record. */
      getResourceSnapshot: bindOperation(getResourceSnapshotOperation()),
      /** Use this action to retrieves information about a specific resource snapshot job. */
      getResourceSnapshotJob: bindOperation(getResourceSnapshotJobOperation()),
      /** Retrieves the currently set system settings, which include the IAM Role used for resource snapshot jobs. */
      getSellingSystemSettings: bindOperation(
        getSellingSystemSettingsOperation(),
      ),
      /** Use ListCustomerAccountBulkJobResults to list the outcome of each record in a bulk job. You can filter the results to records that succeeded or failed. A job that failed before it processed any records returns an empty list. This call returns one page. Use listCustomerAccountBulkJobResultsPages to read subsequent pages. */
      listCustomerAccountBulkJobResults: bindOperation(
        listCustomerAccountBulkJobResultsOperationDefinition,
      ),
      /** Use ListCustomerAccountBulkJobs to list the bulk jobs in the specified catalog. You can filter the results by job identifier or status. This call returns one page. Use listCustomerAccountBulkJobsPages to read subsequent pages. */
      listCustomerAccountBulkJobs: bindOperation(
        listCustomerAccountBulkJobsOperationDefinition,
      ),
      /** Lists all in-progress, completed, or failed StartEngagementByAcceptingInvitationTask tasks that were initiated by the caller's account. This call returns one page. Use listEngagementByAcceptingInvitationTasksPages to read subsequent pages. */
      listEngagementByAcceptingInvitationTasks: bindOperation(
        listEngagementByAcceptingInvitationTasksOperationDefinition,
      ),
      /** Lists all in-progress, completed, or failed EngagementFromOpportunity tasks that were initiated by the caller's account. This call returns one page. Use listEngagementFromOpportunityTasksPages to read subsequent pages. */
      listEngagementFromOpportunityTasks: bindOperation(
        listEngagementFromOpportunityTasksOperationDefinition,
      ),
      /** Lists the active, fully curated AWS Partner Central engagement groups that are available to you in the specified catalog. An engagement group is a curated set of engagements that share common characteristics, such as customer geography, industry, or solution category. To retrieve the engagements in a group, pass the group Id to SearchEngagements as GroupId, and use NextToken to retrieve additional pages of groups. This call returns one page. Use listEngagementGroupsPages to read subsequent pages. */
      listEngagementGroups: bindOperation(
        listEngagementGroupsOperationDefinition,
      ),
      /** Retrieves a list of engagement invitations sent to the partner. This allows partners to view all pending or past engagement invitations, helping them track opportunities shared by AWS. This call returns one page. Use listEngagementInvitationsPages to read subsequent pages. */
      listEngagementInvitations: bindOperation(
        listEngagementInvitationsOperationDefinition,
      ),
      /** Retrieves the details of member partners in an Engagement. This operation can only be invoked by members of the Engagement. The ListEngagementMembers operation allows you to fetch information about the members of a specific Engagement. This action is restricted to members of the Engagement being queried. This call returns one page. Use listEngagementMembersPages to read subsequent pages. */
      listEngagementMembers: bindOperation(
        listEngagementMembersOperationDefinition,
      ),
      /** Lists the associations between resources and engagements where the caller is a member and has at least one snapshot in the engagement. This call returns one page. Use listEngagementResourceAssociationsPages to read subsequent pages. */
      listEngagementResourceAssociations: bindOperation(
        listEngagementResourceAssociationsOperationDefinition,
      ),
      /** This action allows users to retrieve a list of Engagement records from Partner Central. This action can be used to manage and track various engagements across different stages of the partner selling process. This call returns one page. Use listEngagementsPages to read subsequent pages. */
      listEngagements: bindOperation(listEngagementsOperationDefinition),
      /** This request accepts a list of filters that retrieve opportunity subsets as well as sort options. This feature is available to partners from Partner Central using the ListOpportunities API action. This call returns one page. Use listOpportunitiesPages to read subsequent pages. */
      listOpportunities: bindOperation(listOpportunitiesOperationDefinition),
      /** Lists the outcome of each record in an opportunity bulk job. You can filter the results by record status. This call returns one page. Use listOpportunityBulkJobResultsPages to read subsequent pages. */
      listOpportunityBulkJobResults: bindOperation(
        listOpportunityBulkJobResultsOperationDefinition,
      ),
      /** Lists the opportunity bulk jobs in the specified catalog, newest first. You can filter the results by job identifier or status. This call returns one page. Use listOpportunityBulkJobsPages to read subsequent pages. */
      listOpportunityBulkJobs: bindOperation(
        listOpportunityBulkJobsOperationDefinition,
      ),
      /** Lists all in-progress, completed, or failed opportunity creation tasks from engagements that were initiated by the caller's account. This call returns one page. Use listOpportunityFromEngagementTasksPages to read subsequent pages. */
      listOpportunityFromEngagementTasks: bindOperation(
        listOpportunityFromEngagementTasksOperationDefinition,
      ),
      /** Lists all prospecting tasks initiated by the caller's account. Supports optional filters by task identifier, task name, or start time range. Results can be sorted using configurable options. The response is paginated. Use the NextToken value from each response to retrieve subsequent pages. This call returns one page. Use listProspectingFromEngagementTasksPages to read subsequent pages. */
      listProspectingFromEngagementTasks: bindOperation(
        listProspectingFromEngagementTasksOperationDefinition,
      ),
      /** Lists resource snapshot jobs owned by the customer. This operation supports various filtering scenarios, including listing all jobs owned by the caller, jobs for a specific engagement, jobs with a specific status, or any combination of these filters. This call returns one page. Use listResourceSnapshotJobsPages to read subsequent pages. */
      listResourceSnapshotJobs: bindOperation(
        listResourceSnapshotJobsOperationDefinition,
      ),
      /** Retrieves a list of resource view snapshots based on specified criteria. This operation supports various use cases, including: This call returns one page. Use listResourceSnapshotsPages to read subsequent pages. */
      listResourceSnapshots: bindOperation(
        listResourceSnapshotsOperationDefinition,
      ),
      /** Retrieves a list of Partner Solutions that the partner registered on Partner Central. This API is used to generate a list of solutions that an end user selects from for association with an opportunity. This call returns one page. Use listSolutionsPages to read subsequent pages. */
      listSolutions: bindOperation(listSolutionsOperationDefinition),
      /** Returns a list of tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Updates the currently set system settings, which include the IAM Role used for resource snapshot jobs. */
      putSellingSystemSettings: bindOperation(
        putSellingSystemSettingsOperation(),
      ),
      /** This action rejects an EngagementInvitation that AWS shared. Rejecting an invitation indicates that the partner doesn't want to pursue the opportunity, and all related data will become inaccessible thereafter. Success means AWS accepted the request. */
      rejectEngagementInvitation: bindOperation(
        rejectEngagementInvitationOperation(),
      ),
      /** Use SearchCustomerAccounts to find customer accounts in the specified catalog. You can filter the results by fields such as enrichment status, industry, geography, and creation date, and sort them by company name, date, or score. This call returns one page. Use searchCustomerAccountsPages to read subsequent pages. */
      searchCustomerAccounts: bindOperation(
        searchCustomerAccountsOperationDefinition,
      ),
      /** Searches the engagements in AWS Partner Central that match your criteria, such as customer industry or geography. You can combine a free-text Keyword, a structured Filter tree, an engagement group (GroupId), and Sort options, and each search criterion that you specify narrows the results. Results are paginated, so use NextToken to retrieve additional results. This call returns one page. Use searchEngagementsPages to read subsequent pages. */
      searchEngagements: bindOperation(searchEngagementsOperationDefinition),
      /** The SearchOpportunities operation in the AWS Partner Central Selling API searches and filters the opportunities available to you in AWS Partner Central. This call returns one page. Use searchOpportunitiesPages to read subsequent pages. */
      searchOpportunities: bindOperation(
        searchOpportunitiesOperationDefinition,
      ),
      /** Use StartCustomerAccountBulkJob to create many customer accounts from a single file. The job starts processing as soon as it is created. */
      startCustomerAccountBulkJob: bindOperation(
        startCustomerAccountBulkJobOperation(),
      ),
      /** This action starts the engagement by accepting an EngagementInvitation. The task is asynchronous and involves the following steps: accepting the invitation, creating an opportunity in the partner’s account from the AWS opportunity, and copying details for tracking. When completed, an Opportunity Created event is generated, indicating that the opportunity has been successfully created in the partner's account. */
      startEngagementByAcceptingInvitationTask: bindOperation(
        startEngagementByAcceptingInvitationTaskOperation(),
      ),
      /** Similar to StartEngagementByAcceptingInvitationTask, this action is asynchronous and performs multiple steps before completion. This action orchestrates a comprehensive workflow that combines multiple API operations into a single task to create and initiate an engagement from an existing opportunity. It automatically executes a sequence of operations including GetOpportunity, CreateEngagement (if it doesn't exist), CreateResourceSnapshot, CreateResourceSnapshotJob, CreateEngagementInvitation (if not already invited/accepted), and SubmitOpportunity. */
      startEngagementFromOpportunityTask: bindOperation(
        startEngagementFromOpportunityTaskOperation(),
      ),
      /** The StartOpportunityBulkJob operation creates or updates many opportunities in AWS Partner Central (Partner Central) from a single CSV file. The column headers in the file determine whether the job creates or updates opportunities. */
      startOpportunityBulkJob: bindOperation(
        startOpportunityBulkJobOperation(),
      ),
      /** This action creates an opportunity from an existing engagement context. The task is asynchronous and orchestrates the process of converting engagement contextual information into a structured opportunity record within the partner's account. */
      startOpportunityFromEngagementTask: bindOperation(
        startOpportunityFromEngagementTaskOperation(),
      ),
      /** Starts a task to convert one or more engagement contexts into new prospecting leads. The task runs asynchronously. To poll for status, use GetProspectingFromEngagementTask, or use ListProspectingFromEngagementTasks to monitor multiple tasks. */
      startProspectingFromEngagementTask: bindOperation(
        startProspectingFromEngagementTaskOperation(),
      ),
      /** Starts a resource snapshot job that has been previously created. Success means AWS accepted the request. */
      startResourceSnapshotJob: bindOperation(
        startResourceSnapshotJobOperation(),
      ),
      /** Stops a resource snapshot job. The job must be started prior to being stopped. Success means AWS accepted the request. */
      stopResourceSnapshotJob: bindOperation(
        stopResourceSnapshotJobOperation(),
      ),
      /** Use this action to submit an Opportunity that was previously created by partner for AWS review. After you perform this action, the Opportunity becomes non-editable until it is reviewed by AWS and has LifeCycle.ReviewStatus as either Approved or Action Required. Success means AWS accepted the request. */
      submitOpportunity: bindOperation(submitOpportunityOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag or tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Use UpdateCustomerAccount to replace the customer information on an existing customer account. AWS matches the account again with the updated information. */
      updateCustomerAccount: bindOperation(updateCustomerAccountOperation()),
      /** Updates the context information for an existing engagement with new or modified data. */
      updateEngagementContext: bindOperation(
        updateEngagementContextOperation(),
      ),
      /** Updates the Opportunity record identified by a given Identifier. This operation allows you to modify the details of an existing opportunity to reflect the latest information and progress. Use this action to keep the opportunity record up-to-date and accurate. */
      updateOpportunity: bindOperation(updateOpportunityOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomerAccountBulkJobResultsPages: bindOperationPages(
        listCustomerAccountBulkJobResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomerAccountBulkJobsPages: bindOperationPages(
        listCustomerAccountBulkJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementByAcceptingInvitationTasksPages: bindOperationPages(
        listEngagementByAcceptingInvitationTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementFromOpportunityTasksPages: bindOperationPages(
        listEngagementFromOpportunityTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementGroupsPages: bindOperationPages(
        listEngagementGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementInvitationsPages: bindOperationPages(
        listEngagementInvitationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementMembersPages: bindOperationPages(
        listEngagementMembersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementResourceAssociationsPages: bindOperationPages(
        listEngagementResourceAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementsPages: bindOperationPages(
        listEngagementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOpportunitiesPages: bindOperationPages(
        listOpportunitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOpportunityBulkJobResultsPages: bindOperationPages(
        listOpportunityBulkJobResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOpportunityBulkJobsPages: bindOperationPages(
        listOpportunityBulkJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOpportunityFromEngagementTasksPages: bindOperationPages(
        listOpportunityFromEngagementTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProspectingFromEngagementTasksPages: bindOperationPages(
        listProspectingFromEngagementTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceSnapshotJobsPages: bindOperationPages(
        listResourceSnapshotJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceSnapshotsPages: bindOperationPages(
        listResourceSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSolutionsPages: bindOperationPages(listSolutionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchCustomerAccountsPages: bindOperationPages(
        searchCustomerAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchEngagementsPages: bindOperationPages(
        searchEngagementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchOpportunitiesPages: bindOperationPages(
        searchOpportunitiesOperationDefinition,
      ),
    };
  },
);
