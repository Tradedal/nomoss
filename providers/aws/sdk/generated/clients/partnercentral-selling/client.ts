import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptEngagementInvitationRequest as Schemas_AcceptEngagementInvitationRequest,
  AccessDeniedException as Schemas_AccessDeniedException,
  AssignOpportunityRequest as Schemas_AssignOpportunityRequest,
  AssociateOpportunityRequest as Schemas_AssociateOpportunityRequest,
  ConflictException as Schemas_ConflictException,
  CreateEngagementContextRequest as Schemas_CreateEngagementContextRequest,
  CreateEngagementContextResponse as Schemas_CreateEngagementContextResponse,
  CreateEngagementInvitationRequest as Schemas_CreateEngagementInvitationRequest,
  CreateEngagementInvitationResponse as Schemas_CreateEngagementInvitationResponse,
  CreateEngagementRequest as Schemas_CreateEngagementRequest,
  CreateEngagementResponse as Schemas_CreateEngagementResponse,
  CreateOpportunityRequest as Schemas_CreateOpportunityRequest,
  CreateOpportunityResponse as Schemas_CreateOpportunityResponse,
  CreateResourceSnapshotJobRequest as Schemas_CreateResourceSnapshotJobRequest,
  CreateResourceSnapshotJobResponse as Schemas_CreateResourceSnapshotJobResponse,
  CreateResourceSnapshotRequest as Schemas_CreateResourceSnapshotRequest,
  CreateResourceSnapshotResponse as Schemas_CreateResourceSnapshotResponse,
  DeleteResourceSnapshotJobRequest as Schemas_DeleteResourceSnapshotJobRequest,
  DisassociateOpportunityRequest as Schemas_DisassociateOpportunityRequest,
  GetAwsOpportunitySummaryRequest as Schemas_GetAwsOpportunitySummaryRequest,
  GetAwsOpportunitySummaryResponse as Schemas_GetAwsOpportunitySummaryResponse,
  GetEngagementInvitationRequest as Schemas_GetEngagementInvitationRequest,
  GetEngagementInvitationResponse as Schemas_GetEngagementInvitationResponse,
  GetEngagementRequest as Schemas_GetEngagementRequest,
  GetEngagementResponse as Schemas_GetEngagementResponse,
  GetOpportunityRequest as Schemas_GetOpportunityRequest,
  GetOpportunityResponse as Schemas_GetOpportunityResponse,
  GetProspectingFromEngagementTaskRequest as Schemas_GetProspectingFromEngagementTaskRequest,
  GetProspectingFromEngagementTaskResponse as Schemas_GetProspectingFromEngagementTaskResponse,
  GetResourceSnapshotJobRequest as Schemas_GetResourceSnapshotJobRequest,
  GetResourceSnapshotJobResponse as Schemas_GetResourceSnapshotJobResponse,
  GetResourceSnapshotRequest as Schemas_GetResourceSnapshotRequest,
  GetResourceSnapshotResponse as Schemas_GetResourceSnapshotResponse,
  GetSellingSystemSettingsRequest as Schemas_GetSellingSystemSettingsRequest,
  GetSellingSystemSettingsResponse as Schemas_GetSellingSystemSettingsResponse,
  InternalServerException as Schemas_InternalServerException,
  ListEngagementByAcceptingInvitationTasksRequest as Schemas_ListEngagementByAcceptingInvitationTasksRequest,
  ListEngagementByAcceptingInvitationTasksResponse as Schemas_ListEngagementByAcceptingInvitationTasksResponse,
  ListEngagementFromOpportunityTasksRequest as Schemas_ListEngagementFromOpportunityTasksRequest,
  ListEngagementFromOpportunityTasksResponse as Schemas_ListEngagementFromOpportunityTasksResponse,
  ListEngagementInvitationsRequest as Schemas_ListEngagementInvitationsRequest,
  ListEngagementInvitationsResponse as Schemas_ListEngagementInvitationsResponse,
  ListEngagementMembersRequest as Schemas_ListEngagementMembersRequest,
  ListEngagementMembersResponse as Schemas_ListEngagementMembersResponse,
  ListEngagementResourceAssociationsRequest as Schemas_ListEngagementResourceAssociationsRequest,
  ListEngagementResourceAssociationsResponse as Schemas_ListEngagementResourceAssociationsResponse,
  ListEngagementsRequest as Schemas_ListEngagementsRequest,
  ListEngagementsResponse as Schemas_ListEngagementsResponse,
  ListOpportunitiesRequest as Schemas_ListOpportunitiesRequest,
  ListOpportunitiesResponse as Schemas_ListOpportunitiesResponse,
  ListOpportunityFromEngagementTasksRequest as Schemas_ListOpportunityFromEngagementTasksRequest,
  ListOpportunityFromEngagementTasksResponse as Schemas_ListOpportunityFromEngagementTasksResponse,
  ListProspectingFromEngagementTasksRequest as Schemas_ListProspectingFromEngagementTasksRequest,
  ListProspectingFromEngagementTasksResponse as Schemas_ListProspectingFromEngagementTasksResponse,
  ListResourceSnapshotJobsRequest as Schemas_ListResourceSnapshotJobsRequest,
  ListResourceSnapshotJobsResponse as Schemas_ListResourceSnapshotJobsResponse,
  ListResourceSnapshotsRequest as Schemas_ListResourceSnapshotsRequest,
  ListResourceSnapshotsResponse as Schemas_ListResourceSnapshotsResponse,
  ListSolutionsRequest as Schemas_ListSolutionsRequest,
  ListSolutionsResponse as Schemas_ListSolutionsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  PutSellingSystemSettingsRequest as Schemas_PutSellingSystemSettingsRequest,
  PutSellingSystemSettingsResponse as Schemas_PutSellingSystemSettingsResponse,
  RejectEngagementInvitationRequest as Schemas_RejectEngagementInvitationRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartEngagementByAcceptingInvitationTaskRequest as Schemas_StartEngagementByAcceptingInvitationTaskRequest,
  StartEngagementByAcceptingInvitationTaskResponse as Schemas_StartEngagementByAcceptingInvitationTaskResponse,
  StartEngagementFromOpportunityTaskRequest as Schemas_StartEngagementFromOpportunityTaskRequest,
  StartEngagementFromOpportunityTaskResponse as Schemas_StartEngagementFromOpportunityTaskResponse,
  StartOpportunityFromEngagementTaskRequest as Schemas_StartOpportunityFromEngagementTaskRequest,
  StartOpportunityFromEngagementTaskResponse as Schemas_StartOpportunityFromEngagementTaskResponse,
  StartProspectingFromEngagementTaskRequest as Schemas_StartProspectingFromEngagementTaskRequest,
  StartProspectingFromEngagementTaskResponse as Schemas_StartProspectingFromEngagementTaskResponse,
  StartResourceSnapshotJobRequest as Schemas_StartResourceSnapshotJobRequest,
  StopResourceSnapshotJobRequest as Schemas_StopResourceSnapshotJobRequest,
  SubmitOpportunityRequest as Schemas_SubmitOpportunityRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateEngagementContextRequest as Schemas_UpdateEngagementContextRequest,
  UpdateEngagementContextResponse as Schemas_UpdateEngagementContextResponse,
  UpdateOpportunityRequest as Schemas_UpdateOpportunityRequest,
  UpdateOpportunityResponse as Schemas_UpdateOpportunityResponse,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_ValidationException,
};

const partnerCentralSellingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const partnerCentralSellingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const partnerCentralSellingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const partnerCentralSellingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const partnerCentralSellingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const partnerCentralSellingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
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
      payload: Schemas_AcceptEngagementInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AcceptEngagementInvitationRequest,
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
      payload: Schemas_AssignOpportunityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssignOpportunityRequest,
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
      payload: Schemas_AssociateOpportunityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateOpportunityRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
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
      payload: Schemas_CreateEngagementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEngagementRequest,
    output: Schemas_CreateEngagementResponse,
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
      payload: Schemas_CreateEngagementContextRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEngagementContextRequest,
    output: Schemas_CreateEngagementContextResponse,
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
      payload: Schemas_CreateEngagementInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEngagementInvitationRequest,
    output: Schemas_CreateEngagementInvitationResponse,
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
      payload: Schemas_CreateOpportunityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateOpportunityRequest,
    output: Schemas_CreateOpportunityResponse,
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
      payload: Schemas_CreateResourceSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateResourceSnapshotRequest,
    output: Schemas_CreateResourceSnapshotResponse,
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
      payload: Schemas_CreateResourceSnapshotJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateResourceSnapshotJobRequest,
    output: Schemas_CreateResourceSnapshotJobResponse,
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
      payload: Schemas_DeleteResourceSnapshotJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteResourceSnapshotJobRequest,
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
      payload: Schemas_DisassociateOpportunityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateOpportunityRequest,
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
      payload: Schemas_GetAwsOpportunitySummaryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAwsOpportunitySummaryRequest,
    output: Schemas_GetAwsOpportunitySummaryResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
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
      payload: Schemas_GetEngagementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEngagementRequest,
    output: Schemas_GetEngagementResponse,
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
      payload: Schemas_GetEngagementInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEngagementInvitationRequest,
    output: Schemas_GetEngagementInvitationResponse,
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
      payload: Schemas_GetOpportunityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetOpportunityRequest,
    output: Schemas_GetOpportunityResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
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
      payload: Schemas_GetProspectingFromEngagementTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetProspectingFromEngagementTaskRequest,
    output: Schemas_GetProspectingFromEngagementTaskResponse,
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
      payload: Schemas_GetResourceSnapshotRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetResourceSnapshotRequest,
    output: Schemas_GetResourceSnapshotResponse,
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
      payload: Schemas_GetResourceSnapshotJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetResourceSnapshotJobRequest,
    output: Schemas_GetResourceSnapshotJobResponse,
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
      payload: Schemas_GetSellingSystemSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetSellingSystemSettingsRequest,
    output: Schemas_GetSellingSystemSettingsResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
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
      payload: Schemas_ListEngagementByAcceptingInvitationTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEngagementByAcceptingInvitationTasksRequest,
    output: Schemas_ListEngagementByAcceptingInvitationTasksResponse,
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
      payload: Schemas_ListEngagementFromOpportunityTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEngagementFromOpportunityTasksRequest,
    output: Schemas_ListEngagementFromOpportunityTasksResponse,
    errors: [
      partnerCentralSellingErrorValidationException,
      partnerCentralSellingErrorAccessDeniedException,
      partnerCentralSellingErrorResourceNotFoundException,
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
      payload: Schemas_ListEngagementInvitationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEngagementInvitationsRequest,
    output: Schemas_ListEngagementInvitationsResponse,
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
      payload: Schemas_ListEngagementMembersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEngagementMembersRequest,
    output: Schemas_ListEngagementMembersResponse,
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
      payload: Schemas_ListEngagementResourceAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEngagementResourceAssociationsRequest,
    output: Schemas_ListEngagementResourceAssociationsResponse,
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
      payload: Schemas_ListEngagementsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListEngagementsRequest,
    output: Schemas_ListEngagementsResponse,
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
      payload: Schemas_ListOpportunitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListOpportunitiesRequest,
    output: Schemas_ListOpportunitiesResponse,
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
      payload: Schemas_ListOpportunityFromEngagementTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListOpportunityFromEngagementTasksRequest,
    output: Schemas_ListOpportunityFromEngagementTasksResponse,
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
      payload: Schemas_ListProspectingFromEngagementTasksRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListProspectingFromEngagementTasksRequest,
    output: Schemas_ListProspectingFromEngagementTasksResponse,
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
      payload: Schemas_ListResourceSnapshotJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListResourceSnapshotJobsRequest,
    output: Schemas_ListResourceSnapshotJobsResponse,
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
      payload: Schemas_ListResourceSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListResourceSnapshotsRequest,
    output: Schemas_ListResourceSnapshotsResponse,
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
      payload: Schemas_ListSolutionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSolutionsRequest,
    output: Schemas_ListSolutionsResponse,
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
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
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
      payload: Schemas_PutSellingSystemSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutSellingSystemSettingsRequest,
    output: Schemas_PutSellingSystemSettingsResponse,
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
      payload: Schemas_RejectEngagementInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RejectEngagementInvitationRequest,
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
      payload: Schemas_StartEngagementByAcceptingInvitationTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartEngagementByAcceptingInvitationTaskRequest,
    output: Schemas_StartEngagementByAcceptingInvitationTaskResponse,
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
      payload: Schemas_StartEngagementFromOpportunityTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartEngagementFromOpportunityTaskRequest,
    output: Schemas_StartEngagementFromOpportunityTaskResponse,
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
      payload: Schemas_StartOpportunityFromEngagementTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartOpportunityFromEngagementTaskRequest,
    output: Schemas_StartOpportunityFromEngagementTaskResponse,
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
      payload: Schemas_StartProspectingFromEngagementTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartProspectingFromEngagementTaskRequest,
    output: Schemas_StartProspectingFromEngagementTaskResponse,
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
      payload: Schemas_StartResourceSnapshotJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartResourceSnapshotJobRequest,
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
      payload: Schemas_StopResourceSnapshotJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopResourceSnapshotJobRequest,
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
      payload: Schemas_SubmitOpportunityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SubmitOpportunityRequest,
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
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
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
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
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
      payload: Schemas_UpdateEngagementContextRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateEngagementContextRequest,
    output: Schemas_UpdateEngagementContextResponse,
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
      payload: Schemas_UpdateOpportunityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateOpportunityRequest,
    output: Schemas_UpdateOpportunityResponse,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      acceptEngagementInvitationOperation(),
    ),
  );

