import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateAccessRequest as Schemas_CreateAccessRequest,
  CreateAccessResponse as Schemas_CreateAccessResponse,
  CreateAgreementRequest as Schemas_CreateAgreementRequest,
  CreateAgreementResponse as Schemas_CreateAgreementResponse,
  CreateConnectorRequest as Schemas_CreateConnectorRequest,
  CreateConnectorResponse as Schemas_CreateConnectorResponse,
  CreateProfileRequest as Schemas_CreateProfileRequest,
  CreateProfileResponse as Schemas_CreateProfileResponse,
  CreateServerRequest as Schemas_CreateServerRequest,
  CreateServerResponse as Schemas_CreateServerResponse,
  CreateUserRequest as Schemas_CreateUserRequest,
  CreateUserResponse as Schemas_CreateUserResponse,
  CreateWebAppRequest as Schemas_CreateWebAppRequest,
  CreateWebAppResponse as Schemas_CreateWebAppResponse,
  CreateWorkflowRequest as Schemas_CreateWorkflowRequest,
  CreateWorkflowResponse as Schemas_CreateWorkflowResponse,
  DeleteAccessRequest as Schemas_DeleteAccessRequest,
  DeleteAgreementRequest as Schemas_DeleteAgreementRequest,
  DeleteCertificateRequest as Schemas_DeleteCertificateRequest,
  DeleteConnectorRequest as Schemas_DeleteConnectorRequest,
  DeleteHostKeyRequest as Schemas_DeleteHostKeyRequest,
  DeleteProfileRequest as Schemas_DeleteProfileRequest,
  DeleteServerRequest as Schemas_DeleteServerRequest,
  DeleteSshPublicKeyRequest as Schemas_DeleteSshPublicKeyRequest,
  DeleteUserRequest as Schemas_DeleteUserRequest,
  DeleteWebAppCustomizationRequest as Schemas_DeleteWebAppCustomizationRequest,
  DeleteWebAppRequest as Schemas_DeleteWebAppRequest,
  DeleteWorkflowRequest as Schemas_DeleteWorkflowRequest,
  DescribeAccessRequest as Schemas_DescribeAccessRequest,
  DescribeAccessResponse as Schemas_DescribeAccessResponse,
  DescribeAgreementRequest as Schemas_DescribeAgreementRequest,
  DescribeAgreementResponse as Schemas_DescribeAgreementResponse,
  DescribeCertificateRequest as Schemas_DescribeCertificateRequest,
  DescribeCertificateResponse as Schemas_DescribeCertificateResponse,
  DescribeConnectorRequest as Schemas_DescribeConnectorRequest,
  DescribeConnectorResponse as Schemas_DescribeConnectorResponse,
  DescribeExecutionRequest as Schemas_DescribeExecutionRequest,
  DescribeExecutionResponse as Schemas_DescribeExecutionResponse,
  DescribeHostKeyRequest as Schemas_DescribeHostKeyRequest,
  DescribeHostKeyResponse as Schemas_DescribeHostKeyResponse,
  DescribeProfileRequest as Schemas_DescribeProfileRequest,
  DescribeProfileResponse as Schemas_DescribeProfileResponse,
  DescribeSecurityPolicyRequest as Schemas_DescribeSecurityPolicyRequest,
  DescribeSecurityPolicyResponse as Schemas_DescribeSecurityPolicyResponse,
  DescribeServerRequest as Schemas_DescribeServerRequest,
  DescribeServerResponse as Schemas_DescribeServerResponse,
  DescribeUserRequest as Schemas_DescribeUserRequest,
  DescribeUserResponse as Schemas_DescribeUserResponse,
  DescribeWebAppCustomizationRequest as Schemas_DescribeWebAppCustomizationRequest,
  DescribeWebAppCustomizationResponse as Schemas_DescribeWebAppCustomizationResponse,
  DescribeWebAppRequest as Schemas_DescribeWebAppRequest,
  DescribeWebAppResponse as Schemas_DescribeWebAppResponse,
  DescribeWorkflowRequest as Schemas_DescribeWorkflowRequest,
  DescribeWorkflowResponse as Schemas_DescribeWorkflowResponse,
  ImportCertificateRequest as Schemas_ImportCertificateRequest,
  ImportCertificateResponse as Schemas_ImportCertificateResponse,
  ImportHostKeyRequest as Schemas_ImportHostKeyRequest,
  ImportHostKeyResponse as Schemas_ImportHostKeyResponse,
  ImportSshPublicKeyRequest as Schemas_ImportSshPublicKeyRequest,
  ImportSshPublicKeyResponse as Schemas_ImportSshPublicKeyResponse,
  InternalServiceError as Schemas_InternalServiceError,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListAccessesRequest as Schemas_ListAccessesRequest,
  ListAccessesResponse as Schemas_ListAccessesResponse,
  ListAgreementsRequest as Schemas_ListAgreementsRequest,
  ListAgreementsResponse as Schemas_ListAgreementsResponse,
  ListCertificatesRequest as Schemas_ListCertificatesRequest,
  ListCertificatesResponse as Schemas_ListCertificatesResponse,
  ListConnectorsRequest as Schemas_ListConnectorsRequest,
  ListConnectorsResponse as Schemas_ListConnectorsResponse,
  ListExecutionsRequest as Schemas_ListExecutionsRequest,
  ListExecutionsResponse as Schemas_ListExecutionsResponse,
  ListFileTransferResultsRequest as Schemas_ListFileTransferResultsRequest,
  ListFileTransferResultsResponse as Schemas_ListFileTransferResultsResponse,
  ListHostKeysRequest as Schemas_ListHostKeysRequest,
  ListHostKeysResponse as Schemas_ListHostKeysResponse,
  ListProfilesRequest as Schemas_ListProfilesRequest,
  ListProfilesResponse as Schemas_ListProfilesResponse,
  ListSecurityPoliciesRequest as Schemas_ListSecurityPoliciesRequest,
  ListSecurityPoliciesResponse as Schemas_ListSecurityPoliciesResponse,
  ListServersRequest as Schemas_ListServersRequest,
  ListServersResponse as Schemas_ListServersResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListUsersRequest as Schemas_ListUsersRequest,
  ListUsersResponse as Schemas_ListUsersResponse,
  ListWebAppsRequest as Schemas_ListWebAppsRequest,
  ListWebAppsResponse as Schemas_ListWebAppsResponse,
  ListWorkflowsRequest as Schemas_ListWorkflowsRequest,
  ListWorkflowsResponse as Schemas_ListWorkflowsResponse,
  ResourceExistsException as Schemas_ResourceExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendWorkflowStepStateRequest as Schemas_SendWorkflowStepStateRequest,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartDirectoryListingRequest as Schemas_StartDirectoryListingRequest,
  StartDirectoryListingResponse as Schemas_StartDirectoryListingResponse,
  StartFileTransferRequest as Schemas_StartFileTransferRequest,
  StartFileTransferResponse as Schemas_StartFileTransferResponse,
  StartRemoteDeleteRequest as Schemas_StartRemoteDeleteRequest,
  StartRemoteDeleteResponse as Schemas_StartRemoteDeleteResponse,
  StartRemoteMoveRequest as Schemas_StartRemoteMoveRequest,
  StartRemoteMoveResponse as Schemas_StartRemoteMoveResponse,
  StartServerRequest as Schemas_StartServerRequest,
  StopServerRequest as Schemas_StopServerRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TestConnectionRequest as Schemas_TestConnectionRequest,
  TestConnectionResponse as Schemas_TestConnectionResponse,
  TestIdentityProviderRequest as Schemas_TestIdentityProviderRequest,
  TestIdentityProviderResponse as Schemas_TestIdentityProviderResponse,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccessRequest as Schemas_UpdateAccessRequest,
  UpdateAccessResponse as Schemas_UpdateAccessResponse,
  UpdateAgreementRequest as Schemas_UpdateAgreementRequest,
  UpdateAgreementResponse as Schemas_UpdateAgreementResponse,
  UpdateCertificateRequest as Schemas_UpdateCertificateRequest,
  UpdateCertificateResponse as Schemas_UpdateCertificateResponse,
  UpdateConnectorRequest as Schemas_UpdateConnectorRequest,
  UpdateConnectorResponse as Schemas_UpdateConnectorResponse,
  UpdateHostKeyRequest as Schemas_UpdateHostKeyRequest,
  UpdateHostKeyResponse as Schemas_UpdateHostKeyResponse,
  UpdateProfileRequest as Schemas_UpdateProfileRequest,
  UpdateProfileResponse as Schemas_UpdateProfileResponse,
  UpdateServerRequest as Schemas_UpdateServerRequest,
  UpdateServerResponse as Schemas_UpdateServerResponse,
  UpdateUserRequest as Schemas_UpdateUserRequest,
  UpdateUserResponse as Schemas_UpdateUserResponse,
  UpdateWebAppCustomizationRequest as Schemas_UpdateWebAppCustomizationRequest,
  UpdateWebAppCustomizationResponse as Schemas_UpdateWebAppCustomizationResponse,
  UpdateWebAppRequest as Schemas_UpdateWebAppRequest,
  UpdateWebAppResponse as Schemas_UpdateWebAppResponse,
} from "./schemas.js";

