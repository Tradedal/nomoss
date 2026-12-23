import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptConnectionInvitationRequest,
  AcceptConnectionInvitationResponse,
  AccessDeniedException,
  AssociateAwsTrainingCertificationEmailDomainRequest,
  AssociateBusinessPlanRequest,
  CancelBusinessPlanRequest,
  CancelBusinessPlanResponse,
  CancelBusinessPlanSubmissionTaskRequest,
  CancelBusinessPlanSubmissionTaskResponse,
  CancelConnectionInvitationRequest,
  CancelConnectionInvitationResponse,
  CancelConnectionRequest,
  CancelConnectionResponse,
  CancelProfileUpdateTaskRequest,
  CancelProfileUpdateTaskResponse,
  ConflictException,
  CreateBusinessPlanItemRequest,
  CreateBusinessPlanItemResponse,
  CreateBusinessPlanRequest,
  CreateBusinessPlanResponse,
  CreateConnectionInvitationRequest,
  CreateConnectionInvitationResponse,
  CreatePartnerRequest,
  CreatePartnerResponse,
  DeleteBusinessPlanAttachmentRequest,
  DeleteBusinessPlanAttachmentResponse,
  DeleteBusinessPlanItemRequest,
  DisassociateAwsTrainingCertificationEmailDomainRequest,
  DisassociateBusinessPlanRequest,
  GetAllianceLeadContactRequest,
  GetAllianceLeadContactResponse,
  GetBusinessPlanAttachmentImportTaskRequest,
  GetBusinessPlanAttachmentImportTaskResponse,
  GetBusinessPlanAttachmentRequest,
  GetBusinessPlanAttachmentResponse,
  GetBusinessPlanItemRequest,
  GetBusinessPlanItemResponse,
  GetBusinessPlanItemSchemaRequest,
  GetBusinessPlanItemSchemaResponse,
  GetBusinessPlanRequest,
  GetBusinessPlanResponse,
  GetBusinessPlanSettingsRequest,
  GetBusinessPlanSettingsResponse,
  GetBusinessPlanSubmissionTaskRequest,
  GetBusinessPlanSubmissionTaskResponse,
  GetConnectionInvitationRequest,
  GetConnectionInvitationResponse,
  GetConnectionPreferencesRequest,
  GetConnectionPreferencesResponse,
  GetConnectionRequest,
  GetConnectionResponse,
  GetPartnerRequest,
  GetPartnerResponse,
  GetProfileUpdateTaskRequest,
  GetProfileUpdateTaskResponse,
  GetProfileVisibilityRequest,
  GetProfileVisibilityResponse,
  GetQualificationsAssociationDetailsRequest,
  GetQualificationsAssociationDetailsResponse,
  GetQualificationsAssociationTaskRequest,
  GetQualificationsAssociationTaskResponse,
  GetQualificationsDisassociationTaskRequest,
  GetQualificationsDisassociationTaskResponse,
  GetVerificationRequest,
  GetVerificationResponse,
  InternalServerException,
  ListBusinessPlanAssociationsRequest,
  ListBusinessPlanAssociationsResponse,
  ListBusinessPlanAttachmentImportTasksRequest,
  ListBusinessPlanAttachmentImportTasksResponse,
  ListBusinessPlanAttachmentsRequest,
  ListBusinessPlanAttachmentsResponse,
  ListBusinessPlanHistoryRequest,
  ListBusinessPlanHistoryResponse,
  ListBusinessPlanItemsRequest,
  ListBusinessPlanItemsResponse,
  ListBusinessPlanSubmissionTasksRequest,
  ListBusinessPlanSubmissionTasksResponse,
  ListBusinessPlansRequest,
  ListBusinessPlansResponse,
  ListConnectionInvitationsRequest,
  ListConnectionInvitationsResponse,
  ListConnectionsRequest,
  ListConnectionsResponse,
  ListPartnersRequest,
  ListPartnersResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PutAllianceLeadContactRequest,
  PutAllianceLeadContactResponse,
  PutBusinessPlanSettingsRequest,
  PutBusinessPlanSettingsResponse,
  PutProfileVisibilityRequest,
  PutProfileVisibilityResponse,
  RejectConnectionInvitationRequest,
  RejectConnectionInvitationResponse,
  ResourceNotFoundException,
  SendEmailVerificationCodeRequest,
  ServiceQuotaExceededException,
  StartBusinessPlanAttachmentImportTaskRequest,
  StartBusinessPlanAttachmentImportTaskResponse,
  StartBusinessPlanSubmissionTaskRequest,
  StartBusinessPlanSubmissionTaskResponse,
  StartProfileUpdateTaskRequest,
  StartProfileUpdateTaskResponse,
  StartQualificationsAssociationTaskRequest,
  StartQualificationsAssociationTaskResponse,
  StartQualificationsDisassociationTaskRequest,
  StartQualificationsDisassociationTaskResponse,
  StartVerificationRequest,
  StartVerificationResponse,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateBusinessPlanItemRequest,
  UpdateBusinessPlanItemResponse,
  UpdateBusinessPlanRequest,
  UpdateBusinessPlanResponse,
  UpdateConnectionPreferencesRequest,
  UpdateConnectionPreferencesResponse,
  ValidationException,
} from "./schemas.js";