/** Enables you to reassign an existing Opportunity to another user within your Partner Central account. The specified user receives the opportunity, and it appears on their Partner Central dashboard, allowing them to take necessary actions or proceed with the opportunity. Success means AWS accepted the request. */
export const makeAssignOpportunity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      assignOpportunityOperation(),
    ),
  );

/** Enables you to create a formal association between an Opportunity and various related entities, enriching the context and details of the opportunity for better collaboration and decision making. You can associate an opportunity with the following entity types: Success means AWS accepted the request. */
export const makeAssociateOpportunity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      associateOpportunityOperation(),
    ),
  );

/** The CreateEngagement action allows you to create an Engagement, which serves as a collaborative space between different parties such as AWS Partners and AWS Sellers. This action automatically adds the caller's AWS account as an active member of the newly created Engagement. */
export const makeCreateEngagement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createEngagementOperation(),
    ),
  );

/** Creates a new context within an existing engagement. This action allows you to add contextual information such as customer projects or documents to an engagement, providing additional details that help facilitate collaboration between engagement members. */
export const makeCreateEngagementContext = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createEngagementContextOperation(),
    ),
  );

/** This action creates an invitation from a sender to a single receiver to join an engagement. */
export const makeCreateEngagementInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createEngagementInvitationOperation(),
    ),
  );

