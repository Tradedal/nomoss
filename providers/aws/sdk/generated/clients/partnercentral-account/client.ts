import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptConnectionInvitationRequest as Schemas_AcceptConnectionInvitationRequest,
  AcceptConnectionInvitationResponse as Schemas_AcceptConnectionInvitationResponse,
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateAwsTrainingCertificationEmailDomainRequest as Schemas_AssociateAwsTrainingCertificationEmailDomainRequest,
  CancelConnectionInvitationRequest as Schemas_CancelConnectionInvitationRequest,
  CancelConnectionInvitationResponse as Schemas_CancelConnectionInvitationResponse,
  CancelConnectionRequest as Schemas_CancelConnectionRequest,
  CancelConnectionResponse as Schemas_CancelConnectionResponse,
  CancelProfileUpdateTaskRequest as Schemas_CancelProfileUpdateTaskRequest,
  CancelProfileUpdateTaskResponse as Schemas_CancelProfileUpdateTaskResponse,
  ConflictException as Schemas_ConflictException,
  CreateConnectionInvitationRequest as Schemas_CreateConnectionInvitationRequest,
  CreateConnectionInvitationResponse as Schemas_CreateConnectionInvitationResponse,
  CreatePartnerRequest as Schemas_CreatePartnerRequest,
  CreatePartnerResponse as Schemas_CreatePartnerResponse,
  DisassociateAwsTrainingCertificationEmailDomainRequest as Schemas_DisassociateAwsTrainingCertificationEmailDomainRequest,
  GetAllianceLeadContactRequest as Schemas_GetAllianceLeadContactRequest,
  GetAllianceLeadContactResponse as Schemas_GetAllianceLeadContactResponse,
  GetConnectionInvitationRequest as Schemas_GetConnectionInvitationRequest,
  GetConnectionInvitationResponse as Schemas_GetConnectionInvitationResponse,
  GetConnectionPreferencesRequest as Schemas_GetConnectionPreferencesRequest,
  GetConnectionPreferencesResponse as Schemas_GetConnectionPreferencesResponse,
  GetConnectionRequest as Schemas_GetConnectionRequest,
  GetConnectionResponse as Schemas_GetConnectionResponse,
  GetPartnerRequest as Schemas_GetPartnerRequest,
  GetPartnerResponse as Schemas_GetPartnerResponse,
  GetProfileUpdateTaskRequest as Schemas_GetProfileUpdateTaskRequest,
  GetProfileUpdateTaskResponse as Schemas_GetProfileUpdateTaskResponse,
  GetProfileVisibilityRequest as Schemas_GetProfileVisibilityRequest,
  GetProfileVisibilityResponse as Schemas_GetProfileVisibilityResponse,
  GetQualificationsAssociationDetailsRequest as Schemas_GetQualificationsAssociationDetailsRequest,
  GetQualificationsAssociationDetailsResponse as Schemas_GetQualificationsAssociationDetailsResponse,
  GetQualificationsAssociationTaskRequest as Schemas_GetQualificationsAssociationTaskRequest,
  GetQualificationsAssociationTaskResponse as Schemas_GetQualificationsAssociationTaskResponse,
  GetQualificationsDisassociationTaskRequest as Schemas_GetQualificationsDisassociationTaskRequest,
  GetQualificationsDisassociationTaskResponse as Schemas_GetQualificationsDisassociationTaskResponse,
  GetVerificationRequest as Schemas_GetVerificationRequest,
  GetVerificationResponse as Schemas_GetVerificationResponse,
  InternalServerException as Schemas_InternalServerException,
  ListConnectionInvitationsRequest as Schemas_ListConnectionInvitationsRequest,
  ListConnectionInvitationsResponse as Schemas_ListConnectionInvitationsResponse,
  ListConnectionsRequest as Schemas_ListConnectionsRequest,
  ListConnectionsResponse as Schemas_ListConnectionsResponse,
  ListPartnersRequest as Schemas_ListPartnersRequest,
  ListPartnersResponse as Schemas_ListPartnersResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  PutAllianceLeadContactRequest as Schemas_PutAllianceLeadContactRequest,
  PutAllianceLeadContactResponse as Schemas_PutAllianceLeadContactResponse,
  PutProfileVisibilityRequest as Schemas_PutProfileVisibilityRequest,
  PutProfileVisibilityResponse as Schemas_PutProfileVisibilityResponse,
  RejectConnectionInvitationRequest as Schemas_RejectConnectionInvitationRequest,
  RejectConnectionInvitationResponse as Schemas_RejectConnectionInvitationResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendEmailVerificationCodeRequest as Schemas_SendEmailVerificationCodeRequest,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartProfileUpdateTaskRequest as Schemas_StartProfileUpdateTaskRequest,
  StartProfileUpdateTaskResponse as Schemas_StartProfileUpdateTaskResponse,
  StartQualificationsAssociationTaskRequest as Schemas_StartQualificationsAssociationTaskRequest,
  StartQualificationsAssociationTaskResponse as Schemas_StartQualificationsAssociationTaskResponse,
  StartQualificationsDisassociationTaskRequest as Schemas_StartQualificationsDisassociationTaskRequest,
  StartQualificationsDisassociationTaskResponse as Schemas_StartQualificationsDisassociationTaskResponse,
  StartVerificationRequest as Schemas_StartVerificationRequest,
  StartVerificationResponse as Schemas_StartVerificationResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateConnectionPreferencesRequest as Schemas_UpdateConnectionPreferencesRequest,
  UpdateConnectionPreferencesResponse as Schemas_UpdateConnectionPreferencesResponse,
  ValidationException as Schemas_ValidationException,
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
  schema: Schemas_ValidationException,
};

const partnerCentralAccountErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const partnerCentralAccountErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const partnerCentralAccountErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const partnerCentralAccountErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const partnerCentralAccountErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const partnerCentralAccountErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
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
      payload: Schemas_AcceptConnectionInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AcceptConnectionInvitationRequest,
    output: Schemas_AcceptConnectionInvitationResponse,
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
      payload: Schemas_AssociateAwsTrainingCertificationEmailDomainRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateAwsTrainingCertificationEmailDomainRequest,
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
      payload: Schemas_CancelConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelConnectionRequest,
    output: Schemas_CancelConnectionResponse,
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
      payload: Schemas_CancelConnectionInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelConnectionInvitationRequest,
    output: Schemas_CancelConnectionInvitationResponse,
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
      payload: Schemas_CancelProfileUpdateTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelProfileUpdateTaskRequest,
    output: Schemas_CancelProfileUpdateTaskResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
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
      payload: Schemas_CreateConnectionInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateConnectionInvitationRequest,
    output: Schemas_CreateConnectionInvitationResponse,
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
      payload: Schemas_CreatePartnerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreatePartnerRequest,
    output: Schemas_CreatePartnerResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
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
      payload:
        Schemas_DisassociateAwsTrainingCertificationEmailDomainRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_DisassociateAwsTrainingCertificationEmailDomainRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
      partnerCentralAccountErrorConflictException,
      partnerCentralAccountErrorThrottlingException,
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
      payload: Schemas_GetAllianceLeadContactRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAllianceLeadContactRequest,
    output: Schemas_GetAllianceLeadContactResponse,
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
      payload: Schemas_GetConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetConnectionRequest,
    output: Schemas_GetConnectionResponse,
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
      payload: Schemas_GetConnectionInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetConnectionInvitationRequest,
    output: Schemas_GetConnectionInvitationResponse,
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
      payload: Schemas_GetConnectionPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetConnectionPreferencesRequest,
    output: Schemas_GetConnectionPreferencesResponse,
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
      payload: Schemas_GetPartnerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPartnerRequest,
    output: Schemas_GetPartnerResponse,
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
      payload: Schemas_GetProfileUpdateTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetProfileUpdateTaskRequest,
    output: Schemas_GetProfileUpdateTaskResponse,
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
      payload: Schemas_GetProfileVisibilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetProfileVisibilityRequest,
    output: Schemas_GetProfileVisibilityResponse,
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
      payload: Schemas_GetQualificationsAssociationDetailsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetQualificationsAssociationDetailsRequest,
    output: Schemas_GetQualificationsAssociationDetailsResponse,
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
      payload: Schemas_GetQualificationsAssociationTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetQualificationsAssociationTaskRequest,
    output: Schemas_GetQualificationsAssociationTaskResponse,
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
      payload: Schemas_GetQualificationsDisassociationTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetQualificationsDisassociationTaskRequest,
    output: Schemas_GetQualificationsDisassociationTaskResponse,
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
      payload: Schemas_GetVerificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetVerificationRequest,
    output: Schemas_GetVerificationResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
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
      payload: Schemas_ListConnectionInvitationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListConnectionInvitationsRequest,
    output: Schemas_ListConnectionInvitationsResponse,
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
      payload: Schemas_ListConnectionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListConnectionsRequest,
    output: Schemas_ListConnectionsResponse,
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
      payload: Schemas_ListPartnersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListPartnersRequest,
    output: Schemas_ListPartnersResponse,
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
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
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
      payload: Schemas_PutAllianceLeadContactRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutAllianceLeadContactRequest,
    output: Schemas_PutAllianceLeadContactResponse,
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorAccessDeniedException,
      partnerCentralAccountErrorResourceNotFoundException,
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
      payload: Schemas_PutProfileVisibilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutProfileVisibilityRequest,
    output: Schemas_PutProfileVisibilityResponse,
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
      payload: Schemas_RejectConnectionInvitationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RejectConnectionInvitationRequest,
    output: Schemas_RejectConnectionInvitationResponse,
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
      payload: Schemas_SendEmailVerificationCodeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendEmailVerificationCodeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      partnerCentralAccountErrorValidationException,
      partnerCentralAccountErrorServiceQuotaExceededException,
      partnerCentralAccountErrorAccessDeniedException,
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
      payload: Schemas_StartProfileUpdateTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartProfileUpdateTaskRequest,
    output: Schemas_StartProfileUpdateTaskResponse,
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
      payload: Schemas_StartQualificationsAssociationTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartQualificationsAssociationTaskRequest,
    output: Schemas_StartQualificationsAssociationTaskResponse,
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
      payload: Schemas_StartQualificationsDisassociationTaskRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartQualificationsDisassociationTaskRequest,
    output: Schemas_StartQualificationsDisassociationTaskResponse,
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
      payload: Schemas_StartVerificationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartVerificationRequest,
    output: Schemas_StartVerificationResponse,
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
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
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
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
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
      payload: Schemas_UpdateConnectionPreferencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateConnectionPreferencesRequest,
    output: Schemas_UpdateConnectionPreferencesResponse,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      acceptConnectionInvitationOperation(),
    ),
  );