export const partnerCentralAccountService: AwsServiceDefinition = {
  service: "com.amazonaws.partnercentralaccount#PartnerCentralAccount",
  version: "2025-04-04",
  protocol: "awsJson1_0",
  signingName: "partnercentral-account",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-account.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-account.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-account.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-account.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-account.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-account.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://partnercentral-account-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://partnercentral-account-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://partnercentral-account-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://partnercentral-account-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://partnercentral-account-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://partnercentral-account-fips.{region}.api.amazonwebservices.eu",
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

const partnerCentralAccountErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const partnerCentralAccountErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const partnerCentralAccountErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const partnerCentralAccountErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const partnerCentralAccountErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const partnerCentralAccountErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const partnerCentralAccountErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const acceptConnectionInvitationOperation = () =>
  ({
    name: "AcceptConnectionInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.AcceptConnectionInvitation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: AcceptConnectionInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AcceptConnectionInvitationRequest,
    output: AcceptConnectionInvitationResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const associateAwsTrainingCertificationEmailDomainOperation = () =>
  ({
    name: "AssociateAwsTrainingCertificationEmailDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralAccount.AssociateAwsTrainingCertificationEmailDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: AssociateAwsTrainingCertificationEmailDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateAwsTrainingCertificationEmailDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
    ],
  }) as const;

const associateBusinessPlanOperation = () =>
  ({
    name: "AssociateBusinessPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.AssociateBusinessPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: AssociateBusinessPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateBusinessPlanRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const cancelBusinessPlanOperation = () =>
  ({
    name: "CancelBusinessPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.CancelBusinessPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CancelBusinessPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelBusinessPlanRequest,
    output: CancelBusinessPlanResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const cancelBusinessPlanSubmissionTaskOperation = () =>
  ({
    name: "CancelBusinessPlanSubmissionTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.CancelBusinessPlanSubmissionTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CancelBusinessPlanSubmissionTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelBusinessPlanSubmissionTaskRequest,
    output: CancelBusinessPlanSubmissionTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const cancelConnectionOperation = () =>
  ({
    name: "CancelConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.CancelConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CancelConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelConnectionRequest,
    output: CancelConnectionResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const cancelConnectionInvitationOperation = () =>
  ({
    name: "CancelConnectionInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.CancelConnectionInvitation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CancelConnectionInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelConnectionInvitationRequest,
    output: CancelConnectionInvitationResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const cancelProfileUpdateTaskOperation = () =>
  ({
    name: "CancelProfileUpdateTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.CancelProfileUpdateTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CancelProfileUpdateTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CancelProfileUpdateTaskRequest,
    output: CancelProfileUpdateTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const createBusinessPlanOperation = () =>
  ({
    name: "CreateBusinessPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.CreateBusinessPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateBusinessPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateBusinessPlanRequest,
    output: CreateBusinessPlanResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const createBusinessPlanItemOperation = () =>
  ({
    name: "CreateBusinessPlanItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.CreateBusinessPlanItem",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateBusinessPlanItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateBusinessPlanItemRequest,
    output: CreateBusinessPlanItemResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const createConnectionInvitationOperation = () =>
  ({
    name: "CreateConnectionInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.CreateConnectionInvitation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreateConnectionInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateConnectionInvitationRequest,
    output: CreateConnectionInvitationResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const createPartnerOperation = () =>
  ({
    name: "CreatePartner",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.CreatePartner",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: CreatePartnerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreatePartnerRequest,
    output: CreatePartnerResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const deleteBusinessPlanAttachmentOperation = () =>
  ({
    name: "DeleteBusinessPlanAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.DeleteBusinessPlanAttachment",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DeleteBusinessPlanAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteBusinessPlanAttachmentRequest,
    output: DeleteBusinessPlanAttachmentResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const deleteBusinessPlanItemOperation = () =>
  ({
    name: "DeleteBusinessPlanItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.DeleteBusinessPlanItem",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DeleteBusinessPlanItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteBusinessPlanItemRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const disassociateAwsTrainingCertificationEmailDomainOperation = () =>
  ({
    name: "DisassociateAwsTrainingCertificationEmailDomain",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralAccount.DisassociateAwsTrainingCertificationEmailDomain",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: DisassociateAwsTrainingCertificationEmailDomainRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateAwsTrainingCertificationEmailDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
    ],
  }) as const;

const disassociateBusinessPlanOperation = () =>
  ({
    name: "DisassociateBusinessPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.DisassociateBusinessPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: DisassociateBusinessPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateBusinessPlanRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getAllianceLeadContactOperation = () =>
  ({
    name: "GetAllianceLeadContact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetAllianceLeadContact",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAllianceLeadContactRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAllianceLeadContactRequest,
    output: GetAllianceLeadContactResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getBusinessPlanOperation = () =>
  ({
    name: "GetBusinessPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetBusinessPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetBusinessPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBusinessPlanRequest,
    output: GetBusinessPlanResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getBusinessPlanAttachmentOperation = () =>
  ({
    name: "GetBusinessPlanAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetBusinessPlanAttachment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetBusinessPlanAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBusinessPlanAttachmentRequest,
    output: GetBusinessPlanAttachmentResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getBusinessPlanAttachmentImportTaskOperation = () =>
  ({
    name: "GetBusinessPlanAttachmentImportTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralAccount.GetBusinessPlanAttachmentImportTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetBusinessPlanAttachmentImportTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBusinessPlanAttachmentImportTaskRequest,
    output: GetBusinessPlanAttachmentImportTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getBusinessPlanItemOperation = () =>
  ({
    name: "GetBusinessPlanItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetBusinessPlanItem",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetBusinessPlanItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBusinessPlanItemRequest,
    output: GetBusinessPlanItemResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getBusinessPlanItemSchemaOperation = () =>
  ({
    name: "GetBusinessPlanItemSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetBusinessPlanItemSchema",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetBusinessPlanItemSchemaRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBusinessPlanItemSchemaRequest,
    output: GetBusinessPlanItemSchemaResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getBusinessPlanSettingsOperation = () =>
  ({
    name: "GetBusinessPlanSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetBusinessPlanSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetBusinessPlanSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBusinessPlanSettingsRequest,
    output: GetBusinessPlanSettingsResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getBusinessPlanSubmissionTaskOperation = () =>
  ({
    name: "GetBusinessPlanSubmissionTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetBusinessPlanSubmissionTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetBusinessPlanSubmissionTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetBusinessPlanSubmissionTaskRequest,
    output: GetBusinessPlanSubmissionTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getConnectionOperation = () =>
  ({
    name: "GetConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetConnection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetConnectionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetConnectionRequest,
    output: GetConnectionResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getConnectionInvitationOperation = () =>
  ({
    name: "GetConnectionInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetConnectionInvitation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetConnectionInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetConnectionInvitationRequest,
    output: GetConnectionInvitationResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getConnectionPreferencesOperation = () =>
  ({
    name: "GetConnectionPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetConnectionPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetConnectionPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetConnectionPreferencesRequest,
    output: GetConnectionPreferencesResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getPartnerOperation = () =>
  ({
    name: "GetPartner",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetPartner",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetPartnerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetPartnerRequest,
    output: GetPartnerResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getProfileUpdateTaskOperation = () =>
  ({
    name: "GetProfileUpdateTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetProfileUpdateTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetProfileUpdateTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetProfileUpdateTaskRequest,
    output: GetProfileUpdateTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getProfileVisibilityOperation = () =>
  ({
    name: "GetProfileVisibility",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetProfileVisibility",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetProfileVisibilityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetProfileVisibilityRequest,
    output: GetProfileVisibilityResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getQualificationsAssociationDetailsOperation = () =>
  ({
    name: "GetQualificationsAssociationDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralAccount.GetQualificationsAssociationDetails",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetQualificationsAssociationDetailsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetQualificationsAssociationDetailsRequest,
    output: GetQualificationsAssociationDetailsResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getQualificationsAssociationTaskOperation = () =>
  ({
    name: "GetQualificationsAssociationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetQualificationsAssociationTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetQualificationsAssociationTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetQualificationsAssociationTaskRequest,
    output: GetQualificationsAssociationTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getQualificationsDisassociationTaskOperation = () =>
  ({
    name: "GetQualificationsDisassociationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralAccount.GetQualificationsDisassociationTask",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetQualificationsDisassociationTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetQualificationsDisassociationTaskRequest,
    output: GetQualificationsDisassociationTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const getVerificationOperation = () =>
  ({
    name: "GetVerification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.GetVerification",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetVerificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetVerificationRequest,
    output: GetVerificationResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listBusinessPlanAssociationsOperation = () =>
  ({
    name: "ListBusinessPlanAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListBusinessPlanAssociations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBusinessPlanAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBusinessPlanAssociationsRequest,
    output: ListBusinessPlanAssociationsResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listBusinessPlanAttachmentImportTasksOperation = () =>
  ({
    name: "ListBusinessPlanAttachmentImportTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralAccount.ListBusinessPlanAttachmentImportTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBusinessPlanAttachmentImportTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBusinessPlanAttachmentImportTasksRequest,
    output: ListBusinessPlanAttachmentImportTasksResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listBusinessPlanAttachmentsOperation = () =>
  ({
    name: "ListBusinessPlanAttachments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListBusinessPlanAttachments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBusinessPlanAttachmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBusinessPlanAttachmentsRequest,
    output: ListBusinessPlanAttachmentsResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listBusinessPlanHistoryOperation = () =>
  ({
    name: "ListBusinessPlanHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListBusinessPlanHistory",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBusinessPlanHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBusinessPlanHistoryRequest,
    output: ListBusinessPlanHistoryResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listBusinessPlanItemsOperation = () =>
  ({
    name: "ListBusinessPlanItems",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListBusinessPlanItems",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBusinessPlanItemsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBusinessPlanItemsRequest,
    output: ListBusinessPlanItemsResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listBusinessPlanSubmissionTasksOperation = () =>
  ({
    name: "ListBusinessPlanSubmissionTasks",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListBusinessPlanSubmissionTasks",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBusinessPlanSubmissionTasksRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBusinessPlanSubmissionTasksRequest,
    output: ListBusinessPlanSubmissionTasksResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listBusinessPlansOperation = () =>
  ({
    name: "ListBusinessPlans",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListBusinessPlans",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListBusinessPlansRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListBusinessPlansRequest,
    output: ListBusinessPlansResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listConnectionInvitationsOperation = () =>
  ({
    name: "ListConnectionInvitations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListConnectionInvitations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListConnectionInvitationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListConnectionInvitationsRequest,
    output: ListConnectionInvitationsResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listConnectionsOperation = () =>
  ({
    name: "ListConnections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListConnections",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListConnectionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListConnectionsRequest,
    output: ListConnectionsResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listPartnersOperation = () =>
  ({
    name: "ListPartners",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListPartners",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListPartnersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListPartnersRequest,
    output: ListPartnersResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.ListTagsForResource",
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
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const putAllianceLeadContactOperation = () =>
  ({
    name: "PutAllianceLeadContact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.PutAllianceLeadContact",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutAllianceLeadContactRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutAllianceLeadContactRequest,
    output: PutAllianceLeadContactResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const putBusinessPlanSettingsOperation = () =>
  ({
    name: "PutBusinessPlanSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.PutBusinessPlanSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: PutBusinessPlanSettingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutBusinessPlanSettingsRequest,
    output: PutBusinessPlanSettingsResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const putProfileVisibilityOperation = () =>
  ({
    name: "PutProfileVisibility",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.PutProfileVisibility",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: PutProfileVisibilityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutProfileVisibilityRequest,
    output: PutProfileVisibilityResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const rejectConnectionInvitationOperation = () =>
  ({
    name: "RejectConnectionInvitation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.RejectConnectionInvitation",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: RejectConnectionInvitationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RejectConnectionInvitationRequest,
    output: RejectConnectionInvitationResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const sendEmailVerificationCodeOperation = () =>
  ({
    name: "SendEmailVerificationCode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.SendEmailVerificationCode",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: SendEmailVerificationCodeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendEmailVerificationCodeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const startBusinessPlanAttachmentImportTaskOperation = () =>
  ({
    name: "StartBusinessPlanAttachmentImportTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralAccount.StartBusinessPlanAttachmentImportTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartBusinessPlanAttachmentImportTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartBusinessPlanAttachmentImportTaskRequest,
    output: StartBusinessPlanAttachmentImportTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const startBusinessPlanSubmissionTaskOperation = () =>
  ({
    name: "StartBusinessPlanSubmissionTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.StartBusinessPlanSubmissionTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartBusinessPlanSubmissionTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartBusinessPlanSubmissionTaskRequest,
    output: StartBusinessPlanSubmissionTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const startProfileUpdateTaskOperation = () =>
  ({
    name: "StartProfileUpdateTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.StartProfileUpdateTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartProfileUpdateTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartProfileUpdateTaskRequest,
    output: StartProfileUpdateTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const startQualificationsAssociationTaskOperation = () =>
  ({
    name: "StartQualificationsAssociationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralAccount.StartQualificationsAssociationTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartQualificationsAssociationTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartQualificationsAssociationTaskRequest,
    output: StartQualificationsAssociationTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const startQualificationsDisassociationTaskOperation = () =>
  ({
    name: "StartQualificationsDisassociationTask",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PartnerCentralAccount.StartQualificationsDisassociationTask",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartQualificationsDisassociationTaskRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartQualificationsDisassociationTaskRequest,
    output: StartQualificationsDisassociationTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const startVerificationOperation = () =>
  ({
    name: "StartVerification",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.StartVerification",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: StartVerificationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartVerificationRequest,
    output: StartVerificationResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.TagResource",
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
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.UntagResource",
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
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const updateBusinessPlanOperation = () =>
  ({
    name: "UpdateBusinessPlan",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.UpdateBusinessPlan",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateBusinessPlanRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateBusinessPlanRequest,
    output: UpdateBusinessPlanResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const updateBusinessPlanItemOperation = () =>
  ({
    name: "UpdateBusinessPlanItem",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.UpdateBusinessPlanItem",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateBusinessPlanItemRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateBusinessPlanItemRequest,
    output: UpdateBusinessPlanItemResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

const updateConnectionPreferencesOperation = () =>
  ({
    name: "UpdateConnectionPreferences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PartnerCentralAccount.UpdateConnectionPreferences",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: UpdateConnectionPreferencesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateConnectionPreferencesRequest,
    output: UpdateConnectionPreferencesResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
      partnerCentralAccountErrorInternalServerException,
    ],
  }) as const;

/** Accepts a connection invitation from another partner, establishing a formal partnership connection between the two parties. */
export const makeAcceptConnectionInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      acceptConnectionInvitationOperation(),
    ),
  );

/** Associates an email domain with AWS training and certification for the partner account, enabling automatic verification of employee certifications. Success means AWS accepted the request. */
export const makeAssociateAwsTrainingCertificationEmailDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      associateAwsTrainingCertificationEmailDomainOperation(),
    ),
  );

/** Links an item in a business plan to an opportunity or a campaign in AWS Partner Central. If the link already exists, the request succeeds without changing anything. You can link items in a plan of any status, and each item can have up to 20 associations. Success means AWS accepted the request. */
export const makeAssociateBusinessPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      associateBusinessPlanOperation(),
    ),
  );

/** Cancels a business plan in DRAFT, IN_REVIEW, or ACTIVE status and returns the canceled plan. You can't undo this action. Canceling an IN_REVIEW plan also cancels its open submission task. */
export const makeCancelBusinessPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      cancelBusinessPlanOperation(),
    ),
  );

/** Cancels the open submission task of a business plan, which withdraws the plan from review. The task status changes to CANCELED, and the plan returns from IN_REVIEW to DRAFT status. You can cancel only the plan's most recent submission task, and only while its status is IN_PROGRESS. */
export const makeCancelBusinessPlanSubmissionTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      cancelBusinessPlanSubmissionTaskOperation(),
    ),
  );

/** Cancels an existing connection between partners, terminating the partnership relationship. */
export const makeCancelConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      cancelConnectionOperation(),
    ),
  );

/** Cancels a pending connection invitation before it has been accepted or rejected. */
export const makeCancelConnectionInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      cancelConnectionInvitationOperation(),
    ),
  );

/** Cancels an in-progress profile update task, stopping any pending changes to the partner profile. */
export const makeCancelProfileUpdateTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      cancelProfileUpdateTaskOperation(),
    ),
  );

/** Creates a business plan in DRAFT status. The UTC calendar year of EndedAt is the plan year, and it must be the current year or the next year. Plan names must be unique in your account for each catalog. If you don't provide an AnalysisDocument, the plan starts with a narrative template. */
export const makeCreateBusinessPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      createBusinessPlanOperation(),
    ),
  );

/** Creates an item in a business plan. An item is a goal, key performance indicator (KPI), initiative, or activity. The plan must be in DRAFT or ACTIVE status. */
export const makeCreateBusinessPlanItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      createBusinessPlanItemOperation(),
    ),
  );

/** Creates a new connection invitation to establish a partnership with another organization. */
export const makeCreateConnectionInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      createConnectionInvitationOperation(),
    ),
  );

/** Creates a new partner account in the AWS Partner Network with the specified details and configuration. */
export const makeCreatePartner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(createPartnerOperation()),
  );

/** Deletes an attachment from a business plan and returns the details of the deleted attachment. The plan must be in DRAFT or ACTIVE status. You can't delete an attachment while an attachment import task for it is in progress. */
export const makeDeleteBusinessPlanAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      deleteBusinessPlanAttachmentOperation(),
    ),
  );

/** Permanently deletes an item from a business plan. The plan must be in DRAFT status. Success means AWS accepted the request. */
export const makeDeleteBusinessPlanItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      deleteBusinessPlanItemOperation(),
    ),
  );

/** Removes the association between an email domain and AWS training and certification for the partner account. Success means AWS accepted the request. */
export const makeDisassociateAwsTrainingCertificationEmailDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      disassociateAwsTrainingCertificationEmailDomainOperation(),
    ),
  );

/** Removes the link between an item in a business plan and an opportunity or a campaign. If the link doesn't exist, the request succeeds without changing anything. Success means AWS accepted the request. */
export const makeDisassociateBusinessPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      disassociateBusinessPlanOperation(),
    ),
  );

/** Retrieves the alliance lead contact information for a partner account. */
export const makeGetAllianceLeadContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getAllianceLeadContactOperation(),
    ),
  );

/** Returns the details of a business plan. To get the plan's items, attachments, and change history, call ListBusinessPlanItems, ListBusinessPlanAttachments, and ListBusinessPlanHistory. */
export const makeGetBusinessPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(getBusinessPlanOperation()),
  );

/** Returns the details of an attachment in a business plan and a presigned URL that you can use to download the file. You can get an attachment only after its attachment import task succeeds. */
export const makeGetBusinessPlanAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getBusinessPlanAttachmentOperation(),
    ),
  );

/** Returns the details of an attachment import task. If the task status is FAILED, ErrorDetailList describes why the file wasn't attached. */
export const makeGetBusinessPlanAttachmentImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getBusinessPlanAttachmentImportTaskOperation(),
    ),
  );

/** Returns the details of an item in a business plan, including its Detail. You can get the items of a plan in any status. */
export const makeGetBusinessPlanItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getBusinessPlanItemOperation(),
    ),
  );

/** Returns the JSON Schema (draft-07) that the items of a business plan must follow. Use the schema to build the Detail of each item. A plan keeps the schema that it was created with. */
export const makeGetBusinessPlanItemSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getBusinessPlanItemSchemaOperation(),
    ),
  );

/** Returns your business plan settings for a catalog, including whether you allow AWS to make changes to your business plans. If you have never turned on AWS engagement in the catalog, AllowAwsEngagement is DISABLED. */
export const makeGetBusinessPlanSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getBusinessPlanSettingsOperation(),
    ),
  );

/** Returns the details of a submission task. When AWS approves the plan, the task status is SUCCEEDED and the plan status is ACTIVE. When AWS asks for changes, the task status is FAILED, ErrorDetailList contains the reason REWORK_NEEDED, and the plan returns to DRAFT status. */
export const makeGetBusinessPlanSubmissionTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getBusinessPlanSubmissionTaskOperation(),
    ),
  );

/** Retrieves detailed information about a specific connection between partners. */
export const makeGetConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(getConnectionOperation()),
  );

/** Retrieves detailed information about a specific connection invitation. */
export const makeGetConnectionInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getConnectionInvitationOperation(),
    ),
  );

/** Retrieves the connection preferences for a partner account, including access settings and exclusions. */
export const makeGetConnectionPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getConnectionPreferencesOperation(),
    ),
  );

/** Retrieves detailed information about a specific partner account. */
export const makeGetPartner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(getPartnerOperation()),
  );

/** Retrieves information about a specific profile update task. */
export const makeGetProfileUpdateTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getProfileUpdateTaskOperation(),
    ),
  );

/** Retrieves the visibility settings for a partner profile, determining who can see the profile information. */
export const makeGetProfileVisibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getProfileVisibilityOperation(),
    ),
  );

/** Returns your current qualifications association status, the primary partner, and the full list of partners associated under the primary partner. */
export const makeGetQualificationsAssociationDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getQualificationsAssociationDetailsOperation(),
    ),
  );

/** Retrieves the status and details of the most recent qualifications association task for your partner account. Use this operation to poll the progress of an association task initiated by StartQualificationsAssociationTask. */
export const makeGetQualificationsAssociationTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getQualificationsAssociationTaskOperation(),
    ),
  );

/** Retrieves the status and details of the most recent qualifications disassociation task for your partner account. Use this operation to poll the progress of a disassociation task initiated by StartQualificationsDisassociationTask. */
export const makeGetQualificationsDisassociationTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getQualificationsDisassociationTaskOperation(),
    ),
  );

/** Retrieves the current status and details of a verification process for a partner account. This operation allows partners to check the progress and results of business or registrant verification processes. */
export const makeGetVerification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(getVerificationOperation()),
  );

/** Lists the associations between your business plan items and opportunities or campaigns, newest first. To narrow the results, filter by plan, by associated resource, or by both. Without filters, the operation lists the associations of all your plans in the catalog. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanAssociationsPages to read subsequent pages. */
export const makeListBusinessPlanAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listBusinessPlanAssociationsOperation(),
    ),
  );

/** Lists the attachment import tasks of a business plan, newest first. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanAttachmentImportTasksPages to read subsequent pages. */
export const makeListBusinessPlanAttachmentImportTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listBusinessPlanAttachmentImportTasksOperation(),
    ),
  );

/** Lists the attachments of a business plan in file name order. The list includes only attachments whose import task succeeded. This call returns one page. Use listBusinessPlanAttachmentsPages to read subsequent pages. */
export const makeListBusinessPlanAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listBusinessPlanAttachmentsOperation(),
    ),
  );

/** Lists the change history of a business plan and its items, newest first. Each entry lists the attributes that one change modified, and whether you or AWS made the change. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanHistoryPages to read subsequent pages. */
export const makeListBusinessPlanHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listBusinessPlanHistoryOperation(),
    ),
  );

/** Lists business plan items, most recently updated first. To list the items of one plan, provide PlanIdentifier. If you don't, the operation lists the items of all your plans in the catalog. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanItemsPages to read subsequent pages. */
export const makeListBusinessPlanItems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listBusinessPlanItemsOperation(),
    ),
  );

/** Lists the submission tasks of a business plan, newest first. The list includes every time that the plan was submitted for review. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanSubmissionTasksPages to read subsequent pages. */
export const makeListBusinessPlanSubmissionTasks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listBusinessPlanSubmissionTasksOperation(),
    ),
  );

/** Lists your business plans in a catalog, most recently updated first. You can filter the results by status, name, location, and end date. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlansPages to read subsequent pages. */
export const makeListBusinessPlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listBusinessPlansOperation(),
    ),
  );

/** Lists connection invitations for the partner account, with optional filtering by status, type, and other criteria. This call returns one page. Use listConnectionInvitationsPages to read subsequent pages. */
export const makeListConnectionInvitations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listConnectionInvitationsOperation(),
    ),
  );

/** Lists active connections for the partner account, with optional filtering by connection type and participant. This call returns one page. Use listConnectionsPages to read subsequent pages. */
export const makeListConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(listConnectionsOperation()),
  );

/** Lists partner accounts in the catalog, providing a summary view of all partners. This call returns one page. Use listPartnersPages to read subsequent pages. */
export const makeListPartners = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(listPartnersOperation()),
  );

/** Lists all tags associated with a specific AWS Partner Central Account resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates the alliance lead contact information for a partner account. */
export const makePutAllianceLeadContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      putAllianceLeadContactOperation(),
    ),
  );

/** Updates your business plan settings for a catalog. To allow AWS to make changes to your business plans in the catalog, set AllowAwsEngagement to ENABLED. To stop allowing changes, set it to DISABLED. The setting doesn't affect AWS access to view your plans. */
export const makePutBusinessPlanSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      putBusinessPlanSettingsOperation(),
    ),
  );

/** Sets the visibility level for a partner profile, controlling who can view the profile information. */
export const makePutProfileVisibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      putProfileVisibilityOperation(),
    ),
  );

/** Rejects a connection invitation from another partner, declining the partnership request. */
export const makeRejectConnectionInvitation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      rejectConnectionInvitationOperation(),
    ),
  );

/** Sends an email verification code to the specified email address for account verification purposes. Success means AWS accepted the request. */
export const makeSendEmailVerificationCode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      sendEmailVerificationCodeOperation(),
    ),
  );

/** Starts a task that attaches a file to a business plan. In FileUrl, provide an HTTPS URL for the file. The plan must be in DRAFT or ACTIVE status. */
export const makeStartBusinessPlanAttachmentImportTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startBusinessPlanAttachmentImportTaskOperation(),
    ),
  );

/** Submits a business plan in DRAFT status for AWS review. The plan status changes to IN_REVIEW, and the task status is IN_PROGRESS. To get the result of the review, call GetBusinessPlanSubmissionTask. */
export const makeStartBusinessPlanSubmissionTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startBusinessPlanSubmissionTaskOperation(),
    ),
  );

/** Initiates a profile update task to modify partner profile information asynchronously. */
export const makeStartProfileUpdateTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startProfileUpdateTaskOperation(),
    ),
  );

/** Initiates an asynchronous task to associate your partner qualifications with a primary account. You must be a subsidiary of the primary account with an active subsidiary connection. Use GetQualificationsAssociationTask to monitor task progress. */
export const makeStartQualificationsAssociationTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startQualificationsAssociationTaskOperation(),
    ),
  );

/** Initiates an asynchronous task to disassociate your partner qualifications from a primary account. You must currently be associated and cannot disassociate if you are the primary partner. Use GetQualificationsDisassociationTask to monitor task progress. */
export const makeStartQualificationsDisassociationTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startQualificationsDisassociationTaskOperation(),
    ),
  );

/** Initiates a new verification process for a partner account. This operation begins the verification workflow for either business registration or individual registrant identity verification as required by AWS Partner Central. */
export const makeStartVerification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startVerificationOperation(),
    ),
  );

/** Adds or updates tags for a specified AWS Partner Central Account resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(tagResourceOperation()),
  );

/** Removes specified tags from an AWS Partner Central Account resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(untagResourceOperation()),
  );

/** Updates a business plan and returns the updated plan. Only the fields that you provide change. The plan must be in DRAFT or ACTIVE status. If you change EndedAt, the new end date must be in the same UTC calendar year as the current one. */
export const makeUpdateBusinessPlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      updateBusinessPlanOperation(),
    ),
  );

/** Updates an item in a business plan and returns the updated item. Only the fields that you provide change. ContributesToItemIds and Keywords are exceptions: a list that you provide replaces the current list. The plan must be in DRAFT or ACTIVE status, and you can't change the item's Type. */
export const makeUpdateBusinessPlanItem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      updateBusinessPlanItemOperation(),
    ),
  );

/** Updates the connection preferences for a partner account, modifying access settings and exclusions. */
export const makeUpdateConnectionPreferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      updateConnectionPreferencesOperation(),
    ),
  );