/** Creates an Opportunity record in Partner Central. Use this operation to create a potential business opportunity for submission to Amazon Web Services. Creating an opportunity sets Lifecycle.ReviewStatus to Pending Submission. */
export const makeCreateOpportunity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createOpportunityOperation(),
    ),
  );

/** This action allows you to create an immutable snapshot of a specific resource, such as an opportunity, within the context of an engagement. The snapshot captures a subset of the resource's data based on the schema defined by the provided template. */
export const makeCreateResourceSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createResourceSnapshotOperation(),
    ),
  );

/** Use this action to create a job to generate a snapshot of the specified resource within an engagement. It initiates an asynchronous process to create a resource snapshot. The job creates a new snapshot only if the resource state has changed, adhering to the same access control and immutability rules as direct snapshot creation. */
export const makeCreateResourceSnapshotJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      createResourceSnapshotJobOperation(),
    ),
  );

/** Use this action to deletes a previously created resource snapshot job. The job must be in a stopped state before it can be deleted. Success means AWS accepted the request. */
export const makeDeleteResourceSnapshotJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      deleteResourceSnapshotJobOperation(),
    ),
  );

/** Allows you to remove an existing association between an Opportunity and related entities, such as a Partner Solution, Amazon Web Services product, or an Amazon Web Services Marketplace offer. This operation is the counterpart to AssociateOpportunity, and it provides flexibility to manage associations as business needs change. Success means AWS accepted the request. */
export const makeDisassociateOpportunity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      disassociateOpportunityOperation(),
    ),
  );