/** Associates an email domain with AWS training and certification for the partner account, enabling automatic verification of employee certifications. Success means AWS accepted the request. */
export const makeAssociateAwsTrainingCertificationEmailDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      associateAwsTrainingCertificationEmailDomainOperation(),
    ),
  );

/** Cancels an existing connection between partners, terminating the partnership relationship. */
export const makeCancelConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      cancelConnectionOperation(),
    ),
  );

/** Cancels a pending connection invitation before it has been accepted or rejected. */
export const makeCancelConnectionInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      cancelConnectionInvitationOperation(),
    ),
  );

/** Cancels an in-progress profile update task, stopping any pending changes to the partner profile. */
export const makeCancelProfileUpdateTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      cancelProfileUpdateTaskOperation(),
    ),
  );

/** Creates a new connection invitation to establish a partnership with another organization. */
export const makeCreateConnectionInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      createConnectionInvitationOperation(),
    ),
  );

/** Creates a new partner account in the AWS Partner Network with the specified details and configuration. */
export const makeCreatePartner = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(createPartnerOperation()),
  );

/** Removes the association between an email domain and AWS training and certification for the partner account. Success means AWS accepted the request. */
export const makeDisassociateAwsTrainingCertificationEmailDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      disassociateAwsTrainingCertificationEmailDomainOperation(),
    ),
  );

/** Retrieves the alliance lead contact information for a partner account. */
export const makeGetAllianceLeadContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getAllianceLeadContactOperation(),
    ),
  );

/** Retrieves detailed information about a specific connection between partners. */
export const makeGetConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(getConnectionOperation()),
  );

/** Retrieves detailed information about a specific connection invitation. */
export const makeGetConnectionInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getConnectionInvitationOperation(),
    ),
  );

/** Retrieves the connection preferences for a partner account, including access settings and exclusions. */
export const makeGetConnectionPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getConnectionPreferencesOperation(),
    ),
  );

/** Retrieves detailed information about a specific partner account. */
export const makeGetPartner = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(getPartnerOperation()),
  );

/** Retrieves information about a specific profile update task. */
export const makeGetProfileUpdateTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getProfileUpdateTaskOperation(),
    ),
  );

/** Retrieves the visibility settings for a partner profile, determining who can see the profile information. */
export const makeGetProfileVisibility = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getProfileVisibilityOperation(),
    ),
  );

/** Returns your current qualifications association status, the primary partner, and the full list of partners associated under the primary partner. */
export const makeGetQualificationsAssociationDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getQualificationsAssociationDetailsOperation(),
    ),
  );

/** Retrieves the status and details of the most recent qualifications association task for your partner account. Use this operation to poll the progress of an association task initiated by StartQualificationsAssociationTask. */
export const makeGetQualificationsAssociationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getQualificationsAssociationTaskOperation(),
    ),
  );