export const transferService: AwsServiceDefinition = {
  service: "com.amazonaws.transfer#TransferService",
  version: "2018-11-05",
  protocol: "awsJson1_1",
  signingName: "transfer",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transfer.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://transfer.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transfer.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transfer.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transfer.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transfer.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transfer-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://transfer-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transfer-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transfer-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transfer-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transfer-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transfer.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://transfer.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transfer.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transfer.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transfer.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transfer.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://transfer-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://transfer-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://transfer-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://transfer-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://transfer-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://transfer-fips.{region}.api.amazonwebservices.eu",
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

const transferErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const transferErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const transferErrorResourceExistsException = {
  name: "ResourceExistsException",
  retryable: null,
  schema: Schemas_ResourceExistsException,
};

const transferErrorInternalServiceError = {
  name: "InternalServiceError",
  retryable: null,
  schema: Schemas_InternalServiceError,
};

const transferErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  code: "ServiceUnavailable",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const transferErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const transferErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDenied",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const transferErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const transferErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const createAccessOperation = () =>
  ({
    name: "CreateAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.CreateAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAccessRequest,
    output: Schemas_CreateAccessResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const createAgreementOperation = () =>
  ({
    name: "CreateAgreement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.CreateAgreement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAgreementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAgreementRequest,
    output: Schemas_CreateAgreementResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const createConnectorOperation = () =>
  ({
    name: "CreateConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.CreateConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateConnectorRequest,
    output: Schemas_CreateConnectorResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const createProfileOperation = () =>
  ({
    name: "CreateProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.CreateProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateProfileRequest,
    output: Schemas_CreateProfileResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const createServerOperation = () =>
  ({
    name: "CreateServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.CreateServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateServerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateServerRequest,
    output: Schemas_CreateServerResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.CreateUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateUserRequest,
    output: Schemas_CreateUserResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const createWebAppOperation = () =>
  ({
    name: "CreateWebApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.CreateWebApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWebAppRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWebAppRequest,
    output: Schemas_CreateWebAppResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
    ],
  }) as const;

const createWorkflowOperation = () =>
  ({
    name: "CreateWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.CreateWorkflow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateWorkflowRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateWorkflowRequest,
    output: Schemas_CreateWorkflowResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteAccessOperation = () =>
  ({
    name: "DeleteAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAccessRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteAgreementOperation = () =>
  ({
    name: "DeleteAgreement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteAgreement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAgreementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAgreementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteCertificateOperation = () =>
  ({
    name: "DeleteCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCertificateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteConnectorOperation = () =>
  ({
    name: "DeleteConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteConnectorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteHostKeyOperation = () =>
  ({
    name: "DeleteHostKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteHostKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteHostKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteHostKeyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteProfileOperation = () =>
  ({
    name: "DeleteProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProfileRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteServerOperation = () =>
  ({
    name: "DeleteServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteServerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteServerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteSshPublicKeyOperation = () =>
  ({
    name: "DeleteSshPublicKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteSshPublicKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSshPublicKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSshPublicKeyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const deleteWebAppOperation = () =>
  ({
    name: "DeleteWebApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteWebApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWebAppRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWebAppRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
    ],
  }) as const;

const deleteWebAppCustomizationOperation = () =>
  ({
    name: "DeleteWebAppCustomization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteWebAppCustomization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWebAppCustomizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWebAppCustomizationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorConflictException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
    ],
  }) as const;

const deleteWorkflowOperation = () =>
  ({
    name: "DeleteWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DeleteWorkflow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteWorkflowRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteWorkflowRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeAccessOperation = () =>
  ({
    name: "DescribeAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAccessRequest,
    output: Schemas_DescribeAccessResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeAgreementOperation = () =>
  ({
    name: "DescribeAgreement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeAgreement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAgreementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAgreementRequest,
    output: Schemas_DescribeAgreementResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeCertificateOperation = () =>
  ({
    name: "DescribeCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCertificateRequest,
    output: Schemas_DescribeCertificateResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeConnectorOperation = () =>
  ({
    name: "DescribeConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeConnectorRequest,
    output: Schemas_DescribeConnectorResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeExecutionOperation = () =>
  ({
    name: "DescribeExecution",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeExecution",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeExecutionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeExecutionRequest,
    output: Schemas_DescribeExecutionResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeHostKeyOperation = () =>
  ({
    name: "DescribeHostKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeHostKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeHostKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeHostKeyRequest,
    output: Schemas_DescribeHostKeyResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeProfileOperation = () =>
  ({
    name: "DescribeProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProfileRequest,
    output: Schemas_DescribeProfileResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeSecurityPolicyOperation = () =>
  ({
    name: "DescribeSecurityPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeSecurityPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSecurityPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSecurityPolicyRequest,
    output: Schemas_DescribeSecurityPolicyResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeServerOperation = () =>
  ({
    name: "DescribeServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeServerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeServerRequest,
    output: Schemas_DescribeServerResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeUserOperation = () =>
  ({
    name: "DescribeUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeUserRequest,
    output: Schemas_DescribeUserResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const describeWebAppOperation = () =>
  ({
    name: "DescribeWebApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeWebApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWebAppRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWebAppRequest,
    output: Schemas_DescribeWebAppResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
    ],
  }) as const;

const describeWebAppCustomizationOperation = () =>
  ({
    name: "DescribeWebAppCustomization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeWebAppCustomization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWebAppCustomizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWebAppCustomizationRequest,
    output: Schemas_DescribeWebAppCustomizationResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
    ],
  }) as const;

const describeWorkflowOperation = () =>
  ({
    name: "DescribeWorkflow",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.DescribeWorkflow",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeWorkflowRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeWorkflowRequest,
    output: Schemas_DescribeWorkflowResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const importCertificateOperation = () =>
  ({
    name: "ImportCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ImportCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportCertificateRequest,
    output: Schemas_ImportCertificateResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const importHostKeyOperation = () =>
  ({
    name: "ImportHostKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ImportHostKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportHostKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportHostKeyRequest,
    output: Schemas_ImportHostKeyResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const importSshPublicKeyOperation = () =>
  ({
    name: "ImportSshPublicKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ImportSshPublicKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ImportSshPublicKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ImportSshPublicKeyRequest,
    output: Schemas_ImportSshPublicKeyResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listAccessesOperation = () =>
  ({
    name: "ListAccesses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListAccesses",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAccessesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAccessesRequest,
    output: Schemas_ListAccessesResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listAgreementsOperation = () =>
  ({
    name: "ListAgreements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListAgreements",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAgreementsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAgreementsRequest,
    output: Schemas_ListAgreementsResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listCertificatesOperation = () =>
  ({
    name: "ListCertificates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListCertificates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCertificatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCertificatesRequest,
    output: Schemas_ListCertificatesResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listConnectorsOperation = () =>
  ({
    name: "ListConnectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListConnectors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListConnectorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListConnectorsRequest,
    output: Schemas_ListConnectorsResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listExecutionsOperation = () =>
  ({
    name: "ListExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListExecutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListExecutionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExecutionsRequest,
    output: Schemas_ListExecutionsResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listFileTransferResultsOperation = () =>
  ({
    name: "ListFileTransferResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListFileTransferResults",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFileTransferResultsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFileTransferResultsRequest,
    output: Schemas_ListFileTransferResultsResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listHostKeysOperation = () =>
  ({
    name: "ListHostKeys",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListHostKeys",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListHostKeysRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListHostKeysRequest,
    output: Schemas_ListHostKeysResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listProfilesOperation = () =>
  ({
    name: "ListProfiles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListProfiles",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListProfilesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListProfilesRequest,
    output: Schemas_ListProfilesResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listSecurityPoliciesOperation = () =>
  ({
    name: "ListSecurityPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListSecurityPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListSecurityPoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListSecurityPoliciesRequest,
    output: Schemas_ListSecurityPoliciesResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listServersOperation = () =>
  ({
    name: "ListServers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListServers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListServersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListServersRequest,
    output: Schemas_ListServersResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListUsers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListUsersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListUsersRequest,
    output: Schemas_ListUsersResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const listWebAppsOperation = () =>
  ({
    name: "ListWebApps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListWebApps",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWebAppsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWebAppsRequest,
    output: Schemas_ListWebAppsResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
    ],
  }) as const;

const listWorkflowsOperation = () =>
  ({
    name: "ListWorkflows",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.ListWorkflows",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkflowsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListWorkflowsRequest,
    output: Schemas_ListWorkflowsResponse,
    errors: [
      transferErrorInvalidNextTokenException,
      transferErrorInvalidRequestException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const sendWorkflowStepStateOperation = () =>
  ({
    name: "SendWorkflowStepState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.SendWorkflowStepState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SendWorkflowStepStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SendWorkflowStepStateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const startDirectoryListingOperation = () =>
  ({
    name: "StartDirectoryListing",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.StartDirectoryListing",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartDirectoryListingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartDirectoryListingRequest,
    output: Schemas_StartDirectoryListingResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const startFileTransferOperation = () =>
  ({
    name: "StartFileTransfer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.StartFileTransfer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartFileTransferRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartFileTransferRequest,
    output: Schemas_StartFileTransferResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const startRemoteDeleteOperation = () =>
  ({
    name: "StartRemoteDelete",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.StartRemoteDelete",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartRemoteDeleteRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartRemoteDeleteRequest,
    output: Schemas_StartRemoteDeleteResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const startRemoteMoveOperation = () =>
  ({
    name: "StartRemoteMove",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.StartRemoteMove",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartRemoteMoveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartRemoteMoveRequest,
    output: Schemas_StartRemoteMoveResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const startServerOperation = () =>
  ({
    name: "StartServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.StartServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartServerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartServerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const stopServerOperation = () =>
  ({
    name: "StopServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.StopServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopServerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopServerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const testConnectionOperation = () =>
  ({
    name: "TestConnection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.TestConnection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TestConnectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TestConnectionRequest,
    output: Schemas_TestConnectionResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const testIdentityProviderOperation = () =>
  ({
    name: "TestIdentityProvider",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.TestIdentityProvider",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TestIdentityProviderRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TestIdentityProviderRequest,
    output: Schemas_TestIdentityProviderResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const updateAccessOperation = () =>
  ({
    name: "UpdateAccess",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateAccess",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAccessRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAccessRequest,
    output: Schemas_UpdateAccessResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const updateAgreementOperation = () =>
  ({
    name: "UpdateAgreement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateAgreement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAgreementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAgreementRequest,
    output: Schemas_UpdateAgreementResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const updateCertificateOperation = () =>
  ({
    name: "UpdateCertificate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateCertificate",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCertificateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCertificateRequest,
    output: Schemas_UpdateCertificateResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const updateConnectorOperation = () =>
  ({
    name: "UpdateConnector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateConnector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateConnectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateConnectorRequest,
    output: Schemas_UpdateConnectorResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const updateHostKeyOperation = () =>
  ({
    name: "UpdateHostKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateHostKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateHostKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateHostKeyRequest,
    output: Schemas_UpdateHostKeyResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const updateProfileOperation = () =>
  ({
    name: "UpdateProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateProfile",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateProfileRequest,
    output: Schemas_UpdateProfileResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const updateServerOperation = () =>
  ({
    name: "UpdateServer",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateServer",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateServerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateServerRequest,
    output: Schemas_UpdateServerResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorConflictException,
      transferErrorResourceExistsException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateUserRequest,
    output: Schemas_UpdateUserResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorResourceNotFoundException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
      transferErrorServiceUnavailableException,
    ],
  }) as const;

const updateWebAppOperation = () =>
  ({
    name: "UpdateWebApp",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateWebApp",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateWebAppRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateWebAppRequest,
    output: Schemas_UpdateWebAppResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorConflictException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
    ],
  }) as const;

const updateWebAppCustomizationOperation = () =>
  ({
    name: "UpdateWebAppCustomization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "TransferService.UpdateWebAppCustomization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateWebAppCustomizationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateWebAppCustomizationRequest,
    output: Schemas_UpdateWebAppCustomizationResponse,
    errors: [
      transferErrorInvalidRequestException,
      transferErrorAccessDeniedException,
      transferErrorResourceNotFoundException,
      transferErrorConflictException,
      transferErrorThrottlingException,
      transferErrorInternalServiceError,
    ],
  }) as const;

/** Used by administrators to choose which groups in the directory should have access to upload and download files over the enabled protocols using Transfer Family. For example, a Microsoft Active Directory might contain 50,000 users, but only a small fraction might need the ability to transfer files to the server. An administrator can use CreateAccess to limit the access to the correct set of users who need this ability. */
export const makeCreateAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(createAccessOperation()),
  );

/** Creates an agreement. An agreement is a bilateral trading partner agreement, or partnership, between an Transfer Family server and an AS2 process. The agreement defines the file and message transfer relationship between the server and the AS2 process. To define an agreement, Transfer Family combines a server, local profile, partner profile, certificate, and other attributes. */
export const makeCreateAgreement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(createAgreementOperation()),
  );

/** Creates the connector, which captures the parameters for a connection for the AS2 or SFTP protocol. For AS2, the connector is required for sending files to an externally hosted AS2 server. For SFTP, the connector is required when sending files to an SFTP server or receiving files from an SFTP server. For more details about connectors, see Configure AS2 connectors and Create SFTP connectors. */
export const makeCreateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(createConnectorOperation()),
  );

/** Creates the local or partner profile to use for AS2 transfers. */
export const makeCreateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(createProfileOperation()),
  );

/** Instantiates an auto-scaling virtual server based on the selected file transfer protocol in Amazon Web Services. When you make updates to your file transfer protocol-enabled server or when you work with users, use the service-generated ServerId property that is assigned to the newly created server. */
export const makeCreateServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(createServerOperation()),
  );

/** Creates a user and associates them with an existing file transfer protocol-enabled server. You can only create and associate users with servers that have the IdentityProviderType set to SERVICE_MANAGED. Using parameters for CreateUser, you can specify the user name, set the home directory, store the user's public key, and assign the user's Identity and Access Management (IAM) role. You can also optionally add a session policy, and assign metadata with tags that can be used to group and search for users. */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(createUserOperation()),
  );

/** Creates a web app based on specified parameters, and returns the ID for the new web app. You can configure the web app to be publicly accessible or hosted within a VPC. */
export const makeCreateWebApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(createWebAppOperation()),
  );

/** Allows you to create a workflow with specified steps and step details the workflow invokes after file transfer completes. After creating a workflow, you can associate the workflow created with any transfer servers by specifying the workflow-details field in CreateServer and UpdateServer operations. */
export const makeCreateWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(createWorkflowOperation()),
  );

/** Allows you to delete the access specified in the ServerID and ExternalID parameters. Success means AWS accepted the request. */
export const makeDeleteAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteAccessOperation()),
  );

/** Delete the agreement that's specified in the provided AgreementId. Success means AWS accepted the request. */
export const makeDeleteAgreement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteAgreementOperation()),
  );

/** Deletes the certificate that's specified in the CertificateId parameter. Success means AWS accepted the request. */
export const makeDeleteCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteCertificateOperation()),
  );

/** Deletes the connector that's specified in the provided ConnectorId. Success means AWS accepted the request. */
export const makeDeleteConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteConnectorOperation()),
  );

/** Deletes the host key that's specified in the HostKeyId parameter. Success means AWS accepted the request. */
export const makeDeleteHostKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteHostKeyOperation()),
  );

/** Deletes the profile that's specified in the ProfileId parameter. Success means AWS accepted the request. */
export const makeDeleteProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteProfileOperation()),
  );

/** Deletes the file transfer protocol-enabled server that you specify. Success means AWS accepted the request. */
export const makeDeleteServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteServerOperation()),
  );

/** Deletes a user's Secure Shell (SSH) public key. Success means AWS accepted the request. */
export const makeDeleteSshPublicKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteSshPublicKeyOperation()),
  );

/** Deletes the user belonging to a file transfer protocol-enabled server you specify. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteUserOperation()),
  );

/** Deletes the specified web app. Success means AWS accepted the request. */
export const makeDeleteWebApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteWebAppOperation()),
  );

/** Deletes the WebAppCustomization object that corresponds to the web app ID specified. Success means AWS accepted the request. */
export const makeDeleteWebAppCustomization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteWebAppCustomizationOperation()),
  );

/** Deletes the specified workflow. Success means AWS accepted the request. */
export const makeDeleteWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(deleteWorkflowOperation()),
  );

/** Describes the access that is assigned to the specific file transfer protocol-enabled server, as identified by its ServerId property and its ExternalId. */
export const makeDescribeAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeAccessOperation()),
  );

/** Describes the agreement that's identified by the AgreementId. */
export const makeDescribeAgreement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeAgreementOperation()),
  );

/** Describes the certificate that's identified by the CertificateId. */
export const makeDescribeCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeCertificateOperation()),
  );

/** Describes the connector that's identified by the ConnectorId. */
export const makeDescribeConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeConnectorOperation()),
  );

/** You can use DescribeExecution to check the details of the execution of the specified workflow. */
export const makeDescribeExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeExecutionOperation()),
  );

/** Returns the details of the host key that's specified by the HostKeyId and ServerId. */
export const makeDescribeHostKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeHostKeyOperation()),
  );

/** Returns the details of the profile that's specified by the ProfileId. */
export const makeDescribeProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeProfileOperation()),
  );

/** Describes the security policy that is attached to your server or SFTP connector. The response contains a description of the security policy's properties. For more information about security policies, see Working with security policies for servers or Working with security policies for SFTP connectors. */
export const makeDescribeSecurityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeSecurityPolicyOperation()),
  );

/** Describes a file transfer protocol-enabled server that you specify by passing the ServerId parameter. */
export const makeDescribeServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeServerOperation()),
  );

/** Describes the user assigned to the specific file transfer protocol-enabled server, as identified by its ServerId property. */
export const makeDescribeUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeUserOperation()),
  );

/** Describes the web app that's identified by WebAppId. The response includes endpoint configuration details such as whether the web app is publicly accessible or VPC hosted. */
export const makeDescribeWebApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeWebAppOperation()),
  );

/** Describes the web app customization object that's identified by WebAppId. */
export const makeDescribeWebAppCustomization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeWebAppCustomizationOperation()),
  );

/** Describes the specified workflow. */
export const makeDescribeWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(describeWorkflowOperation()),
  );

/** Imports the signing and encryption certificates that you need to create local (AS2) profiles and partner profiles. */
export const makeImportCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(importCertificateOperation()),
  );

/** Adds a host key to the server that's specified by the ServerId parameter. */
export const makeImportHostKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(importHostKeyOperation()),
  );

/** Adds a Secure Shell (SSH) public key to a Transfer Family user identified by a UserName value assigned to the specific file transfer protocol-enabled server, identified by ServerId. */
export const makeImportSshPublicKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(importSshPublicKeyOperation()),
  );

/** Lists the details for all the accesses you have on your server. This call returns one page. Use listAccessesPages to read subsequent pages. */
export const makeListAccesses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listAccessesOperation()),
  );

/** Returns a list of the agreements for the server that's identified by the ServerId that you supply. If you want to limit the results to a certain number, supply a value for the MaxResults parameter. If you ran the command previously and received a value for NextToken, you can supply that value to continue listing agreements from where you left off. This call returns one page. Use listAgreementsPages to read subsequent pages. */
export const makeListAgreements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listAgreementsOperation()),
  );

/** Returns a list of the current certificates that have been imported into Transfer Family. If you want to limit the results to a certain number, supply a value for the MaxResults parameter. If you ran the command previously and received a value for the NextToken parameter, you can supply that value to continue listing certificates from where you left off. This call returns one page. Use listCertificatesPages to read subsequent pages. */
export const makeListCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listCertificatesOperation()),
  );

/** Lists the connectors for the specified Region. This call returns one page. Use listConnectorsPages to read subsequent pages. */
export const makeListConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listConnectorsOperation()),
  );

/** Lists all in-progress executions for the specified workflow. This call returns one page. Use listExecutionsPages to read subsequent pages. */
export const makeListExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listExecutionsOperation()),
  );

/** Returns real-time updates and detailed information on the status of each individual file being transferred in a specific file transfer operation. You specify the file transfer by providing its ConnectorId and its TransferId. This call returns one page. Use listFileTransferResultsPages to read subsequent pages. */
export const makeListFileTransferResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listFileTransferResultsOperation()),
  );

/** Returns a list of host keys for the server that's specified by the ServerId parameter. */
export const makeListHostKeys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listHostKeysOperation()),
  );

/** Returns a list of the profiles for your system. If you want to limit the results to a certain number, supply a value for the MaxResults parameter. If you ran the command previously and received a value for NextToken, you can supply that value to continue listing profiles from where you left off. This call returns one page. Use listProfilesPages to read subsequent pages. */
export const makeListProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listProfilesOperation()),
  );

/** Lists the security policies that are attached to your servers and SFTP connectors. For more information about security policies, see Working with security policies for servers or Working with security policies for SFTP connectors. This call returns one page. Use listSecurityPoliciesPages to read subsequent pages. */
export const makeListSecurityPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listSecurityPoliciesOperation()),
  );

/** Lists the file transfer protocol-enabled servers that are associated with your Amazon Web Services account. This call returns one page. Use listServersPages to read subsequent pages. */
export const makeListServers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listServersOperation()),
  );

/** Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a user, server, or role. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listTagsForResourceOperation()),
  );

/** Lists the users for a file transfer protocol-enabled server that you specify by passing the ServerId parameter. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listUsersOperation()),
  );

/** Lists all web apps associated with your Amazon Web Services account for your current region. The response includes the endpoint type for each web app, showing whether it is publicly accessible or VPC hosted. This call returns one page. Use listWebAppsPages to read subsequent pages. */
export const makeListWebApps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listWebAppsOperation()),
  );

/** Lists all workflows associated with your Amazon Web Services account for your current region. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
export const makeListWorkflows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(listWorkflowsOperation()),
  );

/** Sends a callback for asynchronous custom steps. Success means AWS accepted the request. */
export const makeSendWorkflowStepState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(sendWorkflowStepStateOperation()),
  );

/** Retrieves a list of the contents of a directory from a remote SFTP server. You specify the connector ID, the output path, and the remote directory path. You can also specify the optional MaxItems value to control the maximum number of items that are listed from the remote directory. This API returns a list of all files and directories in the remote directory (up to the maximum value), but does not return files or folders in sub-directories. That is, it only returns a list of files and directories one-level deep. */
export const makeStartDirectoryListing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(startDirectoryListingOperation()),
  );

/** Begins a file transfer between local Amazon Web Services storage and a remote AS2 or SFTP server. */
export const makeStartFileTransfer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(startFileTransferOperation()),
  );

/** Deletes a file or directory on the remote SFTP server. */
export const makeStartRemoteDelete = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(startRemoteDeleteOperation()),
  );

/** Moves or renames a file or directory on the remote SFTP server. */
export const makeStartRemoteMove = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(startRemoteMoveOperation()),
  );

/** Changes the state of a file transfer protocol-enabled server from OFFLINE to ONLINE. It has no impact on a server that is already ONLINE. An ONLINE server can accept and process file transfer jobs. Success means AWS accepted the request. */
export const makeStartServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(startServerOperation()),
  );

/** Changes the state of a file transfer protocol-enabled server from ONLINE to OFFLINE. An OFFLINE server cannot accept and process file transfer jobs. Information tied to your server, such as server and user properties, are not affected by stopping your server. Success means AWS accepted the request. */
export const makeStopServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(stopServerOperation()),
  );

/** Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(tagResourceOperation()),
  );

/** Tests whether your SFTP connector is set up successfully. We highly recommend that you call this operation to test your ability to transfer files between local Amazon Web Services storage and a trading partner's SFTP server. */
export const makeTestConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(testConnectionOperation()),
  );

/** If the IdentityProviderType of a file transfer protocol-enabled server is AWS_DIRECTORY_SERVICE or API_Gateway, tests whether your identity provider is set up successfully. We highly recommend that you call this operation to test your authentication method as soon as you create your server. By doing so, you can troubleshoot issues with the identity provider integration to ensure that your users can successfully use the service. */
export const makeTestIdentityProvider = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(testIdentityProviderOperation()),
  );

/** Detaches a key-value pair from a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(untagResourceOperation()),
  );

/** Allows you to update parameters for the access specified in the ServerID and ExternalID parameters. */
export const makeUpdateAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateAccessOperation()),
  );

/** Updates some of the parameters for an existing agreement. Provide the AgreementId and the ServerId for the agreement that you want to update, along with the new values for the parameters to update. */
export const makeUpdateAgreement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateAgreementOperation()),
  );

/** Updates the active and inactive dates for a certificate. */
export const makeUpdateCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateCertificateOperation()),
  );

/** Updates some of the parameters for an existing connector. Provide the ConnectorId for the connector that you want to update, along with the new values for the parameters to update. */
export const makeUpdateConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateConnectorOperation()),
  );

/** Updates the host key that's specified by the ServerId and HostKeyId parameters. You can update the description of the host key, change where the host key is stored by specifying the StorageType, and specify the KMS key used to encrypt the host key when it's stored in Secrets Manager. */
export const makeUpdateHostKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateHostKeyOperation()),
  );

/** Updates some of the parameters for an existing profile. Provide the ProfileId for the profile that you want to update, along with the new values for the parameters to update. */
export const makeUpdateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateProfileOperation()),
  );

/** Updates the file transfer protocol-enabled server's properties after that server has been created. */
export const makeUpdateServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateServerOperation()),
  );

/** Assigns new properties to a user. Parameters you pass modify any or all of the following: the home directory, role, and policy for the UserName and ServerId you specify. */
export const makeUpdateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateUserOperation()),
  );