/** Retrieves a summary of an AWS Opportunity. This summary includes high-level details about the opportunity sourced from AWS, such as lifecycle information, customer details, and involvement type. It is useful for tracking updates on the AWS opportunity corresponding to an opportunity in the partner's account. */
export const makeGetAwsOpportunitySummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getAwsOpportunitySummaryOperation(),
    ),
  );

/** Use this action to retrieve the engagement record for a given EngagementIdentifier. */
export const makeGetEngagement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(getEngagementOperation()),
  );

/** Retrieves the details of an engagement invitation shared by AWS with a partner. The information includes aspects such as customer, project details, and lifecycle information. To connect an engagement invitation with an opportunity, match the invitation’s Payload.Project.Title with opportunity Project.Title. */
export const makeGetEngagementInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getEngagementInvitationOperation(),
    ),
  );

/** Fetches the Opportunity record from Partner Central by a given Identifier. */
export const makeGetOpportunity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(getOpportunityOperation()),
  );

/** Retrieves the details and current status of a prospecting task previously started with StartProspectingFromEngagementTask to enable polling for completion and access to per-engagement processing results. */
export const makeGetProspectingFromEngagementTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getProspectingFromEngagementTaskOperation(),
    ),
  );

/** Use this action to retrieve a specific snapshot record. */
export const makeGetResourceSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getResourceSnapshotOperation(),
    ),
  );

/** Use this action to retrieves information about a specific resource snapshot job. */
export const makeGetResourceSnapshotJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getResourceSnapshotJobOperation(),
    ),
  );

/** Retrieves the currently set system settings, which include the IAM Role used for resource snapshot jobs. */
export const makeGetSellingSystemSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      getSellingSystemSettingsOperation(),
    ),
  );

/** Lists all in-progress, completed, or failed StartEngagementByAcceptingInvitationTask tasks that were initiated by the caller's account. This call returns one page. Use listEngagementByAcceptingInvitationTasksPages to read subsequent pages. */
export const makeListEngagementByAcceptingInvitationTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementByAcceptingInvitationTasksOperation(),
    ),
  );

/** Lists all in-progress, completed, or failed EngagementFromOpportunity tasks that were initiated by the caller's account. This call returns one page. Use listEngagementFromOpportunityTasksPages to read subsequent pages. */
export const makeListEngagementFromOpportunityTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementFromOpportunityTasksOperation(),
    ),
  );

/** Retrieves a list of engagement invitations sent to the partner. This allows partners to view all pending or past engagement invitations, helping them track opportunities shared by AWS. This call returns one page. Use listEngagementInvitationsPages to read subsequent pages. */
export const makeListEngagementInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementInvitationsOperation(),
    ),
  );