/** The makePartnerCentralAccountClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralAccountClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(partnerCentralAccountService);
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralAccountService,
    );
    const listBusinessPlanAssociationsOperationDefinition =
      listBusinessPlanAssociationsOperation();
    const listBusinessPlanAttachmentImportTasksOperationDefinition =
      listBusinessPlanAttachmentImportTasksOperation();
    const listBusinessPlanAttachmentsOperationDefinition =
      listBusinessPlanAttachmentsOperation();
    const listBusinessPlanHistoryOperationDefinition =
      listBusinessPlanHistoryOperation();
    const listBusinessPlanItemsOperationDefinition =
      listBusinessPlanItemsOperation();
    const listBusinessPlanSubmissionTasksOperationDefinition =
      listBusinessPlanSubmissionTasksOperation();
    const listBusinessPlansOperationDefinition = listBusinessPlansOperation();
    const listConnectionInvitationsOperationDefinition =
      listConnectionInvitationsOperation();
    const listConnectionsOperationDefinition = listConnectionsOperation();
    const listPartnersOperationDefinition = listPartnersOperation();
    return {
      /** Accepts a connection invitation from another partner, establishing a formal partnership connection between the two parties. */
      acceptConnectionInvitation: bindOperation(
        acceptConnectionInvitationOperation(),
      ),
      /** Associates an email domain with AWS training and certification for the partner account, enabling automatic verification of employee certifications. Success means AWS accepted the request. */
      associateAwsTrainingCertificationEmailDomain: bindOperation(
        associateAwsTrainingCertificationEmailDomainOperation(),
      ),
      /** Links an item in a business plan to an opportunity or a campaign in AWS Partner Central. If the link already exists, the request succeeds without changing anything. You can link items in a plan of any status, and each item can have up to 20 associations. Success means AWS accepted the request. */
      associateBusinessPlan: bindOperation(associateBusinessPlanOperation()),
      /** Cancels a business plan in DRAFT, IN_REVIEW, or ACTIVE status and returns the canceled plan. You can't undo this action. Canceling an IN_REVIEW plan also cancels its open submission task. */
      cancelBusinessPlan: bindOperation(cancelBusinessPlanOperation()),
      /** Cancels the open submission task of a business plan, which withdraws the plan from review. The task status changes to CANCELED, and the plan returns from IN_REVIEW to DRAFT status. You can cancel only the plan's most recent submission task, and only while its status is IN_PROGRESS. */
      cancelBusinessPlanSubmissionTask: bindOperation(
        cancelBusinessPlanSubmissionTaskOperation(),
      ),
      /** Cancels an existing connection between partners, terminating the partnership relationship. */
      cancelConnection: bindOperation(cancelConnectionOperation()),
      /** Cancels a pending connection invitation before it has been accepted or rejected. */
      cancelConnectionInvitation: bindOperation(
        cancelConnectionInvitationOperation(),
      ),
      /** Cancels an in-progress profile update task, stopping any pending changes to the partner profile. */
      cancelProfileUpdateTask: bindOperation(
        cancelProfileUpdateTaskOperation(),
      ),
      /** Creates a business plan in DRAFT status. The UTC calendar year of EndedAt is the plan year, and it must be the current year or the next year. Plan names must be unique in your account for each catalog. If you don't provide an AnalysisDocument, the plan starts with a narrative template. */
      createBusinessPlan: bindOperation(createBusinessPlanOperation()),
      /** Creates an item in a business plan. An item is a goal, key performance indicator (KPI), initiative, or activity. The plan must be in DRAFT or ACTIVE status. */
      createBusinessPlanItem: bindOperation(createBusinessPlanItemOperation()),
      /** Creates a new connection invitation to establish a partnership with another organization. */
      createConnectionInvitation: bindOperation(
        createConnectionInvitationOperation(),
      ),
      /** Creates a new partner account in the AWS Partner Network with the specified details and configuration. */
      createPartner: bindOperation(createPartnerOperation()),
      /** Deletes an attachment from a business plan and returns the details of the deleted attachment. The plan must be in DRAFT or ACTIVE status. You can't delete an attachment while an attachment import task for it is in progress. */
      deleteBusinessPlanAttachment: bindOperation(
        deleteBusinessPlanAttachmentOperation(),
      ),
      /** Permanently deletes an item from a business plan. The plan must be in DRAFT status. Success means AWS accepted the request. */
      deleteBusinessPlanItem: bindOperation(deleteBusinessPlanItemOperation()),
      /** Removes the association between an email domain and AWS training and certification for the partner account. Success means AWS accepted the request. */
      disassociateAwsTrainingCertificationEmailDomain: bindOperation(
        disassociateAwsTrainingCertificationEmailDomainOperation(),
      ),
      /** Removes the link between an item in a business plan and an opportunity or a campaign. If the link doesn't exist, the request succeeds without changing anything. Success means AWS accepted the request. */
      disassociateBusinessPlan: bindOperation(
        disassociateBusinessPlanOperation(),
      ),
      /** Retrieves the alliance lead contact information for a partner account. */
      getAllianceLeadContact: bindOperation(getAllianceLeadContactOperation()),
      /** Returns the details of a business plan. To get the plan's items, attachments, and change history, call ListBusinessPlanItems, ListBusinessPlanAttachments, and ListBusinessPlanHistory. */
      getBusinessPlan: bindOperation(getBusinessPlanOperation()),
      /** Returns the details of an attachment in a business plan and a presigned URL that you can use to download the file. You can get an attachment only after its attachment import task succeeds. */
      getBusinessPlanAttachment: bindOperation(
        getBusinessPlanAttachmentOperation(),
      ),
      /** Returns the details of an attachment import task. If the task status is FAILED, ErrorDetailList describes why the file wasn't attached. */
      getBusinessPlanAttachmentImportTask: bindOperation(
        getBusinessPlanAttachmentImportTaskOperation(),
      ),
      /** Returns the details of an item in a business plan, including its Detail. You can get the items of a plan in any status. */
      getBusinessPlanItem: bindOperation(getBusinessPlanItemOperation()),
      /** Returns the JSON Schema (draft-07) that the items of a business plan must follow. Use the schema to build the Detail of each item. A plan keeps the schema that it was created with. */
      getBusinessPlanItemSchema: bindOperation(
        getBusinessPlanItemSchemaOperation(),
      ),
      /** Returns your business plan settings for a catalog, including whether you allow AWS to make changes to your business plans. If you have never turned on AWS engagement in the catalog, AllowAwsEngagement is DISABLED. */
      getBusinessPlanSettings: bindOperation(
        getBusinessPlanSettingsOperation(),
      ),
      /** Returns the details of a submission task. When AWS approves the plan, the task status is SUCCEEDED and the plan status is ACTIVE. When AWS asks for changes, the task status is FAILED, ErrorDetailList contains the reason REWORK_NEEDED, and the plan returns to DRAFT status. */
      getBusinessPlanSubmissionTask: bindOperation(
        getBusinessPlanSubmissionTaskOperation(),
      ),
      /** Retrieves detailed information about a specific connection between partners. */
      getConnection: bindOperation(getConnectionOperation()),
      /** Retrieves detailed information about a specific connection invitation. */
      getConnectionInvitation: bindOperation(
        getConnectionInvitationOperation(),
      ),
      /** Retrieves the connection preferences for a partner account, including access settings and exclusions. */
      getConnectionPreferences: bindOperation(
        getConnectionPreferencesOperation(),
      ),
      /** Retrieves detailed information about a specific partner account. */
      getPartner: bindOperation(getPartnerOperation()),
      /** Retrieves information about a specific profile update task. */
      getProfileUpdateTask: bindOperation(getProfileUpdateTaskOperation()),
      /** Retrieves the visibility settings for a partner profile, determining who can see the profile information. */
      getProfileVisibility: bindOperation(getProfileVisibilityOperation()),
      /** Returns your current qualifications association status, the primary partner, and the full list of partners associated under the primary partner. */
      getQualificationsAssociationDetails: bindOperation(
        getQualificationsAssociationDetailsOperation(),
      ),
      /** Retrieves the status and details of the most recent qualifications association task for your partner account. Use this operation to poll the progress of an association task initiated by StartQualificationsAssociationTask. */
      getQualificationsAssociationTask: bindOperation(
        getQualificationsAssociationTaskOperation(),
      ),
      /** Retrieves the status and details of the most recent qualifications disassociation task for your partner account. Use this operation to poll the progress of a disassociation task initiated by StartQualificationsDisassociationTask. */
      getQualificationsDisassociationTask: bindOperation(
        getQualificationsDisassociationTaskOperation(),
      ),
      /** Retrieves the current status and details of a verification process for a partner account. This operation allows partners to check the progress and results of business or registrant verification processes. */
      getVerification: bindOperation(getVerificationOperation()),
      /** Lists the associations between your business plan items and opportunities or campaigns, newest first. To narrow the results, filter by plan, by associated resource, or by both. Without filters, the operation lists the associations of all your plans in the catalog. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanAssociationsPages to read subsequent pages. */
      listBusinessPlanAssociations: bindOperation(
        listBusinessPlanAssociationsOperationDefinition,
      ),
      /** Lists the attachment import tasks of a business plan, newest first. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanAttachmentImportTasksPages to read subsequent pages. */
      listBusinessPlanAttachmentImportTasks: bindOperation(
        listBusinessPlanAttachmentImportTasksOperationDefinition,
      ),
      /** Lists the attachments of a business plan in file name order. The list includes only attachments whose import task succeeded. This call returns one page. Use listBusinessPlanAttachmentsPages to read subsequent pages. */
      listBusinessPlanAttachments: bindOperation(
        listBusinessPlanAttachmentsOperationDefinition,
      ),
      /** Lists the change history of a business plan and its items, newest first. Each entry lists the attributes that one change modified, and whether you or AWS made the change. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanHistoryPages to read subsequent pages. */
      listBusinessPlanHistory: bindOperation(
        listBusinessPlanHistoryOperationDefinition,
      ),
      /** Lists business plan items, most recently updated first. To list the items of one plan, provide PlanIdentifier. If you don't, the operation lists the items of all your plans in the catalog. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanItemsPages to read subsequent pages. */
      listBusinessPlanItems: bindOperation(
        listBusinessPlanItemsOperationDefinition,
      ),
      /** Lists the submission tasks of a business plan, newest first. The list includes every time that the plan was submitted for review. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlanSubmissionTasksPages to read subsequent pages. */
      listBusinessPlanSubmissionTasks: bindOperation(
        listBusinessPlanSubmissionTasksOperationDefinition,
      ),
      /** Lists your business plans in a catalog, most recently updated first. You can filter the results by status, name, location, and end date. If the response includes NextToken, call the operation again with that token to get the next page. This call returns one page. Use listBusinessPlansPages to read subsequent pages. */
      listBusinessPlans: bindOperation(listBusinessPlansOperationDefinition),
      /** Lists connection invitations for the partner account, with optional filtering by status, type, and other criteria. This call returns one page. Use listConnectionInvitationsPages to read subsequent pages. */
      listConnectionInvitations: bindOperation(
        listConnectionInvitationsOperationDefinition,
      ),
      /** Lists active connections for the partner account, with optional filtering by connection type and participant. This call returns one page. Use listConnectionsPages to read subsequent pages. */
      listConnections: bindOperation(listConnectionsOperationDefinition),
      /** Lists partner accounts in the catalog, providing a summary view of all partners. This call returns one page. Use listPartnersPages to read subsequent pages. */
      listPartners: bindOperation(listPartnersOperationDefinition),
      /** Lists all tags associated with a specific AWS Partner Central Account resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates the alliance lead contact information for a partner account. */
      putAllianceLeadContact: bindOperation(putAllianceLeadContactOperation()),
      /** Updates your business plan settings for a catalog. To allow AWS to make changes to your business plans in the catalog, set AllowAwsEngagement to ENABLED. To stop allowing changes, set it to DISABLED. The setting doesn't affect AWS access to view your plans. */
      putBusinessPlanSettings: bindOperation(
        putBusinessPlanSettingsOperation(),
      ),
      /** Sets the visibility level for a partner profile, controlling who can view the profile information. */
      putProfileVisibility: bindOperation(putProfileVisibilityOperation()),
      /** Rejects a connection invitation from another partner, declining the partnership request. */
      rejectConnectionInvitation: bindOperation(
        rejectConnectionInvitationOperation(),
      ),
      /** Sends an email verification code to the specified email address for account verification purposes. Success means AWS accepted the request. */
      sendEmailVerificationCode: bindOperation(
        sendEmailVerificationCodeOperation(),
      ),
      /** Starts a task that attaches a file to a business plan. In FileUrl, provide an HTTPS URL for the file. The plan must be in DRAFT or ACTIVE status. */
      startBusinessPlanAttachmentImportTask: bindOperation(
        startBusinessPlanAttachmentImportTaskOperation(),
      ),
      /** Submits a business plan in DRAFT status for AWS review. The plan status changes to IN_REVIEW, and the task status is IN_PROGRESS. To get the result of the review, call GetBusinessPlanSubmissionTask. */
      startBusinessPlanSubmissionTask: bindOperation(
        startBusinessPlanSubmissionTaskOperation(),
      ),
      /** Initiates a profile update task to modify partner profile information asynchronously. */
      startProfileUpdateTask: bindOperation(startProfileUpdateTaskOperation()),
      /** Initiates an asynchronous task to associate your partner qualifications with a primary account. You must be a subsidiary of the primary account with an active subsidiary connection. Use GetQualificationsAssociationTask to monitor task progress. */
      startQualificationsAssociationTask: bindOperation(
        startQualificationsAssociationTaskOperation(),
      ),
      /** Initiates an asynchronous task to disassociate your partner qualifications from a primary account. You must currently be associated and cannot disassociate if you are the primary partner. Use GetQualificationsDisassociationTask to monitor task progress. */
      startQualificationsDisassociationTask: bindOperation(
        startQualificationsDisassociationTaskOperation(),
      ),
      /** Initiates a new verification process for a partner account. This operation begins the verification workflow for either business registration or individual registrant identity verification as required by AWS Partner Central. */
      startVerification: bindOperation(startVerificationOperation()),
      /** Adds or updates tags for a specified AWS Partner Central Account resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes specified tags from an AWS Partner Central Account resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a business plan and returns the updated plan. Only the fields that you provide change. The plan must be in DRAFT or ACTIVE status. If you change EndedAt, the new end date must be in the same UTC calendar year as the current one. */
      updateBusinessPlan: bindOperation(updateBusinessPlanOperation()),
      /** Updates an item in a business plan and returns the updated item. Only the fields that you provide change. ContributesToItemIds and Keywords are exceptions: a list that you provide replaces the current list. The plan must be in DRAFT or ACTIVE status, and you can't change the item's Type. */
      updateBusinessPlanItem: bindOperation(updateBusinessPlanItemOperation()),
      /** Updates the connection preferences for a partner account, modifying access settings and exclusions. */
      updateConnectionPreferences: bindOperation(
        updateConnectionPreferencesOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBusinessPlanAssociationsPages: bindOperationPages(
        listBusinessPlanAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBusinessPlanAttachmentImportTasksPages: bindOperationPages(
        listBusinessPlanAttachmentImportTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBusinessPlanAttachmentsPages: bindOperationPages(
        listBusinessPlanAttachmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBusinessPlanHistoryPages: bindOperationPages(
        listBusinessPlanHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBusinessPlanItemsPages: bindOperationPages(
        listBusinessPlanItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBusinessPlanSubmissionTasksPages: bindOperationPages(
        listBusinessPlanSubmissionTasksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBusinessPlansPages: bindOperationPages(
        listBusinessPlansOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectionInvitationsPages: bindOperationPages(
        listConnectionInvitationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectionsPages: bindOperationPages(
        listConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPartnersPages: bindOperationPages(listPartnersOperationDefinition),
    };
  },
);