/** Assigns new properties to a web app. You can modify the access point, identity provider details, endpoint configuration, and the web app units. */
export const makeUpdateWebApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateWebAppOperation()),
  );

/** Assigns new customization properties to a web app. You can modify the icon file, logo file, and title. */
export const makeUpdateWebAppCustomization = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(transferService)(updateWebAppCustomizationOperation()),
  );

/** The makeTransferClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTransferClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(transferService);
    const bindOperationPages = aws.bindOperationPages(transferService);
    const listAccessesOperationDefinition = listAccessesOperation();
    const listAgreementsOperationDefinition = listAgreementsOperation();
    const listCertificatesOperationDefinition = listCertificatesOperation();
    const listConnectorsOperationDefinition = listConnectorsOperation();
    const listExecutionsOperationDefinition = listExecutionsOperation();
    const listFileTransferResultsOperationDefinition =
      listFileTransferResultsOperation();
    const listProfilesOperationDefinition = listProfilesOperation();
    const listSecurityPoliciesOperationDefinition =
      listSecurityPoliciesOperation();
    const listServersOperationDefinition = listServersOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const listUsersOperationDefinition = listUsersOperation();
    const listWebAppsOperationDefinition = listWebAppsOperation();
    const listWorkflowsOperationDefinition = listWorkflowsOperation();
    return {
      /** Used by administrators to choose which groups in the directory should have access to upload and download files over the enabled protocols using Transfer Family. For example, a Microsoft Active Directory might contain 50,000 users, but only a small fraction might need the ability to transfer files to the server. An administrator can use CreateAccess to limit the access to the correct set of users who need this ability. */
      createAccess: bindOperation(createAccessOperation()),
      /** Creates an agreement. An agreement is a bilateral trading partner agreement, or partnership, between an Transfer Family server and an AS2 process. The agreement defines the file and message transfer relationship between the server and the AS2 process. To define an agreement, Transfer Family combines a server, local profile, partner profile, certificate, and other attributes. */
      createAgreement: bindOperation(createAgreementOperation()),
      /** Creates the connector, which captures the parameters for a connection for the AS2 or SFTP protocol. For AS2, the connector is required for sending files to an externally hosted AS2 server. For SFTP, the connector is required when sending files to an SFTP server or receiving files from an SFTP server. For more details about connectors, see Configure AS2 connectors and Create SFTP connectors. */
      createConnector: bindOperation(createConnectorOperation()),
      /** Creates the local or partner profile to use for AS2 transfers. */
      createProfile: bindOperation(createProfileOperation()),
      /** Instantiates an auto-scaling virtual server based on the selected file transfer protocol in Amazon Web Services. When you make updates to your file transfer protocol-enabled server or when you work with users, use the service-generated ServerId property that is assigned to the newly created server. */
      createServer: bindOperation(createServerOperation()),
      /** Creates a user and associates them with an existing file transfer protocol-enabled server. You can only create and associate users with servers that have the IdentityProviderType set to SERVICE_MANAGED. Using parameters for CreateUser, you can specify the user name, set the home directory, store the user's public key, and assign the user's Identity and Access Management (IAM) role. You can also optionally add a session policy, and assign metadata with tags that can be used to group and search for users. */
      createUser: bindOperation(createUserOperation()),
      /** Creates a web app based on specified parameters, and returns the ID for the new web app. You can configure the web app to be publicly accessible or hosted within a VPC. */
      createWebApp: bindOperation(createWebAppOperation()),
      /** Allows you to create a workflow with specified steps and step details the workflow invokes after file transfer completes. After creating a workflow, you can associate the workflow created with any transfer servers by specifying the workflow-details field in CreateServer and UpdateServer operations. */
      createWorkflow: bindOperation(createWorkflowOperation()),
      /** Allows you to delete the access specified in the ServerID and ExternalID parameters. Success means AWS accepted the request. */
      deleteAccess: bindOperation(deleteAccessOperation()),
      /** Delete the agreement that's specified in the provided AgreementId. Success means AWS accepted the request. */
      deleteAgreement: bindOperation(deleteAgreementOperation()),
      /** Deletes the certificate that's specified in the CertificateId parameter. Success means AWS accepted the request. */
      deleteCertificate: bindOperation(deleteCertificateOperation()),
      /** Deletes the connector that's specified in the provided ConnectorId. Success means AWS accepted the request. */
      deleteConnector: bindOperation(deleteConnectorOperation()),
      /** Deletes the host key that's specified in the HostKeyId parameter. Success means AWS accepted the request. */
      deleteHostKey: bindOperation(deleteHostKeyOperation()),
      /** Deletes the profile that's specified in the ProfileId parameter. Success means AWS accepted the request. */
      deleteProfile: bindOperation(deleteProfileOperation()),
      /** Deletes the file transfer protocol-enabled server that you specify. Success means AWS accepted the request. */
      deleteServer: bindOperation(deleteServerOperation()),
      /** Deletes a user's Secure Shell (SSH) public key. Success means AWS accepted the request. */
      deleteSshPublicKey: bindOperation(deleteSshPublicKeyOperation()),
      /** Deletes the user belonging to a file transfer protocol-enabled server you specify. Success means AWS accepted the request. */
      deleteUser: bindOperation(deleteUserOperation()),
      /** Deletes the specified web app. Success means AWS accepted the request. */
      deleteWebApp: bindOperation(deleteWebAppOperation()),
      /** Deletes the WebAppCustomization object that corresponds to the web app ID specified. Success means AWS accepted the request. */
      deleteWebAppCustomization: bindOperation(
        deleteWebAppCustomizationOperation(),
      ),
      /** Deletes the specified workflow. Success means AWS accepted the request. */
      deleteWorkflow: bindOperation(deleteWorkflowOperation()),
      /** Describes the access that is assigned to the specific file transfer protocol-enabled server, as identified by its ServerId property and its ExternalId. */
      describeAccess: bindOperation(describeAccessOperation()),
      /** Describes the agreement that's identified by the AgreementId. */
      describeAgreement: bindOperation(describeAgreementOperation()),
      /** Describes the certificate that's identified by the CertificateId. */
      describeCertificate: bindOperation(describeCertificateOperation()),
      /** Describes the connector that's identified by the ConnectorId. */
      describeConnector: bindOperation(describeConnectorOperation()),
      /** You can use DescribeExecution to check the details of the execution of the specified workflow. */
      describeExecution: bindOperation(describeExecutionOperation()),
      /** Returns the details of the host key that's specified by the HostKeyId and ServerId. */
      describeHostKey: bindOperation(describeHostKeyOperation()),
      /** Returns the details of the profile that's specified by the ProfileId. */
      describeProfile: bindOperation(describeProfileOperation()),
      /** Describes the security policy that is attached to your server or SFTP connector. The response contains a description of the security policy's properties. For more information about security policies, see Working with security policies for servers or Working with security policies for SFTP connectors. */
      describeSecurityPolicy: bindOperation(describeSecurityPolicyOperation()),
      /** Describes a file transfer protocol-enabled server that you specify by passing the ServerId parameter. */
      describeServer: bindOperation(describeServerOperation()),
      /** Describes the user assigned to the specific file transfer protocol-enabled server, as identified by its ServerId property. */
      describeUser: bindOperation(describeUserOperation()),
      /** Describes the web app that's identified by WebAppId. The response includes endpoint configuration details such as whether the web app is publicly accessible or VPC hosted. */
      describeWebApp: bindOperation(describeWebAppOperation()),
      /** Describes the web app customization object that's identified by WebAppId. */
      describeWebAppCustomization: bindOperation(
        describeWebAppCustomizationOperation(),
      ),
      /** Describes the specified workflow. */
      describeWorkflow: bindOperation(describeWorkflowOperation()),
      /** Imports the signing and encryption certificates that you need to create local (AS2) profiles and partner profiles. */
      importCertificate: bindOperation(importCertificateOperation()),
      /** Adds a host key to the server that's specified by the ServerId parameter. */
      importHostKey: bindOperation(importHostKeyOperation()),
      /** Adds a Secure Shell (SSH) public key to a Transfer Family user identified by a UserName value assigned to the specific file transfer protocol-enabled server, identified by ServerId. */
      importSshPublicKey: bindOperation(importSshPublicKeyOperation()),
      /** Lists the details for all the accesses you have on your server. This call returns one page. Use listAccessesPages to read subsequent pages. */
      listAccesses: bindOperation(listAccessesOperationDefinition),
      /** Returns a list of the agreements for the server that's identified by the ServerId that you supply. If you want to limit the results to a certain number, supply a value for the MaxResults parameter. If you ran the command previously and received a value for NextToken, you can supply that value to continue listing agreements from where you left off. This call returns one page. Use listAgreementsPages to read subsequent pages. */
      listAgreements: bindOperation(listAgreementsOperationDefinition),
      /** Returns a list of the current certificates that have been imported into Transfer Family. If you want to limit the results to a certain number, supply a value for the MaxResults parameter. If you ran the command previously and received a value for the NextToken parameter, you can supply that value to continue listing certificates from where you left off. This call returns one page. Use listCertificatesPages to read subsequent pages. */
      listCertificates: bindOperation(listCertificatesOperationDefinition),
      /** Lists the connectors for the specified Region. This call returns one page. Use listConnectorsPages to read subsequent pages. */
      listConnectors: bindOperation(listConnectorsOperationDefinition),
      /** Lists all in-progress executions for the specified workflow. This call returns one page. Use listExecutionsPages to read subsequent pages. */
      listExecutions: bindOperation(listExecutionsOperationDefinition),
      /** Returns real-time updates and detailed information on the status of each individual file being transferred in a specific file transfer operation. You specify the file transfer by providing its ConnectorId and its TransferId. This call returns one page. Use listFileTransferResultsPages to read subsequent pages. */
      listFileTransferResults: bindOperation(
        listFileTransferResultsOperationDefinition,
      ),
      /** Returns a list of host keys for the server that's specified by the ServerId parameter. */
      listHostKeys: bindOperation(listHostKeysOperation()),
      /** Returns a list of the profiles for your system. If you want to limit the results to a certain number, supply a value for the MaxResults parameter. If you ran the command previously and received a value for NextToken, you can supply that value to continue listing profiles from where you left off. This call returns one page. Use listProfilesPages to read subsequent pages. */
      listProfiles: bindOperation(listProfilesOperationDefinition),
      /** Lists the security policies that are attached to your servers and SFTP connectors. For more information about security policies, see Working with security policies for servers or Working with security policies for SFTP connectors. This call returns one page. Use listSecurityPoliciesPages to read subsequent pages. */
      listSecurityPolicies: bindOperation(
        listSecurityPoliciesOperationDefinition,
      ),
      /** Lists the file transfer protocol-enabled servers that are associated with your Amazon Web Services account. This call returns one page. Use listServersPages to read subsequent pages. */
      listServers: bindOperation(listServersOperationDefinition),
      /** Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a user, server, or role. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Lists the users for a file transfer protocol-enabled server that you specify by passing the ServerId parameter. This call returns one page. Use listUsersPages to read subsequent pages. */
      listUsers: bindOperation(listUsersOperationDefinition),
      /** Lists all web apps associated with your Amazon Web Services account for your current region. The response includes the endpoint type for each web app, showing whether it is publicly accessible or VPC hosted. This call returns one page. Use listWebAppsPages to read subsequent pages. */
      listWebApps: bindOperation(listWebAppsOperationDefinition),
      /** Lists all workflows associated with your Amazon Web Services account for your current region. This call returns one page. Use listWorkflowsPages to read subsequent pages. */
      listWorkflows: bindOperation(listWorkflowsOperationDefinition),
      /** Sends a callback for asynchronous custom steps. Success means AWS accepted the request. */
      sendWorkflowStepState: bindOperation(sendWorkflowStepStateOperation()),
      /** Retrieves a list of the contents of a directory from a remote SFTP server. You specify the connector ID, the output path, and the remote directory path. You can also specify the optional MaxItems value to control the maximum number of items that are listed from the remote directory. This API returns a list of all files and directories in the remote directory (up to the maximum value), but does not return files or folders in sub-directories. That is, it only returns a list of files and directories one-level deep. */
      startDirectoryListing: bindOperation(startDirectoryListingOperation()),
      /** Begins a file transfer between local Amazon Web Services storage and a remote AS2 or SFTP server. */
      startFileTransfer: bindOperation(startFileTransferOperation()),
      /** Deletes a file or directory on the remote SFTP server. */
      startRemoteDelete: bindOperation(startRemoteDeleteOperation()),
      /** Moves or renames a file or directory on the remote SFTP server. */
      startRemoteMove: bindOperation(startRemoteMoveOperation()),
      /** Changes the state of a file transfer protocol-enabled server from OFFLINE to ONLINE. It has no impact on a server that is already ONLINE. An ONLINE server can accept and process file transfer jobs. Success means AWS accepted the request. */
      startServer: bindOperation(startServerOperation()),
      /** Changes the state of a file transfer protocol-enabled server from ONLINE to OFFLINE. An OFFLINE server cannot accept and process file transfer jobs. Information tied to your server, such as server and user properties, are not affected by stopping your server. Success means AWS accepted the request. */
      stopServer: bindOperation(stopServerOperation()),
      /** Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Tests whether your SFTP connector is set up successfully. We highly recommend that you call this operation to test your ability to transfer files between local Amazon Web Services storage and a trading partner's SFTP server. */
      testConnection: bindOperation(testConnectionOperation()),
      /** If the IdentityProviderType of a file transfer protocol-enabled server is AWS_DIRECTORY_SERVICE or API_Gateway, tests whether your identity provider is set up successfully. We highly recommend that you call this operation to test your authentication method as soon as you create your server. By doing so, you can troubleshoot issues with the identity provider integration to ensure that your users can successfully use the service. */
      testIdentityProvider: bindOperation(testIdentityProviderOperation()),
      /** Detaches a key-value pair from a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Allows you to update parameters for the access specified in the ServerID and ExternalID parameters. */
      updateAccess: bindOperation(updateAccessOperation()),
      /** Updates some of the parameters for an existing agreement. Provide the AgreementId and the ServerId for the agreement that you want to update, along with the new values for the parameters to update. */
      updateAgreement: bindOperation(updateAgreementOperation()),
      /** Updates the active and inactive dates for a certificate. */
      updateCertificate: bindOperation(updateCertificateOperation()),
      /** Updates some of the parameters for an existing connector. Provide the ConnectorId for the connector that you want to update, along with the new values for the parameters to update. */
      updateConnector: bindOperation(updateConnectorOperation()),
      /** Updates the host key that's specified by the ServerId and HostKeyId parameters. You can update the description of the host key, change where the host key is stored by specifying the StorageType, and specify the KMS key used to encrypt the host key when it's stored in Secrets Manager. */
      updateHostKey: bindOperation(updateHostKeyOperation()),
      /** Updates some of the parameters for an existing profile. Provide the ProfileId for the profile that you want to update, along with the new values for the parameters to update. */
      updateProfile: bindOperation(updateProfileOperation()),
      /** Updates the file transfer protocol-enabled server's properties after that server has been created. */
      updateServer: bindOperation(updateServerOperation()),
      /** Assigns new properties to a user. Parameters you pass modify any or all of the following: the home directory, role, and policy for the UserName and ServerId you specify. */
      updateUser: bindOperation(updateUserOperation()),
      /** Assigns new properties to a web app. You can modify the access point, identity provider details, endpoint configuration, and the web app units. */
      updateWebApp: bindOperation(updateWebAppOperation()),
      /** Assigns new customization properties to a web app. You can modify the icon file, logo file, and title. */
      updateWebAppCustomization: bindOperation(
        updateWebAppCustomizationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessesPages: bindOperationPages(listAccessesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgreementsPages: bindOperationPages(
        listAgreementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCertificatesPages: bindOperationPages(
        listCertificatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectorsPages: bindOperationPages(
        listConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExecutionsPages: bindOperationPages(
        listExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFileTransferResultsPages: bindOperationPages(
        listFileTransferResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfilesPages: bindOperationPages(listProfilesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSecurityPoliciesPages: bindOperationPages(
        listSecurityPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServersPages: bindOperationPages(listServersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersPages: bindOperationPages(listUsersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWebAppsPages: bindOperationPages(listWebAppsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkflowsPages: bindOperationPages(listWorkflowsOperationDefinition),
    };
  },
);