/** Retrieves the details of member partners in an Engagement. This operation can only be invoked by members of the Engagement. The ListEngagementMembers operation allows you to fetch information about the members of a specific Engagement. This action is restricted to members of the Engagement being queried. This call returns one page. Use listEngagementMembersPages to read subsequent pages. */
export const makeListEngagementMembers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementMembersOperation(),
    ),
  );

/** Lists the associations between resources and engagements where the caller is a member and has at least one snapshot in the engagement. This call returns one page. Use listEngagementResourceAssociationsPages to read subsequent pages. */
export const makeListEngagementResourceAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listEngagementResourceAssociationsOperation(),
    ),
  );

/** This action allows users to retrieve a list of Engagement records from Partner Central. This action can be used to manage and track various engagements across different stages of the partner selling process. This call returns one page. Use listEngagementsPages to read subsequent pages. */
export const makeListEngagements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(listEngagementsOperation()),
  );

/** This request accepts a list of filters that retrieve opportunity subsets as well as sort options. This feature is available to partners from Partner Central using the ListOpportunities API action. This call returns one page. Use listOpportunitiesPages to read subsequent pages. */
export const makeListOpportunities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listOpportunitiesOperation(),
    ),
  );

/** Lists all in-progress, completed, or failed opportunity creation tasks from engagements that were initiated by the caller's account. This call returns one page. Use listOpportunityFromEngagementTasksPages to read subsequent pages. */
export const makeListOpportunityFromEngagementTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listOpportunityFromEngagementTasksOperation(),
    ),
  );

/** Lists all prospecting tasks initiated by the caller's account. Supports optional filters by task identifier, task name, or start time range. Results can be sorted using configurable options. The response is paginated. Use the NextToken value from each response to retrieve subsequent pages. This call returns one page. Use listProspectingFromEngagementTasksPages to read subsequent pages. */
export const makeListProspectingFromEngagementTasks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listProspectingFromEngagementTasksOperation(),
    ),
  );

/** Lists resource snapshot jobs owned by the customer. This operation supports various filtering scenarios, including listing all jobs owned by the caller, jobs for a specific engagement, jobs with a specific status, or any combination of these filters. This call returns one page. Use listResourceSnapshotJobsPages to read subsequent pages. */
export const makeListResourceSnapshotJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listResourceSnapshotJobsOperation(),
    ),
  );

/** Retrieves a list of resource view snapshots based on specified criteria. This operation supports various use cases, including: This call returns one page. Use listResourceSnapshotsPages to read subsequent pages. */
export const makeListResourceSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listResourceSnapshotsOperation(),
    ),
  );

/** Retrieves a list of Partner Solutions that the partner registered on Partner Central. This API is used to generate a list of solutions that an end user selects from for association with an opportunity. This call returns one page. Use listSolutionsPages to read subsequent pages. */
export const makeListSolutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(listSolutionsOperation()),
  );

/** Returns a list of tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      listTagsForResourceOperation(),
    ),
  );

/** Updates the currently set system settings, which include the IAM Role used for resource snapshot jobs. */
export const makePutSellingSystemSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      putSellingSystemSettingsOperation(),
    ),
  );

/** This action rejects an EngagementInvitation that AWS shared. Rejecting an invitation indicates that the partner doesn't want to pursue the opportunity, and all related data will become inaccessible thereafter. Success means AWS accepted the request. */
export const makeRejectEngagementInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      rejectEngagementInvitationOperation(),
    ),
  );

/** This action starts the engagement by accepting an EngagementInvitation. The task is asynchronous and involves the following steps: accepting the invitation, creating an opportunity in the partner’s account from the AWS opportunity, and copying details for tracking. When completed, an Opportunity Created event is generated, indicating that the opportunity has been successfully created in the partner's account. */
export const makeStartEngagementByAcceptingInvitationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startEngagementByAcceptingInvitationTaskOperation(),
    ),
  );