/** Retrieves the status and details of the most recent qualifications disassociation task for your partner account. Use this operation to poll the progress of a disassociation task initiated by StartQualificationsDisassociationTask. */
export const makeGetQualificationsDisassociationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      getQualificationsDisassociationTaskOperation(),
    ),
  );

/** Retrieves the current status and details of a verification process for a partner account. This operation allows partners to check the progress and results of business or registrant verification processes. */
export const makeGetVerification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(getVerificationOperation()),
  );

/** Lists connection invitations for the partner account, with optional filtering by status, type, and other criteria. This call returns one page. Use listConnectionInvitationsPages to read subsequent pages. */
export const makeListConnectionInvitations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listConnectionInvitationsOperation(),
    ),
  );

/** Lists active connections for the partner account, with optional filtering by connection type and participant. This call returns one page. Use listConnectionsPages to read subsequent pages. */
export const makeListConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(listConnectionsOperation()),
  );

/** Lists partner accounts in the catalog, providing a summary view of all partners. This call returns one page. Use listPartnersPages to read subsequent pages. */
export const makeListPartners = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(listPartnersOperation()),
  );

/** Lists all tags associated with a specific AWS Partner Central Account resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates the alliance lead contact information for a partner account. */
export const makePutAllianceLeadContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      putAllianceLeadContactOperation(),
    ),
  );

/** Sets the visibility level for a partner profile, controlling who can view the profile information. */
export const makePutProfileVisibility = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      putProfileVisibilityOperation(),
    ),
  );

/** Rejects a connection invitation from another partner, declining the partnership request. */
export const makeRejectConnectionInvitation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      rejectConnectionInvitationOperation(),
    ),
  );

/** Sends an email verification code to the specified email address for account verification purposes. Success means AWS accepted the request. */
export const makeSendEmailVerificationCode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      sendEmailVerificationCodeOperation(),
    ),
  );

/** Initiates a profile update task to modify partner profile information asynchronously. */
export const makeStartProfileUpdateTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startProfileUpdateTaskOperation(),
    ),
  );

/** Initiates an asynchronous task to associate your partner qualifications with a primary account. You must be a subsidiary of the primary account with an active subsidiary connection. Use GetQualificationsAssociationTask to monitor task progress. */
export const makeStartQualificationsAssociationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startQualificationsAssociationTaskOperation(),
    ),
  );

/** Initiates an asynchronous task to disassociate your partner qualifications from a primary account. You must currently be associated and cannot disassociate if you are the primary partner. Use GetQualificationsDisassociationTask to monitor task progress. */
export const makeStartQualificationsDisassociationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startQualificationsDisassociationTaskOperation(),
    ),
  );

/** Initiates a new verification process for a partner account. This operation begins the verification workflow for either business registration or individual registrant identity verification as required by AWS Partner Central. */
export const makeStartVerification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      startVerificationOperation(),
    ),
  );

/** Adds or updates tags for a specified AWS Partner Central Account resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(tagResourceOperation()),
  );

/** Removes specified tags from an AWS Partner Central Account resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(untagResourceOperation()),
  );

/** Updates the connection preferences for a partner account, modifying access settings and exclusions. */
export const makeUpdateConnectionPreferences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(partnerCentralAccountService)(
      updateConnectionPreferencesOperation(),
    ),
  );

/** The makePartnerCentralAccountClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePartnerCentralAccountClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(partnerCentralAccountService);
    const bindOperationPages = aws.bindOperationPages(
      partnerCentralAccountService,
    );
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
      /** Creates a new connection invitation to establish a partnership with another organization. */
      createConnectionInvitation: bindOperation(
        createConnectionInvitationOperation(),
      ),
      /** Creates a new partner account in the AWS Partner Network with the specified details and configuration. */
      createPartner: bindOperation(createPartnerOperation()),
      /** Removes the association between an email domain and AWS training and certification for the partner account. Success means AWS accepted the request. */
      disassociateAwsTrainingCertificationEmailDomain: bindOperation(
        disassociateAwsTrainingCertificationEmailDomainOperation(),
      ),
      /** Retrieves the alliance lead contact information for a partner account. */
      getAllianceLeadContact: bindOperation(getAllianceLeadContactOperation()),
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
      /** Updates the connection preferences for a partner account, modifying access settings and exclusions. */
      updateConnectionPreferences: bindOperation(
        updateConnectionPreferencesOperation(),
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