/** Similar to StartEngagementByAcceptingInvitationTask, this action is asynchronous and performs multiple steps before completion. This action orchestrates a comprehensive workflow that combines multiple API operations into a single task to create and initiate an engagement from an existing opportunity. It automatically executes a sequence of operations including GetOpportunity, CreateEngagement (if it doesn't exist), CreateResourceSnapshot, CreateResourceSnapshotJob, CreateEngagementInvitation (if not already invited/accepted), and SubmitOpportunity. */
export const makeStartEngagementFromOpportunityTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startEngagementFromOpportunityTaskOperation(),
    ),
  );

/** This action creates an opportunity from an existing engagement context. The task is asynchronous and orchestrates the process of converting engagement contextual information into a structured opportunity record within the partner's account. */
export const makeStartOpportunityFromEngagementTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startOpportunityFromEngagementTaskOperation(),
    ),
  );

/** Starts a task to convert one or more engagement contexts into new prospecting leads. The task runs asynchronously. To poll for status, use GetProspectingFromEngagementTask, or use ListProspectingFromEngagementTasks to monitor multiple tasks. */
export const makeStartProspectingFromEngagementTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startProspectingFromEngagementTaskOperation(),
    ),
  );

/** Starts a resource snapshot job that has been previously created. Success means AWS accepted the request. */
export const makeStartResourceSnapshotJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      startResourceSnapshotJobOperation(),
    ),
  );

/** Stops a resource snapshot job. The job must be started prior to being stopped. Success means AWS accepted the request. */
export const makeStopResourceSnapshotJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      stopResourceSnapshotJobOperation(),
    ),
  );

/** Use this action to submit an Opportunity that was previously created by partner for AWS review. After you perform this action, the Opportunity becomes non-editable until it is reviewed by AWS and has LifeCycle.ReviewStatus as either Approved or Action Required. Success means AWS accepted the request. */
export const makeSubmitOpportunity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      submitOpportunityOperation(),
    ),
  );

/** Assigns one or more tags (key-value pairs) to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(tagResourceOperation()),
  );

/** Removes a tag or tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(untagResourceOperation()),
  );

/** Updates the context information for an existing engagement with new or modified data. */
export const makeUpdateEngagementContext = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      updateEngagementContextOperation(),
    ),
  );

/** Updates the Opportunity record identified by a given Identifier. This operation allows you to modify the details of an existing opportunity to reflect the latest information and progress. Use this action to keep the opportunity record up-to-date and accurate. */
export const makeUpdateOpportunity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralSellingService)(
      updateOpportunityOperation(),
    ),
  );

/** The makePartnerCentralSellingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralSellingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(partnerCentralSellingService);
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralSellingService,
    );
    const listEngagementByAcceptingInvitationTasksOperationDefinition =
      listEngagementByAcceptingInvitationTasksOperation();
    const listEngagementFromOpportunityTasksOperationDefinition =
      listEngagementFromOpportunityTasksOperation();
    const listEngagementInvitationsOperationDefinition =
      listEngagementInvitationsOperation();
    const listEngagementMembersOperationDefinition =
      listEngagementMembersOperation();
    const listEngagementResourceAssociationsOperationDefinition =
      listEngagementResourceAssociationsOperation();
    const listEngagementsOperationDefinition = listEngagementsOperation();
    const listOpportunitiesOperationDefinition = listOpportunitiesOperation();
    const listOpportunityFromEngagementTasksOperationDefinition =
      listOpportunityFromEngagementTasksOperation();
    const listProspectingFromEngagementTasksOperationDefinition =
      listProspectingFromEngagementTasksOperation();
    const listResourceSnapshotJobsOperationDefinition =
      listResourceSnapshotJobsOperation();
    const listResourceSnapshotsOperationDefinition =
      listResourceSnapshotsOperation();
    const listSolutionsOperationDefinition = listSolutionsOperation();
    return {
      /** Use the AcceptEngagementInvitation action to accept an engagement invitation shared by AWS. Accepting the invitation indicates your willingness to participate in the engagement, granting you access to all engagement-related data. Success means AWS accepted the request. */
      acceptEngagementInvitation: bindOperation(
        acceptEngagementInvitationOperation(),
      ),
      /** Enables you to reassign an existing Opportunity to another user within your Partner Central account. The specified user receives the opportunity, and it appears on their Partner Central dashboard, allowing them to take necessary actions or proceed with the opportunity. Success means AWS accepted the request. */
      assignOpportunity: bindOperation(assignOpportunityOperation()),
      /** Enables you to create a formal association between an Opportunity and various related entities, enriching the context and details of the opportunity for better collaboration and decision making. You can associate an opportunity with the following entity types: Success means AWS accepted the request. */
      associateOpportunity: bindOperation(associateOpportunityOperation()),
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
      /** Use this action to retrieve the engagement record for a given EngagementIdentifier. */
      getEngagement: bindOperation(getEngagementOperation()),
      /** Retrieves the details of an engagement invitation shared by AWS with a partner. The information includes aspects such as customer, project details, and lifecycle information. To connect an engagement invitation with an opportunity, match the invitation’s Payload.Project.Title with opportunity Project.Title. */
      getEngagementInvitation: bindOperation(
        getEngagementInvitationOperation(),
      ),
      /** Fetches the Opportunity record from Partner Central by a given Identifier. */
      getOpportunity: bindOperation(getOpportunityOperation()),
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
      /** Lists all in-progress, completed, or failed StartEngagementByAcceptingInvitationTask tasks that were initiated by the caller's account. This call returns one page. Use listEngagementByAcceptingInvitationTasksPages to read subsequent pages. */
      listEngagementByAcceptingInvitationTasks: bindOperation(
        listEngagementByAcceptingInvitationTasksOperationDefinition,
      ),
      /** Lists all in-progress, completed, or failed EngagementFromOpportunity tasks that were initiated by the caller's account. This call returns one page. Use listEngagementFromOpportunityTasksPages to read subsequent pages. */
      listEngagementFromOpportunityTasks: bindOperation(
        listEngagementFromOpportunityTasksOperationDefinition,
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
      /** This action starts the engagement by accepting an EngagementInvitation. The task is asynchronous and involves the following steps: accepting the invitation, creating an opportunity in the partner’s account from the AWS opportunity, and copying details for tracking. When completed, an Opportunity Created event is generated, indicating that the opportunity has been successfully created in the partner's account. */
      startEngagementByAcceptingInvitationTask: bindOperation(
        startEngagementByAcceptingInvitationTaskOperation(),
      ),
      /** Similar to StartEngagementByAcceptingInvitationTask, this action is asynchronous and performs multiple steps before completion. This action orchestrates a comprehensive workflow that combines multiple API operations into a single task to create and initiate an engagement from an existing opportunity. It automatically executes a sequence of operations including GetOpportunity, CreateEngagement (if it doesn't exist), CreateResourceSnapshot, CreateResourceSnapshotJob, CreateEngagementInvitation (if not already invited/accepted), and SubmitOpportunity. */
      startEngagementFromOpportunityTask: bindOperation(
        startEngagementFromOpportunityTaskOperation(),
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
      /** Updates the context information for an existing engagement with new or modified data. */
      updateEngagementContext: bindOperation(
        updateEngagementContextOperation(),
      ),
      /** Updates the Opportunity record identified by a given Identifier. This operation allows you to modify the details of an existing opportunity to reflect the latest information and progress. Use this action to keep the opportunity record up-to-date and accurate. */
      updateOpportunity: bindOperation(updateOpportunityOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementByAcceptingInvitationTasksPages: bindOperationPages(
        listEngagementByAcceptingInvitationTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementFromOpportunityTasksPages: bindOperationPages(
        listEngagementFromOpportunityTasksOperationDefinition,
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
    };
  },
);
